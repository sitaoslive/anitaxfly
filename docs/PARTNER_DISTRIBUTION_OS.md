# PARTNER DISTRIBUTION & GROWTH OS — ARCHITECTURE & OPERATING GUIDE

> Consolidated reference for **Partner Storefronts**, **Booking Links & Dynamic QR**, **Embeddable Booking Widgets**, **Attribution Engine**, **Acquisition-Based Commissions**, **Growth Plans & Entitlements**, **Marketing Content Studio**, **Partner Growth Wallet**, **Referral & Affiliate System**, **GHL Customer Sync**, and **Production Readiness**.

---

## 1. Architecture Summary

- **Domain Engine:** `src/lib/domain/partner-distribution-os.ts`
- **Database Migration:** `supabase/migrations/202612030004_partner_distribution_storefronts.sql` (15 RLS-protected tables)
- **API:** `GET/POST /api/distribution/os` (`src/app/api/distribution/os/route.ts`)
- **Public Storefront & Distribution Routes:**
  - `/partner/[slug]`, `/en/partner/[slug]`, `/es/aliado/[slug]`
  - `/go/[slug]` (Link-in-Bio mobile landing page)
  - `/r/[code]` (Smart referral & dynamic QR redirector with open-redirect protection)
  - `/widget/[configId]` (Embeddable booking widget with top-level checkout navigation)
- **Admin & Partner UIs:**
  - `/admin/partner-distribution` (Anita's Partner Growth & Distribution Command Center)
  - `/provider/dashboard` (`PartnerDistributionStudio` + `GrowMyBusinessPanel`)

---

## 2. Guía Rápida en Español para Anita y Aliados

### Cómo crear y activar un nuevo aliado (Anita)
1. Ingresa a **Super Admin** (`/admin/super`) o **Partner Distribution** (`/admin/partner-distribution`).
2. Crea el aliado ingresando nombre, ciudad y plan inicial (`Marketplace`, `Growth Partner` o `Strategic Partner`).
3. El sistema provisiona automáticamente de forma idempotente:
   - Vitrina pública en español (`/es/aliado/<slug>`) e inglés (`/en/partner/<slug>`).
   - Código de referido inmutable (`ROF-...`) que no se pierde si el aliado cambia su nombre público.
   - Página móvil **Link-in-Bio** (`/go/<slug>`).
   - Código **QR Dinámico** (`/r/<codigo>`) editable sin reimprimir flyers.
   - **Widget web** listo para copiar y pegar en WordPress, Wix, Webflow, Shopify o HTML.
4. Ningún aliado puede eliminar la marca de Fly or Ride, cambiar el checkout oficial ni alterar comisiones sin aprobación administrativa.

### Cómo funcionan las comisiones según origen del cliente
- **Escenario A (Cliente traído por Fly or Ride):** Aplica la comisión acordada de marketplace (ejemplo ilustrativo: 20% Fly or Ride, 5% Alpha Vision, 75% Aliado).
- **Escenario B (Cliente traído por el propio aliado):** Aplica la comisión preferencial acordada por adquisición propia (ejemplo ilustrativo: 8% Fly or Ride, 5% Alpha Vision, 87% Aliado).
- **Protección de clientes existentes:** Si un cliente llegó primero por Fly or Ride, hacer clic después en un enlace del instructor **no** lo reclasifica como cliente propio del instructor.

---

## 3. Security & Production Safeguards
- **Open Redirect Protection:** `resolveSafeTargetUrl()` rejects external URLs, `//`, and `javascript:` payloads.
- **No Unapproved Zero-Percent Defaults:** Missing or draft commercial rules throw an error before checkout.
- **No API Secrets in Widgets:** Widgets use public signed config IDs (`configSignature`) and navigate top-level (`_top`) to Fly or Ride checkout.
- **5 Demonstration Partners Seeded (Demo only):** `carlos-paragliding` (Marketplace), `andes-moto-tours` (Growth Partner), `alpine-moto-gear` (Strategic Partner), `casa-medellin-hotel` (Hotel Referral), `colombia-wild-travel` (Tourism Agency).
