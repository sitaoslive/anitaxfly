CREATE TABLE IF NOT EXISTS public.partner_growth_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_code TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_es TEXT NOT NULL,
  commercial_model TEXT NOT NULL DEFAULT 'commission_based',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  version_number INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.plan_entitlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_id UUID NOT NULL REFERENCES public.partner_growth_plans(id) ON DELETE CASCADE,
  feature_key TEXT NOT NULL,
  is_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  numeric_limit INTEGER NULL,
  UNIQUE (plan_id, feature_key)
);

CREATE TABLE IF NOT EXISTS public.partner_plan_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL UNIQUE,
  plan_id UUID NOT NULL REFERENCES public.partner_growth_plans(id) ON DELETE RESTRICT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending_upgrade', 'downgraded', 'suspended')),
  assigned_by TEXT NOT NULL,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_entitlement_overrides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  feature_key TEXT NOT NULL,
  is_enabled BOOLEAN NOT NULL,
  numeric_limit INTEGER NULL,
  reason TEXT NOT NULL,
  approved_by TEXT NOT NULL,
  expires_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (partner_id, feature_key)
);

CREATE TABLE IF NOT EXISTS public.partner_storefronts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL UNIQUE,
  stable_referral_code TEXT NOT NULL UNIQUE,
  current_slug TEXT NOT NULL UNIQUE,
  branding_mode TEXT NOT NULL DEFAULT 'standard' CHECK (branding_mode IN ('standard', 'co_branded', 'strategic')),
  custom_domain TEXT NULL UNIQUE,
  custom_domain_verified BOOLEAN NOT NULL DEFAULT FALSE,
  publication_status TEXT NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'pending_approval', 'published', 'suspended')),
  accent_color TEXT NOT NULL DEFAULT '#F2C894',
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  translations_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_storefront_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storefront_id UUID NOT NULL REFERENCES public.partner_storefronts(id) ON DELETE CASCADE,
  version_number INTEGER NOT NULL,
  config_json JSONB NOT NULL,
  approved_by TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_public_slugs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  redirect_to_slug TEXT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.partner_booking_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  link_code TEXT NOT NULL UNIQUE,
  partner_id TEXT NOT NULL,
  destination_city TEXT NULL,
  service_id TEXT NULL,
  channel TEXT NOT NULL DEFAULT 'direct',
  target_path TEXT NOT NULL,
  clicks_count INTEGER NOT NULL DEFAULT 0,
  bookings_count INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.dynamic_qr_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qr_code_id TEXT NOT NULL UNIQUE,
  partner_id TEXT NOT NULL,
  label TEXT NOT NULL,
  placement_type TEXT NOT NULL DEFAULT 'primary_storefront',
  current_target_path TEXT NOT NULL,
  accent_color TEXT NOT NULL DEFAULT '#F2C894',
  scan_count INTEGER NOT NULL DEFAULT 0,
  verified_bookings_count INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.qr_scan_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qr_code_id TEXT NOT NULL,
  session_hash TEXT NOT NULL,
  scanned_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.booking_widget_configs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  widget_id TEXT NOT NULL UNIQUE,
  partner_id TEXT NOT NULL,
  widget_type TEXT NOT NULL CHECK (widget_type IN ('booking_button', 'experience_card', 'experience_catalog', 'availability_calendar', 'floating_button', 'hotel_concierge')),
  allowed_domains TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  theme TEXT NOT NULL DEFAULT 'dark',
  accent_color TEXT NOT NULL DEFAULT '#F2C894',
  default_locale TEXT NOT NULL DEFAULT 'es',
  config_signature TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.attribution_policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  policy_name TEXT NOT NULL UNIQUE,
  attribution_window_days INTEGER NOT NULL DEFAULT 30,
  protect_existing_marketplace_customers BOOLEAN NOT NULL DEFAULT TRUE,
  allow_cross_provider_referrals BOOLEAN NOT NULL DEFAULT FALSE,
  exception_fallback_source TEXT NOT NULL DEFAULT 'fly_or_ride_marketplace',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.attribution_touchpoints (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  customer_id TEXT NULL,
  referral_code TEXT NULL,
  link_code TEXT NULL,
  qr_code_id TEXT NULL,
  widget_id TEXT NULL,
  referring_partner_id TEXT NULL,
  acquisition_source TEXT NOT NULL,
  utm_source TEXT NULL,
  utm_medium TEXT NULL,
  utm_campaign TEXT NULL,
  consent_granted BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.acquisition_commission_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id TEXT NOT NULL,
  acquisition_source TEXT NOT NULL,
  fly_or_ride_bps INTEGER NOT NULL CHECK (fly_or_ride_bps >= 0 AND fly_or_ride_bps <= 10000),
  alpha_vision_bps INTEGER NOT NULL CHECK (alpha_vision_bps >= 0 AND alpha_vision_bps <= 10000),
  referring_partner_bps INTEGER NOT NULL DEFAULT 0 CHECK (referring_partner_bps >= 0 AND referring_partner_bps <= 10000),
  approval_status TEXT NOT NULL DEFAULT 'draft' CHECK (approval_status IN ('draft', 'approved', 'suspended')),
  effective_date DATE NOT NULL DEFAULT CURRENT_DATE,
  expiration_date DATE NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.referral_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  collection_slug TEXT NOT NULL UNIQUE,
  partner_id TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_es TEXT NOT NULL,
  service_ids TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.partner_growth_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_plan_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_entitlement_overrides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_storefronts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_storefront_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_public_slugs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_booking_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dynamic_qr_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.qr_scan_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_widget_configs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attribution_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attribution_touchpoints ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.acquisition_commission_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referral_collections ENABLE ROW LEVEL SECURITY;
