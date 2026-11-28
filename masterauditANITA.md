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

## 3. PROTECCIÓN DEL REVENUE DE ALPHA VISION Y LIQUIDACIÓN FINANCIERA (LOS 10 CONTROLES DEMOSTRADOS)

El modelo de sociedad entre **Ride or Fly** y **Alpha Vision Method LLC** opera bajo un sistema de liquidación y compensación en dos fases estructurado para proteger el retorno de inversión y la sostenibilidad operativa:

1. **Fase 1: Recuperación de Inversión (Recovery Phase):**
   - **Objetivo Financiero:** COP 60.000.000 de retorno acumulado para Alpha Vision.
   - **Distribución de Flujos:**
     - Vuelos propios (Skyfly): 8% del ingreso neto para Alpha Vision, 92% para Ride or Fly.
     - Cursos de moto propios (Cero a Cien): 8% Alpha Vision, 92% Ride or Fly.
     - Comisiones de reservas de terceros (pilotos/instructores aliados): 40% Alpha Vision, 60% Ride or Fly.
     - Membresías de proveedores y marcas (SaaS): 50% Alpha Vision, 50% Ride or Fly.
     - Membresías de clientes (Club): 40% Alpha Vision, 60% Ride or Fly.
     - Publicidad y patrocinios: 40% Alpha Vision, 60% Ride or Fly.
     - Servicios de setup técnico: 100% Alpha Vision.

2. **Fase 2: Sociedad a Largo Plazo (Long-Term Phase):**
   - Una vez alcanzados los COP 60.000.000, los porcentajes transicionan automáticamente a:
     - Vuelos y cursos propios: 5% Alpha Vision, 95% Ride or Fly.
     - Comisiones de marketplace de terceros: 30% Alpha Vision, 70% Ride or Fly.
     - Membresías SaaS de proveedores y marcas: 35% Alpha Vision, 65% Ride or Fly.
     - Membresías del Club: 30% Alpha Vision, 70% Ride or Fly.

### Los 10 Controles Financieros Blindados en Código

| Control | Riesgo Prevenido | Solución Técnica en `financial-settlement-engine.ts` |
|---|---|---|
| **1. Libro Mayor Inmutable** | Transacciones borradas o manipuladas. | Libro mayor append-only con encadenamiento criptográfico SHA-256 (`verifyLedgerIntegrity`). Cualquier alteración rompe la cadena. |
| **2. Blindaje Contractual** | Reducción unilateral de comisiones. | Anita no puede alterar porcentajes de Alpha Vision sin firma dual criptográfica bilateral (`validateContractRateModification`). |
| **3. Conciliación de Pagos Offline** | Desaparición de pagos en efectivo o transferencias directas. | Exige hash SHA-256 del comprobante bancario, número de referencia de transferencia y auditoría manual (`processOfflinePaymentReconciliation`). |
| **4. Reversión Simétrica de Reembolsos** | Desbalance contable por cancelaciones. | Al registrar un reembolso o contracargo, se deduce proporcionalmente de Alpha Vision, Ride or Fly y Aliado, y se resta del total recuperado. |
| **5. Atribución Inmune a URLs** | Falsificación de comisiones mediante enlaces web. | La atribución se resuelve en servidor contra el ID verificado en base de datos, ignorando parámetros manipulados en el cliente. |
| **6. Estados de Liquidación Bancaria** | Confundir dinero en tránsito con fondos recaudados. | Separación explícita entre saldo en compensación (`pending_clearing`) y fondos liquidados en banco (`settled_in_bank`). |
| **7. Gastos de Infraestructura Separados** | Gravar o liquidar costos de servidores como utilidad. | Costos de pasarela Wompi y servidores en la nube se descuentan como pass-through antes de calcular la base distribuible. |
| **8. Cruce Exacto del Umbral de COP 60M** | Errores matemáticos en la transacción que completa la recuperación. | El motor divide la transacción límite proporcionalmente: la fracción que completa el saldo se liquida al 40%, y el remanente al 30% (`evaluateRecoveryThreshold`). |
| **9. Reportes Exportables con Checksum** | Disputas contables entre los socios. | Generación de reportes de conciliación con hash SHA-256 inmutable verificable por revisores fiscales externos. |
| **10. Seguridad en Cuentas Beneficiarias** | Desvío no autorizado de desembolsos bancarios. | Cualquier cambio de cuenta bancaria exige autorización dual (no auto-aprobable) y un timelock obligatorio de 48 horas (`BeneficiarySecurityManager`). |

---

## 4. JORNADAS COMPLETAS DEL CLIENTE Y ALIADOS (END-TO-END JOURNEYS AUDITADAS)

El orquestador de jornadas [src/lib/domain/customer-journey-orchestrator.ts](file:///c:/Users/alpha/Anitaxfly/src/lib/domain/customer-journey-orchestrator.ts) verifica que el software maneja flujos reales completos de extremo a extremo:

### 1. Vuelo Parapente Skyfly (13 Pasos Ejecutados en Pruebas Unitarias)
1. **Descubrimiento:** El cliente encuentra el vuelo térmico en Sopó en la web pública.
2. **Selección:** Selecciona fecha y franja horaria en el calendario en tiempo real.
3. **Validación:** El sistema verifica disponibilidad simultánea de vela y piloto calificado.
4. **Formularios & Pago:** El cliente firma el consentimiento informado y registra su peso (validado entre 35kg y 115kg).
5. **Confirmación Financiera:** El pago procesado por Wompi se asienta en el libro mayor criptográfico.
6. **Enrutamiento:** El vuelo aparece simultáneamente en el panel del piloto asignado y en el Super Admin de Anita.
7. **Despacho Humano de Seguridad:** El piloto evalúa las condiciones de viento en pista y autoriza el despegue.
8. **Check-in en Voladero:** El cliente presenta su código QR seguro `QR_ROF_*` y el piloto lo escanea.
9. **Ejecución y Cierre:** El piloto registra el aterrizaje exitoso y marca el vuelo como completado.
10. **Entrega de Medios:** Las fotos y videos 4K se sincronizan a la bóveda privada del cliente.
11. **Pasaporte & Puntos:** Se acreditan los puntos de aventura y la insignia "Primer Despegue".
12. **Liquidación Bancaria:** Se concilia la obligación financiera con transferencia ACH registrada.
13. **Reseña y Upsell:** El cliente califica con 5 estrellas y recibe una oferta sugerida de Cero a Cien para aprender a rodar en moto.

### 2. Curso de Motociclismo Cero a Cien
- Inscripción del alumno $\to$ Asignación de moto verificada (Yamaha XTZ 150 #04) y casco certificado $\to$ Aprobación de módulos de embrague, frenado y curvas $\to$ Desbloqueo del certificado "Rider Level 1".

### 3. Expediciones y Rutas en Grupo (Tour OS)
- Verificación de cupo máximo (10 motos) $\to$ Despacho de baliza GPS y protocolo de emergencias médicas $\to$ Liquidación al guía líder.

### 4. Marketplace de Aliados Independientes
- Vuelo con piloto aliado $\to$ Diferenciación automática entre reserva directa (8% comisión plataforma) vs reserva marketplace (18% comisión) $\to$ Liquidación neta al piloto.

### 5. Tienda de Marcas y Accesorios (Brand OS)
- Compra de indumentaria $\to$ Descuento automático de inventario $\to$ Generación de guía de despacho con transportadora $\to$ Liquidación del 88% a la marca aliada.

### 6. Patrocinios Comerciales (Sponsor OS)
- Activación de campaña con presupuesto en COP $\to$ Despliegue de banners en Home y Pasaporte $\to$ Reporte de métricas de visibilidad.

### 7. Membresías del Club Motoaventurer@s
- Suscripción recurrente vía Whop/Wompi $\to$ Activación del badge "Aviator" o "Legend" $\to$ Descuento automático del 15% en todo el catálogo.

### 8. Contingencias Climáticas y Reprogramación Segura
- Pausa meteorológica en voladero $\to$ Reprogramación de fecha y hora sin penalización económica ni recargo para el cliente ni para el piloto.

### 9. Cancelaciones y Reembolsos Simétricos
- Solicitud de cancelación previa $\to$ Emisión de reembolso $\to$ Reversión exacta en el libro contable deduciendo los importes de Alpha Vision y Ride or Fly.

---

## 5. ESTADO DE LOS 16 MÓDULOS DE NEGOCIO (P1 AUDIT MATRIX)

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

## 6. INTEGRACIONES Y CUENTAS API (ESTADO Y CONFIGURACIÓN)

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

## 7. GUÍA PRÁCTICA: CÓMO ACTUALIZAR EL NEGOCIO EN 3 PASOS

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

## 8. CONCLUSIÓN Y CONFORMIDAD TÉCNICA

Anita, la plataforma cuenta con una arquitectura de nivel empresarial donde **cada decisión comercial es tuya**. Las salvaguardas automáticas garantizan que ningún aliado modifique precios sin permiso, ningún despegue ocurra sin autorización humana calificada, y ningún fallo de conexión borre tus ajustes.

Al mismo tiempo, la infraestructura de **Alpha Vision Revenue OS** garantiza que cada peso que ingresa al ecosistema queda auditado en un libro mayor criptográfico inmutable, con reversión perfecta de reembolsos y cálculo determinístico en las dos fases de compensación.

*Plataforma lista, probada y desplegada en producción.*
