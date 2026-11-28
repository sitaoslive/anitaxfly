-- =====================================================================
-- MIGRATION: 202611280002_ride_or_fly_brand_commercial_ecosystem.sql
-- Ride or Fly Brand OS · Sponsorship Marketplace · Ads Network · Commerce
-- Multi-Tenant RLS & Auditable Financial Operations
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PERFILES DE MARCAS & FABRICANTES
CREATE TABLE IF NOT EXISTS brand_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    legal_entity TEXT NOT NULL,
    tax_id TEXT NOT NULL,
    brand_type TEXT NOT NULL CHECK (
        brand_type IN (
            'motorcycle_manufacturer', 'paragliding_manufacturer',
            'gear_equipment_brand', 'importer_distributor',
            'authorized_dealer', 'specialized_retailer',
            'specialized_workshop', 'hospitality_tourism',
            'energy_lifestyle_sponsor', 'technology_media',
            'corporate_partner'
        )
    ),
    logo_url TEXT,
    cover_hero_url TEXT,
    tagline TEXT,
    description TEXT NOT NULL,
    website_url TEXT,
    verified_status TEXT NOT NULL DEFAULT 'pending' CHECK (
        verified_status IN ('pending', 'verified_official', 'elite_partner')
    ),
    annual_budget_tier TEXT NOT NULL DEFAULT 'starter' CHECK (
        annual_budget_tier IN ('starter', 'growth', 'enterprise')
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE brand_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY brands_public_read ON brand_profiles
    FOR SELECT USING (verified_status IN ('verified_official', 'elite_partner'));

-- 2. TIENDAS & CATÁLOGO MULTI-VENDOR DE PRODUCTOS FÍSICOS
CREATE TABLE IF NOT EXISTS commercial_products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    brand_id UUID NOT NULL REFERENCES brand_profiles(id) ON DELETE CASCADE,
    sku TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (
        category IN ('cascos', 'chaquetas', 'guantes', 'botas', 'comunicadores', 'accesorios_moto', 'equipamiento_vuelo')
    ),
    price_cop NUMERIC(12,2) NOT NULL,
    compare_at_price_cop NUMERIC(12,2),
    commission_rate_pct NUMERIC(5,2) NOT NULL DEFAULT 12.00,
    inventory_stock INT NOT NULL DEFAULT 0,
    image_url TEXT NOT NULL,
    description TEXT NOT NULL,
    compatible_models TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_sponsored BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE commercial_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY products_public_read ON commercial_products
    FOR SELECT USING (is_active = TRUE);

-- 3. SPONSORSHIP MARKETPLACE (OPORTUNIDADES & ACUERDOS)
CREATE TABLE IF NOT EXISTS sponsorship_opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    seeker_name TEXT NOT NULL,
    seeker_role TEXT NOT NULL CHECK (
        seeker_role IN ('piloto', 'instructor', 'academia', 'club', 'evento', 'creador')
    ),
    category TEXT NOT NULL CHECK (
        category IN ('event_funding', 'athlete_pilot_support', 'creator_content', 'academy_scholarship', 'community_ride', 'equipment_in_kind')
    ),
    requested_budget_cop NUMERIC(14,2) NOT NULL,
    offered_deliverables TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    audience_reach_estimate TEXT,
    location_city TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open_for_bids' CHECK (
        status IN ('open_for_bids', 'deal_in_progress', 'funded', 'completed')
    ),
    image_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE sponsorship_opportunities ENABLE ROW LEVEL SECURITY;

CREATE POLICY sponsorship_public_read ON sponsorship_opportunities
    FOR SELECT USING (TRUE);

CREATE TABLE IF NOT EXISTS sponsorship_agreements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID NOT NULL REFERENCES sponsorship_opportunities(id),
    brand_id UUID NOT NULL REFERENCES brand_profiles(id),
    agreed_budget_cop NUMERIC(14,2) NOT NULL,
    platform_commission_cop NUMERIC(14,2) NOT NULL,
    milestones_summary JSONB,
    status TEXT NOT NULL DEFAULT 'contract_pending' CHECK (
        status IN ('draft', 'contract_pending', 'active', 'deliverables_under_review', 'completed', 'disputed')
    ),
    signed_contract_ref TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 4. ADVERTISING NETWORK & CAMPAIGN STUDIO
CREATE TABLE IF NOT EXISTS ad_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    brand_id UUID NOT NULL REFERENCES brand_profiles(id) ON DELETE CASCADE,
    campaign_title TEXT NOT NULL,
    ad_format TEXT NOT NULL CHECK (
        ad_format IN ('sponsored_experience', 'sponsored_product', 'featured_store', 'brand_takeover_banner', 'sponsored_challenge_reward', 'test_ride_spotlight')
    ),
    pricing_model TEXT NOT NULL DEFAULT 'flat_daily' CHECK (
        pricing_model IN ('cpm', 'cpc', 'cpa', 'flat_daily', 'sponsored_grant')
    ),
    budget_total_cop NUMERIC(14,2) NOT NULL,
    budget_spent_cop NUMERIC(14,2) NOT NULL DEFAULT 0.00,
    daily_limit_cop NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    impressions_count INT NOT NULL DEFAULT 0,
    clicks_count INT NOT NULL DEFAULT 0,
    conversions_count INT NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (
        status IN ('draft', 'under_review', 'active', 'paused', 'budget_exhausted', 'completed')
    ),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    target_category TEXT,
    target_city TEXT,
    creative_url TEXT NOT NULL,
    destination_cta_url TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE ad_campaigns ENABLE ROW LEVEL SECURITY;

-- 5. TEST RIDES PARA CONCESIONARIOS Y MARCAS
CREATE TABLE IF NOT EXISTS test_ride_vehicles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    brand_id UUID NOT NULL REFERENCES brand_profiles(id) ON DELETE CASCADE,
    dealer_name TEXT NOT NULL,
    model TEXT NOT NULL,
    year_num INT NOT NULL,
    displacement_cc INT NOT NULL,
    category TEXT NOT NULL,
    city TEXT NOT NULL,
    venue_address TEXT NOT NULL,
    price_ref_cop NUMERIC(14,2),
    available_days TEXT[] DEFAULT ARRAY['Sábado'],
    image_url TEXT NOT NULL,
    requirements TEXT[] DEFAULT ARRAY['Licencia A2 vigente'],
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS test_ride_bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehicle_id UUID NOT NULL REFERENCES test_ride_vehicles(id),
    customer_user_id UUID NOT NULL REFERENCES auth.users(id),
    requested_date DATE NOT NULL,
    requested_time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (
        status IN ('pending', 'confirmed', 'attended', 'cancelled', 'converted_to_sale')
    ),
    lead_notes TEXT,
    dealer_agent_assigned TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE test_ride_bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY test_ride_customer_policy ON test_ride_bookings
    FOR ALL USING (auth.uid() = customer_user_id);
