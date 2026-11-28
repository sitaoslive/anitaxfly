import React from "react";
import { notFound } from "next/navigation";
import { EXPERIENCES_CATALOG } from "@/lib/data/demo-catalog";
import { ExperienceDetailView } from "@/components/public/ExperienceDetailView";

export function generateStaticParams() {
  return EXPERIENCES_CATALOG.map((exp) => ({ slug: exp.slug }));
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experience = EXPERIENCES_CATALOG.find((e) => e.slug === slug);
  if (!experience) notFound();

  return <ExperienceDetailView experience={experience} />;
}
