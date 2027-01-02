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
