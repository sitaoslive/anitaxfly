-- =====================================================================
-- MIGRATION: 202611280003_master_integration_production_readiness.sql
-- Super Admin 3.0 · Business Inbox · Universal Onboarding · Tour Builder
-- Smart Upsells · Health & Safety Passport · WhatsApp & Dynamic CMS
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. BUSINESS INBOX & TAREAS ADMINISTRATIVAS POR EXCEPCIONES
CREATE TABLE IF NOT EXISTS business_inbox_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (
        category IN (
            'document_review', 'provider_approval', 'product_approval',
            'unassigned_booking', 'participant_health_review', 'calendar_conflict',
            'refund_request', 'payment_discrepancy', 'settlement_payout',
            'campaign_approval', 'operational_incident', 'integration_alert'
        )
    ),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'snoozed', 'escalated')),
    related_entity_type TEXT NOT NULL,
    related_entity_id TEXT NOT NULL,
    suggested_action TEXT NOT NULL,
    assigned_to_user_id UUID REFERENCES auth.users(id),
    resolution_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    resolved_at TIMESTAMPTZ
);

ALTER TABLE business_inbox_tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY super_admin_inbox ON business_inbox_tasks
    FOR ALL USING (TRUE); -- Conectado a Super Admin

-- 2. UNIVERSAL INVITATIONS ENGINE
CREATE TABLE IF NOT EXISTS organization_invitations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invite_code TEXT NOT NULL UNIQUE,
    invitee_name TEXT NOT NULL,
    invitee_email TEXT,
    invitee_phone TEXT,
    role_target TEXT NOT NULL CHECK (
        role_target IN ('pilot', 'instructor', 'guide', 'academy', 'club', 'brand', 'dealer', 'sponsor')
    ),
    city TEXT NOT NULL,
    organization_name TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'delivered', 'accepted', 'expired', 'cancelled')),
    expires_at TIMESTAMPTZ NOT NULL,
    created_by_user_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE organization_invitations ENABLE ROW LEVEL SECURITY;

-- 3. TOUR BUILDER AVANZADO (ITINERARIOS MULTI-ETAPA)
CREATE TABLE IF NOT EXISTS tour_itineraries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    tour_operator_name TEXT NOT NULL,
    origin_city TEXT NOT NULL,
    destination_city TEXT NOT NULL,
    duration_days INT NOT NULL DEFAULT 1,
    difficulty_level TEXT NOT NULL CHECK (difficulty_level IN ('Principiante', 'Intermedio', 'Avanzado', 'Todos')),
    price_per_pax_cop NUMERIC(14,2) NOT NULL,
    private_group_price_cop NUMERIC(14,2),
    min_pax INT NOT NULL DEFAULT 2,
    max_pax INT NOT NULL DEFAULT 12,
    route_overview TEXT NOT NULL,
    stages_data JSONB NOT NULL DEFAULT '[]'::JSONB,
    inclusions TEXT[] DEFAULT ARRAY[]::TEXT[],
    exclusions TEXT[] DEFAULT ARRAY[]::TEXT[],
    required_equipment TEXT[] DEFAULT ARRAY[]::TEXT[],
    cover_image_url TEXT NOT NULL,
    gallery_images TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE tour_itineraries ENABLE ROW LEVEL SECURITY;

CREATE POLICY tours_public_read ON tour_itineraries
    FOR SELECT USING (is_published = TRUE);

-- 4. SMART UPSELLS & ADD-ONS UNIVERSAL ENGINE
CREATE TABLE IF NOT EXISTS experience_addons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    addon_type TEXT NOT NULL CHECK (
        addon_type IN ('media_pack', 'extended_flight_mode', 'transport_pickup', 'gear_rental', 'private_session', 'merch')
    ),
    pricing_type TEXT NOT NULL CHECK (pricing_type IN ('fixed', 'per_person', 'per_group', 'duration_upgrade')),
    price_cop NUMERIC(12,2) NOT NULL,
    commission_rate_pct NUMERIC(5,2) NOT NULL DEFAULT 15.00,
    applicable_brand TEXT NOT NULL CHECK (applicable_brand IN ('cero-a-cien', 'skyfly', 'all')),
    requires_pilot_approval BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS booking_addons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id UUID NOT NULL,
    addon_id UUID NOT NULL REFERENCES experience_addons(id),
    unit_price_cop NUMERIC(12,2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    total_addon_cop NUMERIC(12,2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'delivered', 'not_delivered_weather', 'refunded')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- 5. HEALTH & SAFETY PASSPORT (SEGREGACIÓN REFORZADA DE DATOS SENSIBLES)
CREATE TABLE IF NOT EXISTS restricted_health_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_token TEXT NOT NULL UNIQUE,
    booking_id UUID NOT NULL,
    full_name TEXT NOT NULL,
    emergency_contact_name TEXT NOT NULL,
    emergency_contact_phone TEXT NOT NULL,
    medical_coverage_type TEXT NOT NULL CHECK (
        medical_coverage_type IN ('eps_colombia', 'seguro_privado', 'seguro_viajero', 'internacional', 'ninguno_consulta')
    ),
    medical_coverage_entity TEXT,
    has_medical_conditions BOOLEAN NOT NULL DEFAULT FALSE,
    conditions_notes_encrypted TEXT,
    consent_sensitive_data_accepted BOOLEAN NOT NULL DEFAULT TRUE,
    operational_clearance_status TEXT NOT NULL DEFAULT 'cleared' CHECK (
        operational_clearance_status IN ('cleared', 'restricted_review_required', 'hold_for_consultation', 'alternative_offered')
    ),
    reviewed_by_authorized_user TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE restricted_health_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY health_records_strict_isolation ON restricted_health_records
    FOR SELECT USING (FALSE); -- Acceso únicamente mediante Service Role y Funciones Cifradas Backend

-- 6. CMS DINÁMICO RIDE & FLY Y GESTOR DE BANNERS / PROMOCIONES
CREATE TABLE IF NOT EXISTS sponsor_banners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    brand_name TEXT NOT NULL,
    target_placement TEXT NOT NULL CHECK (
        target_placement IN ('gateway_ride_hero', 'gateway_fly_hero', 'marketplace_sidebar', 'shop_featured', 'passport_home')
    ),
    headline TEXT NOT NULL,
    subheadline TEXT,
    cta_label TEXT NOT NULL,
    destination_url TEXT NOT NULL,
    image_desktop_url TEXT NOT NULL,
    image_mobile_url TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    priority_rank INT NOT NULL DEFAULT 1,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE sponsor_banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY banners_public_read ON sponsor_banners
    FOR SELECT USING (is_active = TRUE AND CURRENT_DATE BETWEEN start_date AND end_date);

-- 7. WHATSAPP CONVERSATIONAL LOGS & INTENTS
CREATE TABLE IF NOT EXISTS whatsapp_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone_e164 TEXT NOT NULL UNIQUE,
    customer_name TEXT,
    last_intent TEXT,
    active_booking_reference TEXT,
    assigned_agent TEXT DEFAULT 'bot_concierge',
    last_message_text TEXT,
    status TEXT NOT NULL DEFAULT 'bot_active' CHECK (status IN ('bot_active', 'human_escalated', 'closed')),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);
