create table if not exists public.conecta_store_bank_details (
  store_id uuid primary key references public.conecta_stores(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  bank_name text not null,
  account_holder text not null,
  account_number text,
  nib text,
  iban text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint conecta_store_bank_details_identifier_required check (
    nullif(trim(coalesce(account_number, '')), '') is not null
    or nullif(trim(coalesce(nib, '')), '') is not null
    or nullif(trim(coalesce(iban, '')), '') is not null
  )
);

alter table public.conecta_store_bank_details enable row level security;
revoke all on public.conecta_store_bank_details from anon, authenticated;
grant select, insert, update on public.conecta_store_bank_details to authenticated;

create policy "conecta store bank owner read"
on public.conecta_store_bank_details for select to authenticated
using (owner_id = (select auth.uid()) or (select private.is_conecta_admin()));

create policy "conecta store bank owner insert"
on public.conecta_store_bank_details for insert to authenticated
with check (
  (owner_id = (select auth.uid()) and exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid()) and s.status <> 'suspended'
  )) or (select private.is_conecta_admin())
);

create policy "conecta store bank owner update"
on public.conecta_store_bank_details for update to authenticated
using (owner_id = (select auth.uid()) or (select private.is_conecta_admin()))
with check (
  (owner_id = (select auth.uid()) and exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid()) and s.status <> 'suspended'
  )) or (select private.is_conecta_admin())
);
