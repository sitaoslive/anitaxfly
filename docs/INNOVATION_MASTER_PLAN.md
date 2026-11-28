# INNOVATION MASTER PLAN — ADVENTURE OS 2.0

> **Ampliación de:** Adventure OS (Cero a Cien × Skyfly)  
> **Principio rector:** *"No colecciones cosas. Colecciona versiones de ti que todavía no conoces."*  
> **Regla de arquitectura:** Cero sistemas duplicados. Todo extiende el núcleo único de reservas, usuarios, catálogo, pagos, inventario y eventos.

---

## 1. Auditoría Real del Proyecto Existente (Estado Pre-2.0)

| Capa | Qué existe hoy en el repositorio | Estado real | Qué falta / Qué se extiende |
|---|---|---|---|
| **Base de datos y Migraciones** | Ninguna migración SQL (`supabase/migrations` inexistente); esquema documentado en `docs/DATABASE_SCHEMA.md`. | `SPECIFIED` | Provisionar Supabase y migraciones Fase 02 + nuevas tablas 2.0 (`adventure_dna_*`, `bucket_lists`, `time_capsules`, `group_bookings`, `wallet_entries`, `demand_requests`, etc.). |
| **Auth, RBAC y RLS** | Matriz de 13 roles documentada en `docs/SECURITY_MODEL.md`. Sin Supabase Auth activo aún. | `SPECIFIED` | Implementar Supabase Auth, MFA admin, RLS por marca/ciudad/operador y consentimientos versionados. |
| **Motor de Reservas y Precios** | Lógica determinística en `src/lib/domain/booking-engine.ts` + 6 pruebas unitarias en `src/lib/domain/booking-engine.test.ts`. Sin persistencia DB. | `IMPLEMENTED` (Dominio puro) / `TESTED` (6 tests) | Extender para **Adventure Together** (reservas colaborativas multi-participante), **Smart Weather Rescue** y **Empty Seat Rescue** sobre el mismo motor. |
| **Endpoints / Webhooks (`src/app/api/*`)** | No existen route handlers todavía; Checkout simula webhook en frontend. | `NOT_STARTED` | Crear API routes verificadas, webhooks Wompi con HMAC, outbox emitter y tool-calling de Copilot. |
| **Frontend Comercial & Portales** | 15 prototipos navegables en Next.js 15 (`/`..`/pilot`) conectados a `src/lib/data/demo-catalog.ts`. | `TESTED` (UI Prototipo) | Extender con Home 2.0, **Adventure DNA**, **Adventure Together**, **Smart Trust & First Time Center**, **Passport 2.0** (5 áreas), **Business Simulator** y **Smart Weather Rescue**. |
| **Workflows n8n** | `WF-001`..`WF-045` especificados en `docs/WORKFLOW_REGISTRY.md`. Sin instancia productiva conectada. | `SPECIFIED` | Reconciliar y ampliar hasta `WF-100` con `outbox_events` común y guardrails anti-spam/seguridad. |
| **Integraciones Externas** | Evaluadas en `docs/INTEGRATION_REGISTRY.md` (Wompi, WhatsApp, Resend, OSM/Mapbox, Open-Meteo, Gemini/Claude, Alegra, GHL). | `SPECIFIED` | Conectar credenciales reales previa aprobación de costos y contratos (`docs/OPEN_QUESTIONS.md`). |

---

## 2. Roadmap de Innovación por Olas (Waves 01–07)

| Wave | Módulos Clave | Dependencias | Riesgo / Costo | Criterio de Lanzamiento |
|---|---|---|---|---|
| **WAVE 01 — Diferenciación visible y comercial** | Adventure DNA, Bucket List, Personalized Storefront, Preview Your Adventure, First Time Center, Passport 2.0, Adventure Together, Trust Center | Catálogo 2027 aprobado (`OQ-03..06`), Auth/DB Fase 02 | Bajo-Medio (UI + reglas determinísticas) | Prototipo navegable en Fase 01; DB + Auth en Fase 02–05 |
| **WAVE 02 — Fidelización emocional** | My Adventure Year, Time Capsule, Confidence Journey, Adventure Quests, Adventure Wallet, Next Best Adventure | Passport 2.0, Academia, Ledger de créditos | Bajo-Medio (almacenamiento privado + ledger) | Cero saldos negativos; separación autoevaluación vs instructor |
| **WAVE 03 — Automatización operativa** | Smart Weather Rescue, Empty Seat Rescue, Smart Occupancy Engine, Adventure Live, Smart Support, Autonomous Command Center | Booking Engine atómico + Outbox + n8n | Medio (concurrencia y reglas de devolución) | Pruebas de concurrencia y suspensión masiva pasando |
| **WAVE 04 — Expansión comercial** | Adventure On Demand, Partner Network, Hotel Booking Kiosk, Corporate Hub, Ambassador Engine, International Concierge, Build Your Own Adventure | Políticas B2B/comisiones aprobadas (`OQ-07`) | Medio (atribución, preventas, traducciones) | Cero comisiones definitivas sin pago conciliado |
| **WAVE 05 — Experiencias audiovisuales** | My Life in Adventures, Adventure Replay, Adventure Wrapped, Adventure Stories, Content-to-Commerce | Storage privado + cola de render (FFmpeg/Remotion) | Medio-Alto (cómputo render y consentimiento imagen) | Consentimiento explícito de rostro y música con licencia |
| **WAVE 06 — Inteligencia empresarial** | AI CEO Assistant, Business Simulator, Revenue Intelligence, City Expansion Intelligence, Experience Digital Twin, One-Click City Launch | Datos históricos reales + AI Orchestration Layer | Medio (presupuesto tokens + precisión analítica) | Cambios de precios/ciudades solo tras confirmación humana |
| **WAVE 07 — Innovación avanzada** | Mapa 3D, Visión computacional asistida, Experiencias 360°, Apps nativas (Expo/RN), Marketplace ampliado | Tracción comercial + validación legal sectorial | Alto | Aprobación explícita de presupuesto y alcance Fase 17 |
