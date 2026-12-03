/**
 * FLY OR RIDE — BILINGUAL WHATSAPP TEMPLATE REGISTRY (EN / ES)
 * Implements Master Prompt 18 Section 33 (20 Official Templates).
 * Outside 24h free-form windows, only approved UTILITY/MARKETING templates are used.
 * Never transmits sensitive health records or confidential documents.
 */

export interface WhatsAppTemplateSpec {
  id: string;
  key: string;
  category: "UTILITY" | "MARKETING";
  approvalStatus: "spec_ready_for_meta_submission" | "approved";
  es: string;
  en: string;
}

export const WHATSAPP_TEMPLATES_REGISTRY: WhatsAppTemplateSpec[] = [
  {
    id: "wa-tpl-01",
    key: "booking_confirmed",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "¡Hola {{1}}! Tu reserva {{2}} en {{3}} está confirmada para el {{4}}. Tu pase QR seguro: {{5}}",
    en: "Hi {{1}}! Your booking {{2}} at {{3}} is confirmed for {{4}}. Your secure QR pass: {{5}}",
  },
  {
    id: "wa-tpl-02",
    key: "upcoming_booking_reminder",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Recordatorio Fly or Ride: mañana es tu aventura {{1}} a las {{2}}. Punto de encuentro: {{3}}.",
    en: "Fly or Ride reminder: your adventure {{1}} is tomorrow at {{2}}. Meeting point: {{3}}.",
  },
  {
    id: "wa-tpl-03",
    key: "participant_requirements_pending",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Hola {{1}}, para finalizar tu check-in de {{2}}, completa tu ficha privada de seguridad aquí: {{3}}",
    en: "Hi {{1}}, to complete your check-in for {{2}}, please fill out your private safety pass here: {{3}}",
  },
  {
    id: "wa-tpl-04",
    key: "booking_rescheduled",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Tu reserva {{1}} ha sido reprogramada sin costo para el {{2}}. Tu nuevo pase QR sigue activo.",
    en: "Your booking {{1}} has been rescheduled at no extra cost to {{2}}. Your QR pass remains active.",
  },
  {
    id: "wa-tpl-05",
    key: "operational_weather_change",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Aviso operativo en {{1}}: el piloto al mando pausó despegues por clima. Elige nueva fecha sin costo: {{2}}",
    en: "Operational notice at {{1}}: the pilot in command paused takeoffs due to weather. Rebook free here: {{2}}",
  },
  {
    id: "wa-tpl-06",
    key: "booking_cancelled",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Confirmamos la cancelación de tu reserva {{1}}. Consulta el detalle en tu Adventure Passport: {{2}}",
    en: "We confirm the cancellation of booking {{1}}. View details in your Adventure Passport: {{2}}",
  },
  {
    id: "wa-tpl-07",
    key: "refund_status",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Actualización de reembolso ({{1}}): estado {{2}} por {{3}}. Referencia: {{4}}.",
    en: "Refund update ({{1}}): status {{2}} for {{3}}. Reference: {{4}}.",
  },
  {
    id: "wa-tpl-08",
    key: "provider_invitation",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Hola {{1}}, Anita te invitó a unirte a Fly or Ride como {{2}}. Activa tu portal aquí (válido 72h): {{3}}",
    en: "Hi {{1}}, Anita invited you to join Fly or Ride as {{2}}. Activate your portal here (valid 72h): {{3}}",
  },
  {
    id: "wa-tpl-09",
    key: "provider_onboarding_update",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Estado de tu registro en Fly or Ride: {{1}}. Revisa tus siguientes pasos aquí: {{2}}",
    en: "Your Fly or Ride onboarding status: {{1}}. Review your next steps here: {{2}}",
  },
  {
    id: "wa-tpl-10",
    key: "brand_invitation",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Hola {{1}}, invita a tu marca {{2}} a abrir su tienda oficial en Fly or Ride aquí: {{3}}",
    en: "Hi {{1}}, open your official {{2}} storefront on Fly or Ride here: {{3}}",
  },
  {
    id: "wa-tpl-11",
    key: "membership_activated",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "¡Bienvenido a Fly or Ride Club, {{1}}! Tu 15% OFF automático ya está activo en tu Passport.",
    en: "Welcome to Fly or Ride Club, {{1}}! Your automatic 15% OFF is now active in your Passport.",
  },
  {
    id: "wa-tpl-12",
    key: "membership_renewal",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Tu membresía Fly or Ride Club se renovará el {{1}}. Administra tu plan en: {{2}}",
    en: "Your Fly or Ride Club membership renews on {{1}}. Manage your plan at: {{2}}",
  },
  {
    id: "wa-tpl-13",
    key: "failed_billing",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "No pudimos procesar el cobro de tu membresía {{1}}. Actualiza tu método de pago aquí: {{2}}",
    en: "We couldn't process your {{1}} membership payment. Update your payment method here: {{2}}",
  },
  {
    id: "wa-tpl-14",
    key: "product_shipment",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "¡Tu pedido {{1}} fue despachado! Guía de rastreo: {{2}}. Seguimiento en tu Passport: {{3}}",
    en: "Your order {{1}} has shipped! Tracking number: {{2}}. Track it in your Passport: {{3}}",
  },
  {
    id: "wa-tpl-15",
    key: "product_delivery",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Tu pedido {{1}} fue entregado. ¡Disfruta tu equipamiento y comparte tu experiencia!",
    en: "Your order {{1}} has been delivered. Enjoy your gear and share your experience!",
  },
  {
    id: "wa-tpl-16",
    key: "commercial_meeting_confirmed",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Reunión comercial confirmada con Fly or Ride para el {{1}} ({{2}}). Enlace: {{3}}",
    en: "Commercial meeting confirmed with Fly or Ride for {{1}} ({{2}}). Link: {{3}}",
  },
  {
    id: "wa-tpl-17",
    key: "last_minute_promotion",
    category: "MARKETING",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Cupos de última hora en {{1}}: {{2}} con beneficio aprobado {{3}}. Reserva aquí: {{4}}",
    en: "Last-minute spots in {{1}}: {{2}} with approved offer {{3}}. Book here: {{4}}",
  },
  {
    id: "wa-tpl-18",
    key: "member_discount",
    category: "MARKETING",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Beneficio Club en {{1}}: ahorra {{2}} en tu próxima aventura o equipo oficial: {{3}}",
    en: "Club perk at {{1}}: save {{2}} on your next adventure or official gear: {{3}}",
  },
  {
    id: "wa-tpl-19",
    key: "equipment_offer",
    category: "MARKETING",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Nuevo lanzamiento de {{1}}: {{2}} disponible en la Tienda Oficial Fly or Ride: {{3}}",
    en: "New release from {{1}}: {{2}} available now in the Fly or Ride Official Shop: {{3}}",
  },
  {
    id: "wa-tpl-20",
    key: "sponsor_campaign_update",
    category: "UTILITY",
    approvalStatus: "spec_ready_for_meta_submission",
    es: "Actualización Sponsor OS para {{1}}: tu campaña {{2}} está {{3}}. Ver reporte: {{4}}",
    en: "Sponsor OS update for {{1}}: your campaign {{2}} is {{3}}. View report: {{4}}",
  },
];
