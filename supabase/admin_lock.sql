-- Run this in Supabase SQL Editor after schema.sql
-- Locks write access to a single admin email.

-- Drop broad authenticated write policies if they exist
DROP POLICY IF EXISTS "auth insert shows" ON public.shows;
DROP POLICY IF EXISTS "auth update shows" ON public.shows;
DROP POLICY IF EXISTS "auth delete shows" ON public.shows;
DROP POLICY IF EXISTS "auth insert episodes" ON public.episodes;
DROP POLICY IF EXISTS "auth update episodes" ON public.episodes;
DROP POLICY IF EXISTS "auth delete episodes" ON public.episodes;

-- Create admin-email restricted write policies
CREATE POLICY "admin insert shows"
ON public.shows FOR INSERT
TO authenticated
WITH CHECK ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');

CREATE POLICY "admin update shows"
ON public.shows FOR UPDATE
TO authenticated
USING ((auth.jwt() ->> 'email') = 'donoso420@icloud.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');

CREATE POLICY "admin delete shows"
ON public.shows FOR DELETE
TO authenticated
USING ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');

CREATE POLICY "admin insert episodes"
ON public.episodes FOR INSERT
TO authenticated
WITH CHECK ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');

CREATE POLICY "admin update episodes"
ON public.episodes FOR UPDATE
TO authenticated
USING ((auth.jwt() ->> 'email') = 'donoso420@icloud.com')
WITH CHECK ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');

CREATE POLICY "admin delete episodes"
ON public.episodes FOR DELETE
TO authenticated
USING ((auth.jwt() ->> 'email') = 'donoso420@icloud.com');
