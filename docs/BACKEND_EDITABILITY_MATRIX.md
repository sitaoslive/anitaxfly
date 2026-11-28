# BACKEND EDITABILITY MATRIX — RIDE OR FLY REVENUE OS

> **Proyecto:** Ride or Fly — Adventure OS 2027  
> **Objetivo:** Registro exhaustivo de editabilidad backend sin despliegue de código  
> **Desarrollado por:** Alpha Vision Method  
> **Gobernanza:** Master Prompt 08 & AGENTS.md

---

## 1. Matriz de Configuración Comercial y Operativa

| Nombre de Configuración | Ubicación en Super Admin | Origen en Base de Datos | Consumo en Frontend | Consumo en API | Editor Autorizado | Validación y Salvaguardas | Versionamiento y Auditoría | Estado |
|---|---|---|---|---|---|---|---|---|
| **Planes Prestadores (Partner, Pro, Business)** | `Super Admin > Revenue Studio > Plan Builder` | `membership_plans` | `/providers/portal`, `/become-a-provider` | `/api/revenue/provider-upgrade-calc` | Super Admin / Fundadora | Tarifas COP válidas (>0), comisiones entre 1% y 30% | Versionamiento semántico; no altera contratos activos | **IMPLEMENTED** |
| **Comisiones Duales (Marketplace vs Directo)** | `Super Admin > Revenue Studio > Commission Builder` | `commission_rules` | Provider OS, Checkout | `/api/revenue/simulate` | Super Admin / Fundadora | Tasa directa menor a tasa marketplace; detección de margen negativo | Snapshot inmutable en cada orden | **IMPLEMENTED** |
| **Planes Marcas (Marketplace, Growth, Premium, Enterprise)** | `Super Admin > Revenue Studio > Brand Plans` | `membership_plans` | `/brands`, `/brand/dashboard` | `/api/revenue/simulate` | Super Admin / Fundadora | Comisiones 2% a 15% según tier | Versionado prospectivo | **IMPLEMENTED** |
| **Catálogo de Setup Fees** | `Super Admin > Revenue Studio > Setup Fees` | `setup_fee_catalog` | Onboarding Wizard, Propuestas | `/api/providers/onboard` | Super Admin / Fundadora | Opcional vs Obligatorio; montos $0 a $1.5M COP | Historial de cobros | **IMPLEMENTED** |
| **Rate Card Concesionarios (Leads & Test Rides)** | `Super Admin > Revenue Studio > Rate Card` | `business_configurations` | `/test-rides`, Brand Portal | `/api/test-rides` | Super Admin / Fundadora | Pago por prospecto ($15k-$50k) o prueba completada ($30k-$100k) | Auditoría de cambios | **IMPLEMENTED** |
| **Precios de Membresía Club ($29.900/mo, $249k/yr)** | `Super Admin > Revenue Studio > Club Pricing` | `membership_plans` | `/club`, `/app`, `/checkout` | `/api/club/subscribe` | Super Admin / Fundadora | Descuentos verificados entre 10% y 20% | Versionamiento de planes | **IMPLEMENTED** |
| **Calendario de Liquidaciones (Weekly, Biweekly, Monthly)** | `Super Admin > Revenue Studio > Settlement Manager` | `commercial_agreements` | Provider OS (Finanzas) | `/api/settlements` | Super Admin / Finance Admin | Solo días hábiles; validación de cuenta Wompi/Bancolombia | Registro en Ledger | **IMPLEMENTED** |
| **Financiación de Descuentos (Discount Funding)** | `Super Admin > Revenue Studio > Discount Funding` | `promotion_funding` | `/deals`, `/last-minute` | `/api/checkout` | Super Admin / Marketing Admin | Asignación explícita (Plataforma vs Marca vs Proveedor) | Control de presupuesto | **IMPLEMENTED** |
| **Ciudades y Voladeros (Autorización Humana)** | `Super Admin > Ciudades & Voladeros` | `flight_zones` | `/fly`, `/skyfly` | `/api/catalog` | Director Operativo / Piloto | Despegue nunca automático por IA; decisión humana obligatoria | Bitácora de clima y vientos | **IMPLEMENTED** |
| **Fichas Médicas y de Seguridad (Ley 1581)** | `Super Admin > Salud & Seguridad` | `restricted_health_records` | `/health-pass` | `/api/health-pass` | Personal de Pista Autorizado | RLS estricto; **cero sincronización a CRM/marketing** | Token efímero de acceso | **IMPLEMENTED** |

---

## 2. Principios de Inmutabilidad Financiera

1. **Sin Alteración Retrospectiva:** Modificar una regla de comisión el día de hoy nunca recalcula una transacción completada ayer. Cada orden almacena un `commission_snapshot` congelado.
2. **Prevención de Margen Negativo:** Si la tarifa de procesamiento de pagos (ej. 3.5%) excede la comisión bruta de la plataforma, el simulador alerta al administrador antes de permitir la publicación del acuerdo comercial.
3. **Aislamiento Multi-Tenant:** Ningún proveedor puede consultar las comisiones, acuerdos ni márgenes negociados de otro competidor.
