-- =============================================================================
-- seed_demo.sql (SEPARATED DEMO SEED — NEVER APPLY AUTOMATICALLY TO PRODUCTION)
-- Contains preliminary 2027 brief drafts and clearly labeled demo items.
-- =============================================================================

INSERT INTO public.brands (id, name, tagline, primary_hex, secondary_hex, active)
VALUES
  ('cero-a-cien', 'Cero a Cien Academy', 'Tu historia sobre dos ruedas empieza aquí.', '#C81D56', '#111214', true),
  ('skyfly', 'XKY FLY', 'Descubre Colombia desde el cielo.', '#80268C', '#60BEDA', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.cities (slug, name, department, publication_status)
VALUES
  ('medellin', 'Medellín & Área Metropolitana', 'Antioquia', 'draft'),
  ('cocorna', 'Cocorná', 'Antioquia', 'research'),
  ('roldanillo', 'Roldanillo', 'Valle del Cauca', 'research'),
  ('bucaramanga', 'Bucaramanga', 'Santander', 'research')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.pages (slug, title, publication_status, version, content_json)
VALUES (
  'gateway-ride-or-fly',
  'RIDE OR FLY? Cinematic Gateway',
  'published',
  1,
  '{"centralTitleEs":"RIDE OR FLY?","centralSubtitleEs":"Dos caminos. Una misma libertad.","mobileOrder":"ride-first"}'::jsonb
)
ON CONFLICT (slug) DO NOTHING;
