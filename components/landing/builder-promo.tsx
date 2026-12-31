import Link from "next/link";

const steps = [
  { icon: "🏪", label: "Elige tu industria" },
  { icon: "🎨", label: "Escoge un estilo" },
  { icon: "👁️", label: "Visualiza tu sitio" },
];

export function BuilderPromo() {
  return (
    <section className="relative py-16 md:py-28 px-4 sm:px-6 bg-[#1A1A1A] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />

      <div className="relative mx-auto max-w-4xl text-center">
        <p className="text-label uppercase tracking-widest text-brand mb-4">
          Herramienta interactiva
        </p>
        <h2 className="text-section font-extrabold mb-5">
          Visualiza tu sitio web <span className="text-brand">antes de construirlo</span>
        </h2>
        <p className="text-lead text-white/70 max-w-2xl mx-auto mb-12">
          Selecciona tu industria, elige un estilo y recorre las cinco etapas de tu
          proyecto. Sin compromiso, sin formularios.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-14">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-3xl">{s.icon}</span>
              <span className="text-note font-medium text-white/90">{s.label}</span>
              {i < steps.length - 1 && (
                <svg className="hidden sm:block w-5 h-5 text-white/30 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>

        <Link
          href="/preview"
          className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold bg-brand text-brand-foreground hover:bg-brand/90 transition-colors boton-destello"
        >
          Arma tu sitio ahora
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
