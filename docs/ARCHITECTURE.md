# ARCHITECTURE — ADVENTURE OS 2027

## 1. Visión Arquitectónica Unificada

Adventure OS opera como un **monorepo / aplicación modular Next.js App Router** respaldada por un único núcleo de datos en **PostgreSQL (Supabase)**, un motor transaccional compartido y una capa de automatización orientada a eventos (`outbox_events` → **n8n**).

```mermaid
flowchart TB
    subgraph Clients["Interfaces Públicas y Apps PWA"]
        PUB["Web Comercial (Home, Cero a Cien, Skyfly, Tienda, Bonos)"]
        PASS["Adventure Passport (Cliente PWA)"]
        PILOT["Skyfly Pilot OS (PWA)"]
        INST["Instructor OS (Portal)"]
        ADMIN["Adventure Command Center (Admin)"]
    end

    subgraph Core["Backend Compartido (Next.js Route Handlers / Server Actions)"]
        AUTH["Auth + RBAC + Consentimientos"]
        BKG["Motor de Reservas Atómico"]
        PRC["Motor de Precios Dinámicos"]
        ELG["Motor de Elegibilidad y Asignación"]
        CMS["CMS Bloques + Feature Flags"]
        PAY["Payment Abstraction (Wompi / Sandbox)"]
        AI["Adventure Concierge (Tool-grounded)"]
    end

    subgraph Data["Única Fuente de Verdad (Supabase PostgreSQL + Storage)"]
        DB[("PostgreSQL + RLS + Locks")]
        ST[("Storage Privado / Firmado")]
        OUT[("Outbox Events + Audit Logs")]
    end

    subgraph Async["Autonomous Business Engine"]
        N8N["n8n Workflows WF-001..045"]
        MSG["WhatsApp Cloud + Email + Push"]
        EXT["Clima / Mapas / Alegra / GHL"]
    end

    Clients --> Core
    Core --> Data
    OUT --> N8N
    N8N --> MSG
    N8N --> EXT
```

## 2. Principios Técnicos Fundamentales
1. **Single Source of Truth:** Disponibilidad, tarifas vigentes, reglas de cancelación y permisos residen únicamente en el backend.
2. **Feature Flags por Marca, Ciudad y Módulo:** Permite lanzar Fase 1 MVP (Cero a Cien + San Félix + Tienda básica + Bonos) con módulos Fase 2 preparados e interruptores seguros (`flag_pilot_auto_dispatch`, `flag_community_feed`, `flag_ride_and_fly_bundles`, `flag_ai_concierge`, `flag_auto_settlements`).
3. **Aislamiento de Estados:** La confirmación de pago no activa automáticamente la autorización operativa; cada dominio tiene su propia máquina de estados.
4. **Cero Duplicación:** Compras de experiencias, programas, vuelos, bonos, membresías y tienda convergen en un modelo unificado de `orders` + `order_items` + `payments`.

## 3. Stack Tecnológico Evaluado

| Capa | Selección | Justificación |
|---|---|---|
| Frontend & SSR | Next.js (App Router), React, TypeScript | SEO sólido por ciudad/voladero/experiencia, PWA y paneles internos en un solo codebase |
| UI & Motion | Tailwind CSS + Motion (`framer-motion`/`motion`) + Lucide | Diseño editorial cinematográfico con soporte nativo a `prefers-reduced-motion` |
| Base de datos & Auth | Supabase (PostgreSQL, Auth, Storage, RLS) | Locks transaccionales (`SELECT ... FOR UPDATE`), RLS por rol/operador/ciudad, URLs firmadas |
| Automatización | n8n + Outbox Pattern en PostgreSQL | Ejecución auditable e idempotente de `WF-001`..`WF-045` sin lógica frágil en frontend |
| Pagos (Colombia) | Capa abstracta con Wompi (principal) + conciliación | PSE, Nequi, Bancolombia, tarjetas sin almacenar PCI; webhooks con firma SHA256 |
| Mapas | Mapbox GL / OpenStreetMap (Leaflet/MapLibre) | Explorador de destinos, voladeros y Antioquia A–Z sin bloqueo propietario |
| Observabilidad & QA | Sentry, PostHog (respetando consentimiento), Vitest, Playwright | Trazabilidad real de errores, conversión y pruebas E2E/concurrencia |

## 4. Estructura Modular de Prototipo → Producción

```text
src/
  app/
    (public)/           # Home, /cero-a-cien, /skyfly, /experiencias/[slug], /skyfly/voladeros/[slug], /checkout, /tienda, /regalos, /antioquia-a-z
    passport/           # Adventure Passport PWA (Cliente)
    admin/              # Adventure Command Center (Dashboard, Ciudades, Voladeros, Pilotos, Precios, Calendario, CMS, Finanzas, Automatizaciones)
    instructor/         # Instructor OS
    pilot/              # Skyfly Pilot OS
    api/                # Route handlers & webhooks (con validación e idempotencia)
  components/
    design-system/      # Primitivos visuales, badges de estado, skeletons, mapas, motion
    public/             # Hero cinematográfico, Adventure Finder, tarjetas, footer
    admin/              # Tablas, asistentes, simuladores de precio, calendarios
    portals/            # Vistas de Instructor OS, Pilot OS y Adventure Passport
  lib/
    data/               # Datos de demostración claramente etiquetados + contratos tipados
    domain/             # Máquinas de estado, reglas de precios, elegibilidad y booking engine
    flags/              # Feature flags de Fase 1 vs Fase 2
```
