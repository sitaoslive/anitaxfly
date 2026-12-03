-- ============================================================================
-- RIDE OR FLY — GROWTH OS, AI ADVERTISING DEPARTMENT & ATTRIBUTION ENGINE
-- Reversible Additive Migration (202612030003)
-- ============================================================================

-- 1. Configurable Growth Budget Rules (Never hardcoded)
CREATE TABLE IF NOT EXISTS public.growth_budget_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  max_daily_budget_usd NUMERIC(12,2) NOT NULL DEFAULT 100.00,
  max_monthly_budget_usd NUMERIC(12,2) NOT NULL DEFAULT 2500.00,
  require_human_approval BOOLEAN NOT NULL DEFAULT TRUE,
  min_available_capacity_to_advertise INTEGER NOT NULL DEFAULT 2,
  pause_on_weather_unavailable BOOLEAN NOT NULL DEFAULT TRUE,
  factor_weights JSONB NOT NULL DEFAULT '{}'::jsonb,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Advertising Campaigns (Meta Marketing API & Google Ads API)
CREATE TABLE IF NOT EXISTS public.ad_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NULL,
  service_id TEXT NOT NULL,
  destination TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('meta', 'google', 'multi_channel')),
  campaign_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending_anita_approval' CHECK (status IN ('draft', 'pending_anita_approval', 'active', 'paused', 'completed', 'rejected')),
  daily_budget_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  monthly_cap_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  spend_to_date_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  attributable_bookings INTEGER NOT NULL DEFAULT 0,
  contribution_profit_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  approved_by TEXT NULL,
  approved_at TIMESTAMPTZ NULL,
  external_campaign_id TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Partner Growth Wallets & Self-Service Requests ("Grow My Business")
CREATE TABLE IF NOT EXISTS public.partner_marketing_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL UNIQUE,
  balance_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'USD',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_marketing_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL,
  service_id TEXT NULL,
  request_type TEXT NOT NULL CHECK (request_type IN ('promote_experience', 'fill_dates', 'upload_video', 'special_offer')),
  requested_budget_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  notes TEXT NULL,
  status TEXT NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review', 'proposal_ready', 'approved', 'active', 'declined')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. 6-Agent AI Marketing Proposals
CREATE TABLE IF NOT EXISTS public.ai_marketing_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT NOT NULL,
  organization_id UUID NULL,
  market_intelligence JSONB NOT NULL DEFAULT '{}'::jsonb,
  creative_en JSONB NOT NULL DEFAULT '{}'::jsonb,
  creative_es JSONB NOT NULL DEFAULT '{}'::jsonb,
  media_buyer_plan JSONB NOT NULL DEFAULT '{}'::jsonb,
  revenue_projection JSONB NOT NULL DEFAULT '{}'::jsonb,
  conversion_notes JSONB NOT NULL DEFAULT '{}'::jsonb,
  capacity_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
  approval_status TEXT NOT NULL DEFAULT 'pending_anita_approval' CHECK (approval_status IN ('pending_anita_approval', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Privacy-Safe Booking Attribution
CREATE TABLE IF NOT EXISTS public.booking_attributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id TEXT NOT NULL UNIQUE,
  destination TEXT NOT NULL,
  service_id TEXT NOT NULL,
  organization_id UUID NULL,
  campaign_id UUID NULL REFERENCES public.ad_campaigns(id) ON DELETE SET NULL,
  acquisition_source TEXT NOT NULL DEFAULT 'direct_or_unattributed',
  utm_campaign TEXT NULL,
  consent_granted BOOLEAN NOT NULL DEFAULT FALSE,
  gross_amount_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  marketplace_commission_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  alpha_vision_commission_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  estimated_cac_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  contribution_profit_usd NUMERIC(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Row-Level Security
ALTER TABLE public.growth_budget_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ad_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_marketing_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_marketing_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_marketing_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_attributions ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- ROLLBACK SCRIPT
-- DROP TABLE IF EXISTS public.booking_attributions;
-- DROP TABLE IF EXISTS public.ai_marketing_proposals;
-- DROP TABLE IF EXISTS public.partner_marketing_requests;
-- DROP TABLE IF EXISTS public.partner_marketing_wallets;
-- DROP TABLE IF EXISTS public.ad_campaigns;
-- DROP TABLE IF EXISTS public.growth_budget_rules;
-- ============================================================================
