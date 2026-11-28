-- =============================================================================
-- 0003_resources_booking_atomic.sql
-- Pilots, Instructors, Fleet, Capacity Slots, Atomic Booking Holds & State Logs
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.instructors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  city_id uuid REFERENCES public.cities(id),
  specialties text[] NOT NULL DEFAULT '{}',
  active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pilots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  operator_id uuid REFERENCES public.operators(id) ON DELETE SET NULL,
  operational_status text NOT NULL DEFAULT 'pending_onboarding' CHECK (operational_status IN (
    'pending_onboarding', 'active', 'suspended', 'inactive'
  )),
  docs_approved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pilot_flying_sites (
  pilot_id uuid NOT NULL REFERENCES public.pilots(id) ON DELETE CASCADE,
  flying_site_id uuid NOT NULL REFERENCES public.flying_sites(id) ON DELETE CASCADE,
  authorized boolean NOT NULL DEFAULT false,
  PRIMARY KEY (pilot_id, flying_site_id)
);

-- Private collaborator documents (Accessed ONLY via Signed URLs; strictly private)
CREATE TABLE IF NOT EXISTS public.professional_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  doc_type text NOT NULL,
  storage_path text NOT NULL,
  expires_at date,
  review_status text NOT NULL DEFAULT 'pending' CHECK (review_status IN (
    'pending', 'approved', 'rejected', 'expired'
  )),
  rejection_reason text,
  reviewed_by uuid REFERENCES auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_prof_docs_owner ON public.professional_documents (owner_user_id, review_status);

CREATE TABLE IF NOT EXISTS public.motorcycles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  brand_name text NOT NULL,
  model text NOT NULL,
  displacement_cc integer,
  location_id uuid REFERENCES public.locations(id),
  status text NOT NULL DEFAULT 'available' CHECK (status IN (
    'available', 'reserved', 'in_use', 'maintenance', 'out_of_service', 'pending_review'
  )),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Single source of truth for capacity slots
CREATE TABLE IF NOT EXISTS public.capacity_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id uuid REFERENCES public.experiences(id) ON DELETE CASCADE,
  flying_site_id uuid REFERENCES public.flying_sites(id) ON DELETE CASCADE,
  location_id uuid REFERENCES public.locations(id) ON DELETE CASCADE,
  starts_at timestamptz NOT NULL,
  ends_at timestamptz NOT NULL,
  total_capacity integer NOT NULL CHECK (total_capacity > 0),
  confirmed_count integer NOT NULL DEFAULT 0 CHECK (confirmed_count >= 0),
  slot_status text NOT NULL DEFAULT 'open' CHECK (slot_status IN (
    'open', 'full', 'weather_review', 'suspended', 'closed'
  )),
  CHECK (ends_at > starts_at)
);

CREATE INDEX IF NOT EXISTS idx_capacity_slots_lookup ON public.capacity_slots (experience_id, flying_site_id, starts_at);

CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_code text NOT NULL UNIQUE,
  customer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  experience_id uuid NOT NULL REFERENCES public.experiences(id) ON DELETE RESTRICT,
  variant_id uuid REFERENCES public.experience_variants(id),
  slot_id uuid REFERENCES public.capacity_slots(id) ON DELETE RESTRICT,
  participants_count integer NOT NULL DEFAULT 1 CHECK (participants_count > 0),
  unit_price_snapshot_cop bigint NOT NULL CHECK (unit_price_snapshot_cop >= 0),
  total_amount_cop bigint NOT NULL CHECK (total_amount_cop >= 0),
  booking_status text NOT NULL DEFAULT 'hold_active' CHECK (booking_status IN (
    'draft', 'hold_active', 'pending_payment', 'paid_pending_assignment',
    'confirmed', 'rescheduled', 'completed', 'cancelled', 'expired'
  )),
  payment_status text NOT NULL DEFAULT 'initiated' CHECK (payment_status IN (
    'initiated', 'pending_verification', 'approved', 'declined', 'late_payment_review', 'refunded'
  )),
  assignment_status text NOT NULL DEFAULT 'not_required' CHECK (assignment_status IN (
    'not_required', 'searching', 'offered', 'accepted', 'rejected', 'timed_out', 'escalated'
  )),
  operation_status text NOT NULL DEFAULT 'scheduled' CHECK (operation_status IN (
    'scheduled', 'weather_review', 'suspended', 'ready_for_check_in', 'in_progress', 'completed', 'incident_reported'
  )),
  checkin_qr_token text UNIQUE DEFAULT encode(gen_random_bytes(16), 'hex'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_bookings_customer ON public.bookings (customer_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_slot ON public.bookings (slot_id);

CREATE TABLE IF NOT EXISTS public.booking_holds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  slot_id uuid NOT NULL REFERENCES public.capacity_slots(id) ON DELETE CASCADE,
  held_quantity integer NOT NULL CHECK (held_quantity > 0),
  expires_at timestamptz NOT NULL,
  released_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_booking_holds_active ON public.booking_holds (slot_id, expires_at) WHERE released_at IS NULL;

CREATE TABLE IF NOT EXISTS public.booking_assignments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  pilot_id uuid REFERENCES public.pilots(id),
  instructor_id uuid REFERENCES public.instructors(id),
  motorcycle_id uuid REFERENCES public.motorcycles(id),
  status text NOT NULL DEFAULT 'offered' CHECK (status IN (
    'offered', 'accepted', 'rejected', 'timed_out', 'reassigned'
  )),
  offered_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  responded_at timestamptz
);

-- Immutable event trail for bookings
CREATE TABLE IF NOT EXISTS public.booking_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  event_type text NOT NULL,
  actor_id uuid REFERENCES auth.users(id),
  payload jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- ATOMIC BOOKING HOLD FUNCTION (Prevents double-booking / last-seat race)
-- Uses row-level lock (FOR UPDATE) on capacity_slots
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.create_booking_hold_atomic(
  p_customer_id uuid,
  p_experience_id uuid,
  p_variant_id uuid,
  p_slot_id uuid,
  p_participants integer,
  p_unit_price_cop bigint,
  p_hold_minutes integer DEFAULT 10
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_slot public.capacity_slots%ROWTYPE;
  v_active_holds integer;
  v_booking_id uuid;
  v_code text;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_participants <= 0 THEN
    RAISE EXCEPTION 'Participants must be positive';
  END IF;

  SELECT * INTO v_slot
  FROM public.capacity_slots
  WHERE id = p_slot_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Slot not found';
  END IF;

  IF v_slot.slot_status <> 'open' THEN
    RAISE EXCEPTION 'Slot is not open (status: %)', v_slot.slot_status;
  END IF;

  SELECT COALESCE(SUM(held_quantity), 0) INTO v_active_holds
  FROM public.booking_holds
  WHERE slot_id = p_slot_id
    AND released_at IS NULL
    AND expires_at > now();

  IF (v_slot.confirmed_count + v_active_holds + p_participants) > v_slot.total_capacity THEN
    RAISE EXCEPTION 'Insufficient capacity for slot %', p_slot_id;
  END IF;

  v_code := 'AOS-' || upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 8));

  INSERT INTO public.bookings (
    booking_code, customer_id, experience_id, variant_id, slot_id,
    participants_count, unit_price_snapshot_cop, total_amount_cop,
    booking_status
  ) VALUES (
    v_code, p_customer_id, p_experience_id, p_variant_id, p_slot_id,
    p_participants, p_unit_price_cop, p_unit_price_cop * p_participants,
    'hold_active'
  )
  RETURNING id INTO v_booking_id;

  INSERT INTO public.booking_holds (booking_id, slot_id, held_quantity, expires_at)
  VALUES (v_booking_id, p_slot_id, p_participants, now() + make_interval(mins => p_hold_minutes));

  INSERT INTO public.booking_events (booking_id, event_type, actor_id, payload)
  VALUES (v_booking_id, 'booking.hold_created', (SELECT auth.uid()), jsonb_build_object('participants', p_participants));

  RETURN v_booking_id;
END;
$$;

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
ALTER TABLE public.instructors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pilots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pilot_flying_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.professional_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.motorcycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.capacity_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_holds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "instructors_read" ON public.instructors FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id OR private.is_admin());
CREATE POLICY "instructors_admin" ON public.instructors FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

-- Pilot isolation: pilots only see their own record, never peer pilots
CREATE POLICY "pilots_read_own_or_admin" ON public.pilots FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id OR private.is_admin());
CREATE POLICY "pilots_admin" ON public.pilots FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "pilot_sites_read" ON public.pilot_flying_sites FOR SELECT TO authenticated USING (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.pilots p WHERE p.id = pilot_id AND p.user_id = (SELECT auth.uid()))
);

CREATE POLICY "prof_docs_own_or_admin" ON public.professional_documents FOR SELECT TO authenticated USING ((SELECT auth.uid()) = owner_user_id OR private.is_admin());
CREATE POLICY "prof_docs_insert_own" ON public.professional_documents FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = owner_user_id);
CREATE POLICY "prof_docs_admin_review" ON public.professional_documents FOR UPDATE TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "motorcycles_staff_read" ON public.motorcycles FOR SELECT TO authenticated USING (private.is_admin() OR private.has_role(ARRAY['instructor']));
CREATE POLICY "motorcycles_admin_write" ON public.motorcycles FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "capacity_slots_public_read" ON public.capacity_slots FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "capacity_slots_admin_write" ON public.capacity_slots FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "bookings_customer_or_admin" ON public.bookings FOR SELECT TO authenticated USING ((SELECT auth.uid()) = customer_id OR private.is_admin());
CREATE POLICY "bookings_customer_insert" ON public.bookings FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = customer_id OR private.is_admin());
CREATE POLICY "bookings_admin_update" ON public.bookings FOR UPDATE TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "holds_own_or_admin" ON public.booking_holds FOR SELECT TO authenticated USING (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = booking_id AND b.customer_id = (SELECT auth.uid()))
);
CREATE POLICY "holds_insert_own" ON public.booking_holds FOR INSERT TO authenticated WITH CHECK (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = booking_id AND b.customer_id = (SELECT auth.uid()))
);

CREATE POLICY "assignments_restricted" ON public.booking_assignments FOR SELECT TO authenticated USING (
  private.is_admin()
  OR EXISTS (SELECT 1 FROM public.pilots p WHERE p.id = pilot_id AND p.user_id = (SELECT auth.uid()))
  OR EXISTS (SELECT 1 FROM public.instructors i WHERE i.id = instructor_id AND i.user_id = (SELECT auth.uid()))
);

CREATE POLICY "booking_events_read" ON public.booking_events FOR SELECT TO authenticated USING (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = booking_id AND b.customer_id = (SELECT auth.uid()))
);
CREATE POLICY "booking_events_insert" ON public.booking_events FOR INSERT TO authenticated WITH CHECK (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.bookings b WHERE b.id = booking_id AND b.customer_id = (SELECT auth.uid()))
);
