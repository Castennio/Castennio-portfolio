import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { DiagnosticoForm } from "./DiagnosticoForm";
import { diagnosticoContent } from "@/lib/content/diagnostico";

export const metadata = {
  title: "¿Qué necesita tu negocio? | Castennio",
  description:
    "Marca lo que te pasa en el día a día y te decimos por dónde conviene empezar y cuánto costaría. Sin formularios ni datos.",
};

export default function DiagnosticoPage() {
  return (
    <>
      <Header />
      <main className="pt-16 bg-[#F3F3F3] min-h-screen">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
          <h1 className="font-sans text-section">
            {diagnosticoContent.titleRegular}
            <span className="font-bold">{diagnosticoContent.titleStrong}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lead">{diagnosticoContent.subtitle}</p>
          <DiagnosticoForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
