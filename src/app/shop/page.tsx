"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Store,
  Search,
  Filter,
  CheckCircle2,
  ShoppingBag,
  Shield,
  Star,
  Sparkles,
  ArrowRight,
  Truck,
  RotateCcw,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { DEMO_COMMERCIAL_PRODUCTS, DEMO_BRANDS } from "@/lib/domain/commercial-ecosystem";
import { formatCop } from "@/lib/domain/types";

export default function CommercialShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [cartCount, setCartCount] = useState<number>(0);

  const filteredProducts = DEMO_COMMERCIAL_PRODUCTS.filter((p) => {
    return selectedCategory === "all" || p.category === selectedCategory;
  });

  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
    alert("Producto agregado al carrito multiproveedor con desglose transparente.");
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Official Stores & Commerce Economy · Equipamiento Homologado, Accesorios y Tiendas Oficiales." />

      {/* Hero Cinematográfico de la Tienda */}
      <section className="relative overflow-hidden border-b border-white/10 bg-topo-dark py-14 px-6">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <span className="rounded-full bg-[#DCCA8C]/20 border border-[#DCCA8C]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#DCCA8C]">
            Equipamiento Homologado ECE & FAI
          </span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif">
            TIENDA OFICIAL DE AVENTURA
          </h1>
          <p className="text-xs md:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Cascos certificados, chaquetas con protecciones, velas y accesorios directos de fabricantes y distribuidores autorizados en Colombia.
          </p>

          <div className="flex justify-center gap-6 text-xs text-gray-400 pt-2">
            <span className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-emerald-400" /> Garantía Directa de Fábrica
            </span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#60BEDA]" /> Envíos Seguros a Todo el País
            </span>
          </div>
        </div>
      </section>

      {/* Barra de Filtros de Categoría */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0f1b22]/90 backdrop-blur-md px-6 py-4">
        <div className="mx-auto max-w-5xl flex items-center justify-between gap-4 text-xs overflow-x-auto pb-1 md:pb-0">
          <div className="flex gap-2">
            {[
              { id: "all", label: "Todo el Catálogo" },
              { id: "cascos", label: "Cascos" },
              { id: "guantes", label: "Guantes" },
              { id: "accesorios_moto", label: "Accesorios Moto" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-bold transition whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#F2C894] text-[#0a1116] shadow"
                    : "bg-black/40 text-gray-300 hover:text-white border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/checkout"
              className="relative p-2 rounded-full bg-white/10 hover:bg-white/20 flex items-center gap-1.5 px-3"
            >
              <ShoppingBag className="w-4 h-4 text-white" />
              <span className="text-xs font-bold text-white hidden sm:inline">Checkout</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#F2C894] text-[#0a1116] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Grid de Productos */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col justify-between shadow-xl text-xs space-y-3 p-4 hover:border-white/20 transition"
            >
              <div className="relative h-44 w-full rounded-2xl overflow-hidden">
                <img
                  src={prod.imageUrl}
                  alt={prod.title}
                  className="w-full h-full object-cover"
                />
                {prod.isSponsored && (
                  <div className="absolute top-2 left-2">
                    <span className="rounded-full bg-black/60 backdrop-blur-md px-2 py-0.5 text-[9px] font-bold text-[#F2C894] uppercase tracking-wider">
                      Patrocinado
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#60BEDA]">
                  {prod.brandName}
                </span>
                <h3 className="font-bold text-sm text-white font-serif">{prod.title}</h3>
                <p className="text-gray-400 text-[11px] line-clamp-2 leading-relaxed">
                  {prod.description}
                </p>
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-gray-500 block">Precio Oficial</span>
                  <span className="font-mono font-bold text-sm text-[#F2C894]">
                    {formatCop(prod.priceCop)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="rounded-full bg-[#172B21] border border-white/15 hover:border-white/30 text-white px-4 py-2 font-bold"
                >
                  Comprar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
