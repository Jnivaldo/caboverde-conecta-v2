-- Professional public pages with owner-scoped media and administrator moderation.
create table if not exists public.professional_pages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  business_name text not null check (char_length(btrim(business_name)) between 2 and 120),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 70),
  description text not null default '' check (char_length(description) <= 1800),
  island text not null default '',
  municipality text not null default '',
  whatsapp text not null default '',
  services text[] not null default '{}',
  gallery_urls text[] not null default '{}',
  status text not null default 'active' check (status in ('active','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint professional_pages_one_per_owner unique(owner_id),
  constraint professional_pages_gallery_limit check (cardinality(gallery_urls) <= 12)
);

alter table public.professional_pages enable row level security;
grant select on public.professional_pages to anon, authenticated;
grant insert, update, delete on public.professional_pages to authenticated;

create policy "professional pages public read"
  on public.professional_pages for select to anon, authenticated
  using (status = 'active');

create policy "professional pages owner read"
  on public.professional_pages for select to authenticated
  using (owner_id = (select auth.uid()));

create policy "professional pages owner insert"
  on public.professional_pages for insert to authenticated
  with check (
    owner_id = (select auth.uid())
    and status = 'active'
    and exists (
      select 1 from public.profiles p
      where p.id = (select auth.uid()) and p.account_state = 'active'
    )
  );

create policy "professional pages owner update"
  on public.professional_pages for update to authenticated
  using (owner_id = (select auth.uid()) and status = 'active')
  with check (owner_id = (select auth.uid()) and status = 'active');

create policy "professional pages admin manage"
  on public.professional_pages for all to authenticated
  using ((select public.is_conecta_admin()))
  with check ((select public.is_conecta_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'professional-pages',
  'professional-pages',
  true,
  5242880,
  array['image/jpeg','image/png','image/webp','image/avif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "professional pages owner read media"
  on storage.objects for select to authenticated
  using (bucket_id = 'professional-pages' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "professional pages owner upload media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'professional-pages' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "professional pages owner update media"
  on storage.objects for update to authenticated
  using (bucket_id = 'professional-pages' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'professional-pages' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "professional pages owner delete media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'professional-pages' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "professional pages admin manage media"
  on storage.objects for all to authenticated
  using (bucket_id = 'professional-pages' and (select public.is_conecta_admin()))
  with check (bucket_id = 'professional-pages' and (select public.is_conecta_admin()));
