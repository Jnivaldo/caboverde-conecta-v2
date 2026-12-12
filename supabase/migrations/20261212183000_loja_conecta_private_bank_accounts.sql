-- Private bank-account settings for each Loja Conecta seller.
-- Buyer-facing payment instructions will only be exposed by a future, controlled checkout flow.
create table if not exists public.conecta_store_bank_accounts (
  store_id uuid primary key references public.conecta_stores(id) on delete cascade,
  owner_id uuid not null references auth.users(id) on delete cascade,
  bank_name text not null check (char_length(btrim(bank_name)) between 2 and 100),
  account_holder text not null check (char_length(btrim(account_holder)) between 2 and 120),
  nib text,
  iban text,
  updated_at timestamptz not null default now(),
  constraint conecta_store_bank_nib_format check (nib is null or nib ~ '^[0-9 ]{10,40}$'),
  constraint conecta_store_bank_iban_format check (iban is null or iban ~* '^CV[0-9A-Z ]{20,40}$'),
  constraint conecta_store_bank_has_transfer_key check (
    nullif(regexp_replace(coalesce(nib,''),'\\s','','g'),'') is not null
    or nullif(regexp_replace(coalesce(iban,''),'\\s','','g'),'') is not null
  )
);

create index if not exists conecta_store_bank_accounts_owner_idx
  on public.conecta_store_bank_accounts(owner_id);

alter table public.conecta_store_bank_accounts enable row level security;
revoke all on public.conecta_store_bank_accounts from public, anon, authenticated;
grant select, insert, update, delete on public.conecta_store_bank_accounts to authenticated;

create policy "conecta bank details owner or admin read"
on public.conecta_store_bank_accounts for select to authenticated
using (owner_id = (select auth.uid()) or (select private.is_conecta_admin()));

create policy "conecta bank details owner insert"
on public.conecta_store_bank_accounts for insert to authenticated
with check (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid()) and s.status <> 'suspended'
  )
);

create policy "conecta bank details owner or admin update"
on public.conecta_store_bank_accounts for update to authenticated
using (owner_id = (select auth.uid()) or (select private.is_conecta_admin()))
with check (
  (owner_id = (select auth.uid()) and exists (
    select 1 from public.conecta_stores s
    where s.id = store_id and s.owner_id = (select auth.uid()) and s.status <> 'suspended'
  ))
  or (select private.is_conecta_admin())
);

create policy "conecta bank details owner or admin delete"
on public.conecta_store_bank_accounts for delete to authenticated
using (owner_id = (select auth.uid()) or (select private.is_conecta_admin()));

create or replace function private.guard_conecta_store_bank_account()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_owner_id uuid;
  v_store_status text;
  v_admin boolean := (select private.is_conecta_admin());
begin
  if auth.uid() is null then
    raise exception 'Inicie sessão para gerir os dados bancários.';
  end if;

  select s.owner_id, s.status
    into v_owner_id, v_store_status
  from public.conecta_stores s
  where s.id = new.store_id;

  if not found then
    raise exception 'Loja não encontrada.';
  end if;

  if not v_admin and v_owner_id <> auth.uid() then
    raise exception 'Só o proprietário da loja pode alterar estes dados.';
  end if;

  if tg_op = 'UPDATE' then
    if new.store_id is distinct from old.store_id
       or new.owner_id is distinct from old.owner_id then
      raise exception 'A loja e o proprietário dos dados bancários não podem ser alterados.';
    end if;
  elsif new.owner_id is distinct from v_owner_id then
    raise exception 'O proprietário dos dados bancários não corresponde ao proprietário da loja.';
  end if;

  if not v_admin and v_store_status = 'active' and (
       tg_op = 'INSERT'
       or new.bank_name is distinct from old.bank_name
       or new.account_holder is distinct from old.account_holder
       or new.nib is distinct from old.nib
       or new.iban is distinct from old.iban
  ) then
    update public.conecta_stores
       set status = 'pending'
     where id = new.store_id and status = 'active';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

revoke all on function private.guard_conecta_store_bank_account() from public, anon, authenticated;
drop trigger if exists guard_conecta_store_bank_account on public.conecta_store_bank_accounts;
create trigger guard_conecta_store_bank_account
before insert or update on public.conecta_store_bank_accounts
for each row execute function private.guard_conecta_store_bank_account();

comment on table public.conecta_store_bank_accounts is
  'Private bank details supplied by a Loja Conecta owner. Readable only by the owner and authorized platform admins; never exposed in the public directory.';
