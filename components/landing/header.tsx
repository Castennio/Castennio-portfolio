"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import logoCastennio from "@/public/images/logo-texto-castennio.svg";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig, navLinks } from "@/lib/content/landing";
import { ThemeToggle } from "./theme-toggle";

/**
 * `overlay`: el header se monta encima del contenido (sólo el landing, cuyo
 * hero es oscuro). Ahí arranca transparente y toma el vidrio negro al bajar.
 * El resto de páginas reserva el espacio con `pt-16`, así que detrás del
 * header hay fondo claro: ahí el vidrio va siempre puesto o el texto blanco
 * quedaría sobre blanco.
 */
export function Header({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll(); // por si la página carga ya desplazada
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const glass = !overlay || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        glass
          ? "bg-black/75 backdrop-blur-xl backdrop-saturate-150 border-white/10"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-2 flex items-center justify-between">
        <Link href="/" aria-label={siteConfig.name}>
          <Image
            src={logoCastennio}
            alt={siteConfig.name}
            width={125}
            height={46}
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-nav text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="boton-destello rounded-full bg-brand text-brand-foreground hover:bg-brand/90"
          >
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <span className="sm:hidden">Cotizar</span>
              <span className="hidden sm:inline">Solicitar cotización</span>
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-white hover:bg-white/10 hover:text-white"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-72 bg-black/90 backdrop-blur-xl backdrop-saturate-150 border-white/10 text-white [&>button]:opacity-100 [&>button]:text-white"
            >
              <nav className="flex flex-col gap-4 mt-8 px-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-note text-white hover:text-white/70 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="boton-destello mt-4 rounded-full bg-brand text-brand-foreground hover:bg-brand/90">
                  <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Solicitar cotización
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
