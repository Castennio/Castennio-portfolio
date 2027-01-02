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

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default async function GuiaPage({ params }: Params) {
  const guide = await getGuideBySlug((await params).slug);
  if (!guide) notFound();

  const html = await marked.parse(guide.body);

  const allGuides = await listPublishedGuides();
  const related = allGuides
    .filter((g) => g.slug !== guide.slug && g.category === guide.category)
    .slice(0, 2);
  const fallback =
    related.length < 2
      ? allGuides.filter((g) => g.slug !== guide.slug && !related.some((r) => r.slug === g.slug)).slice(0, 2 - related.length)
      : [];
  const relatedGuides = [...related, ...fallback];

  const displayDate = guide.updatedAt ?? guide.publishedAt;
  const dateLabel = guide.updatedAt ? 'Actualizado' : 'Publicado';

  return (
    <>
      <Header />
      <main className="bg-[#F3F3F3] dark:bg-[#0a0a0a] pt-16 min-h-screen">
        <article className="mx-auto max-w-3xl bg-white dark:bg-[#141414] px-6 sm:px-10 md:px-16 py-16 md:py-24 shadow-sm">
          {/* Breadcrumbs */}
          <nav aria-label="Ubicación" className="mb-6 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link href="/guias" className="hover:text-brand transition-colors">Guías</Link></li>
              {guide.category && (
                <>
                  <li aria-hidden className="opacity-40">/</li>
                  <li>{guide.category}</li>
                </>
              )}
              <li aria-hidden className="opacity-40">/</li>
              <li className="text-foreground font-medium truncate max-w-[250px] sm:max-w-none">{guide.title}</li>
            </ol>
          </nav>

          {/* Meta: fecha prominente + tiempo de lectura + categoría */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {displayDate && (
              <span className="font-bold text-muted-foreground">
                {dateLabel} el {formatDate(displayDate)}
              </span>
            )}
            <span className="text-muted-foreground/50">·</span>
            <span className="text-muted-foreground">{guide.readingTime} min de lectura</span>
            {guide.category && (
              <>
                <span className="text-muted-foreground/50">·</span>
                <span className="inline-block rounded-full bg-brand/10 px-3 py-0.5 text-xs font-semibold text-brand">
                  {guide.category}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-sans text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            {guide.title}
          </h1>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
            {guide.excerpt}
          </p>

          {/* Transparencia: quién escribe y por qué */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#F7F7F7] dark:bg-[#1a1a1a] p-4 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-0.5 shrink-0 text-base" aria-hidden>📌</span>
            <p>
              Esta guía es de <strong className="text-foreground">Castennio</strong>.
              Desarrollamos plataformas web para negocios en Perú.
              Los datos tienen fuentes enlazadas para que verifiques por tu cuenta.
            </p>
          </div>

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

        {relatedGuides.length > 0 && (
          <section className="mx-auto max-w-3xl px-6 sm:px-10 md:px-16 py-12 md:py-16">
            <h2 className="text-xl font-bold mb-6">Sigue leyendo</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {relatedGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guias/${g.slug}`}
                  className="bg-white dark:bg-[#1E1E1E] rounded-[32px] p-6 md:p-8 flex flex-col hover:shadow-md transition-shadow"
                >
                  {g.category && (
                    <span className="text-sm font-bold text-muted-foreground">{g.category}</span>
                  )}
                  <h3 className="mt-2 text-lg font-bold leading-snug">{g.title}</h3>
                  <span className="self-start mt-auto pt-4 text-sm font-semibold border-b-2 border-brand pb-0.5 hover:text-brand transition-colors">
                    Leer la guía
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
