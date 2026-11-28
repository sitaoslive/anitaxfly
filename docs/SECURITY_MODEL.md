# SECURITY MODEL — ADVENTURE OS 2027

## 1. Matriz RBAC (13 Roles + Mínimo Privilegio)

| Rol | Alcance de Acceso | Restricciones Críticas |
|---|---|---|
| `super_admin` | Configuración técnica, auditoría, feature flags, backups | MFA obligatorio; acciones registradas en `audit_logs` |
| `founder` | Acceso ejecutivo global de ambas marcas, precios, ciudades, voladeros, reportes | MFA obligatorio; confirmación explícita para suspensiones masivas o cambios críticos |
| `brand_admin` | Catálogo, precios y contenido de su marca asignada | Aislado por `brand_id` |
| `finance_admin` | Órdenes, pagos, reembolsos, conciliación, liquidaciones | Sin edición de reglas de seguridad aérea |
| `ops_coordinator` | Calendario, asignaciones, reprogramaciones, listas de espera, incidentes | Sin modificación de liquidaciones aprobadas |
| `site_operator` | Voladeros, pilotos y horarios de su operador | Aislado por `operator_id` |
| `instructor` | Sus clases, alumnos asignados, asistencia, evaluaciones, reporte de motos | Solo alumnos inscritos en sus sesiones |
| `pilot` | Sus solicitudes, vuelos asignados, checklist, subida de media, sus liquidaciones | Sin acceso a datos de otros pilotos ni PII innecesaria del pasajero |
| `community_manager` | Eventos, publicaciones, moderación de comunidad | Sin acceso financiero ni documental |
| `store_manager` | Productos, variantes, inventario, despachos | Sin acceso a expedientes de pilotos |
| `content_manager` | CMS visual, FAQs, testimonios con consentimiento, SEO | No altera tarifas ni reglas operativas |
| `support` | Consulta de reservas, ayuda al cliente, reprogramación dentro de política | Sin borrado ni ajustes financieros directos |
| `customer` | Sus compras, reservas, Adventure Passport, recuerdos, bonos, perfil | Aislado por `auth.uid()`; QR con token opaco (cero PII en texto plano) |

## 2. Controles Técnicos Obligatorios
- **Row Level Security (RLS):** Activo en el 100% de tablas en PostgreSQL; el cliente web nunca usa `service_role` key.
- **Archivos Privados:** Documentos de identidad, licencias, seguros y fotos privadas almacenados en buckets privados de Supabase Storage con acceso vía Signed URLs de corta duración (60–300s).
- **Integridad de Webhooks y Pagos:** Validación criptográfica de firma del proveedor, tabla de idempotencia y prohibición de confirmar compras solo por query params de retorno del navegador.
- **Protección de Datos (Colombia — Ley 1581 de 2012):** Minimización de datos de salud/peso; consentimientos versionados para comunicaciones comerciales, uso de imagen/testimonios y analítica; derecho de revocación y supresión.
- **Seguridad Operacional e IA:** La IA (Adventure Concierge) nunca ejecuta cambios destructivos, reembolsos, cambios de precios ni autorizaciones de vuelo sin confirmación humana explícita y validación RBAC en backend.
