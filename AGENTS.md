# AGENTS.md — ADVENTURE OS (Cero a Cien × Skyfly)

> **Proyecto:** Adventure OS 2027 — Cero a Cien Academy & Skyfly  
> **Desarrollado por:** Alpha Vision Method  
> **Aislamiento:** Proyecto de cliente individual completamente independiente. No mezclar código, credenciales, marcas ni datos con otros proyectos.

---

## 1. Propósito del Archivo

Este archivo es la memoria operativa persistente para cualquier agente o desarrollador que trabaje en el repositorio `Anitaxfly`. Antes de iniciar cualquier fase o cambio, se debe:

1. Leer `AGENTS.md` y revisar `docs/IMPLEMENTATION_LEDGER.md` y `docs/OPEN_QUESTIONS.md`.
2. Inspeccionar el repositorio real para confirmar qué existe y qué está verificado.
3. Respetar la separación estricta entre:
   - **Requerimiento del Brief original** (`BR-*`) vs **Propuesta extendida** (`EXT-*`).
   - **Dato confirmado** vs **Tarifa preliminar / pendiente de validación**.
   - **Código implementado** (`IMPLEMENTED`) vs **Funcionalidad verificada con pruebas** (`TESTED`).
4. No introducir tarifas, políticas, textos legales ni disponibilidad real fijos en el código (todo configurable).
5. No inventar testimonios, reseñas, estadísticas de clientes, certificaciones oficiales ni pilotos reales.

---

## 2. Reglas Críticas de Negocio y Seguridad

- **Fuente única de verdad:** Ninguna vista comercial o administrativa puede duplicar lógica de disponibilidad, precios o permisos.
- **No doble reserva:** Toda reserva con cupos, motos, instructores, pilotos o equipos requiere transacciones atómicas, locks temporales y constraints en DB.
- **Estados independientes:** Mantener máquinas de estado separadas para Reserva, Pago, Asignación, Operación, Reembolso, Liquidación y Entrega audiovisual.
- **Seguridad aérea y operacional:** El sistema **nunca** autoriza despegues automáticamente. Clima y checklists son informativos/asistidos; la decisión final pertenece al piloto y al responsable operativo.
- **Privacidad y RBAC:** Verificar permisos en backend (RLS + RBAC). No exponer datos sensibles de pilotos, documentos privados ni PII en códigos QR.
- **Transparencia en prototipos:** Toda pantalla no conectada a backend productivo y toda tarifa preliminar del brief debe identificarse claramente como demostración / borrador pendiente de validación.

---

## 3. Mapa de Documentación Persistente (`docs/`)

| Archivo | Rol |
|---|---|
| `docs/SOURCE_BRIEF_MATRIX.md` | Extracción íntegra de las 7 secciones del brief original |
| `docs/MASTER_REQUIREMENTS.md` | Consolidado Brief + Master Prompt con estado y clasificación |
| `docs/PRODUCT_VISION.md` | Visión ejecutiva, marcas, principios y diferenciadores |
| `docs/ARCHITECTURE.md` | Arquitectura unificada, módulos, feature flags y stack |
| `docs/DATABASE_SCHEMA.md` | Modelo relacional, máquinas de estado, RLS y concurrencia |
| `docs/DESIGN_SYSTEM.md` | Paleta, tipografía, tokens, motion, accesibilidad y referencias |
| `docs/SITE_MAP.md` | Arquitectura de información y rutas de todas las interfaces |
| `docs/CUSTOMER_JOURNEYS.md` | Jornadas A–M completas con flujos, errores y criterios |
| `docs/FEATURE_REGISTRY.md` | Registro de funcionalidades por ID (`FEAT-*`) y estado |
| `docs/WORKFLOW_REGISTRY.md` | Automatizaciones `WF-001` a `WF-045` con triggers e idempotencia |
| `docs/INTEGRATION_REGISTRY.md` | Wompi, WhatsApp, Correo, Mapas, Clima, IA, Alegra, GHL, n8n |
| `docs/IMPLEMENTATION_LEDGER.md` | Registro histórico de avances, fases y evidencias reales |
| `docs/DECISION_LOG.md` | Bitácora de decisiones técnicas y de producto (`DEC-*`) |
| `docs/OPEN_QUESTIONS.md` | Decisiones pendientes con la fundadora antes de activar ventas |
| `docs/SECURITY_MODEL.md` | RBAC, RLS, auditoría, privacidad Colombia y checklist OWASP |
| `docs/TEST_REGISTRY.md` | Matriz de las 55 pruebas obligatorias y estado de ejecución |
| `docs/COST_REGISTRY.md` | Estimación de servicios externos e infraestructura |
| `docs/DEPLOYMENT_CHECKLIST.md` | Criterios de paso a staging y producción |
| `docs/ADMIN_USER_GUIDE.md` | Guía paso a paso para la fundadora (20 flujos operativos) |
| `docs/OPERATIONS_MANUAL.md` | Protocolos operativos diarios, clima, incidentes y contingencias |
| `docs/INNOVATION_MASTER_PLAN.md` | Auditoría real 1.0 + Roadmap de 7 Waves de Adventure OS 2.0 |
| `docs/DIFFERENTIATION_REGISTRY.md` | Registro `DIFF-001`..`DIFF-022` de innovaciones 2.0 y estado |
| `docs/AI_TOOL_REGISTRY.md` | Capa unificada de herramientas IA, permisos y bloqueos |
| `docs/EVENT_REGISTRY.md` | Catálogo común de eventos `outbox_events` del ecosistema |
| `docs/AUTONOMATION_GUARDRAILS.md` | Reglas de seguridad, idempotencia y consentimiento para `WF-001..100` |
| `docs/MEDIA_PROCESSING_ARCHITECTURE.md` | Storage privado, Signed URLs y renderizado FFmpeg/Remotion |
| `docs/RECOMMENDATION_ENGINE.md` | Motor determinístico + IA para Adventure DNA y Next Best |
| `docs/PARTNER_ECOSYSTEM.md` | Aliados, Hotel Kiosk, Corporate Hub y Ambassador Engine |
| `docs/REVENUE_INTELLIGENCE.md` | Analítica comercial, ocupación y Business Simulator |
| `docs/EXPANSION_INTELLIGENCE.md` | Demanda agregada, Expansion Score y One-Click City Launch |
| `docs/PRIVACY_IMPACT_REGISTER.md` | Impacto en privacidad por diseño (Ley 1581 Colombia) |
| `docs/INNOVATION_TEST_MATRIX.md` | Matriz de las 70 pruebas adicionales de Adventure OS 2.0 |

---

## 4. Convenciones de Estado

- `SPECIFIED`: Documentado y especificado.
- `APPROVED`: Aprobado por la fundadora/producto.
- `IN_PROGRESS`: En construcción activa.
- `IMPLEMENTED`: Código creado, pendiente de verificación integral.
- `TESTED`: Verificado con evidencia de pruebas ejecutadas.
- `BLOCKED`: Bloqueado por decisión pendiente o dependencia externa.
- `DEPLOYED`: Publicado en entorno objetivo.
