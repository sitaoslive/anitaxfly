-- ==============================================================================
-- MIGRATION: 202611280005_founder_launch_studio.sql
-- PURPOSE: Master Prompt 14 — Founder Business Launch Studio, Progressive Onboarding,
--          Scoped Collaborative Delegations, Assisted Import, and Dual Launch Signoffs
-- AUTHOR: Alpha Vision Method LLC / Release Engineering Team
-- DATE: 2026-11-28
-- ==============================================================================

-- 1. ONBOARDING INSTANCES (SECTION 06 & 42)
CREATE TABLE IF NOT EXISTS public.onboarding_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    founder_name TEXT NOT NULL DEFAULT 'Anita',
    business_name TEXT NOT NULL DEFAULT 'Ride or Fly (Cero a Cien × Skyfly)',
    current_space TEXT NOT NULL DEFAULT 'configuracion' CHECK (current_space IN (
        'configuracion', 'equipo', 'plataforma', 'alpha_vision', 'lanzamiento'
    )),
    overall_progress_score INT NOT NULL DEFAULT 0,
    business_launch_approved BOOLEAN NOT NULL DEFAULT FALSE,
    business_approval_timestamp TIMESTAMPTZ,
    technical_gate_approved BOOLEAN NOT NULL DEFAULT FALSE,
    technical_approval_timestamp TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. ONBOARDING MODULE PROGRESS & AUTOSAVE (SECTION 07)
CREATE TABLE IF NOT EXISTS public.onboarding_module_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES public.onboarding_instances(id) ON DELETE CASCADE,
    module_id TEXT NOT NULL CHECK (module_id IN (
        'empresa', 'marcas', 'ride', 'fly', 'tours', 'equipo', 'recursos',
        'tienda', 'partners', 'membresias', 'comercial', 'legal', 'pagos',
        'canales', 'website', 'lanzamiento'
    )),
    status TEXT NOT NULL DEFAULT 'sin_comenzar' CHECK (status IN (
        'sin_comenzar', 'en_progreso', 'guardado', 'pendiente_informacion',
        'pendiente_revision', 'requiere_cambios', 'aprobado', 'configurado',
        'verificado', 'no_aplica'
    )),
    completion_score INT NOT NULL DEFAULT 0,
    draft_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    is_mandatory BOOLEAN NOT NULL DEFAULT TRUE,
    blocking_reason TEXT,
    last_saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(instance_id, module_id)
);

-- 3. SCOPED COLLABORATIVE DELEGATIONS (SECTION 20, 21 & 46)
CREATE TABLE IF NOT EXISTS public.onboarding_delegation_invites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES public.onboarding_instances(id) ON DELETE CASCADE,
    delegate_name TEXT NOT NULL,
    delegate_email TEXT NOT NULL,
    delegate_role TEXT NOT NULL CHECK (delegate_role IN (
        'accountant', 'academy_manager', 'operations_manager', 'pilot',
        'designer', 'legal_adviser', 'commercial_manager'
    )),
    assigned_modules TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    invited_by TEXT NOT NULL DEFAULT 'Anita (Fundadora)',
    invite_token TEXT UNIQUE NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'revoked')),
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. ASSISTED IMPORT & EXTRACTION PROPOSALS (SECTION 08)
CREATE TABLE IF NOT EXISTS public.onboarding_imported_proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES public.onboarding_instances(id) ON DELETE CASCADE,
    source_filename TEXT NOT NULL,
    extracted_category TEXT NOT NULL DEFAULT 'course',
    proposed_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    confidence_score NUMERIC(3, 2) NOT NULL DEFAULT 0.85,
    confirmation_status TEXT NOT NULL DEFAULT 'pending_founder_approval' CHECK (confirmation_status IN (
        'pending_founder_approval', 'approved_and_merged', 'rejected'
    )),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. MEDIA ASSETS WITH FOCAL POINTS (SECTION 11)
CREATE TABLE IF NOT EXISTS public.onboarding_media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES public.onboarding_instances(id) ON DELETE CASCADE,
    brand_key TEXT NOT NULL DEFAULT 'ride-or-fly',
    asset_type TEXT NOT NULL CHECK (asset_type IN ('image', 'video', 'logo', 'document')),
    original_url TEXT NOT NULL,
    thumbnail_url TEXT,
    alt_text TEXT,
    focal_point_x NUMERIC(4, 2) DEFAULT 0.50,
    focal_point_y NUMERIC(4, 2) DEFAULT 0.50,
    assigned_to_entity_type TEXT, -- e.g. 'course', 'flight', 'hero_gateway'
    assigned_to_entity_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. DUAL LAUNCH GATES & AUDIT SIGNOFF (SECTION 39 & 40)
CREATE TABLE IF NOT EXISTS public.onboarding_launch_signoffs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    instance_id UUID NOT NULL REFERENCES public.onboarding_instances(id) ON DELETE CASCADE,
    signoff_type TEXT NOT NULL CHECK (signoff_type IN ('founder_business_acceptance', 'alpha_vision_technical_gate')),
    signoff_by_name TEXT NOT NULL,
    signoff_by_email TEXT NOT NULL,
    checklist_snapshot JSONB NOT NULL DEFAULT '{}'::jsonb,
    status TEXT NOT NULL DEFAULT 'signed' CHECK (status IN ('signed', 'revoked')),
    signed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.onboarding_instances ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_module_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_delegation_invites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_imported_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.onboarding_launch_signoffs ENABLE ROW LEVEL SECURITY;

-- Super admin / Founder Anita full access
CREATE POLICY "Founder and Super Admin manage onboarding instances"
ON public.onboarding_instances FOR ALL
USING (auth.jwt() ->> 'role' IN ('super_admin', 'founder') OR auth.jwt() ->> 'email' = 'anita@rideorfly.co');

CREATE POLICY "Founder manage module records"
ON public.onboarding_module_records FOR ALL
USING (auth.jwt() ->> 'role' IN ('super_admin', 'founder') OR auth.jwt() ->> 'email' = 'anita@rideorfly.co');

-- Delegates access ONLY to assigned modules
CREATE POLICY "Delegates access assigned modules"
ON public.onboarding_module_records FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM public.onboarding_delegation_invites inv
        WHERE inv.delegate_email = auth.jwt() ->> 'email'
        AND inv.status = 'accepted'
        AND inv.expires_at > NOW()
        AND public.onboarding_module_records.module_id = ANY(inv.assigned_modules)
    )
);
