import Image from "next/image";
import { projects, projectsContent, type Project } from "@/lib/content/landing";

/* Las capturas son ~2:1 y la caja 423/319, asi que object-cover escala por ALTURA:
   el ancho real pedido es ~1.5x el de la caja. El navegador solo mira el ancho del
   layout, asi que los hints van inflados por ese factor; con los del layout pedia
   una variante 1080w y la ampliaba (texto de los dashboards borroso). Mismo caso
   que las etapas en build.tsx. */
function Media({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <div className="relative aspect-[423/319] overflow-hidden rounded-[32px] md:rounded-[58px] bg-white/5">
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.client}
          fill
          quality={90}
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-white/40 text-sm">
          Próximamente
        </div>
      )}
    </div>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <>
      <div className="mt-2 flex items-center gap-2 text-label text-white/60">
        <span>{project.type}</span>
        {project.status && (
          <span className="rounded-full border border-white/30 px-2 py-0.5">{project.status}</span>
        )}
      </div>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="self-end sm:self-start mt-6 text-body font-semibold border-b-[3px] border-brand pb-1 hover:text-brand transition-colors"
        >
          {projectsContent.cta}
        </a>
      )}
    </>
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

        <div className="mt-12 md:mt-16 flex flex-col gap-8 lg:gap-14">
          <div className="bg-[#2F2F2F] rounded-[40px] p-7 md:p-12 grid md:grid-cols-2 gap-8 md:gap-12 md:items-center">
            <Media project={featured} sizes="(min-width: 1200px) 764px, (min-width: 768px) 64vw, 116vw" />
            <div className="flex flex-col">
              <h3 className="text-title">{featured.client}</h3>
              <Meta project={featured} />
            </div>
          </div>

          {rest.length > 0 && (
            /* Mismo carril que las etapas: apiladas eran 824px de scroll. */
            <div
              tabIndex={0}
              aria-label="Más clientes"
              className="carril-snap flex items-start snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-2 md:items-stretch md:gap-8 lg:gap-14 md:overflow-visible"
            >
              {rest.map((project) => (
                <div
                  key={project.client}
                  className="w-[88%] shrink-0 snap-start md:w-auto bg-[#2F2F2F] rounded-[40px] p-7 md:px-[11.5%] md:pt-[8%] md:pb-10 flex flex-col"
                >
                  <Media project={project} sizes="(min-width: 1200px) 640px, (min-width: 768px) 55vw, 100vw" />
                  <h3 className="mt-6 text-title">
                    {project.client}
                  </h3>
                  <div className="mt-auto flex flex-col">
                    <Meta project={project} />
                  </div>
                </div>
              ))}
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
