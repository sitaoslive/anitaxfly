# RECOMMENDATION ENGINE — REGLAS DETERMINÍSTICAS + IA ASISTIDA

Motor unificado para **Adventure Finder**, **Adventure DNA**, **Next Best Adventure** y **Personalized Storefront**.

## 1. Arquitectura en Dos Capas
1. **Capa 1 — Reglas Determinísticas (Activa desde Fase 01):**
   - Filtra estrictamente por estado publicado (`published` o `demo` en prototipo), disponibilidad operativa del voladero/sede, presupuesto, ciudad, posesión de moto y nivel mínimo requerido.
   - Cruza dimensiones de **Adventure DNA** (libertad, descubrimiento, aprendizaje, comunidad, naturaleza, confianza percibida, moto vs vuelo) para asignar afinidad a los 10 perfiles configurables.
2. **Capa 2 — Asistencia IA (Wave 02–06):**
   - Explica al usuario el *"por qué"* de la recomendación usando únicamente los datos permitidos de su historial y catálogo vigente.

## 2. Reglas de Seguridad y Ética Comercial
- Las preferencias del usuario **nunca** anulan requisitos técnicos, de peso/edad o de seguridad.
- No recomendar formación avanzada únicamente por mayor ticket si el nivel verificado por instructor aún requiere consolidación.
- Las respuestas privadas de Adventure DNA o Time Capsule **no** se exponen públicamente ni en tarjetas compartidas.
