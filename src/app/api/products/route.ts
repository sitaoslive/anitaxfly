import { NextRequest, NextResponse } from "next/server";
import {
  INITIAL_LIVE_PRODUCTS,
  LiveBrandProduct,
} from "@/lib/data/live-platform-store";

/* =========================================================================
   BRAND PRODUCTS & MARKETPLACE STOREFRONT API (GET / POST / PATCH / DELETE)
   Products created in Brand OS (/brand/dashboard) immediately sell on
   /shop, /explore, and the Client App (/app).
   ========================================================================= */

let serverProducts: LiveBrandProduct[] = [...INITIAL_LIVE_PRODUCTS];

export async function GET(req: NextRequest) {
  const category = req.nextUrl.searchParams.get("category");
  const brandId = req.nextUrl.searchParams.get("brandId");

  const filtered = serverProducts.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (brandId && brandId !== "all" && p.brandId !== brandId) return false;
    return true;
  });

  return NextResponse.json({
    total: filtered.length,
    products: filtered,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      brandId,
      brandName,
      title,
      category,
      priceCop,
      stock,
      variants,
      shippingInfo,
      commissionPct,
      imageUrl,
      description,
      isSponsored,
    } = body;

    if (!title || !priceCop || Number(priceCop) <= 0) {
      return NextResponse.json(
        { error: "Nombre del producto y precio válido (COP) son obligatorios." },
        { status: 400 }
      );
    }

    const numericPrice = Math.round(Number(priceCop));
    const newProduct: LiveBrandProduct = {
      id: `prod-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      brandId: brandId || "brand-re",
      brandName: brandName || "Marca Oficial Ride or Fly",
      title: String(title).trim(),
      category: category || "accesorios_moto",
      priceCop: numericPrice,
      clubPriceCop: Math.round(numericPrice * 0.85),
      stock: Math.max(0, Number(stock ?? 10)),
      variants: String(variants || "Única / S, M, L"),
      shippingInfo: String(shippingInfo || "Envío nacional 24-48h garantizado"),
      commissionPct: Number(commissionPct ?? 12),
      imageUrl:
        imageUrl ||
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80",
      description: String(description || "Producto oficial verificado en Ride or Fly Marketplace."),
      isSponsored: Boolean(isSponsored),
      status: "published",
      createdAt: new Date().toISOString(),
    };

    serverProducts = [newProduct, ...serverProducts];

    return NextResponse.json({
      success: true,
      message: `"${newProduct.title}" publicado en la Tienda (/shop), Marketplace (/explore) y App del Cliente (/app).`,
      product: newProduct,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Error publicando producto", details: error?.message },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: "ID de producto requerido." }, { status: 400 });
    }

    let updated: LiveBrandProduct | null = null;
    serverProducts = serverProducts.map((p) => {
      if (p.id !== id) return p;
      const nextPrice = updates.priceCop ? Math.round(Number(updates.priceCop)) : p.priceCop;
      const nextProd: LiveBrandProduct = {
        ...p,
        ...updates,
        priceCop: nextPrice,
        clubPriceCop: Math.round(nextPrice * 0.85),
      };
      updated = nextProd;
      return nextProd;
    });

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    return NextResponse.json({ error: "Error actualizando producto", details: error?.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "ID requerido." }, { status: 400 });
  }
  serverProducts = serverProducts.filter((p) => p.id !== id);
  return NextResponse.json({ success: true, deletedId: id });
}
