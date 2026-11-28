-- =====================================================================
-- MIGRATION: 202611280001_ride_or_fly_marketplace_multi_vendor.sql
-- Ride or Fly Multi-Vendor Adventure Marketplace Ecosystem
-- Platform → Organization → Brand → Location → Team → Resource → Experience → Booking
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ORGANIZACIONES (TENANTS MULTI-VENDOR)
CREATE TABLE IF NOT EXISTS organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    commercial_name TEXT NOT NULL,
    legal_name TEXT,
    tax_id TEXT,
    provider_type TEXT NOT NULL CHECK (
        provider_type IN (
            'internal_cero_a_cien', 'internal_skyfly',
            'independent_pilot', 'independent_instructor',
            'moto_academy', 'paragliding_school',
            'tour_operator', 'flying_site_operator',
            'moto_club', 'paragliding_group',
            'event_organizer', 'gear_merchant',
            'photographer', 'tourism_ally'
        )
    ),
    status TEXT NOT NULL DEFAULT 'draft' CHECK (
        status IN (
            'draft', 'submitted', 'under_review',
            'changes_required', 'approved', 'active',
            'suspended', 'rejected', 'archived'
        )
    ),
    plan TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'business')),
    city TEXT NOT NULL,
    address TEXT,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    website_url TEXT,
    logo_url TEXT,
    cover_image_url TEXT,
    bio TEXT NOT NULL,
    is_internal BOOLEAN DEFAULT FALSE,
    payment_account_connected BOOLEAN DEFAULT FALSE,
    payment_gateway_provider TEXT DEFAULT 'wompi_payouts' CHECK (
        payment_gateway_provider IN ('mercadopago_split', 'wompi_payouts', 'independent_direct')
    ),
    payment_account_id TEXT,
    rating_average NUMERIC(3,2) DEFAULT 5.00,
    reviews_count INT DEFAULT 0,
    verified_badges TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;

CREATE POLICY org_public_read ON organizations
    FOR SELECT USING (status = 'active');

-- 2. MIEMBROS DEL EQUIPO DE LA ORGANIZACIÓN (MULTI-USER TENANT)
CREATE TABLE IF NOT EXISTS organization_memberships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (
        role IN (
            'owner', 'admin', 'finance_manager',
            'operations_manager', 'instructor', 'pilot',
            'guide', 'support', 'viewer'
        )
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    CONSTRAINT uq_org_user UNIQUE (organization_id, user_id)
);

ALTER TABLE organization_memberships ENABLE ROW LEVEL SECURITY;

CREATE POLICY org_members_access ON organization_memberships
    FOR ALL USING (
        user_id = auth.uid() OR
        EXISTS (
            SELECT 1 FROM organization_memberships om
            WHERE om.organization_id = organization_memberships.organization_id
            AND om.user_id = auth.uid()
            AND om.role IN ('owner', 'admin')
        )
    );

-- 3. MOTOR DE COMISIONES (COMMISSION ENGINE)
CREATE TABLE IF NOT EXISTS commission_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
    provider_type TEXT,
    category TEXT,
    attribution_source TEXT DEFAULT 'marketplace_organic',
    commission_type TEXT NOT NULL DEFAULT 'percentage' CHECK (
        commission_type IN ('percentage', 'flat', 'percentage_plus_flat', 'tiered', 'preferential')
    ),
    percentage_rate NUMERIC(5,2) NOT NULL DEFAULT 15.00,
    flat_fee_cop NUMERIC(12,2) NOT NULL DEFAULT 0.00,
    priority_order INT NOT NULL DEFAULT 10,
    valid_from DATE NOT NULL DEFAULT CURRENT_DATE,
    valid_until DATE,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 4. SNAPSHOTS DE COMISIÓN INMUTABLES POR RESERVA
CREATE TABLE IF NOT EXISTS commission_snapshots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL,
    organization_id UUID NOT NULL REFERENCES organizations(id),
    gross_amount_cop NUMERIC(12,2) NOT NULL,
    platform_commission_cop NUMERIC(12,2) NOT NULL,
    gateway_fee_cop NUMERIC(12,2) NOT NULL,
    partner_fee_cop NUMERIC(12,2) DEFAULT 0,
    taxes_cop NUMERIC(12,2) DEFAULT 0,
    provider_net_earnings_cop NUMERIC(12,2) NOT NULL,
    applied_rule_id UUID REFERENCES commission_rules(id),
    applied_rule_summary TEXT NOT NULL,
    attribution_source TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 5. LEDGER FINANCIERO AUDITABLE (ASIENTOS INMUTABLES)
CREATE TABLE IF NOT EXISTS marketplace_financial_ledger (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID,
    organization_id UUID NOT NULL REFERENCES organizations(id),
    entry_type TEXT NOT NULL CHECK (
        entry_type IN (
            'customer_payment', 'platform_commission', 'gateway_fee',
            'partner_commission', 'tax_withholding', 'provider_payable',
            'settlement_payout', 'refund_reversal', 'chargeback_penalty'
        )
    ),
    amount_cop NUMERIC(14,2) NOT NULL,
    direction TEXT NOT NULL CHECK (direction IN ('debit', 'credit')),
    reference_id TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE marketplace_financial_ledger ENABLE ROW LEVEL SECURITY;

CREATE POLICY ledger_org_policy ON marketplace_financial_ledger
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM organization_memberships om
            WHERE om.organization_id = marketplace_financial_ledger.organization_id
            AND om.user_id = auth.uid()
            AND om.role IN ('owner', 'admin', 'finance_manager')
        )
    );

-- 6. LOTES DE LIQUIDACIÓN AUTOMATIZADA (SETTLEMENT ENGINE)
CREATE TABLE IF NOT EXISTS settlement_batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES organizations(id),
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    total_gross_cop NUMERIC(14,2) NOT NULL,
    total_commission_cop NUMERIC(14,2) NOT NULL,
    total_fees_cop NUMERIC(14,2) NOT NULL,
    net_payout_cop NUMERIC(14,2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'calculated' CHECK (
        status IN (
            'calculated', 'pending_eligibility', 'eligible',
            'pending_approval', 'approved', 'processing',
            'paid', 'failed', 'reconciled', 'disputed', 'reversed'
        )
    ),
    payout_date TIMESTAMPTZ,
    payout_reference TEXT,
    bank_account_masked TEXT,
    items_count INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE settlement_batches ENABLE ROW LEVEL SECURITY;

CREATE POLICY settlement_org_policy ON settlement_batches
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM organization_memberships om
            WHERE om.organization_id = settlement_batches.organization_id
            AND om.user_id = auth.uid()
            AND om.role IN ('owner', 'admin', 'finance_manager')
        )
    );

-- 7. REVERSE MARKETPLACE (ADVENTURE REQUEST & QUOTES)
CREATE TABLE IF NOT EXISTS adventure_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_user_id UUID NOT NULL REFERENCES auth.users(id),
    experience_type TEXT NOT NULL,
    city TEXT NOT NULL,
    target_date DATE NOT NULL,
    participants_count INT NOT NULL DEFAULT 1,
    budget_target_cop NUMERIC(12,2),
    preferences_notes TEXT,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'matched', 'closed', 'expired')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS adventure_quotes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID NOT NULL REFERENCES adventure_requests(id) ON DELETE CASCADE,
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    offered_price_cop NUMERIC(12,2) NOT NULL,
    inclusions TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    valid_until TIMESTAMPTZ NOT NULL,
    proposal_notes TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected', 'expired')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);
