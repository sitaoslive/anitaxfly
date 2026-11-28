-- ==============================================================================
-- MIGRATION: 202611280006_universal_partner_launch_studio.sql
-- PURPOSE: Master Prompt 15 — Universal Partner Launch Studio, Role Discovery,
--          Direct Booking Links with Dual Commission Attribution, and Marketing Kits
-- AUTHOR: Alpha Vision Method LLC / Release Engineering Team
-- DATE: 2026-11-28
-- ==============================================================================

-- 1. PARTNER APPLICATIONS & SELF-SERVICE REGISTRATION (SECTION 04 & 05)
CREATE TABLE IF NOT EXISTS public.partner_applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    city TEXT NOT NULL DEFAULT 'Medellín',
    role TEXT NOT NULL CHECK (role IN (
        'pilot', 'paragliding_instructor', 'flight_school', 'motorcycle_instructor',
        'motorcycle_academy', 'tour_guide', 'tour_operator', 'brand', 'store',
        'dealership', 'sponsor', 'advertiser', 'club', 'complementary_service',
        'creator_affiliate'
    )),
    operating_structure TEXT NOT NULL DEFAULT 'independent' CHECK (operating_structure IN (
        'independent', 'company', 'academy', 'works_for_existing_org', 'represents_brand', 'represents_operator'
    )),
    chosen_plan TEXT NOT NULL DEFAULT 'partner',
    status TEXT NOT NULL DEFAULT 'profile_created' CHECK (status IN (
        'profile_created', 'profile_approved', 'listing_approved', 'operationally_eligible',
        'payments_enabled', 'live', 'restricted', 'suspended'
    )),
    invited_by TEXT,
    reviewed_by UUID,
    review_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. DIRECT BOOKING LINKS & ATTRIBUTION (SECTION 41)
CREATE TABLE IF NOT EXISTS public.partner_direct_booking_links (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE,
    provider_slug TEXT UNIQUE NOT NULL,
    direct_url TEXT NOT NULL,
    qr_payload TEXT NOT NULL,
    direct_commission_rate NUMERIC(4, 2) NOT NULL DEFAULT 0.04,
    marketplace_commission_rate NUMERIC(4, 2) NOT NULL DEFAULT 0.10,
    total_attributed_direct_sales_cop NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    total_attributed_marketplace_sales_cop NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. PARTNER MARKETING KITS (SECTION 48)
CREATE TABLE IF NOT EXISTS public.partner_marketing_kits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE,
    kit_type TEXT NOT NULL CHECK (kit_type IN ('qr_poster', 'instagram_story', 'whatsapp_broadcast', 'website_widget')),
    asset_url TEXT NOT NULL,
    headline TEXT NOT NULL,
    call_to_action TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.partner_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_direct_booking_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_marketing_kits ENABLE ROW LEVEL SECURITY;

-- Super Admin has full oversight
CREATE POLICY "Super Admin oversee partner applications"
ON public.partner_applications FOR ALL
USING (auth.jwt() ->> 'role' IN ('super_admin', 'founder') OR auth.jwt() ->> 'email' = 'anita@rideorfly.co');

-- Public users can insert applications (Self-service registration)
CREATE POLICY "Public apply for partner onboarding"
ON public.partner_applications FOR INSERT
WITH CHECK (TRUE);

-- Direct booking links are publicly resolvable for booking attribution
CREATE POLICY "Public read direct booking links"
ON public.partner_direct_booking_links FOR SELECT
USING (is_active = TRUE);
