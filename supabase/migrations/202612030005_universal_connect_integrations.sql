CREATE TABLE IF NOT EXISTS public.partner_invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_token_hash TEXT NOT NULL UNIQUE,
  partner_id TEXT NOT NULL,
  recipient_name TEXT NOT NULL,
  recipient_email TEXT NOT NULL,
  partner_roles TEXT[] NOT NULL DEFAULT ARRAY['flight_instructor'],
  country TEXT NOT NULL DEFAULT 'Colombia',
  preferred_locale TEXT NOT NULL DEFAULT 'es',
  plan_code TEXT NOT NULL DEFAULT 'marketplace',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'expired', 'revoked')),
  expires_at TIMESTAMPTZ NOT NULL,
  accepted_at TIMESTAMPTZ NULL,
  created_by TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_connection_requirements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_role TEXT NOT NULL,
  connector_key TEXT NOT NULL,
  requirement_level TEXT NOT NULL CHECK (requirement_level IN (
    'required_before_publication',
    'required_before_bookings',
    'required_before_payments',
    'required_before_settlements',
    'required_for_feature',
    'recommended',
    'optional',
    'not_applicable'
  )),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  UNIQUE (partner_role, connector_key)
);

CREATE TABLE IF NOT EXISTS public.partner_integrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  connector_key TEXT NOT NULL,
  provider_vendor TEXT NOT NULL,
  external_account_id TEXT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN (
    'not_started',
    'connection_requested',
    'auth_in_progress',
    'connected',
    'initial_sync_pending',
    'fully_synchronized',
    'action_required',
    'missing_permission',
    'token_expired',
    'temporarily_unavailable',
    'disconnected',
    'provider_restricted',
    'verification_pending',
    'failed',
    'not_applicable'
  )),
  last_synced_at TIMESTAMPTZ NULL,
  last_error_sanitized TEXT NULL,
  token_vault_ref TEXT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (partner_id, connector_key)
);

CREATE TABLE IF NOT EXISTS public.integration_diagnostics_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  integration_key TEXT NOT NULL,
  classification TEXT NOT NULL,
  healthy BOOLEAN NOT NULL,
  summary_en TEXT NOT NULL,
  summary_es TEXT NOT NULL,
  checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.n8n_workflow_audit_registry (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  capability_code TEXT NOT NULL UNIQUE,
  workflow_id TEXT NULL,
  workflow_name TEXT NOT NULL,
  domain_group TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT FALSE,
  classification TEXT NOT NULL,
  last_audited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.integration_dead_letter_queue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id TEXT NOT NULL UNIQUE,
  correlation_id TEXT NOT NULL,
  origin_system TEXT NOT NULL,
  target_system TEXT NOT NULL,
  event_type TEXT NOT NULL,
  partner_id TEXT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  max_attempts INTEGER NOT NULL DEFAULT 5,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'retrying', 'resolved', 'dead_letter')),
  sanitized_error TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.partner_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_connection_requirements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_integrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_diagnostics_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.n8n_workflow_audit_registry ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.integration_dead_letter_queue ENABLE ROW LEVEL SECURITY;
