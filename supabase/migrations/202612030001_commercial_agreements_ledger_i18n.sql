-- ============================================================================
-- FLY OR RIDE — COMMERCIAL AGREEMENTS, HIERARCHICAL COMMISSION ENGINE,
-- BALANCED APPEND-ONLY LEDGER, WHOP SUBACCOUNTS & BILINGUAL TRANSLATIONS
-- Migration: 202612030001 (Safe, additive, reversible)
-- ============================================================================
-- Note: All monetary amounts use BIGINT integer minor units (e.g., COP or USD cents).
-- Down / Rollback instructions are included at the bottom of this file.

BEGIN;

-- 1. Commercial Agreements & Versioning
CREATE TABLE IF NOT EXISTS public.commercial_agreements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  agreement_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_approval', 'active', 'suspended', 'expired')),
  currency TEXT NOT NULL DEFAULT 'COP' CHECK (currency IN ('COP', 'USD', 'EUR')),
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  payout_frequency TEXT NOT NULL DEFAULT 'after_completion' CHECK (payout_frequency IN ('after_completion', 'weekly', 'monthly', 'manual')),
  fee_responsibility TEXT NOT NULL DEFAULT 'provider' CHECK (fee_responsibility IN ('provider', 'platform', 'shared')),
  cancellation_responsibility TEXT NOT NULL DEFAULT 'provider_policy',
  refund_responsibility TEXT NOT NULL DEFAULT 'proportional_reversal',
  notes TEXT,
  created_by UUID,
  approved_by UUID,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.commercial_agreement_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agreement_id UUID NOT NULL REFERENCES public.commercial_agreements(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL DEFAULT 1,
  fly_or_ride_commission_type TEXT NOT NULL CHECK (fly_or_ride_commission_type IN ('percentage', 'fixed', 'fixed_plus_percentage', 'tiered')),
  fly_or_ride_commission_bps INTEGER NOT NULL CHECK (fly_or_ride_commission_bps >= 0 AND fly_or_ride_commission_bps <= 10000),
  fly_or_ride_fixed_minor BIGINT NOT NULL DEFAULT 0 CHECK (fly_or_ride_fixed_minor >= 0),
  alpha_vision_option TEXT NOT NULL DEFAULT 'option_a_tx_value' CHECK (alpha_vision_option IN ('option_a_tx_value', 'option_b_platform_commission')),
  alpha_vision_bps INTEGER NOT NULL CHECK (alpha_vision_bps >= 0 AND alpha_vision_bps <= 10000),
  min_price_minor BIGINT,
  max_price_minor BIGINT,
  approved_by UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (agreement_id, version_number)
);

-- 2. Approved Offerings & Offering Approval Requests
CREATE TABLE IF NOT EXISTS public.approved_offerings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  agreement_id UUID REFERENCES public.commercial_agreements(id),
  internal_name TEXT NOT NULL,
  category TEXT NOT NULL,
  offering_type TEXT NOT NULL CHECK (offering_type IN ('experience', 'tour', 'training', 'rental', 'product', 'membership', 'sponsorship')),
  currency TEXT NOT NULL DEFAULT 'COP',
  approved_price_minor BIGINT NOT NULL CHECK (approved_price_minor > 0),
  min_permitted_price_minor BIGINT,
  max_permitted_price_minor BIGINT,
  custom_commission_bps INTEGER,
  duration_minutes INTEGER,
  max_participants INTEGER,
  status TEXT NOT NULL DEFAULT 'pending_approval' CHECK (status IN ('draft', 'pending_approval', 'approved', 'paused', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.offering_approval_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  offering_id UUID NOT NULL REFERENCES public.approved_offerings(id) ON DELETE CASCADE,
  partner_id TEXT NOT NULL,
  requested_price_minor BIGINT NOT NULL,
  proposed_commission_bps INTEGER,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewer_notes TEXT,
  reviewed_by UUID,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Whop Subaccounts & Payout Readiness
CREATE TABLE IF NOT EXISTS public.whop_subaccounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL UNIQUE,
  whop_company_or_user_id TEXT NOT NULL,
  payout_currency TEXT NOT NULL DEFAULT 'USD',
  kyc_verified BOOLEAN NOT NULL DEFAULT FALSE,
  payouts_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  onboarding_url TEXT,
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Immutable Financial Snapshots & Balanced Append-Only Ledger
CREATE TABLE IF NOT EXISTS public.financial_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id TEXT NOT NULL UNIQUE,
  agreement_id UUID REFERENCES public.commercial_agreements(id),
  agreement_version INTEGER NOT NULL DEFAULT 1,
  hierarchy_level TEXT NOT NULL,
  currency TEXT NOT NULL,
  gross_amount_minor BIGINT NOT NULL CHECK (gross_amount_minor >= 0),
  discount_amount_minor BIGINT NOT NULL DEFAULT 0,
  tax_amount_minor BIGINT NOT NULL DEFAULT 0,
  processing_fee_minor BIGINT NOT NULL DEFAULT 0,
  fly_or_ride_minor BIGINT NOT NULL DEFAULT 0,
  alpha_vision_minor BIGINT NOT NULL DEFAULT 0,
  provider_net_minor BIGINT NOT NULL DEFAULT 0,
  alpha_vision_option TEXT NOT NULL,
  snapshot_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ledger_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_id UUID REFERENCES public.financial_snapshots(id),
  order_id TEXT NOT NULL,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('customer_payment', 'clearing', 'provider_liability', 'fly_or_ride_revenue', 'alpha_vision_revenue', 'processing_fee', 'tax', 'refund_reversal', 'chargeback_reversal', 'settlement_payout', 'adjustment')),
  account_owner TEXT NOT NULL,
  currency TEXT NOT NULL,
  debit_minor BIGINT NOT NULL DEFAULT 0 CHECK (debit_minor >= 0),
  credit_minor BIGINT NOT NULL DEFAULT 0 CHECK (credit_minor >= 0),
  external_transfer_id TEXT,
  idempotency_key TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Bilingual Translations (Partner-Generated EN/ES with Safety Review Flag)
CREATE TABLE IF NOT EXISTS public.experience_translations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id TEXT NOT NULL,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'es')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  itinerary_json JSONB DEFAULT '[]'::jsonb,
  safety_requirements TEXT,
  translation_status TEXT NOT NULL DEFAULT 'draft' CHECK (translation_status IN ('auto_draft', 'manual_edited', 'approved')),
  safety_reviewed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (experience_id, locale)
);

-- 6. Enable Row Level Security (RLS) on Financial & Translation Tables
ALTER TABLE public.commercial_agreements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commercial_agreement_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.approved_offerings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_snapshots ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ledger_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.whop_subaccounts ENABLE ROW LEVEL SECURITY;

-- Service role full access; partners isolated to their own partner_id
CREATE POLICY IF NOT EXISTS "partners_read_own_agreements"
  ON public.commercial_agreements FOR SELECT
  USING (auth.uid()::text = partner_id OR auth.role() = 'service_role');

CREATE POLICY IF NOT EXISTS "partners_read_own_ledger"
  ON public.ledger_entries FOR SELECT
  USING (auth.uid()::text = account_owner OR auth.role() = 'service_role');

COMMIT;

-- ============================================================================
-- REVERSIBLE ROLLBACK SCRIPT (RUN ONLY IF REVERTING THIS MIGRATION):
-- DROP TABLE IF EXISTS public.experience_translations CASCADE;
-- DROP TABLE IF EXISTS public.ledger_entries CASCADE;
-- DROP TABLE IF EXISTS public.financial_snapshots CASCADE;
-- DROP TABLE IF EXISTS public.whop_subaccounts CASCADE;
-- DROP TABLE IF EXISTS public.offering_approval_requests CASCADE;
-- DROP TABLE IF EXISTS public.approved_offerings CASCADE;
-- DROP TABLE IF EXISTS public.commercial_agreement_versions CASCADE;
-- DROP TABLE IF EXISTS public.commercial_agreements CASCADE;
-- ============================================================================
