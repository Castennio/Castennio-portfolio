import Image from "next/image";
import Link from "next/link";
import { buildContent, buildStages, siteConfig } from "@/lib/content/landing";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function Build() {
  return (
    <section id="construimos" className="bg-[#F3F3F3] py-16 md:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sans text-section">
          {buildContent.titleRegular}
          <span className="font-bold">{buildContent.titleStrong}</span>
        </h2>
        <p className="mt-4 max-w-5xl text-lead">{buildContent.subtitle}</p>

        <div className="mt-10 md:mt-12 flex flex-col gap-12 md:gap-16">
          {buildStages.map((stage, i) => (
            <div key={stage.badge} className="relative md:min-h-[591px] md:flex md:flex-col">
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
                  sizes="(min-width: 1200px) 714px, (min-width: 768px) 62vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div
                className={`relative md:w-[46%] md:min-h-[531px] -mt-10 md:mt-[30px] md:mb-[30px] mx-4 md:mx-0 bg-white rounded-[40px] p-8 md:p-10 flex flex-col gap-4 ${
                  i % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                }`}
              >
                <span className="self-start rounded-full border border-black px-5 py-1.5 text-base">
                  {stage.badge}
                </span>
                <h3 className="text-title">
                  {stage.slug ? (
                    <Link href={`/etapas/${stage.slug}`} className="hover:text-brand transition-colors">
                      {stage.title}
                    </Link>
                  ) : (
                    stage.title
                  )}
                </h3>
                <p className="text-base leading-relaxed">{stage.description}</p>
                <p className="text-base leading-relaxed text-muted-foreground">{stage.includes}</p>
                <div>
                  <p className="text-base font-bold">{stage.price}</p>
                  {stage.priceNote && (
                    <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                      {stage.priceNote}
                    </p>
                  )}
                </div>
                {stage.slug && (
                  <Link
                    href={`/etapas/${stage.slug}`}
                    className="self-start text-base underline underline-offset-4 hover:text-brand transition-colors"
                  >
                    {buildContent.detailCta}
                  </Link>
                )}
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start mt-auto pt-2 inline-flex items-center gap-3 text-body font-semibold border-b-[3px] border-brand pb-2 hover:text-brand transition-colors"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  {buildContent.cta}
                </a>
              </div>
            </div>
          ))}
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
