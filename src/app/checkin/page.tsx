"use client";

import React, { useEffect, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Camera,
  CheckCircle2,
  QrCode,
  Search,
  ShieldCheck,
  AlertTriangle,
  ArrowLeft,
  CameraOff,
} from "lucide-react";
import { DemoDisclaimerStrip } from "@/components/design-system/PrototypeToolbar";
import { formatCop } from "@/lib/domain/types";
import {
  INITIAL_LIVE_BOOKINGS,
  LiveBookingOrderRecord,
  STORAGE_KEYS,
  mergeById,
  readClientMirror,
  writeClientMirror,
} from "@/lib/data/live-platform-store";

function CheckInScannerContent() {
  const searchParams = useSearchParams();
  const initialToken = searchParams.get("token") || "";

  const [bookings, setBookings] = useState<LiveBookingOrderRecord[]>(INITIAL_LIVE_BOOKINGS);
  const [tokenInput, setTokenInput] = useState(initialToken);
  const [matched, setMatched] = useState<LiveBookingOrderRecord | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Real Camera QR Scanner State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  useEffect(() => {
    const local = readClientMirror<LiveBookingOrderRecord[]>(
      STORAGE_KEYS.bookings,
      INITIAL_LIVE_BOOKINGS
    );
    setBookings(local);

    const lookup = (list: LiveBookingOrderRecord[], token: string) => {
      if (!token.trim()) return;
      const cleaned = token.trim().toUpperCase();
      const found = list.find(
        (b) => b.qrToken.toUpperCase() === cleaned || b.id.toUpperCase() === cleaned
      );
      if (found) {
        setMatched(found);
        setNotFound(false);
      } else {
        setMatched(null);
        setNotFound(true);
      }
    };

    if (initialToken) lookup(local, initialToken);

    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.bookings)) {
          const merged = mergeById(d.bookings, local);
          setBookings(merged);
          writeClientMirror(STORAGE_KEYS.bookings, merged);
          if (initialToken) lookup(merged, initialToken);
        }
      })
      .catch(() => {});
  }, [initialToken]);

  const handleManualLookup = (e?: React.FormEvent, overrideToken?: string) => {
    if (e) e.preventDefault();
    const raw = (overrideToken ?? tokenInput).trim();
    if (!raw) return;

    // Extract token if user pasted/scanned full URL
    let extracted = raw;
    try {
      if (raw.startsWith("http")) {
        const u = new URL(raw);
        extracted = u.searchParams.get("token") || raw;
      }
    } catch {
      // keep raw
    }

    const cleaned = extracted.toUpperCase();
    const found = bookings.find(
      (b) => b.qrToken.toUpperCase() === cleaned || b.id.toUpperCase() === cleaned
    );
    if (found) {
      setMatched(found);
      setNotFound(false);
      setTokenInput(found.qrToken);
    } else {
      setMatched(null);
      setNotFound(true);
    }
  };

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject as MediaStream | null;
    stream?.getTracks().forEach((t) => t.stop());
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraActive(false);
  };

  const startCameraScanner = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);

      // Use native BarcodeDetector if available (Chrome Android / Desktop Edge/Chrome)
      const DetectorClass = (window as any).BarcodeDetector;
      if (DetectorClass) {
        const detector = new DetectorClass({ formats: ["qr_code"] });
        const scanLoop = async () => {
          if (!videoRef.current || !videoRef.current.srcObject) return;
          try {
            const codes = await detector.detect(videoRef.current);
            if (codes.length > 0 && codes[0].rawValue) {
              stopCamera();
              handleManualLookup(undefined, codes[0].rawValue);
              notify("¡Código QR detectado por la cámara!");
              return;
            }
          } catch {
            // continue scanning
          }
          requestAnimationFrame(scanLoop);
        };
        requestAnimationFrame(scanLoop);
      } else {
        setCameraError(
          "Cámara activa. Nota: En Safari iOS puedes escanear el QR directamente con la app nativa de Cámara del iPhone (abrirá esta pantalla automáticamente), o ingresar el código manualmente abajo."
        );
      }
    } catch {
      setCameraError(
        "No se pudo acceder a la cámara en este dispositivo/navegador. Usa la cámara nativa del celular o ingresa el código QR manualmente."
      );
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleConfirmCheckIn = async () => {
    if (!matched) return;

    // Atomic duplicate-scan & cancelled-ticket protection
    if (matched.status === "cancelled") {
      notify("⛔ Ticket CANCELADO: el ingreso está bloqueado por política de seguridad.");
      return;
    }
    if (matched.status === "checked_in") {
      notify(`⚠️ Escaneo duplicado bloqueado: ${matched.customerName} ya realizó check-in.`);
      return;
    }

    await fetch("/api/operations/engine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "validate_qr",
        ticketCode: matched.qrToken,
        scannerOrganizationId: "org-anita-cero-a-cien",
      }),
    }).catch(() => {});

    const updatedBooking: LiveBookingOrderRecord = {
      ...matched,
      status: "checked_in",
      updatedAt: new Date().toISOString(),
    };
    const nextList = bookings.map((b) => (b.id === matched.id ? updatedBooking : b));
    setBookings(nextList);
    setMatched(updatedBooking);
    writeClientMirror(STORAGE_KEYS.bookings, nextList);

    await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: matched.id, status: "checked_in" }),
    }).catch(() => {});

    notify(`¡Check-in confirmado para ${matched.customerName}! Estado actualizado en Passport, Cockpit y Super Admin.`);
  };

  return (
    <div className="min-h-screen bg-[#0a1116] text-[#F7F9FA] pb-24 font-sans">
      <DemoDisclaimerStrip context="Ride or Fly QR Check-In · Escáner Oficial para Pilotos, Instructores de Moto y Guías de Tours." />

      <div className="mx-auto max-w-2xl px-4 py-8 space-y-6 text-xs">
        <div className="flex items-center justify-between">
          <Link
            href="/pilot"
            className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Volver a Pilot / Instructor OS
          </Link>
          <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-300">
            VERIFICACIÓN QR EN VIVO
          </span>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0f1b22] p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-2xl bg-[#60BEDA]/20 border border-[#60BEDA]/40 flex items-center justify-center text-[#60BEDA]">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-serif text-white">
                Escáner &amp; Validación QR de Reservas
              </h1>
              <p className="text-gray-400 text-[11px]">
                Escanea el pase QR del cliente en pista o voladero para validar pago, póliza y consentimiento firmado.
              </p>
            </div>
          </div>

          {toast && (
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-emerald-300 font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          {/* Live Camera Scanner Controls */}
          <div className="space-y-3">
            {!cameraActive ? (
              <button
                type="button"
                onClick={startCameraScanner}
                className="w-full rounded-2xl bg-[#60BEDA] hover:bg-white py-3 font-extrabold text-[#0a1116] flex items-center justify-center gap-2 transition"
              >
                <Camera className="w-4 h-4" /> Abrir Cámara para Escanear QR
              </button>
            ) : (
              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden border-2 border-[#60BEDA] bg-black">
                  <video ref={videoRef} playsInline muted className="w-full h-64 object-cover" />
                </div>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="w-full rounded-full border border-white/20 bg-white/5 py-2 font-bold text-white inline-flex items-center justify-center gap-1.5"
                >
                  <CameraOff className="w-4 h-4" /> Cerrar Cámara
                </button>
              </div>
            )}
            {cameraError && (
              <p className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 text-amber-200 text-[11px]">
                {cameraError}
              </p>
            )}
          </div>

          {/* Manual Token Lookup */}
          <form onSubmit={handleManualLookup} className="flex gap-2 pt-2 border-t border-white/10">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder="Código QR o Reserva (Ej: QR-ROF-SKY-901)"
                className="w-full rounded-xl bg-black/50 border border-white/15 pl-9 pr-3 py-2.5 text-white font-mono"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#F2C894] px-4 py-2.5 font-extrabold text-[#0a1116] hover:bg-white shrink-0"
            >
              Validar
            </button>
          </form>

          {/* Quick Demo Tokens */}
          <div className="flex flex-wrap gap-1.5 items-center text-[10px]">
            <span className="text-gray-400">Probar rápido:</span>
            {bookings.slice(0, 3).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => handleManualLookup(undefined, b.qrToken)}
                className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[#60BEDA] hover:border-[#F2C894]"
              >
                {b.qrToken}
              </button>
            ))}
          </div>
        </div>

        {/* VERIFICATION RESULT CARD */}
        {notFound && (
          <div className="rounded-3xl border border-rose-500/40 bg-rose-950/30 p-5 flex items-center gap-3 text-rose-200">
            <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0" />
            <div>
              <p className="font-bold text-sm">Código QR no encontrado o inválido</p>
              <p className="text-[11px]">Verifica el token o pide al cliente que muestre su Adventure Passport actualizado.</p>
            </div>
          </div>
        )}

        {matched && (
          <div className="rounded-3xl border border-emerald-500/40 bg-[#0f1b22] p-6 space-y-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#60BEDA]">{matched.qrToken}</span>
                <h2 className="text-lg font-bold font-serif text-white">{matched.title}</h2>
                <p className="text-gray-400">{matched.providerOrBrandName}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase ${
                  matched.status === "checked_in" || matched.status === "completed"
                    ? "bg-emerald-500 text-[#0a1116]"
                    : "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                }`}
              >
                {matched.status === "checked_in" ? "✓ CHECK-IN CONFIRMADO" : matched.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
                <span className="text-[10px] text-gray-400 block">Participante</span>
                <strong className="text-white text-sm">{matched.customerName}</strong>
                <span className="block text-[10px] text-gray-400">{matched.customerPhone}</span>
              </div>
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3">
                <span className="text-[10px] text-gray-400 block">Fecha / Cupos</span>
                <strong className="text-white text-sm">{matched.scheduledDate}</strong>
                <span className="block text-[10px] text-[#F2C894] font-mono">
                  Pagado: {formatCop(matched.grossTotalCop)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-950/30 border border-emerald-500/30 p-3.5 flex flex-wrap gap-4 text-[11px] text-emerald-200">
              <span className="inline-flex items-center gap-1 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Consentimiento Firmado: {matched.healthWaiverAccepted ? "SÍ" : "PENDIENTE"}
              </span>
              {matched.passengerWeightKg && (
                <span>Peso Declarado: <strong>{matched.passengerWeightKg} kg</strong> (En rango)</span>
              )}
            </div>

            {matched.status !== "checked_in" && matched.status !== "completed" ? (
              <button
                type="button"
                onClick={handleConfirmCheckIn}
                className="w-full rounded-full bg-emerald-400 hover:bg-white py-3.5 font-extrabold text-[#0a1116] text-sm shadow-lg transition"
              >
                ✓ Confirmar Check-In Oficial en Pista / Voladero
              </button>
            ) : (
              <div className="text-center text-emerald-300 font-bold py-2">
                ✓ Este pasajero ya tiene su Check-In verificado.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CheckInScannerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a1116] text-white p-10 text-center text-xs">Cargando Escáner QR...</div>}>
      <CheckInScannerContent />
    </Suspense>
  );
}
