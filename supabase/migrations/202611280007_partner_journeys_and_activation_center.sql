-- ==============================================================================
-- MIGRATION: 202611280007_partner_journeys_and_activation_center.sql
-- DESCRIPTION: Master Prompt 15 Sections 5, 6 & 7: Partner Journeys, Onboarding
--              Template Builder, and Centralized Partner Activation Center.
-- ==============================================================================

-- 1. Onboarding Templates Table
CREATE TABLE IF NOT EXISTS public.partner_onboarding_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id TEXT NOT NULL UNIQUE,
    category_name TEXT NOT NULL,
    vertical TEXT NOT NULL,
    modules JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.partner_onboarding_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read active partner onboarding templates"
    ON public.partner_onboarding_templates
    FOR SELECT
    USING (is_active = true);

CREATE POLICY "Super admin manage partner onboarding templates"
    ON public.partner_onboarding_templates
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role = 'super_admin'
        )
    );

-- 2. Partner Activation Queue Table
CREATE TABLE IF NOT EXISTS public.partner_activation_queue (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_id TEXT NOT NULL,
    business_name TEXT NOT NULL,
    category TEXT NOT NULL,
    role TEXT NOT NULL,
    applicant_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    completion_percentage INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'needs_attention' CHECK (status IN ('submitted', 'in_config', 'pending_approval', 'active', 'needs_attention', 'suspended')),
    pending_item_summary TEXT NOT NULL,
    documents JSONB NOT NULL DEFAULT '[]'::jsonb,
    financial_setup_status TEXT NOT NULL DEFAULT 'pending' CHECK (financial_setup_status IN ('connected', 'pending')),
    membership_plan TEXT NOT NULL DEFAULT 'partner',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.partner_activation_queue ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators view partner activation queue"
    ON public.partner_activation_queue
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

CREATE POLICY "Super admin manage partner activation queue"
    ON public.partner_activation_queue
    FOR ALL
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role = 'super_admin'
        )
    );

-- 3. Partner Activation Audit Actions Table
CREATE TABLE IF NOT EXISTS public.partner_activation_actions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    partner_queue_id UUID REFERENCES public.partner_activation_queue(id) ON DELETE CASCADE,
    action_type TEXT NOT NULL CHECK (action_type IN ('send_reminder', 'delegate_review', 'request_correction', 'approve_requirement', 'activate_partner')),
    actor_id UUID REFERENCES auth.users(id),
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    result_message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.partner_activation_actions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Super admin and operators view activation actions"
    ON public.partner_activation_actions
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role IN ('super_admin', 'operator')
        )
    );

CREATE POLICY "Super admin create activation actions"
    ON public.partner_activation_actions
    FOR INSERT
    TO authenticated
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.users
            WHERE users.id = auth.uid() AND users.role = 'super_admin'
        )
    );

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_partner_activation_queue_role ON public.partner_activation_queue(role);
CREATE INDEX IF NOT EXISTS idx_partner_activation_queue_status ON public.partner_activation_queue(status);
CREATE INDEX IF NOT EXISTS idx_partner_activation_actions_partner ON public.partner_activation_actions(partner_queue_id);
