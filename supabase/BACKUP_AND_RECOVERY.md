# BACKUP & RESTORATION RUNBOOK — ADVENTURE OS 2027

## 1. Estrategia de Backups
- **PostgreSQL (Supabase Pro):** Point-in-Time Recovery (PITR) diario + snapshots automáticos retenidos por 30 días.
- **Storage Privado (Documentos y Media):** Versionado de buckets y replicación en región secundaria antes del lanzamiento comercial.

## 2. Prueba Obligatoria de Restauración (`Test #52`)
Antes de habilitar ventas reales en producción:
1. Restaurar snapshot hacia un proyecto aislado `staging-restore-check`.
2. Verificar integridad referencial de `bookings`, `orders`, `payments`, `payment_events` y `wallet_entries`.
3. Confirmar que las políticas RLS siguen activas en el 100% de las tablas tras la restauración.
4. Documentar fecha, tiempo de recuperación (RTO/RPO) y responsable en `docs/IMPLEMENTATION_LEDGER.md`.
