import React from "react";
import { OperationalStatus, PriceStatus } from "@/lib/domain/types";

export function PriceStatusBadge({ status }: { status: PriceStatus }) {
  const map: Record<PriceStatus, { label: string; cls: string }> = {
    preliminary_2027: {
      label: "Tarifa preliminar 2027 · Por validar",
      cls: "border-[#F2C894]/45 bg-[#F2C894]/15 text-[#F2C894]",
    },
    pending_definition: {
      label: "Tarifa por definir",
      cls: "border-[#DCAC5F]/40 bg-[#DCAC5F]/15 text-[#F2C894]",
    },
    historical_reference: {
      label: "Referencia histórica · Por confirmar",
      cls: "border-[#60BEDA]/40 bg-[#60BEDA]/15 text-[#60BEDA]",
    },
    free_community: {
      label: "Encuentro gratuito · Cupo con registro",
      cls: "border-[#00988C]/45 bg-[#00988C]/20 text-[#7ce6dc]",
    },
    confirmed: {
      label: "Tarifa vigente",
      cls: "border-[#00988C]/50 bg-[#00988C]/20 text-[#7ce6dc]",
    },
  };

  const item = map[status];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${item.cls}`}>
      {item.label}
    </span>
  );
}

export function OperationalStatusBadge({ status }: { status: OperationalStatus }) {
  const map: Record<OperationalStatus, { label: string; cls: string }> = {
    operational_demo: {
      label: "Operativo (Demo Piloto)",
      cls: "border-[#00988C]/50 bg-[#00988C]/20 text-[#7ce6dc]",
    },
    pending_opening: {
      label: "Objetivo Expansión · Pendiente apertura",
      cls: "border-[#60BEDA]/40 bg-[#60BEDA]/15 text-[#60BEDA]",
    },
    under_review: {
      label: "En revisión operativa",
      cls: "border-[#F2C894]/45 bg-[#F2C894]/15 text-[#F2C894]",
    },
    suspended: {
      label: "Operaciones suspendidas",
      cls: "border-[#C81D56]/55 bg-[#C81D56]/20 text-[#ff9bb9]",
    },
    temporarily_closed: {
      label: "Cerrado temporalmente",
      cls: "border-[#BDCCD4]/25 bg-white/10 text-[#BDCCD4]",
    },
  };

  const item = map[status];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${item.cls}`}>
      {item.label}
    </span>
  );
}
