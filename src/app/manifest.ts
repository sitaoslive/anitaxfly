import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ride or Fly · Cero a Cien × Skyfly",
    short_name: "Ride or Fly",
    description:
      "Reserva vuelos en parapente, clases de moto, tours multi-día y equipamiento oficial. Tu Adventure Passport & QR Pass en tu bolsillo.",
    start_url: "/app",
    display: "standalone",
    background_color: "#0a1116",
    theme_color: "#0a1116",
    orientation: "portrait-primary",
    categories: ["travel", "sports", "lifestyle", "shopping"],
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
