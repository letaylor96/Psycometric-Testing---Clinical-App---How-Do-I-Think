CREATE TABLE public.test_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id text NOT NULL,
  test_type text NOT NULL,
  event text NOT NULL CHECK (event IN ('started','completed')),
  user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.test_events TO anon, authenticated;
GRANT ALL ON public.test_events TO service_role;
ALTER TABLE public.test_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can log test events" ON public.test_events FOR INSERT TO anon, authenticated
WITH CHECK (length(visit_id) <= 64 AND length(test_type) <= 40 AND (user_id IS NULL OR user_id = auth.uid()));