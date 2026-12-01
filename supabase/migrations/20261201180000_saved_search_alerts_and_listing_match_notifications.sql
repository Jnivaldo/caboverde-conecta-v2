create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table if not exists public.user_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  event_key text not null,
  notification_type text not null check (notification_type in ('listing','procurement','offer','admin','payment')),
  title text not null check (char_length(title) between 1 and 140),
  message text not null check (char_length(message) between 1 and 500),
  target_path text not null default '/',
  entity_id uuid,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  unique (user_id, event_key)
);
create index if not exists user_notifications_inbox_idx on public.user_notifications (user_id, created_at desc);
create index if not exists user_notifications_unread_idx on public.user_notifications (user_id, created_at desc) where read_at is null;
alter table public.user_notifications enable row level security;
revoke all on public.user_notifications from anon, authenticated;
grant select on public.user_notifications to authenticated;
grant update (read_at) on public.user_notifications to authenticated;
create policy user_notifications_select_own on public.user_notifications for select to authenticated using (user_id = (select auth.uid()));
create policy user_notifications_update_own on public.user_notifications for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create table if not exists public.saved_search_alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 90),
  category text,
  subcategory text,
  island text,
  municipality text,
  min_price_cve bigint check (min_price_cve is null or min_price_cve >= 0),
  max_price_cve bigint check (max_price_cve is null or max_price_cve >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_match_at timestamptz,
  constraint saved_search_alerts_price_range check (min_price_cve is null or max_price_cve is null or min_price_cve <= max_price_cve)
);
create index if not exists saved_search_alerts_active_idx on public.saved_search_alerts (is_active, category, island, municipality) where is_active = true;
create index if not exists saved_search_alerts_user_idx on public.saved_search_alerts (user_id, created_at desc);
alter table public.saved_search_alerts enable row level security;
revoke all on public.saved_search_alerts from anon, authenticated;
grant select, insert, update, delete on public.saved_search_alerts to authenticated;
create policy saved_search_alerts_select_own on public.saved_search_alerts for select to authenticated using (user_id = (select auth.uid()));
create policy saved_search_alerts_insert_own on public.saved_search_alerts for insert to authenticated with check (user_id = (select auth.uid()));
create policy saved_search_alerts_update_own on public.saved_search_alerts for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy saved_search_alerts_delete_own on public.saved_search_alerts for delete to authenticated using (user_id = (select auth.uid()));

create or replace function private.price_text_to_cve(p_price text)
returns bigint language plpgsql immutable set search_path = ''
as $function$
declare v_digits text; v_value numeric;
begin
  if p_price is null or btrim(p_price) = '' then return null; end if;
  v_digits := regexp_replace(p_price, '[^0-9]', '', 'g');
  if v_digits = '' then return null; end if;
  v_value := v_digits::numeric;
  if lower(p_price) like '%conto%' then v_value := v_value * 1000; end if;
  if v_value > 9000000000000000 then return null; end if;
  return v_value::bigint;
exception when others then return null;
end;
$function$;
revoke all on function private.price_text_to_cve(text) from public, anon, authenticated;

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
      and (a.subcategory is null or lower(a.subcategory) = lower(new.subcategory))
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
revoke all on function private.notify_saved_search_alerts() from public, anon, authenticated;
drop trigger if exists listings_notify_saved_search_alerts on public.listings;
create trigger listings_notify_saved_search_alerts after insert or update of listing_status on public.listings
for each row execute function private.notify_saved_search_alerts();

do $publication$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='user_notifications') then
    alter publication supabase_realtime add table public.user_notifications;
  end if;
end;
$publication$;
