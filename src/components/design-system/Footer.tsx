import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#BDCCD4]/15 bg-[#060b0f] text-[#BDCCD4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="overflow-hidden rounded-lg bg-[#F7F7F7] px-2.5 py-1">
                <img
                  src="/images/brands/cero-a-cien-logo.jpg"
                  alt="Cero a Cien Academy"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <div className="overflow-hidden rounded-lg border border-[#80268C]/40 bg-[#06070A] px-2.5 py-1">
                <img
                  src="/images/brands/xky-fly-logo.jpg"
                  alt="XKY FLY"
                  className="h-6 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#BDCCD4]/80">
              Adventure OS 2027 — Ecosistema integral de formación motociclista y vuelos tándem en parapente, bajo el sello de Dra. Anita Ruiz O.
            </p>
            <p className="inline-block rounded-md border border-[#178FAF]/40 bg-[#0f1b22] px-2.5 py-1 text-[10px] font-medium text-[#60BEDA]">
              Identidad oficial · Cero a Cien Academy × XKY FLY
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#F2C894]">
              Universos
            </h4>
            <ul className="space-y-2 text-xs text-[#BDCCD4]/85">
              <li><Link href="/" className="hover:text-white">Home 2.0</Link></li>
              <li><Link href="/adventure-dna" className="hover:text-white">Adventure DNA</Link></li>
              <li><Link href="/cero-a-cien" className="hover:text-white">Cero a Cien Academy</Link></li>
              <li><Link href="/skyfly" className="hover:text-white">XKY FLY Marketplace</Link></li>
              <li><Link href="/skyfly/voladeros/san-felix" className="hover:text-white">Voladero San Félix</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#60BEDA]">
              Aplicaciones y Portales
            </h4>
            <ul className="space-y-2 text-xs text-[#BDCCD4]/85">
              <li><Link href="/passport" className="hover:text-white">Adventure Passport 2.0</Link></li>
              <li><Link href="/together" className="hover:text-white">Adventure Together</Link></li>
              <li><Link href="/confianza" className="hover:text-white">Smart Trust Center</Link></li>
              <li><Link href="/instructor" className="hover:text-white">Instructor OS</Link></li>
              <li><Link href="/pilot" className="hover:text-white">XKY FLY Pilot OS</Link></li>
              <li><Link href="/admin" className="hover:text-white">Adventure Command Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#BDCCD4]/70">
              Transparencia y Seguridad
            </h4>
            <ul className="space-y-2 text-xs text-[#BDCCD4]/75">
              <li>Tarifas 2027 pendientes de aprobación oficial</li>
              <li>Clima informativo · Despegues bajo criterio del piloto</li>
              <li>Protección de datos · Ley 1581 de 2012 (Colombia)</li>
              <li>Políticas, términos y seguros sujetos a validación legal</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#BDCCD4]/15 pt-6 text-[11px] text-[#BDCCD4]/60 sm:flex-row sm:items-center">
          <p>© 2026–2027 Cero a Cien Academy × XKY FLY · By Dra. Anita Ruiz O. · Datos demo en prototipo.</p>
          <p>Ecosistema Adventure OS 2027 · Colombia</p>
        </div>
      </div>
    </footer>
  );
}
