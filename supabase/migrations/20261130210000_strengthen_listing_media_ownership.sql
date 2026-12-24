-- Keep listing media attached to listings owned by the same account.
-- Also prevent an owner from moving an object outside their own storage folder.

ALTER POLICY listing_media_owner_update
  ON public.listing_media
  WITH CHECK (
    owner_id = (SELECT auth.uid())
    AND EXISTS (
      SELECT 1
      FROM public.listings l
      WHERE l.id = listing_media.listing_id
        AND l.owner_id = (SELECT auth.uid())
    )
  );

ALTER POLICY listing_media_owner_update
  ON storage.objects
  WITH CHECK (
    bucket_id = 'listing-media'
    AND owner_id = (SELECT (auth.uid())::text)
    AND (storage.foldername(name))[1] = (SELECT (auth.uid())::text)
  );
