# MASTER INTEGRATION AUDIT — FLY OR RIDE (N8N + GOHIGHLEVEL + CONNECT OS)

> **Single Authoritative Integration & Audit Register**  
> **Project:** Fly or Ride (Cero a Cien × Skyfly) — Alpha Vision Method LLC  
> **Environment:** Vercel Production (`https://anitaxfly-phi.vercel.app`) · Supabase (`upgxqqvsbgnwoybmwlsr`) · GHL (`nSi7gzoDrZ5H3cw76kkC`) · n8n (`EJUMDPI1afEehiBR`)

---

## 1. Integration Audit Register (Honest Classification)

| Integration | Owner | Status Classification | Verified Evidence / Missing Requirement |
|---|---|---|---|
| **Supabase PostgreSQL & Auth** | Alpha Vision / Client | **Production verified** | `134` public tables live; `/api/health` -> `live_database` |
| **GoHighLevel CRM & Pipelines** | Alpha Vision / Anita | **Production verified** | Location `nSi7gzoDrZ5H3cw76kkC`; `01 RIDE Sales` (`fJKzgqoUIsCGiChohKkv`) & `02 FLY Sales` (`uzcHyrOz3BO0ZYRUp9G6`); live Contact Upsert & Opportunity creation verified |
| **n8n Operational Dispatcher** | Alpha Vision | **Production verified** | Workflow `EJUMDPI1afEehiBR` active; `POST /api/n8n/dispatch` verified `n8nDispatched: true` |
| **Google Calendar OAuth** | Alpha Vision | **Requires credentials** | Adapter implemented (`buildCalendarOAuthStart`), awaits `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` |
| **Microsoft Outlook / 365 Graph** | Alpha Vision | **Not configured** | Adapter ready (`Calendars.ReadWrite`), awaits Azure AD Graph app |
| **Apple Calendar / ICS** | Partner | **Implemented (Read-only ICS / Manual)** | No public web OAuth; documented honestly as read-only periodic ICS or native Manual Availability |
| **Whop International Payments** | Anita | **Requires provider approval** | Sandbox orchestrator verified; awaits live underwriting & Whop keys |
| **Wompi Collections & Pagos a Terceros** | Anita | **Requires provider approval** | Sandbox orchestrator verified; Colombia COP payout rail routes to Wompi Pagos a Terceros without requiring partner merchant accounts |
| **WhatsApp Business Cloud API** | Anita / Meta | **Requires provider approval** | 20 bilingual templates ready; awaits Meta WABA approval |
| **Meta Marketing API & Google Ads** | Anita | **Requires permissions** | Growth OS & 6-Agent proposals ready; awaits `META_ACCESS_TOKEN` & `GOOGLE_ADS_DEVELOPER_TOKEN` |

---

## 2. System Responsibility & Communication Ownership Matrices

### System Responsibility Matrix
- **Fly or Ride Backend (Supabase):** Authoritative source of truth for bookings, capacity, availability, commercial agreements, commissions, financial ledger, entitlements, storefronts, and attribution.
- **GoHighLevel (`nSi7gzoDrZ5H3cw76kkC`):** Central CRM contact profiles, `01 RIDE Sales` & `02 FLY Sales` pipelines, customer conversations, and follow-up sequences.
- **n8n (`EJUMDPI1afEehiBR`):** Reusable event dispatcher, operational provider notifications, escalation alerts, and integration health monitoring.

### Communication Ownership Matrix
- **Customer Booking & QR Confirmation:** Fly or Ride Backend -> GHL / Email
- **Provider Assignment & Escalation (0/15/30/60m):** n8n Operational Dispatcher
- **Payment Receipt:** Wompi / Whop Official Receipt
- **Abandoned Booking & Sales Follow-Up:** GoHighLevel Workflows (auto-stop on payment/cancellation/opt-out/human takeover)

---

## 3. Guía Rápida en Español para Anita (Invitación de 1 Enlace)

1. Abre **Integrations Health** (`/admin/integrations`) o **Super Admin** (`/admin/super`).
2. En **One-Link Partner Invitation**, escribe nombre, correo, rol (Instructor, Tour Operator, Hotel, Sponsor, Marca, etc.) y país.
3. Copia el enlace seguro (`/connect/inv_...` — sin datos personales en la URL) y envíalo por WhatsApp o correo.
4. El aliado abre el enlace y ve **únicamente** los pasos que aplican a su rol (por ejemplo: un Sponsor no ve calendario de vuelos; un Instructor no ve inventario de tienda).
5. Usa **Run Diagnostics** en `/admin/integrations` en cualquier momento para verificar en vivo (sin enviar mensajes ni cobrar dinero) la salud real de Supabase, GoHighLevel y n8n.
