create or replace function private.price_text_to_cve(p_price text)
returns bigint language plpgsql immutable set search_path = ''
as $function$
declare v_digits text; v_value numeric; v_lower text;
begin
  if p_price is null or btrim(p_price) = '' then return null; end if;
  v_lower := lower(p_price);
  v_digits := regexp_replace(p_price, '[^0-9]', '', 'g');
  if v_digits = '' then return null; end if;
  v_value := v_digits::numeric;
  if v_lower like '%milh%' then
    v_value := v_value * 1000000;
  elsif v_lower like '%conto%' or v_lower like '% mil%' then
    v_value := v_value * 1000;
  end if;
  if v_value > 9000000000000000 then return null; end if;
  return v_value::bigint;
exception when others then return null;
end;
$function$;

create or replace function private.notify_saved_search_alerts()
returns trigger language plpgsql security definer set search_path = ''
as $function$
declare v_price bigint; alert_row record;
begin
  if new.listing_status <> 'published' then return new; end if;
  if tg_op = 'UPDATE' and old.listing_status = 'published' then return new; end if;
  v_price := private.price_text_to_cve(new.price);
  for alert_row in
    select a.* from public.saved_search_alerts a
    where a.is_active = true and a.user_id <> new.owner_id
      and (a.category is null or lower(a.category) = lower(new.category))
      and (
        a.subcategory is null
        or position(lower(a.subcategory) in lower(coalesce(new.subcategory,''))) > 0
        or position(lower(a.subcategory) in lower(coalesce(new.title,''))) > 0
        or position(lower(a.subcategory) in lower(coalesce(new.description,''))) > 0
      )
      and (a.island is null or lower(a.island) = lower(new.island))
      and (a.municipality is null or lower(a.municipality) = lower(new.municipality))
      and (a.min_price_cve is null or (v_price is not null and v_price >= a.min_price_cve))
      and (a.max_price_cve is null or (v_price is not null and v_price <= a.max_price_cve))
  loop
    insert into public.user_notifications (user_id,event_key,notification_type,title,message,target_path,entity_id)
    values (
      alert_row.user_id,
      'saved-search:' || alert_row.id::text || ':listing:' || new.id::text,
      'listing',
      'Nova oportunidade encontrada',
      left('O anúncio "' || new.title || '" corresponde à sua pesquisa "' || alert_row.name || '". Preço: ' || coalesce(new.price, 'sob consulta') || '.', 500),
      '/?tab=account',
      new.id
    ) on conflict (user_id,event_key) do nothing;
    update public.saved_search_alerts set last_match_at = now(), updated_at = now() where id = alert_row.id;
  end loop;
  return new;
end;
$function$;