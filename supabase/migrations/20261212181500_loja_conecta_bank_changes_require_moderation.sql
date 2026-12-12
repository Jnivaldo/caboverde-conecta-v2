-- Bank account changes are public buyer-facing payment instructions.
-- Re-review an active store after its bank details change.
create or replace function public.guard_conecta_store_owner_fields()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select private.is_conecta_admin()) then
    return new;
  end if;

  if new.owner_id is distinct from old.owner_id
     or new.status is distinct from old.status then
    raise exception 'Store ownership and moderation status are controlled by administration';
  end if;

  if old.status = 'active' and (
       new.store_name is distinct from old.store_name
    or new.slug is distinct from old.slug
    or new.category is distinct from old.category
    or new.description is distinct from old.description
    or new.island is distinct from old.island
    or new.municipality is distinct from old.municipality
    or new.whatsapp is distinct from old.whatsapp
    or new.phone is distinct from old.phone
    or new.cover_path is distinct from old.cover_path
    or new.logo_path is distinct from old.logo_path
    or new.has_transport is distinct from old.has_transport
    or new.bank_name is distinct from old.bank_name
    or new.bank_account_holder is distinct from old.bank_account_holder
    or new.bank_nib is distinct from old.bank_nib
    or new.bank_iban is distinct from old.bank_iban
  ) then
    new.status := 'pending';
  end if;

  return new;
end;
$$;
