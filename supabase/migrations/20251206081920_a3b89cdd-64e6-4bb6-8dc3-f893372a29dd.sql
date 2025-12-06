-- Drop the problematic policy that exposes email/phone
DROP POLICY IF EXISTS "Authenticated users can view stylist profiles" ON public.profiles;

-- Create a security definer function to get only public stylist info
-- This prevents direct access to email/phone while allowing stylist search
CREATE OR REPLACE FUNCTION public.get_stylist_public_profile(stylist_id uuid)
RETURNS TABLE (
  id uuid,
  full_name text,
  profile_image_url text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    p.id,
    p.full_name,
    p.profile_image_url
  FROM public.profiles p
  INNER JOIN public.stylist_profiles sp ON sp.id = p.id
  WHERE p.id = stylist_id;
$$;

-- Create a function to get all stylists' public info for search/listing
CREATE OR REPLACE FUNCTION public.get_all_stylists_public_profiles()
RETURNS TABLE (
  id uuid,
  full_name text,
  profile_image_url text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT 
    p.id,
    p.full_name,
    p.profile_image_url
  FROM public.profiles p
  INNER JOIN public.stylist_profiles sp ON sp.id = p.id;
$$;