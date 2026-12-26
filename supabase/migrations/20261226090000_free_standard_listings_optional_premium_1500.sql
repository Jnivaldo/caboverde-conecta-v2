-- Standard marketplace listings are free without campaign limits.
-- Premium is an optional, paid 30-day promotion at CVE 1,500.
-- Existing listings and historical payment/promotion records are preserved.

CREATE OR REPLACE FUNCTION public.submit_listing(
  p_title text,
  p_category text,
  p_subcategory text,
  p_island text,
  p_municipality text,
  p_price text,
  p_description text,
  p_whatsapp text,
  p_phone text,
  p_image_url text
)
RETURNS public.listings
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_email text := auth.jwt() ->> 'email';
  v_listing public.listings;
BEGIN
  IF v_user_id IS NULL OR v_email IS NULL THEN
    RAISE EXCEPTION 'AUTHENTICATION_REQUIRED';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = v_user_id AND p.account_state = 'active'
  ) THEN
    RAISE EXCEPTION 'ACCOUNT_NOT_ACTIVE';
  END IF;

  IF char_length(trim(coalesce(p_title, ''))) < 1
     OR char_length(trim(coalesce(p_title, ''))) > 100
     OR char_length(trim(coalesce(p_category, ''))) < 1
     OR char_length(trim(coalesce(p_category, ''))) > 60
     OR char_length(trim(coalesce(p_subcategory, ''))) > 80
     OR char_length(trim(coalesce(p_island, ''))) < 1
     OR char_length(trim(coalesce(p_municipality, ''))) < 1
     OR char_length(trim(coalesce(p_price, ''))) > 60
     OR char_length(coalesce(p_description, '')) > 3000
     OR char_length(coalesce(p_whatsapp, '')) > 20
     OR char_length(coalesce(p_phone, '')) > 20
     OR char_length(coalesce(p_image_url, '')) > 2048 THEN
    RAISE EXCEPTION 'INVALID_LISTING_DATA';
  END IF;

  IF nullif(trim(coalesce(p_image_url, '')), '') IS NOT NULL
     AND lower(trim(p_image_url)) NOT LIKE 'https://%' THEN
    RAISE EXCEPTION 'INVALID_IMAGE_URL';
  END IF;

  IF coalesce(trim(p_whatsapp, ''), '') = '' AND coalesce(trim(p_phone, ''), '') = '' THEN
    RAISE EXCEPTION 'CONTACT_REQUIRED';
  END IF;

  IF (nullif(trim(p_whatsapp), '') IS NOT NULL
      AND char_length(regexp_replace(p_whatsapp, '[^0-9]', '', 'g')) NOT BETWEEN 7 AND 15)
     OR (nullif(trim(p_phone), '') IS NOT NULL
      AND char_length(regexp_replace(p_phone, '[^0-9]', '', 'g')) NOT BETWEEN 7 AND 15) THEN
    RAISE EXCEPTION 'INVALID_CONTACT';
  END IF;

  INSERT INTO public.listings (
    owner_id, owner_email, title, category, subcategory, island,
    municipality, price, description, whatsapp, phone, image_url,
    listing_status, payment_status, payment_method, proof_ref, slot_number, expires_at
  )
  VALUES (
    v_user_id, v_email, trim(p_title),
    trim(coalesce(nullif(p_category, ''), 'Outros')),
    coalesce(nullif(trim(p_subcategory), ''), 'Geral'),
    trim(p_island), trim(p_municipality),
    coalesce(nullif(trim(p_price), ''), 'Preço sob consulta'),
    coalesce(p_description, ''), coalesce(p_whatsapp, ''),
    coalesce(p_phone, ''), coalesce(p_image_url, ''),
    CASE WHEN nullif(trim(coalesce(p_image_url, '')), '') IS NOT NULL THEN 'published' ELSE 'pending' END,
    'confirmed', 'other', NULL, NULL, NULL
  )
  RETURNING * INTO v_listing;

  RETURN v_listing;
END;
$function$;

-- The former paid-standard-listing RPC must no longer be callable.
REVOKE ALL ON FUNCTION public.submit_paid_listing(text,text,text,text,text,text,text,text,text,text,boolean)
  FROM PUBLIC, anon, authenticated;

-- Stop exposing the retired launch-campaign counter to public clients.
REVOKE ALL ON FUNCTION public.get_launch_campaign_status() FROM PUBLIC, anon, authenticated;

-- Preserve historical Premium transactions while setting the only new price to CVE 1,500.
ALTER TABLE public.listing_featured_promotions
  ALTER COLUMN amount_cve SET DEFAULT 1500;
ALTER TABLE public.listing_featured_promotions
  DROP CONSTRAINT IF EXISTS listing_featured_promotions_amount_cve_check;
ALTER TABLE public.listing_featured_promotions
  ADD CONSTRAINT listing_featured_promotions_amount_cve_check
  CHECK (amount_cve IN (1000, 1500, 2500));

CREATE OR REPLACE FUNCTION public.request_listing_featured_promotion(
  p_listing_id uuid,
  p_bank text DEFAULT 'BCA'
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_request_id uuid;
  v_listing public.listings%ROWTYPE;
  v_code text;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'AUTHENTICATION_REQUIRED';
  END IF;
  IF p_bank NOT IN ('BCA', 'BCN') THEN
    RAISE EXCEPTION 'INVALID_BANK';
  END IF;

  SELECT * INTO v_listing
  FROM public.listings
  WHERE id = p_listing_id AND owner_id = v_user_id
  FOR UPDATE;

  IF NOT FOUND OR v_listing.listing_status <> 'published' THEN
    RAISE EXCEPTION 'LISTING_NOT_ELIGIBLE_FOR_PREMIUM';
  END IF;

  UPDATE public.listing_featured_promotions
  SET status = 'expired'
  WHERE listing_id = p_listing_id
    AND status = 'active'
    AND featured_until <= now();

  IF v_listing.is_featured AND v_listing.featured_until > now() THEN
    RAISE EXCEPTION 'FEATURED_ALREADY_ACTIVE';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.listing_featured_promotions
    WHERE listing_id = p_listing_id
      AND status IN ('pending_payment', 'active')
  ) THEN
    RAISE EXCEPTION 'FEATURED_REQUEST_ALREADY_OPEN';
  END IF;

  LOOP
    v_code := 'CVC' || lpad((floor(random() * 10000)::integer)::text, 4, '0');
    EXIT WHEN NOT EXISTS (
      SELECT 1 FROM public.listing_featured_promotions WHERE payment_code = v_code
    ) AND NOT EXISTS (
      SELECT 1 FROM public.listing_payment_submissions WHERE payment_code = v_code
    );
  END LOOP;

  INSERT INTO public.listing_featured_promotions (
    listing_id, owner_id, amount_cve, duration_days, status,
    bank, payment_code, payment_reference
  )
  VALUES (
    p_listing_id, v_user_id, 1500, 30, 'pending_payment',
    p_bank, v_code, v_code
  )
  RETURNING id INTO v_request_id;

  RETURN v_request_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.request_listing_featured_promotion(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.request_listing_featured_promotion(uuid, text) TO authenticated;
