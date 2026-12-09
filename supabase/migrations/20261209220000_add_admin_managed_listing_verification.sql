alter table public.listings
  add column if not exists is_verified boolean not null default false,
  add column if not exists verified_at timestamptz,
  add column if not exists verified_by uuid references public.profiles(id) on delete set null;

create or replace function public.set_listing_verified(p_listing_id uuid, p_verified boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
begin
  if not public.is_conecta_admin() then
    raise exception 'ADMIN_REQUIRED';
  end if;

  select listing_status into v_status
  from public.listings
  where id = p_listing_id
  for update;

  if not found then
    raise exception 'LISTING_NOT_FOUND';
  end if;

  if p_verified and v_status <> 'published' then
    raise exception 'ONLY_PUBLISHED_LISTINGS_CAN_BE_VERIFIED';
  end if;

  update public.listings
  set is_verified = p_verified,
      verified_at = case when p_verified then now() else null end,
      verified_by = case when p_verified then auth.uid() else null end
  where id = p_listing_id;

  insert into public.audit_logs (actor_id, listing_id, action, details)
  values (
    auth.uid(),
    p_listing_id,
    'listing_verification',
    jsonb_build_object('is_verified', p_verified, 'verified_at', case when p_verified then now() else null end)
  );

  return p_verified;
end;
$$;

revoke all on function public.set_listing_verified(uuid, boolean) from public, anon;
grant execute on function public.set_listing_verified(uuid, boolean) to authenticated;

create or replace view public.public_listings
with (security_invoker = true)
as
select
  id,
  title,
  category,
  subcategory,
  island,
  municipality,
  price,
  description,
  whatsapp,
  phone,
  image_url,
  listing_status,
  created_at,
  is_featured and featured_until > now() as is_featured,
  featured_until,
  is_verified
from public.listings
where listing_status = 'published'
  and (expires_at is null or expires_at > now());

grant select on public.public_listings to anon, authenticated;
