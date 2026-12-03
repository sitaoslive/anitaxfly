-- ============================================================================
-- RIDE OR FLY — MASTER PROMPT 18 PART 2
-- CENTRALIZED MARKETPLACE OPERATIONS OS, CALENDAR SYNC, RESOURCES & QR CHECK-IN
-- Reversible Additive Migration (202612030002)
-- ============================================================================

-- 1. Organizations (Multi-role & Anita's Own Businesses)
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  org_types TEXT[] NOT NULL DEFAULT ARRAY['service_provider'],
  is_founder_business BOOLEAN NOT NULL DEFAULT FALSE,
  commission_applicable BOOLEAN NOT NULL DEFAULT TRUE,
  default_locale TEXT NOT NULL DEFAULT 'es',
  city TEXT NOT NULL DEFAULT 'Medellín',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'pending_review', 'active', 'paused', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Operational Resources (Instructors, Pilots, Motorcycles, Gliders, Vehicles, Facilities)
CREATE TABLE IF NOT EXISTS public.resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  resource_type TEXT NOT NULL CHECK (resource_type IN ('instructor', 'pilot', 'guide', 'motorcycle', 'glider', 'vehicle', 'facility')),
  display_name TEXT NOT NULL,
  person_user_id UUID NULL,
  city TEXT NOT NULL DEFAULT 'Medellín',
  max_concurrent_capacity INTEGER NOT NULL DEFAULT 1 CHECK (max_concurrent_capacity >= 1),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'maintenance', 'inactive')),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_resources_org_type ON public.resources(organization_id, resource_type, status);
CREATE INDEX IF NOT EXISTS idx_resources_person_user ON public.resources(person_user_id) WHERE person_user_id IS NOT NULL;

-- 3. Service Resource Requirements (e.g., 1 Instructor + 1 Motorcycle per participant)
CREATE TABLE IF NOT EXISTS public.service_resource_requirements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT NOT NULL,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  resource_type TEXT NOT NULL CHECK (resource_type IN ('instructor', 'pilot', 'guide', 'motorcycle', 'glider', 'vehicle', 'facility')),
  quantity_per_booking INTEGER NOT NULL DEFAULT 0,
  quantity_per_participant INTEGER NOT NULL DEFAULT 1,
  booking_mode TEXT NOT NULL DEFAULT 'instant' CHECK (booking_mode IN ('instant', 'request_to_book', 'fixed_departure', 'custom_quote', 'multi_session')),
  buffer_minutes_before INTEGER NOT NULL DEFAULT 15,
  buffer_minutes_after INTEGER NOT NULL DEFAULT 15,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_service_req_service ON public.service_resource_requirements(service_id);

-- 4. External Calendar Connections (Google Calendar + Microsoft 365)
-- SECURITY: OAuth tokens are referenced via server-side vault ref only; never exposed to clients.
CREATE TABLE IF NOT EXISTS public.calendar_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  resource_id UUID NULL REFERENCES public.resources(id) ON DELETE SET NULL,
  provider_vendor TEXT NOT NULL CHECK (provider_vendor IN ('google', 'microsoft')),
  account_email TEXT NOT NULL,
  external_calendar_id TEXT NOT NULL DEFAULT 'primary',
  sync_mode TEXT NOT NULL DEFAULT 'controlled_two_way' CHECK (sync_mode IN ('export_only', 'import_availability', 'controlled_two_way')),
  health_status TEXT NOT NULL DEFAULT 'connected' CHECK (health_status IN ('connected', 'reauthorization_required', 'stale', 'disconnected')),
  token_vault_ref TEXT NULL,
  last_synced_at TIMESTAMPTZ NULL,
  last_error_message TEXT NULL,
  timezone TEXT NOT NULL DEFAULT 'America/Bogota',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_calendar_conn_resource ON public.calendar_connections(resource_id, health_status);

-- 5. External Busy Intervals (Normalized from Google / Microsoft / Manual)
CREATE TABLE IF NOT EXISTS public.external_busy_intervals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  calendar_connection_id UUID NULL REFERENCES public.calendar_connections(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  source TEXT NOT NULL CHECK (source IN ('google', 'microsoft', 'manual_block', 'cross_business')),
  external_event_id TEXT NULL,
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ NOT NULL,
  title_redacted TEXT NOT NULL DEFAULT 'Busy / Ocupado',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_busy_interval_order CHECK (end_at > start_at)
);

CREATE INDEX IF NOT EXISTS idx_busy_intervals_resource_time ON public.external_busy_intervals(resource_id, start_at, end_at);

-- 6. Calendar Event Mappings (Prevents silent cancellation on external delete)
CREATE TABLE IF NOT EXISTS public.calendar_event_mappings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id TEXT NOT NULL,
  calendar_connection_id UUID NOT NULL REFERENCES public.calendar_connections(id) ON DELETE CASCADE,
  external_event_id TEXT NOT NULL,
  sync_state TEXT NOT NULL DEFAULT 'synced' CHECK (sync_state IN ('synced', 'external_deleted_conflict', 'pending_update')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (booking_id, calendar_connection_id)
);

-- 7. Atomic Booking Holds (10-minute checkout lock)
CREATE TABLE IF NOT EXISTS public.booking_holds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT NOT NULL,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  slot_start TIMESTAMPTZ NOT NULL,
  slot_end TIMESTAMPTZ NOT NULL,
  participants_count INTEGER NOT NULL DEFAULT 1 CHECK (participants_count >= 1),
  allocated_resource_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  customer_reference TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'converted', 'expired', 'released')),
  expires_at TIMESTAMPTZ NOT NULL,
  idempotency_key TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_booking_holds_active ON public.booking_holds(service_id, slot_start, status, expires_at);

-- 8. Multi-Provider / Multi-Participant Reservation Components
CREATE TABLE IF NOT EXISTS public.reservation_components (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id TEXT NOT NULL,
  component_order INTEGER NOT NULL DEFAULT 1,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  service_id TEXT NOT NULL,
  assigned_resource_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  subtotal_cop BIGINT NOT NULL CHECK (subtotal_cop >= 0),
  agreement_version_id TEXT NOT NULL,
  assignment_status TEXT NOT NULL DEFAULT 'pending_assignment' CHECK (assignment_status IN ('pending_assignment', 'assigned_awaiting_ack', 'accepted', 'declined', 'reassigned')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Provider Assignment Acknowledgments & Escalation Log
CREATE TABLE IF NOT EXISTS public.assignment_acknowledgments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id TEXT NOT NULL,
  component_id UUID NULL REFERENCES public.reservation_components(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  notified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  acknowledged_at TIMESTAMPTZ NULL,
  response_status TEXT NOT NULL DEFAULT 'pending' CHECK (response_status IN ('pending', 'accepted', 'declined', 'escalated_org', 'escalated_anita')),
  escalation_level INTEGER NOT NULL DEFAULT 0,
  decline_reason TEXT NULL
);

-- 10. Atomic QR Check-Ins (Duplicate Scan & Cancelled Ticket Protection)
CREATE TABLE IF NOT EXISTS public.qr_checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id TEXT NOT NULL,
  participant_index INTEGER NOT NULL DEFAULT 1,
  ticket_code TEXT NOT NULL UNIQUE,
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE RESTRICT,
  ticket_status TEXT NOT NULL DEFAULT 'valid' CHECK (ticket_status IN ('valid', 'checked_in', 'cancelled', 'expired')),
  checked_in_at TIMESTAMPTZ NULL,
  checked_in_by_user_id UUID NULL,
  waiver_signed BOOLEAN NOT NULL DEFAULT FALSE,
  weight_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Operational & Weather Disruptions (Human-authorized only)
CREATE TABLE IF NOT EXISTS public.operational_disruptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  city TEXT NOT NULL,
  disruption_type TEXT NOT NULL CHECK (disruption_type IN ('weather_standby', 'pilot_unavailable', 'equipment_maintenance', 'airspace_closure', 'road_closure')),
  affected_start TIMESTAMPTZ NOT NULL,
  affected_end TIMESTAMPTZ NOT NULL,
  human_authorized_by TEXT NOT NULL,
  resolution_policy TEXT NOT NULL DEFAULT 'offer_reschedule_or_refund',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. External Manual Bookings (WhatsApp / Walk-In / Phone blocks)
CREATE TABLE IF NOT EXISTS public.external_manual_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
  resource_ids UUID[] NOT NULL DEFAULT ARRAY[]::UUID[],
  customer_name TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('whatsapp', 'phone', 'walk_in', 'direct_partner')),
  start_at TIMESTAMPTZ NOT NULL,
  end_at TIMESTAMPTZ NOT NULL,
  notes TEXT NULL,
  created_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Row-Level Security (RLS)
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_resource_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.external_busy_intervals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_event_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_holds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservation_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_acknowledgments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qr_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operational_disruptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.external_manual_bookings ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- ROLLBACK SCRIPT (Execute only if reverting 202612030002)
-- DROP TABLE IF EXISTS public.external_manual_bookings;
-- DROP TABLE IF EXISTS public.operational_disruptions;
-- DROP TABLE IF EXISTS public.qr_checkins;
-- DROP TABLE IF EXISTS public.assignment_acknowledgments;
-- DROP TABLE IF EXISTS public.reservation_components;
-- DROP TABLE IF EXISTS public.booking_holds;
-- DROP TABLE IF EXISTS public.calendar_event_mappings;
-- DROP TABLE IF EXISTS public.external_busy_intervals;
-- DROP TABLE IF EXISTS public.calendar_connections;
-- DROP TABLE IF EXISTS public.service_resource_requirements;
-- DROP TABLE IF EXISTS public.resources;
-- DROP TABLE IF EXISTS public.organizations;
-- ============================================================================
