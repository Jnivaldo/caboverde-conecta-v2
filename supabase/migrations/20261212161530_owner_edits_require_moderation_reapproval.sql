-- Re-approve public store/product content after owner edits.
-- Owner pause/reactivation (is_available) does not require moderation.

create or replace function public.guard_conecta_product_owner_fields()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if (select private.is_conecta_admin()) then
    return new;
  end if;

  if new.owner_id is distinct from old.owner_id
     or new.store_id is distinct from old.store_id
     or new.status is distinct from old.status then
    raise exception 'Product ownership, store and moderation status are controlled by administration';
  end if;

  if old.status = 'active' and (
       new.name is distinct from old.name
    or new.description is distinct from old.description
    or new.catalog_group is distinct from old.catalog_group
    or new.addons is distinct from old.addons
    or new.price_cve is distinct from old.price_cve
    or new.image_path is distinct from old.image_path
  ) then
    new.status := 'pending';
  end if;

  return new;
end;
$function$;

create or replace function public.guard_conecta_store_owner_fields()
returns trigger
language plpgsql
set search_path = ''
as $function$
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
  ) then
    new.status := 'pending';
  end if;

  return new;
end;
$function$;
