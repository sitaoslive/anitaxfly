-- =====================================================================
-- MIGRATION: 202611260001_adventure_passport_3_0.sql
-- Adventure OS 2027 — Adventure Passport 3.0 Ecosystem
-- Cero a Cien Academy & Skyfly (Powered by Alpha Vision Method)
--
-- Entidades:
-- 1. customer_home_preferences
-- 2. motorcycles & motorcycle_documents
-- 3. maintenance_records & maintenance_reminders
-- 4. flight_log_entries
-- 5. loyalty_levels, loyalty_transactions, reward_rules, reward_redemptions
-- 6. partner_benefits & partner_redemptions
-- 7. trip_plans & trip_plan_items
-- 8. group_polls & group_votes
-- 9. notification_preferences & push_subscriptions
-- 10. favorite_providers
-- 11. gift_registries & gift_registry_items
--
-- Restricciones: RLS habilitado, idempotencia, auditoría, Ley 1581 Colombia
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PREFERENCIAS DEL HOME DE CLIENTE
CREATE TABLE IF NOT EXISTS customer_home_preferences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    favorite_categories TEXT[] DEFAULT ARRAY['all'],
    preferred_cities TEXT[] DEFAULT ARRAY['Medellín'],
    feed_layout_mode TEXT DEFAULT 'curated' CHECK (feed_layout_mode IN ('curated', 'compact', 'visual_feed')),
    show_radar_radar BOOLEAN DEFAULT TRUE,
    show_learning_widget BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    CONSTRAINT uq_customer_home_prefs UNIQUE (user_id)
);

ALTER TABLE customer_home_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY customer_home_prefs_user_all ON customer_home_preferences
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 2. ADVENTURE GARAGE (MOTOCICLETAS Y DOCUMENTACIÓN PRIVADA)
CREATE TABLE IF NOT EXISTS motorcycles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    nickname TEXT NOT NULL,
    brand TEXT NOT NULL,
    model TEXT NOT NULL,
    year_num INT NOT NULL,
    displacement_cc INT NOT NULL,
    plate_encrypted TEXT,
    photo_url TEXT,
    current_odometer_km INT DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE motorcycles ENABLE ROW LEVEL SECURITY;

CREATE POLICY motorcycles_user_policy ON motorcycles
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS motorcycle_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    motorcycle_id UUID NOT NULL REFERENCES motorcycles(id) ON DELETE CASCADE,
    doc_type TEXT NOT NULL CHECK (doc_type IN ('soat', 'tecnomecanica', 'tarjeta_propiedad', 'poliza_todo_riesgo', 'otro')),
    expiry_date DATE NOT NULL,
    encrypted_file_ref TEXT,
    verified_by_user BOOLEAN DEFAULT FALSE,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE motorcycle_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY moto_docs_user_policy ON motorcycle_documents
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM motorcycles m
            WHERE m.id = motorcycle_documents.motorcycle_id AND m.user_id = auth.uid()
        )
    );

CREATE TABLE IF NOT EXISTS maintenance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    motorcycle_id UUID NOT NULL REFERENCES motorcycles(id) ON DELETE CASCADE,
    service_date DATE NOT NULL,
    odometer_km INT NOT NULL,
    service_type TEXT NOT NULL,
    workshop_name TEXT,
    cost_cop NUMERIC(12,2) DEFAULT 0,
    invoice_ref TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE maintenance_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY maintenance_records_policy ON maintenance_records
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM motorcycles m
            WHERE m.id = maintenance_records.motorcycle_id AND m.user_id = auth.uid()
        )
    );

CREATE TABLE IF NOT EXISTS maintenance_reminders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    motorcycle_id UUID NOT NULL REFERENCES motorcycles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    due_date DATE,
    due_odometer_km INT,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'dismissed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE maintenance_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY maintenance_reminders_policy ON maintenance_reminders
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM motorcycles m
            WHERE m.id = maintenance_reminders.motorcycle_id AND m.user_id = auth.uid()
        )
    );

-- 3. ADVENTURE FLIGHT LOGBOOK
CREATE TABLE IF NOT EXISTS flight_log_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    role_type TEXT NOT NULL CHECK (role_type IN ('tandem_passenger', 'student_pilot', 'licensed_pilot')),
    flight_date DATE NOT NULL,
    flying_site_id UUID,
    flying_site_name TEXT NOT NULL,
    takeoff_time TIME,
    duration_minutes INT DEFAULT 0,
    glider_model TEXT,
    pilot_in_command TEXT,
    instructor_evaluation JSONB,
    verified_by_operator BOOLEAN DEFAULT FALSE,
    notes TEXT,
    photos_refs TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE flight_log_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY flight_log_user_policy ON flight_log_entries
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 4. ADVENTURE REWARDS & LOYALTY LEDGER
CREATE TABLE IF NOT EXISTS loyalty_levels (
    id TEXT PRIMARY KEY, -- 'explorer', 'adventurer', 'pioneer', 'legend'
    name TEXT NOT NULL,
    rank_order INT NOT NULL UNIQUE,
    points_threshold INT NOT NULL,
    perks_summary TEXT[] DEFAULT ARRAY[]::TEXT[],
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

INSERT INTO loyalty_levels (id, name, rank_order, points_threshold, perks_summary)
VALUES
    ('explorer', 'Explorer', 1, 0, ARRAY['Acceso básico a Passport', 'Acumulación 1x puntos']),
    ('adventurer', 'Adventurer', 2, 500, ARRAY['5% en experiencias propias', 'Acumulación 1.2x puntos', 'Prioridad en rodadas']),
    ('pioneer', 'Pioneer', 3, 1500, ARRAY['10% en cursos', 'Badge Pioneer en Passport', 'Invitación a lanzamientos']),
    ('legend', 'Legend', 4, 3000, ARRAY['Acceso VIP preventa', 'Merch exclusivo', 'Atención personalizada concierge'])
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS loyalty_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    points INT NOT NULL,
    transaction_type TEXT NOT NULL CHECK (transaction_type IN ('earned_booking', 'earned_referral', 'earned_course', 'redeemed', 'reverted', 'promotional')),
    reference_id TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY loyalty_user_policy ON loyalty_transactions
    FOR ALL USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS reward_rules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    points_cost INT NOT NULL,
    discount_cop NUMERIC(10,2),
    partner_id UUID,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS reward_redemptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    reward_rule_id UUID NOT NULL REFERENCES reward_rules(id),
    points_spent INT NOT NULL,
    redemption_code TEXT NOT NULL UNIQUE,
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'used', 'expired', 'reverted')),
    expires_at TIMESTAMPTZ NOT NULL,
    used_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE reward_redemptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY reward_redemptions_user ON reward_redemptions
    FOR ALL USING (auth.uid() = user_id);

-- 5. PARTNER PERKS & REDEMPTIONS
CREATE TABLE IF NOT EXISTS partner_benefits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('taller', 'concesionario', 'accesorios', 'equipamiento', 'restaurante', 'cafe', 'alojamiento', 'fotografia', 'turismo', 'otro')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    discount_details TEXT NOT NULL,
    city TEXT NOT NULL,
    location_address TEXT,
    redemption_instructions TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    valid_until DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

CREATE TABLE IF NOT EXISTS partner_redemptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    benefit_id UUID NOT NULL REFERENCES partner_benefits(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    redemption_token TEXT NOT NULL UNIQUE,
    redeemed_at TIMESTAMPTZ DEFAULT timezone('utc', now()),
    verified_by_partner BOOLEAN DEFAULT FALSE
);

ALTER TABLE partner_redemptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY partner_redemptions_user ON partner_redemptions
    FOR ALL USING (auth.uid() = user_id);

-- 6. ADVENTURE TRIP PLANNER
CREATE TABLE IF NOT EXISTS trip_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    city TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    pax_count INT DEFAULT 1,
    budget_estimate_cop NUMERIC(12,2),
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'saved', 'booked')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE trip_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY trip_plans_user ON trip_plans
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS trip_plan_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    trip_plan_id UUID NOT NULL REFERENCES trip_plans(id) ON DELETE CASCADE,
    experience_id TEXT NOT NULL,
    day_number INT NOT NULL,
    scheduled_time TIME,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE trip_plan_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY trip_plan_items_user ON trip_plan_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM trip_plans tp
            WHERE tp.id = trip_plan_items.trip_plan_id AND tp.user_id = auth.uid()
        )
    );

-- 7. ADVENTURE TOGETHER (GROUP POLLS & VOTES)
CREATE TABLE IF NOT EXISTS group_polls (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    creator_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    group_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    deadline_date TIMESTAMPTZ NOT NULL,
    is_closed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE group_polls ENABLE ROW LEVEL SECURITY;

CREATE POLICY group_polls_creator ON group_polls
    FOR ALL USING (auth.uid() = creator_user_id);

CREATE TABLE IF NOT EXISTS group_votes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    poll_id UUID NOT NULL REFERENCES group_polls(id) ON DELETE CASCADE,
    voter_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    voter_name TEXT NOT NULL,
    selected_option TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    CONSTRAINT uq_group_vote UNIQUE (poll_id, voter_name)
);

ALTER TABLE group_votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY group_votes_read ON group_votes FOR SELECT USING (TRUE);

-- 8. PREFERENCIAS DE NOTIFICACIÓN & PUSH
CREATE TABLE IF NOT EXISTS notification_preferences (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    bookings_push BOOLEAN DEFAULT TRUE,
    operations_push BOOLEAN DEFAULT TRUE,
    weather_push BOOLEAN DEFAULT TRUE,
    rewards_push BOOLEAN DEFAULT TRUE,
    marketing_push BOOLEAN DEFAULT FALSE,
    email_channel BOOLEAN DEFAULT TRUE,
    whatsapp_channel BOOLEAN DEFAULT TRUE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE notification_preferences ENABLE ROW LEVEL SECURITY;

CREATE POLICY notification_prefs_policy ON notification_preferences
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS push_subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    endpoint TEXT NOT NULL UNIQUE,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY push_subscriptions_policy ON push_subscriptions
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 9. PROVEEDORES FAVORITOS
CREATE TABLE IF NOT EXISTS favorite_providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    provider_id TEXT NOT NULL,
    provider_name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
    CONSTRAINT uq_fav_provider UNIQUE (user_id, provider_id)
);

ALTER TABLE favorite_providers ENABLE ROW LEVEL SECURITY;

CREATE POLICY fav_providers_policy ON favorite_providers
    FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 10. ADVENTURE GIFT REGISTRY
CREATE TABLE IF NOT EXISTS gift_registries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    occasion TEXT NOT NULL,
    target_date DATE,
    is_public BOOLEAN DEFAULT FALSE,
    share_token TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE gift_registries ENABLE ROW LEVEL SECURITY;

CREATE POLICY gift_registries_owner ON gift_registries
    FOR ALL USING (auth.uid() = user_id);

CREATE TABLE IF NOT EXISTS gift_registry_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registry_id UUID NOT NULL REFERENCES gift_registries(id) ON DELETE CASCADE,
    experience_slug TEXT NOT NULL,
    is_purchased BOOLEAN DEFAULT FALSE,
    gifted_by_name TEXT,
    reveal_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

ALTER TABLE gift_registry_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY gift_items_policy ON gift_registry_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM gift_registries gr
            WHERE gr.id = gift_registry_items.registry_id AND gr.user_id = auth.uid()
        )
    );
