import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PrototypeToolbar } from "@/components/design-system/PrototypeToolbar";

export const metadata: Metadata = {
  title: "Ride or Fly · Cero a Cien Academy × XKY FLY",
  description:
    "Ecosistema digital de experiencias de motociclismo Cero a Cien Academy y vuelos tándem en parapente XKY FLY, por Dra. Anita Ruiz O.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Ride or Fly",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1116",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#0a1116] text-[#F7F9FA] antialiased selection:bg-[#F2C894] selection:text-[#0a1116]">
        {children}
        <PrototypeToolbar />
      </body>
    </html>
  );
}
