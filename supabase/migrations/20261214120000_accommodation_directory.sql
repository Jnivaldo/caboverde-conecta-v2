-- Independent, source-tracked accommodation directory.
-- Directory records are separate from customer marketplace listings.
create table if not exists public.accommodation_directory (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 100),
  name text not null check (char_length(btrim(name)) between 2 and 140),
  description text not null default '' check (char_length(description) <= 1800),
  island text not null,
  municipality text not null,
  address text not null default '' check (char_length(address) <= 240),
  phone text not null default '' check (char_length(phone) <= 60),
  whatsapp text not null default '' check (char_length(whatsapp) <= 60),
  email text not null default '' check (char_length(email) <= 180),
  website text not null default '' check (char_length(website) <= 300),
  source_url text not null default '' check (char_length(source_url) <= 600),
  source_note text not null default '' check (char_length(source_note) <= 800),
  verification_status text not null default 'unverified'
    check (verification_status in ('unverified','source_published','confirmed_directly')),
  status text not null default 'draft'
    check (status in ('draft','pending_review','published','rejected','suspended')),
  verified_at timestamptz,
  verified_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint accommodation_directory_public_requires_verification
    check (status <> 'published' or verification_status in ('source_published','confirmed_directly'))
);

create index if not exists accommodation_directory_public_location_idx
  on public.accommodation_directory (island, municipality, name)
  where status = 'published';

alter table public.accommodation_directory enable row level security;

revoke all on public.accommodation_directory from anon, authenticated;
grant select on public.accommodation_directory to anon, authenticated;
grant insert, update, delete on public.accommodation_directory to authenticated;

create policy "accommodation directory public read"
  on public.accommodation_directory for select to anon
  using (status = 'published' and verification_status in ('source_published','confirmed_directly'));

create policy "accommodation directory authenticated read"
  on public.accommodation_directory for select to authenticated
  using (
    (status = 'published' and verification_status in ('source_published','confirmed_directly'))
    or (select public.is_conecta_admin())
  );

create policy "accommodation directory admin insert"
  on public.accommodation_directory for insert to authenticated
  with check ((select public.is_conecta_admin()));

create policy "accommodation directory admin update"
  on public.accommodation_directory for update to authenticated
  using ((select public.is_conecta_admin()))
  with check ((select public.is_conecta_admin()));

create policy "accommodation directory admin delete"
  on public.accommodation_directory for delete to authenticated
  using ((select public.is_conecta_admin()));

comment on table public.accommodation_directory is
  'Editorial directory of accommodation businesses. Kept separate from customer listings; public entries require source-backed verification and administrator publication.';
