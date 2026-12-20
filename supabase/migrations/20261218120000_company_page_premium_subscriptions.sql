-- Company-page Premium subscriptions (CaboVerde Conecta V2)
-- Draft migration committed to the feature branch only.
-- DO NOT apply to the connected production Supabase project until reviewed and tested.

begin;

-- A single account may own multiple independent company pages.
alter table public.professional_pages
  drop constraint if exists professional_pages_one_per_owner;

create table if not exists public.professional_page_subscriptions (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references public.professional_pages(id) on delete restrict,
  amount_cve integer not null default 2000 check (amount_cve = 2000),
  bank text not null check (bank in ('BCA', 'BCN')),
  payment_code text not null unique,
  payment_reference text,
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'active', 'rejected', 'expired')),
  starts_at timestamptz,
  ends_at timestamptz,
  admin_note text,
  reviewed_by uuid references auth.users(id) on delete restrict,
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  constraint professional_page_subscriptions_review_state check (
    (status = 'pending_payment' and reviewed_by is null and reviewed_at is null
      and starts_at is null and ends_at is null)
    or
    (status = 'active' and reviewed_by is not null and reviewed_at is not null
      and starts_at is not null and ends_at is not null and ends_at > starts_at)
    or
    (status in ('rejected', 'expired') and reviewed_by is not null and reviewed_at is not null)
  )
);

create unique index if not exists professional_page_subscriptions_one_pending_per_page
  on public.professional_page_subscriptions(page_id)
  where status = 'pending_payment';

create index if not exists professional_page_subscriptions_page_period_idx
  on public.professional_page_subscriptions(page_id, starts_at desc, ends_at desc);

create index if not exists professional_page_subscriptions_pending_created_idx
  on public.professional_page_subscriptions(created_at)
  where status = 'pending_payment';

alter table public.professional_page_subscriptions enable row level security;

-- Payment details are private: page owner and Conecta administrators may read them.
drop policy if exists "Page owners and admins read page subscriptions"
  on public.professional_page_subscriptions;
create policy "Page owners and admins read page subscriptions"
  on public.professional_page_subscriptions
  for select to authenticated
  using (
    exists (
      select 1
      from public.professional_pages p
      where p.id = professional_page_subscriptions.page_id
        and p.owner_id = (select auth.uid())
    )
    or (select public.is_conecta_admin())
  );

revoke all on public.professional_page_subscriptions from anon, authenticated;
grant select on public.professional_page_subscriptions to authenticated;

-- The public storefront can check the Premium presentation state without
-- receiving payment codes, references, reviewer identity, or bank details.
create or replace function public.professional_page_has_active_premium(p_page_id uuid)
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
  select exists (
    select 1
    from public.professional_page_subscriptions s
    where s.page_id = p_page_id
      and s.status = 'active'
      and s.starts_at <= now()
      and s.ends_at > now()
  );
$function$;

revoke all on function public.professional_page_has_active_premium(uuid) from public;
grant execute on function public.professional_page_has_active_premium(uuid) to anon, authenticated;

-- Owners request Premium for a specific page, not for the account as a whole.
create or replace function public.request_professional_page_premium(
  p_page_id uuid,
  p_bank text default 'BCA'
)
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_subscription_id uuid;
  v_code text;
begin
  if v_user_id is null then
    raise exception 'AUTHENTICATION_REQUIRED';
  end if;

  if p_bank not in ('BCA', 'BCN') then
    raise exception 'INVALID_BANK';
  end if;

  if not exists (
    select 1 from public.profiles p
    where p.id = v_user_id and p.account_state = 'active'
  ) then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  if not exists (
    select 1 from public.professional_pages p
    where p.id = p_page_id
      and p.owner_id = v_user_id
      and p.status = 'active'
  ) then
    raise exception 'PAGE_NOT_FOUND_OR_NOT_OWNED';
  end if;

  if exists (
    select 1 from public.professional_page_subscriptions s
    where s.page_id = p_page_id and s.status = 'pending_payment'
  ) then
    raise exception 'PREMIUM_PAYMENT_ALREADY_PENDING';
  end if;

  loop
    v_code := 'CVC' || lpad((floor(random() * 10000)::integer)::text, 4, '0');
    exit when not exists (
      select 1 from public.professional_page_subscriptions s where s.payment_code = v_code
    ) and not exists (
      select 1 from public.listing_payment_submissions s where s.payment_code = v_code
    ) and not exists (
      select 1 from public.listing_featured_promotions f where f.payment_code = v_code
    );
  end loop;

  insert into public.professional_page_subscriptions (
    page_id, amount_cve, bank, payment_code, payment_reference, status
  ) values (
    p_page_id, 2000, p_bank, v_code, v_code, 'pending_payment'
  )
  returning id into v_subscription_id;

  return v_subscription_id;
end;
$function$;

revoke all on function public.request_professional_page_premium(uuid, text) from public;
grant execute on function public.request_professional_page_premium(uuid, text) to authenticated;

-- Only an active Conecta moderator/master can confirm or reject a request.
-- Renewals are queued to begin after the current paid period; no lost days.
create or replace function public.review_professional_page_premium(
  p_subscription_id uuid,
  p_decision text,
  p_payment_reference text default null,
  p_admin_note text default null,
  p_bank text default null
)
returns boolean
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_subscription public.professional_page_subscriptions%rowtype;
  v_page_owner uuid;
  v_start timestamptz;
begin
  if auth.uid() is null or not coalesce(public.is_conecta_admin(), false) then
    raise exception 'FORBIDDEN';
  end if;

  if p_decision is null or p_decision not in ('confirm', 'reject') then
    raise exception 'INVALID_DECISION';
  end if;

  if p_bank is not null and p_bank not in ('BCA', 'BCN') then
    raise exception 'INVALID_BANK';
  end if;

  select * into v_subscription
  from public.professional_page_subscriptions
  where id = p_subscription_id
  for update;

  if not found or v_subscription.status <> 'pending_payment' then
    raise exception 'PAYMENT_ALREADY_REVIEWED_OR_NOT_FOUND';
  end if;

  select p.owner_id into v_page_owner
  from public.professional_pages p
  where p.id = v_subscription.page_id;

  if v_page_owner is null then
    raise exception 'PROFESSIONAL_PAGE_NOT_FOUND';
  end if;

  if auth.uid() = v_page_owner then
    raise exception 'SELF_REVIEW_NOT_ALLOWED';
  end if;

  if p_decision = 'confirm' then
    select greatest(
      now(),
      coalesce(max(s.ends_at), now())
    ) into v_start
    from public.professional_page_subscriptions s
    where s.page_id = v_subscription.page_id
      and s.status = 'active'
      and s.ends_at > now();

    update public.professional_page_subscriptions
    set status = 'active',
        starts_at = v_start,
        ends_at = v_start + interval '1 month',
        bank = coalesce(p_bank, bank),
        payment_reference = coalesce(
          nullif(left(trim(coalesce(p_payment_reference, '')), 200), ''),
          payment_code
        ),
        admin_note = nullif(left(trim(coalesce(p_admin_note, '')), 1000), ''),
        reviewed_by = auth.uid(),
        reviewed_at = now()
    where id = p_subscription_id;
  else
    update public.professional_page_subscriptions
    set status = 'rejected',
        bank = coalesce(p_bank, bank),
        payment_reference = coalesce(
          nullif(left(trim(coalesce(p_payment_reference, '')), 200), ''),
          payment_code
        ),
        admin_note = nullif(left(trim(coalesce(p_admin_note, '')), 1000), ''),
        reviewed_by = auth.uid(),
        reviewed_at = now()
    where id = p_subscription_id;
  end if;

  return true;
end;
$function$;

revoke all on function public.review_professional_page_premium(uuid, text, text, text, text) from public;
grant execute on function public.review_professional_page_premium(uuid, text, text, text, text) to authenticated;


-- Individual listing publication is free and is no longer tied to the launch counter.
create or replace function public.submit_listing(
  p_title text,
  p_category text,
  p_subcategory text,
  p_island text,
  p_municipality text,
  p_price text,
  p_description text,
  p_whatsapp text,
  p_phone text,
  p_image_url text
)
returns public.listings
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_email text := auth.jwt() ->> 'email';
  v_listing public.listings;
begin
  if v_user_id is null or v_email is null then
    raise exception 'AUTHENTICATION_REQUIRED';
  end if;

  if not exists (
    select 1 from public.profiles p
    where p.id = v_user_id and p.account_state = 'active'
  ) then
    raise exception 'ACCOUNT_NOT_ACTIVE';
  end if;

  if char_length(trim(coalesce(p_title, ''))) not between 1 and 100
     or char_length(trim(coalesce(p_category, ''))) not between 1 and 60
     or char_length(trim(coalesce(p_subcategory, ''))) > 80
     or char_length(trim(coalesce(p_island, ''))) < 1
     or char_length(trim(coalesce(p_municipality, ''))) < 1
     or char_length(trim(coalesce(p_price, ''))) > 60
     or char_length(coalesce(p_description, '')) > 3000
     or char_length(coalesce(p_whatsapp, '')) > 20
     or char_length(coalesce(p_phone, '')) > 20
     or char_length(coalesce(p_image_url, '')) > 2048 then
    raise exception 'INVALID_LISTING_DATA';
  end if;

  if nullif(trim(coalesce(p_image_url, '')), '') is not null
     and lower(trim(p_image_url)) not like 'https://%' then
    raise exception 'INVALID_IMAGE_URL';
  end if;

  if coalesce(trim(p_whatsapp), '') = '' and coalesce(trim(p_phone), '') = '' then
    raise exception 'CONTACT_REQUIRED';
  end if;

  if (nullif(trim(p_whatsapp), '') is not null
      and char_length(regexp_replace(p_whatsapp, '[^0-9]', '', 'g')) not between 7 and 15)
     or (nullif(trim(p_phone), '') is not null
      and char_length(regexp_replace(p_phone, '[^0-9]', '', 'g')) not between 7 and 15) then
    raise exception 'INVALID_CONTACT';
  end if;

  insert into public.listings (
    owner_id, owner_email, title, category, subcategory, island,
    municipality, price, description, whatsapp, phone, image_url,
    listing_status, payment_status, payment_method, proof_ref, slot_number,
    expires_at
  )
  values (
    v_user_id, v_email, trim(p_title),
    trim(coalesce(nullif(p_category, ''), 'Outros')),
    coalesce(nullif(trim(p_subcategory), ''), 'Geral'),
    trim(p_island), trim(p_municipality),
    coalesce(nullif(trim(p_price), ''), 'Preço sob consulta'),
    coalesce(p_description, ''), coalesce(p_whatsapp, ''), coalesce(p_phone, ''),
    coalesce(p_image_url, ''),
    'pending', -- manual moderation is required for every new listing
    'confirmed', 'other', null, null, null
  )
  returning * into v_listing;

  return v_listing;
end;
$function$;

revoke all on function public.submit_listing(text, text, text, text, text, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_listing(text, text, text, text, text, text, text, text, text, text) to authenticated;

-- Retire the old per-listing paid submission endpoint without deleting its history.
create or replace function public.submit_paid_listing(
  p_title text,
  p_category text,
  p_subcategory text,
  p_island text,
  p_municipality text,
  p_price text,
  p_description text,
  p_whatsapp text,
  p_phone text,
  p_image_url text,
  p_is_featured boolean default false
)
returns public.listings
language plpgsql
security definer
set search_path to ''
as $function$
begin
  raise exception 'INDIVIDUAL_LISTING_FEES_RETIRED_USE_FREE_PUBLICATION';
end;
$function$;

revoke all on function public.submit_paid_listing(text, text, text, text, text, text, text, text, text, text, boolean) from public, anon, authenticated;

-- Retire creation of new standalone paid listing highlights; historical requests remain readable.
create or replace function public.request_listing_featured_promotion(
  p_listing_id uuid,
  p_bank text default 'BCA'
)
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
begin
  raise exception 'INDIVIDUAL_FEATURED_PROMOTIONS_RETIRED_USE_COMPANY_PAGE_PREMIUM';
end;
$function$;

revoke all on function public.request_listing_featured_promotion(uuid, text) from public, anon, authenticated;



-- Keep the admin revenue dashboard complete after introducing company-page Premium.
-- Count each confirmed Premium payment on the review date, including renewals.
create or replace function public.get_admin_revenue_summary()
returns table(period_label text, total_cve bigint, transaction_count bigint)
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_today date := (now() at time zone 'Atlantic/Cape_Verde')::date;
begin
  if auth.uid() is null or not coalesce(public.is_conecta_admin(), false) then
    raise exception 'FORBIDDEN';
  end if;

  return query
  with confirmed_revenue as (
    select p.amount_cve::bigint as amount_cve,
           (p.reviewed_at at time zone 'Atlantic/Cape_Verde')::date as paid_date
    from public.listing_payment_submissions p
    where p.status = 'approved' and p.reviewed_at is not null
    union all
    select f.amount_cve::bigint,
           (f.paid_at at time zone 'Atlantic/Cape_Verde')::date
    from public.listing_featured_promotions f
    where f.status = 'active'
      and f.paid_at is not null
      and f.payment_reference is not null
      and f.bank in ('BCA','BCN')
    union all
    select s.amount_cve::bigint,
           (s.reviewed_at at time zone 'Atlantic/Cape_Verde')::date
    from public.professional_page_subscriptions s
    where s.status = 'active'
      and s.reviewed_at is not null
  ),
  periods as (
    select 'Hoje'::text as label, v_today as starts_on, v_today + 1 as ends_on
    union all
    select 'Esta semana', date_trunc('week', v_today::timestamp)::date,
           date_trunc('week', v_today::timestamp)::date + 7
    union all
    select 'Este mês', date_trunc('month', v_today::timestamp)::date,
           (date_trunc('month', v_today::timestamp) + interval '1 month')::date
  )
  select p.label, coalesce(sum(c.amount_cve), 0)::bigint, count(c.amount_cve)::bigint
  from periods p
  left join confirmed_revenue c
    on c.paid_date >= p.starts_on and c.paid_date < p.ends_on
  group by p.label,
    case p.label when 'Hoje' then 1 when 'Esta semana' then 2 else 3 end
  order by case p.label when 'Hoje' then 1 when 'Esta semana' then 2 else 3 end;
end;
$function$;

commit;
