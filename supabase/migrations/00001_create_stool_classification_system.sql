/*
# Create Stool Classification System

## 1. New Tables
- `classification_results`
  - `id` (uuid, primary key, default: gen_random_uuid())
  - `image_url` (text, not null) - URL of the uploaded stool image
  - `bristol_type` (text, not null) - Bristol Stool Scale type (Type1-Type7)
  - `visible_characteristics` (text) - Description of visible characteristics
  - `confidence_score` (numeric) - Confidence score of the prediction (0-100)
  - `analysis_details` (jsonb) - Detailed analysis from the AI model
  - `created_at` (timestamptz, default: now())

## 2. Storage Bucket
- Create bucket: `app-806wrl0b1yip_stool_images`
  - Public bucket for image storage
  - Max file size: 1MB
  - Allowed MIME types: image/jpeg, image/png, image/webp

## 3. Security
- No RLS on `classification_results` table (public access for all users)
- Public read/write access to storage bucket (no authentication required)

## 4. Notes
- All users can upload images and view classification results
- Images are automatically compressed to under 1MB on the frontend
- Bristol Stool Scale types: Type1 (severe constipation) to Type7 (severe diarrhea)
*/

-- Create classification results table
CREATE TABLE IF NOT EXISTS classification_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  bristol_type text NOT NULL,
  visible_characteristics text,
  confidence_score numeric,
  analysis_details jsonb,
  created_at timestamptz DEFAULT now()
);

-- Create storage bucket for stool images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'app-806wrl0b1yip_stool_images',
  'app-806wrl0b1yip_stool_images',
  true,
  1048576,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy for public upload
CREATE POLICY "Public upload access" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (bucket_id = 'app-806wrl0b1yip_stool_images');

-- Create storage policy for public read
CREATE POLICY "Public read access" ON storage.objects
  FOR SELECT TO anon, authenticated
  USING (bucket_id = 'app-806wrl0b1yip_stool_images');

-- Create storage policy for public delete
CREATE POLICY "Public delete access" ON storage.objects
  FOR DELETE TO anon, authenticated
  USING (bucket_id = 'app-806wrl0b1yip_stool_images');