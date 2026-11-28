# DEPLOYMENT CHECKLIST — ADVENTURE OS 2027

- [ ] **Decisiones abiertas resueltas (`docs/OPEN_QUESTIONS.md`)** y precios 2027 aprobados por escrito.
- [ ] **Variables de entorno y secretos** separados entre `development`, `staging` y `production` (cero `service_role` en cliente).
- [ ] **Dominios y DNS** verificados (SSL, SPF, DKIM, DMARC).
- [ ] **Base de datos** con migraciones versionadas, RLS verificado en todas las tablas y PITR/backups probados con restauración en staging.
- [ ] **MFA** habilitado para cuentas `founder`, `super_admin` y `finance_admin`.
- [ ] **Pasarela Wompi** verificada en sandbox y pruebas controladas en producción (webhook firmado + conciliación).
- [ ] **Políticas legales** publicadas (Tratamiento de Datos Ley 1581, Términos y Condiciones, Consentimiento informado por voladero/moto).
- [ ] **Las 55 pruebas obligatorias (`docs/TEST_REGISTRY.md`)** ejecutadas con evidencia sin fallos críticos.
- [ ] **Monitoreo activo** en Sentry, alertas de fallos de webhooks y dead-letter queue de n8n.
- [ ] **Capacitación de la fundadora** completada usando `docs/ADMIN_USER_GUIDE.md`.
