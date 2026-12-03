import React from "react";
import { notFound } from "next/navigation";
import { createDemoDistributionOS } from "@/lib/domain/partner-distribution-os";
import { PartnerStorefrontView } from "@/components/storefront/PartnerStorefrontView";

export default async function EnglishPartnerStorefrontPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const os = createDemoDistributionOS();
  const kit = os.getKitBySlug(slug) ?? os.listAllKits()[0];
  if (!kit || kit.storefront.publicationStatus === "suspended") {
    notFound();
  }
  return <PartnerStorefrontView kit={kit} initialLocale="en" />;
}
