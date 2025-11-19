-- Create storage bucket for hair images
INSERT INTO storage.buckets (id, name, public)
VALUES ('hair-images', 'hair-images', true);

-- Allow authenticated users to upload their own hair images
CREATE POLICY "Users can upload hair images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'hair-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to view their own hair images
CREATE POLICY "Users can view own hair images"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'hair-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow public viewing of hair images (for stylists to see)
CREATE POLICY "Anyone can view hair images"
ON storage.objects FOR SELECT
USING (bucket_id = 'hair-images');

-- Allow users to delete their own hair images
CREATE POLICY "Users can delete own hair images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'hair-images' AND auth.uid()::text = (storage.foldername(name))[1]);