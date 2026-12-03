"use client";

import React, { useEffect, useState } from "react";
import { Download, Smartphone, Laptop, CheckCircle2, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaInstallButton({ compact = false }: { compact?: boolean }) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Register Service Worker so Chrome/Android/Desktop recognize installable PWA
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const standalone =
      window.matchMedia?.("(display-mode: standalone)")?.matches ||
      (window.navigator as any).standalone === true;
    if (standalone) {
      setIsInstalled(true);
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handler);
    window.addEventListener("appinstalled", () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    });
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowInstructions(true);
    }
  };

  if (isInstalled) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
        <CheckCircle2 className="w-3.5 h-3.5" /> App Instalada
      </span>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className={`inline-flex items-center gap-1.5 rounded-full font-extrabold transition shadow-lg ${
          compact
            ? "bg-[#60BEDA] text-[#0a1116] px-3.5 py-1.5 text-[11px] hover:bg-white"
            : "bg-gradient-to-r from-[#60BEDA] to-[#88C7A4] text-[#0a1116] px-4 py-2 text-xs hover:opacity-90"
        }`}
      >
        <Download className="w-3.5 h-3.5" />
        <span>Instalar App (iPhone / Android / PC)</span>
      </button>

      {showInstructions && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-3xl border border-[#60BEDA]/40 bg-[#0f1b22] p-6 text-xs text-white space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-base font-bold font-serif">Instalar Ride or Fly App</h3>
              <button type="button" onClick={() => setShowInstructions(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-[#F2C894] flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4" /> En iPhone (Safari):
                </p>
                <p className="text-gray-300">
                  1. Toca el botón <strong>Compartir (↑)</strong> abajo en Safari.<br />
                  2. Elige <strong>&ldquo;Agregar a pantalla de inicio&rdquo;</strong>.<br />
                  3. Toca <strong>Agregar</strong> — ¡listo! Se abre en pantalla completa como app nativa.
                </p>
              </div>
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4" /> En Android (Chrome):
                </p>
                <p className="text-gray-300">
                  1. Toca el menú <strong>⋮</strong> arriba a la derecha.<br />
                  2. Selecciona <strong>&ldquo;Instalar aplicación&rdquo;</strong> o <strong>&ldquo;Agregar a pantalla principal&rdquo;</strong>.
                </p>
              </div>
              <div className="rounded-2xl bg-black/40 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-[#60BEDA] flex items-center gap-1.5">
                  <Laptop className="w-4 h-4" /> En Computador (Chrome / Edge):
                </p>
                <p className="text-gray-300">
                  Haz clic en el ícono de <strong>Instalar (⊕)</strong> al final de la barra de direcciones para tener la <strong>Desktop App</strong> en tu escritorio.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowInstructions(false)}
              className="w-full rounded-full bg-[#F2C894] py-2.5 font-extrabold text-[#0a1116]"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}
