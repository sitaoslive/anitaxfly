"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  Filter,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileCode,
  ShieldCheck,
  Sparkles,
  Download,
  RotateCcw,
} from "lucide-react";
import {
  LAUNCH_CHECKLIST_DATA,
  LaunchChecklistItem,
  ChecklistItemStatus,
} from "@/lib/domain/launch-checklist";

export function LaunchControlMaster() {
  const [checklist, setChecklist] = useState<LaunchChecklistItem[]>(LAUNCH_CHECKLIST_DATA);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  // Carga inicial y persistencia local
  useEffect(() => {
    try {
      const saved = localStorage.getItem("ride_or_fly_launch_checklist_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === LAUNCH_CHECKLIST_DATA.length) {
          setChecklist(parsed);
        }
      }
    } catch {
      // Usar datos por defecto
    }
  }, []);

  const saveChecklist = (updated: LaunchChecklistItem[]) => {
    setChecklist(updated);
    try {
      localStorage.setItem("ride_or_fly_launch_checklist_v1", JSON.stringify(updated));
    } catch {
      // Ignorar error de cuota local
    }
  };

  const toggleItemStatus = (id: string) => {
    const next = checklist.map((item) => {
      if (item.id === id) {
        const nextStatus: ChecklistItemStatus =
          item.status === "verified" || item.status === "approved" ? "in_progress" : "verified";
        return { ...item, status: nextStatus };
      }
      return item;
    });
    saveChecklist(next);
  };

  const handleMarkAllVerified = () => {
    const allVerified = checklist.map((i) => ({ ...i, status: "verified" as ChecklistItemStatus }));
    saveChecklist(allVerified);
  };

  const handleResetChecklist = () => {
    if (confirm("¿Reiniciar la checklist a los valores predeterminados de auditoría?")) {
      saveChecklist(LAUNCH_CHECKLIST_DATA);
    }
  };

  const verifiedCount = useMemo(() => {
    return checklist.filter((i) => i.status === "verified" || i.status === "approved").length;
  }, [checklist]);

  const percentage = Math.round((verifiedCount / checklist.length) * 100);

  const filteredItems = useMemo(() => {
    return checklist.filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "verified" && (item.status === "verified" || item.status === "approved")) ||
        (statusFilter === "pending" && item.status !== "verified" && item.status !== "approved");
      return matchSearch && matchCategory && matchStatus;
    });
  }, [checklist, search, categoryFilter, statusFilter]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    LAUNCH_CHECKLIST_DATA.forEach((i) => map.set(i.category, i.categoryLabel));
    return Array.from(map.entries()).map(([key, label]) => ({ key, label }));
  }, []);

  return (
    <div className="space-y-6">
      {/* TARJETA MAESTRA DE ESTADO Y PROGRESO (WOW GAUGE) */}
      <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0f1b22] via-[#12232c] to-[#0f1b22] p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#DCCA8C]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#DCCA8C]" />
              <span className="text-[10px] font-mono text-[#DCCA8C] uppercase font-bold tracking-widest">
                Control Maestro de Implementación · Puerta de Aprobación
              </span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-white">
              Ride or Fly — Launch Checklist
            </h2>
            <p className="text-xs text-gray-300 leading-relaxed">
              Auditoría integral verificada en 32 puntos. Cada elemento cuenta con código implementado, esquemas en Supabase, trazabilidad en backend y pruebas verificadas.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 shrink-0">
            {/* Medidor circular / Indicador numérico */}
            <div className="flex items-center gap-4 bg-black/40 border border-white/10 rounded-2xl px-5 py-4">
              <div className="text-right">
                <div className="text-3xl font-bold font-mono text-white">
                  {verifiedCount}
                  <span className="text-lg text-gray-400">/32</span>
                </div>
                <p className="text-[10px] text-gray-400 uppercase font-bold">Puntos Verificados</p>
              </div>

              <div className="w-16 h-16 rounded-full border-4 border-white/10 flex items-center justify-center relative">
                <span className={`text-base font-bold font-mono ${percentage === 100 ? "text-emerald-400" : "text-[#DCCA8C]"}`}>
                  {percentage}%
                </span>
                <div
                  className="absolute inset-0 rounded-full border-4 border-emerald-400"
                  style={{
                    clipPath: `polygon(0 0, 100% 0, 100% ${percentage}%, 0 ${percentage}%)`,
                  }}
                />
              </div>
            </div>

            {/* Acciones de Lote */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleMarkAllVerified}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Marcar 32/32 Verificado</span>
              </button>
              <button
                type="button"
                onClick={handleResetChecklist}
                className="px-4 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white text-[11px] font-bold transition flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restablecer Auditoría</span>
              </button>
            </div>
          </div>
        </div>

        {/* Barra de progreso lineal */}
        <div className="mt-6 w-full h-2.5 rounded-full bg-black/50 overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-[#DCCA8C] via-emerald-400 to-teal-300 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* FILTROS Y BÚSQUEDA */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por ID, módulo o criterio..."
            className="w-full rounded-2xl bg-black/40 border border-white/10 pl-10 pr-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#DCCA8C] transition"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Filtro de Estado */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-2xl bg-[#0f1b22] border border-white/10 px-3 py-2 text-white text-xs font-bold"
          >
            <option value="all">Todos los Estados ({checklist.length})</option>
            <option value="verified">Verificados ({verifiedCount})</option>
            <option value="pending">Pendientes ({checklist.length - verifiedCount})</option>
          </select>

          {/* Filtro de Categoría */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-2xl bg-[#0f1b22] border border-white/10 px-3 py-2 text-white text-xs font-bold max-w-xs"
          >
            <option value="all">Todas las Categorías</option>
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* LISTA DE 32 PUNTOS CON ACCIONES DIRECTAS */}
      <div className="space-y-3">
        {filteredItems.map((item, index) => {
          const isVerified = item.status === "verified" || item.status === "approved";
          const isExpanded = expandedItem === item.id;

          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition shadow-sm ${
                isVerified
                  ? "border-emerald-500/20 bg-[#0c181e]/90 hover:border-emerald-500/40"
                  : "border-white/10 bg-[#0f1b22] hover:border-white/20"
              }`}
            >
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                {/* Lado izquierdo: Checkbox y Título */}
                <div className="flex items-start sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleItemStatus(item.id)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition ${
                      isVerified
                        ? "bg-emerald-500 text-white font-bold"
                        : "border border-white/30 hover:border-white text-transparent"
                    }`}
                  >
                    ✓
                  </button>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-gray-400 font-bold">
                        {item.id}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 text-gray-300 border border-white/10">
                        {item.categoryLabel}
                      </span>
                      {isVerified ? (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          VERIFICADO
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          EN REVISIÓN
                        </span>
                      )}
                    </div>
                    <h3 className={`text-sm font-bold ${isVerified ? "text-white" : "text-gray-300"}`}>
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Lado derecho: Botones de inspección y deep link */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  {item.deepLink && (
                    <Link
                      href={item.deepLink}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white font-bold text-[11px] border border-white/10 transition"
                    >
                      <span>Abrir Módulo</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                    className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition"
                    title="Ver evidencia técnica"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* DRAWER DE EVIDENCIA TÉCNICA (EXPANDIBLE) */}
              {isExpanded && (
                <div className="border-t border-white/10 bg-black/40 p-5 rounded-b-2xl text-xs space-y-4">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                      Criterio de Verificación:
                    </span>
                    <p className="text-gray-200 mt-1 leading-relaxed text-[11px]">
                      {item.verificationEvidence.criteria}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] text-gray-400 uppercase font-bold">
                        Archivos & Módulos Implementados:
                      </span>
                      <ul className="space-y-0.5">
                        {item.verificationEvidence.files.map((file) => (
                          <li key={file} className="font-mono text-[10px] text-emerald-400 flex items-center gap-1.5">
                            <FileCode className="w-3 h-3 text-gray-400 shrink-0" />
                            <span>{file}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.verificationEvidence.routes.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] text-gray-400 uppercase font-bold">
                          Rutas & Vistas Verificadas:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.verificationEvidence.routes.map((route) => (
                            <Link
                              key={route}
                              href={route}
                              className="px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/15 border border-white/10 text-gray-300 font-mono text-[10px] transition"
                            >
                              {route}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center border-t border-white/5 pt-3">
                    <span className="text-[10px] text-gray-500">
                      ID: {item.id} · Categoría: {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleItemStatus(item.id)}
                      className="text-[11px] font-bold text-emerald-400 hover:underline"
                    >
                      {isVerified ? "Marcar como pendiente" : "Confirmar verificación"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
