# REVENUE OS & SUPER ADMIN 4.0 — MASTER ARCHITECTURE PLAN

> **Proyecto:** Ride or Fly — Adventure OS 2027  
> **Arquitectura:** Revenue OS, Super Admin 4.0, Dual-Rate Commissions & Multi-Processor Settlements  
> **Desarrollado por:** Alpha Vision Method  
> **Gobernanza:** Master Prompt 08, Blueprints Visuales Oficiales y `AGENTS.md`.

---

## 1. Misión Ejecutiva

Transformar la administración de Ride or Fly en un **Sistema Operativo Comercial Configurable (Revenue OS)** sin dependencias de código para cambios rutinarios de precios, comisiones, acuerdos o promociones.

La fundadora cuenta con una interfaz ejecutiva limpia, precisa y potente (**Super Admin 4.0**) que unifica las operaciones de Shopify, Stripe, un marketplace multiproveedor y un asistente administrativo inteligente, garantizando:
- **Cero comisiones hardcodeadas:** Todo es configurable por organización, categoría, origen de cliente y canal.
- **Inmutabilidad financiera:** Cambiar un plan o comisión hoy nunca reescribe el pasado.
- **Transparencia en Provider OS:** El prestador ve exactamente cuándo le conviene subir de nivel mediante una calculadora de ahorro guiada por datos.
- **Multi-Procesador Reemplazable:** Integración de Whop (suscripciones globales y digital checkout) y Wompi (rieles locales colombianos en COP y PSE).

---

## 2. Mapa de los 8 Blueprints de Revenue OS

| Blueprint | Módulo | Descripción / Comportamiento | Implementación en Código |
|---|---|---|---|
| **Image 1** | **Provider Plans & Setup Fees** | Partner ($0, 18%/8%), Pro ($79.900, 10%/4%), Business ($249.900, 6%/2%) + Catálogo de Setup Fees ($149k-$690k). | [`src/lib/domain/revenue-os.ts`](file:///c:/Users/alpha/Anitaxfly/src/lib/domain/revenue-os.ts) |
| **Image 2** | **Dual Rates & Provider Economics** | Venta Marketplace (10%) vs Venta Directa (4%). Calculadora en Provider OS: $4M volumen @ 50% directo = Pro ahorra **+$160.100 COP/mes**. | [`src/app/provider/dashboard/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/provider/dashboard/page.tsx) |
| **Image 3** | **Brand Plans & Rate Card** | Marketplace ($0), Growth ($199.900), Premium ($599.900), Enterprise ($1.990.000). Modelo automotriz: leads $15k-$50k, test rides $30k-$100k. | [`src/app/admin/revenue/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/admin/revenue/page.tsx) |
| **Image 4** | **Whop Architecture & Replaceable Adapter** | Flujo de checkout: Pricing Engine -> Whop / Wompi -> Provider / Platform / Affiliate -> Ledger & Reconciliation. | [`src/lib/payments/payment-adapter.ts`](file:///c:/Users/alpha/Anitaxfly/src/lib/payments/payment-adapter.ts) |
| **Image 5** | **Live Commission Simulator** | Reserva multicomponente: Vuelo ($250k @ 10%), Foto ($60k @ 20%), Transporte ($50k @ 10%), Pasarela (3.5% = $12.6k) -> Contribución neta: **$29.400 COP**. | [`src/app/admin/revenue/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/admin/revenue/page.tsx) |
| **Image 6** | **Super Admin 4.0 Dashboard** | Revenue este mes: **$38.420.000 COP** (Recurrente $14.8M, Comisiones $18.2M, 186 partners, 420 club members) + Gráfico de barras + Needs attention. | [`src/app/admin/super/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/admin/super/page.tsx) |
| **Image 7** | **Revenue Studio & Provider Editor** | Tabla de 12 módulos de control + Editor de Andes Flight con selector de plan, toggle de comisión negociada (10%/4%) y vista previa en vivo. | [`src/app/admin/revenue/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/admin/revenue/page.tsx) |
| **Image 8** | **Monthly Revenue Model Forecast** | 100 Pro, 25 Biz, 30 Brand, 1000 Club, $200M booking @ 9%, $100M product @ 8%, $10M ads -> **$50.134.500 MRR**, **$86.134.500 mes**, **$1.033.614.000 año**. | [`src/app/admin/revenue/page.tsx`](file:///c:/Users/alpha/Anitaxfly/src/app/admin/revenue/page.tsx) |

---

## 3. Innovación Central: Comisiones Duales (Image 2)

```
Venta Marketplace (10% en Pro):
Cliente descubre al piloto navegando en Ride or Fly. La plataforma asume el costo de adquisición de cliente (CAC).

Venta Directa de Prestador (4% en Pro):
El piloto comparte su enlace oficial (rideorfly.co/providers/slug) o su código QR en pista.
El prestador disfruta de la infraestructura tecnológica, pagos seguros y pólizas a una tasa preferencial (hasta 60% de ahorro en comisión).
```

---

## 4. Orquestación y Automatizaciones n8n y GHL

### Extensiones de n8n (`N8N-426` a `N8N-475`)
- **N8N-426..432:** Planes comerciales, validación y publicación de versiones de precios.
- **N8N-433..438:** Acuerdos comerciales personalizados y contratos con firma digital.
- **N8N-439..443:** Onboarding financiero y verificación de cuentas de cobro de vendedores.
- **N8N-444..456:** Verificación de webhooks de pago, división de asignaciones y conciliación en Ledger.
- **N8N-457..465:** Gestión de ciclo de vida de suscripciones y cobro de tarifas de setup.
- **N8N-466..475:** Detección automática de oportunidades de upgrade para prestadores y auditoría de integridad financiera.

### Extensiones de GoHighLevel (`GHL-286` a `GHL-315`)
- **GHL-286..293:** Nurturing comercial para prestadores (Piloto, Instructor, Academia, Operador).
- **GHL-294..303:** Acompañamiento en onboarding y celebración de primera reserva / venta.
- **GHL-304..312:** Notificaciones de renovación y recomendaciones de upgrade basadas en datos reales de ahorro.
- **GHL-313..315:** Oportunidades de campañas de marcas y auditoría de CRM comercial.

---

## 5. Salvaguardas de Seguridad y Privacidad

1. **Ley 1581 de 2012:** Las fichas médicas y de salud permanecen aisladas en tablas con RLS estricto (`restricted_health_records`) y **nunca** se envían a Whop, pasarelas de pago ni CRM de marketing.
2. **Autorización Humana de Despegues:** La plataforma jamás autoriza vuelos de forma automática por clima o algoritmos de IA. La decisión recae exclusivamente en el piloto en comando y el director de voladero.
3. **Protección Multi-Tenant:** Ninguna organización ni marca aliada puede acceder a datos financieros privados, comisiones negociadas ni ventas de competidores.
