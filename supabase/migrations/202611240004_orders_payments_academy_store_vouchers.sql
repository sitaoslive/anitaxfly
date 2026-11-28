-- =============================================================================
-- 0004_orders_payments_academy_store_vouchers.sql
-- Unified Orders, Idempotent Payments/Webhooks, Store Atomic Stock, Vouchers, Academy
-- =============================================================================

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  customer_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  currency text NOT NULL DEFAULT 'COP',
  subtotal_cop bigint NOT NULL CHECK (subtotal_cop >= 0),
  discount_cop bigint NOT NULL DEFAULT 0 CHECK (discount_cop >= 0),
  total_cop bigint NOT NULL CHECK (total_cop >= 0),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN (
    'pending', 'paid', 'partially_refunded', 'refunded', 'cancelled', 'expired'
  )),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_customer ON public.orders (customer_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  item_type text NOT NULL CHECK (item_type IN ('booking', 'package', 'voucher', 'membership', 'merch')),
  reference_id uuid,
  title_snapshot text NOT NULL,
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity > 0),
  unit_price_snapshot_cop bigint NOT NULL CHECK (unit_price_snapshot_cop >= 0)
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items (order_id);

CREATE TABLE IF NOT EXISTS public.payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  provider text NOT NULL DEFAULT 'wompi',
  provider_tx_id text UNIQUE,
  amount_cop bigint NOT NULL CHECK (amount_cop >= 0),
  status text NOT NULL DEFAULT 'initiated' CHECK (status IN (
    'initiated', 'pending_verification', 'approved', 'declined', 'late_payment_review', 'refunded'
  )),
  verified_via_webhook boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Strict idempotency table for provider webhooks
CREATE TABLE IF NOT EXISTS public.payment_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  external_event_id text NOT NULL,
  signature_valid boolean NOT NULL,
  payload jsonb NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, external_event_id)
);

-- ---------------------------------------------------------------------------
-- STORE & ATOMIC INVENTORY
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  brand_id text NOT NULL REFERENCES public.brands(id),
  name text NOT NULL,
  category text NOT NULL,
  price_cop bigint CHECK (price_cop >= 0),
  historical_cost_cop bigint CHECK (historical_cost_cop >= 0),
  publication_status text NOT NULL DEFAULT 'draft' CHECK (publication_status IN ('draft', 'published', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  sku text NOT NULL UNIQUE,
  size_label text,
  color_label text,
  available_qty integer NOT NULL DEFAULT 0 CHECK (available_qty >= 0),
  reserved_qty integer NOT NULL DEFAULT 0 CHECK (reserved_qty >= 0)
);

-- Atomic inventory reservation (prevents selling last unit twice)
CREATE OR REPLACE FUNCTION public.reserve_product_stock_atomic(
  p_variant_id uuid,
  p_qty integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_updated integer;
BEGIN
  IF (SELECT auth.uid()) IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_qty <= 0 THEN
    RAISE EXCEPTION 'Quantity must be positive';
  END IF;

  UPDATE public.product_variants
  SET available_qty = available_qty - p_qty,
      reserved_qty = reserved_qty + p_qty
  WHERE id = p_variant_id
    AND available_qty >= p_qty;

  GET DIAGNOSTICS v_updated = ROW_COUNT;
  RETURN v_updated = 1;
END;
$$;

-- ---------------------------------------------------------------------------
-- GIFT VOUCHERS (Prevents duplicate single-use redemption)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.gift_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE,
  experience_id uuid REFERENCES public.experiences(id),
  buyer_user_id uuid REFERENCES auth.users(id),
  recipient_name text NOT NULL,
  recipient_email text,
  amount_cop bigint CHECK (amount_cop >= 0),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('scheduled', 'active', 'redeemed', 'expired', 'cancelled')),
  scheduled_delivery_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.voucher_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gift_card_id uuid NOT NULL UNIQUE REFERENCES public.gift_cards(id) ON DELETE RESTRICT,
  redeemed_by_user_id uuid REFERENCES auth.users(id),
  booking_id uuid REFERENCES public.bookings(id),
  redeemed_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- ACADEMY LEARNING PACKAGES & SESSION CREDITS
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.training_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  experience_id uuid NOT NULL REFERENCES public.experiences(id),
  total_sessions integer NOT NULL CHECK (total_sessions > 0),
  remaining_sessions integer NOT NULL CHECK (remaining_sessions >= 0),
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_training_packages_student ON public.training_packages (student_user_id);

CREATE TABLE IF NOT EXISTS public.assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  instructor_id uuid NOT NULL REFERENCES public.instructors(id) ON DELETE RESTRICT,
  booking_id uuid REFERENCES public.bookings(id),
  stage_level integer NOT NULL CHECK (stage_level BETWEEN 1 AND 6),
  instructor_notes text NOT NULL,
  approved_competencies jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------------
-- ROW LEVEL SECURITY
-- ---------------------------------------------------------------------------
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gift_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voucher_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.training_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "orders_own_or_admin" ON public.orders FOR SELECT TO authenticated USING ((SELECT auth.uid()) = customer_id OR private.is_admin());
CREATE POLICY "orders_insert_own" ON public.orders FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = customer_id OR private.is_admin());

CREATE POLICY "order_items_own_or_admin" ON public.order_items FOR SELECT TO authenticated USING (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.customer_id = (SELECT auth.uid()))
);

CREATE POLICY "payments_own_or_admin" ON public.payments FOR SELECT TO authenticated USING (
  private.is_admin() OR EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.customer_id = (SELECT auth.uid()))
);

CREATE POLICY "payment_events_admin_only" ON public.payment_events FOR SELECT TO authenticated USING (private.is_admin());

CREATE POLICY "products_public_read" ON public.products FOR SELECT TO anon, authenticated USING (publication_status = 'published' OR private.is_admin());
CREATE POLICY "products_admin_write" ON public.products FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "variants_prod_read" ON public.product_variants FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "variants_admin_write" ON public.product_variants FOR ALL TO authenticated USING (private.is_admin()) WITH CHECK (private.is_admin());

CREATE POLICY "gift_cards_buyer_or_admin" ON public.gift_cards FOR SELECT TO authenticated USING ((SELECT auth.uid()) = buyer_user_id OR private.is_admin());
CREATE POLICY "voucher_redemptions_admin_or_redeemer" ON public.voucher_redemptions FOR SELECT TO authenticated USING ((SELECT auth.uid()) = redeemed_by_user_id OR private.is_admin());

CREATE POLICY "packages_own_or_instructor_admin" ON public.training_packages FOR SELECT TO authenticated USING (
  (SELECT auth.uid()) = student_user_id OR private.is_admin() OR private.has_role(ARRAY['instructor'])
);

CREATE POLICY "assessments_student_instructor_admin" ON public.assessments FOR SELECT TO authenticated USING (
  (SELECT auth.uid()) = student_user_id
  OR private.is_admin()
  OR EXISTS (SELECT 1 FROM public.instructors i WHERE i.id = instructor_id AND i.user_id = (SELECT auth.uid()))
);
