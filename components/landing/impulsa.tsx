import Image from "next/image";

const challenges = [
  {
    name: "Apparka",
    logo: "/images/empresas/apparka.jpg",
    description:
      "Propuestas de solución estratégica para mejorar la experiencia del servicio de estacionamiento urbano.",
  },
  {
    name: "OXXO",
    logo: "/images/empresas/oxxo.png",
    description:
      "Desarrollo de una app móvil inspirada en inDrive para optimizar la logística de entregas y pedidos.",
  },
  {
    name: "NTT DATA",
    logo: "/images/empresas/nttdata.png",
    description:
      "Sistema bancario accesible donde menos es más: interfaces simplificadas para adultos mayores y personas con discapacidades.",
  },
];

export function Impulsa() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-xs sm:text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">
            Programa IMPULSA · Retos universitarios
          </p>
          <h2 className="text-section mb-4">
            Tres retos, tres propuestas ganadoras
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Antes de fundar Castennio competí con mi equipo en IMPULSA, un programa donde
            empresas plantean un problema real de su operación a equipos universitarios.
            Ganamos los tres retos en los que participamos. No fueron proyectos entregados a
            estas empresas: fueron el entrenamiento que define cómo trabajamos hoy, entender
            el negocio antes de escribir código.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border rounded-xl overflow-hidden">
          {challenges.map((c) => (
            <div key={c.name} className="bg-background p-6 md:p-8 flex flex-col items-center text-center gap-4">
              <div className="relative h-10 w-28 grayscale opacity-70">
                <Image
                  src={c.logo}
                  alt={c.name}
                  fill
                  className="object-contain"
                  sizes="112px"
                />
              </div>
              <h3 className="font-semibold text-lg">{c.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {c.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-xs mt-8">
          Las marcas mencionadas plantearon los retos del programa. No son clientes de Castennio.
        </p>
      </div>
    </section>
  );
}
