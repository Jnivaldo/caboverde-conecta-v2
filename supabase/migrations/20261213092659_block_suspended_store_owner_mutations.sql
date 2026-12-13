-- Prevent owners from mutating store media or deleting products while their store is suspended.
-- Admin moderation access and owner read access remain unchanged.

drop policy if exists "conecta store media owner upload" on storage.objects;
create policy "conecta store media owner upload"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'store-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.conecta_stores s
    where s.id::text = (storage.foldername(objects.name))[2]
      and s.owner_id = (select auth.uid())
      and s.status is distinct from 'suspended'
  )
);

drop policy if exists "conecta store media owner update" on storage.objects;
create policy "conecta store media owner update"
on storage.objects for update to authenticated
using (
  bucket_id = 'store-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.conecta_stores s
    where s.id::text = (storage.foldername(objects.name))[2]
      and s.owner_id = (select auth.uid())
      and s.status is distinct from 'suspended'
  )
)
with check (
  bucket_id = 'store-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.conecta_stores s
    where s.id::text = (storage.foldername(objects.name))[2]
      and s.owner_id = (select auth.uid())
      and s.status is distinct from 'suspended'
  )
);

drop policy if exists "conecta store media owner delete" on storage.objects;
create policy "conecta store media owner delete"
on storage.objects for delete to authenticated
using (
  bucket_id = 'store-media'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and exists (
    select 1 from public.conecta_stores s
    where s.id::text = (storage.foldername(objects.name))[2]
      and s.owner_id = (select auth.uid())
      and s.status is distinct from 'suspended'
  )
);

drop policy if exists "conecta products owner delete" on public.conecta_store_products;
create policy "conecta products owner delete"
on public.conecta_store_products for delete to authenticated
using (
  owner_id = (select auth.uid())
  and exists (
    select 1 from public.conecta_stores s
    where s.id = conecta_store_products.store_id
      and s.owner_id = (select auth.uid())
      and s.status is distinct from 'suspended'
  )
);
