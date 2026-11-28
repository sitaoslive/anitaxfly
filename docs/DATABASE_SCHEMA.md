# DATABASE SCHEMA — ADVENTURE OS 2027

## 1. Diseño Relacional Normalizado (PostgreSQL / Supabase)

El esquema evita duplicidades mediante un núcleo unificado de identidad, geografía, catálogo, recursos, reservas y órdenes.

### Diagrama ER Conceptual

```mermaid
erDiagram
    users ||--|| profiles : has
    users ||--o{ user_roles : assigned
    roles ||--o{ user_roles : grants
    brands ||--o{ experiences : owns
    cities ||--o{ locations : contains
    cities ||--o{ flying_sites : contains
    operators ||--o{ flying_sites : operates
    operators ||--o{ pilots : affiliates
    experiences ||--o{ experience_variants : defines
    experiences ||--o{ pricing_rules : prices
    capacity_slots ||--o{ resource_reservations : locks
    bookings ||--o{ booking_participants : includes
    bookings ||--o{ booking_holds : reserves
    bookings ||--o{ booking_assignments : dispatches
    orders ||--o{ order_items : contains
    orders ||--o{ payments : settled_by
    training_packages ||--o{ session_credits : issues
    training_sessions ||--o{ assessments : evaluates
    gift_cards ||--o{ voucher_redemptions : redeemed_via
```

## 2. Dominios y Tablas Clave

1. **Identidad y Gobernanza:** `users`, `profiles`, `roles`, `permissions`, `user_roles`, `organization_memberships`, `consents` (versionados con timestamp e IP/canal).
2. **Marcas y Expansión Geográfica:** `brands`, `organizations`, `operators`, `countries`, `regions`, `cities`, `locations` (sedes Cero a Cien), `flying_sites` (voladeros Skyfly).
3. **Catálogo y Precios:** `categories`, `experiences`, `experience_variants`, `pricing_rules` (prioridad, vigencia, sede/voladero/ciudad/temporada/miembro), `promotions`, `coupons`, `service_requirements`, `policies`, `policy_versions`.
4. **Recursos Operativos:** `instructors`, `pilots`, `professional_documents` (privados, con fecha vencimiento y estado de aprobación), `resource_eligibility`, `motorcycles`, `equipment`, `resource_availability`, `maintenance_records`.
5. **Motor de Reservas (Crítico):** `capacity_slots`, `bookings`, `booking_participants`, `booking_items`, `booking_holds` (expiración TTL), `resource_reservations` (constraint `EXCLUDE USING gist` o unique slot+resource cuando activo), `booking_assignments`, `booking_events` (append-only), `waitlists`, `rescheduling_requests`.
6. **Academia:** `students`, `learning_paths`, `training_packages`, `session_credits`, `training_sessions`, `attendance`, `skills`, `assessments`, `instructor_notes`.
7. **Finanzas y Órdenes:** `orders`, `order_items`, `payments`, `payment_events` (idempotencia por `provider_event_id`), `refunds`, `settlements`, `settlement_items`, `commissions`, `financial_adjustments`.
8. **Tienda y Bonos:** `products`, `product_variants`, `inventory`, `stock_movements`, `carts`, `shipments`, `returns`, `gift_cards`, `voucher_codes`, `voucher_redemptions`, `scheduled_gifts`.
9. **Comunidad y Adventure Passport:** `membership_plans`, `subscriptions`, `membership_benefits`, `benefit_redemptions`, `events`, `event_registrations`, `community_groups`, `posts`, `comments`, `moderation_reports`, `destinations`, `customer_destinations`, `digital_stamps`, `achievements`, `customer_achievements`, `media_assets`, `media_permissions`.
10. **CMS, Automatización y Seguridad:** `pages`, `content_blocks`, `page_versions`, `testimonials`, `faqs`, `seo_metadata`, `automation_definitions`, `automation_runs`, `outbox_events`, `notification_templates`, `notifications`, `integration_connections`, `webhook_events`, `dead_letter_jobs`, `audit_logs`, `operational_incidents`, `safety_reviews`, `operational_status_history`.

## 3. Máquinas de Estado Desacopladas

| Entidad | Estados |
|---|---|
| `booking.status` | `draft` → `hold_active` → `pending_payment` → `paid_pending_assignment` → `confirmed` → `rescheduled` → `completed` / `cancelled` / `expired` |
| `payment.status` | `initiated` → `pending_verification` → `approved` / `declined` / `late_payment_review` / `refunded` / `partially_refunded` |
| `assignment.status` | `not_required` / `searching` → `offered` → `accepted` / `rejected` / `timed_out` → `escalated` |
| `operation.status` | `scheduled` → `weather_review` → `suspended` / `ready_for_check_in` → `in_progress` → `completed` / `incident_reported` |
| `settlement.status` | `pending` → `in_review` → `approved` → `processed` → `reconciled` / `disputed` |
| `media_delivery.status` | `not_purchased` / `pending_upload` → `processing` → `available` → `delivered` |

## 4. Concurrencia, Integridad y Backups
- **Prevención de doble reserva:** Función RPC `create_booking_hold` ejecuta `SELECT ... FOR UPDATE` sobre `capacity_slots`, `motorcycles`, `instructors` y `pilots`; verifica cupos libres descontando `booking_holds` no expirados (`expires_at > now()`).
- **Prevención de sobreventa de stock:** `UPDATE inventory SET available_qty = available_qty - $qty, reserved_qty = reserved_qty + $qty WHERE variant_id = $id AND available_qty >= $qty`.
- **Idempotencia:** Índice único en `webhook_events (provider, external_event_id)` y `voucher_redemptions (voucher_id)` para bonos de uso único.
- **Backups y PITR:** Point-in-Time Recovery diario en Supabase + pruebas trimestrales de restauración verificada en entorno staging.

---

## 5. Extensión de Esquema Adventure OS 2.0 (Sin Duplicar Núcleo 1.0)

Todas las tablas nuevas referencian por Foreign Key el núcleo único (`users`, `experiences`, `bookings`, `orders`, `cities`, `consents`):
- **Adventure DNA & Recomendaciones:** `adventure_dna_questions`, `adventure_dna_answers`, `adventure_profiles`, `customer_adventure_profiles`, `recommendation_rules`, `recommendations`.
- **Plan Anual & Bucket List:** `adventure_year_plans`, `adventure_plan_items`, `bucket_lists`, `bucket_list_items`.
- **Historia, Cápsula & Coaching:** `time_capsules`, `time_capsule_assets`, `confidence_assessments` (separada de `assessments` de instructores), `learning_progress_events`, `video_annotations`, `video_coaching_reports`, `adventure_chapters`, `memory_collections`, `render_jobs`, `render_templates`, `adventure_wrapped_reports`.
- **Reservas Colaborativas (Extiende `bookings`):** `group_bookings`, `group_invites`, `group_participants`.
- **Demanda & Expansión:** `demand_requests`, `demand_clusters`, `expansion_opportunities`, `city_collections`, `destination_stamps`.
- **Misiones & Wallet (Ledger sin saldo negativo):** `achievement_definitions`, `achievement_events`, `customer_missions`, `reward_transactions`, `wallet_entries`.
- **Aliados, Corporate & Simulador:** `partner_accounts`, `partner_referrals`, `partner_commissions`, `corporate_accounts`, `corporate_proposals`, `commercial_simulations`, `simulation_results`, `occupancy_opportunities`, `adventure_drops`, `customer_segments`, `campaign_versions`, `support_cases`, `ai_actions`, `ai_usage_records`, `notification_preferences`.
