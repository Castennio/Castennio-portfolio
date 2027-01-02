import Image from "next/image";
import { projects, projectsContent, type Project } from "@/lib/content/landing";

function Media({ project, sizes, className = "" }: { project: Project; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[423/319] overflow-hidden bg-white/5 ${className}`}>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.client}
          fill
          quality={90}
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
          Próximamente
        </div>
      )}
    </div>
  );
}

function TypeBadge({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
        {project.type}
      </span>
      {project.status && (
        <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-brand">
          {project.status}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  if (projects.length === 0) return null;
  const [featured, ...rest] = projects;

  return (
    <section id="proyectos" className="bg-[#1B1B1B] text-white py-12 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sans text-section max-w-2xl">
          {projectsContent.titleRegular}
          <span className="font-bold">{projectsContent.titleStrong}</span>
        </h2>

        <div className="mt-12 md:mt-16 flex flex-col gap-8 lg:gap-10">
          {/* Featured — imagen dominante con overlay de texto */}
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden rounded-[32px] md:rounded-[40px]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/8] md:aspect-[16/7] overflow-hidden bg-[#2F2F2F]">
              {featured.image && (
                <Image
                  src={featured.image}
                  alt={featured.imageAlt ?? featured.client}
                  fill
                  quality={90}
                  sizes="(min-width: 1200px) 1152px, (min-width: 768px) 90vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-10 lg:p-12">
              <TypeBadge project={featured} />
              <h3 className="mt-3 text-title max-w-lg">{featured.client}</h3>
              <p className="mt-2 text-note text-white/70 max-w-xl leading-relaxed line-clamp-2">
                {featured.description}
              </p>
              <span className="inline-block mt-4 text-sm font-semibold text-brand border-b-2 border-brand pb-0.5 group-hover:text-white group-hover:border-white transition-colors">
                {projectsContent.cta} →
              </span>
            </div>
          </a>

          {/* Resto — tarjetas verticales con imagen arriba */}
          {rest.length > 0 && (
            <div
              tabIndex={0}
              aria-label="Más clientes"
              className="carril-snap flex items-start snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-10 md:overflow-visible"
            >
              {rest.map((project) => {
                const Wrapper = project.url ? "a" : "div";
                const linkProps = project.url
                  ? { href: project.url, target: "_blank" as const, rel: "noopener noreferrer" }
                  : {};
                return (
                  <Wrapper
                    key={project.client}
                    {...linkProps}
                    className="group w-[88%] shrink-0 snap-start md:w-auto overflow-hidden rounded-[32px] md:rounded-[40px] bg-[#2F2F2F] flex flex-col"
                  >
                    <Media
                      project={project}
                      sizes="(min-width: 1200px) 640px, (min-width: 768px) 55vw, 100vw"
                      className="rounded-none"
                    />
                    <div className="flex flex-col flex-1 p-7 md:p-8">
                      <TypeBadge project={project} />
                      <h3 className="mt-3 text-subtitle font-bold">{project.client}</h3>
                      <p className="mt-2 text-sm text-white/60 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                      {project.url && (
                        <span className="self-start mt-auto pt-5 text-sm font-semibold text-brand border-b-2 border-brand pb-0.5 group-hover:text-white group-hover:border-white transition-colors">
                          {projectsContent.cta} →
                        </span>
                      )}
                      {!project.url && project.status && (
                        <span className="self-start mt-auto pt-5 text-sm font-medium text-white/40">
                          Próximamente disponible
                        </span>
                      )}
                    </div>
                  </Wrapper>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-12 text-center text-sm text-white/60">
          <a
            href={projectsContent.independentHref}
            className="underline underline-offset-4 hover:text-white transition-colors"
          >
            {projectsContent.independentCta}
          </a>
        </p>
      </div>
    </section>
  );
}
