# MEDIA PROCESSING ARCHITECTURE — RECUERDOS, REPLAY Y WRAPPED

Cubre **Adventure Memories**, **My Life in Adventures**, **Adventure Replay (Video Coaching)** y **Adventure Wrapped** (Waves 02 & 05).

## 1. Principios de Almacenamiento y Privacidad
- **Privado por defecto:** Todo video de entrenamiento, cápsula del tiempo o vuelo tándem se almacena en buckets privados de Supabase Storage (o S3 compatible) sin URL pública permanente.
- **Acceso mediante Signed URLs:** Duración corta (60–300 s) verificando `auth.uid()` o permiso de sesión del instructor asignado.
- **Consentimiento de Imagen:** Uso promocional de rostros prohibido salvo consentimiento granular explícito y revocable.

## 2. Pipeline Asíncrono de Renderizado (Wave 05)
- **Ingesta:** Carga resumible desde `Skyfly Pilot OS` / `Instructor OS` con validación MIME/tamaño y generación de miniaturas.
- **Cola de Render (`render_jobs`):** Worker asíncrono evaluado con **FFmpeg** (transcodificación móvil H.264/MP4) + **Remotion** (plantillas de capítulos, Adventure Wrapped y tarjetas verticales/horizontales).
- **Licenciamiento:** Pistas musicales preaprobadas con licencia comercial; narración opcional claramente identificada como asistida.
- **Resiliencia:** Reintentos (`WF-054`, `WF-055`) y limpieza automática por políticas de retención configurables.
