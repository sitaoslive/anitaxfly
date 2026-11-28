-- ==============================================================================
-- MIGRATION: 202611280008_master_infrastructure_and_google_calendar.sql
-- DESCRIPTION: Master Prompt 16: Google Calendar Sync Connections, Transactional
--              Event Outbox, and Integration Health Monitoring.
-- ==============================================================================

-- 1. Google Calendar Connections Table
CREATE TABLE IF NOT EXISTS public.google_calendar_connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL,
    provider_id TEXT NOT NULL,
    provider_name TEXT NOT NULL,
    provider_role TEXT NOT NULL CHECK (provider_role IN ('pilot', 'instructor', 'guide', 'operations')),
    google_account_id TEXT NOT NULL,
    calendar_id TEXT NOT NULL,
    calendar_name TEXT NOT NULL,
    sync_mode TEXT NOT NULL DEFAULT 'export_only' CHECK (sync_mode IN ('export_only', 'import_availability', 'controlled_two_way')),
    time_zone TEXT NOT NULL DEFAULT 'America/Bogota',
    connection_status TEXT NOT NULL DEFAULT 'connected' CHECK (connection_status IN ('connected', 'pending_authorization', 'token_expired', 'revoked', 'error')),
    refresh_token_vault_ref TEXT,
    last_successful_sync_at TIMESTAMPTZ,
    sync_errors_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.google_calendar_connections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators manage calendar connections"
    ON public.google_calendar_connections
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

CREATE POLICY "Providers view and manage own calendar connection"
    ON public.google_calendar_connections
    FOR ALL
    TO authenticated
    USING (provider_id = auth.uid()::text);

-- 2. Google Calendar Synchronized Events Table
CREATE TABLE IF NOT EXISTS public.google_calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    connection_id UUID REFERENCES public.google_calendar_connections(id) ON DELETE CASCADE,
    booking_id TEXT NOT NULL,
    google_event_id TEXT NOT NULL,
    calendar_id TEXT NOT NULL,
    sync_status TEXT NOT NULL DEFAULT 'synced' CHECK (sync_status IN ('synced', 'pending_update', 'pending_deletion', 'failed')),
    event_version INTEGER NOT NULL DEFAULT 1,
    last_synced_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.google_calendar_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators view synced events"
    ON public.google_calendar_events
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

-- 3. Transactional Outbox Events Table (Section 30)
CREATE TABLE IF NOT EXISTS public.outbox_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id TEXT NOT NULL UNIQUE,
    event_type TEXT NOT NULL,
    event_version TEXT NOT NULL DEFAULT '2026.11',
    organization_id UUID NOT NULL,
    partnership_id UUID,
    aggregate_type TEXT NOT NULL,
    aggregate_id TEXT NOT NULL,
    correlation_id TEXT NOT NULL,
    occurred_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    processing_status TEXT NOT NULL DEFAULT 'pending' CHECK (processing_status IN ('pending', 'dispatched', 'acknowledged', 'failed', 'dead_letter')),
    retry_count INTEGER NOT NULL DEFAULT 0,
    max_retries INTEGER NOT NULL DEFAULT 5,
    idempotency_key TEXT NOT NULL UNIQUE,
    payload_reference JSONB NOT NULL DEFAULT '{}'::jsonb,
    last_error TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.outbox_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators manage outbox events"
    ON public.outbox_events
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

-- 4. Integration Health Checks Table (Section 59)
CREATE TABLE IF NOT EXISTS public.integration_health_checks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    integration_name TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'unconfigured' CHECK (status IN ('unconfigured', 'credentials_pending', 'authorization_pending', 'external_approval_pending', 'configured', 'verified_test', 'verified_production', 'degraded', 'error')),
    latency_ms INTEGER,
    last_checked_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    last_error TEXT,
    required_next_action TEXT,
    responsible_party TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.integration_health_checks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators view integration health"
    ON public.integration_health_checks
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_calendar_connections_provider ON public.google_calendar_connections(provider_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_booking ON public.google_calendar_events(booking_id);
CREATE INDEX IF NOT EXISTS idx_outbox_events_status ON public.outbox_events(processing_status);
CREATE INDEX IF NOT EXISTS idx_outbox_events_idempotency ON public.outbox_events(idempotency_key);
