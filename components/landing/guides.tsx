import Link from 'next/link';
import { guidesContent } from '@/lib/content/landing';
import { listPublishedGuides, type Guide } from '@/lib/guides';

function Meta({ guide, className }: { guide: Guide; className: string }) {
  const displayDate = guide.updatedAt ?? guide.publishedAt;
  const dateLabel = guide.updatedAt ? 'Actualizado' : '';
  const parts = [
    guide.category,
    displayDate
      ? `${dateLabel} ${new Date(displayDate).toLocaleDateString('es-PE', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}`.trim()
      : null,
    `${guide.readingTime} min de lectura`,
  ].filter(Boolean);
  return <p className={className}>{parts.join(' · ')}</p>;
}

export async function Guides() {
  // El Figma muestra una destacada más dos secundarias.
  const guides = await listPublishedGuides(3);
  if (guides.length === 0) return null;

  const [featured, ...rest] = guides;

  return (
    <section id="guias" className="bg-[#F3F3F3] dark:bg-[#111] py-12 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-sans text-section">
            {guidesContent.titleRegular}
            <span className="font-bold">{guidesContent.titleStrong}</span>
          </h2>
          <Link
            href="/guias"
            className="text-body font-semibold border-b-[3px] border-brand pb-1 hover:text-brand transition-colors"
          >
            {guidesContent.allCta}
          </Link>
        </div>

        <div className={`mt-10 md:mt-12 ${rest.length > 0 ? 'grid md:grid-cols-2 gap-6' : ''}`}>
          <Link
            href={`/guias/${featured.slug}`}
            className={`bg-[#323232] text-white rounded-[40px] p-8 md:p-10 flex flex-col hover:bg-[#3a3a3a] transition-colors ${
              rest.length > 0 ? 'md:min-h-[565px]' : ''
            }`}
          >
            <Meta guide={featured} className="text-lg font-bold text-[#CFCFCF]" />
            <h3 className="mt-6 text-title">
              {featured.title}
            </h3>
            <p className="mt-5 text-base md:text-lg leading-relaxed text-white/80">
              {featured.excerpt}
            </p>
            <span className="self-start mt-auto pt-6 text-body font-semibold border-b-[3px] border-brand pb-1">
              {guidesContent.cta}
            </span>
          </Link>

          {rest.length > 0 && (
            <div className="grid gap-6 mt-6 md:mt-0">
              {rest.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/guias/${guide.slug}`}
                  className="bg-white dark:bg-[#1E1E1E] rounded-[40px] p-8 md:p-10 flex flex-col text-[#3B3B3B] dark:text-[#CFCFCF] hover:shadow-md transition-shadow"
                >
                  <Meta guide={guide} className="text-lg font-bold" />
                  <h3 className="mt-4 text-title text-black dark:text-white">
                    {guide.title}
                  </h3>
                  <span className="self-start mt-auto pt-6 text-body font-semibold border-b-[3px] border-brand pb-1 text-black dark:text-white">
                    {guidesContent.cta}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
