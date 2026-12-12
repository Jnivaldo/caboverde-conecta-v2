-- Loja Conecta: bank transfer instructions supplied by each store owner.
-- The public directory does not select these fields; buyer-facing display is handled by checkout.
alter table public.conecta_stores
  add column if not exists bank_name text,
  add column if not exists bank_account_holder text,
  add column if not exists bank_nib text,
  add column if not exists bank_iban text;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'conecta_stores_bank_name_length') then
    alter table public.conecta_stores add constraint conecta_stores_bank_name_length
      check (bank_name is null or char_length(btrim(bank_name)) between 2 and 100);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'conecta_stores_bank_holder_length') then
    alter table public.conecta_stores add constraint conecta_stores_bank_holder_length
      check (bank_account_holder is null or char_length(btrim(bank_account_holder)) between 2 and 120);
  end if;
  if not exists (select 1 from pg_constraint where conname = 'conecta_stores_bank_nib_format') then
    alter table public.conecta_stores add constraint conecta_stores_bank_nib_format
      check (bank_nib is null or bank_nib ~ '^[0-9 ]{10,40}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'conecta_stores_bank_iban_format') then
    alter table public.conecta_stores add constraint conecta_stores_bank_iban_format
      check (bank_iban is null or bank_iban ~* '^CV[0-9A-Z ]{20,40}$');
  end if;
end;
$$;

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

comment on column public.conecta_stores.bank_name is 'Bank name supplied by the store owner for direct bank transfer.';
comment on column public.conecta_stores.bank_account_holder is 'Account holder supplied by the store owner.';
comment on column public.conecta_stores.bank_nib is 'NIB supplied by the store owner for direct bank transfer.';
comment on column public.conecta_stores.bank_iban is 'IBAN supplied by the store owner for direct bank transfer.';
