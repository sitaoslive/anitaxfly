import React from "react";
import { notFound } from "next/navigation";
import { FLYING_SITES_DEMO } from "@/lib/data/demo-catalog";
import { FlyingSiteDetailView } from "@/components/public/FlyingSiteDetailView";

export function generateStaticParams() {
  return FLYING_SITES_DEMO.map((site) => ({ slug: site.slug }));
}

export default async function FlyingSitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = FLYING_SITES_DEMO.find((s) => s.slug === slug);
  if (!site) notFound();

  return <FlyingSiteDetailView site={site} />;
}
