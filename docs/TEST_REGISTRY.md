# TEST REGISTRY — LAS 55 PRUEBAS OBLIGATORIAS

Ninguna prueba se marcará como `PASSED` sin ejecución real y evidencia documentada posterior al último cambio.

| # | Escenario Obligatorio | Nivel | Estado Actual | Evidencia |
|---|---|---|---|---|
| 01 | Registro de cliente | E2E / Int | `SPECIFIED` | Pendiente Fase 02/04 |
| 02 | Inicio de sesión | E2E / Int | `SPECIFIED` | Pendiente Fase 02/04 |
| 03 | Recuperación de cuenta | E2E | `SPECIFIED` | Pendiente Fase 02 |
| 04 | Compra de experiencia | E2E / Int | `SPECIFIED` | Prototipo UI en curso |
| 05 | Compra de programa | E2E / Int | `SPECIFIED` | Prototipo UI en curso |
| 06 | Compra de vuelo | E2E / Int | `SPECIFIED` | Prototipo UI en curso |
| 07 | Compra grupal | E2E / Int | `SPECIFIED` | Pendiente Fase 05 |
| 08 | Compra de bono | E2E / Int | `SPECIFIED` | Pendiente Fase 10 |
| 09 | Compra de producto | E2E / Int | `SPECIFIED` | Pendiente Fase 10 |
| 10 | Reserva gratuita (Costureros) | E2E / Int | `SPECIFIED` | Pendiente Fase 05/11 |
| 11 | Aplicación de membresía | Unit / Int | `SPECIFIED` | Pendiente Fase 11 |
| 12 | Pago aprobado (webhook) | Int | `SPECIFIED` | Pendiente Fase 06 |
| 13 | Pago rechazado | Int | `SPECIFIED` | Pendiente Fase 06 |
| 14 | Pago tardío post-expiración | Int | `SPECIFIED` | Pendiente Fase 06 |
| 15 | Webhook duplicado (idempotencia) | Int | `SPECIFIED` | Pendiente Fase 06 |
| 16 | Expiración de checkout (hold TTL) | Int | `SPECIFIED` | Pendiente Fase 05 |
| 17 | Concurrencia: 2 clientes último cupo | Concurrency | `SPECIFIED` | Pendiente Fase 05 |
| 18 | Concurrencia: 2 clientes última unidad | Concurrency | `SPECIFIED` | Pendiente Fase 10 |
| 19 | Instructor asignado simultáneamente | Concurrency | `SPECIFIED` | Pendiente Fase 05/07 |
| 20 | Piloto asignado simultáneamente | Concurrency | `SPECIFIED` | Pendiente Fase 05/08 |
| 21 | Moto asignada simultáneamente | Concurrency | `SPECIFIED` | Pendiente Fase 05/07 |
| 22 | Piloto rechaza solicitud | Int | `SPECIFIED` | Pendiente Fase 08 |
| 23 | Piloto no responde (timeout) | Int | `SPECIFIED` | Pendiente Fase 08 |
| 24 | Piloto con documento vencido | Unit / Int | `SPECIFIED` | Pendiente Fase 08 |
| 25 | Voladero suspendido | E2E / Int | `SPECIFIED` | Pendiente Fase 03/08 |
| 26 | Reprogramación (clima/cliente) | E2E / Int | `SPECIFIED` | Pendiente Fase 05 |
| 27 | Devolución dentro de política | Int | `SPECIFIED` | Pendiente Fase 06 |
| 28 | Redención duplicada de bono | Concurrency | `SPECIFIED` | Pendiente Fase 10 |
| 29 | Vencimiento de membresía | Int | `SPECIFIED` | Pendiente Fase 11 |
| 30 | Consumo de sesiones | Unit / Int | `SPECIFIED` | Pendiente Fase 07 |
| 31 | Reversión autorizada de sesión | Int / Audit | `SPECIFIED` | Pendiente Fase 07 |
| 32 | Cambio de precio con simulador | E2E / Int | `SPECIFIED` | Pendiente Fase 03 |
| 33 | Preservación de precio histórico | Int | `SPECIFIED` | Pendiente Fase 03/06 |
| 34 | Creación de ciudad (Launch a New City) | E2E | `SPECIFIED` | Pendiente Fase 03 |
| 35 | Creación de voladero | E2E | `SPECIFIED` | Pendiente Fase 03 |
| 36 | Invitación de piloto | Int | `SPECIFIED` | Pendiente Fase 08 |
| 37 | Aprobación de documentación | Int / RLS | `SPECIFIED` | Pendiente Fase 08 |
| 38 | Publicación de experiencia | E2E | `SPECIFIED` | Pendiente Fase 03 |
| 39 | Edición de contenido CMS | E2E | `SPECIFIED` | Pendiente Fase 03 |
| 40 | Cambio de inventario | Int | `SPECIFIED` | Pendiente Fase 10 |
| 41 | Liquidación (registro y estados) | Int | `BLOCKED` | Pendiente decisión legal |
| 42 | Acceso indebido a datos (RLS) | Security | `SPECIFIED` | Pendiente Fase 02 |
| 43 | Aislamiento entre operadores | Security | `SPECIFIED` | Pendiente Fase 02/08 |
| 44 | Archivos privados (Signed URLs) | Security | `SPECIFIED` | Pendiente Fase 02 |
| 45 | Recuperación de integración (DLQ) | Int | `SPECIFIED` | Pendiente Fase 12 |
| 46 | Automatización duplicada (idempotency) | Int | `SPECIFIED` | Pendiente Fase 12 |
| 47 | Retiro de consentimiento | Int | `SPECIFIED` | Pendiente Fase 02/12 |
| 48 | Instalación PWA | E2E | `SPECIFIED` | Pendiente Fase 09 |
| 49 | Navegación móvil | E2E / Visual | `TESTED` | Verificado en `390x844` sobre `/` y `/passport` (5 tabs accesibles sin solapamiento). |
| 50 | Accesibilidad WCAG 2.2 AA | A11y | `SPECIFIED` | Continuo |
| 51 | Rendimiento (Core Web Vitals) | Perf | `SPECIFIED` | Continuo |
| 52 | Restauración desde backup | Ops | `SPECIFIED` | Pendiente Fase 15/16 |
| 53 | IA consulta información autorizada | Int / Sec | `SPECIFIED` | Pendiente Fase 13 |
| 54 | IA rechaza acciones no autorizadas | Security | `SPECIFIED` | Pendiente Fase 13 |
| 55 | Suspensión masiva con reservas | E2E / Int | `SPECIFIED` | Pendiente Fase 08/15 |
