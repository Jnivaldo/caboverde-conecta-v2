-- Tourism service requests: private contact details visible only to the requester,
-- administrators, and authenticated users with an active professional page.
create table if not exists public.tourism_service_requests (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references auth.users(id) on delete cascade,
  service_type text not null check (char_length(btrim(service_type)) between 2 and 80),
  island text not null check (char_length(btrim(island)) between 2 and 60),
  municipality text not null check (char_length(btrim(municipality)) between 2 and 80),
  requested_date date,
  description text not null check (char_length(btrim(description)) between 10 and 1200),
  requester_whatsapp text not null check (
    char_length(regexp_replace(requester_whatsapp, '[^0-9]', '', 'g')) between 7 and 15
  ),
  preferred_language text not null default 'pt' check (preferred_language in ('pt','en','fr','es')),
  consent_to_contact boolean not null default false check (consent_to_contact = true),
  status text not null default 'open' check (status in ('open','closed')),
  expires_at timestamptz not null default (now() + interval '7 days'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tourism_service_requests_expiry_window
    check (expires_at > created_at and expires_at <= created_at + interval '7 days')
);

create index if not exists tourism_service_requests_open_expiry_idx
  on public.tourism_service_requests (status, expires_at desc);
create index if not exists tourism_service_requests_requester_idx
  on public.tourism_service_requests (requester_id, created_at desc);

alter table public.tourism_service_requests enable row level security;

revoke all on public.tourism_service_requests from anon;
grant select, insert, update, delete on public.tourism_service_requests to authenticated;

drop policy if exists tourism_service_requests_select on public.tourism_service_requests;
create policy tourism_service_requests_select
on public.tourism_service_requests
for select to authenticated
using (
  requester_id = (select auth.uid())
  or (select is_conecta_admin())
  or (
    status = 'open'
    and expires_at > now()
    and exists (
      select 1
      from public.professional_pages pp
      join public.profiles p on p.id = pp.owner_id
      where pp.owner_id = (select auth.uid())
        and pp.status = 'active'
        and p.account_state = 'active'
        and exists (
          select 1 from public.listings l
          where l.owner_id = pp.owner_id and l.listing_status = 'published'
        )
    )
  )
);

drop policy if exists tourism_service_requests_insert on public.tourism_service_requests;
create policy tourism_service_requests_insert
on public.tourism_service_requests
for insert to authenticated
with check (
  requester_id = (select auth.uid())
  and consent_to_contact = true
  and status = 'open'
  and expires_at > now()
  and expires_at <= now() + interval '7 days'
  and exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.account_state = 'active'
  )
);

drop policy if exists tourism_service_requests_update_owner on public.tourism_service_requests;
create policy tourism_service_requests_update_owner
on public.tourism_service_requests
for update to authenticated
using (requester_id = (select auth.uid()) or (select is_conecta_admin()))
with check (requester_id = (select auth.uid()) or (select is_conecta_admin()));

drop policy if exists tourism_service_requests_delete_owner on public.tourism_service_requests;
create policy tourism_service_requests_delete_owner
on public.tourism_service_requests
for delete to authenticated
using (requester_id = (select auth.uid()) or (select is_conecta_admin()));
