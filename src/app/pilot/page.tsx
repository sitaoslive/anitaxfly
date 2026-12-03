"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Camera,
  CheckCircle2,
  CloudSun,
  ShieldAlert,
  Wind,
  XCircle,
  QrCode,
  Gauge,
  Navigation,
  Clock,
  User,
  ShieldCheck,
  Sparkles,
  Phone,
  FileCheck,
  Check,
  Play,
  RotateCcw,
  UploadCloud,
  ChevronRight,
  Sliders,
  DollarSign,
  AlertTriangle,
  Award,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import { OperatorListingManager } from "@/components/ops/OperatorListingManager";
import { LiveBookingsDispatchPanel } from "@/components/ops/LiveBookingsDispatchPanel";

export default function PilotOSCockpitPage() {
  // Turn Queue State
  const [turnPosition, setTurnPosition] = useState(1);
  const [isTurnActive, setIsTurnActive] = useState(true);

  // Weather & Human Flight Authorization
  const [humanFlightAuthorized, setHumanFlightAuthorized] = useState(true);
  const [windSpeedKt, setWindSpeedKt] = useState(12);
  const [gustsKt, setGustsKt] = useState(16);
  const [thermalLift, setThermalLift] = useState("+2.6 m/s");

  // Active Flight Dispatch State
  const [flightStatus, setFlightStatus] = useState<"assigned" | "accepted" | "in_flight" | "landed" | "completed">("assigned");
  const [qrScanned, setQrScanned] = useState(false);
  const [flightSeconds, setFlightSeconds] = useState(0);
  const [flightsCompletedToday, setFlightsCompletedToday] = useState(3);
  const [todayEarningsCop, setTodayEarningsCop] = useState(510000);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  // Pre-flight Checklist
  const [checklist, setChecklist] = useState({
    harness: true,
    reservePin: true,
    radioFreq: true,
    passengerBriefing: false,
  });

  // Media upload simulation
  const [mediaUploading, setMediaUploading] = useState(false);
  const [mediaUploaded, setMediaUploaded] = useState(false);
  const [signedUrlGenerated, setSignedUrlGenerated] = useState(false);

  // Flight Timer Effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (flightStatus === "in_flight") {
      timer = setInterval(() => {
        setFlightSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [flightStatus]);

  const allChecklistDone = Object.values(checklist).every(Boolean);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSimulateQRScan = () => {
    setQrScanned(true);
    setChecklist((prev) => ({ ...prev, passengerBriefing: true }));
  };

  const handleStartFlight = () => {
    if (!humanFlightAuthorized) {
      notify("Operación en tierra: Las condiciones meteorológicas no cuentan con autorización humana del piloto al mando.");
      return;
    }
    if (!allChecklistDone) {
      notify("Completa los 4 puntos del checklist pre-vuelo antes de iniciar el despegue.");
      return;
    }
    setFlightStatus("in_flight");
    setFlightSeconds(0);
    notify("Despegue registrado. Cronómetro de vuelo activo.");
  };

  const handleLandFlight = () => {
    setFlightStatus("landed");
    notify("Aterrizaje seguro confirmado. Ahora puedes subir el pack GoPro 4K.");
  };

  const handleUploadMedia = () => {
    setMediaUploading(true);
    setTimeout(() => {
      setMediaUploading(false);
      setMediaUploaded(true);
      setSignedUrlGenerated(true);
      notify("18 archivos 4K subidos a vault privado y URL firmada generada.");
    }, 1000);
  };

  const handleCompleteMission = () => {
    setFlightStatus("completed");
    setFlightsCompletedToday((n) => n + 1);
    setTodayEarningsCop((e) => e + 215000);
    notify("¡Vuelo finalizado con éxito! Memorias 4K enviadas al Adventure Passport y liquidación acreditada.");
  };

  const handleNextPassenger = () => {
    setFlightStatus("assigned");
    setQrScanned(false);
    setFlightSeconds(0);
    setMediaUploaded(false);
    setSignedUrlGenerated(false);
    setChecklist({ harness: true, reservePin: true, radioFreq: true, passengerBriefing: false });
    setTurnPosition((p) => (p >= 3 ? 1 : p + 1));
    notify("Siguiente pasajero en turno cargado en el Cockpit.");
  };

  const handleToggleWindSimulation = () => {
    if (windSpeedKt < 25) {
      setWindSpeedKt(28);
      setGustsKt(34);
      setThermalLift("+4.8 m/s");
      notify("Alerta de ráfaga fuerte (34 km/h): evalúa manualmente si debes suspender el despegue.");
    } else {
      setWindSpeedKt(12);
      setGustsKt(16);
      setThermalLift("+2.6 m/s");
      notify("Condiciones de viento estabilizadas en 12 km/h NE.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Skyfly Pilot OS Cockpit 4.0 · Operaciones de Vuelo Tándem, Turnos, Seguridad Aérea y Liquidación en Tiempo Real." />

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-2xl border border-emerald-500/40 bg-[#172B21] px-5 py-3 text-xs font-bold text-emerald-300 shadow-2xl flex items-center gap-2 max-w-md">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f1b22]/95 backdrop-blur-xl px-6 py-4 shadow-xl">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-[#60BEDA]/20 border border-[#60BEDA]/40 flex items-center justify-center text-[#60BEDA]">
              <Wind className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#60BEDA]">
                  Skyfly Pilot OS · Cockpit Oficial
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  Piloto Activo
                </span>
              </div>
              <h1 className="text-xl font-bold font-serif text-white">Capitán Alejandro Vélez · Licencia FAI #8492</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-gray-400 block font-mono">Voladero San Félix</span>
              <span className="text-xs text-white font-bold">Pista Principal (2,550 msnm)</span>
            </div>
            <Link
              href="/skyfly"
              className="px-4 py-2 rounded-full border border-white/15 text-xs font-bold text-white hover:bg-white/10 transition"
            >
              Portal Skyfly
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 space-y-6">
        {/* TOP STATUS BAR: TURN ROSTER + WEATHER TELEMETRY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* TURN ROSTER CARD (COL 1-5) */}
          <div className="lg:col-span-5 p-5 rounded-3xl border border-white/10 bg-[#0f1b22] flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
                <Navigation className="h-4 w-4 text-[#D1B77A]" /> Turno de Despegue en Voladero
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#D1B77A]/20 text-[#D1B77A] text-xs font-bold font-mono">
                TURNO #1 EN PISTA
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/5 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">Estado de Asignación:</p>
                <p className="text-base font-bold text-white mt-0.5">Listo para Despegue Inmediato</p>
                <p className="text-[11px] text-gray-500 mt-1">Siguiente en fila: Carlos M. (Turno #2) · Andrés V. (Turno #3)</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <Check className="h-6 w-6 stroke-[3]" />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 pt-2 border-t border-white/5 font-mono">
              <span>Vuelos Realizados Hoy: <strong className="text-white">{flightsCompletedToday}</strong></span>
              <span>Acumulado Hoy: <strong className="text-emerald-400">{formatCop(todayEarningsCop)}</strong></span>
            </div>
          </div>

          {/* REAL-TIME WEATHER TELEMETRY CARD (COL 6-12) */}
          <div className="lg:col-span-7 p-5 rounded-3xl border border-[#60BEDA]/30 bg-[#0f1b22] flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CloudSun className="h-4 w-4 text-[#60BEDA]" />
                <span className="text-xs font-bold text-white">Telemetría de Viento & Atmósfera en Vivo</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleWindSimulation}
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-[#60BEDA] hover:bg-white/15 transition"
                >
                  {windSpeedKt < 25 ? "Simular Ráfaga 34 km/h" : "Restaurar Clima Óptimo"}
                </button>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>

            {/* TELEMETRY GAUGES */}
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                <span className="text-[10px] text-gray-400 block">Viento Base</span>
                <span className="text-lg font-bold font-mono text-[#60BEDA]">{windSpeedKt} km/h</span>
                <span className="text-[9px] text-gray-500 block">Dirección NE</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                <span className="text-[10px] text-gray-400 block">Ráfagas</span>
                <span className="text-lg font-bold font-mono text-amber-300">{gustsKt} km/h</span>
                <span className="text-[9px] text-emerald-400 block">Dentro de norma</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                <span className="text-[10px] text-gray-400 block">Ascendencia</span>
                <span className="text-lg font-bold font-mono text-emerald-400">{thermalLift}</span>
                <span className="text-[9px] text-gray-500 block">Térmica suave</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5">
                <span className="text-[10px] text-gray-400 block">Base de Nube</span>
                <span className="text-lg font-bold font-mono text-white">2,850 m</span>
                <span className="text-[9px] text-emerald-400 block">+300m despeje</span>
              </div>
            </div>

            {/* HUMAN CLEARANCE DECISION GATE (AGENTS.MD COMPLIANCE) */}
            <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className={`h-5 w-5 ${humanFlightAuthorized ? "text-emerald-400" : "text-rose-400"}`} />
                <div>
                  <p className="text-xs font-bold text-white">
                    {humanFlightAuthorized ? "Condiciones Autorizadas por Piloto al Mando" : "Despegue Suspendido por Seguridad"}
                  </p>
                  <p className="text-[10px] text-gray-400">
                    Regla de seguridad: La plataforma nunca autoriza despegues de forma automática.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHumanFlightAuthorized(!humanFlightAuthorized)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition ${
                  humanFlightAuthorized
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                    : "bg-rose-500/20 text-rose-300 border border-rose-400/30"
                }`}
              >
                {humanFlightAuthorized ? "Apto para Biplaza" : "Suspender Vuelo"}
              </button>
            </div>
          </div>
        </div>

        {/* ACTIVE PASSENGER & FLIGHT MISSION COCKPIT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* MAIN MISSION CONTROL (COL 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            {/* PASSENGER PROFILE & VERIFICATION CARD */}
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-[#D1B77A]/20 border border-[#D1B77A]/40 flex items-center justify-center text-[#D1B77A] font-bold text-lg font-serif">
                    MG
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#D1B77A] uppercase tracking-wider">
                      Pasajero Asignado · Vuelo 10:30 a. m.
                    </span>
                    <h3 className="text-lg font-bold text-white">María Camila Gómez</h3>
                    <p className="text-xs text-gray-400">C.C. 1.020.485.*** · Celular: +57 314 892 ****</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="px-3 py-1 rounded-full bg-[#60BEDA]/20 text-[#60BEDA] text-xs font-bold border border-[#60BEDA]/30">
                    Vuelo Térmico + Video 4K
                  </span>
                </div>
              </div>

              {/* HEALTH PASS & SAFETY DATA VERIFIED (RLS PROTECTED) */}
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5 space-y-1">
                  <span className="text-gray-500 text-[10px]">Peso Declarado:</span>
                  <p className="text-white font-mono font-bold text-sm">62 kg</p>
                  <span className="text-[10px] text-emerald-400 font-bold">✓ En Rango (40-110 kg)</span>
                </div>

                <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5 space-y-1">
                  <span className="text-gray-500 text-[10px]">EPS / Asistencia:</span>
                  <p className="text-white font-mono font-bold text-sm">SURA EPS</p>
                  <span className="text-[10px] text-emerald-400 font-bold">✓ Póliza Vigente</span>
                </div>

                <div className="p-3 rounded-2xl bg-[#0a1116] border border-white/5 space-y-1">
                  <span className="text-gray-500 text-[10px]">Consentimiento:</span>
                  <p className="text-white font-mono font-bold text-sm">Firmado Digital</p>
                  <span className="text-[10px] text-emerald-400 font-bold">✓ Ley 1581 Validada</span>
                </div>
              </div>

              {/* QR CHECK-IN SCANNER SIMULATOR */}
              <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${qrScanned ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-white"}`}>
                    <QrCode className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-xs">
                      {qrScanned ? "Check-in de Pasajero Confirmado" : "Validación de Acceso al Voladero"}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {qrScanned ? "Código QR verificado en pista · Pasajero presente" : "Escanea el QR del Adventure Passport del pasajero"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSimulateQRScan}
                  disabled={qrScanned}
                  className={`px-4 py-2 rounded-full font-bold text-xs transition ${
                    qrScanned
                      ? "bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 cursor-default"
                      : "bg-[#D1B77A] text-[#0a1116] hover:bg-[#e2c78a]"
                  }`}
                >
                  {qrScanned ? "✓ QR Verificado" : "Escanear QR de Pasajero"}
                </button>
              </div>

              {/* PRE-FLIGHT 4-POINT OPERATIONAL CHECKLIST */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                  <span>Protocolo de Seguridad Pre-Vuelo</span>
                  <span className="text-[#D1B77A] font-mono text-[10px]">
                    {Object.values(checklist).filter(Boolean).length}/4 Completados
                  </span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0a1116] border border-white/5 cursor-pointer hover:border-white/20 transition">
                    <input
                      type="checkbox"
                      checked={checklist.harness}
                      onChange={(e) => setChecklist({ ...checklist, harness: e.target.checked })}
                      className="rounded accent-[#D1B77A] h-4 w-4"
                    />
                    <span className="text-gray-300 text-[11px]">1. Arnés & Mosquetones Asegurados</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0a1116] border border-white/5 cursor-pointer hover:border-white/20 transition">
                    <input
                      type="checkbox"
                      checked={checklist.reservePin}
                      onChange={(e) => setChecklist({ ...checklist, reservePin: e.target.checked })}
                      className="rounded accent-[#D1B77A] h-4 w-4"
                    />
                    <span className="text-gray-300 text-[11px]">2. Pasador Paracaídas de Reserva</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0a1116] border border-white/5 cursor-pointer hover:border-white/20 transition">
                    <input
                      type="checkbox"
                      checked={checklist.radioFreq}
                      onChange={(e) => setChecklist({ ...checklist, radioFreq: e.target.checked })}
                      className="rounded accent-[#D1B77A] h-4 w-4"
                    />
                    <span className="text-gray-300 text-[11px]">3. Radio Frecuencia 144.300 MHz</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#0a1116] border border-white/5 cursor-pointer hover:border-white/20 transition">
                    <input
                      type="checkbox"
                      checked={checklist.passengerBriefing}
                      onChange={(e) => setChecklist({ ...checklist, passengerBriefing: e.target.checked })}
                      className="rounded accent-[#D1B77A] h-4 w-4"
                    />
                    <span className="text-gray-300 text-[11px]">4. Briefing de Despegue a Pasajero</span>
                  </label>
                </div>
              </div>

              {/* MISSION ACTION BUTTONS */}
              <div className="pt-4 border-t border-white/10">
                {flightStatus === "assigned" && (
                  <button
                    type="button"
                    onClick={handleStartFlight}
                    disabled={!allChecklistDone || !qrScanned}
                    className={`w-full py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl transition ${
                      allChecklistDone && qrScanned
                        ? "bg-[#60BEDA] text-[#0a1116] hover:bg-[#78cbe4] cursor-pointer"
                        : "bg-white/10 text-gray-500 cursor-not-allowed"
                    }`}
                  >
                    <Play className="h-5 w-5 fill-current" /> Iniciar Vuelo & Cronómetro de Vuelo
                  </button>
                )}

                {flightStatus === "in_flight" && (
                  <div className="p-4 rounded-2xl bg-[#0a1116] border border-[#60BEDA]/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#60BEDA] tracking-widest flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Vuelo en Curso
                      </span>
                      <h4 className="text-3xl font-extrabold font-mono text-white mt-1">
                        {formatTimer(flightSeconds)}
                      </h4>
                      <p className="text-[11px] text-gray-400">Altitud estimada: +320m sobre despegue</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleLandFlight}
                      className="px-6 py-3 rounded-2xl bg-amber-400 text-[#0a1116] font-extrabold text-xs hover:bg-amber-300 transition shadow-lg"
                    >
                      Aterrizaje Seguro Confirmado
                    </button>
                  </div>
                )}

                {flightStatus === "landed" && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-between">
                    <div>
                      <span className="text-emerald-400 font-bold text-xs">✓ Aterrizaje Exitoso Registrado</span>
                      <p className="text-white text-xs mt-0.5">Duración total: {formatTimer(flightSeconds)}</p>
                    </div>
                    <span className="text-xs text-gray-400">Pasa al módulo de fotos y liquidación</span>
                  </div>
                )}

                {flightStatus === "completed" && (
                  <div className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-emerald-300 font-bold text-xs">✓ Misión Completada y Liquidada</span>
                      <p className="text-gray-300 text-[11px] mt-0.5">Memorias 4K entregadas y sello registrado en Adventure Passport.</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextPassenger}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F2C894] px-4 py-2 text-xs font-extrabold text-[#0a1116] hover:bg-white transition shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Cargar Siguiente Pasajero
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ASIDE: MEDIA DELIVERY & SETTLEMENT BALANCE (COL 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            {/* MEDIA DELIVERY WORKFLOW (WF-040) */}
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#D1B77A]/20 text-[#D1B77A]">
                  <Camera className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Entrega de Fotos & Video 4K</h3>
                  <p className="text-[11px] text-gray-400">Workflow seguro: Almacenamiento privado + URL firmada</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/5 space-y-3 text-xs">
                <div className="flex items-center justify-between text-gray-400">
                  <span>Paquete del Pasajero:</span>
                  <span className="text-white font-bold">GoPro Max 360° (4K)</span>
                </div>
                <div className="flex items-center justify-between text-gray-400 border-t border-white/5 pt-2">
                  <span>Destino de Entrega:</span>
                  <span className="text-[#D1B77A] font-bold">Adventure Memories (Passport)</span>
                </div>

                {mediaUploaded && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 space-y-1">
                    <span className="font-bold flex items-center gap-1.5">
                      <Check className="h-4 w-4" /> 18 Archivos subidos y vinculados
                    </span>
                    <p className="text-[10px] text-gray-400">URL firmada enviada por WhatsApp al pasajero.</p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleUploadMedia}
                  disabled={mediaUploading || mediaUploaded || flightStatus !== "landed"}
                  className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition ${
                    mediaUploaded
                      ? "bg-white/10 text-gray-400 cursor-default"
                      : flightStatus === "landed"
                      ? "bg-[#D1B77A] text-[#0a1116] hover:bg-[#e2c78a]"
                      : "bg-white/5 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <UploadCloud className="h-4 w-4" />
                  {mediaUploading
                    ? "Subiendo archivos a Storage..."
                    : mediaUploaded
                    ? "Media Entregada con Éxito"
                    : "Subir Tomas GoPro 4K"}
                </button>
              </div>

              {flightStatus === "landed" && mediaUploaded && (
                <button
                  type="button"
                  onClick={handleCompleteMission}
                  className="w-full py-3 rounded-2xl bg-emerald-400 text-[#0a1116] font-extrabold text-xs hover:bg-emerald-300 transition shadow-lg"
                >
                  Finalizar Misión & Notificar al Pasajero
                </button>
              )}
            </div>

            {/* PILOT EARNINGS & SETTLEMENT CARD */}
            <div className="p-6 rounded-3xl border border-white/10 bg-[#0f1b22] space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5">
                  <DollarSign className="h-4 w-4 text-emerald-400" /> Billetera de Liquidaciones
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  Wompi / Bancolombia
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#0a1116] border border-white/5 space-y-2">
                <span className="text-[10px] text-gray-400">Saldo Liquidable de la Semana:</span>
                <h3 className="text-2xl font-extrabold font-mono text-white">{formatCop(1450000)}</h3>
                <p className="text-[10px] text-gray-500">Próxima dispersión bancaria automática: Viernes 5:00 p. m.</p>
              </div>

              <div className="space-y-1.5 text-xs text-gray-400">
                <div className="flex justify-between">
                  <span>Tarifa Vuelo Tándem:</span>
                  <span className="text-white font-mono">{formatCop(170000)} / vuelo</span>
                </div>
                <div className="flex justify-between">
                  <span>Comisión Entrega Video 4K:</span>
                  <span className="text-white font-mono">{formatCop(45000)} / pack</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROSTER DE VUELOS EN VIVO DESDE /CHECKOUT + GESTIÓN DE PAQUETES */}
        <div className="mt-8 space-y-8">
          <LiveBookingsDispatchPanel role="pilot" />
          <OperatorListingManager mode="pilot" ownerName="Capitán Alejandro Vélez" />
        </div>
      </main>
    </div>
  );
}
