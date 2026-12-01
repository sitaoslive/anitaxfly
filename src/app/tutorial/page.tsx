"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  BookOpen,
  Building2,
  CheckCircle2,
  Circle,
  Compass,
  Crown,
  ExternalLink,
  FileText,
  Layers,
  Percent,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  Users,
  Wind,
} from "lucide-react";
import { Navbar } from "@/components/design-system/Navbar";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";

interface DemoScriptStep {
  step: number;
  duration: string;
  title: string;
  role: string;
  route: string;
  whatToSay: string;
  whatToClick: string[];
}

const LIVE_DEMO_SCRIPT: DemoScriptStep[] = [
  {
    step: 1,
    duration: "2 min",
    title: "The Dual Cinematic Entrance (RIDE vs FLY)",
    role: "Public Visitor",
    route: "/",
    whatToSay:
      "Show Anita how customers immediately choose between motorcycles (Cero a Cien) and paragliding (Skyfly) on a luxury, mobile-first split screen with bilingual ES/EN switching.",
    whatToClick: [
      "Hover over RIDE (left) and FLY (right) to show the dynamic split expansion",
      "Switch ES / EN at top right",
      "Click 'Demo Hub · Todos los Roles' at bottom right to show instant navigation anywhere",
    ],
  },
  {
    step: 2,
    duration: "2 min",
    title: "Public Universes, Marketplace & Ride or Fly Club",
    role: "Customer",
    route: "/explore",
    whatToSay:
      "Customers browse verified motorcycle courses, tandem flights, multi-day tours, and gear in one unified marketplace — and save 15% automatically with the Ride or Fly Club.",
    whatToClick: [
      "Filter experiences on /explore",
      "Open /club to show the interactive savings calculator",
      "Open /cero-a-cien or /skyfly to show brand-specific experiences and flying sites",
    ],
  },
  {
    step: 3,
    duration: "2 min",
    title: "Customer Adventure Passport & Health Safety Pass",
    role: "Customer",
    route: "/passport",
    whatToSay:
      "Every customer gets a personal Adventure Passport with their offline QR boarding pass, flight photo/video vault, adventure points, and legally isolated medical waivers.",
    whatToClick: [
      "Show the customer QR code & upcoming reservations",
      "Open /health-pass to show how medical/EPS info is collected privately (Ley 1581)",
      "Show /checkout for unified Wompi / PSE / Nequi booking flow",
    ],
  },
  {
    step: 4,
    duration: "2 min",
    title: "Pilot Cockpit (Skyfly Paragliding Operations)",
    role: "Tandem Pilot",
    route: "/pilot",
    whatToSay:
      "Pilots see only their assigned flights, real-time wind telemetry, mandatory 4-point pre-flight checklist, QR check-in, flight timer, and 4K media delivery. Software NEVER auto-authorizes takeoffs — the pilot decides.",
    whatToClick: [
      "Toggle the human flight authorization switch (wind safety)",
      "Click 'Simular Escaneo QR' and complete the 4-point checklist",
      "Start the live flight timer and test media delivery upload",
    ],
  },
  {
    step: 5,
    duration: "2 min",
    title: "Instructor OS (Cero a Cien Motorcycle Academy)",
    role: "Moto Instructor",
    route: "/instructor",
    whatToSay:
      "Motorcycle instructors manage student attendance, bike/helmet assignments, skill rubrics (clutch, braking, cornering), and unlock student progression badges.",
    whatToClick: [
      "Mark student attendance and review bike readiness",
      "Score skill rubric criteria for a student",
      "Certify student level progression",
    ],
  },
  {
    step: 6,
    duration: "2 min",
    title: "Brand OS & Sponsorship Deal Room",
    role: "Brand / Sponsor",
    route: "/brand/dashboard",
    whatToSay:
      "Brands like Royal Enfield, KTM, or gear stores get their own isolated dashboard to sell products, track test rides, run ad campaigns, and see net revenue after platform commissions.",
    whatToClick: [
      "Switch between demo brands in the top-right dropdown",
      "Explore 'Tienda Oficial & Stock', 'Campaign Studio', 'Deal Room de Patrocinios', and 'Test Rides'",
    ],
  },
  {
    step: 7,
    duration: "2 min",
    title: "Provider OS & Self-Service Partner Onboarding",
    role: "3rd-Party Partner",
    route: "/provider/dashboard",
    whatToSay:
      "Independent pilots, academies, and tour operators onboard themselves at /partners/join (custom wizard per role) and manage their bookings, payouts, and plan savings in Provider OS.",
    whatToClick: [
      "Open 'Membresía & Ahorro' tab in Provider OS and move the volume slider to show dual commissions (18% vs 10% vs 6%)",
      "Open /partners/join to show the role-adaptive self-onboarding flow",
    ],
  },
  {
    step: 8,
    duration: "3 min",
    title: "Anita's Super Admin & Universal Business Studio",
    role: "Anita (Founder)",
    route: "/admin/super",
    whatToSay:
      "This is Anita's HQ ('Tu negocio. Tus reglas.'). She edits prices, experiences, banners, flying sites, waivers, forms, and partner approvals — with zero coding and permanent server persistence.",
    whatToClick: [
      "Click any of the 12 Business Studio cards and open 'Centro de aprobaciones'",
      "Open 'Catálogo & Imágenes (Editable)' to edit a price live and save to server",
      "Try the top AI Command Bar (type 'piloto', 'legal', or 'brand') and toggle Feature Flags",
    ],
  },
  {
    step: 9,
    duration: "2 min",
    title: "Legal Center, Dynamic Form Builder & Founder Launch Studio",
    role: "Anita (Founder)",
    route: "/onboarding/founder",
    whatToSay:
      "Anita can finish launching her real company step by step in Founder Launch Studio, customize legal waivers with checksums (/admin/legal), and add custom intake questions (/admin/forms).",
    whatToClick: [
      "Walk through the 6-step Founder Launch Studio (/onboarding/founder)",
      "Show /admin/legal and /admin/forms",
      "Open /admin/readiness to show the live Go-Live readiness dashboard",
    ],
  },
  {
    step: 10,
    duration: "2 min",
    title: "Alpha Vision Revenue OS & Financial Governance",
    role: "Founder & Alpha Vision",
    route: "/admin/revenue",
    whatToSay:
      "Every peso is tracked transparently: dual-rate commissions, automatic provider settlements, immutable SHA-256 ledger, and the two-phase partnership recovery schedule (COP 60M target).",
    whatToClick: [
      "Show the revenue simulator & multi-component booking split",
      "Explain the COP 60M recovery target and long-term phase transition",
    ],
  },
];

const FEATURE_DIRECTORY = [
  {
    title: "1. Anita — Super Admin & Business Control",
    icon: Crown,
    accent: "text-[#F2C894]",
    border: "border-[#F2C894]/30",
    description: "Complete no-code control over catalogs, prices, legal waivers, forms, flying sites, and approvals.",
    links: [
      { label: "Super Admin Command Center", href: "/admin/super", note: "Main HQ, Business Studio, Catalog Editor, Inbox" },
      { label: "Business Studio Standalone", href: "/admin/studio", note: "'Tu negocio. Tus reglas.' 12-module cockpit" },
      { label: "Founder Launch Studio", href: "/onboarding/founder", note: "6-step guided launch & team delegation" },
      { label: "Partner Activation Center", href: "/admin/partners", note: "Approve/reject pilots, instructors & brands" },
      { label: "Legal & Safety Center", href: "/admin/legal", note: "Versioned waivers & Ley 1581 privacy" },
      { label: "Dynamic Form Builder", href: "/admin/forms", note: "No-code custom health & booking forms" },
      { label: "Client Readiness Dashboard", href: "/admin/readiness", note: "Go-live status & external API checklist" },
      { label: "Operational Calendar & Sites", href: "/admin/calendario", note: "Schedules, voladeros & weather rescues" },
    ],
  },
  {
    title: "2. Pilots, Instructors & Operations",
    icon: Wind,
    accent: "text-[#60BEDA]",
    border: "border-[#60BEDA]/30",
    description: "Dedicated operational dashboards with strict safety invariants and zero data leakage between staff.",
    links: [
      { label: "Pilot Cockpit (Skyfly)", href: "/pilot", note: "Wind telemetry, QR check-in, checklist, flight timer, media" },
      { label: "Instructor OS (Cero a Cien)", href: "/instructor", note: "Attendance, bike check, skill rubric & badges" },
      { label: "Guided Tours & Expeditions", href: "/tours", note: "Multi-day itineraries, capacity & GPS routes" },
      { label: "Weather & Seat Rescue", href: "/admin/rescates", note: "Zero-penalty weather rescheduling center" },
    ],
  },
  {
    title: "3. Brands, Sponsors & Marketplace Partners",
    icon: Store,
    accent: "text-emerald-400",
    border: "border-emerald-500/30",
    description: "Multi-tenant B2B portals where third-party providers and brands sell without manual admin work.",
    links: [
      { label: "Brand OS Dashboard", href: "/brand/dashboard", note: "Storefront stock, ad campaigns, sponsorship deals, leads" },
      { label: "Provider OS Dashboard", href: "/provider/dashboard", note: "Multi-tenant bookings, payouts & commission savings calc" },
      { label: "Universal Partner Join", href: "/partners/join", note: "Role-adaptive onboarding (Pilot, Instructor, Brand, Club)" },
      { label: "Sponsorships & Test Rides", href: "/sponsorships", note: "Brand placements and dealership test ride bookings" },
      { label: "Partner & Hotel Kiosk", href: "/aliados", note: "Referral links & hotel concierge booking portal" },
      { label: "Corporate Hub (B2B)", href: "/corporativo", note: "Company team-building & group packages" },
    ],
  },
  {
    title: "4. Customer Website, App & Loyalty Club",
    icon: Compass,
    accent: "text-purple-300",
    border: "border-purple-400/30",
    description: "Editorial luxury storefront, unified checkout, Adventure Passport, and Ride or Fly Club.",
    links: [
      { label: "Dual Gateway (RIDE or FLY)", href: "/", note: "Cinematic split landing page (ES/EN)" },
      { label: "Cero a Cien Academy", href: "/cero-a-cien", note: "Motorcycle training programs & courses" },
      { label: "Skyfly Paragliding", href: "/skyfly", note: "Tandem flights & Colombian flying sites" },
      { label: "Unified Marketplace (/explore)", href: "/explore", note: "Search & filter all adventures in one place" },
      { label: "Adventure Passport", href: "/passport", note: "QR ticket, flight media vault, points & badges" },
      { label: "Ride or Fly Club", href: "/club", note: "Memberships with 15% savings calculator" },
      { label: "Official Shop & Checkout", href: "/shop", note: "Merchandise, gear & unified Wompi/Whop checkout" },
      { label: "Adventure DNA & Health Pass", href: "/adventure-dna", note: "AI recommendation quiz & private medical intake" },
    ],
  },
  {
    title: "5. Revenue OS, Finance & AI Intelligence",
    icon: Percent,
    accent: "text-amber-300",
    border: "border-amber-400/30",
    description: "Transparent financial governance, Alpha Vision partnership protection, and growth automation.",
    links: [
      { label: "Revenue Studio & Alpha Vision OS", href: "/admin/revenue", note: "Dual commissions, 60M COP recovery & split simulator" },
      { label: "Business Simulator (2.0)", href: "/admin/simulador", note: "Forecast monthly GMV, occupancy & margins" },
      { label: "Automation Center (WF-100)", href: "/admin/automatizaciones", note: "n8n, GHL & WhatsApp automation workflows" },
      { label: "AI CEO & Expansion Engine", href: "/admin/inteligencia", note: "City expansion scoring & commercial intelligence" },
    ],
  },
];

export default function InteractiveTutorialPage() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<"script" | "directory">("script");

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  const progressPct = Math.round((completedSteps.length / LIVE_DEMO_SCRIPT.length) * 100);

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-28">
      <DemoDisclaimerStrip context="Interactive Presenter Tutorial & Complete Platform Walkthrough — Ride or Fly × Alpha Vision" />
      <Navbar variant="ecosystem" />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* HERO BANNER */}
        <section className="rounded-3xl border border-[#F2C894]/30 bg-gradient-to-br from-[#172B21] via-[#0f1b22] to-[#0a1116] p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2C894]/15 border border-[#F2C894]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#F2C894]">
                <BookOpen className="h-3.5 w-3.5" /> Presenter Playbook & Feature Tutorial
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ride or Fly — Complete Demo &amp; Feature Guide
              </h1>
              <p className="text-sm text-[#BDCCD4] leading-relaxed">
                Everything you need to understand every feature of the platform and run a smooth,
                high-impact live demonstration for Anita — covering the Public Website, Customer Passport,
                Pilot Cockpit, Instructor OS, Brand OS, Provider OS, Super Admin, and Alpha Vision Revenue OS.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/35 p-5 min-w-[260px] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#BDCCD4] font-semibold">Demo Progress</span>
                <span className="font-mono font-bold text-[#F2C894]">
                  {completedSteps.length}/{LIVE_DEMO_SCRIPT.length} ({progressPct}%)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#178FAF] to-[#F2C894] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  href="/admin/super"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F2C894] px-3 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white transition"
                >
                  <Crown className="h-3.5 w-3.5" /> Super Admin
                </Link>
                <Link
                  href="/admin/login"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-bold text-white hover:bg-white/10 transition"
                >
                  <Users className="h-3.5 w-3.5" /> Switch Role
                </Link>
              </div>
            </div>
          </div>

          {/* TIP BAR */}
          <div className="mt-6 rounded-2xl border border-[#60BEDA]/30 bg-[#0a1116]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2.5 text-[#BDCCD4]">
              <Sparkles className="h-4 w-4 text-[#F2C894] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Pro Tip for Presenting:</strong> Keep this page open in one browser tab,
                and click <strong className="text-[#F2C894]">&ldquo;Open in New Tab&rdquo;</strong> on each step — or use the
                floating <strong className="text-[#60BEDA]">&ldquo;Demo Hub · Todos los Roles&rdquo;</strong> button at the bottom-right of any screen!
              </span>
            </div>
          </div>
        </section>

        {/* MODE SWITCH TABS */}
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("script")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
              activeTab === "script"
                ? "bg-[#F2C894] text-[#0a1116] shadow-lg"
                : "bg-[#0f1b22] text-[#BDCCD4] border border-white/10 hover:text-white"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            10-Step Live Demo Script for Anita (~20 min)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("directory")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
              activeTab === "directory"
                ? "bg-[#60BEDA] text-[#0a1116] shadow-lg"
                : "bg-[#0f1b22] text-[#BDCCD4] border border-white/10 hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            All Features Directory (By Role)
          </button>
        </div>

        {/* TAB 1: 10-STEP LIVE DEMO SCRIPT */}
        {activeTab === "script" && (
          <section className="space-y-4">
            {LIVE_DEMO_SCRIPT.map((item) => {
              const done = completedSteps.includes(item.step);
              return (
                <div
                  key={item.step}
                  className={`rounded-3xl border p-6 transition ${
                    done
                      ? "border-emerald-500/35 bg-emerald-950/15"
                      : "border-white/10 bg-[#0f1b22]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <button
                        type="button"
                        onClick={() => toggleStep(item.step)}
                        className="mt-1 shrink-0 text-[#F2C894] hover:scale-110 transition"
                        aria-label={`Mark step ${item.step} done`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                        ) : (
                          <Circle className="h-6 w-6 text-white/30" />
                        )}
                      </button>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F2C894]">
                            STEP {item.step.toString().padStart(2, "0")}
                          </span>
                          <span className="rounded-full bg-[#178FAF]/20 border border-[#178FAF]/40 px-2.5 py-0.5 text-[10px] font-bold text-[#60BEDA]">
                            Role: {item.role}
                          </span>
                          <span className="text-[11px] font-mono text-gray-400">
                            ⏱ {item.duration}
                          </span>
                          <code className="rounded bg-black/50 px-2 py-0.5 text-[11px] text-emerald-300">
                            {item.route}
                          </code>
                        </div>

                        <h2 className="font-display text-lg font-bold text-white">
                          {item.title}
                        </h2>

                        <p className="text-xs text-[#BDCCD4] leading-relaxed max-w-3xl">
                          <strong className="text-white">What to explain:</strong> {item.whatToSay}
                        </p>

                        <div className="pt-1">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F2C894] mb-1.5">
                            What to click live:
                          </p>
                          <ul className="space-y-1 text-xs text-gray-300">
                            {item.whatToClick.map((clickItem, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-[#60BEDA] font-bold">•</span>
                                <span>{clickItem}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col gap-2 shrink-0 pl-10 md:pl-0">
                      <Link
                        href={item.route}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white transition whitespace-nowrap"
                      >
                        Open Screen <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={item.route}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-gray-200 hover:bg-white/10 transition whitespace-nowrap"
                      >
                        New Tab <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {/* TAB 2: COMPLETE FEATURE DIRECTORY */}
        {activeTab === "directory" && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURE_DIRECTORY.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.title}
                  className={`rounded-3xl border ${section.border} bg-[#0f1b22] p-6 space-y-4 shadow-xl`}
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
                      <Icon className={`h-5 w-5 ${section.accent}`} />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-bold text-white">
                        {section.title}
                      </h2>
                      <p className="text-xs text-[#BDCCD4] mt-0.5">
                        {section.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    {section.links.map((linkItem) => (
                      <Link
                        key={linkItem.href}
                        href={linkItem.href}
                        className="group flex items-center justify-between rounded-2xl border border-white/5 bg-black/35 px-4 py-3 hover:border-[#F2C894]/50 hover:bg-black/55 transition"
                      >
                        <div className="min-w-0 pr-3">
                          <p className="text-xs font-bold text-white group-hover:text-[#F2C894] transition truncate">
                            {linkItem.label}
                          </p>
                          <p className="text-[11px] text-gray-400 truncate">
                            {linkItem.note}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-500 group-hover:text-[#F2C894] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}
