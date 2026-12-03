"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Shield,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Truck,
  MessageCircle,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { Navbar } from "@/components/design-system/Navbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import { formatCop } from "@/lib/domain/types";
import {
  BrandDiscountCode,
  BrandStorefrontConfig,
  INITIAL_BRAND_DISCOUNTS,
  INITIAL_BRAND_STOREFRONTS,
  INITIAL_LIVE_PRODUCTS,
  LiveBrandProduct,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

interface CartItem {
  product: LiveBrandProduct;
  qty: number;
}

export default function PublicBrandStorefrontPage() {
  const params = useParams();
  const slug = String(params?.slug || "royal-enfield-colombia");

  const [storefront, setStorefront] = useState<BrandStorefrontConfig>(
    INITIAL_BRAND_STOREFRONTS.find((s) => s.slug === slug) || INITIAL_BRAND_STOREFRONTS[0]
  );
  const [products, setProducts] = useState<LiveBrandProduct[]>(INITIAL_LIVE_PRODUCTS);
  const [discounts, setDiscounts] = useState<BrandDiscountCode[]>(INITIAL_BRAND_DISCOUNTS);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const localSfs = readClientMirror<BrandStorefrontConfig[]>(
      STORAGE_KEYS.brandStorefronts,
      INITIAL_BRAND_STOREFRONTS
    );
    const localDiscs = readClientMirror<BrandDiscountCode[]>(
      STORAGE_KEYS.brandDiscounts,
      INITIAL_BRAND_DISCOUNTS
    );
    const localProds = readClientMirror<LiveBrandProduct[]>(
      STORAGE_KEYS.products,
      INITIAL_LIVE_PRODUCTS
    );

    const matchedSf = localSfs.find((s) => s.slug === slug || s.brandId === slug) || localSfs[0];
    if (matchedSf) setStorefront(matchedSf);
    setDiscounts(localDiscs);
    setProducts(localProds);

    fetch("/api/brands/storefront")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.storefronts)) {
          const merged = mergeById(d.storefronts, localSfs);
          writeClientMirror(STORAGE_KEYS.brandStorefronts, merged);
          const found = merged.find((s) => s.slug === slug || s.brandId === slug);
          if (found) setStorefront(found);
        }
        if (Array.isArray(d.discounts)) {
          const mergedDiscs = mergeById(d.discounts, localDiscs);
          writeClientMirror(STORAGE_KEYS.brandDiscounts, mergedDiscs);
          setDiscounts(mergedDiscs);
        }
      })
      .catch(() => {});

    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products)) {
          const mergedProds = mergeById(d.products, localProds);
          writeClientMirror(STORAGE_KEYS.products, mergedProds);
          setProducts(mergedProds);
        }
      })
      .catch(() => {});
  }, [slug]);

  const brandProducts = products.filter(
    (p) =>
      p.status === "published" &&
      (p.brandId === storefront.brandId ||
        p.brandName.toLowerCase().includes(storefront.brandName.toLowerCase().split(" ")[0]))
  );

  const displayedProducts = brandProducts.length > 0 ? brandProducts : products.filter((p) => p.status === "published");

  const activeBrandDiscounts = discounts.filter(
    (d) => d.active && (d.brandId === storefront.brandId || d.brandName === storefront.brandName)
  );

  const handleAddToCart = (prod: LiveBrandProduct) => {
    const current = readClientMirror<CartItem[]>(STORAGE_KEYS.cart, []);
    const exists = current.find((c) => c.product.id === prod.id);
    const next = exists
      ? current.map((c) => (c.product.id === prod.id ? { ...c, qty: c.qty + 1 } : c))
      : [...current, { product: prod, qty: 1 }];
    writeClientMirror(STORAGE_KEYS.cart, next);
    setToast(`"${prod.title}" agregado al carrito. Ve a /checkout para aplicar cupones.`);
    setTimeout(() => setToast(null), 3500);
  };

  const handleCopyCoupon = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setToast(`Cupón ${code} copiado. Pégalo en /checkout para obtener el descuento.`);
    setTimeout(() => {
      setCopiedCode(null);
      setToast(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context={`Tienda Oficial ${storefront.brandName} · Personalizada en vivo desde Brand OS (/brand/dashboard).`} />
      <Navbar variant="ecosystem" />

      {toast && (
        <div className="fixed top-20 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2 max-w-md">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Announcement Bar */}
      {storefront.announcementBar && (
        <div
          className="px-4 py-2 text-center text-xs font-extrabold text-[#0a1116]"
          style={{ backgroundColor: storefront.accentColor || "#F2C894" }}
        >
          {storefront.announcementBar}
        </div>
      )}

      {/* Custom Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${storefront.heroBannerUrl}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1116] via-[#0a1116]/75 to-[#0a1116]/40" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 rounded-full bg-black/50 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-white/15"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Todas las Marcas
            </Link>
            <Link
              href="/brand/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-bold text-[#F2C894] hover:bg-white/20"
            >
              <Store className="w-3.5 h-3.5" /> Editar esta Tienda (Brand OS)
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <img
                src={storefront.logoUrl}
                alt={storefront.brandName}
                className="w-20 h-20 rounded-2xl object-cover border-2 shadow-xl shrink-0"
                style={{ borderColor: storefront.accentColor || "#F2C894" }}
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#0a1116]"
                    style={{ backgroundColor: storefront.accentColor || "#F2C894" }}
                  >
                    Tienda Oficial Verificada
                  </span>
                  {storefront.flashSaleActive && storefront.flashSalePct > 0 && (
                    <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white animate-pulse">
                      ⚡ FLASH SALE -{storefront.flashSalePct}%
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-5xl font-bold font-serif text-white">
                  {storefront.brandName}
                </h1>
                <p className="text-sm font-semibold" style={{ color: storefront.accentColor || "#F2C894" }}>
                  {storefront.tagline}
                </p>
                <p className="text-xs text-gray-300 leading-relaxed">{storefront.story}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href="/checkout?mode=shop"
                className="rounded-full px-5 py-2.5 text-xs font-extrabold text-[#0a1116] inline-flex items-center gap-1.5 shadow-lg hover:opacity-90"
                style={{ backgroundColor: storefront.accentColor || "#F2C894" }}
              >
                <ShoppingBag className="w-4 h-4" /> Ir al Checkout
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-white/20 bg-black/40 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10"
              >
                Ver Tienda General
              </Link>
            </div>
          </div>

          {/* Policies Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2">
            <div className="rounded-2xl bg-black/50 border border-white/10 p-3.5 flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#60BEDA] shrink-0" />
              <span className="text-gray-200">{storefront.shippingPolicy}</span>
            </div>
            <div className="rounded-2xl bg-black/50 border border-white/10 p-3.5 flex items-center gap-2.5">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-gray-200">{storefront.returnPolicy}</span>
            </div>
            <div className="rounded-2xl bg-black/50 border border-white/10 p-3.5 flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#F2C894] shrink-0" />
              <span className="text-gray-200">Soporte Marca: <strong>{storefront.whatsappSupport}</strong></span>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        {/* Active Brand Discount Coupons */}
        {activeBrandDiscounts.length > 0 && (
          <section className="rounded-3xl border border-emerald-500/30 bg-[#0f1b22] p-5 space-y-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-300 font-bold">
              <Tag className="w-4 h-4" />
              <span>Cupones &amp; Descuentos Activos de {storefront.brandName}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeBrandDiscounts.map((disc) => (
                <div
                  key={disc.id}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-0.5 font-mono font-extrabold text-emerald-300">
                        {disc.code}
                      </span>
                      <span className="font-bold text-white">
                        {disc.type === "percent" ? `${disc.value}% OFF` : `${formatCop(disc.value)} OFF`}
                      </span>
                    </div>
                    <p className="text-gray-400 text-[11px] mt-1">
                      {disc.description} · Compra mínima: {formatCop(disc.minOrderCop)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCoupon(disc.code)}
                    className="rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 font-bold text-white inline-flex items-center gap-1 shrink-0"
                  >
                    {copiedCode === disc.code ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedCode === disc.code ? "Copiado" : "Copiar"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Brand Products Catalog */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-serif text-white">
              Catálogo Oficial ({displayedProducts.length} productos)
            </h2>
            <span className="text-xs text-emerald-300 inline-flex items-center gap-1 font-bold">
              <Sparkles className="w-3.5 h-3.5" /> Acumulable con 15% OFF Ride or Fly Club
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
            {displayedProducts.map((prod) => {
              const flashDiscountedCop =
                storefront.flashSaleActive && storefront.flashSalePct > 0
                  ? Math.round(prod.priceCop * (1 - storefront.flashSalePct / 100))
                  : prod.priceCop;
              return (
                <div
                  key={prod.id}
                  className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="relative h-48 w-full">
                      <img src={prod.imageUrl} alt={prod.title} className="w-full h-full object-cover" />
                      {storefront.flashSaleActive && storefront.flashSalePct > 0 && (
                        <span className="absolute top-3 left-3 rounded-full bg-rose-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          -{storefront.flashSalePct}% FLASH
                        </span>
                      )}
                      <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                        Stock: {prod.stock}
                      </span>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <h3 className="font-bold text-base font-serif text-white">{prod.title}</h3>
                      <p className="text-[11px] text-gray-400 line-clamp-2">{prod.description}</p>
                      <p className="text-[10px] text-gray-500">Variantes: {prod.variants}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                    <div>
                      {storefront.flashSaleActive && storefront.flashSalePct > 0 && (
                        <span className="text-[10px] text-gray-500 line-through block font-mono">
                          {formatCop(prod.priceCop)}
                        </span>
                      )}
                      <span
                        className="font-mono font-bold text-base block"
                        style={{ color: storefront.accentColor || "#F2C894" }}
                      >
                        {formatCop(flashDiscountedCop)}
                      </span>
                      <span className="text-[10px] text-emerald-300 font-mono">
                        Club: {formatCop(prod.clubPriceCop)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(prod)}
                      className="rounded-full px-4 py-2 font-extrabold text-[#0a1116] hover:opacity-90 transition"
                      style={{ backgroundColor: storefront.accentColor || "#F2C894" }}
                    >
                      + Agregar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <SponsorShowcaseBanner contextLabel={`Tienda Oficial ${storefront.brandName}`} />
      </main>
    </div>
  );
}
