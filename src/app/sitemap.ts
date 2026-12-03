import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anitaxfly-phi.vercel.app";
  const routes = [
    "/",
    "/en",
    "/es",
    "/explore",
    "/en/experiences",
    "/es/experiencias",
    "/en/destinations",
    "/es/destinos",
    "/skyfly",
    "/cero-a-cien",
    "/tours",
    "/shop",
    "/brands",
    "/club",
    "/sponsorships",
    "/advertise",
    "/partners/join",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" || route === "/explore" ? 1.0 : 0.8,
    alternates: {
      languages: {
        en: `${base}/en`,
        es: `${base}/es`,
      },
    },
  }));
}
