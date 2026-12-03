import { redirect } from "next/navigation";
import {
  createDemoDistributionOS,
  resolveSafeTargetUrl,
} from "@/lib/domain/partner-distribution-os";

export default async function ReferralRedirectPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const os = createDemoDistributionOS();
  const kit = os.getKitByReferralCode(code);

  if (!kit) {
    redirect("/explore");
  }

  const safeCheck = resolveSafeTargetUrl(
    `${kit.urls.storefrontMain}?ref=${encodeURIComponent(kit.storefront.stableReferralCode)}`
  );
  redirect(safeCheck.normalizedPath);
}
