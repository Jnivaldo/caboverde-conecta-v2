-- Give launch-campaign listings a calendar-month three-month term.
-- Paid listings keep the existing 30-day expires_at column default.
-- Existing listings are intentionally not modified by this migration.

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
  v_slots integer;
  v_slot integer;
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

  IF coalesce(trim(p_whatsapp), '') = '' AND coalesce(trim(p_phone), '') = '' THEN
    RAISE EXCEPTION 'CONTACT_REQUIRED';
  END IF;

  IF (nullif(trim(p_whatsapp), '') IS NOT NULL
      AND char_length(regexp_replace(p_whatsapp, '[^0-9]', '', 'g')) NOT BETWEEN 7 AND 15)
     OR (nullif(trim(p_phone), '') IS NOT NULL
      AND char_length(regexp_replace(p_phone, '[^0-9]', '', 'g')) NOT BETWEEN 7 AND 15) THEN
    RAISE EXCEPTION 'INVALID_CONTACT';
  END IF;

  SELECT s.slots_claimed INTO v_slots
  FROM public.launch_campaign_state s
  WHERE s.id = true
  FOR UPDATE;

  IF v_slots IS NULL THEN
    RAISE EXCEPTION 'CAMPAIGN_COUNTER_UNAVAILABLE';
  END IF;

  IF v_slots >= 50 THEN
    RAISE EXCEPTION 'CAMPAIGN_FULL_PAYMENT_NOT_AVAILABLE';
  END IF;

  UPDATE public.launch_campaign_state
  SET slots_claimed = slots_claimed + 1, updated_at = now()
  WHERE id = true
  RETURNING slots_claimed INTO v_slot;

  INSERT INTO public.listings (
    owner_id, owner_email, title, category, subcategory, island,
    municipality, price, description, whatsapp, phone, image_url,
    listing_status, payment_status, payment_method, proof_ref, slot_number,
    expires_at
  )
  VALUES (
    v_user_id, v_email, trim(p_title), trim(coalesce(nullif(p_category, ''), 'Outros')),
    coalesce(nullif(trim(p_subcategory), ''), 'Geral'),
    trim(p_island), trim(p_municipality),
    coalesce(nullif(trim(p_price), ''), 'Preço sob consulta'),
    coalesce(p_description, ''), coalesce(p_whatsapp, ''), coalesce(p_phone, ''),
    coalesce(p_image_url, ''),
    CASE WHEN nullif(trim(coalesce(p_image_url, '')), '') IS NOT NULL THEN 'published' ELSE 'pending' END,
    'confirmed', 'free_launch', 'CAMPANHA-50-GRATIS', v_slot,
    now() + interval '3 months'
  )
  RETURNING * INTO v_listing;

  RETURN v_listing;
END;
$function$;
