# WHOP PAYMENT INTEGRATION & FEASIBILITY AUDIT

> **Proyecto:** Ride or Fly — Revenue OS 2027  
> **Módulo:** Payment Infrastructure & Multi-Tenant Payouts  
> **Desarrollado por:** Alpha Vision Method  
> **Memoria Operativa:** Basado en Master Prompt 08 y evaluación técnica de APIs oficiales (docs.whop.com).

---

## 1. Resumen Ejecutivo de la Evaluación

Whop es una plataforma moderna de infraestructura de pagos, comercio digital y suscripciones diseñada para creadores, marketplaces y plataformas de software. Su arquitectura incluye soporte para cuentas conectadas de vendedores, transferencias internas entre ledgers (`/api-reference/transfers/create-transfer`), checkouts embebidos y gestión de suscripciones recurrentes.

Sin embargo, para las características específicas de **Ride or Fly** en Colombia, la auditoría técnica determina que **no se debe depender exclusivamente de Whop**, sino implementar una **Arquitectura de Adaptador Reemplazable (`PaymentAdapter`)** que combine:
1. **Whop:** Para suscripciones recurrentes de membresía (Club $29.900/mes o $249.000/año, Brand Growth, Provider Pro), ventas de indumentaria y clientes internacionales.
2. **Wompi / Redes Locales:** Para experiencias de aventura en Colombia (vuelos tándem, travesías, cursos de moto) que requieren liquidación directa en pesos colombianos (COP), pagos vía PSE, Nequi, Bancolombia y dispersión a pilotos locales.

---

## 2. Matriz de Capacidades de Whop para Ride or Fly

| Requerimiento de Negocio | Soporte Whop | Evaluación Técnica & Salvaguarda |
|---|---|---|
| **Membresías Mensuales y Anuales** | ✅ Nativo | Soporte completo para planes recurrentes con portal de autoservicio de clientes. |
| **Tarifas de Activación (One-time Setup Fees)** | ✅ Nativo | Cobros únicos configurables para onboarding asistido y migración de catálogo. |
| **Venta de Indumentaria Física (E-commerce)** | ✅ Soportado | Soporte para productos físicos y gestión de envíos. |
| **División de Ingresos (Split Payments en Vuelos)** | ⚠️ Condicional | **Crucial:** No confundir el "split-pay" de cuotas a plazos de Whop con la división de ingresos entre prestador, plataforma y afiliados. Se debe usar la API de *Transfers* o cobro de tarifa de aplicación (*Application Fee*). |
| **Liquidación y Payouts a Pilotos en Colombia** | ⚠️ Requiere Aprobación | Requiere validación de cuentas bancarias colombianas en COP y KYC local para personas naturales. |
| **Métodos de Pago Locales (PSE, Nequi)** | ❌ No nativo directo | Whop opera primordialmente con tarjetas internacionales y billeteras globales. Para PSE en Colombia se canaliza vía Wompi. |
| **Elegibilidad de Categorías de Aventura** | ⚠️ Aprobación de Categoría | Las actividades de alto riesgo (parapente y tours en moto) requieren aprobación contractual expresa de los adquirentes bancarios. |
| **Webhooks e Idempotencia** | ✅ Nativo | Firmas criptográficas verificables, eventos de cobro exitoso, fallido y renovación. |

---

## 3. Arquitectura del Adaptador Reemplazable

```mermaid
flowchart TD
    CHECKOUT["Customer Checkout\n(Flight · Course · Tour · Equipment · Membership)"]
    ENGINE["Pricing & Commission Engine\n(Calcula comisiones duales antes del cobro)"]
    ROUTER["Payment Gateway Router\n(Determina pasarela según categoría y moneda)"]
    
    WHOP["Whop Payments\n(Suscripciones, Clientes Internacionales, Ropa)"]
    WOMPI["Wompi Colombia\n(PSE, Tarjetas COP, Vuelos Tándem, Cursos de Pista)"]
    
    LEDGER["Financial Ledger & Reconciliation\n(Registro inmutable de asignaciones y transferencias)"]
    
    subgraph Beneficiarios["Beneficiarios Conciliados"]
        PROV["Prestador / Piloto / Instructor"]
        PLAT["Plataforma Ride or Fly"]
        AFF["Afiliado / Sponsor"]
    end

    CHECKOUT --> ENGINE
    ENGINE --> ROUTER
    ROUTER -->|Membresías / Global| WHOP
    ROUTER -->|Vuelos COP / PSE| WOMPI
    WHOP --> LEDGER
    WOMPI --> LEDGER
    LEDGER --> Beneficiarios
```

---

## 4. Reglas de Enrutamiento Determinístico de Pagos

1. **Suscripciones de Membresía (Club, Provider Pro, Brand Growth):**
   - Se enrutan a **Whop** para aprovechar la facturación recurrente internacional y el portal de cliente.
2. **Experiencias Operativas en Colombia (Parapente San Félix, Cursos Cero a Cien, Tours):**
   - Se enrutan a **Wompi** para habilitar pago inmediato con PSE, tarjetas de débito/crédito colombianas y dispersión segura mediante Wompi Payouts semanal a los pilotos.
3. **Inmutabilidad de Transacciones:**
   - La modificación futura de una tasa de comisión o plan de un proveedor nunca modifica transacciones pasadas ya registradas en el Ledger.
