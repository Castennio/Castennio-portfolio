import Image from "next/image";
import Link from "next/link";
import { buildContent, buildStages, siteConfig } from "@/lib/content/landing";
import { symptoms } from "@/lib/content/diagnostico";
import { WhatsAppIcon } from "./whatsapp";
import { FadeIn } from "./fade-in";

export function Build() {
  return (
    <section id="construimos" className="bg-[#F3F3F3] dark:bg-[#111] py-12 md:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sans text-section">
          {buildContent.titleRegular}
          <span className="font-bold">{buildContent.titleStrong}</span>
        </h2>
        <p className="mt-4 max-w-5xl text-lead">{buildContent.subtitle}</p>

        {/* Movil: carrusel con scroll-snap nativo. Las cinco etapas apiladas
            median seis pantallas de scroll. En md+ vuelve a la columna. */}
        <div
          tabIndex={0}
          aria-label="Etapas de servicio"
          className="carril-snap mt-10 md:mt-12 flex items-start snap-x snap-mandatory gap-4 overflow-x-auto md:flex-col md:items-stretch md:gap-16 md:overflow-visible"
        >
          {buildStages.map((stage, i) => {
            const symptom = symptoms.find((s) => s.stage === i);
            return (
            <FadeIn
              key={stage.badge}
              className="relative flex w-[88%] shrink-0 snap-start flex-col md:w-auto md:min-h-[591px]"
            >
              <div
                className={`relative aspect-[848/591] md:absolute md:inset-y-0 md:w-[62%] md:aspect-auto overflow-hidden rounded-[2rem] md:rounded-[58px] ${
                  i % 2 === 0 ? "md:left-0" : "md:right-0"
                }`}
              >
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  quality={90}
                  /* La caja es casi cuadrada y las fotos son 3:2, asi que object-cover
                     escala por ALTURA. El navegador solo mira el ancho, asi que hay que
                     inflar sizes por el factor de cover (~1.36) o pide una variante
                     demasiado chica y la amplia. No bajar estos numeros a los del layout. */
                  sizes="(min-width: 1200px) 970px, (min-width: 768px) 89vw, 90vw"
                  className="object-cover"
                />
              </div>

              <div
                className={`relative md:w-[46%] md:min-h-[531px] -mt-10 md:mt-[30px] md:mb-[30px] mx-2 md:mx-0 bg-white dark:bg-[#1E1E1E] rounded-[40px] p-6 md:p-10 flex flex-col gap-4 ${
                  i % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <div className="self-start inline-flex items-center gap-3 rounded-full border border-black dark:border-white px-5 py-1.5">
                  <span className="text-base">{stage.badge}</span>
                  {/* Cinco segmentos: los cumplidos en dorado. Dice de un vistazo
                      en cual estas y que cada etapa se monta sobre las anteriores. */}
                  <span className="flex gap-1" aria-hidden="true">
                    {buildStages.map((_, s) => (
                      <span
                        key={s}
                        className={`h-1.5 w-4 rounded-full ${s <= i ? "bg-brand" : "bg-black/15 dark:bg-white/15"}`}
                      />
                    ))}
                  </span>
                  {i > 0 && (
                    <span className="sr-only">
                      Se construye sobre las {i} etapas anteriores
                    </span>
                  )}
                </div>
                <h3 className="text-title">
                  <Link href={`/etapas/${stage.slug}`} className="hover:text-brand transition-colors">
                    {stage.title}
                  </Link>
                </h3>
                {symptom && <p className="text-lead text-pretty">«{symptom.text}»</p>}
                <p className="text-base leading-relaxed">{stage.description}</p>
                <p className="hidden md:block text-base leading-relaxed text-muted-foreground">
                  {stage.includes}
                </p>
                <div>
                  <p className="text-base font-bold">{stage.price}</p>
                  {stage.priceNote && (
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {stage.priceNote}
                    </p>
                  )}
                </div>
                <Link
                  href={`/etapas/${stage.slug}`}
                  className="self-end sm:self-start text-base underline underline-offset-4 hover:text-brand transition-colors"
                >
                  {buildContent.detailCta}
                </Link>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-stretch sm:self-start mt-auto pt-2 inline-flex items-center justify-center gap-3 text-body font-semibold border-b-[3px] border-brand pb-2 hover:text-brand transition-colors"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  {buildContent.cta}
                </a>
              </div>
            </FadeIn>
            );
          })}
        </div>

        <p className="mt-12 md:mt-16 text-lg leading-relaxed">
          <span className="font-bold">{buildContent.helperStrong}</span>
          <span className="text-muted-foreground">{buildContent.helperText}</span>
          <Link
            href={buildContent.helperHref}
            className="font-semibold underline underline-offset-4 hover:text-brand transition-colors"
          >
            {buildContent.helperCta}
          </Link>
        </p>
      </div>
    </section>
  );
}
