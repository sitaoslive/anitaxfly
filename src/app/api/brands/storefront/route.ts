import { NextRequest, NextResponse } from "next/server";
import {
  BrandDiscountCode,
  BrandStorefrontConfig,
  INITIAL_BRAND_DISCOUNTS,
  INITIAL_BRAND_STOREFRONTS,
} from "@/lib/data/live-platform-store";

let storefrontsStore: BrandStorefrontConfig[] = [...INITIAL_BRAND_STOREFRONTS];
let discountsStore: BrandDiscountCode[] = [...INITIAL_BRAND_DISCOUNTS];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  const brandId = searchParams.get("brandId");
  const code = searchParams.get("code");

  if (code) {
    const found = discountsStore.find(
      (d) => d.active && d.code.toUpperCase() === code.trim().toUpperCase()
    );
    return NextResponse.json({
      valid: Boolean(found),
      discount: found || null,
    });
  }

  let storefronts = [...storefrontsStore];
  let discounts = [...discountsStore];

  if (slug) {
    storefronts = storefronts.filter((s) => s.slug === slug);
  }
  if (brandId) {
    storefronts = storefronts.filter((s) => s.brandId === brandId);
    discounts = discounts.filter((d) => d.brandId === brandId);
  }

  return NextResponse.json({
    storefronts,
    discounts,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Create a new Brand Discount / Promo Code
    if (body.action === "create_discount") {
      const normalizedCode = String(body.code || "")
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9_-]/g, "");

      if (!normalizedCode || !body.value) {
        return NextResponse.json({ error: "Código y valor de descuento son obligatorios." }, { status: 400 });
      }

      const discount: BrandDiscountCode = {
        id: `disc-${Date.now()}`,
        brandId: String(body.brandId || "brand-re"),
        brandName: String(body.brandName || "Marca Aliada"),
        code: normalizedCode,
        type: body.type === "fixed_cop" ? "fixed_cop" : "percent",
        value: Number(body.value),
        minOrderCop: Number(body.minOrderCop || 0),
        active: body.active !== false,
        expiresAt: String(body.expiresAt || "2027-12-31"),
        usageCount: 0,
        description: String(body.description || `Descuento oficial ${normalizedCode}`),
      };

      discountsStore = [discount, ...discountsStore.filter((d) => d.code !== normalizedCode)];
      return NextResponse.json({ ok: true, discount }, { status: 201 });
    }

    // Upsert Brand Storefront customization
    const brandId = String(body.brandId || `brand-${Date.now()}`);
    const existingIdx = storefrontsStore.findIndex(
      (s) => s.brandId === brandId || (body.slug && s.slug === body.slug)
    );
    const baseSlug =
      String(body.slug || body.brandName || brandId)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "marca-oficial";

    const updated: BrandStorefrontConfig = {
      id: existingIdx >= 0 ? storefrontsStore[existingIdx].id : `sf-${brandId}`,
      brandId,
      slug: baseSlug,
      brandName: String(body.brandName || "Marca Oficial"),
      tagline: String(body.tagline || "Tienda Oficial Ride or Fly"),
      story: String(body.story || ""),
      heroBannerUrl: String(body.heroBannerUrl || INITIAL_BRAND_STOREFRONTS[0].heroBannerUrl),
      logoUrl: String(body.logoUrl || INITIAL_BRAND_STOREFRONTS[0].logoUrl),
      accentColor: String(body.accentColor || "#F2C894"),
      announcementBar: String(body.announcementBar || ""),
      shippingPolicy: String(body.shippingPolicy || "Envío nacional 24-48h"),
      returnPolicy: String(body.returnPolicy || "Garantía directa de marca"),
      whatsappSupport: String(body.whatsappSupport || "+57 300 000 0000"),
      whopConnectedAccountId: String(body.whopConnectedAccountId || ""),
      flashSaleActive: Boolean(body.flashSaleActive),
      flashSalePct: Number(body.flashSalePct || 0),
      updatedAt: new Date().toISOString(),
    };

    if (existingIdx >= 0) {
      storefrontsStore[existingIdx] = updated;
    } else {
      storefrontsStore = [updated, ...storefrontsStore];
    }

    return NextResponse.json({ ok: true, storefront: updated });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Error guardando storefront" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, active } = body;
    const idx = discountsStore.findIndex((d) => d.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Cupón no encontrado" }, { status: 404 });
    }
    discountsStore[idx] = { ...discountsStore[idx], active: Boolean(active) };
    return NextResponse.json({ ok: true, discount: discountsStore[idx] });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Error actualizando cupón" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id requerido" }, { status: 400 });
  discountsStore = discountsStore.filter((d) => d.id !== id);
  return NextResponse.json({ ok: true, deletedId: id });
}
