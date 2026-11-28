# PRIVACY IMPACT REGISTER — PRIVACIDAD POR DISEÑO (2.0)

Evaluación de riesgos y mitigaciones para módulos sensibles bajo **Ley 1581 de 2012 (Colombia)** y principios de mínimo privilegio.

| Módulo / Dato Sensible | Riesgo Principal | Mitigación Obligatoria |
|---|---|---|
| **Adventure DNA & Autoevaluaciones** | Inferencia comercial intrusiva o exposición pública de respuestas privadas | Perfiles no diagnósticos; tarjetas compartidas muestran solo nombre de perfil y preferencias generales; usuario puede editar o borrar preferencias |
| **Adventure Time Capsule** | Acceso no autorizado a mensajes/videos emocionales privados | Bucket privado + RLS estricto al `auth.uid()`; prohibido usar contenido de cápsulas para segmentación comercial sin opt-in independiente |
| **Adventure Replay & Memories** | Exposición de rostro, placas o errores de alumnos sin permiso | Signed URLs temporales; permiso granular por sesión; prohibido uso publicitario sin consentimiento específico |
| **Adventure Together (Grupos)** | Filtración de datos personales/contacto entre participantes u organizador | Cada participante completa y paga su cupo en enlace propio sin exponer teléfono/documento/salud a los demás miembros |
| **Adventure Match (Comunidad)** | Riesgos de seguridad personal o menores de edad | Sin datos de contacto ni ubicación en tiempo real; moderación, bloqueo, reporte y controles para menores |
| **Adventure Live** | Distracción en vía o falsa percepción de servicio de rescate | Sin incentivo de uso conduciendo; ubicación compartida solo voluntaria, temporal y revocable; disclaimer explícito |
| **AI Orchestration Layer** | Fuga de PII hacia LLMs externos o mutaciones sin permiso | Minimización de contexto enviado al modelo; solo tools autorizados por rol; confirmación humana en mutaciones |
