import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { About } from "@/components/landing/about";
import { Build } from "@/components/landing/build";
import { Process } from "@/components/landing/process";
import { Projects } from "@/components/landing/projects";
import { Guides } from "@/components/landing/guides";
import { Testimonial } from "@/components/landing/testimonial";
import { FAQ } from "@/components/landing/faq";
import { BuilderPromo } from "@/components/landing/builder-promo";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { WhatsAppFab } from "@/components/landing/whatsapp";

export default function Home() {
  return (
    <>
      <Header overlay />
      <main>
        <Hero />
        <About />
        <Build />
        <Process />
        <Projects />
        <Guides />
        <Testimonial />
        <FAQ />
        <BuilderPromo />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
