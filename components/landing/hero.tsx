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
