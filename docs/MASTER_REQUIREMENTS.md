# MASTER REQUIREMENTS — ADVENTURE OS 2027

Este documento unifica los requerimientos originales del **Brief v1.0 (`BR-*`)** con la expansión integral del **Master Build Prompt (`EXT-*`)**, diferenciando claramente alcance MVP aprobado, propuestas pendientes, precios preliminares y estado técnico actual.

---

## 1. Matriz de Clasificación de Alcance y Verdad

| Categoría | Regla de Gobernanza |
|---|---|
| **Requerimientos Originales (`BR-*`)** | Extraídos 1:1 de las 7 páginas de `Brief_Cero_a_Cien_Skyfly_2027_actualizado.docx`. Ninguno puede eliminarse. |
| **Propuestas Ampliadas (`EXT-*`)** | Capacidades de Adventure OS (Adventure Finder, Adventure Passport PWA, Command Center, Pilot OS, Instructor OS, 45 workflows n8n, Adventure Concierge IA, Ride & Fly combinados, Weather Intelligence). Deben estar preparadas en arquitectura y prototipo sin asumir aprobación presupuestal automática fuera de Fase 1. |
| **Precios Preliminares** | Todos los valores en COP del brief son base de planeación 2027. En código se modelan como reglas configurables y en prototipo llevan etiqueta explícita `Tarifa preliminar · Pendiente de validación`. |
| **Información Prohibida de Inventar** | Testimonios reales, reseñas de clientes, certificaciones oficiales/licencias aeronáuticas, disponibilidad real de voladeros no activados, nombres de pilotos reales no suministrados. |

---

## 2. Requerimientos Funcionales Consolidados

### A. Plataforma Comercial Pública & Marca Dual
- `REQ-PUB-01` (`BR-01.03` + `EXT-05`): Landing principal cinematográfica del ecosistema con entrada dual a Cero a Cien y Skyfly, hero audiovisual sin audio automático e imagen de respaldo.
- `REQ-PUB-02` (`EXT-05`): Adventure Finder interactivo sin login obligatorio, conectado al catálogo real (ciudad, experiencia moto, objetivo, fecha, grupo, moto propia, presupuesto, regalo).
- `REQ-PUB-03` (`BR-02` + `EXT-06`): Website independiente Cero a Cien con catálogo configurable, filtros de calendario (ciudad, instructor, experiencia, fecha, nivel, moto propia/academia, modalidad) y fichas escaneables.
- `REQ-PUB-04` (`BR-04` + `EXT-08`): Website y marketplace Skyfly con buscador (destino, fecha, pasajeros), explorador de voladeros (`San Félix`, `Cocorná`, `Roldanillo`, `Piedechinche`, `Bucaramanga` marcados según estado operativo real) y ficha dedicada por voladero.
- `REQ-PUB-05` (`BR-02.05` + `EXT-21`): Experiencia digital Antioquia de la A a la Z extensible a nivel nacional, con mapa interactivo, rutas y álbum de sellos digitales (sin competencias de velocidad).
- `REQ-PUB-06` (`BR-03` + `EXT-22`): Comunidad (Club Motoaventurer@s, Costureros W, Costureros M, Salidas de fin de semana, eventos gratuitos con lista de espera).
- `REQ-PUB-07` (`BR-06.01` + `EXT-25`): Tienda online filtrable por marca (Jerseys, Buffs, combos y futuras categorías), variantes, control de stock y cross-selling en checkout.
- `REQ-PUB-08` (`BR-01.05` + `EXT-23`): Gift an Adventure — bonos/regalos personalizados con fecha programada, código único, vigencia y redención sin duplicados.
- `REQ-PUB-09` (`EXT-26`): Infraestructura para paquetes combinados Ride & Fly (marcados como propuestas pendientes de validación).

### B. Motor de Reservas, Asignación y Pagos
- `REQ-BKG-01` (`BR-01.05` + `EXT-09`): Fuente única de verdad para disponibilidad de cupos, instructores, pilotos, motos, equipos, sedes y voladeros.
- `REQ-BKG-02` (`BR-04.03` + `EXT-09`): Bloqueos temporales en checkout, transacciones atómicas en PostgreSQL, idempotencia de pagos/webhooks y manejo de pagos tardíos sin doble reserva.
- `REQ-BKG-03` (`BR-05.01` + `EXT-09`): Máquinas de estado desacopladas (Reserva, Pago, Asignación, Operación, Reembolso, Liquidación, Entrega audiovisual).
- `REQ-BKG-04` (`BR-04.03` + `EXT-10`): Motor de elegibilidad y asignación tipo Uber de pilotos (documentos vigentes, voladero autorizado, disponibilidad, ausencia de conflictos, reasignación automática, coordinación multipasajero para grupos).
- `REQ-PAY-01` (`BR-06.02` + `EXT-33`): Capa de abstracción de pagos colombiana (Wompi / alternativas), verificación de firma webhook, cero almacenamiento de tarjetas y conciliación.

### C. Aplicaciones y Portales Operativos
- `REQ-APP-01` (`EXT-13`): **Adventure Passport** — PWA instalable mobile-first para clientes (Inicio, Explorar, Reservas, Pasaporte, Perfil), QR check-in con token seguro, timeline de 7 hitos, programas/sesiones, bonos y galería Adventure Memories.
- `REQ-APP-02` (`BR-04.03` + `EXT-11`): **Skyfly Pilot OS** — PWA de pilotos con agenda, aceptar/rechazar asignaciones, checklist operativo, reporte de clima/incidentes, carga de fotos/videos y liquidaciones (sin PII innecesaria ni datos de otros pilotos).
- `REQ-APP-03` (`BR-03.05` + `EXT-12`): **Instructor OS** — Portal de instructores con clases del día, alumnos, asistencia/ausencia, evaluación de habilidades, observaciones, reporte de mantenimiento de motos y compensaciones.
- `REQ-APP-04` (`BR-06.02` + `EXT-14..20`): **Adventure Command Center** — Panel administrativo sin código para la fundadora: Dashboard ejecutivo, Centro de atención, *Launch a New City*, Gestor de voladeros (con suspensión operativa segura), Experience Builder + Motor de precios con simulación e historial, Gestor de colaboradores y documentación, Calendario operativo universal, Fleet & Equipment Manager, Automation Center, Finance Center y CMS visual.

### D. Inteligencia Artificial, Automatizaciones y Gobernanza
- `REQ-AUT-01` (`EXT-29..30`): Motor orientado a eventos (`outbox_events` + n8n) con 45 workflows `WF-001` a `WF-045` con idempotency key, reintentos, anti-spam y modo de prueba.
- `REQ-AI-01` (`EXT-28`): Adventure Concierge conectado a datos reales (comercial, cliente y administrativo) con confirmación humana obligatoria en acciones sensibles y bloqueo absoluto de decisiones de vuelo/pagos sin autorización.
- `REQ-SEC-01` (`BR-06.02` + `EXT-37,40`): RBAC (13 roles), RLS en PostgreSQL, MFA administrativo, auditoría inmutable, URLs firmadas para archivos privados y cumplimiento Ley 1581 de 2012 (Colombia).
