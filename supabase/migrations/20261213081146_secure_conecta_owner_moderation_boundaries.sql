create or replace function private.prevent_conecta_owner_moderation_changes()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  if (select private.is_conecta_admin()) then return new; end if;
  if old.owner_id = (select auth.uid()) then
    if new.owner_id is distinct from old.owner_id then raise exception 'O proprietário não pode ser alterado.'; end if;
    if new.status is distinct from old.status then raise exception 'A aprovação só pode ser alterada pela administração.'; end if;
    if tg_table_name = 'conecta_stores' then
      if row(new.store_name,new.slug,new.category,new.description,new.island,new.municipality,new.whatsapp,new.phone,new.cover_path,new.logo_path,new.has_transport) is distinct from row(old.store_name,old.slug,old.category,old.description,old.island,old.municipality,old.whatsapp,old.phone,old.cover_path,old.logo_path,old.has_transport) then new.status := 'pending'; end if;
    elsif tg_table_name = 'conecta_store_products' then
      if row(new.store_id,new.name,new.description,new.price_cve,new.image_path,new.is_available,new.catalog_group,new.addons) is distinct from row(old.store_id,old.name,old.description,old.price_cve,old.image_path,old.is_available,old.catalog_group,old.addons) then new.status := 'pending'; end if;
    end if;
  end if;
  return new;
end;
$$;
drop trigger if exists conecta_stores_owner_moderation_guard on public.conecta_stores;
create trigger conecta_stores_owner_moderation_guard before update on public.conecta_stores for each row execute function private.prevent_conecta_owner_moderation_changes();
drop trigger if exists conecta_store_products_owner_moderation_guard on public.conecta_store_products;
create trigger conecta_store_products_owner_moderation_guard before update on public.conecta_store_products for each row execute function private.prevent_conecta_owner_moderation_changes();