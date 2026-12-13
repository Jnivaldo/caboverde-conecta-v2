-- Align owner-edit behaviour with the moderation guard introduced in
-- 20261213081146_secure_conecta_owner_moderation_boundaries.
-- The older guards reject the pending status set by the newer guard, so
-- approved owners cannot edit their store or products. Keep the newer guard,
-- which protects owner/status fields and returns changed content to pending.

drop trigger if exists guard_conecta_store_owner_fields on public.conecta_stores;
drop trigger if exists guard_conecta_product_owner_fields on public.conecta_store_products;

-- Store and product creation/updates must always come from authenticated owners
-- or administrators. Guest checkout uses SECURITY DEFINER RPCs and does not
-- require anonymous table write privileges.
revoke insert, update, delete on table public.conecta_stores from anon;
revoke insert, update, delete on table public.conecta_store_products from anon;
