# CUSTOMER JOURNEYS — ADVENTURE OS 2027

Resumen operativo de las **13 jornadas obligatorias (A–M)** con pantallas, estados, validaciones, permisos, automatizaciones y recuperación.

| Jornada | Actor | Flujo Principal | Estados & Validaciones Clave | Automatizaciones |
|---|---|---|---|---|
| **A** | Persona sin experiencia en moto | Home → Adventure Finder → Experiencia Cero a Cien → Fecha → Checkout → PWA Passport → Asistencia → Evaluación → Siguiente paso | Sin login previo para explorar; valida moto academia disponible y consentimientos | `WF-001`, `WF-002`, `WF-004`, `WF-011`, `WF-013` |
| **B** | Alumno programa individual | Compra Programa → Saldo sesiones en Passport → Agenda clase 1 → Recordatorio → Instructor marca asistencia → Descuenta saldo → Agenda siguientes | Bloqueo por vencimiento o saldo 0; ajuste administrativo auditable | `WF-002`, `WF-004`, `WF-016` |
| **C** | Pasajero Skyfly | Busca voladero → Fecha/hora → Extra foto/video → Requisitos (peso/edad/salud) → Paga → Autoasignación piloto → Estado operativo → Vuelo → Recuerdos | No confirmar sin webhook verificado; clima nunca auto-autoriza vuelo | `WF-002`, `WF-006`, `WF-011`, `WF-040` |
| **D** | Grupo Skyfly | Selecciona voladero + N pasajeros → Verifica N pilotos + N equipos simultáneos → Paga → Asignación coordinada | Prohibidas confirmaciones parciales engañosas; sugiere otro horario si falta 1 piloto | `WF-006`, `WF-007` |
| **E** | Vuelo afectado por clima/operación | Responsable suspende voladero/franja → Sistema lista reservas → Notifica cliente → Cliente elige reprogramar o reembolso según política | Bloquea nuevas ventas; registra causa y responsable en auditoría | `WF-008`, `WF-009`, `WF-010`, `WF-044` |
| **F** | Piloto nuevo | Invitación segura → Onboarding y carga documentos privados → Admin revisa/aprueba → Vincula voladero → Publica agenda → Recibe solicitudes | Documentos vencidos o no aprobados bloquean elegibilidad automáticamente | `WF-025`, `WF-026`, `WF-006` |
| **G** | Administradora crea voladero | Launch a New City / Nuevo Voladero → Precios, horarios, operador, pilotos → Validaciones seguridad → Preview → Publicar | Cambios de precio respetan histórico; audit_log obligatorio | `WF-034`, `WF-035` |
| **H** | Comprador de regalo | Gift an Adventure → Elige experiencia/valor, diseño, mensaje, fecha envío → Paga → Bono con código único → Destinatario redime con fecha | Evitar exponer PII del comprador; prevenir doble redención en DB | `WF-017`, `WF-018` |
| **I** | Miembro del club | Suscripción Club Motoaventurer@s → Descuento automático en Antioquia A–Z → Completa ruta → Sello en pasaporte → Gestión renovación | Aplica beneficio solo con suscripción `active` | `WF-019`, `WF-020`, `WF-011` |
| **J** | Compra de mercancía | Tienda → Talla/color → Carrito → Envío/recogida → Pago → Descuento atómico de stock → Despacho y tracking | Lock de última unidad en checkout; restaura stock si cancela | `WF-027`, `WF-028`, `WF-029` |
| **K** | Instructor | Configura disponibilidad → Recibe clase → Ve nivel alumno → Marca asistencia/ausencia → Evalúa habilidades → Recomienda próxima sesión | Logros internos no se presentan como licencias oficiales | `WF-004`, `WF-013`, `WF-042` |
| **L** | Empresa (Corporativo) | Formulario corporativo → Oportunidad CRM → Propuesta → Aceptación → Bloqueo grupal de recursos → Pago y participantes | Aprobación manual de propuesta antes de bloquear flota | `WF-036` |
| **M** | Fundadora cambia precios | Experience Builder / Precios → Modifica tarifa → Simulador de impacto y conflictos → Define vigencia → Confirma → Auditoría | Cero impacto retroactivo en órdenes previas | Audit log + historial |
