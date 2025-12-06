-- Drop the existing overly permissive SELECT policy
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;

-- Create a new policy that allows users to view only their own profile
-- This protects email and phone from being exposed to other users
CREATE POLICY "Users can view own profile"
ON public.profiles
FOR SELECT
USING (auth.uid() = id);

-- Create a separate policy for authenticated users to view basic stylist info
-- This allows the stylist search/listing functionality to work
-- but only exposes public info (full_name, profile_image_url) through application logic
CREATE POLICY "Authenticated users can view stylist profiles"
ON public.profiles
FOR SELECT
USING (
  auth.uid() IS NOT NULL 
  AND EXISTS (
    SELECT 1 FROM public.stylist_profiles 
    WHERE stylist_profiles.id = profiles.id
  )
);