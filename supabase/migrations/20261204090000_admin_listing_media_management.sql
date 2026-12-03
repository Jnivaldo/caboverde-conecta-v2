-- Allow Conecta administrators to manage photos for any published listing.
-- Admin uploads live in the administrator's own Storage folder; listing_media.owner_id
-- remains the actual listing owner for data consistency.
drop policy if exists listing_media_admin_insert on public.listing_media;
create policy listing_media_admin_insert
on public.listing_media
for insert to authenticated
with check (
  public.is_conecta_admin()
  and exists (select 1 from public.listings l where l.id = listing_media.listing_id)
);

drop policy if exists listing_media_admin_delete on public.listing_media;
create policy listing_media_admin_delete
on public.listing_media
for delete to authenticated
using (public.is_conecta_admin());

drop policy if exists "admin upload listing media objects" on storage.objects;
create policy "admin upload listing media objects"
on storage.objects
for insert to authenticated
with check (
  bucket_id = 'listing-media'
  and (storage.foldername(name))[1] = auth.uid()::text
  and public.is_conecta_admin()
);
