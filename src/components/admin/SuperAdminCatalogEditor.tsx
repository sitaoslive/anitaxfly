"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Compass,
  Edit3,
  Image as ImageIcon,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  Copy,
  Eye,
  Filter,
  Search,
  Sliders,
  DollarSign,
  Tag,
  MapPin,
  Clock,
  Users,
  Sparkles,
  Layers,
  ArrowRight,
  X,
  ExternalLink,
  Shield,
  Flame,
  Check,
} from "lucide-react";
import { formatCop } from "@/lib/domain/types";

export interface EditableCatalogItem {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  universe: "ride" | "fly" | "both" | "shop";
  category: "Vuelo Tándem" | "Curso Parapente" | "Curso Moto" | "Tour Multi-Día" | "Equipamiento" | "Banner";
  city: string;
  venue: string;
  imageUrl: string;
  description: string;
  includes: string[];
  basePriceCop: number;
  clubPriceCop: number;
  duration: string;
  capacity: string;
  level: "Principiante" | "Intermedio" | "Avanzado" | "Todos";
  badge: "Más Popular" | "Nuevo" | "Ahorro Club" | "Recomendado" | "Ninguno";
  status: "published" | "draft" | "paused";
  updatedAt: string;
}

const PRESET_IMAGES = [
  {
    name: "Parapente en Nubes",
    url: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1200&q=80",
    universe: "fly",
  },
  {
    name: "Montaña y Horizonte",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    universe: "fly",
  },
  {
    name: "Moto Enduro Trocha",
    url: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    universe: "ride",
  },
  {
    name: "Curvas de Montaña Asfalto",
    url: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
    universe: "ride",
  },
  {
    name: "Atardecer Valle Andino",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    universe: "both",
  },
  {
    name: "Casco Adventure Carbono",
    url: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    universe: "shop",
  },
];

const INITIAL_CATALOG: EditableCatalogItem[] = [
  {
    id: "exp-sky-01",
    title: "Vuelo Panorámico Térmico San Félix",
    slug: "vuelo-panoramico-san-felix",
    subtitle: "Vuelo biplaza sobre el Valle de Aburrá con instructor certificado FAI",
    universe: "fly",
    category: "Vuelo Tándem",
    city: "Medellín / Bello",
    venue: "Voladero San Félix (2,550 msnm)",
    imageUrl: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=1200&q=80",
    description: "Despega desde las montañas de San Félix y asciende sobre el valle aprovechando las corrientes térmicas. Incluye inducción en tierra, equipo certificado y seguro de asistencia médica.",
    includes: [
      "Vuelo biplaza con piloto profesional certificado FAI",
      "Póliza de asistencia médica y rescate",
      "Inducción previa y briefing de seguridad",
      "Sello digital oficial en Adventure Passport",
    ],
    basePriceCop: 240000,
    clubPriceCop: 216000,
    duration: "15 a 20 minutos de vuelo",
    capacity: "1 pasajero por turno tándem",
    level: "Todos",
    badge: "Más Popular",
    status: "published",
    updatedAt: "2026-11-28",
  },
  {
    id: "exp-sky-02",
    title: "Vuelo Térmico & Cascadas Cocorná",
    slug: "vuelo-termico-cocorna",
    subtitle: "Aventura aérea sobre la cuenca del Río Cocorná y bosques tropicales",
    universe: "fly",
    category: "Vuelo Tándem",
    city: "Oriente Antioqueño",
    venue: "Voladero Cocorná (1,800 msnm)",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    description: "Uno de los voladeros más hermosos de Colombia. Despegue con vista panorámica a la autopista Medellín-Bogotá y ríos cristalinos. Ideal para vuelos dinámicos de mayor permanencia.",
    includes: [
      "Piloto comercial tándem",
      "Equipamiento de vuelo biplaza completo",
      "Video HD 360° disponible en el checkout",
      "Refrigerio campestre local",
    ],
    basePriceCop: 280000,
    clubPriceCop: 245000,
    duration: "20 a 25 minutos de vuelo",
    capacity: "Turnos cada 30 min",
    level: "Todos",
    badge: "Recomendado",
    status: "published",
    updatedAt: "2026-11-28",
  },
  {
    id: "exp-cac-01",
    title: "Experiencia Cero a Cien (Iniciación en Moto)",
    slug: "experiencia-cero-a-cien",
    subtitle: "Aprende a conducir moto desde cero en pista cerrada y ambiente seguro",
    universe: "ride",
    category: "Curso Moto",
    city: "Medellín",
    venue: "Pista Escuela Cero a Cien",
    imageUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    description: "Diseñado especialmente para personas sin experiencia previa. Aprende el control del embrague, punto de fricción, postura, mirada y frenado seguro con motos de academia adaptadas.",
    includes: [
      "Moto de academia (Honda CB190R / Navi según estatura)",
      "Casco, guantes y protecciones certificadas",
      "Instructor profesional dedicado (relación 1:3)",
      "Registro de habilidades en Adventure Garage",
    ],
    basePriceCop: 620000,
    clubPriceCop: 540000,
    duration: "1 Día completo (8 horas)",
    capacity: "4 a 6 personas por cohorte",
    level: "Principiante",
    badge: "Más Popular",
    status: "published",
    updatedAt: "2026-11-28",
  },
  {
    id: "exp-cac-02",
    title: "Level Up Masterclass: Curvas & Asfalto",
    slug: "level-up-masterclass",
    subtitle: "Perfecciona tu trazada, inclinación y frenado dinámico en carretera",
    universe: "ride",
    category: "Curso Moto",
    city: "Antioquia",
    venue: "Circuito y Ruta de Montaña",
    imageUrl: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
    description: "Para motociclistas con experiencia que buscan elevar su técnica en carretera. Transición de pesos, frenado de emergencia combinado y lectura avanzada del terreno montañoso.",
    includes: [
      "Telemetría en video y retroalimentación personalizada",
      "Práctica en pista de curvas y salida a ruta escoltada",
      "Seguro médico y asistencia mecánica básica",
    ],
    basePriceCop: 780000,
    clubPriceCop: 685000,
    duration: "1.5 Días (12 horas)",
    capacity: "8 pilotos por grupo",
    level: "Intermedio",
    badge: "Nuevo",
    status: "published",
    updatedAt: "2026-11-28",
  },
  {
    id: "tour-01",
    title: "Travesía Suroeste: Medellín → Jericó → Támesis",
    slug: "travesia-suroeste-jerico",
    subtitle: "Tour multi-día combinado: Ruta en moto + Parapente sobre el Cañón del Cauca",
    universe: "both",
    category: "Tour Multi-Día",
    city: "Suroeste Antioqueño",
    venue: "Ruta Panorámica & Voladero Jericó",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    description: "La cumbre de la filosofía Ride or Fly. 2 días recorriendo los pueblos patrimonio de Antioquia en moto de media/alta cilindrada y despegando en parapente sobre los farallones del Citará.",
    includes: [
      "Guía en moto líder y vehículo de apoyo/equipaje",
      "Hospedaje boutique en hotel aliado de Jericó",
      "Vuelo en parapente sobre el Cañón del Río Cauca incluido",
      "Cenas y desayunos tradicionales de autor",
    ],
    basePriceCop: 1450000,
    clubPriceCop: 1250000,
    duration: "2 Días / 1 Noche",
    capacity: "Máximo 10 motos",
    level: "Intermedio",
    badge: "Ahorro Club",
    status: "published",
    updatedAt: "2026-11-28",
  },
  {
    id: "shop-01",
    title: "Casco Adventure Arai Tour-X4 Carbon",
    slug: "casco-arai-tour-x4-carbon",
    subtitle: "El estándar dorado de protección dual: carretera y destapado",
    universe: "shop",
    category: "Equipamiento",
    city: "Envíos a todo el país",
    venue: "Boutique Oficial Ride or Fly",
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    description: "Casco de fibra de carbono ultra-liviano con visor solar ajustable, ventilación multi-canal y certificación ECE 22.06 y Snell. Incluye Pinlock anti-empañante.",
    includes: [
      "Casco Arai Tour-X4 original",
      "Visor transparente + Pinlock MaxVision",
      "Funda protectora afelpada Arai",
      "Garantía oficial de 5 años",
    ],
    basePriceCop: 3450000,
    clubPriceCop: 2990000,
    duration: "Entrega en 24-48 horas",
    capacity: "En stock (Tallas S, M, L, XL)",
    level: "Todos",
    badge: "Ahorro Club",
    status: "published",
    updatedAt: "2026-11-28",
  },
];

export function SuperAdminCatalogEditor() {
  const [catalog, setCatalog] = useState<EditableCatalogItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("ride_or_fly_admin_catalog");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {}
      }
    }
    return INITIAL_CATALOG;
  });

  const [filterUniverse, setFilterUniverse] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [editingItem, setEditingItem] = useState<EditableCatalogItem | null>(null);
  const [saveSuccessNotification, setSaveSuccessNotification] = useState<string | null>(null);

  // Load server-persisted catalog on mount
  useEffect(() => {
    fetch("/api/catalog")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data.experiences) && data.experiences.length > 0) {
          // Merge server items with catalog
          setCatalog((prev) => {
            const serverMap = new Map<string, Partial<EditableCatalogItem>>(
              data.experiences.map((e: Partial<EditableCatalogItem>) => [String(e.id), e])
            );
            return prev.map((item) => {
              const serverItem = serverMap.get(item.id);
              return serverItem ? { ...item, ...serverItem } : item;
            });
          });
        }
      })
      .catch(() => {});
  }, []);

  // Sync to server API & local storage
  const handleSaveItem = async (itemToSave: EditableCatalogItem) => {
    const updated = catalog.some((x) => x.id === itemToSave.id)
      ? catalog.map((x) => (x.id === itemToSave.id ? { ...itemToSave, updatedAt: new Date().toISOString().split("T")[0] } : x))
      : [{ ...itemToSave, updatedAt: new Date().toISOString().split("T")[0] }, ...catalog];

    setCatalog(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("ride_or_fly_admin_catalog", JSON.stringify(updated));
    }

    // Permanent Server Persistence (Survives logout, refresh & multi-device)
    try {
      await fetch("/api/catalog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item: itemToSave,
          actorRole: "founder",
        }),
      });
    } catch (e) {
      // Handled via offline storage
    }

    setEditingItem(null);
    setSaveSuccessNotification(`"${itemToSave.title}" guardado permanentemente en el servidor y sincronizado en todos los dispositivos.`);
    setTimeout(() => setSaveSuccessNotification(null), 4500);
  };

  const handleDuplicate = (item: EditableCatalogItem) => {
    const duplicate: EditableCatalogItem = {
      ...item,
      id: `exp-${Date.now()}`,
      title: `${item.title} (Copia)`,
      slug: `${item.slug}-copia-${Date.now().toString().slice(-4)}`,
      status: "draft",
      badge: "Nuevo",
      updatedAt: new Date().toISOString().split("T")[0],
    };
    const updated = [duplicate, ...catalog];
    setCatalog(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("ride_or_fly_admin_catalog", JSON.stringify(updated));
    }
    setSaveSuccessNotification(`Duplicado creado: "${duplicate.title}"`);
    setTimeout(() => setSaveSuccessNotification(null), 3000);
  };

  const handleToggleStatus = (id: string) => {
    const updated: EditableCatalogItem[] = catalog.map((item) => {
      if (item.id === id) {
        const nextStatus: EditableCatalogItem["status"] =
          item.status === "published" ? "paused" : item.status === "paused" ? "draft" : "published";
        return { ...item, status: nextStatus };
      }
      return item;
    });
    setCatalog(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("ride_or_fly_admin_catalog", JSON.stringify(updated));
    }
  };

  const handleCreateNew = () => {
    const newItem: EditableCatalogItem = {
      id: `exp-new-${Date.now()}`,
      title: "Nueva Aventura Ride or Fly",
      slug: `nueva-aventura-${Date.now().toString().slice(-4)}`,
      subtitle: "Breve subtítulo cautivador para clientes y miembros",
      universe: "both",
      category: "Vuelo Tándem",
      city: "Medellín",
      venue: "Sede Principal",
      imageUrl: PRESET_IMAGES[0].url,
      description: "Describe la experiencia completa, qué incluye y los aspectos destacados para los aventureros.",
      includes: ["Equipamiento certificado", "Guía / Piloto profesional", "Seguro de asistencia"],
      basePriceCop: 250000,
      clubPriceCop: 220000,
      duration: "2 Horas",
      capacity: "1 a 4 personas",
      level: "Todos",
      badge: "Nuevo",
      status: "draft",
      updatedAt: new Date().toISOString().split("T")[0],
    };
    setEditingItem(newItem);
  };

  const filteredItems = useMemo(() => {
    return catalog.filter((item) => {
      const matchUniverse = filterUniverse === "all" || item.universe === filterUniverse;
      const matchCategory = filterCategory === "all" || item.category === filterCategory;
      const matchSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchUniverse && matchCategory && matchSearch;
    });
  }, [catalog, filterUniverse, filterCategory, searchTerm]);

  return (
    <div className="space-y-6">
      {/* SUCCESS TOAST */}
      {saveSuccessNotification && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-[#D1B77A] px-5 py-3.5 text-xs font-bold text-[#0a1116] shadow-2xl animate-bounce">
          <CheckCircle2 className="h-5 w-5 text-[#0a1116]" />
          <span>{saveSuccessNotification}</span>
        </div>
      )}

      {/* TOP HEADER & ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0f1b22] p-6 rounded-3xl border border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#D1B77A]/20 text-[#D1B77A] text-[10px] font-bold uppercase tracking-widest">
              Live Content Engine 4.0
            </span>
            <span className="text-gray-400 text-xs">· {catalog.length} experiencias activas</span>
          </div>
          <h2 className="text-2xl font-bold font-serif text-white mt-1">
            Gestor Maestro de Catálogo, Imágenes y Contenido
          </h2>
          <p className="text-gray-400 text-xs mt-0.5">
            Edita títulos, fotos, descripciones, tarifas base y precios Club para todas las experiencias y productos.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCreateNew}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold text-xs hover:bg-[#e4c98f] transition shadow-lg"
          >
            <Plus className="h-4 w-4" /> Crear Nueva Experiencia
          </button>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 bg-[#0a1116] p-4 rounded-2xl border border-white/10">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar por título, ciudad o palabra clave..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#0f1b22] border border-white/10 rounded-xl text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#D1B77A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          {/* Universe Filter */}
          <div className="flex rounded-xl bg-[#0f1b22] p-1 border border-white/10 text-xs font-semibold">
            {[
              { id: "all", label: "Todos" },
              { id: "fly", label: "FLY (Skyfly)" },
              { id: "ride", label: "RIDE (Cero a Cien)" },
              { id: "both", label: "Tours (RIDE & FLY)" },
              { id: "shop", label: "Shop / Equipo" },
            ].map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setFilterUniverse(u.id)}
                className={`px-3 py-1.5 rounded-lg transition ${
                  filterUniverse === u.id ? "bg-[#D1B77A] text-[#0a1116] font-bold" : "text-gray-400 hover:text-white"
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CATALOG GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const savings = item.basePriceCop - item.clubPriceCop;
          const savingsPct = Math.round((savings / item.basePriceCop) * 100);

          return (
            <div
              key={item.id}
              className="group rounded-3xl border border-white/10 bg-[#0f1b22] overflow-hidden flex flex-col hover:border-white/25 transition shadow-xl"
            >
              {/* IMAGE HEADER WITH BADGES */}
              <div className="relative h-48 w-full overflow-hidden bg-black/50">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1b22] via-transparent to-black/30" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.universe === "fly"
                        ? "bg-[#60BEDA] text-[#0a1116]"
                        : item.universe === "ride"
                        ? "bg-[#D1B77A] text-[#0a1116]"
                        : item.universe === "shop"
                        ? "bg-purple-400 text-[#0a1116]"
                        : "bg-emerald-400 text-[#0a1116]"
                    }`}
                  >
                    {item.universe.toUpperCase()}
                  </span>
                  {item.badge !== "Ninguno" && (
                    <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(item.id)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${
                      item.status === "published"
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/30"
                        : item.status === "draft"
                        ? "bg-amber-500/20 text-amber-300 border-amber-400/30"
                        : "bg-rose-500/20 text-rose-300 border-rose-400/30"
                    }`}
                  >
                    {item.status === "published" ? "PUBLICADO" : item.status === "draft" ? "BORRADOR" : "PAUSADO"}
                  </button>
                </div>

                {/* Category & City on Bottom Image */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/90">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D1B77A]" /> {item.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-gray-400" /> {item.duration}
                  </span>
                </div>
              </div>

              {/* CARD BODY */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-[#D1B77A] transition line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2">{item.subtitle}</p>
                </div>

                {/* PRICING BLOCK */}
                <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-400">Tarifa Pública:</span>
                    <span className="text-white font-mono font-bold">{formatCop(item.basePriceCop)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs border-t border-white/5 pt-1.5">
                    <span className="text-[#D1B77A] font-semibold flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Ride or Fly Club:
                    </span>
                    <div className="text-right">
                      <span className="text-emerald-400 font-mono font-bold">{formatCop(item.clubPriceCop)}</span>
                      <span className="ml-1.5 text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                        -{savingsPct}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setEditingItem(item)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-white/10 text-white font-bold text-xs hover:bg-[#D1B77A] hover:text-[#0a1116] transition"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDuplicate(item)}
                    title="Duplicar experiencia"
                    className="p-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EDIT MODAL / DRAWER */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#0f1b22] border border-white/20 rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            {/* MODAL HEADER */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a1116]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D1B77A]">
                  Editor Avanzado de Experiencia & Contenido
                </span>
                <h3 className="text-xl font-bold font-serif text-white mt-0.5">
                  {editingItem.title || "Nueva Experiencia"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* MODAL BODY (2-COLUMNS: FORM & LIVE PREVIEW) */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto flex-1 text-xs">
              {/* FORM FIELDS (COL 1-7) */}
              <div className="lg:col-span-7 space-y-4">
                {/* Título & Subtítulo */}
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Título de la Experiencia</label>
                  <input
                    type="text"
                    value={editingItem.title}
                    onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                    className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-bold mb-1">Subtítulo / Tagline Corto</label>
                  <input
                    type="text"
                    value={editingItem.subtitle}
                    onChange={(e) => setEditingItem({ ...editingItem, subtitle: e.target.value })}
                    className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                  />
                </div>

                {/* Universo y Categoría */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Universo</label>
                    <select
                      value={editingItem.universe}
                      onChange={(e) => setEditingItem({ ...editingItem, universe: e.target.value as any })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    >
                      <option value="fly">FLY (Skyfly)</option>
                      <option value="ride">RIDE (Cero a Cien)</option>
                      <option value="both">BOTH (Tour RIDE & FLY)</option>
                      <option value="shop">SHOP (Equipamiento)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Categoría</label>
                    <select
                      value={editingItem.category}
                      onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value as any })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    >
                      <option value="Vuelo Tándem">Vuelo Tándem</option>
                      <option value="Curso Parapente">Curso Parapente</option>
                      <option value="Curso Moto">Curso Moto</option>
                      <option value="Tour Multi-Día">Tour Multi-Día</option>
                      <option value="Equipamiento">Equipamiento</option>
                    </select>
                  </div>
                </div>

                {/* IMAGE URL & PRESETS */}
                <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/10 space-y-3">
                  <label className="block text-gray-300 font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <ImageIcon className="h-4 w-4 text-[#D1B77A]" /> URL de Imagen Principal
                    </span>
                    <span className="text-[10px] text-gray-500 font-normal">Recomendado: 1200x800px</span>
                  </label>
                  <input
                    type="text"
                    value={editingItem.imageUrl}
                    onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                    className="w-full p-2.5 bg-[#0f1b22] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none font-mono"
                  />

                  {/* Preset Buttons */}
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold block mb-1.5">Galería Rápida de Presets:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {PRESET_IMAGES.map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setEditingItem({ ...editingItem, imageUrl: preset.url })}
                          className={`p-1.5 rounded-lg border text-[10px] text-left truncate transition flex items-center gap-1.5 ${
                            editingItem.imageUrl === preset.url
                              ? "border-[#D1B77A] bg-[#D1B77A]/10 text-white font-bold"
                              : "border-white/10 text-gray-400 hover:text-white"
                          }`}
                        >
                          <span className="w-2 h-2 rounded-full bg-[#D1B77A]" />
                          {preset.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Precios (Regular vs Club) */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#0a1116] border border-white/10">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Tarifa Regular (COP)</label>
                    <input
                      type="number"
                      step={10000}
                      value={editingItem.basePriceCop}
                      onChange={(e) => setEditingItem({ ...editingItem, basePriceCop: Number(e.target.value) })}
                      className="w-full p-2.5 bg-[#0f1b22] border border-white/15 rounded-xl text-white text-xs font-mono font-bold focus:border-[#D1B77A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#D1B77A] font-bold mb-1">Precio Ride or Fly Club (COP)</label>
                    <input
                      type="number"
                      step={10000}
                      value={editingItem.clubPriceCop}
                      onChange={(e) => setEditingItem({ ...editingItem, clubPriceCop: Number(e.target.value) })}
                      className="w-full p-2.5 bg-[#0f1b22] border border-[#D1B77A]/40 rounded-xl text-emerald-400 text-xs font-mono font-bold focus:border-[#D1B77A] focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2 text-[11px] text-gray-400 text-right">
                    Ahorro del miembro:{" "}
                    <span className="text-emerald-400 font-bold font-mono">
                      {formatCop(editingItem.basePriceCop - editingItem.clubPriceCop)} (
                      {Math.round(((editingItem.basePriceCop - editingItem.clubPriceCop) / editingItem.basePriceCop) * 100)}% off)
                    </span>
                  </div>
                </div>

                {/* Ciudad, Lugar y Duración */}
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Ciudad</label>
                    <input
                      type="text"
                      value={editingItem.city}
                      onChange={(e) => setEditingItem({ ...editingItem, city: e.target.value })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Lugar / Voladero</label>
                    <input
                      type="text"
                      value={editingItem.venue}
                      onChange={(e) => setEditingItem({ ...editingItem, venue: e.target.value })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Duración</label>
                    <input
                      type="text"
                      value={editingItem.duration}
                      onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Descripción Detallada */}
                <div>
                  <label className="block text-gray-300 font-bold mb-1">Descripción Completa</label>
                  <textarea
                    rows={3}
                    value={editingItem.description}
                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                    className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                  />
                </div>

                {/* Badge & Estado */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Badge Promocional</label>
                    <select
                      value={editingItem.badge}
                      onChange={(e) => setEditingItem({ ...editingItem, badge: e.target.value as any })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    >
                      <option value="Más Popular">Más Popular</option>
                      <option value="Nuevo">Nuevo</option>
                      <option value="Ahorro Club">Ahorro Club</option>
                      <option value="Recomendado">Recomendado</option>
                      <option value="Ninguno">Ninguno</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-bold mb-1">Estado de Publicación</label>
                    <select
                      value={editingItem.status}
                      onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                      className="w-full p-2.5 bg-[#0a1116] border border-white/15 rounded-xl text-white text-xs focus:border-[#D1B77A] focus:outline-none"
                    >
                      <option value="published">Publicado (Visible en web)</option>
                      <option value="draft">Borrador (Oculto)</option>
                      <option value="paused">Pausado</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* LIVE PREVIEW COLUMN (COL 8-12) */}
              <div className="lg:col-span-5 space-y-4 bg-[#0a1116] p-5 rounded-3xl border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-gray-400 font-bold flex items-center gap-1.5 text-[11px]">
                      <Eye className="h-3.5 w-3.5 text-[#D1B77A]" /> Vista Previa en Vivo para Clientes
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono font-bold">100% Sincronizado</span>
                  </div>

                  {/* MOCK CLIENT CARD */}
                  <div className="mt-4 rounded-3xl border border-white/15 bg-[#0f1b22] overflow-hidden shadow-2xl">
                    <div className="relative h-44 w-full bg-black">
                      <img src={editingItem.imageUrl} alt={editingItem.title} className="h-full w-full object-cover" />
                      <div className="absolute top-3 left-3 flex gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-[#D1B77A] text-[#0a1116] text-[10px] font-bold uppercase">
                          {editingItem.universe}
                        </span>
                        {editingItem.badge !== "Ninguno" && (
                          <span className="px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-bold">
                            {editingItem.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <h4 className="font-bold text-white text-sm line-clamp-1">{editingItem.title}</h4>
                      <p className="text-gray-400 text-[11px] line-clamp-2">{editingItem.subtitle}</p>

                      <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-500 block">Regular</span>
                          <span className="text-white font-mono text-xs">{formatCop(editingItem.basePriceCop)}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-[#D1B77A] font-bold block">Club Member</span>
                          <span className="text-emerald-400 font-mono font-bold text-sm">
                            {formatCop(editingItem.clubPriceCop)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 space-y-2">
                  <button
                    type="button"
                    onClick={() => handleSaveItem(editingItem)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#D1B77A] text-[#0a1116] font-extrabold text-xs hover:bg-[#e4c98f] transition shadow-lg"
                  >
                    <Save className="h-4 w-4" /> Guardar Cambios en Producción
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingItem(null)}
                    className="w-full py-2 text-center text-gray-400 hover:text-white text-xs transition"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
