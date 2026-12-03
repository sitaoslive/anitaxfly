import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { PrototypeToolbar } from "@/components/design-system/PrototypeToolbar";
import { I18nProvider } from "@/lib/i18n/I18nProvider";
import { normalizeLocale } from "@/lib/i18n/locale-detector";

export const metadata: Metadata = {
  title: "Fly or Ride · Cero a Cien Academy × XKY FLY",
  description:
    "International adventure marketplace for motorcycle training (Cero a Cien Academy) and tandem paragliding (XKY FLY), by Dra. Anita Ruiz O.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Fly or Ride",
    statusBarStyle: "black-translucent",
  },
  alternates: {
    canonical: "https://anitaxfly-phi.vercel.app",
    languages: {
      en: "https://anitaxfly-phi.vercel.app/en",
      es: "https://anitaxfly-phi.vercel.app/es",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1116",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const initialLocale =
    normalizeLocale(cookieStore.get("rof_locale_explicit")?.value) ||
    normalizeLocale(cookieStore.get("rof_locale")?.value) ||
    "es";

  return (
    <html lang={initialLocale}>
      <body className="min-h-screen bg-[#0a1116] text-[#F7F9FA] antialiased selection:bg-[#F2C894] selection:text-[#0a1116]">
        <I18nProvider initialLocale={initialLocale}>
          {children}
          <PrototypeToolbar />
        </I18nProvider>
      </body>
    </html>
  );
}
