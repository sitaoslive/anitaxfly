"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Store,
  Search,
  ShoppingBag,
  Shield,
  Truck,
  X,
  Plus,
  Minus,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { Navbar } from "@/components/design-system/Navbar";
import { SponsorShowcaseBanner } from "@/components/public/SponsorShowcaseBanner";
import { formatCop } from "@/lib/domain/types";
import {
  BrandStorefrontConfig,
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

export default function CommercialShopPage() {
  const [products, setProducts] = useState<LiveBrandProduct[]>(INITIAL_LIVE_PRODUCTS);
  const [storefronts, setStorefronts] = useState<BrandStorefrontConfig[]>(INITIAL_BRAND_STOREFRONTS);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const localProds = readClientMirror<LiveBrandProduct[]>(STORAGE_KEYS.products, INITIAL_LIVE_PRODUCTS);
    setProducts(localProds);
    const savedCart = readClientMirror<CartItem[]>(STORAGE_KEYS.cart, []);
    setCart(savedCart);
    const localSfs = readClientMirror<BrandStorefrontConfig[]>(
      STORAGE_KEYS.brandStorefronts,
      INITIAL_BRAND_STOREFRONTS
    );
    setStorefronts(localSfs);

    fetch("/api/brands/storefront")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.storefronts)) {
          const merged = mergeById(d.storefronts, localSfs);
          setStorefronts(merged);
          writeClientMirror(STORAGE_KEYS.brandStorefronts, merged);
        }
      })
      .catch(() => {});

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data.products)) {
          const merged = mergeById(data.products, localProds);
          setProducts(merged);
          writeClientMirror(STORAGE_KEYS.products, merged);
        }
      })
      .catch(() => {});
  }, []);

  const syncCart = (updater: (prev: CartItem[]) => CartItem[]) => {
    setCart((prev) => {
      const next = updater(prev);
      writeClientMirror(STORAGE_KEYS.cart, next);
      return next;
    });
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (p.status !== "published") return false;
      const catMatch = selectedCategory === "all" || p.category === selectedCategory;
      const searchMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [products, selectedCategory, search]);

  const addToCart = (product: LiveBrandProduct) => {
    syncCart((prev) => {
      const exists = prev.find((c) => c.product.id === product.id);
      if (exists) {
        return prev.map((c) => (c.product.id === product.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { product, qty: 1 }];
    });
    setToast(`"${product.title}" agregado al carrito.`);
    setTimeout(() => setToast(null), 2500);
  };

  const updateCartQty = (productId: string, delta: number) => {
    syncCart((prev) =>
      prev
        .map((c) => (c.product.id === productId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const cartCount = cart.reduce((acc, c) => acc + c.qty, 0);
  const cartTotal = cart.reduce((acc, c) => acc + c.product.priceCop * c.qty, 0);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Tienda Oficial Ride or Fly · Catálogo en vivo conectado a Brand OS (/brand/dashboard)." />
      <Navbar variant="ecosystem" />

      {toast && (
        <div className="fixed top-20 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-4 py-2.5 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0f1b22] py-12 px-6">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
              Equipamiento Oficial & Marcas Aliadas
            </span>
            <h1 className="text-3xl md:text-5xl font-bold font-serif text-white">
              TIENDA OFICIAL RIDE OR FLY
            </h1>
            <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
              Cascos certificados ECE, chaquetas, guantes, equipo de parapente y cámaras publicadas directamente por nuestras marcas verificadas.
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-gray-400 pt-1">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-emerald-400" /> Garantía Directa de Marca
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#60BEDA]" /> Envío Seguro Nacional
              </span>
              <span className="flex items-center gap-1.5 text-[#F2C894]">
                <Sparkles className="w-4 h-4" /> 15% OFF Automático con Ride or Fly Club
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            <Link
              href="/brand/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F2C894] px-5 py-2.5 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
            >
              <Store className="w-4 h-4" /> ¿Eres Marca? Publicar Producto →
            </Link>
            <Link
              href="/explore"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Ver Marketplace Completo (/explore)
            </Link>
          </div>
        </div>
      </section>

      {/* Filter & Cart Bar */}
      <div className="sticky top-[57px] z-30 border-b border-white/10 bg-[#0a1116]/95 backdrop-blur-md px-6 py-4">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            {[
              { id: "all", label: "Todo" },
              { id: "cascos", label: "Cascos" },
              { id: "chaquetas", label: "Chaquetas" },
              { id: "guantes", label: "Guantes" },
              { id: "accesorios_moto", label: "Accesorios Moto" },
              { id: "equipo_parapente", label: "Parapente" },
              { id: "camaras", label: "Cámaras" },
              { id: "merch", label: "Merch" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#F2C894] text-[#0a1116]"
                    : "bg-[#0f1b22] text-gray-300 border border-white/10 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-56">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar producto o marca..."
                className="w-full rounded-full bg-[#0f1b22] border border-white/15 pl-8 pr-3 py-2 text-xs text-white focus:border-[#F2C894] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded-full bg-[#178FAF] hover:bg-[#1ba4ca] px-4 py-2 font-bold text-white flex items-center gap-2 shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Carrito ({cartCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        <SponsorShowcaseBanner contextLabel="Official Brand Store" />

        {/* Official Brand Storefronts Quick Strip */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-widest text-[10px] font-bold text-[#60BEDA]">
              TIENDAS OFICIALES POR MARCA (CON CUPONES &amp; FLASH SALES)
            </span>
            <Link href="/brands" className="text-[#F2C894] font-bold hover:underline">
              Ver Todas las Marcas →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {storefronts.map((sf) => (
              <Link
                key={sf.id}
                href={`/brands/${sf.slug}`}
                className="rounded-2xl border border-white/10 bg-[#0f1b22] p-4 flex items-center gap-3 hover:border-[#F2C894]/50 transition group"
              >
                <img
                  src={sf.logoUrl}
                  alt={sf.brandName}
                  className="w-12 h-12 rounded-xl object-cover border shrink-0"
                  style={{ borderColor: sf.accentColor }}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-white truncate group-hover:text-[#F2C894] transition">
                      {sf.brandName}
                    </p>
                    {sf.flashSaleActive && sf.flashSalePct > 0 && (
                      <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] font-extrabold text-white shrink-0">
                        -{sf.flashSalePct}%
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-400 truncate">{sf.tagline}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#F2C894] shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl text-xs hover:border-[#F2C894]/40 transition"
            >
              <div>
                <div className="relative h-48 w-full">
                  <img src={prod.imageUrl} alt={prod.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-bold text-[#60BEDA] uppercase">
                    {prod.brandName}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
                    Stock: {prod.stock}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-base text-white font-serif">{prod.title}</h3>
                  <p className="text-gray-400 text-[11px] line-clamp-2 leading-relaxed">{prod.description}</p>
                  <p className="text-[10px] text-gray-500">Tallas/Variantes: {prod.variants} · {prod.shippingInfo}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] text-gray-400 block">Precio Oficial</span>
                  <span className="font-mono font-bold text-base text-[#F2C894]">{formatCop(prod.priceCop)}</span>
                  <span className="block text-[10px] text-emerald-300 font-mono">Club: {formatCop(prod.clubPriceCop)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(prod)}
                  className="rounded-full bg-[#F2C894] hover:bg-white text-[#0a1116] px-4 py-2.5 font-extrabold transition"
                >
                  + Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#0f1b22] border-l border-white/15 h-full p-6 flex flex-col justify-between text-xs shadow-2xl">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-bold font-serif text-white">Tu Carrito Multiproveedor ({cartCount})</h3>
                <button type="button" onClick={() => setCartOpen(false)} className="text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cart.length === 0 ? (
                <p className="text-gray-400 py-10 text-center">Tu carrito está vacío. Agrega productos de nuestras marcas oficiales.</p>
              ) : (
                cart.map((c) => (
                  <div key={c.product.id} className="rounded-2xl bg-black/40 border border-white/10 p-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-white truncate">{c.product.title}</p>
                      <p className="text-[10px] text-[#60BEDA]">{c.product.brandName}</p>
                      <p className="font-mono text-[#F2C894] font-bold mt-1">{formatCop(c.product.priceCop * c.qty)}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button type="button" onClick={() => updateCartQty(c.product.id, -1)} className="p-1 rounded bg-white/10 text-white">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono font-bold px-2">{c.qty}</span>
                      <button type="button" onClick={() => updateCartQty(c.product.id, 1)} className="p-1 rounded bg-white/10 text-white">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between text-sm font-bold">
                <span className="text-gray-300">Total Estimado:</span>
                <span className="font-mono text-[#F2C894]">{formatCop(cartTotal)}</span>
              </div>
              <Link
                href="/checkout?mode=shop"
                className="w-full rounded-full bg-[#F2C894] py-3 font-extrabold text-[#0a1116] hover:bg-white transition flex items-center justify-center gap-2"
              >
                Ir a Checkout Wompi <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
