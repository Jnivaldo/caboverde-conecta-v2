-- Loja Conecta: direct bank transfer details per store.
-- Public buyers can read only these four payment-instruction columns.
-- Authenticated owners may write them subject to the existing store RLS policy.
-- Orders keep an immutable snapshot of the bank details shown at order creation.
alter table public.conecta_stores
  add column if not exists bank_name text,
  add column if not exists bank_account_holder text,
  add column if not exists bank_nib text,
  add column if not exists bank_iban text;

alter table public.conecta_stores
  add constraint conecta_stores_bank_name_length check (bank_name is null or char_length(btrim(bank_name)) between 2 and 100),
  add constraint conecta_stores_bank_holder_length check (bank_account_holder is null or char_length(btrim(bank_account_holder)) between 2 and 120),
  add constraint conecta_stores_bank_nib_format check (bank_nib is null or bank_nib ~ '^[0-9 ]{10,40}$'),
  add constraint conecta_stores_bank_iban_format check (bank_iban is null or bank_iban ~* '^CV[0-9A-Z ]{20,40}$');

grant select (bank_name, bank_account_holder, bank_nib, bank_iban)
  on public.conecta_stores to anon, authenticated;
grant insert (bank_name, bank_account_holder, bank_nib, bank_iban)
  on public.conecta_stores to authenticated;
grant update (bank_name, bank_account_holder, bank_nib, bank_iban)
  on public.conecta_stores to authenticated;
revoke insert (bank_name, bank_account_holder, bank_nib, bank_iban),
       update (bank_name, bank_account_holder, bank_nib, bank_iban),
       references (bank_name, bank_account_holder, bank_nib, bank_iban)
  on public.conecta_stores from anon;

alter table public.conecta_store_orders
  add column if not exists payment_bank_name_snapshot text,
  add column if not exists payment_account_holder_snapshot text,
  add column if not exists payment_nib_snapshot text,
  add column if not exists payment_iban_snapshot text;

create or replace function private.snapshot_conecta_order_bank_details()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  select s.bank_name, s.bank_account_holder, s.bank_nib, s.bank_iban
    into new.payment_bank_name_snapshot, new.payment_account_holder_snapshot,
         new.payment_nib_snapshot, new.payment_iban_snapshot
  from public.conecta_stores s
  where s.id = new.store_id;
  return new;
end;
$$;

revoke all on function private.snapshot_conecta_order_bank_details() from public, anon, authenticated;
drop trigger if exists conecta_order_bank_snapshot on public.conecta_store_orders;
create trigger conecta_order_bank_snapshot
before insert on public.conecta_store_orders
for each row execute function private.snapshot_conecta_order_bank_details();

comment on column public.conecta_stores.bank_name is 'Public bank name used by buyers for direct bank transfer to this store.';
comment on column public.conecta_stores.bank_account_holder is 'Public account holder name for direct transfer to this store.';
comment on column public.conecta_stores.bank_nib is 'Public NIB supplied by the store owner for direct transfer.';
comment on column public.conecta_stores.bank_iban is 'Public IBAN supplied by the store owner for direct transfer.';
comment on column public.conecta_store_orders.payment_nib_snapshot is 'Bank transfer details copied from the store at order creation; never auto-confirms payment.';
