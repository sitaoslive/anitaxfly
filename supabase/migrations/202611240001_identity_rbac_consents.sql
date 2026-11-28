-- =============================================================================
-- 0001_identity_rbac_consents.sql
-- Adventure OS 2027 (Cero a Cien Academy x XKY FLY)
-- Core Identity, 13-Role RBAC, Operator Isolation, and Ley 1581 Consents
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Non-exposed schema for internal authorization helpers
CREATE SCHEMA IF NOT EXISTS private;
REVOKE ALL ON SCHEMA private FROM PUBLIC;

-- ---------------------------------------------------------------------------
-- 1. PROFILES (Minimal user profile linked to auth.users)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  phone text,
  city text,
  birth_date date,
  preferred_language text NOT NULL DEFAULT 'es' CHECK (preferred_language IN ('es', 'en')),
  moto_experience_level text DEFAULT 'none',
  owns_motorcycle boolean NOT NULL DEFAULT false,
  motorcycle_displacement text,
  emergency_contact_name text,
  emergency_contact_phone text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- 2. ROLES & PERMISSIONS (13 Roles from Master Prompt 01)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.roles (
  code text PRIMARY KEY,
  description text NOT NULL,
  is_admin_tier boolean NOT NULL DEFAULT false
);

INSERT INTO public.roles (code, description, is_admin_tier) VALUES
  ('super_admin', 'Superadministrador técnico de plataforma', true),
  ('founder', 'Fundadora y propietaria ejecutiva', true),
  ('brand_admin', 'Administrador de marca (Cero a Cien o XKY FLY)', true),
  ('finance_admin', 'Administrador financiero y conciliaciones', true),
  ('ops_coordinator', 'Coordinador operativo de agenda y asignaciones', true),
  ('site_operator', 'Operador de voladero o sede local', false),
  ('instructor', 'Instructor de Cero a Cien Academy', false),
  ('pilot', 'Piloto habilitado de XKY FLY', false),
  ('community_manager', 'Gestor de comunidad y eventos', true),
  ('store_manager', 'Gestor de tienda online e inventario', true),
  ('content_manager', 'Gestor de contenido CMS y SEO', true),
  ('support', 'Soporte al cliente y recuperación', true),
  ('customer', 'Cliente final / Adventure Passport', false)
ON CONFLICT (code) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role_code text NOT NULL REFERENCES public.roles(code) ON DELETE RESTRICT,
  brand_scope text CHECK (brand_scope IN ('cero-a-cien', 'skyfly')),
  city_scope_id uuid,
  operator_scope_id uuid,
  granted_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role_code, brand_scope, city_scope_id, operator_scope_id)
);

CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON public.user_roles (user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role_code ON public.user_roles (role_code);

-- ---------------------------------------------------------------------------
-- 3. VERSIONED CONSENTS (Colombia Ley 1581 de 2012)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  consent_type text NOT NULL CHECK (consent_type IN (
    'data_processing_core',
    'marketing_communications',
    'media_public_image',
    'analytics_tracking',
    'time_capsule_ai_exclusion',
    'safety_waiver'
  )),
  policy_version text NOT NULL,
  granted boolean NOT NULL,
  source_channel text NOT NULL DEFAULT 'web',
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz
);

CREATE INDEX IF NOT EXISTS idx_consents_user_type ON public.consents (user_id, consent_type);

-- ---------------------------------------------------------------------------
-- 4. PRIVATE RBAC HELPERS (Never rely on user-editable user_metadata)
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION private.has_role(target_roles text[])
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    WHERE ur.user_id = (SELECT auth.uid())
      AND ur.role_code = ANY(target_roles)
  );
$$;

CREATE OR REPLACE FUNCTION private.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT private.has_role(ARRAY[
    'super_admin',
    'founder',
    'brand_admin',
    'finance_admin',
    'ops_coordinator',
    'support'
  ]);
$$;

-- ---------------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consents ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update only their own row; admins read all
CREATE POLICY "profiles_select_own_or_admin"
  ON public.profiles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id OR private.is_admin());

CREATE POLICY "profiles_insert_own"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "profiles_update_own"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = id OR private.is_admin())
  WITH CHECK ((SELECT auth.uid()) = id OR private.is_admin());

-- Roles: readable by authenticated users for UI hydration
CREATE POLICY "roles_select_authenticated"
  ON public.roles FOR SELECT
  TO authenticated
  USING (true);

-- User Roles: read own or admin; only super_admin / founder can grant/revoke
CREATE POLICY "user_roles_select_own_or_admin"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id OR private.is_admin());

CREATE POLICY "user_roles_manage_super_founder"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (private.has_role(ARRAY['super_admin', 'founder']))
  WITH CHECK (private.has_role(ARRAY['super_admin', 'founder']));

-- Consents: strictly own user or admin audit
CREATE POLICY "consents_select_own_or_admin"
  ON public.consents FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = user_id OR private.is_admin());

CREATE POLICY "consents_insert_own"
  ON public.consents FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id);

CREATE POLICY "consents_update_own"
  ON public.consents FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
