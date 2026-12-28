import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { FeaturesTabs } from '@/components/landing/features-tabs';
import { Benefits } from '@/components/landing/benefits';
import { CTA } from '@/components/landing/cta';
import { buildContent, buildStages, siteConfig } from '@/lib/content/landing';

type Params = { params: Promise<{ slug: string }> };

const stageBySlug = (slug: string) => buildStages.find((s) => s.slug === slug);

export function generateStaticParams() {
  return buildStages.filter((s) => s.slug).map((s) => ({ slug: s.slug! }));
}

export async function generateMetadata({ params }: Params) {
  const stage = stageBySlug((await params).slug);
  if (!stage) return { title: 'Etapa no encontrada | Castennio' };

  return {
    title: `${stage.title} | Castennio`,
    description: stage.description,
  };
}

export default async function EtapaPage({ params }: Params) {
  const stage = stageBySlug((await params).slug);
  if (!stage) notFound();

  return (
    <>
      <Header />
      <main className="pt-16">
        <section className="bg-[#F3F3F3] px-4 sm:px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/#construimos"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Todas las etapas
            </Link>

            <div className="mt-8 grid md:grid-cols-2 gap-10 md:gap-16 md:items-center">
              <div className="flex flex-col gap-5">
                <span className="self-start rounded-full border border-black px-5 py-1.5 text-base">
                  {stage.badge}
                </span>
                <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                  {stage.title}
                </h1>
                <p className="text-lg leading-relaxed">{stage.description}</p>
                <p className="text-lg leading-relaxed text-muted-foreground">{stage.includes}</p>
                <div>
                  <p className="text-lg font-bold">{stage.price}</p>
                  {stage.priceNote && (
                    <p className="mt-1 leading-relaxed text-muted-foreground">{stage.priceNote}</p>
                  )}
                </div>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start mt-2 text-body font-semibold border-b-[3px] border-brand pb-2 hover:text-brand transition-colors"
                >
                  {buildContent.cta}
                </a>
              </div>

              <div className="relative aspect-[848/591] overflow-hidden rounded-[2rem] md:rounded-[58px]">
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  quality={90}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Detalle propio de la etapa 01: el panel administrable y sus beneficios. */}
        {stage.slug === 'cms-y-plataforma-web' && (
          <>
            <FeaturesTabs />
            <Benefits />
          </>
        )}

        <CTA />
      </main>
      <Footer />
    </>
  );
}
