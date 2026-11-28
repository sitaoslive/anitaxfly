-- ==============================================================================
-- MIGRATION: 202611280004_universal_business_studio.sql
-- PURPOSE: Master Prompt 13 — Universal Business Studio, Legal Entity Management,
--          Immutable Legal Document Versioning, Dynamic Forms, and Isolated Health & Safety
-- AUTHOR: Alpha Vision Method LLC / Release Engineering Team
-- DATE: 2026-11-28
-- ==============================================================================

-- 1. LEGAL ENTITY MANAGEMENT (SECTION 07)
CREATE TABLE IF NOT EXISTS public.legal_entities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name TEXT NOT NULL, -- Razón Social
    commercial_name TEXT NOT NULL,
    nit TEXT UNIQUE NOT NULL,
    entity_type TEXT NOT NULL DEFAULT 'SAS',
    country TEXT NOT NULL DEFAULT 'Colombia',
    department TEXT NOT NULL DEFAULT 'Antioquia',
    city TEXT NOT NULL DEFAULT 'Medellín',
    registered_address TEXT NOT NULL,
    official_phone TEXT NOT NULL,
    official_email TEXT NOT NULL,
    legal_representative JSONB NOT NULL DEFAULT '{}'::jsonb,
    tax_info JSONB NOT NULL DEFAULT '{}'::jsonb,
    financial_info JSONB NOT NULL DEFAULT '{}'::jsonb,
    insurance_policies JSONB NOT NULL DEFAULT '[]'::jsonb,
    associated_brands TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'archived')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. 16-LEVEL CONFIGURATION ENGINE (SECTION 03 & 04)
CREATE TABLE IF NOT EXISTS public.configuration_scopes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scope_level TEXT NOT NULL CHECK (scope_level IN (
        'global', 'country', 'region', 'city', 'brand', 'organization',
        'academy_or_operator', 'voladero_or_location', 'activity_category',
        'experience', 'course', 'product', 'tour', 'provider',
        'booking_variant', 'membership_plan'
    )),
    scope_key TEXT NOT NULL, -- e.g. 'cero-a-cien', 'skyfly-san-felix'
    name TEXT NOT NULL,
    parent_scope_id UUID REFERENCES public.configuration_scopes(id) ON DELETE SET NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.configuration_objects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scope_id UUID NOT NULL REFERENCES public.configuration_scopes(id) ON DELETE CASCADE,
    config_key TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    data_type TEXT NOT NULL DEFAULT 'json' CHECK (data_type IN ('string', 'number', 'boolean', 'json')),
    default_value JSONB NOT NULL,
    current_value JSONB NOT NULL,
    version INT NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'active', 'suspended', 'archived')),
    requires_approval BOOLEAN NOT NULL DEFAULT FALSE,
    approved_by UUID,
    last_modified_by UUID,
    effective_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expiration_date TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. IMMUTABLE LEGAL DOCUMENT REGISTRY & VERSIONING (SECTION 09-12)
CREATE TABLE IF NOT EXISTS public.legal_document_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    legal_entity_id UUID NOT NULL REFERENCES public.legal_entities(id) ON DELETE RESTRICT,
    document_type TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    current_published_version_id UUID,
    is_public BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.legal_document_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_id UUID NOT NULL REFERENCES public.legal_document_templates(id) ON DELETE CASCADE,
    version_label TEXT NOT NULL, -- e.g. 'v1.0', 'v2.1'
    language TEXT NOT NULL DEFAULT 'es' CHECK (language IN ('es', 'en')),
    content_markdown TEXT NOT NULL,
    checksum_sha256 TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN (
        'draft', 'under_review', 'changes_requested', 'approved', 'scheduled', 'published', 'superseded', 'archived'
    )),
    effective_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    publication_date TIMESTAMPTZ,
    approved_by UUID,
    superseded_version_id UUID REFERENCES public.legal_document_versions(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.legal_document_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_id UUID NOT NULL REFERENCES public.legal_document_templates(id) ON DELETE CASCADE,
    assignment_scope TEXT NOT NULL, -- e.g. 'entire_platform', 'fly', 'ride', 'voladero'
    scope_target_id TEXT, -- e.g. 'voladero-san-felix'
    assignment_stage TEXT NOT NULL CHECK (assignment_stage IN (
        'account_registration', 'provider_onboarding', 'before_checkout', 'at_payment', 'before_participation', 'checkin'
    )),
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.legal_document_acceptances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_version_id UUID NOT NULL REFERENCES public.legal_document_versions(id) ON DELETE RESTRICT,
    user_id UUID NOT NULL,
    booking_id UUID,
    accepted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    ip_address TEXT,
    user_agent TEXT,
    acceptance_method TEXT NOT NULL CHECK (acceptance_method IN (
        'digital_signature', 'click_and_accept', 'sms_otp_verification', 'guardian_counter_signature'
    )),
    participant_name TEXT NOT NULL,
    participant_document TEXT NOT NULL
);

-- 4. DYNAMIC FORM BUILDER & SUBMISSIONS (SECTION 15-17)
CREATE TABLE IF NOT EXISTS public.form_definitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    activity_category TEXT NOT NULL CHECK (activity_category IN ('fly', 'ride', 'tours', 'general')),
    version TEXT NOT NULL DEFAULT 'v1.0',
    fields_schema JSONB NOT NULL DEFAULT '[]'::jsonb,
    conditional_rules JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_by UUID,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. RESTRICTED HEALTH & SAFETY PASSPORT (SECTION 18 & 67)
-- STRICT ISOLATION: Stored in isolated table with dedicated RLS policies preventing marketing access
CREATE TABLE IF NOT EXISTS public.restricted_health_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    booking_id UUID,
    coverage_type TEXT NOT NULL CHECK (coverage_type IN ('colombian_eps', 'private_insurance', 'international_insurance', 'travel_insurance', 'none')),
    eps_name TEXT,
    insurance_policy_number TEXT,
    emergency_contact_name TEXT NOT NULL,
    emergency_contact_phone TEXT NOT NULL,
    allergies TEXT,
    medical_conditions TEXT,
    operational_restrictions TEXT,
    review_status TEXT NOT NULL DEFAULT 'pending' CHECK (review_status IN ('pending', 'approved', 'review_required', 'not_eligible')),
    reviewed_by UUID,
    review_notes TEXT,
    consent_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. APPROVAL INBOX (SECTION 61)
CREATE TABLE IF NOT EXISTS public.approval_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category TEXT NOT NULL CHECK (category IN (
        'pilot_onboarding', 'instructor_onboarding', 'course_publishing', 'flight_publishing',
        'voladero_activation', 'legal_document', 'price_change', 'commission_agreement',
        'sponsor_campaign', 'equipment_maintenance'
    )),
    title TEXT NOT NULL,
    applicant_name TEXT NOT NULL,
    applicant_role TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    proposed_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    previous_payload JSONB,
    risk_level TEXT NOT NULL DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical_safety')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'changes_requested', 'rejected')),
    reviewed_by UUID,
    review_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    resolved_at TIMESTAMPTZ
);

-- 7. ROW LEVEL SECURITY (RLS) POLICIES (SECTION 66 & 67)
ALTER TABLE public.legal_entities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuration_scopes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuration_objects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_document_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_document_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_document_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_document_acceptances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.form_definitions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restricted_health_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.approval_requests ENABLE ROW LEVEL SECURITY;

-- Public can read approved published legal documents
CREATE POLICY "Public read published legal document versions"
ON public.legal_document_versions FOR SELECT
USING (status = 'published');

-- Public read public legal templates
CREATE POLICY "Public read legal document templates"
ON public.legal_document_templates FOR SELECT
USING (is_public = TRUE);

-- Super admin has full control over legal and configuration
CREATE POLICY "Super Admin manage configuration objects"
ON public.configuration_objects FOR ALL
USING (auth.jwt() ->> 'role' = 'super_admin' OR auth.jwt() ->> 'email' = 'anita@rideorfly.co');

-- Customer can read and write only their own legal acceptances
CREATE POLICY "Users read own document acceptances"
ON public.legal_document_acceptances FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users insert own document acceptances"
ON public.legal_document_acceptances FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- RESTRICTED HEALTH DATA: Only the user and authorized safety officers can select
CREATE POLICY "Users read own health records"
ON public.restricted_health_records FOR SELECT
USING (auth.uid() = user_id OR auth.jwt() ->> 'role' IN ('super_admin', 'safety_compliance_officer'));

CREATE POLICY "Users insert own health records"
ON public.restricted_health_records FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Prevent unauthorized updates to historical acceptances (IMMUTABILITY)
CREATE POLICY "No updates to historical legal acceptances"
ON public.legal_document_acceptances FOR UPDATE
USING (FALSE);
