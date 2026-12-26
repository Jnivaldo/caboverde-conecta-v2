-- Remove the 50-listing launch cap. Standard listings remain free; Premium
-- visibility is an optional 30-day upgrade priced at 1,500 CVE.
create or replace function public.submit_listing(
  p_title text, p_category text, p_subcategory text, p_island text,
  p_municipality text, p_price text, p_description text, p_whatsapp text,
  p_phone text, p_image_url text
)
returns public.listings language plpgsql security definer set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_email text := auth.jwt() ->> 'email';
  v_listing public.listings;
begin
  if v_user_id is null or v_email is null then raise exception 'AUTHENTICATION_REQUIRED'; end if;
  if not exists (select 1 from public.profiles p where p.id = v_user_id and p.account_state = 'active') then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;
  if char_length(trim(coalesce(p_title, ''))) < 1 or char_length(trim(coalesce(p_title, ''))) > 100
     or char_length(trim(coalesce(p_category, ''))) < 1 or char_length(trim(coalesce(p_category, ''))) > 60
     or char_length(trim(coalesce(p_subcategory, ''))) > 80
     or char_length(trim(coalesce(p_island, ''))) < 1 or char_length(trim(coalesce(p_municipality, ''))) < 1
     or char_length(trim(coalesce(p_price, ''))) > 60 or char_length(coalesce(p_description, '')) > 3000
     or char_length(coalesce(p_whatsapp, '')) > 20 or char_length(coalesce(p_phone, '')) > 20
     or char_length(coalesce(p_image_url, '')) > 2048 then raise exception 'INVALID_LISTING_DATA'; end if;
  if nullif(trim(coalesce(p_image_url, '')), '') is not null and lower(trim(p_image_url)) not like 'https://%' then
    raise exception 'INVALID_IMAGE_URL';
  end if;
  if coalesce(trim(p_whatsapp), '') = '' and coalesce(trim(p_phone, '')) = '' then raise exception 'CONTACT_REQUIRED'; end if;
  if (nullif(trim(p_whatsapp), '') is not null and char_length(regexp_replace(p_whatsapp, '[^0-9]', '', 'g')) not between 7 and 15)
     or (nullif(trim(p_phone), '') is not null and char_length(regexp_replace(p_phone, '[^0-9]', '', 'g')) not between 7 and 15) then
    raise exception 'INVALID_CONTACT';
  end if;
  insert into public.listings (
    owner_id, owner_email, title, category, subcategory, island, municipality,
    price, description, whatsapp, phone, image_url, listing_status, payment_status,
    payment_method, proof_ref, slot_number
  ) values (
    v_user_id, v_email, trim(p_title), trim(coalesce(nullif(p_category, ''), 'Outros')),
    coalesce(nullif(trim(p_subcategory), ''), 'Geral'), trim(p_island), trim(p_municipality),
    coalesce(nullif(trim(p_price), ''), 'Preço sob consulta'), coalesce(p_description, ''),
    coalesce(p_whatsapp, ''), coalesce(p_phone, ''), coalesce(p_image_url, ''),
    case when nullif(trim(coalesce(p_image_url, '')), '') is not null then 'published' else 'pending' end,
    'confirmed', 'free_launch', null, null
  ) returning * into v_listing;
  return v_listing;
end;
$function$;
revoke all on function public.submit_listing(text,text,text,text,text,text,text,text,text,text) from public, anon;
grant execute on function public.submit_listing(text,text,text,text,text,text,text,text,text,text) to authenticated;

-- Retain historical amounts for old records while setting all new Premium requests to 1,500 CVE.
alter table public.listing_featured_promotions alter column amount_cve set default 1500;
alter table public.listing_featured_promotions drop constraint if exists listing_featured_promotions_amount_cve_check;
alter table public.listing_featured_promotions add constraint listing_featured_promotions_amount_cve_check check (amount_cve in (1000, 1500, 2500));

create or replace function public.request_listing_featured_promotion(p_listing_id uuid)
returns uuid language plpgsql security definer set search_path = public, auth, pg_temp
as $$
declare v_user_id uuid := auth.uid(); v_request_id uuid;
begin
  if v_user_id is null then raise exception 'É necessário iniciar sessão.'; end if;
  if not exists (select 1 from public.listings where id = p_listing_id and owner_id = v_user_id and listing_status = 'published') then
    raise exception 'Só pode solicitar destaque para um anúncio seu que esteja publicado.';
  end if;
  if exists (select 1 from public.listings where id = p_listing_id and is_featured = true and featured_until > now()) then
    raise exception 'Este anúncio já tem um destaque ativo.';
  end if;
  insert into public.listing_featured_promotions (listing_id, owner_id, amount_cve, duration_days)
  values (p_listing_id, v_user_id, 1500, 30) returning id into v_request_id;
  return v_request_id;
exception when unique_violation then raise exception 'Já existe um pedido de destaque pendente ou ativo para este anúncio.';
end;
$$;
revoke all on function public.request_listing_featured_promotion(uuid) from public, anon;
grant execute on function public.request_listing_featured_promotion(uuid) to authenticated;
