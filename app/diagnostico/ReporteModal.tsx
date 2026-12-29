"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { buildStages } from "@/lib/content/landing";
import { diagnosticoContent as t } from "@/lib/content/diagnostico";
import { formatPEN, priceOf, type Diagnosis } from "@/lib/diagnostico";
import type { Symptom } from "@/lib/content/diagnostico";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor"
      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

type Props = {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  d: Diagnosis;
  markedSymptoms: Symptom[];
  waHref: string;
};

export function ReporteModal({ open, onOpenChange, d, markedSymptoms, waHref }: Props) {
  if (d.start === null) return null;

  const first = buildStages[d.start];
  const next = d.next !== null ? buildStages[d.next] : null;

  const firstPrice = priceOf(first.price);
  // Para la segunda etapa manda el precio reducido: ya tendría la anterior.
  const nextPrice = next ? priceOf(next.priceNote ?? next.price) : null;
  const nextFull = next ? priceOf(next.price) : null;

  const saving = next && nextFull && nextPrice && nextFull > nextPrice ? nextFull - nextPrice : null;
  const total = firstPrice !== null && nextPrice !== null ? firstPrice + nextPrice : firstPrice;

  const hoy = new Date().toLocaleDateString("es-PE", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
        <Dialog.Content className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8">
          <div className="mx-auto my-4 w-full max-w-2xl bg-white rounded-[32px] overflow-hidden data-[state=open]:animate-in">
            {/* Cabecera del documento */}
            <div className="bg-[#1B1B1B] text-white px-7 py-6 md:px-10 md:py-8 flex items-start justify-between gap-4">
              <div>
                <Dialog.Title className="text-title">{t.reportTitle}</Dialog.Title>
                <p className="mt-1 text-label text-white/50">{hoy}</p>
              </div>
              <Dialog.Close
                aria-label="Cerrar"
                className="flex-none rounded-full p-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>

            <div className="px-7 py-7 md:px-10 md:py-9">
              {/* Lo que marcó: su propia voz, antes del veredicto */}
              <p className="text-label font-bold">{t.reportMarked}</p>
              <ul className="mt-3 space-y-1.5">
                {markedSymptoms.map((s) => (
                  <li key={s.id} className="flex gap-2.5 text-note text-muted-foreground">
                    <CheckIcon className="mt-1 size-3.5 flex-none text-brand" />
                    {s.text}
                  </li>
                ))}
              </ul>

              {d.forcedBase && (
                <p className="mt-5 text-note text-muted-foreground">{t.forcedBaseNote}</p>
              )}

              <hr className="my-7 border-black/10" />

              <p className="text-label font-bold">{t.reportRecommend}</p>

              {/* Conceptos, como en una cotización */}
              <div className="mt-4 space-y-3">
                <div className="rounded-[20px] border-2 border-black p-5">
                  <p className="text-label text-muted-foreground">{t.reportFirst}</p>
                  <h3 className="mt-1 text-subtitle">{first.title}</h3>
                  <p className="mt-2 text-note text-muted-foreground">{first.includes}</p>
                  <p className="mt-3 text-subtitle">{first.price}</p>
                </div>

                {next && (
                  <div className="rounded-[20px] border border-black/15 p-5">
                    <p className="text-label text-muted-foreground">{t.reportThen}</p>
                    <h3 className="mt-1 text-subtitle">{next.title}</h3>
                    <p className="mt-2 text-note text-muted-foreground">{next.includes}</p>
                    <p className="mt-3 text-subtitle">
                      {nextPrice !== null ? `Desde ${formatPEN(nextPrice)} + IGV` : next.price}
                      {nextFull !== null && nextPrice !== null && nextFull > nextPrice && (
                        <span className="text-note font-normal text-muted-foreground">
                          {" "}
                          {t.reportInstead} <s>{formatPEN(nextFull)}</s>
                        </span>
                      )}
                    </p>
                  </div>
                )}
              </div>

              {/* El descuento no es promoción: es la tabla de precios aplicada */}
              {saving !== null && (
                <div className="mt-4 rounded-[20px] bg-brand/15 px-5 py-4 flex items-baseline justify-between gap-4">
                  <span className="text-note font-bold">{t.reportSaving}</span>
                  <span className="text-subtitle">{formatPEN(saving)}</span>
                </div>
              )}

              {total !== null && (
                <div className="mt-6 pt-5 border-t-2 border-black flex items-baseline justify-between gap-4">
                  <span className="text-note font-bold">{t.reportTotal}</span>
                  <span className="text-title">{formatPEN(total)} + IGV</span>
                </div>
              )}
              <p className="mt-3 text-label text-muted-foreground">{t.reportTotalNote}</p>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-7 rounded-full bg-black text-white px-6 py-3.5 text-note font-semibold text-center hover:bg-black/85 transition-colors"
              >
                {t.cta}
              </a>
              <Dialog.Close className="block w-full mt-4 text-label text-muted-foreground underline underline-offset-4 hover:text-foreground cursor-pointer">
                {t.adjust}
              </Dialog.Close>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
