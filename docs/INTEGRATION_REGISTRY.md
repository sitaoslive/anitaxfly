# INTEGRATION REGISTRY — ADVENTURE OS 2027

| Integración | Rol en el Ecosistema | Evaluación Técnica | Estado | Dependencias / Decisiones Pendientes |
|---|---|---|---|---|
| **Wompi (Colombia)** | Pasarela de pagos (PSE, Nequi, tarjetas, Bancolombia), webhooks y reembolsos | Capa de abstracción `PaymentProvider`; verificación HMAC/SHA256; idempotencia; sandbox antes de live | `SPECIFIED` | Validar comisiones, split/marketplace legal y cuenta comercio |
| **Supabase** | PostgreSQL, Auth, MFA, Storage privado, RLS, Realtime | Núcleo único compartido entre todas las interfaces | `SPECIFIED` | Provisionar proyectos `staging` y `prod` |
| **n8n** | Motor de workflows `WF-001`..`WF-045` | Conectado por `outbox_events` con retries y dead-letter queue | `SPECIFIED` | Definir hosting self-hosted vs Cloud |
| **WhatsApp Cloud API** | Recordatorios operativos, asignaciones y Adventure Concierge | Plantillas aprobadas por Meta; respeto estricto de opt-in/opt-out | `SPECIFIED` | Verificación de Meta Business y número oficial |
| **Resend / Postmark** | Correo transaccional (comprobantes, bonos, invitaciones) | Dominios verificados DKIM/SPF/DMARC | `SPECIFIED` | Confirmar dominio final de ambas marcas |
| **Mapbox / OpenStreetMap** | Mapas de destinos, voladeros y Antioquia A–Z | MapLibre/Leaflet + tiles OSM como base sin vendor lock-in | `SPECIFIED` | Evaluar cuota gratuita vs token Mapbox |
| **Proveedor Meteorológico** | Clima informativo por coordenadas de voladero | Open-Meteo / Windy / Meteoblue; cache corto + marca de hora | `SPECIFIED` | Solo informativo; nunca auto-aprueba vuelos |
| **Gemini / Claude API** | Adventure Concierge (comercial, cliente, admin) | Tool-calling estricto contra endpoints autorizados y confirmaciones | `SPECIFIED` | Definir presupuesto mensual de tokens |
| **Alegra (Contabilidad)** | Facturación electrónica DIAN y asientos contables | Evaluar sincronización asíncrona tras pago conciliado | `BLOCKED` | Confirmar flujo tributario y plan Alegra del cliente |
| **GoHighLevel (Opcional)** | Gestión comercial de oportunidades/campañas | Adventure OS sigue siendo la única fuente de verdad | `SPECIFIED` | Confirmar si el cliente usará GHL o CRM nativo |
| **PostHog & Sentry** | Analítica de embudo y observabilidad de errores | PostHog solo tras consentimiento de cookies/privacidad | `SPECIFIED` | Configurar proyectos dedicados del cliente |
