-- Protect private listing metadata from anonymous and unrelated signed-in users.
--
-- Public browsing is served through public.public_listings, a deliberately
-- limited projection (no owner IDs/emails, payment references/status or
-- moderation notes). The view is owned by postgres and uses a security barrier;
-- its WHERE clause restricts rows to published, non-expired listings.
--
-- Authenticated users read full rows only when they own them or are admins.
-- The frontend therefore loads the public view for browsing, then separately
-- loads the current user's own rows (or all rows for an authorized admin).

REVOKE SELECT ON TABLE public.listings FROM anon;

ALTER VIEW public.public_listings
  SET (security_invoker = false, security_barrier = true);

DROP POLICY IF EXISTS "owner read own listings" ON public.listings;

CREATE POLICY "owner and admin read listings"
  ON public.listings
  FOR SELECT
  TO authenticated
  USING (
    owner_id = (SELECT auth.uid())
    OR (SELECT is_conecta_admin())
  );
