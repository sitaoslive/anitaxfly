# EVENT REGISTRY — ARQUITECTURA ORIENTADA A EVENTOS

Todos los módulos publican eventos en `outbox_events` dentro de la misma transacción de PostgreSQL que muta el estado de negocio. `n8n` consume estos eventos de manera idempotente y **nunca** actúa como fuente de verdad de reservas o pagos.

## Esquema Común de Evento
```json
{
  "event_id": "uuid",
  "event_type": "adventure.dna.completed",
  "schema_version": "1.0",
  "correlation_id": "uuid",
  "aggregate_id": "uuid",
  "occurred_at": "ISO-8601",
  "actor": { "role": "customer", "id": "uuid" },
  "source": "adventure-os-core",
  "payload": {}
}
```

## Catálogo de Eventos del Ecosistema

| Evento | Productor | Consumidores / Workflows |
|---|---|---|
| `customer.profile.completed` | Auth / Passport | `WF-039`, CRM sync |
| `adventure.dna.completed` | Adventure DNA | `WF-046`, Recommendation Engine |
| `adventure.year.created` | My Adventure Year | `WF-047`, Smart Occupancy |
| `bucketlist.item.added` | Bucket List | `WF-048`, Demand Intelligence |
| `time_capsule.created` / `unlocked` | Time Capsule | `WF-049`, `WF-050` |
| `booking.created` / `paid` / `confirmed` / `completed` / `cancelled` / `rescheduled` | Booking Engine | `WF-001`..`WF-011`, `WF-070`, `WF-074` |
| `group.invite.created` / `group.participant.paid` / `group.confirmed` / `group.expired` | Adventure Together | `WF-057`..`WF-061` |
| `resource.released` | Booking / Cancellation | `WF-074` (Empty Seat Rescue) |
| `pilot.assigned` | Eligibility Engine | `WF-006`, `WF-007` |
| `operation.suspended` / `weather.review.requested` | Safety / Voladeros | `WF-008`, `WF-009`, `WF-071`, `WF-072` |
| `media.uploaded` / `media.render.completed` / `media.render.failed` | Media Pipeline | `WF-040`, `WF-053`..`WF-055` |
| `achievement.unlocked` / `mission.completed` | Quests Engine | `WF-065`, `WF-066` |
| `demand.threshold.reached` | Adventure On Demand | `WF-062`..`WF-064` |
| `partner.referral.converted` | Partner Network | `WF-078`..`WF-081` |
| `consent.withdrawn` | Privacy Center | `WF-099` (corte inmediato de envíos) |
