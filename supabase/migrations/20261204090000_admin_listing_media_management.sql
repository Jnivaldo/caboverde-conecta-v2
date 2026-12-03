-- Allow Conecta administrators to manage photos for any published listing.
-- Admin uploads live in the administrator's own Storage folder; listing_media.owner_id
-- remains the actual listing owner for data consistency.
drop policy if exists listing_media_admin_insert on public.listing_media;
create policy listing_media_admin_insert
on public.listing_media
for insert to authenticated
with check (
  public.is_conecta_admin()
  and exists (select 1 from public.listings l where l.id = listing_media.listing_id and l.listing_status = 'published')
);

drop policy if exists listing_media_admin_delete on public.listing_media;
create policy listing_media_admin_delete
on public.listing_media
for delete to authenticated
using (
  public.is_conecta_admin()
  and exists (select 1 from public.listings l where l.id = listing_media.listing_id and l.listing_status = 'published')
);

-- The existing listing_media_owner_upload Storage policy already limits uploads
-- to the authenticated user's own folder, which the admin component uses.
