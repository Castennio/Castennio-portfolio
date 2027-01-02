import { processContent, processSteps } from "@/lib/content/landing";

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

export function Process() {
  return (
    <section id="proceso" className="bg-background py-12 md:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sans text-section">
          {processContent.titleRegular}
          <span className="font-bold">{processContent.titleStrong}</span>
        </h2>
        <p className="mt-4 max-w-lg text-lead">{processContent.subtitle}</p>

        {/* <ol> porque es una secuencia: el orden es parte del significado. */}
        <ol className="mt-12 md:mt-16">
          {processSteps.map((step, i) => (
            <li key={step.number} className="relative flex gap-5 md:gap-8 pb-12 md:pb-16 last:pb-0">
              {/* La línea cuelga del <li>, no del carril: así cruza el padding
                  inferior y llega hasta el número de la etapa siguiente. */}
              {i < processSteps.length - 1 && (
                <span
                  aria-hidden
                  className="absolute left-5 md:left-[31px] -translate-x-1/2 top-12 md:top-[70px] bottom-2 w-0.5 bg-[#C8C8C8] dark:bg-[#444]"
                />
              )}

              <div className="relative flex-none w-10 md:w-[62px]">
                <span className="relative z-10 grid place-items-center size-10 md:size-[62px] rounded-full bg-black dark:bg-white text-white dark:text-black text-lg md:text-xl">
                  {step.number}
                </span>
              </div>

              <div className="flex-1 pt-1 md:pt-3">
                <h3 className="text-title">{step.title}</h3>

                <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-8">
                  {/* Lo que pone el cliente: compromiso, no entregable. Sin tarjeta.
                      En movil va plegado: son 200px por paso de contenido que se
                      consulta, no que vende. En md+ ::details-content lo abre y
                      el summary deja de ser interactivo, asi que se ve igual que antes. */}
                  <details className="details-abierto-md">
                    <summary className="text-label font-bold cursor-pointer md:cursor-default">
                      {processContent.yourPartLabel}
                    </summary>
                    <ul className="mt-3 space-y-2.5">
                      {step.yourPart.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-note text-muted-foreground"
                        >
                          <span aria-hidden className="mt-3 h-px w-3 flex-none bg-[#C8C8C8] dark:bg-[#444]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </details>

                  {/* Lo que recibe: tangible. Tarjeta blanca y checks ámbar. */}
                  <div className="bg-white dark:bg-[#1E1E1E] border border-border rounded-[32px] md:rounded-[40px] p-6 md:p-7">
                    <p className="text-label font-bold">{processContent.youGetLabel}</p>
                    <ul className="mt-3 space-y-2.5">
                      {step.youGet.map((item) => (
                        <li key={item} className="flex gap-3 text-note">
                          <CheckIcon className="mt-1 size-4 flex-none text-brand" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
