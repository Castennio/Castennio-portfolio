import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { getGuideBySlug, listPublishedGuides } from '@/lib/guides';

type Params = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const guides = await listPublishedGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Params) {
  const guide = await getGuideBySlug((await params).slug);
  if (!guide) return { title: 'Guía no encontrada | Castennio' };

  return {
    title: `${guide.title} | Castennio`,
    description: guide.excerpt,
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      type: 'article',
      publishedTime: guide.publishedAt ?? undefined,
    },
  };
}

export default async function GuiaPage({ params }: Params) {
  const guide = await getGuideBySlug((await params).slug);
  if (!guide) notFound();

  // El cuerpo lo escribe el admin autenticado desde el panel, no visitantes.
  // ponytail: sin sanitizar; añadir DOMPurify si algún día escriben terceros.
  const html = await marked.parse(guide.body);

  const meta = [
    guide.category,
    guide.publishedAt
      ? new Date(guide.publishedAt).toLocaleDateString('es-PE', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : null,
    `${guide.readingTime} min de lectura`,
  ].filter(Boolean);

  return (
    <>
      <Header />
      <main className="pt-16">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 py-16 md:py-24">
          <p className="text-sm font-bold text-muted-foreground">{meta.join(' · ')}</p>
          <h1 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            {guide.title}
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
            {guide.excerpt}
          </p>

          <div
            className="guide-body mt-12"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <Link
            href="/guias"
            className="inline-block mt-16 text-body font-semibold border-b-[3px] border-brand pb-1 hover:text-brand transition-colors"
          >
            ← Ver todas las guías
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
