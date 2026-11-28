-- =============================================================================
-- 0005_adventure_2_0_cms_outbox_audit.sql
-- Adventure OS 2.0 Extensions, Gateway CMS, Transactional Outbox, Audit Logs
-- =============================================================================

-- 1. ADVENTURE DNA & BUCKET LIST
CREATE TABLE IF NOT EXISTS public.customer_adventure_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  profile_slug text NOT NULL,
  dimensions jsonb NOT NULL DEFAULT '{}',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.bucket_list_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  experience_id uuid REFERENCES public.experiences(id) ON DELETE SET NULL,
  custom_goal text NOT NULL,
  priority integer NOT NULL DEFAULT 1,
  completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_bucket_list_user ON public.bucket_list_items (user_id);

-- 2. PRIVATE TIME CAPSULES & CONFIDENCE SELF-ASSESSMENTS
CREATE TABLE IF NOT EXISTS public.time_capsules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message_text text,
  media_storage_path text,
  unlock_event text NOT NULL,
  unlock_at timestamptz,
  unlocked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Strictly separated from instructor technical assessments
CREATE TABLE IF NOT EXISTS public.confidence_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  perceived_score integer NOT NULL CHECK (perceived_score BETWEEN 1 AND 5),
  reflection_note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. ADVENTURE TOGETHER (Collaborative Group Bookings extending public.bookings)
CREATE TABLE IF NOT EXISTS public.group_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organizer_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  experience_id uuid NOT NULL REFERENCES public.experiences(id),
  slot_id uuid REFERENCES public.capacity_slots(id),
  invite_code text NOT NULL UNIQUE,
  min_required integer NOT NULL CHECK (min_required >= 2),
  max_allowed integer NOT NULL CHECK (max_allowed >= min_required),
  deadline_at timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'provisional' CHECK (status IN (
    'provisional', 'partially_paid', 'confirmed', 'expired', 'cancelled'
  )),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.group_participants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  group_booking_id uuid NOT NULL REFERENCES public.group_bookings(id) ON DELETE CASCADE,
  participant_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  display_alias text NOT NULL,
  booking_id uuid REFERENCES public.bookings(id),
  paid boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. ADVENTURE WALLET LEDGER (Non-negative internal rights ledger)
CREATE TABLE IF NOT EXISTS public.wallet_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  unit_type text NOT NULL CHECK (unit_type IN ('session_credit', 'voucher_cop', 'promo_points')),
  direction text NOT NULL CHECK (direction IN ('credit', 'debit')),
  amount bigint NOT NULL CHECK (amount > 0),
  reference_id text NOT NULL,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, unit_type, direction, reference_id)
);

-- 5. CMS BLOCKS (Including RIDE OR FLY? Landing Gateway Manager)
CREATE TABLE IF NOT EXISTS public.pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  version integer NOT NULL DEFAULT 1,
  content_json jsonb NOT NULL DEFAULT '{}',
  updated_by uuid REFERENCES auth.users(id),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. TRANSACTIONAL OUTBOX, AUDIT LOGS & OPERATIONAL INCIDENTS
CREATE TABLE IF NOT EXISTS public.outbox_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  schema_version text NOT NULL DEFAULT '1.0',
  correlation_id uuid NOT NULL DEFAULT gen_random_uuid(),
  aggregate_id uuid NOT NULL,
  actor_id uuid,
  payload jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_outbox_unprocessed ON public.outbox_events (created_at) WHERE processed_at IS NULL;

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_user_id uuid REFERENCES auth.users(id),
  action text NOT NULL,
  target_table text NOT NULL,
  target_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.operational_incidents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reported_by uuid REFERENCES auth.users(id),
  brand_id text REFERENCES public.brands(id),
  flying_site_id uuid REFERENCES public.flying_sites(id),
  severity text NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  summary text NOT NULL,
  corrective_actions text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
ALTER TABLE public.customer_adventure_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bucket_list_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.time_capsules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.confidence_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.group_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallet_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outbox_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operational_incidents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "dna_own" ON public.customer_adventure_profiles FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "bucket_own" ON public.bucket_list_items FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

-- Time capsules strictly private to owner (no admin/marketing read!)
CREATE POLICY "time_capsule_strictly_own" ON public.time_capsules FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "confidence_own" ON public.confidence_assessments FOR ALL TO authenticated
  USING ((SELECT auth.uid()) = user_id) WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "group_bookings_member_or_admin" ON public.group_bookings FOR SELECT TO authenticated USING (
  (SELECT auth.uid()) = organizer_user_id
  OR private.is_admin()
  OR EXISTS (SELECT 1 FROM public.group_participants gp WHERE gp.group_booking_id = id AND gp.participant_user_id = (SELECT auth.uid()))
);

-- Privacy: participants only see their own row or organizer sees display_alias without PII
CREATE POLICY "group_participants_own_or_admin" ON public.group_participants FOR SELECT TO authenticated USING (
  (SELECT auth.uid()) = participant_user_id OR private.is_admin()
);

CREATE POLICY "wallet_own_or_admin" ON public.wallet_entries FOR SELECT TO authenticated
  USING ((SELECT auth.uid()) = user_id OR private.is_admin());

CREATE POLICY "pages_public_read" ON public.pages FOR SELECT TO anon, authenticated
  USING (publication_status = 'published' OR private.is_admin());
CREATE POLICY "pages_admin_write" ON public.pages FOR ALL TO authenticated
  USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "outbox_admin_only" ON public.outbox_events FOR SELECT TO authenticated USING (private.is_admin());
CREATE POLICY "audit_admin_only" ON public.audit_logs FOR SELECT TO authenticated USING (private.is_admin());
CREATE POLICY "incidents_restricted" ON public.operational_incidents FOR SELECT TO authenticated
  USING (private.has_role(ARRAY['super_admin', 'founder', 'ops_coordinator']) OR (SELECT auth.uid()) = reported_by);
