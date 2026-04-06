-- Remove test/seed stylist data that should not appear in production
-- Deletes any stylist profile where the display name is "Test Stylist"
DELETE FROM public.stylist_profiles
WHERE id IN (
  SELECT id FROM public.profiles
  WHERE LOWER(full_name) = 'test stylist'
    AND role = 'stylist'
);

DELETE FROM public.profiles
WHERE LOWER(full_name) = 'test stylist'
  AND role = 'stylist';
