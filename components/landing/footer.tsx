import Image from "next/image";
import logoCastennio from "@/public/images/logo-texto-castennio.svg";
import Link from "next/link";
import { siteConfig, footerContent } from "@/lib/content/landing";

const COLUMN_TITLES: Record<keyof typeof footerContent.links, string> = {
  empresa: "Empresa",
  soluciones: "Soluciones",
  recursos: "Recursos",
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#141414] text-white px-4 sm:px-6 pt-12 pb-10 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
          {/* Marca y contacto */}
          <div className="md:max-w-xs">
            <Image
              src={logoCastennio}
              alt={siteConfig.name}
              width={140}
              height={53}
              unoptimized
            />
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {footerContent.description}
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href={footerContent.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Castennio en LinkedIn"
                className="text-white/60 hover:text-brand transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={footerContent.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Castennio en Instagram"
                className="text-white/60 hover:text-brand transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-6 space-y-2 text-sm">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/80 hover:text-brand transition-colors"
              >
                {footerContent.whatsappLabel}
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="block text-white/80 hover:text-brand transition-colors"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>

          {/* Columnas de enlaces */}
          {(
            Object.entries(footerContent.links) as [
              keyof typeof footerContent.links,
              readonly { label: string; href: string }[],
            ][]
          ).map(([key, links]) => (
            <div key={key}>
              <div className="text-base font-semibold">{COLUMN_TITLES[key]}</div>
              <ul className="mt-5 space-y-4">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm leading-relaxed text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-sm text-white/50">
          <p>{footerContent.copyright}</p>
          <p>{footerContent.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
