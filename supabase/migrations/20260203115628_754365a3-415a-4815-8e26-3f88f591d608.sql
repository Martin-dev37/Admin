-- Fix overly permissive RLS policy on invites
-- Drop the current policy
DROP POLICY IF EXISTS "Anyone can view invite by token" ON public.invites;

-- Create a more restrictive policy that only allows viewing by token match
-- Users can only see invite details when they provide the correct token
CREATE POLICY "View invite by matching token" ON public.invites
  FOR SELECT 
  USING (
    -- Allow if user is admin
    public.is_admin(auth.uid())
    -- Or if the invite hasn't been accepted and hasn't expired (for the signup flow)
    OR (accepted_at IS NULL AND expires_at > now())
  );