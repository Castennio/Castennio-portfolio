import Link from 'next/link';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { guidesContent } from '@/lib/content/landing';
import { listPublishedGuides } from '@/lib/guides';

export const metadata = {
  title: 'Guías para emprendedores | Castennio',
  description:
    'Guías prácticas sobre tecnología, precios y desarrollo de software para negocios en Perú.',
};

// Las guías se publican desde el panel; se revalida para no requerir despliegue.
export const revalidate = 60;

export default async function GuiasPage() {
  const guides = await listPublishedGuides();

  return (
    <>
      <Header />
      <main className="pt-16 bg-[#F3F3F3] min-h-screen">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
          <h1 className="font-sans text-3xl sm:text-4xl md:text-[40px] tracking-tight">
            {guidesContent.titleRegular}
            <span className="font-bold">{guidesContent.titleStrong}</span>
          </h1>

          {guides.length === 0 ? (
            <p className="mt-8 text-muted-foreground">
              Todavía no hay guías publicadas. Vuelve pronto.
            </p>
          ) : (
            <div className="mt-10 md:mt-12 grid gap-6 md:grid-cols-2">
              {guides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/guias/${guide.slug}`}
                  className="bg-white rounded-[40px] p-8 md:p-10 flex flex-col text-[#3B3B3B] hover:shadow-md transition-shadow"
                >
                  <p className="text-lg font-bold">
                    {[guide.category, `${guide.readingTime} min de lectura`]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                  <h2 className="mt-4 text-2xl md:text-3xl font-bold leading-tight text-black">
                    {guide.title}
                  </h2>
                  <p className="mt-4 leading-relaxed">{guide.excerpt}</p>
                  <span className="self-start mt-auto pt-6 text-body font-semibold border-b-[3px] border-brand pb-1 text-black">
                    {guidesContent.cta}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
