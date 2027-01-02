import Link from "next/link";
import { Check } from "lucide-react";
import { buildStages, stageDetailContent, type BuildStage } from "@/lib/content/landing";
import { symptoms } from "@/lib/content/diagnostico";

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <>
      <h2 className="font-sans text-section">{title}</h2>
      <p className="mt-4 max-w-2xl text-lead text-muted-foreground">{subtitle}</p>
    </>
  );
}

export function StageDetail({ stage }: { stage: BuildStage }) {
  const index = buildStages.findIndex((s) => s.slug === stage.slug);
  const signals = symptoms.filter((s) => s.stage === index);
  const prev = buildStages[index - 1];
  const next = buildStages[index + 1];
  const c = stageDetailContent;

  return (
    <>
      {/* Las señales ya están escritas en el diagnóstico, en primera persona
          y repartidas por etapa. Se reutilizan tal cual: el cliente se
          reconoce antes de que le hablemos de funcionalidades. */}
      {signals.length > 0 && (
        <section className="px-4 sm:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title={c.signalsTitle} subtitle={c.signalsSubtitle} />

            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {signals.map((signal) => (
                <li key={signal.id} className="rounded-[32px] bg-[#F3F3F3] dark:bg-[#111] p-6 md:p-7">
                  <span aria-hidden className="block h-px w-8 bg-brand" />
                  <p className="mt-4 text-note">«{signal.text}»</p>
                </li>
              ))}
            </ul>

            <Link
              href={c.signalsHref}
              className="inline-block mt-8 text-body font-semibold border-b-[3px] border-brand pb-2 hover:text-brand transition-colors"
            >
              {c.signalsCta}
            </Link>
          </div>
        </section>
      )}

      <section className="bg-[#F3F3F3] dark:bg-[#111] px-4 sm:px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title={c.deliverablesTitle} subtitle={c.deliverablesSubtitle} />

          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {stage.detail.deliverables.map((item) => (
              <li
                key={item.title}
                className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 md:p-8 flex gap-4"
              >
                <Check className="mt-1 size-5 flex-none text-brand" aria-hidden />
                <div>
                  <h3 className="text-subtitle">{item.title}</h3>
                  <p className="mt-2 text-note text-muted-foreground">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before vs After */}
      {stage.detail.beforeAfter && (
        <section className="px-4 sm:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="Antes vs. Después" subtitle="Lo que hoy haces a mano y cuánto tiempo te toma, comparado con lo que hace el sistema." />

            <div className="mt-10 grid md:grid-cols-2 gap-6">
              <div className="rounded-[32px] border border-border overflow-hidden">
                <div className="px-6 py-4 bg-[#F3F3F3] dark:bg-[#111] border-b border-border flex items-center gap-2">
                  <span className="text-lg">🐌</span>
                  <p className="font-semibold">Sin automatización</p>
                </div>
                <div className="bg-background">
                  {stage.detail.beforeAfter.before.map((s, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4 border-b border-border last:border-0">
                      <p className="text-note">{s.task}</p>
                      <span className="text-sm font-mono text-red-500 bg-red-50 dark:bg-red-950/30 px-2.5 py-1 rounded-md shrink-0 ml-4">{s.time}</span>
                    </div>
                  ))}
                  <div className="px-6 py-4 flex items-center justify-between bg-[#F3F3F3] dark:bg-[#111]">
                    <span className="text-sm text-muted-foreground">Tiempo total por pedido:</span>
                    <span className="font-bold text-red-500">~53-83 min</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border-2 border-brand overflow-hidden">
                <div className="px-6 py-4 bg-brand/10 border-b border-brand/20 flex items-center gap-2">
                  <span className="text-lg">⚡</span>
                  <p className="font-semibold text-brand">Con automatización</p>
                </div>
                <div className="bg-background">
                  {stage.detail.beforeAfter.after.map((s, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4 border-b border-border last:border-0">
                      <p className="text-note">{s.task}</p>
                      <span className="text-sm font-mono text-brand bg-brand/10 px-2.5 py-1 rounded-md shrink-0 ml-4">{s.time}</span>
                    </div>
                  ))}
                  <div className="px-6 py-4 flex items-center justify-between bg-brand/5">
                    <span className="text-sm text-muted-foreground">Tiempo total por pedido:</span>
                    <span className="font-bold text-brand">0 min · automático</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tech Stack */}
      {stage.detail.techStack && (
        <section className="bg-[#F3F3F3] dark:bg-[#111] px-4 sm:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <SectionHeading title="Qué construimos por detrás" subtitle="El trabajo técnico que tu cliente no ve pero que hace funcionar todo." />

            <div className="mt-10 space-y-4">
              {stage.detail.techStack.map((t, i) => (
                <div key={i} className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 md:p-8 flex gap-5">
                  <div className="w-10 h-10 rounded-xl bg-brand flex-shrink-0 flex items-center justify-center text-black text-sm font-bold">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="text-subtitle">{t.title}</h3>
                      <span className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-brand/10 text-brand">{t.tag}</span>
                    </div>
                    <p className="text-note text-muted-foreground">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-4 sm:px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeading title={c.outcomesTitle} subtitle={c.outcomesSubtitle} />

          <div className="mt-10 grid md:grid-cols-2 gap-px bg-border border border-border rounded-[32px] overflow-hidden">
            {stage.detail.outcomes.map((item) => (
              <div key={item.title} className="bg-background p-6 md:p-10">
                <h3 className="text-subtitle">{item.title}</h3>
                <p className="mt-2 text-note text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Las etapas son una secuencia y el precio de cada una depende de la
          anterior; la página tiene que dejar ver dónde está parado el lector. */}
      <nav className="px-4 sm:px-6 pb-16 md:pb-20" aria-label={c.navTitle}>
        <div className="mx-auto max-w-6xl border-t border-border pt-10">
          <div className="grid gap-5 md:grid-cols-2">
            {prev && (
              <Link
                href={`/etapas/${prev.slug}`}
                className="group rounded-[32px] border border-border p-6 md:p-7 hover:border-brand transition-colors"
              >
                <p className="text-label text-muted-foreground">← {c.prevLabel}</p>
                <p className="mt-2 text-subtitle group-hover:text-brand transition-colors">
                  {prev.title}
                </p>
              </Link>
            )}

            {next && (
              <Link
                href={`/etapas/${next.slug}`}
                className={`group rounded-[32px] border border-border p-6 md:p-7 md:text-right hover:border-brand transition-colors ${
                  prev ? "" : "md:col-start-2"
                }`}
              >
                <p className="text-label text-muted-foreground">{c.nextLabel} →</p>
                <p className="mt-2 text-subtitle group-hover:text-brand transition-colors">
                  {next.title}
                </p>
              </Link>
            )}
          </div>

          <Link
            href="/#construimos"
            className="inline-block mt-8 text-note text-muted-foreground hover:text-foreground transition-colors"
          >
            {c.allStages}
          </Link>
        </div>
      </nav>
    </>
  );
}
