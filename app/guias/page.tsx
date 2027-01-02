import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { guidesContent } from '@/lib/content/landing';
import { listPublishedGuides } from '@/lib/guides';
import { GuidesFilter } from '@/components/landing/guides-filter';

export const metadata = {
  title: 'Guías para emprendedores | Castennio',
  description:
    'Guías prácticas sobre tecnología, precios y desarrollo de software para negocios en Perú.',
};

export const revalidate = 60;

export default async function GuiasPage() {
  const guides = await listPublishedGuides();

  return (
    <>
      <Header />
      <main className="pt-16 bg-[#F3F3F3] dark:bg-[#0a0a0a] min-h-screen">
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
            <GuidesFilter guides={guides} />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
