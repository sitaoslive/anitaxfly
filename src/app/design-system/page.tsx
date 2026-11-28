"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  ArrowDown,
  Sparkles,
  Bike,
  Wind,
  Check,
  Copy,
  Layers,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

export default function DesignSystemEditorialPage() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const colors = [
    { name: "Forest", hex: "#172B21", textDark: false, desc: "Primary RIDE dark green & brand foundation" },
    { name: "Ivory", hex: "#F5F2E9", textDark: true, desc: "Warm luxury editorial surface" },
    { name: "Sage", hex: "#88C7A4", textDark: true, desc: "Organic accent and positive status" },
    { name: "Carbon", hex: "#19201E", textDark: false, desc: "Deep dark charcoal for sleek contrast" },
    { name: "Champagne", hex: "#D1B77A", textDark: true, desc: "Gold membership tier & premium accents" },
    { name: "Sky", hex: "#BCDCE8", textDark: true, desc: "Atmospheric FLY tint & thermal breeze" },
    { name: "Mountain", hex: "#70887A", textDark: false, desc: "Earthy slate green for terrain depth" },
    { name: "Cloud", hex: "#FCFBF7", textDark: true, desc: "Pure airy light backdrop" },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] py-12 px-4 sm:px-6 font-sans">
      <DemoDisclaimerStrip context="Design System · Adventure Editorial Luxury · Tokens, Tipografía y Atmósferas RIDE & FLY." />

      <main className="max-w-4xl mx-auto space-y-12">
        {/* Section 1 Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#D1B77A]" />
            <span className="text-[11px] font-mono text-[#D1B77A] uppercase font-bold tracking-widest">
              Visual Direction & Design System
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight">
            1. The new cinematic design direction
          </h1>
        </div>

        {/* Photography Showcase Grid (Matching Image 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-80 md:h-[420px] group">
            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
              alt="Motorcycles at sunset"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
              <div>
                <span className="text-[10px] font-mono text-[#88C7A4] font-bold uppercase tracking-wider block">
                  RIDE UNIVERSE · CERO A CIEN
                </span>
                <p className="text-sm font-semibold text-white">
                  Earth, exploration, freedom & technical motorcycling.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-rows-2 gap-4 h-80 md:h-[420px]">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=800&q=80"
                alt="Paragliding in blue sky"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <div>
                  <span className="text-[10px] font-mono text-[#BCDCE8] font-bold uppercase tracking-wider block">
                    FLY UNIVERSE · SKYFLY
                  </span>
                  <p className="text-xs font-semibold text-white">
                    Sky, light, discovery & high-altitude panorama.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-xl group">
              <img
                src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80"
                alt="Forest off-road riding"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">
                  Mountain trails and pure exploration.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Narrative Description */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm text-gray-300 leading-relaxed">
            The platform must have its own recognizable visual identity. I would call this design system{" "}
            <strong className="text-white font-serif">Adventure Editorial Luxury</strong>.
          </p>
          <p className="text-sm text-gray-300 leading-relaxed">
            It should feel adventurous, aspirational, emotional and premium without feeling inaccessible or difficult to use.
          </p>
        </div>

        {/* Palette Card (Exact Match to Image 1) */}
        <div className="rounded-3xl border border-white/15 bg-[#172B21]/90 backdrop-blur-xl p-6 md:p-8 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-lg font-bold font-serif text-white">Ride or Fly — Design System</h2>
            <span className="text-[10px] font-mono text-[#D1B77A] font-bold">TOKENS & COLOR HARMONY</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {colors.map((c) => (
              <div
                key={c.name}
                onClick={() => handleCopy(c.hex)}
                className="cursor-pointer group rounded-2xl p-3 border border-white/10 hover:border-[#D1B77A] transition space-y-2 bg-black/30"
              >
                <div
                  className="w-full h-16 rounded-xl border border-white/20 shadow-md flex items-end justify-end p-2 transition group-hover:scale-102"
                  style={{ backgroundColor: c.hex }}
                >
                  {copiedHex === c.hex && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/80 text-white">
                      COPIED
                    </span>
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>{c.name}</span>
                    <span className="text-[10px] font-mono text-gray-400 group-hover:text-[#D1B77A]">
                      {c.hex}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-400 truncate mt-0.5">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial Headline Hero Box (Exact Match to Image 1 Bottom Box) */}
        <div className="rounded-3xl border border-[#D1B77A]/40 bg-[#F5F2E9] text-[#172B21] p-8 md:p-10 shadow-2xl space-y-6">
          <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-[#172B21]/70 block">
            DISCOVER. RIDE. FLY. BECOME.
          </span>

          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-serif font-bold tracking-tight text-[#172B21] leading-tight">
              Life looks different when you live it.
            </h2>
            <p className="text-xs md:text-sm text-[#172B21]/80 leading-relaxed font-sans">
              Editorial headlines. Beautiful photography. Clear navigation. Effortless booking.
            </p>
          </div>

          <div>
            <Link
              href="/explore"
              className="inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl bg-[#172B21] text-[#F5F2E9] font-bold text-xs hover:bg-[#12221a] transition shadow-xl group"
            >
              <span>Discover your next adventure</span>
              <ArrowDown className="w-4 h-4 text-[#D1B77A] group-hover:translate-y-0.5 transition" />
            </Link>
          </div>
        </div>

        {/* Quick Links Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-gray-400">
          <span>Ride or Fly © 2026 · Cero a Cien × Skyfly</span>
          <div className="flex items-center gap-4">
            <Link href="/club" className="hover:text-white transition">
              Ride or Fly Club
            </Link>
            <Link href="/admin/studio" className="hover:text-white transition">
              Business Studio
            </Link>
            <Link href="/admin/super" className="hover:text-white transition">
              Super Admin
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
