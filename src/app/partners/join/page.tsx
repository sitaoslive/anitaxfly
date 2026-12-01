"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Wind,
  Bike,
  MapPin,
  ShoppingBag,
  Flag,
  Users,
  DollarSign,
  Copy,
  Check,
  Building2,
  ShieldCheck,
  Upload,
  FileCheck,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  PartnerApplicationRecord,
  PartnerOnboardingRole,
  STORAGE_KEYS,
  readClientMirror,
  writeClientMirror,
  INITIAL_LIVE_APPLICATIONS,
} from "@/lib/data/live-platform-store";

const ROLE_CARDS: {
  id: PartnerOnboardingRole;
  title: string;
  subtitle: string;
  destinationRoute: string;
  destinationLabel: string;
  image: string;
  defaultOffer: string;
  defaultPrice: number;
  requiredDocs: string[];
}[] = [
  {
    id: "pilot",
    title: "Soy Piloto Tándem",
    subtitle: "Ofrece vuelos en parapente, gestiona turnos y entregas 4K.",
    destinationRoute: "/pilot",
    destinationLabel: "Abrir Pilot Cockpit",
    image: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Vuelo Tándem Parapente + Video 4K",
    defaultPrice: 280000,
    requiredDocs: ["Licencia Piloto Biplaza FAI / Federada", "Póliza Responsabilidad Civil Vigente", "RUT y Certificación Bancaria"],
  },
  {
    id: "motorcycle_instructor",
    title: "Soy Instructor de Moto",
    subtitle: "Dicta cursos, evalúa alumnos y gestiona tu pista o academia.",
    destinationRoute: "/instructor",
    destinationLabel: "Abrir Instructor OS",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Curso Práctico Manejo Defensivo y Curvas",
    defaultPrice: 350000,
    requiredDocs: ["Licencia Conducción A2 Vigente", "Certificación Instructor / Experiencia", "SOAT y Tecnomecánica de Motos"],
  },
  {
    id: "tour_operator",
    title: "Soy Guía u Operador de Tours",
    subtitle: "Publica rutas multi-día en moto y gestiona grupos.",
    destinationRoute: "/provider/dashboard",
    destinationLabel: "Abrir Provider / Tour OS",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Expedición 2 Días Cordillera & Café",
    defaultPrice: 890000,
    requiredDocs: ["Registro Nacional de Turismo (RNT)", "Póliza de Asistencia Médica Grupal", "RUT y Certificación Bancaria"],
  },
  {
    id: "brand",
    title: "Tengo una Marca / Tienda",
    subtitle: "Vende cascos, equipamiento y accesorios en la tienda y app.",
    destinationRoute: "/brand/dashboard",
    destinationLabel: "Abrir Brand OS",
    image: "https://images.unsplash.com/photo-1558980664-769d59546b3d?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Casco Adventure Carbono ECE 22.06",
    defaultPrice: 950000,
    requiredDocs: ["Cámara de Comercio y RUT", "Certificado de Garantía / Homologación", "Certificación Bancaria"],
  },
  {
    id: "sponsor",
    title: "Soy Patrocinador",
    subtitle: "Patrocina tours, clases, vuelos y eventos oficiales.",
    destinationRoute: "/sponsorships",
    destinationLabel: "Abrir Sponsorship Marketplace",
    image: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Patrocinio Oficial Tour / Clase Cero a Cien",
    defaultPrice: 3500000,
    requiredDocs: ["RUT Corporativo", "Manual de Marca / Logo en Alta Resolución"],
  },
  {
    id: "club",
    title: "Tengo un Club / Comunidad",
    subtitle: "Conecta tus rodadas y accede a beneficios del ecosistema.",
    destinationRoute: "/provider/dashboard",
    destinationLabel: "Abrir Portal Aliado",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80",
    defaultOffer: "Rodada Mensual Comunitaria Oficial",
    defaultPrice: 120000,
    requiredDocs: ["Documento Representante del Club", "Protocolo de Rodada Segura"],
  },
];

const FLYING_SITES_OPTIONS = [
  "San Félix (Medellín)",
  "Sopó (Cundinamarca)",
  "Cañón del Chicamocha",
  "Jericó (Antioquia)",
  "Cocorná (Antioquia)",
  "Roldanillo (Valle)",
];

function PartnerJoinContent() {
  const searchParams = useSearchParams();
  const inviteCodeParam = searchParams.get("invite") || "";
  const roleParam = searchParams.get("role") as PartnerOnboardingRole | null;
  const nameParam = searchParams.get("name") || "";
  const businessParam = searchParams.get("business") || "";
  const emailParam = searchParams.get("email") || "";
  const phoneParam = searchParams.get("phone") || "";

  const [selectedRole, setSelectedRole] = useState<PartnerOnboardingRole | null>(roleParam || null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(roleParam ? 2 : 1);

  // Step 2: Profile & Role-Specific Form
  const [fullName, setFullName] = useState(nameParam);
  const [businessName, setBusinessName] = useState(businessParam);
  const [email, setEmail] = useState(emailParam);
  const [phone, setPhone] = useState(phoneParam);
  const [city, setCity] = useState("Medellín");
  const [taxId, setTaxId] = useState("");
  const [operatingStructure, setOperatingStructure] = useState<"independent" | "academy_or_company" | "brand_or_store">("independent");

  // Role-specific details
  const [pilotLicenseNumber, setPilotLicenseNumber] = useState("");
  const [flyingSites, setFlyingSites] = useState<string[]>(["San Félix (Medellín)"]);
  const [gliderEquipment, setGliderEquipment] = useState("");
  const [instructorCertification, setInstructorCertification] = useState("");
  const [motorcyclesFleet, setMotorcyclesFleet] = useState("");
  const [tourRoutesOffered, setTourRoutesOffered] = useState("");
  const [maxGroupCapacity, setMaxGroupCapacity] = useState(10);
  const [brandCategory, setBrandCategory] = useState("Cascos, Chaquetas y Accesorios Moto");
  const [catalogSize, setCatalogSize] = useState("25 productos en stock");
  const [shippingCoverage, setShippingCoverage] = useState("Envíos a toda Colombia (24-48h)");

  // Offer
  const [primaryOfferTitle, setPrimaryOfferTitle] = useState("");
  const [primaryOfferPriceCop, setPrimaryOfferPriceCop] = useState<number>(280000);

  // Step 3: Commercial Plan, Bank & Docs
  const [selectedPlan, setSelectedPlan] = useState<PartnerApplicationRecord["selectedPlan"]>("pro");
  const [bankName, setBankName] = useState("Bancolombia");
  const [bankAccountType, setBankAccountType] = useState<"Ahorros" | "Corriente">("Ahorros");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [uploadedDocNames, setUploadedDocNames] = useState<Record<string, string>>({});
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  // Submission State
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<PartnerApplicationRecord | null>(null);
  const [copiedDirectUrl, setCopiedDirectUrl] = useState(false);

  const roleConfig = ROLE_CARDS.find((r) => r.id === selectedRole) || ROLE_CARDS[0];

  useEffect(() => {
    if (selectedRole) {
      const cfg = ROLE_CARDS.find((r) => r.id === selectedRole);
      if (cfg) {
        if (!primaryOfferTitle) setPrimaryOfferTitle(cfg.defaultOffer);
        setPrimaryOfferPriceCop(cfg.defaultPrice);
        if (selectedRole === "brand") {
          setOperatingStructure("brand_or_store");
          setSelectedPlan("brand_growth");
        }
      }
    }
  }, [selectedRole]);

  const handleChooseRole = (roleId: PartnerOnboardingRole) => {
    setSelectedRole(roleId);
    const cfg = ROLE_CARDS.find((r) => r.id === roleId);
    if (cfg) {
      setPrimaryOfferTitle(cfg.defaultOffer);
      setPrimaryOfferPriceCop(cfg.defaultPrice);
      if (roleId === "brand") {
        setOperatingStructure("brand_or_store");
        setSelectedPlan("brand_growth");
      } else {
        setOperatingStructure("independent");
        setSelectedPlan("pro");
      }
    }
    setStep(2);
  };

  const toggleSite = (site: string) => {
    setFlyingSites((prev) =>
      prev.includes(site) ? prev.filter((s) => s !== site) : [...prev, site]
    );
  };

  const handleFilePick = (docLabel: string, fileList: FileList | null) => {
    const file = fileList?.[0];
    if (file) {
      setUploadedDocNames((prev) => ({ ...prev, [docLabel]: file.name }));
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setErrorMsg(null);

    if (!fullName.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg("Por favor completa tu nombre, nombre del negocio, correo y WhatsApp.");
      setStep(2);
      return;
    }

    setSubmitting(true);
    const docsPayload = roleConfig.requiredDocs.map((docLabel) => ({
      name: docLabel,
      fileName: uploadedDocNames[docLabel] || `${docLabel.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.pdf`,
      status: "uploaded" as const,
    }));

    const payload = {
      inviteCode: inviteCodeParam || undefined,
      role: selectedRole,
      fullName: fullName.trim(),
      businessName: businessName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      taxId: taxId.trim() || "En trámite",
      operatingStructure,
      pilotLicenseNumber: selectedRole === "pilot" ? pilotLicenseNumber || "FAI-PENDIENTE" : undefined,
      flyingSites: selectedRole === "pilot" ? flyingSites : undefined,
      gliderEquipment: selectedRole === "pilot" ? gliderEquipment || "Equipo certificado" : undefined,
      instructorCertification: selectedRole === "motorcycle_instructor" ? instructorCertification || "Instructor Certificado" : undefined,
      motorcyclesFleet: selectedRole === "motorcycle_instructor" ? motorcyclesFleet || "Motos escuela certificadas" : undefined,
      tourRoutesOffered: selectedRole === "tour_operator" ? tourRoutesOffered || "Rutas Antioquia y Eje Cafetero" : undefined,
      maxGroupCapacity: selectedRole === "tour_operator" ? maxGroupCapacity : undefined,
      brandCategory: selectedRole === "brand" ? brandCategory : undefined,
      catalogSize: selectedRole === "brand" ? catalogSize : undefined,
      shippingCoverage: selectedRole === "brand" ? shippingCoverage : undefined,
      primaryOfferTitle: primaryOfferTitle.trim() || roleConfig.defaultOffer,
      primaryOfferPriceCop: Number(primaryOfferPriceCop) || roleConfig.defaultPrice,
      selectedPlan,
      bankName,
      bankAccountType,
      bankAccountNumber: bankAccountNumber.trim() || "Por confirmar",
      documentsSubmitted: docsPayload,
    };

    try {
      const res = await fetch("/api/providers/onboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error enviando solicitud");

      const created: PartnerApplicationRecord = data.application;
      // Sync to client mirror so Super Admin (/admin/partners & /admin/super) sees it instantaneously
      const existing = readClientMirror<PartnerApplicationRecord[]>(
        STORAGE_KEYS.applications,
        INITIAL_LIVE_APPLICATIONS
      );
      writeClientMirror(STORAGE_KEYS.applications, [created, ...existing.filter((a) => a.id !== created.id)]);

      setSubmittedRecord(created);
      setStep(4);
    } catch (err: any) {
      setErrorMsg(err?.message || "No se pudo enviar la solicitud.");
    } finally {
      setSubmitting(false);
    }
  };

  const directBookingUrl = `https://anitaxfly-phi.vercel.app/providers/${(businessName || "mi-negocio")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="min-h-screen bg-[#19201E] text-[#FCFBF7] font-sans pb-24">
      <DemoDisclaimerStrip context="Universal Partner Launch Studio · Registro real conectado a Super Admin (/admin/partners)" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Volver a Ride or Fly
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/partners"
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-[#88C7A4] hover:bg-white/10 transition"
            >
              Ver cola en Super Admin →
            </Link>
          </div>
        </div>

        {/* Invite Banner when arriving from Super Admin Link */}
        {inviteCodeParam && (
          <div className="mb-6 rounded-2xl border border-emerald-500/40 bg-emerald-950/40 p-4 flex items-start gap-3 text-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-emerald-300">
                Invitación Oficial de Ride or Fly Verificada · Código: <span className="font-mono">{inviteCodeParam}</span>
              </p>
              <p className="text-gray-300 mt-0.5">
                Anita (Super Admin) te invitó como <strong>{roleConfig.title}</strong>. Completa tus datos profesionales, cuenta bancaria y documentos para activar tu portal.
              </p>
            </div>
          </div>
        )}

        {/* Step Indicator */}
        <div className="mb-6 grid grid-cols-4 gap-2 text-[11px]">
          {[
            { num: 1, label: "1. Tu Rol" },
            { num: 2, label: "2. Perfil & Servicio" },
            { num: 3, label: "3. Plan, Banco & Docs" },
            { num: 4, label: "4. Enviado a Anita" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              disabled={s.num === 4 && !submittedRecord}
              onClick={() => s.num < 4 && setStep(s.num as 1 | 2 | 3)}
              className={`rounded-xl px-3 py-2 font-bold text-center transition border ${
                step === s.num
                  ? "bg-[#D1B77A] text-[#172B21] border-[#D1B77A]"
                  : step > s.num
                    ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                    : "bg-white/5 text-gray-400 border-white/10"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="mb-4 rounded-2xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200 font-semibold">
            {errorMsg}
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 1: CHOOSE ROLE */}
        {/* ==================================================== */}
        {step === 1 && (
          <div className="bg-[#F5F2E9] text-[#172B21] rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <div className="relative h-52 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80"
                alt="Ride or Fly Partner Network"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1B77A] font-bold">
                  RIDE OR FLY · PARTNER NETWORK
                </span>
                <h1 className="text-2xl md:text-3xl font-serif font-bold mt-1">
                  Convierte tu pasión en nuevas oportunidades.
                </h1>
              </div>
            </div>

            <div className="p-6 md:p-8 space-y-5">
              <div>
                <h2 className="text-base font-bold font-serif text-[#172B21]">
                  ¿Cómo quieres formar parte del ecosistema?
                </h2>
                <p className="text-xs text-[#172B21]/75 mt-1">
                  El formulario se adapta automáticamente a tu rol: un piloto ingresa sus licencias y voladeros; un instructor su flota y cursos; una marca su catálogo y envíos.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ROLE_CARDS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleChooseRole(r.id)}
                    className="text-left group rounded-2xl overflow-hidden border border-[#172B21]/15 bg-white shadow-sm hover:shadow-xl hover:border-[#172B21] transition"
                  >
                    <div className="h-28 w-full overflow-hidden relative">
                      <img
                        src={r.image}
                        alt={r.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                    <div className="p-3.5 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-extrabold text-[#172B21]">{r.title}</h3>
                        <ArrowRight className="w-3.5 h-3.5 text-[#172B21]/50 group-hover:translate-x-1 transition" />
                      </div>
                      <p className="text-[11px] text-[#172B21]/70 leading-snug">{r.subtitle}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 2: FULL PROFILE & ROLE-SPECIFIC DETAILS */}
        {/* ==================================================== */}
        {step === 2 && selectedRole && (
          <div className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1B77A] font-bold">
                  PASO 2 DE 3 · DATOS ADAPTADOS AL ROL
                </span>
                <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                  Registro Completo: {roleConfig.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-xl border border-white/15 px-3 py-1.5 text-[11px] text-gray-300 hover:text-white"
              >
                Cambiar Rol
              </button>
            </div>

            {/* Common Identity */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Nombre Completo *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ej: Daniel Osorio"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Nombre Comercial / Marca / Academia *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Ej: Sky Antioquia Pro / Andes Gear"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Correo Electrónico *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@tunegocio.co"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">WhatsApp Oficial *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">Ciudad Principal</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Medellín, Bogotá, Bucaramanga..."
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300 font-semibold">NIT o Cédula (Para facturación)</label>
                <input
                  type="text"
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  placeholder="Ej: 901.234.567-8"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-white focus:border-[#D1B77A] focus:outline-none"
                />
              </div>
            </div>

            {/* ROLE-SPECIFIC SECTION */}
            <div className="rounded-2xl border border-[#D1B77A]/30 bg-black/35 p-5 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#D1B77A] font-bold">
                Información Técnica Específica · {roleConfig.title}
              </p>

              {selectedRole === "pilot" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Número de Licencia Piloto Biplaza (FAI / Fedevuelo)</label>
                      <input
                        type="text"
                        value={pilotLicenseNumber}
                        onChange={(e) => setPilotLicenseNumber(e.target.value)}
                        placeholder="Ej: FAI-COL-4820"
                        className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-300 font-semibold">Equipo de Vuelo (Vela, Arnés, Paracaídas)</label>
                      <input
                        type="text"
                        value={gliderEquipment}
                        onChange={(e) => setGliderEquipment(e.target.value)}
                        placeholder="Ej: Ozone Magnum 3 + Reserva Beamer + Radio VHF"
                        className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-300 font-semibold">Voladeros donde estás autorizado a operar:</label>
                    <div className="flex flex-wrap gap-2">
                      {FLYING_SITES_OPTIONS.map((site) => {
                        const checked = flyingSites.includes(site);
                        return (
                          <button
                            key={site}
                            type="button"
                            onClick={() => toggleSite(site)}
                            className={`rounded-full px-3 py-1.5 text-[11px] font-bold border transition ${
                              checked
                                ? "bg-[#88C7A4] text-[#172B21] border-[#88C7A4]"
                                : "bg-white/5 text-gray-300 border-white/15 hover:bg-white/10"
                            }`}
                          >
                            {checked ? "✓ " : "+ "}
                            {site}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {selectedRole === "motorcycle_instructor" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Certificación / Años de Experiencia</label>
                    <input
                      type="text"
                      value={instructorCertification}
                      onChange={(e) => setInstructorCertification(e.target.value)}
                      placeholder="Ej: Instructor Manejo Defensivo & Off-Road (6 años)"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Flota de Motos y Pista Disponible</label>
                    <input
                      type="text"
                      value={motorcyclesFleet}
                      onChange={(e) => setMotorcyclesFleet(e.target.value)}
                      placeholder="Ej: 4 motos Honda CB190R + Pista Medellín"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                </div>
              )}

              {selectedRole === "tour_operator" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Rutas y Regiones que Operas</label>
                    <input
                      type="text"
                      value={tourRoutesOffered}
                      onChange={(e) => setTourRoutesOffered(e.target.value)}
                      placeholder="Ej: Eje Cafetero, Tatacoa, Antioquia Off-Road"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Capacidad Máxima por Grupo (Motos)</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={maxGroupCapacity}
                      onChange={(e) => setMaxGroupCapacity(Number(e.target.value))}
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                </div>
              )}

              {selectedRole === "brand" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Categoría de Productos</label>
                    <input
                      type="text"
                      value={brandCategory}
                      onChange={(e) => setBrandCategory(e.target.value)}
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Tamaño de Catálogo</label>
                    <input
                      type="text"
                      value={catalogSize}
                      onChange={(e) => setCatalogSize(e.target.value)}
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-300 font-semibold">Cobertura de Envíos</label>
                    <input
                      type="text"
                      value={shippingCoverage}
                      onChange={(e) => setShippingCoverage(e.target.value)}
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                    />
                  </div>
                </div>
              )}

              {(selectedRole === "sponsor" || selectedRole === "club") && (
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Descripción de tu Activación / Comunidad</label>
                  <input
                    type="text"
                    value={tourRoutesOffered}
                    onChange={(e) => setTourRoutesOffered(e.target.value)}
                    placeholder="Ej: Patrocinio de cascos para alumnos o comunidad de 300 motociclistas"
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
              )}

              {/* Primary Service / Product Offer */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">
                    {selectedRole === "brand" ? "Producto Estrella Inicial" : "Servicio / Experiencia Principal"}
                  </label>
                  <input
                    type="text"
                    value={primaryOfferTitle}
                    onChange={(e) => setPrimaryOfferTitle(e.target.value)}
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-gray-300 font-semibold">Precio Base al Público (COP)</label>
                  <input
                    type="number"
                    min={10000}
                    step={5000}
                    value={primaryOfferPriceCop}
                    onChange={(e) => setPrimaryOfferPriceCop(Number(e.target.value))}
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 font-mono text-[#D1B77A] font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border border-white/15 px-5 py-2.5 text-gray-300 font-semibold hover:bg-white/10"
              >
                Atrás
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!fullName.trim() || !businessName.trim() || !email.trim() || !phone.trim()) {
                    setErrorMsg("Completa los campos marcados con * antes de continuar.");
                    return;
                  }
                  setErrorMsg(null);
                  setStep(3);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#D1B77A] px-6 py-2.5 font-extrabold text-[#172B21] hover:bg-white transition"
              >
                Continuar a Plan, Banco y Documentos <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 3: PLAN, BANK PAYOUT & DOCUMENTS */}
        {/* ==================================================== */}
        {step === 3 && selectedRole && (
          <form onSubmit={handleSubmitApplication} className="bg-[#172B21] border border-white/15 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 text-xs">
            <div className="border-b border-white/10 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#D1B77A] font-bold">
                PASO 3 DE 3 · CONDICIONES COMERCIALES, LIQUIDACIÓN Y SOPORTES
              </span>
              <h2 className="text-xl font-bold font-serif text-white mt-0.5">
                Plan, Cuenta de Pagos y Documentación Legal
              </h2>
            </div>

            {/* Plan Selection */}
            <div className="space-y-2">
              <label className="block text-gray-300 font-semibold">Elige tu Plan de Comisiones:</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(selectedRole === "brand"
                  ? [
                      { id: "brand_marketplace", name: "Brand Marketplace", fee: "$0 / mes", comm: "12% Mkt · 7% Dir" },
                      { id: "brand_growth", name: "Brand Growth", fee: "$199.900 / mes", comm: "8% Mkt · 4% Dir" },
                      { id: "brand_premium", name: "Brand Premium", fee: "$599.900 / mes", comm: "5% Mkt · 2% Dir" },
                    ]
                  : [
                      { id: "partner", name: "Adventure Partner", fee: "$0 / mes", comm: "18% Mkt · 8% Dir" },
                      { id: "pro", name: "Adventure Pro", fee: "$79.900 / mes", comm: "10% Mkt · 4% Dir" },
                      { id: "business", name: "Adventure Business", fee: "$249.900 / mes", comm: "6% Mkt · 2% Dir" },
                    ]
                ).map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id as PartnerApplicationRecord["selectedPlan"])}
                    className={`rounded-2xl border p-4 text-left transition ${
                      selectedPlan === plan.id
                        ? "border-[#D1B77A] bg-[#D1B77A]/15"
                        : "border-white/10 bg-black/35 hover:border-white/30"
                    }`}
                  >
                    <p className="font-bold text-white">{plan.name}</p>
                    <p className="font-mono text-[#D1B77A] font-bold mt-1">{plan.fee}</p>
                    <p className="text-[10px] text-gray-300 mt-1">{plan.comm}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Bank Payout Account */}
            <div className="rounded-2xl border border-white/10 bg-black/35 p-5 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#88C7A4] font-bold">
                Cuenta Bancaria para Recibir Liquidaciones
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 text-gray-300">Banco</label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="Bancolombia">Bancolombia</option>
                    <option value="Davivienda">Davivienda</option>
                    <option value="Nequi / Bancolombia">Nequi</option>
                    <option value="Banco de Bogotá">Banco de Bogotá</option>
                    <option value="BBVA">BBVA</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-gray-300">Tipo de Cuenta</label>
                  <select
                    value={bankAccountType}
                    onChange={(e) => setBankAccountType(e.target.value as "Ahorros" | "Corriente")}
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="Ahorros">Ahorros</option>
                    <option value="Corriente">Corriente</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-gray-300">Número de Cuenta</label>
                  <input
                    type="text"
                    required
                    value={bankAccountNumber}
                    onChange={(e) => setBankAccountNumber(e.target.value)}
                    placeholder="Ej: 912-000123-44"
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3 py-2 text-white font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Required Documents Upload */}
            <div className="rounded-2xl border border-white/10 bg-black/35 p-5 space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-wider text-[#D1B77A] font-bold">
                Documentos Obligatorios ({roleConfig.title})
              </p>
              {roleConfig.requiredDocs.map((docLabel) => (
                <div
                  key={docLabel}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/40 p-3"
                >
                  <div className="flex items-center gap-2">
                    <FileCheck className={`w-4 h-4 ${uploadedDocNames[docLabel] ? "text-emerald-400" : "text-gray-400"}`} />
                    <div>
                      <p className="font-semibold text-white">{docLabel}</p>
                      <p className="text-[10px] text-gray-400">
                        {uploadedDocNames[docLabel]
                          ? `Adjunto: ${uploadedDocNames[docLabel]}`
                          : "PDF, JPG o PNG (máx. 10MB)"}
                      </p>
                    </div>
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-[#D1B77A] hover:bg-white/10">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadedDocNames[docLabel] ? "Cambiar archivo" : "Subir archivo"}</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFilePick(docLabel, e.target.files)}
                    />
                  </label>
                </div>
              ))}
            </div>

            <label className="flex items-start gap-2.5 text-gray-300 cursor-pointer">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                required
                className="mt-0.5 accent-[#D1B77A]"
              />
              <span>
                Acepto las reglas de seguridad operativa de Ride or Fly, el esquema de comisiones del plan seleccionado y la política de privacidad (Ley 1581).
              </span>
            </label>

            <div className="flex justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border border-white/15 px-5 py-2.5 text-gray-300 font-semibold hover:bg-white/10"
              >
                ← Volver
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3 font-extrabold text-[#0a1116] hover:bg-emerald-400 transition shadow-lg disabled:opacity-50"
              >
                <ShieldCheck className="w-4 h-4" />
                {submitting ? "Enviando a Super Admin..." : "Enviar Registro Completo a Anita"}
              </button>
            </div>
          </form>
        )}

        {/* ==================================================== */}
        {/* STEP 4: SUCCESS & DIRECT LINKS */}
        {/* ==================================================== */}
        {step === 4 && submittedRecord && (
          <div className="bg-[#172B21] border border-emerald-500/40 rounded-3xl p-8 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold">
                SOLICITUD GUARDADA EN EL SERVIDOR · ID {submittedRecord.id}
              </span>
              <h2 className="text-2xl font-serif font-bold text-white">
                ¡Bienvenido, {submittedRecord.businessName}!
              </h2>
              <p className="text-xs text-gray-300 max-w-lg mx-auto leading-relaxed">
                Todos tus datos ({roleConfig.title}), tu oferta inicial (<strong>{submittedRecord.primaryOfferTitle}</strong> por{" "}
                <strong>{formatCop(submittedRecord.primaryOfferPriceCop)}</strong>) y tus documentos ya aparecen en el{" "}
                <strong>Centro de Activación de Aliados de Anita</strong> para aprobación inmediata.
              </p>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-4 text-left space-y-2 max-w-md mx-auto text-xs">
              <p className="text-[10px] font-mono uppercase text-[#D1B77A] font-bold">Tu enlace de reserva directa (comisión reducida):</p>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-black/60 px-3 py-2 border border-white/10">
                <span className="font-mono text-[11px] text-gray-200 truncate">{directBookingUrl}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(directBookingUrl);
                    setCopiedDirectUrl(true);
                    setTimeout(() => setCopiedDirectUrl(false), 2000);
                  }}
                  className="text-[#D1B77A] hover:text-white shrink-0"
                >
                  {copiedDirectUrl ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/admin/partners"
                className="inline-flex items-center gap-2 rounded-full bg-[#D1B77A] px-6 py-3 text-xs font-extrabold text-[#172B21] hover:bg-white transition shadow-lg"
              >
                <Sparkles className="w-4 h-4" />
                Ir a Super Admin para Aprobar esta Solicitud →
              </Link>
              <Link
                href={roleConfig.destinationRoute}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold text-white hover:bg-white/10 transition"
              >
                {roleConfig.destinationLabel} <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function PartnerJoinPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#19201E] text-white p-10 text-center text-xs">Cargando Partner Launch Studio...</div>}>
      <PartnerJoinContent />
    </Suspense>
  );
}
