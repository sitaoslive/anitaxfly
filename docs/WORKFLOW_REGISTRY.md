# WORKFLOW REGISTRY — AUTONOMOUS BUSINESS ENGINE (`WF-001` .. `WF-045`)

Cada automatización se dispara por eventos persistidos en `outbox_events`, se ejecuta en **n8n**, exige `idempotency_key`, respeta límites anti-spam/consentimientos y permite activación/pausa y **modo de prueba** desde `/admin/automatizaciones`.

| ID | Nombre | Trigger | Acciones Clave | Escalamiento | Estado |
|---|---|---|---|---|---|
| `WF-001` | Recuperación compra incompleta | `checkout.abandoned` (15m/24h) | Recordatorio si hay consentimiento; detener si compra/cancela | Soporte | `SPECIFIED` |
| `WF-002` | Pago confirmado | `payment.webhook.verified` | Confirmar orden/reserva, generar QR/comprobante, iniciar asignación | Finanzas | `SPECIFIED` |
| `WF-003` | Pago rechazado | `payment.declined` | Notificar enlace seguro de reintento, liberar holds expirados | Soporte | `SPECIFIED` |
| `WF-004` | Reserva próxima | Cron 48h / 24h / 3h antes | Enviar ubicación, horario, qué llevar, enlace Passport | Operativo | `SPECIFIED` |
| `WF-005` | Reserva incompleta | `booking.missing_requirements` | Solicitar únicamente campos faltantes (peso, documento, talla) | Coordinador | `SPECIFIED` |
| `WF-006` | Asignación de piloto | `booking.pilot_required` | Evaluar elegibilidad, lock temporal, dispatch a piloto candidato | Coordinador | `SPECIFIED` |
| `WF-007` | Reasignación de piloto | `assignment.rejected` / `expired` | Elegir siguiente candidato elegible; escalar si no hay | Coordinador | `SPECIFIED` |
| `WF-008` | Revisión meteorológica | `weather.alert_threshold` | Alertar responsable operativo con reservas potencialmente afectadas | Resp. Operativo | `SPECIFIED` |
| `WF-009` | Suspensión operativa | `site.suspended` | Bloquear capacidad, listar reservas, preparar alternativas | Fundadora/Coord | `SPECIFIED` |
| `WF-010` | Reprogramación | `booking.rescheduled` | Validar recursos, liberar slot previo, notificar cliente/recurso | Operativo | `SPECIFIED` |
| `WF-011` | Experiencia completada | `operation.completed` | Actualizar historial, otorgar sello pasaporte, habilitar recuerdos | N/A | `SPECIFIED` |
| `WF-012` | Solicitud de reseña | `operation.completed` + 24h | Enviar encuesta neutral (sin incentivos por reseña positiva) | Marketing | `SPECIFIED` |
| `WF-013` | Recomendación siguiente paso | `assessment.submitted` / `completed` | Sugerir siguiente nivel o experiencia acorde al progreso | Comercial | `SPECIFIED` |
| `WF-014` | Cross-selling Cero a Cien → Skyfly | `booking.completed` (moto) + 7d | Invitación Skyfly si existe consentimiento comercial | Marketing | `SPECIFIED` |
| `WF-015` | Cross-selling Skyfly → Cero a Cien | `booking.completed` (vuelo) + 7d | Invitación Experiencia Cero a Cien si hay consentimiento | Marketing | `SPECIFIED` |
| `WF-016` | Sesiones pendientes | `package.balance_reminder` | Recordar saldo de clases y fecha de vencimiento | Instructor | `SPECIFIED` |
| `WF-017` | Bono próximo a vencer | Cron 30d / 7d antes vencimiento | Recordar al titular link de redención | Soporte | `SPECIFIED` |
| `WF-018` | Entrega regalo programada | Cron en `scheduled_delivery_at` | Entregar bono digital al destinatario sin exponer PII del comprador | Soporte | `SPECIFIED` |
| `WF-019` | Renovación de membresía | `subscription.renewal_due` | Recordar o cobrar renovación autorizada | Finanzas | `SPECIFIED` |
| `WF-020` | Fallo de renovación | `subscription.payment_failed` | Notificar actualización de medio de pago y gracia | Soporte | `SPECIFIED` |
| `WF-021` | Lista de espera | `slot.capacity_freed` | Notificar inscritos según prioridad/hold temporal | Coordinador | `SPECIFIED` |
| `WF-022` | Cumpleaños | Cron diario (`profiles.birth_date`) | Mensaje personalizado solo con consentimiento vigente | Marketing | `SPECIFIED` |
| `WF-023` | Reactivación | Cron clientes inactivos > 90d | Propuesta personalizada con consentimiento | Marketing | `SPECIFIED` |
| `WF-024` | Referidos | `referral.converted` | Registrar atribución y acreditar beneficio autorizado | Marketing | `SPECIFIED` |
| `WF-025` | Documentación por vencer | Cron 30d / 15d / 3d antes | Avisar a piloto/instructor y admin | Coordinador | `SPECIFIED` |
| `WF-026` | Documento vencido | `document.expired` | Revocar elegibilidad operativa automáticamente y alertar | Admin | `SPECIFIED` |
| `WF-027` | Inventario bajo | `inventory.below_threshold` | Crear alerta para Gestor de Tienda | Tienda | `SPECIFIED` |
| `WF-028` | Pedido confirmado | `order.store.paid` | Confirmar descuento de stock y crear tarea de empaque | Tienda | `SPECIFIED` |
| `WF-029` | Pedido despachado | `shipment.dispatched` | Enviar número de guía y tracking al cliente | Soporte | `SPECIFIED` |
| `WF-030` | Liquidaciones | `settlement.period_closed` | Preparar borrador y conciliación (nunca transferir sin aprobación) | Finanzas | `BLOCKED` |
| `WF-031` | Reporte diario | Cron 8:00 p. m. COT | Resumen ejecutivo de ventas, reservas y alertas del día | Fundadora | `SPECIFIED` |
| `WF-032` | Reporte semanal | Cron lunes 7:00 a. m. COT | Ventas, ocupación por sede/voladero y oportunidades | Fundadora | `SPECIFIED` |
| `WF-033` | Alerta baja ocupación | Cron 72h antes con ocupación <30% | Proponer campaña o promoción segmentada | Comercial | `SPECIFIED` |
| `WF-034` | Nueva experiencia publicada | `experience.published` | Actualizar índice SEO/catálogo y preparar difusión autorizada | Contenido | `SPECIFIED` |
| `WF-035` | Nueva ciudad habilitada | `city.published` | Generar página de ciudad y habilitar segmentos locales | Fundadora | `SPECIFIED` |
| `WF-036` | Solicitud corporativa | `corporate.lead.submitted` | Crear oportunidad CRM y notificar responsable comercial | Comercial | `SPECIFIED` |
| `WF-037` | Fallo de integración | `integration.error` | Reintento con backoff exponencial y paso a `dead_letter_jobs` | DevOps | `SPECIFIED` |
| `WF-038` | Conciliación de pagos | Cron nocturno | Comparar ledger local vs webhooks/reportes del proveedor | Finanzas | `SPECIFIED` |
| `WF-039` | Abandono de registro | `onboarding.stalled` | Recordatorio único para completar perfil o documentación | Coordinador | `SPECIFIED` |
| `WF-040` | Entrega fotos y videos | `media.ready` | Generar enlaces privados y notificar al cliente en Passport | Soporte | `SPECIFIED` |
| `WF-041` | Incidente operativo | `incident.reported` | Crear registro confidencial restringido y escalar inmediato | Fundadora/Seguridad | `SPECIFIED` |
| `WF-042` | Mantenimiento de recursos | `maintenance.reported` / vencido | Bloquear moto/equipo afectado y alertar sede | Flota | `SPECIFIED` |
| `WF-043` | Promoción por vencer | Cron 48h antes de fin | Notificar cierre y actualizar reglas activas | Comercial | `SPECIFIED` |
| `WF-044` | Solicitud de cancelación | `cancellation.requested` | Evaluar ventana y política aplicable; preparar resolución | Soporte/Finanzas | `SPECIFIED` |
| `WF-045` | Error de notificación | `notification.delivery_failed` | Fallback de canal autorizado (WhatsApp ↔ Email) sin duplicar | DevOps | `SPECIFIED` |

---

## Extensión Adventure OS 2.0 (`WF-046` .. `WF-100`)

> Reconciliado con `WF-001`..`WF-045`: no duplica motores existentes (`WF-002` pago, `WF-008/009` clima, `WF-021` waitlist). Cada workflow incluye trigger, idempotency key, backoff, dead-letter queue y control administrativo.

| ID | Nombre | Trigger / Evento | Relación con Base 1.0 | Estado |
|---|---|---|---|---|
| `WF-046` | Adventure DNA completado | `adventure.dna.completed` | Alimenta Recommendation Engine | `SPECIFIED` |
| `WF-047` | Plan anual creado | `adventure.year.created` | Sin compras automáticas | `SPECIFIED` |
| `WF-048` | Experiencia de bucket list disponible | `slot.opened` + match | Respeta frecuencia y `consents` | `SPECIFIED` |
| `WF-049` | Cápsula del tiempo creada | `time_capsule.created` | Agenda evento de desbloqueo | `SPECIFIED` |
| `WF-050` | Cápsula desbloqueada | Cron / evento cumplido | Prepara animación privada | `SPECIFIED` |
| `WF-051` | Nuevo informe de progreso | `assessment.submitted` | Extiende `WF-013` | `SPECIFIED` |
| `WF-052` | Habilidad validada | `skill.approved` | Actualiza Passport y logros | `SPECIFIED` |
| `WF-053` | Recuerdo audiovisual disponible | `media.ready` | Extiende `WF-040` | `SPECIFIED` |
| `WF-054` | Renderizado audiovisual solicitado | `media.render.requested` | Cola asíncrona FFmpeg/Remotion | `SPECIFIED` |
| `WF-055` | Renderizado fallido | `media.render.failed` | Backoff y paso a DLQ | `SPECIFIED` |
| `WF-056` | Adventure Wrapped | Cron cierre anual | Solo datos reales + consentimiento | `SPECIFIED` |
| `WF-057` | Invitación grupal | `group.invite.created` | Enlace único sin exponer PII | `SPECIFIED` |
| `WF-058` | Participante grupal pagado | `group.participant.paid` | Actualiza progreso del grupo | `SPECIFIED` |
| `WF-059` | Grupo incompleto | Cron antes de deadline | Recordatorios con opt-out | `SPECIFIED` |
| `WF-060` | Grupo confirmado | `group.confirmed` | Coordina recursos en motor único | `SPECIFIED` |
| `WF-061` | Grupo expirado | `group.expired` | Libera capacidad y aplica política | `SPECIFIED` |
| `WF-062` | Interés en nueva experiencia | `demand.request.created` | Agrupa demanda por ciudad | `SPECIFIED` |
| `WF-063` | Demanda supera umbral | `demand.threshold.reached` | Crea oportunidad en Inbox admin | `SPECIFIED` |
| `WF-064` | Experiencia bajo demanda aprobada | `demand.approved` | Publica y notifica preinscritos | `SPECIFIED` |
| `WF-065` | Nuevo logro | `achievement.unlocked` | Actualiza Passport (sin riesgo) | `SPECIFIED` |
| `WF-066` | Misión completada | `mission.completed` | Acredita `wallet_entries` | `SPECIFIED` |
| `WF-067` | Beneficio próximo a vencer | Cron 7d antes | Extiende `WF-017` | `SPECIFIED` |
| `WF-068` | Nueva evaluación audiovisual | `replay.report.published` | Signed URL al alumno | `SPECIFIED` |
| `WF-069` | Adventure Live activado | 4h antes de `booking.start_at` | Cambia vista Passport a Live | `SPECIFIED` |
| `WF-070` | Check-in registrado | `checkin.verified` | Previene QR duplicado | `SPECIFIED` |
| `WF-071` | Suspensión operativa registrada | `operation.suspended` | Activa Smart Weather Rescue (`WF-009`) | `SPECIFIED` |
| `WF-072` | Alternativa seleccionada | `rescue.alternative.selected` | Reprograma en transacción única | `SPECIFIED` |
| `WF-073` | Capacidad infrautilizada | Cron 72h baja ocupación | Extiende `WF-033` | `SPECIFIED` |
| `WF-074` | Cupo liberado | `resource.released` | Activa Empty Seat Rescue (`WF-021`) | `SPECIFIED` |
| `WF-075` | Oferta de cupo expirada | `waitlist.offer.expired` | Escala al siguiente candidato | `SPECIFIED` |
| `WF-076` | Nuevo Adventure Drop | `drop.created` | Prepara acceso anticipado miembros | `SPECIFIED` |
| `WF-077` | Lanzamiento publicado | `drop.published` | Notifica inscritos elegibles | `SPECIFIED` |
| `WF-078` | Nuevo referido | `referral.created` | Extiende `WF-024` | `SPECIFIED` |
| `WF-079` | Referido convertido | `referral.converted` | Acredita recompensa verificada | `SPECIFIED` |
| `WF-080` | Aliado genera reserva | `partner.booking.paid` | Registra comisión provisional | `SPECIFIED` |
| `WF-081` | Comisión elegible | `settlement.partner.ready` | Conciliación manual/aprobada | `BLOCKED` |
| `WF-082` | Empresa solicita experiencia | `corporate.lead.submitted` | Extiende `WF-036` | `SPECIFIED` |
| `WF-083` | Propuesta corporativa aceptada | `corporate.proposal.accepted` | Bloquea recursos y carga lista | `SPECIFIED` |
| `WF-084` | Beneficios membresía sin usar | Cron mensual | Sugiere uso dentro de vigencia | `SPECIFIED` |
| `WF-085` | Demanda geográfica detectada | Cron análisis semanal | Actualiza Expansion Intelligence | `SPECIFIED` |
| `WF-086` | Nueva ciudad candidata | `expansion.candidate.flagged` | Genera informe en Command Center | `SPECIFIED` |
| `WF-087` | Ciudad aprobada | `city.approved` | Ejecuta One-Click City Launch | `SPECIFIED` |
| `WF-088` | Ciudad lista para revisión | `city.ready_for_review` | Checklist legal/operativo | `SPECIFIED` |
| `WF-089` | Nueva recomendación personalizada | `storefront.context.updated` | Actualiza storefront sin sesgo precio | `SPECIFIED` |
| `WF-090` | Campaña aprobada | `campaign.approved` | Ejecuta envío autorizado | `SPECIFIED` |
| `WF-091` | Campaña completada | `campaign.completed` | Genera métricas de atribución | `SPECIFIED` |
| `WF-092` | Historia publicada | `story.approved` | Vincula a experiencias relacionadas | `SPECIFIED` |
| `WF-093` | Solicitud de soporte | `support.case.created` | Clasifica y resuelve o escala | `SPECIFIED` |
| `WF-094` | Soporte resuelto | `support.case.resolved` | Cierre + encuesta neutral | `SPECIFIED` |
| `WF-095` | Incidencia sensible | `incident.high_severity` | Extiende `WF-041` | `SPECIFIED` |
| `WF-096` | Reporte ejecutivo diario | Cron diario | Extiende `WF-031` con IA CEO | `SPECIFIED` |
| `WF-097` | Reporte ejecutivo semanal | Cron semanal | Extiende `WF-032` | `SPECIFIED` |
| `WF-098` | Datos financieros inconsistentes | `reconciliation.mismatch` | Alerta inmediata a finanzas | `SPECIFIED` |
| `WF-099` | Consentimiento retirado | `consent.withdrawn` | Detiene toda cola comercial | `SPECIFIED` |
| `WF-100` | Healthcheck del ecosistema | Cron cada 15 min | Detecta colas bloqueadas y DLQ | `SPECIFIED` |


---

## 3. Workflows n8n Multi-Vendor & Global Integration (`N8N-296` .. `N8N-375`)

| Rango ID | Nombre del Módulo | Evento Trigger | Payload & Acciones n8n | Reglas de Aislamiento |
|---|---|---|---|---|
| `N8N-296`..`305` | Onboarding Multi-Proveedor | `provider.registered` | Validación de documentos, verificación de SOAT/licencias, creación de tenant. | Aislamiento estricto por `organization_id`. |
| `N8N-306`..`315` | Tour Publishing Engine | `tour.published` | Generación de landing page, cálculo de distancias por etapas, sincronización con mapa. | Validación de cupos y seguro de rescate. |
| `N8N-316`..`325` | Smart Upsells & Add-ons | `booking.addon_added` | Desglose de comisiones para paquete audiovisual, transporte VIP y equipo. | Registro independiente en libro contable. |
| `N8N-326`..`335` | Health Pass Protection | `health.record_submitted` | Verificación de aptitud física sin emitir datos médicos a plataformas de marketing. | **Ley 1581 Colombia:** Supresión de PII médica en CRM/GHL. |
| `N8N-336`..`345` | Brand OS & Test Rides | `test_ride.requested` | Enrutamiento de lead a concesionario oficial y activación de póliza demo. | Aislamiento por marca fabricante y concesionario. |
| `N8N-346`..`355` | Sponsorship Deal Room | `sponsorship.deal_proposed` | Generación de borrador de patrocinio y notificación a marca y postulante. | Deal confidencial entre marca y postulante. |
| `N8N-356`..`365` | WhatsApp Meta Cloud API | `whatsapp.message.received` | Handshake oficial, clasificación de intenciones conversacionales (RIDE vs FLY). | Enrutamiento seguro a bot de asistencia. |
| `N8N-366`..`375` | Auditoría de Integridad | `system.audit_triggered` | Verificación de 32 puntos de lanzamiento, balance de ledger y dead-letter queue. | Monitoreo global exclusivo de Super Admin. |
