-- =============================================================================
-- 0002_brands_geo_catalog_pricing.sql
-- Brands, Operators, Cities, Venues, Flying Sites, Experiences, Pricing Rules
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.brands (
  id text PRIMARY KEY,
  name text NOT NULL,
  tagline text,
  primary_hex text NOT NULL,
  secondary_hex text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  department text NOT NULL,
  country text NOT NULL DEFAULT 'Colombia',
  timezone text NOT NULL DEFAULT 'America/Bogota',
  currency text NOT NULL DEFAULT 'COP',
  latitude numeric(9,6),
  longitude numeric(9,6),
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN (
    'draft', 'research', 'in_review', 'approved', 'published', 'suspended'
  )),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.operators (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city_id uuid REFERENCES public.cities(id) ON DELETE SET NULL,
  legal_entity_name text,
  tax_id text,
  operational_status text NOT NULL DEFAULT 'under_review' CHECK (operational_status IN (
    'active', 'under_review', 'suspended', 'inactive'
  )),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id uuid NOT NULL REFERENCES public.cities(id) ON DELETE RESTRICT,
  brand_id text NOT NULL REFERENCES public.brands(id) ON DELETE RESTRICT,
  name text NOT NULL,
  address text,
  meeting_instructions text,
  active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.flying_sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  city_id uuid NOT NULL REFERENCES public.cities(id) ON DELETE RESTRICT,
  operator_id uuid REFERENCES public.operators(id) ON DELETE RESTRICT,
  name text NOT NULL,
  coordinates text,
  meeting_point text,
  arrival_instructions text,
  schedule_window text DEFAULT '09:00-16:00',
  interval_minutes integer NOT NULL DEFAULT 30 CHECK (interval_minutes > 0),
  last_slot_time time NOT NULL DEFAULT '15:30',
  operational_status text NOT NULL DEFAULT 'pending_opening' CHECK (operational_status IN (
    'operational', 'pending_opening', 'under_review', 'suspended', 'temporarily_closed'
  )),
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN (
    'draft', 'in_review', 'approved', 'published', 'suspended', 'archived'
  )),
  min_age integer,
  max_weight_kg integer,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_flying_sites_city ON public.flying_sites (city_id);
CREATE INDEX IF NOT EXISTS idx_flying_sites_operator ON public.flying_sites (operator_id);

CREATE TABLE IF NOT EXISTS public.experiences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  brand_id text NOT NULL REFERENCES public.brands(id) ON DELETE RESTRICT,
  city_id uuid REFERENCES public.cities(id) ON DELETE SET NULL,
  location_id uuid REFERENCES public.locations(id) ON DELETE SET NULL,
  flying_site_id uuid REFERENCES public.flying_sites(id) ON DELETE SET NULL,
  category text NOT NULL,
  title text NOT NULL,
  short_tagline text,
  description text NOT NULL,
  required_level text NOT NULL DEFAULT 'Todos los niveles',
  modality text NOT NULL CHECK (modality IN ('Grupal', 'Individual', 'Evento', 'Tándem')),
  duration_minutes integer CHECK (duration_minutes > 0),
  sessions_count integer NOT NULL DEFAULT 1 CHECK (sessions_count >= 1),
  giftable boolean NOT NULL DEFAULT true,
  book_without_date boolean NOT NULL DEFAULT true,
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN (
    'draft', 'in_review', 'published', 'unpublished', 'archived'
  )),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_experiences_brand_pub ON public.experiences (brand_id, publication_status);
CREATE INDEX IF NOT EXISTS idx_experiences_city ON public.experiences (city_id);

CREATE TABLE IF NOT EXISTS public.experience_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id uuid NOT NULL REFERENCES public.experiences(id) ON DELETE CASCADE,
  label text NOT NULL,
  includes_academy_bike boolean NOT NULL DEFAULT false,
  sessions_count integer NOT NULL DEFAULT 1,
  duration_label text,
  active boolean NOT NULL DEFAULT true
);

CREATE INDEX IF NOT EXISTS idx_variants_experience ON public.experience_variants (experience_id);

-- Configurable pricing engine (zero hardcoded prices in frontend/app code)
CREATE TABLE IF NOT EXISTS public.pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  experience_id uuid NOT NULL REFERENCES public.experiences(id) ON DELETE CASCADE,
  variant_id uuid REFERENCES public.experience_variants(id) ON DELETE CASCADE,
  city_id uuid REFERENCES public.cities(id) ON DELETE CASCADE,
  flying_site_id uuid REFERENCES public.flying_sites(id) ON DELETE CASCADE,
  rule_scope text NOT NULL CHECK (rule_scope IN (
    'base', 'city', 'flying_site', 'season', 'member', 'group', 'promo'
  )),
  amount_cop bigint NOT NULL CHECK (amount_cop >= 0),
  discount_percent numeric(5,2) CHECK (discount_percent >= 0 AND discount_percent <= 100),
  priority integer NOT NULL DEFAULT 100,
  price_status text NOT NULL DEFAULT 'preliminary_2027' CHECK (price_status IN (
    'preliminary_2027', 'pending_definition', 'historical_reference', 'free_community', 'confirmed'
  )),
  valid_from timestamptz NOT NULL DEFAULT now(),
  valid_to timestamptz,
  created_by uuid REFERENCES auth.users(id),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_pricing_rules_lookup ON public.pricing_rules (experience_id, rule_scope, priority);

CREATE TABLE IF NOT EXISTS public.policies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL,
  version text NOT NULL,
  title text NOT NULL,
  body_markdown text NOT NULL,
  brand_id text REFERENCES public.brands(id),
  active boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (code, version)
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.operators ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flying_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.policies ENABLE ROW LEVEL SECURITY;

-- Public read only for published entities; admins manage all
CREATE POLICY "brands_public_read" ON public.brands FOR SELECT TO anon, authenticated USING (active = true OR private.is_admin());
CREATE POLICY "brands_admin_write" ON public.brands FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "cities_public_read" ON public.cities FOR SELECT TO anon, authenticated USING (publication_status = 'published' OR private.is_admin());
CREATE POLICY "cities_admin_write" ON public.cities FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "operators_restricted_read" ON public.operators FOR SELECT TO authenticated USING (private.is_admin() OR private.has_role(ARRAY['site_operator']));
CREATE POLICY "operators_admin_write" ON public.operators FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "locations_public_read" ON public.locations FOR SELECT TO anon, authenticated USING (active = true OR private.is_admin());
CREATE POLICY "locations_admin_write" ON public.locations FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "flying_sites_public_read" ON public.flying_sites FOR SELECT TO anon, authenticated USING (publication_status = 'published' OR private.is_admin());
CREATE POLICY "flying_sites_admin_write" ON public.flying_sites FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "experiences_public_read" ON public.experiences FOR SELECT TO anon, authenticated USING (publication_status = 'published' OR private.is_admin());
CREATE POLICY "experiences_admin_write" ON public.experiences FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "variants_public_read" ON public.experience_variants FOR SELECT TO anon, authenticated USING (active = true OR private.is_admin());
CREATE POLICY "variants_admin_write" ON public.experience_variants FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "pricing_public_read" ON public.pricing_rules FOR SELECT TO anon, authenticated USING (price_status = 'confirmed' OR price_status = 'free_community' OR private.is_admin());
CREATE POLICY "pricing_admin_write" ON public.pricing_rules FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "policies_public_read" ON public.policies FOR SELECT TO anon, authenticated USING (active = true OR private.is_admin());
CREATE POLICY "policies_admin_write" ON public.policies FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());
