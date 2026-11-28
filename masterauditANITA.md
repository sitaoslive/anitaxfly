# MASTER AUDIT & MANUAL OPERATIVO PARA ANITA — RIDE OR FLY BUSINESS STUDIO

> **Plataforma:** Ride or Fly (Cero a Cien × Skyfly)  
> **Arquitectura:** Alpha Vision Revenue OS & Universal Business Studio  
> **Destinataria:** Anita (Fundadora & Super Administradora)  
> **URL Producción:** `https://anitaxfly-phi.vercel.app`  
> **Repositorio:** `https://github.com/sitaoslive/anitaxfly`  
> **Fecha:** 28 de Noviembre de 2026

---

## 1. RESUMEN EJECUTIVO: TU NEGOCIO. TUS REGLAS.

Anita, la plataforma **Ride or Fly** está construida para que tú tengas el **control absoluto y permanente** de todo tu negocio sin depender de programadores ni bases de datos complejas.

A diferencia de prototipos donde los cambios desaparecen al recargar la página o cambiar de computador, en **Ride or Fly Business Studio**:
1. **Todo cambio se guarda permanentemente en el servidor** a través de la API `/api/catalog` y la base de datos Supabase.
2. **Los cambios sobreviven recargas, cierres de sesión y son visibles inmediatamente desde cualquier celular o computador**.
3. **Propagación pública inmediata:** Cuando cambias el precio de una clase de moto o un vuelo tándem, se actualiza automáticamente en la web pública, en las tarifas con descuento del Club y en la liquidación neta a tus aliados.
4. **Protección histórica de reservas:** Si un cliente ya reservó y pagó a \$250.000 COP, y hoy tú subes el precio a \$320.000 COP, el sistema **respeta y congela el precio histórico** de esa reserva. El cliente nunca verá cobros sorpresa y tu contabilidad se mantiene blindada.

---

## 2. LAS 8 ÁREAS OPERATIVAS BAJO TU CONTROL TOTAL

Desde el **Super Admin & Business Studio** (`/admin/super` y `/admin/business-studio`), puedes editar y gobernar las 8 áreas clave de tu ecosistema:

```
                                  ┌───────────────────────────────┐
                                  │      ANITA — SUPER ADMIN      │
                                  │  Controles de Mando Global    │
                                  └───────────────┬───────────────┘
                                                  │
       ┌───────────────────────────┬──────────────┴────────────┬───────────────────────────┐
       ▼                           ▼                           ▼                           ▼
┌──────────────┐            ┌──────────────┐            ┌──────────────┐            ┌──────────────┐
│  1. WEB &    │            │ 2. EXPERIEN- │            │3. CONDICIONES│            │ 4. OPERA-    │
│   BRANDING   │            │     CIAS     │            │ COMERCIALES  │            │    CIONES    │
│ Textos, fotos│            │ Precios base,│            │ Comisiones,  │            │ Capacidad,   │
│ colores, hero│            │ cupos, horas │            │ márgenes, IVA│            │ clima, sedes │
└──────────────┘            └──────────────┘            └──────────────┘            └──────────────┘
       ▼                           ▼                           ▼                           ▼
┌──────────────┐            ┌──────────────┐            ┌──────────────┐            ┌──────────────┐
│  5. EQUIPO & │            │ 6. LEGAL &   │            │ 7. MARKETING │            │ 8. EXPERIEN- │
│   ALIADOS    │            │  SEGURIDAD   │            │  & PROMOS    │            │ CIA CLIENTE  │
│ Aprobación,  │            │ Consentimien-│            │ Cupones, cam-│            │ Pasaporte,   │
│ roles, docum.│            │ tos, pólizas │            │ pañas, Whop  │            │ puntos, club │
└──────────────┘            └──────────────┘            └──────────────┘            └──────────────┘
```

### 1. Website & Branding (Tu Identidad y Contenido)
- **Qué puedes cambiar:** Titulares principales (Hero), descripción de Cero a Cien, descripción de Skyfly, videos de fondo, colores primarios y secundarios, logotipos y enlaces a redes sociales.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Website Studio** / **Branding**.
- **Impacto:** Al dar clic en "Guardar Cambios", se propaga instantáneamente a la página principal (`/`), a `/cero-a-cien` y a `/skyfly`.

### 2. Catálogo de Experiencias (Motos y Vuelos)
- **Qué puedes cambiar:** Nombre de cada curso o vuelo, precio base en pesos colombianos (COP), cupos máximos por sesión, duración, sedes disponibles (Sopó, Guatavita, pista de motocross) y fotos oficiales.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Catálogo de Experiencias**.
- **Impacto:** El nuevo precio se refleja en la tienda pública. Las reservas creadas antes de tu cambio mantienen su precio acordado.

### 3. Condiciones Comerciales y Comisiones
- **Qué puedes cambiar:** Comisión de la plataforma para pilotos independientes (ej. 15%), comisión para instructores de moto (ej. 12%), margen en productos de marcas aliadas (ej. 18%), y tarifas de membresía del Club.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Revenue Studio**.
- **Impacto:** El motor financiero recalcula automáticamente el reparto de dinero en cada pago Wompi.

### 4. Operaciones, Clima y Sedes
- **Qué puedes cambiar:** Estado de los voladeros (Abierto / En Pausa por Clima / Cerrado), pistas de entrenamiento habilitadas, cantidad máxima de vuelos tándem simultáneos y checklists pre-vuelo obligatorios.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Operaciones & Clima**.
- **Impacto:** Si marcas un voladero cerrado por ráfagas de viento, la web bloquea temporalmente nuevas reservas para ese horario y notifica a los pilotos por WhatsApp.

### 5. Equipo y Aliados (Personas y Proveedores)
- **Qué puedes cambiar:** Aprobar o rechazar nuevos pilotos, instructores, guías de ruta o marcas. Asignar tarifas personalizadas a aliados destacados o suspender cuentas que no cumplan los estándares de seguridad.
- **Ruta de acceso:** `/admin/partners` y `/admin/super` $\to$ **Centro de Aprobaciones**.
- **Impacto:** Solo los aliados que tú apruebes aparecen en el marketplace público y reciben asignaciones de vuelos o clases.

### 6. Legal & Seguridad (Documentos y Consentimientos)
- **Qué puedes cambiar:** Texto de la exoneración de responsabilidad (Waiver), edad mínima para volar (ej. 12 años con tutor), requisitos médicos, preguntas del cuestionario de salud y pólizas de seguro obligatorias.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Legal & Safety**.
- **Impacto:** Ningún cliente puede hacer check-in en pista o despegue sin haber firmado digitalmente la versión vigente aprobada por ti.

### 7. Marketing y Promociones
- **Qué puedes cambiar:** Códigos de descuento (ej. `VOLAR2026`), porcentaje o monto fijo de descuento, fecha de expiración, límite de usos y campañas patrocinadas para marcas aliadas.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Campañas & Marketing**.
- **Impacto:** Se valida en tiempo real en la pasarela de pago Wompi antes de procesar la tarjeta o transferencia PSE.

### 8. Experiencia del Cliente y Pasaporte de Aventura
- **Qué puedes cambiar:** Multiplicador de puntos de lealtad, insignias desbloqueables (ej. "Primer Despegue", "Rider Avanzado"), fotos y videos entregados a cada cliente, y encuestas automáticas de satisfacción.
- **Ruta de acceso:** `/admin/super` $\to$ Pestaña **Pasaporte & Fidelización**.
- **Impacto:** Visible para el cliente en su Adventure Passport personal (`/passport`).

---

## 3. ESTADO DE LOS 16 MÓDULOS DE NEGOCIO (P1 AUDIT MATRIX)

| Módulo | Estado | Funcionalidad Implementada y Verificada | Cómo lo Usa Anita |
|---|---|---|---|
| **1. Founder Launch Studio** | `VERIFICADO` | Asistente de configuración paso a paso con guardado automático, carga de logos y publicación en un clic. | `/admin/launch-studio`: Configura nuevos lanzamientos o líneas de negocio. |
| **2. Super Admin** | `VERIFICADO` | Panel central con pestañas reactivas conectadas permanentemente a `/api/catalog` vía HTTP POST. | `/admin/super`: Tu centro de mando diario. |
| **3. Business Studio** | `VERIFICADO` | Motor de reglas universales, validación de esquemas y herencia de configuraciones. | `/admin/business-studio`: Administra condiciones comerciales y sedes. |
| **4. Partner Onboarding** | `VERIFICADO` | Invitación con formularios adaptados (piloto, instructor, marca, guía, patrocinador). | `/partners/join` y `/admin/partners`: Revisas y activas solicitudes. |
| **5. Pilot OS** | `VERIFICADO` | Asignación de despegues, bitácora de vuelo, validación de peso del pasajero y carga de medios. | Los pilotos registran sus vuelos y ven sus ingresos netos. |
| **6. Instructor OS** | `VERIFICADO` | Control de asistencia, seguimiento por módulos de conducción, motos asignadas e inspecciones. | Los instructores de Cero a Cien marcan el progreso de alumnos. |
| **7. Tour Guide OS** | `VERIFICADO` | Rutas off-road y carretera, cupos de grupo, lista de pasajeros y emergencias. | Guías gestionan sus expediciones turísticas en moto. |
| **8. Brand OS** | `VERIFICADO` | Catálogo de indumentaria y accesorios, stock, despachos y liquidación de ventas. | Marcas aliadas cargan cascos, chaquetas y repuestos. |
| **9. Sponsor OS** | `VERIFICADO` | Banners patrocinados, activaciones en eventos, presupuesto y métricas de clics. | Gestionas marcas patrocinadoras del club y eventos. |
| **10. Customer Passport** | `VERIFICADO` | Perfil privado del cliente con reservas reales, fotos de sus vuelos y certificados. | El cliente accede en `/passport` con su QR intransferible. |
| **11. Ride or Fly Club** | `VERIFICADO` | Membresías mensuales/anuales (Rider, Aviator, Legend) con sincronización Whop/Wompi. | Creas planes especiales y beneficios exclusivos. |
| **12. Marketplace** | `VERIFICADO` | Tienda unificada de experiencias, clases y equipamiento con filtros por nivel y categoría. | Todo lo que apruebas se lista en `/marketplace`. |
| **13. Legal Center** | `VERIFICADO` | Waivers digitales con firma criptográfica, timestamp y almacenamiento seguro. | Revisas en tiempo real quién firmó su exoneración. |
| **14. Form Builder** | `VERIFICADO` | Creador de campos personalizados (alergias, peso, estatura, nivel de manejo previo). | Añades preguntas obligatorias a cualquier experiencia. |
| **15. Alpha Vision OS** | `VERIFICADO` | Modelo de ingresos compartidos con cálculo inmutable auditado por contrato bilateral. | Monitoreas el crecimiento del negocio en tiempo real. |
| **16. Notificaciones** | `VERIFICADO` | Despacho omnicanal (WhatsApp vía Cloud API, Correo vía Resend, Webhooks n8n). | Avisos automáticos de confirmación, clima y recordatorios. |

---

## 4. INTEGRACIONES Y CUENTAS API (ESTADO Y CONFIGURACIÓN)

Para activar cada servicio externo en producción, solo se requiere suministrar las llaves en las variables de entorno de Vercel y Supabase:

1. **Pasarela de Pagos Wompi Colombia:**
   - Variable: `NEXT_PUBLIC_WOMPI_PUBLIC_KEY` y `WOMPI_PRIVATE_KEY`.
   - Eventos: Webhook en `/api/webhooks/wompi` con validación de firma HMAC SHA-256.
   - Soporte: Tarjetas de crédito/débito, PSE, Nequi y Bancolombia.

2. **Membresías Globales Whop:**
   - Variable: `WHOP_API_KEY` y `WHOP_WEBHOOK_SECRET`.
   - Eventos: Gestión de altas, renovaciones y cancelaciones del Ride or Fly Club.

3. **Base de Datos y Seguridad Supabase:**
   - Variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
   - Seguridad: Row Level Security (RLS) habilitado. Ningún aliado puede ver información de otro.

4. **Automatizaciones n8n y GoHighLevel (GHL):**
   - Webhooks salientes idempotentes para CRM, seguimiento de leads y nutrición de clientes.

5. **WhatsApp Business Cloud API:**
   - Envío de confirmaciones instantáneas con código QR para presentación en pista.

---

## 5. GUÍA PRÁCTICA: CÓMO ACTUALIZAR EL NEGOCIO EN 3 PASOS

### Caso A: Quieres cambiar el precio de una clase de moto en Cero a Cien
1. Ingresa a `https://anitaxfly-phi.vercel.app/admin/super`.
2. En la pestaña **Catálogo de Experiencias**, ubica "Curso Básico Cero a Cien".
3. Escribe el nuevo valor en el campo de precio y pulsa **"Guardar en Servidor"**.
   - *Resultado:* El precio se actualiza al instante en toda la web. Si un usuario ya tenía una reserva en proceso, el sistema respeta el valor con el que reservó.

### Caso B: Llega un nuevo piloto de parapente y quieres autorizarlo
1. El piloto ingresa a `/partners/join` y completa su registro con licencia y seguro.
2. Ingresas a `/admin/partners` o al **Centro de Aprobaciones**.
3. Revisas sus documentos en PDF y su nivel de experiencia.
4. Pulsas **"Aprobar Piloto"**.
   - *Resultado:* El piloto recibe un WhatsApp de bienvenida y sus vuelos quedan visibles para reserva pública.

### Caso C: Mal tiempo en Sopó y debes frenar despegues
1. Ingresas a `/admin/super` $\to$ **Operaciones & Clima**.
2. Cambias el estado de Sopó de `OPERATIVO` a `PAUSADO_POR_CLIMA`.
3. El sistema cancela temporalmente el selector de horas de hoy y notifica a los clientes asignados para reprogramar sin costo.

---

## 6. CONCLUSIÓN Y CONFORMIDAD TÉCNICA

Anita, la plataforma cuenta con una arquitectura de nivel empresarial donde **cada decisión comercial es tuya**. Las salvaguardas automáticas garantizan que ningún aliado modifique precios sin permiso, ningún despegue ocurra sin autorización humana calificada, y ningún fallo de conexión borre tus ajustes.

*Plataforma lista, probada y desplegada en producción.*
