-- Loja Conecta: isolated storefront and product catalogue foundation.
create table if not exists public.conecta_stores (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 store_name text not null check(char_length(btrim(store_name)) between 2 and 120),
 slug text not null unique check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 3 and 70),
 category text not null check(char_length(btrim(category)) between 2 and 80),
 description text not null default '' check(char_length(description)<=1800),
 island text not null default '',
 municipality text not null default '' check(char_length(municipality)<=80),
 whatsapp text not null check(char_length(regexp_replace(whatsapp,'[^0-9]','','g')) between 7 and 15),
 phone text not null default '',
 cover_path text,
 status text not null default 'pending' check(status in ('pending','active','rejected','suspended')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 constraint conecta_stores_one_per_owner unique(owner_id)
);
create table if not exists public.conecta_store_products (
 id uuid primary key default gen_random_uuid(),
 store_id uuid not null references public.conecta_stores(id) on delete cascade,
 owner_id uuid not null references auth.users(id) on delete cascade,
 name text not null check(char_length(btrim(name)) between 2 and 120),
 description text not null default '' check(char_length(description)<=1200),
 price_cve numeric(12,2) not null check(price_cve>=0),
 image_path text,
 is_available boolean not null default true,
 status text not null default 'pending' check(status in ('pending','active','rejected','suspended')),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 catalog_group text not null default 'Geral' check(char_length(btrim(catalog_group)) between 2 and 60),
 addons jsonb not null default '[]'::jsonb check(case when jsonb_typeof(addons)='array' then jsonb_array_length(addons)<=12 else false end)
);
alter table public.conecta_store_products add column if not exists catalog_group text not null default 'Geral' check(char_length(btrim(catalog_group)) between 2 and 60);
alter table public.conecta_store_products add column if not exists addons jsonb not null default '[]'::jsonb check(case when jsonb_typeof(addons)='array' then jsonb_array_length(addons)<=12 else false end);
create index if not exists conecta_stores_category_status_idx on public.conecta_stores(category,status,store_name);
create index if not exists conecta_store_products_public_idx on public.conecta_store_products(store_id,status,is_available,created_at desc);
create index if not exists conecta_store_products_owner_idx on public.conecta_store_products(owner_id,created_at desc);

-- Add fields before column-level grants and policies reference them.
alter table public.conecta_stores add column if not exists logo_path text, add column if not exists has_transport boolean not null default false;
comment on column public.conecta_stores.logo_path is 'Company/store logo shown on directory cards and storefront.';
comment on column public.conecta_stores.has_transport is 'Whether the store offers its own delivery/transport option; this does not confirm availability.';

-- Keep the admin predicate self-contained in the migration chain. It never trusts user-editable metadata.
create schema if not exists private;
-- Preserve existing private-schema access used by other marketplace features.
-- Restrict only the new admin predicate function below.

create or replace function private.is_conecta_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role in ('moderator','master')
      and p.account_state = 'active'
  );
$$;
revoke all on function private.is_conecta_admin() from public, anon, authenticated;
grant execute on function private.is_conecta_admin() to authenticated;

alter table public.conecta_stores enable row level security;
alter table public.conecta_store_products enable row level security;
-- Public visitors can read only storefront/catalogue fields; owner IDs stay private.
revoke select on public.conecta_stores from public, anon, authenticated;
grant select (id,store_name,slug,category,description,island,municipality,whatsapp,phone,cover_path,logo_path,has_transport,status,created_at,updated_at)
 on public.conecta_stores to anon;
grant select (id,owner_id,store_name,slug,category,description,island,municipality,whatsapp,phone,cover_path,logo_path,has_transport,status,created_at,updated_at)
 on public.conecta_stores to authenticated;
grant insert,update,delete on public.conecta_stores to authenticated;

revoke select on public.conecta_store_products from public, anon, authenticated;
grant select (id,store_id,name,description,catalog_group,addons,price_cve,image_path,is_available,status,created_at)
 on public.conecta_store_products to anon;
grant select (id,store_id,owner_id,name,description,catalog_group,addons,price_cve,image_path,is_available,status,created_at,updated_at)
 on public.conecta_store_products to authenticated;
grant insert,update,delete on public.conecta_store_products to authenticated;

create policy "conecta stores public read active" on public.conecta_stores for select to anon using(status='active');
create policy "conecta stores authenticated read" on public.conecta_stores for select to authenticated using(status='active' or owner_id=(select auth.uid()) or (select private.is_conecta_admin()));
create policy "conecta stores owner insert pending" on public.conecta_stores for insert to authenticated with check(owner_id=(select auth.uid()) and status='pending' and exists(select 1 from public.profiles p where p.id=(select auth.uid()) and p.account_state='active'));
create policy "conecta stores owner update" on public.conecta_stores for update to authenticated using(owner_id=(select auth.uid()) and status<>'suspended') with check(owner_id=(select auth.uid()) and status<>'suspended');
create policy "conecta stores admin manage" on public.conecta_stores for all to authenticated using((select private.is_conecta_admin())) with check((select private.is_conecta_admin()));

create policy "conecta products public read active" on public.conecta_store_products for select to anon,authenticated using(status='active' and is_available=true and exists(select 1 from public.conecta_stores s where s.id=store_id and s.status='active'));
create policy "conecta products owner read" on public.conecta_store_products for select to authenticated using(owner_id=(select auth.uid()) or (select private.is_conecta_admin()));
create policy "conecta products owner insert pending" on public.conecta_store_products for insert to authenticated with check(owner_id=(select auth.uid()) and status='pending' and exists(select 1 from public.conecta_stores s where s.id=store_id and s.owner_id=(select auth.uid()) and s.status<>'suspended'));
create policy "conecta products owner update" on public.conecta_store_products for update to authenticated using(owner_id=(select auth.uid()) and exists(select 1 from public.conecta_stores s where s.id=store_id and s.owner_id=(select auth.uid()) and s.status<>'suspended')) with check(owner_id=(select auth.uid()) and exists(select 1 from public.conecta_stores s where s.id=store_id and s.owner_id=(select auth.uid()) and s.status<>'suspended'));
create policy "conecta products owner delete" on public.conecta_store_products for delete to authenticated using(owner_id=(select auth.uid()));
create policy "conecta products admin manage" on public.conecta_store_products for all to authenticated using((select private.is_conecta_admin())) with check((select private.is_conecta_admin()));

create or replace function public.guard_conecta_store_owner_fields() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if (select private.is_conecta_admin()) then return new; end if;
 if new.owner_id is distinct from old.owner_id or new.status is distinct from old.status then
  raise exception 'Store ownership and moderation status are controlled by administration';
 end if;
 return new;
end; $$;
create or replace function public.guard_conecta_product_owner_fields() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if (select private.is_conecta_admin()) then return new; end if;
 if new.owner_id is distinct from old.owner_id or new.store_id is distinct from old.store_id or new.status is distinct from old.status then
  raise exception 'Product ownership, store and moderation status are controlled by administration';
 end if;
 return new;
end; $$;
drop trigger if exists guard_conecta_store_owner_fields on public.conecta_stores;
create trigger guard_conecta_store_owner_fields before update on public.conecta_stores for each row execute function public.guard_conecta_store_owner_fields();
drop trigger if exists guard_conecta_product_owner_fields on public.conecta_store_products;
create trigger guard_conecta_product_owner_fields before update on public.conecta_store_products for each row execute function public.guard_conecta_product_owner_fields();

create table if not exists public.conecta_store_moderation_log (
 id bigint generated always as identity primary key,
 actor_id uuid not null references auth.users(id),
 store_id uuid references public.conecta_stores(id) on delete set null,
 product_id uuid references public.conecta_store_products(id) on delete set null,
 action text not null check(action in ('approved','rejected','suspended','unsuspended')),
 details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.conecta_store_moderation_log enable row level security;
revoke all on public.conecta_store_moderation_log from anon,authenticated;
grant select,insert on public.conecta_store_moderation_log to authenticated;
create policy "conecta store moderation admin read" on public.conecta_store_moderation_log for select to authenticated using((select private.is_conecta_admin()));
create policy "conecta store moderation admin insert" on public.conecta_store_moderation_log for insert to authenticated with check(actor_id=(select auth.uid()) and (select private.is_conecta_admin()));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('store-media','store-media',true,5242880,array['image/jpeg','image/png','image/webp','image/avif'])
on conflict(id) do update set public=excluded.public,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create policy "conecta store media owner upload" on storage.objects for insert to authenticated with check(bucket_id='store-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.conecta_stores s where s.id::text=(storage.foldername(name))[2] and s.owner_id=(select auth.uid())));
create policy "conecta store media owner update" on storage.objects for update to authenticated using(bucket_id='store-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.conecta_stores s where s.id::text=(storage.foldername(name))[2] and s.owner_id=(select auth.uid()))) with check(bucket_id='store-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.conecta_stores s where s.id::text=(storage.foldername(name))[2] and s.owner_id=(select auth.uid())));
create policy "conecta store media owner delete" on storage.objects for delete to authenticated using(bucket_id='store-media' and (storage.foldername(name))[1]=(select auth.uid())::text and exists(select 1 from public.conecta_stores s where s.id::text=(storage.foldername(name))[2] and s.owner_id=(select auth.uid())));
create policy "conecta store media admin manage" on storage.objects for all to authenticated using(bucket_id='store-media' and (select private.is_conecta_admin())) with check(bucket_id='store-media' and (select private.is_conecta_admin()));
comment on table public.conecta_stores is 'Independent Loja Conecta storefronts, moderated before publication.';
comment on table public.conecta_store_products is 'Products belonging to one Loja Conecta store, moderated before publication.';


-- Keep update timestamps current and allow secure image replacement (Storage upsert).
create or replace function public.set_conecta_store_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_conecta_store_updated_at on public.conecta_stores;
create trigger set_conecta_store_updated_at
before update on public.conecta_stores
for each row execute function public.set_conecta_store_updated_at();

drop trigger if exists set_conecta_product_updated_at on public.conecta_store_products;
create trigger set_conecta_product_updated_at
before update on public.conecta_store_products
for each row execute function public.set_conecta_store_updated_at();

create policy "conecta store media owner read"
on storage.objects for select to authenticated
using (bucket_id = 'store-media' and (storage.foldername(name))[1] = (select auth.uid())::text and exists(select 1 from public.conecta_stores s where s.id::text=(storage.foldername(name))[2] and s.owner_id=(select auth.uid())));

