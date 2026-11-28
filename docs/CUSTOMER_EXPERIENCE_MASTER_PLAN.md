# CUSTOMER EXPERIENCE MASTER PLAN — RIDE OR FLY

> **Proyecto:** Ride or Fly — Adventure OS 2027  
> **Arquitectura:** Customer Experience, Club Economy, Adventure Editorial Luxury & Ecosystem Continuity  
> **Desarrollado por:** Alpha Vision Method  
> **Memoria Operativa:** Alineado con `AGENTS.md`, Master Prompt 07 y los 8 Blueprints Visuales Oficiales.

---

## 1. Misión y Filosofía de Experiencia

Ride or Fly no es un simple motor transaccional de reservas ni una agenda estática de vuelos o clases. Es un **ecosistema de estilo de vida, pertenencia y aventura** que conecta motociclismo y vuelo en parapente bajo una sola cuenta unificada.

El cliente cuenta con tres razones determinantes para interactuar continuamente con la plataforma, incluso sin reservas activas inmediatas:

1. **Live More (Descubrimiento y Comunidad):**
   - Exploración de experiencias auténticas, nuevas rutas, destinos, voladeros, cursos y comunidades.
   - Acceso a mentores, pilotos certificados y clubes locales sin fricción.

2. **Spend Smarter (Economía de Club y Oportunidades):**
   - Acceso transparente a tarifas exclusivas de miembro (`Member-Only Prices`) con ahorros tangibles de entre 10% y 20%.
   - "The Adventure Drop": Mercado dinámico de cupos de último minuto y ofertas flash por capacidad ociosa de operadores certificados.
   - Sistema de alertas inteligentes personalizadas según las preferencias del usuario por WhatsApp, Notificaciones Push y Correo.

3. **Build Your Story (Identidad, Garage y Bitácora):**
   - Pasaporte digital de aventuras con sellos de verificación criptográfica.
   - Mi Garage (historial de motos, mantenimientos, kilometraje y equipamiento).
   - Bitácora de Vuelo (horas registradas, despegues, condiciones meteorológicas y pilotos asignados).
   - Álbum audiovisual privado en streaming firmado con expiración segura.

---

## 2. Mapa del Flujo de Ecosistema Unificado

Basado en el blueprint arquitectónico integral (**Image 1**):

```mermaid
flowchart TD
    SA["SUPER ADMIN\n(Configura, supervisa, aprueba y dirige)"]
    
    subgraph Actores["Actores del Ecosistema"]
        P["Pilotos"]
        I["Instructores"]
        G["Guías"]
        C["Clubes"]
        M["Marcas"]
        S["Sponsors"]
    end
    
    OPE["Onboarding + Publishing Engine\n(Perfiles, productos, tours, cursos, paquetes y experiencias)"]
    
    subgraph Universos["Universos de Aventura"]
        RIDE["RIDE\n(Tierra, motos, rutas, cursos, clubes)"]
        FLY["FLY\n(Cielo, parapente, voladeros, cursos, tándem)"]
    end
    
    BOOK["Booking + Smart Upsells\n(Disponibilidad, participantes, requisitos, pagos y extras)"]
    CORE["Adventure Core\n(Backend - Supabase - Comisiones - Seguridad - Auditoría)"]
    
    subgraph Integraciones["Integraciones Autónomas"]
        N8N["n8n Workflows\n(Orquestación)"]
        WA["WhatsApp Cloud API\n(Notificaciones y Concierge)"]
        GHL["GoHighLevel CRM\n(Marketing no-médico)"]
    end
    
    PASSPORT["ADVENTURE PASSPORT 3.0\n(Compras, reservas, preparación, experiencias, beneficios y fidelización)"]

    SA --> Actores
    Actores --> OPE
    OPE --> Universos
    Universos --> BOOK
    BOOK --> CORE
    CORE --> Integraciones
    Integraciones --> PASSPORT
```

---

## 3. Sistema de Diseño: Adventure Editorial Luxury

Inspirado en la dirección visual cinematográfica oficial (**Image 2**), el sistema de diseño combina elegancia editorial, fotografía inmersiva de aventura y claridad funcional:

### Paleta Cromática Primaria

| Token | Nombre | Hex | Uso en la Plataforma |
|---|---|---|---|
| `--forest` | Forest Green | `#172B21` | Fondos de héroes, tarjetas premium, sidebar y botones primarios |
| `--ivory` | Warm Ivory | `#F5F2E9` | Fondos luminosos en modo editorial diurno y superficies limpias |
| `--sage` | Soft Sage | `#88C7A4` | Precios de miembro, etiquetas de descuento, estados confirmados |
| `--carbon` | Deep Carbon | `#19201E` | Fondos de modo noche, contenedores oscuros y textos de alto contraste |
| `--champagne` | Champagne Gold | `#D1B77A` | Insignias Club, acentos de lujo, estrellas y elementos destacados |
| `--sky` | Soft Sky Blue | `#BCDCE8` | Acentos del universo FLY, condiciones meteorológicas y viento |
| `--mountain` | Mountain Slate | `#708B7A` | Bordes sutiles, divisiones y fondos de badges secundarios |
| `--cloud` | Pure Cloud | `#FCFBF7` | Tarjetas interiores, modales y textos principales sobre fondo oscuro |

### Dualidad Visual RIDE vs FLY

| Elemento de Diseño | RIDE | FLY |
|---|---|---|
| **Atmósfera Principal** | Tierra, exploración, libertad, asfalto y trocha | Cielo, luz, ingravidez, corrientes térmicas |
| **Gama Dominante** | Forest `#172B21`, Carbon `#19201E`, Sage `#88C7A4` | Sky `#BCDCE8`, Cloud `#FCFBF7`, Champagne `#D1B77A` |
| **Fotografía** | Carreteras sinuosas, motos en ruta, paisajes montañosos | Vuelo tándem, nubes, vistas aéreas panorámicas, despegue |
| **Micro-interacciones** | Aceleración, pulso firme, tracción | Elevación suave, planeo, brisa |

---

## 4. Ride or Fly Club: Economía de Membresía y Ahorro Inteligente

La membresía Club (**Image 3, 4 y 5**) no es un ajuste oculto de perfil; es un motor central de conversión y fidelización:

### Niveles de Membresía

1. **Explorer ($0 COP — Cuenta Gratuita):**
   - Explorar catálogo completo y realizar reservas estándar.
   - Pasaporte digital básico de aventuras.
   - Guardar aventuras favoritas en wishlist.
   - Unirse a comunidades públicas elegibles.
   - Recompensas básicas en puntos.
   - Acceso a Garage y Bitácora de Vuelo personal.

2. **Ride or Fly Club ($29.900 COP/mes o $249.000 COP/año):**
   - Todo lo incluido en Explorer.
   - **Exclusive Member Prices:** Tarifas reducidas transparentes (10% a 20% de ahorro directo).
   - **The Adventure Drop:** Acceso prioritario a ofertas flash y cupos de última hora.
   - **Brand & Equipment Offers:** Descuentos exclusivos en tiendas de equipamiento aliadas.
   - **Enhanced Rewards:** Multiplicador 2x en puntos canjeables por aventuras.
   - **Early Event Access:** Prioridad en rodadas, clínicas de manejo y travesías.
   - **Partner Benefits:** Beneficios especiales en hoteles, glampings y cafés de ruta.

### Formato de Precios para Miembros en Todo el Catálogo

En cada tarjeta de producto o experiencia, se muestra el precio regular tachado junto al precio exclusivo de miembro en color verde Sage (`#88C7A4` / `#16a34a`):

- **Vuelo Panorámico San Félix (Skyfly):** Regular: $240.000 COP → **$216.000 COP** (Precio Club)
- **Casco Aventura Certificado (Marca Aliada):** Regular: $850.000 COP → **$765.000 COP** (Precio Club)
- **Travesía Montaña de Fin de Semana (Tour Operador):** Regular: $1.200.000 COP → **$1.080.000 COP** (Precio Club)

### Calculadora Interactiva de Ahorro (`/club`)

Permite al usuario proyectar interactivamente su ahorro neto anual en pesos colombianos según su consumo proyectado:
- 2 vuelos al año + 1 curso + 1 tour + $1.000.000 COP en equipamiento = **$330.000 COP en descuentos potenciales**.
- Costo de Membresía Anual: **$249.000 COP**.
- **Ahorro Neto Real:** **$81.000 COP** a favor del cliente.

---

## 5. The Adventure Drop & Smart Deal Alerts

### The Adventure Drop (`/last-minute`)

Inspirado en **Image 6**, este módulo resuelve la capacidad ociosa de operadores turísticos e instructores:
- Ofertas de cupos con límite de tiempo (cuenta regresiva en vivo).
- Descuentos del 20% al 35% únicamente en cupos no reservados a 24-72 horas del despegue o inicio de ruta.
- Validación de que los operadores cumplan con el 100% de los estándares de seguridad y pólizas vigentes.

### My Adventure Alerts (`/alerts`)

Centro de preferencias granular donde el cliente define:
- Qué tipo de aventuras le interesan (vuelos tándem, travesías, cursos de conducción, equipamiento, cursos de parapente, etc.).
- A través de qué canales desea ser alertado (WhatsApp directo, In-App, Correo electrónico, Push notifications).
- Garantía explícita Anti-Spam: máximo 1 mensaje semanal o alertas inmediatas de ofertas con más de 25% de ahorro.

---

## 6. Arquitectura Móvil: Mobile Smart Home

Conforme al diseño de interfaz móvil (**Image 7**):
- **Barra Superior:** Saludo editorial *"Your next adventure awaits"* + Buscador *"Where do you want to go?"* + Filtros.
- **Hero Cinematográfico Verde Forest:** *"Make this weekend unforgettable"* con CTA directo a explorar.
- **8 Pastillas de Categorías Rápidas:**
  1. Ride (Motos y rutas)
  2. Fly (Parapente y tándem)
  3. Courses (Academias de formación)
  4. Shop (Indumentaria y equipo)
  5. Tours (Expediciones guiadas)
  6. Clubs (Comunidades y rodadas)
  7. Events (Encuentros y exhibiciones)
  8. Benefits (Alianzas de conveniencia)
- **Banner Destacado Club:** *"Your passion has privileges. Member prices · Exclusive offers · Rewards"*.
- **Carrusel de Último Minuto:** Tarjetas visuales de RIDE y FLY con tarifas miembro en verde.
- **Card Adventure Copilot:** Asistente interactivo con IA para recomendaciones contextuales según clima y nivel del usuario.
- **Navegación Inferior Fija (Bottom Nav con Club Elevado):**
  1. `Home` (`/app`)
  2. `Explore` (`/explore`)
  3. `My Trips` (`/app#trips`)
  4. `Club` (`/club` con corona Champagne y badge distintivo)
  5. `Profile` (`/app#profile`)

---

## 7. Arquitectura de Escritorio: Personal Adventure Headquarters

Conforme a la vista de escritorio (**Image 8**):
- Ruta unificada: `/app` (responsive con renderizado adaptable).
- **Sidebar Izquierda Fija:**
  - `Overview` (Resumen de cuenta, alertas y próximas aventuras)
  - `Bookings` (Reservas activas e históricas con estado de pago y vouchers QR)
  - `Club` (Estado de membresía, tarjeta digital y calculadora de ahorros)
  - `Learning` (Progreso en cursos teóricos y prácticos)
  - `Orders` (Compras de indumentaria y accesorios)
  - `Passport` (Sellos, insignias, horas de vuelo y kilómetros recorridos)
  - `Favorites` (Lista de deseos sincronizada)
  - `Garage` (Motos registradas, SOAT, tecnomecánica y bitácora)
  - `Settings` (Datos de contacto, privacidad y consentimientos)
- **Widget Central de Membresía:**
  - *"YOUR CLUB MEMBERSHIP: $186.000 COP Savings this year"*.
- **Tarjeta de Próxima Aventura:**
  - Imagen cinematográfica de alta calidad con detalle de reserva, countdown y acceso directo a briefing.
- **Métricas Reales:**
  - Puntos de recompensa acumulados (`2.450 pts`) y aventuras completadas (`12`).

---

## 8. Continuidad Multi-Dispositivo y Multi-Canal

| Canal | Propósito Principal | Estado de Sesión |
|---|---|---|
| **Web Escritorio** | Planificación profunda, configuración de cuenta, cursos teóricos, simulación de membresía. | Sincronizado en tiempo real vía Supabase Auth. |
| **PWA Móvil** | Consulta en campo, canje de vouchers por QR offline, alertas de último minuto, Copilot. | Cache inteligente con Service Worker y almacenamiento local. |
| **WhatsApp Bot** | Confirmaciones inmediatas, recordatorios de clima D-1, soporte y alertas flash de Club. | Disparado por n8n con idempotencia estricta. |
| **Apple / Google Wallet** | Tarjeta digital de membresía y boarding pass de vuelo con actualización dinámica. | Generación de pases PKPass y Google Wallet Passes. |

---

## 9. Reglas Críticas de Seguridad y Privacidad

1. **Ley 1581 de 2012 (Protección de Datos en Colombia):**
   - Los datos médicos y de salud (peso, alergias, condiciones cardíacas) se almacenan en tablas con RLS estricto (`restricted_health_records`).
   - **Cero sincronización médica:** Ningún dato médico viaja a GoHighLevel, n8n de marketing ni aparece en el código QR del pase de abordaje.

2. **Protección de Márgenes de Proveedores:**
   - Todo descuento de miembro indica transparentemente si está subsidiado por la plataforma, por el operador o por la marca aliada, evitando descalces en liquidaciones.

3. **Seguridad Operativa y Despegues:**
   - La plataforma nunca autoriza despegues de parapente de manera automática por IA o clima favorable. La decisión final es exclusiva del piloto en comando y del director de despegue.

---

## 10. Conclusión y Estado de Implementación

El plan maestro de experiencia del cliente queda formalmente implementado y verificado en la suite de rutas:
- `/` (Home General)
- `/explore` (Descubrimiento público con filtros de destino y fechas)
- `/club` (Centro de membresía con calculadora interactiva)
- `/last-minute` (The Adventure Drop)
- `/deals` (Mercado de descuentos de miembros)
- `/alerts` (Centro de alertas de aventura)
- `/app` (Smart Home móvil y Dashboard de escritorio unificado)
- `/passport` (Pasaporte digital de aventuras)
