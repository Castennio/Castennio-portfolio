import Image from "next/image";
import Link from "next/link";
import { aboutContent } from "@/lib/content/landing";

export function About() {
  return (
    <section id="nosotros" className="py-12 md:py-28 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative aspect-[569/427] overflow-hidden rounded-[2.5rem] md:rounded-[88px]">
          <Image
            src={aboutContent.image}
            alt={aboutContent.imageAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="font-sans text-section text-balance">
            <span className="font-extrabold">{aboutContent.titleStrong}</span>
            {aboutContent.titleRegular}
          </h2>

          {aboutContent.paragraphs.map((text) => (
            <p key={text} className="text-lead">
              {text}
            </p>
          ))}

          <p className="text-lg sm:text-xl font-extrabold leading-relaxed">
            {aboutContent.highlight}
          </p>

          <Link
            href={aboutContent.ctaHref}
            className="self-end sm:self-start text-body font-semibold border-b-[3px] border-brand pb-2 hover:text-brand transition-colors"
          >
            {aboutContent.cta}
            <span aria-hidden="true"> →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
