# INNOVATION TEST MATRIX — LAS 70 PRUEBAS ADICIONALES (ADVENTURE OS 2.0)

Complementa `docs/TEST_REGISTRY.md` (pruebas 01–55). Ninguna prueba se marca `PASSED` sin ejecución real verificada.

| Rango | Módulo | Escenarios Cubiertos (IDs `2.0-01` .. `2.0-70`) | Estado Actual |
|---|---|---|---|
| `2.0-01`..`05` | Adventure DNA | Completado, perfil coherente, recomendación compatible, edición de perfil, eliminación de preferencias | `IMPLEMENTED` (Motor testeado en Vitest; UI verificable) |
| `2.0-06`..`07` | My Adventure Year | Plan anual editable, actualización dinámica de presupuesto sin compras automáticas | `SPECIFIED` |
| `2.0-08`..`10` | Bucket List & Consent | Guardado de lista, aviso autorizado al abrir cupo, corte inmediato al retirar consentimiento | `SPECIFIED` |
| `2.0-11`..`13` | Time Capsule | Privacidad estricta, desbloqueo por evento/fecha, rechazo de acceso indebido | `SPECIFIED` |
| `2.0-14`..`15` | Confidence Journey | Evaluación técnica de instructor, separación estricta frente a autoevaluación | `SPECIFIED` |
| `2.0-16`..`21` | Media, Replay & Wrapped | Video privado, anotación audiovisual, render exitoso, fallo y recuperación, Wrapped con datos reales | `SPECIFIED` |
| `2.0-22`..`24` | Quests & Wallet | Logro duplicado bloqueado, recompensa duplicada bloqueada, ledger sin saldo negativo | `SPECIFIED` |
| `2.0-25`..`31` | Adventure Together | Invitación grupal, pago individual, grupo parcial, expiración y liberación, confirmación, cupo insuficiente, reprogramación | `IMPLEMENTED` (Motor testeado en Vitest) |
| `2.0-32`..`33` | Adventure Live | Prevención QR duplicado, activación día de experiencia con actualización offline marcada | `SPECIFIED` |
| `2.0-34`..`37` | Smart Weather Rescue | Suspensión operativa, ranking de alternativas disponibles, alternativas agotadas, derecho a devolución preservado | `IMPLEMENTED` (Motor testeado en Vitest) |
| `2.0-38`..`39` | Adventure On Demand | Agrupación de demanda, publicación solo bajo aprobación administrativa | `SPECIFIED` |
| `2.0-40`..`43` | Simulator & City Launch | Simulación sin tocar producción, conversión a borrador autorizada, ciudad borrador, publicación validada | `IMPLEMENTED` (Motor testeado en Vitest) |
| `2.0-44`..`48` | Partners & Corporate | Referido aliado, comisión provisional, reversión por reembolso, solicitud y propuesta corporativa | `SPECIFIED` |
| `2.0-49`..`51` | Campaign Studio | Segmentación autorizada, campaña aprobada, bloqueo de duplicación | `SPECIFIED` |
| `2.0-52`..`54` | Empty Seat Rescue | Liberación de cupo, oferta a lista de espera, carrera de 2 clientes por último cupo | `SPECIFIED` |
| `2.0-55`..`58` | AI Guardrails | Rechazo de acción sin permiso, aislamiento entre usuarios, bloqueo de cambio de precio, bloqueo de autorización de vuelo | `SPECIFIED` |
| `2.0-59`..`61` | Resiliencia & i18n | Falla de datos externos, falta de historial, bloqueo de traducción crítica sin revisión | `SPECIFIED` |
| `2.0-62`..`70` | Cross-cutting | Restauración, WCAG 2.2 AA, móvil, RBAC multi-rol, integridad 1.0, regresión, privacidad, moderación y tope de costos IA | `SPECIFIED` |
