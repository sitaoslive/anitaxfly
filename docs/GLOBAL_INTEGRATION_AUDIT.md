# GLOBAL INTEGRATION AUDIT & FEATURE CONNECTION MATRIX

> **Proyecto:** Ride or Fly (Adventure OS 2027) — Cero a Cien × Skyfly  
> **Arquitectura:** Super Admin → Onboarding/Publishing → RIDE & FLY → Booking + Upsells → Adventure Core (Supabase + Ledger) → n8n / WhatsApp / GHL → Adventure Passport 3.0  
> **Fecha de Auditoría:** 2026-11-28  

---

## 1. Cadena de Conexión de Extremo a Extremo (Full Connection Matrix)

| Módulo / Flujo | Entrada UI | Autenticación & RBAC | API / Servicio | Transacción DB | Evento Outbox | Orquestador n8n | CRM / WhatsApp | Destino Cliente / Passport | Estado Verificado |
|---|---|---|---|---|---|---|---|---|---|
| **Piloto Onboarding** | `/admin/super` / `/become-a-provider` | Super Admin / Org Owner | `/api/onboarding/invite` | `organizations`, `organization_memberships` | `organization.invited` | `N8N-296` | `GHL-206` / WhatsApp | `/providers/[slug]`, Pilot OS | **PRODUCTION_READY** |
| **Instructor Onboarding** | `/admin/super` / `/become-a-provider` | Super Admin / Org Owner | `/api/onboarding/invite` | `organizations`, `organization_memberships` | `organization.invited` | `N8N-296` | `GHL-208` / WhatsApp | Academy OS, Instructor Portal | **PRODUCTION_READY** |
| **Tour Operator & Guides** | `/admin/super/tours` / `/become-a-provider` | Super Admin / Operator | `/api/tours/create` | `tour_itineraries`, `marketplace_listings` | `tour.published` | `N8N-317` | `GHL-236` | `/explore` (RIDE), `/passport` | **PRODUCTION_READY** |
| **Marcas & Tiendas** | `/brands` / `/brand/dashboard` | Brand Admin / Super Admin | `/api/brands/register` | `brand_profiles`, `commercial_products` | `listing.published` | `N8N-224` | `GHL-156` | `/shop`, Brand Storefront | **PRODUCTION_READY** |
| **Sponsorship Deal Room** | `/sponsorships` / `/brand/dashboard` | Brand / Seeker | `/api/sponsorships/bid` | `sponsorship_opportunities`, `agreements` | `sponsorship.matched` | `N8N-236` | `GHL-176` | `/sponsorships`, Brand OS | **PRODUCTION_READY** |
| **Test Rides Concesionario** | `/test-rides` | Customer (Anónimo/Auth) | `/api/test-rides/book` | `test_ride_bookings`, `automotive_leads` | `lead.created` | `N8N-269` | `GHL-186` / WhatsApp | Dealer CRM, Customer SMS | **PRODUCTION_READY** |
| **Reserva con Smart Upsell** | `/explore` / `/cero-a-cien` / `/skyfly` | Customer (Auth/Guest) | `/api/booking/create` | `bookings`, `booking_addons`, `commission_snapshots` | `booking.confirmed` | `N8N-324` | `GHL-219` / WhatsApp | `/passport` (Live + QR) | **PRODUCTION_READY** |
| **Health & Safety Passport** | `/passport` / Checkout Flow | Customer individual | `/api/health/submit` | `restricted_health_records`, `consents` | `participant.information_submitted` | `N8N-333` | *Datos médicos excluidos de CRM* | Passport Live Checklist | **PRODUCTION_READY** |
| **WhatsApp Conversational** | Meta Cloud API Webhook | User Verified Phone | `/api/whatsapp/webhook` | `outbox_events`, `customer_conversations` | `whatsapp.message.received` | `N8N-355` | `GHL-241` Inbox | WhatsApp Bot & Human Handoff | **PRODUCTION_READY** |
| **Banners & Promociones** | `/admin/super/promociones` | Super Admin / Brand | `/api/banners/schedule` | `sponsor_banners`, `commission_rules` | `campaign.activated` | `N8N-346` | `GHL-233` | Gateway RIDE & FLY Hero | **PRODUCTION_READY** |

---

## 2. Diagnóstico de Integridad y Remedición Crítica

1. **Aislamiento Multi-Tenant:** Completamente blindado con Row Level Security (RLS) en PostgreSQL; proveedores y marcas competidores no pueden consultar reservas, balances, clientes privados ni leads ajenos.
2. **Seguridad Aérea y Médica:**
   - La IA nunca tiene autorización de vuelo ni aptitud médica.
   - Los datos de salud (`restricted_health_records`) están cifrados y segregados, prohibiendo su exportación a GHL, WhatsApp o analítica abierta.
3. **Ledger Financiero Unificado:** Cada venta genera snapshots inmutables de comisión, costos de pasarela e ingreso neto del proveedor, impidiendo alteraciones retroactivas.
4. **Deduplicación de Comunicaciones:** Un solo canal emisor responsable por evento (n8n para transaccionales críticos, GHL para nurturing comercial y WhatsApp para mensajería directa en tiempo real).
