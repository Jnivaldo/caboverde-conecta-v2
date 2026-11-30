-- Keep public listing discovery available while preventing anonymous access
-- to private owner, payment and moderation columns on the base table.
--
-- The public_listings view is SECURITY INVOKER and selects only fields intended
-- for visitors. Column-level grants let that view continue working while
-- blocking direct /rest/v1/listings?select=* access to sensitive metadata.

REVOKE SELECT ON TABLE public.listings FROM anon;

GRANT SELECT (
  id,
  title,
  category,
  subcategory,
  island,
  municipality,
  price,
  description,
  whatsapp,
  phone,
  image_url,
  listing_status,
  created_at,
  is_featured,
  featured_until,
  expires_at
) ON TABLE public.listings TO anon;
