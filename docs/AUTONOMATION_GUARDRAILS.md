# AUTOMATION GUARDRAILS — LÍMITES Y SEGURIDAD OPERATIVA

1. **Separación de Verdad:** Las transacciones de cupos, bloqueos temporales (`booking_holds`), redención de bonos, descuentos de stock y saldos de `wallet_entries` viven exclusivamente en PostgreSQL/Backend. n8n orquesta notificaciones y seguimiento asíncrono.
2. **Idempotencia Estricta:** Todo webhook y workflow exige `idempotency_key` único por evento + entidad; reintentos con backoff exponencial pasan a `dead_letter_jobs` tras N fallos.
3. **Respeto de Consentimiento (`WF-099`):** Antes de enviar mensajes promocionales (Adventure DNA, Bucket List, Cross-selling, Cumpleaños, Wrapped), verificar `consents.marketing_opt_in = true`. Si el usuario retira consentimiento, cancelar envíos en curso inmediatamente.
4. **Anti-Spam y Frecuencia:** Máximo configurable de mensajes comerciales por cliente por semana; los recordatorios operativos críticos (suspensión por clima, cambio de punto de encuentro) tienen prioridad de servicio.
5. **Prohibiciones de Seguridad:**
   - Ningún workflow ni agente de IA puede autorizar despegues, validar aptitud médica ni ocultar suspensiones climáticas.
   - Ninguna automatización puede crear escasez falsa o cuentas regresivas ficticias.
   - Ningún pago de comisión a aliados o liquidación a pilotos se ejecuta automáticamente sin validación contractual y pago conciliado.
6. **Observabilidad:** Cada workflow cuenta con interruptor ON/OFF, **Modo Prueba** en Command Center y alertas automáticas ante colas bloqueadas (`WF-100`).
