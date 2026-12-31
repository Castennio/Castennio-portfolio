import Image from "next/image";
import { heroContent, siteConfig } from "@/lib/content/landing";

export function Hero() {
  return (
    <section className="relative bg-[#1A1A1A] text-white overflow-hidden">
      <Image
        src={heroContent.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        priority
        aria-hidden
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-[#1A1A1A]/75 to-[#1A1A1A]/30" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pt-24 pb-16 md:pt-40 md:pb-24 grid md:grid-cols-[1.15fr_1fr] gap-6 md:gap-4 items-center">
        <div className="order-2 md:order-none">
          <h1 className="font-sans text-display text-balance">
            {heroContent.titleStart}
            <span className="text-brand">{heroContent.titleHighlight1}</span>{" "}
            <span className="text-brand">{heroContent.titleHighlight2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lead text-white/80">
            {heroContent.subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-note font-semibold bg-brand text-brand-foreground hover:bg-brand/90 transition-colors"
            >
              {heroContent.cta}
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 text-note font-semibold border border-white text-white hover:bg-white hover:text-[#1A1A1A] transition-colors"
            >
              {heroContent.secondaryCta}
            </a>
            <a
              href="/preview"
              className="inline-flex items-center justify-center w-full sm:w-auto gap-2 px-8 py-4 text-note font-semibold border border-white/30 text-white/80 hover:border-brand hover:text-brand transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
              </svg>
              Arma tu sitio
            </a>
          </div>
        </div>

        <Image
          src={heroContent.mockupImage}
          alt={heroContent.mockupImageAlt}
          width={1448}
          height={1086}
          priority
          className="order-1 md:order-none w-full h-auto md:scale-[1.35] md:origin-left"
        />
      </div>
    </section>
  );
}
