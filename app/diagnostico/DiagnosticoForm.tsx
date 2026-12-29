"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { buildStages, siteConfig } from "@/lib/content/landing";
import { diagnosticoContent as t, symptoms } from "@/lib/content/diagnostico";
import { buildWhatsappMessage, diagnose } from "@/lib/diagnostico";
import { ReporteModal } from "./ReporteModal";

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  );
}

export function DiagnosticoForm() {
  const [hasPlatform, setHasPlatform] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [showReport, setShowReport] = useState(false);

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  // Hasta que no responda lo de la plataforma se asume que no la tiene:
  // es el caso que no permite saltarse la etapa 1.
  const d = useMemo(
    () => diagnose(selected, hasPlatform === true),
    [selected, hasPlatform],
  );

  const markedSymptoms = useMemo(
    () => symptoms.filter((s) => selected.includes(s.id)),
    [selected],
  );

  const stageTitle = (i: number) => `${buildStages[i].badge} — ${buildStages[i].title}`;
  const waHref = `${siteConfig.whatsappUrl}?text=${encodeURIComponent(
    buildWhatsappMessage(d, stageTitle, selected),
  )}`;

  return (
    <div className="mt-12 md:mt-16 pb-28 lg:pb-0">
        {/* Dato de estado: condiciona si puede empezar por una etapa posterior. */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-subtitle">{t.platformQuestion}</legend>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { value: true, label: t.platformYes },
              { value: false, label: t.platformNo },
            ].map((opt) => (
              <label
                key={String(opt.value)}
                className={`cursor-pointer rounded-full border px-5 py-2.5 text-note transition-colors ${
                  hasPlatform === opt.value
                    ? "border-black bg-black text-white"
                    : "border-black/20 bg-white hover:border-black/50"
                }`}
              >
                <input
                  type="radio"
                  name="plataforma"
                  className="sr-only"
                  checked={hasPlatform === opt.value}
                  onChange={() => setHasPlatform(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="border-0 p-0 m-0 mt-12">
          <legend className="text-subtitle">{t.symptomsTitle}</legend>
          <div className="mt-5 grid sm:grid-cols-2 gap-3">
            {symptoms.map((s) => {
              const on = selected.includes(s.id);
              return (
                <label
                  key={s.id}
                  className={`flex gap-3 cursor-pointer rounded-[20px] border p-4 text-note transition-colors ${
                    on
                      ? "border-black bg-white"
                      : "border-black/10 bg-white/60 hover:border-black/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => toggle(s.id)}
                  />
                  <span
                    aria-hidden
                    className={`mt-0.5 grid place-items-center size-5 flex-none rounded-md border transition-colors ${
                      on ? "border-black bg-black text-white" : "border-black/25"
                    }`}
                  >
                    {on && <CheckIcon className="size-3.5" />}
                  </span>
                  <span>{s.text}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

      {/* La acción aparece sólo cuando hay algo que analizar. */}
      <div className="mt-10 hidden lg:block">
          <button
            type="button"
            disabled={d.start === null}
            onClick={() => setShowReport(true)}
            className="rounded-full bg-black text-white px-8 py-4 text-note font-semibold transition-colors hover:bg-black/85 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
          >
            {t.analyze}
          </button>
          {d.start === null && (
          <p className="mt-3 text-label text-muted-foreground">{t.analyzeHint}</p>
        )}
      </div>

      {/* En móvil la acción vive fija al pie, siempre alcanzable. */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-black/10 px-4 py-3">
        <button
          type="button"
          disabled={d.start === null}
          onClick={() => setShowReport(true)}
          className="w-full rounded-full bg-black text-white px-6 py-3.5 text-note font-semibold transition-colors disabled:opacity-35 disabled:cursor-not-allowed"
        >
          {d.start === null ? t.analyzeHint : t.analyze}
        </button>
      </div>

      <ReporteModal
        open={showReport}
        onOpenChange={setShowReport}
        d={d}
        markedSymptoms={markedSymptoms}
        waHref={waHref}
      />

      <p className="mt-10 text-label text-muted-foreground">
        ¿Prefieres ver todas las etapas con calma?{" "}
        <Link href="/#construimos" className="underline underline-offset-4 hover:text-foreground">
          Están aquí
        </Link>
        .
      </p>
    </div>
  );
}
