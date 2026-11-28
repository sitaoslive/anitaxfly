# AI TOOL REGISTRY — AI ORCHESTRATION LAYER

Arquitectura única de IA: todos los modos (Adventure Concierge, Adventure Copilot, Executive Assistant, Support Assistant) operan sobre un **Tool Registry tipado**, respetando RBAC, presupuesto diario y confirmación humana obligatoria para mutaciones sensibles.

| Tool ID | Nombre | Roles Permitidos | Acceso | Restricción Crítica |
|---|---|---|---|---|
| `tool_catalog_search` | `search_published_catalog` | Público, Cliente, Admin | Lectura | Solo retorna ítems publicados o claramente etiquetados en demo |
| `tool_availability_check` | `get_real_availability` | Público, Cliente, Ops | Lectura | Nunca inventa cupos; consulta `capacity_slots` y estado de voladero |
| `tool_customer_context` | `get_own_passport_summary` | Cliente (`auth.uid()`) | Lectura | Estricto a `customer_id = auth.uid()`; cero PII de terceros |
| `tool_instructor_recommendations` | `get_verified_learning_next_steps` | Cliente, Instructor | Lectura | Basado en evaluaciones reales del instructor |
| `tool_booking_reschedule_options` | `list_weather_rescue_alternatives` | Cliente afectado, Ops | Lectura | No evalúa seguridad climática; solo oferta franjas abiertas |
| `tool_exec_metrics` | `get_executive_kpis` | `founder`, `super_admin`, `finance_admin` | Lectura | Incluye período, fuente y datos faltantes explícitos |
| `tool_draft_proposal` | `create_campaign_or_price_draft` | `founder`, `brand_admin` | Escritura borrador | Crea únicamente borrador con preview de impacto; nunca publica directo |
| `PROHIBITED_FLIGHT_AUTH` | *Autorizar despegue / aptitud médica* | **NINGUNO** | Bloqueado | Prohibido por diseño; decisión exclusiva del piloto y responsable operativo |
| `PROHIBITED_DIRECT_PAY` | *Ejecutar cobro o reembolso directo* | **NINGUNO** | Bloqueado | Requiere pasarela verificada y aprobación según política |
