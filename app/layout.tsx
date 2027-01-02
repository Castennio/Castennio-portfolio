import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  // Variable: un solo archivo cubre el eje 400–900.
  subsets: ["latin", "latin-ext"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Castennio | Plataformas web administrables para tu negocio",
  description:
    "Desarrollamos plataformas web donde gestionas tus productos, categorías e imágenes y compartes catálogos profesionales con tus clientes.",
  keywords: [
    "plataforma web administrable",
    "catálogo digital",
    "gestión de productos",
    "CMS para pymes",
    "desarrollo web Perú",
  ],
  openGraph: {
    title: "Castennio | Plataformas web administrables para tu negocio",
    description:
      "Gestiona tus productos y comparte catálogos profesionales. Sin depender de un desarrollador.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${schibsted.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(t==null&&matchMedia("(prefers-color-scheme:dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`,
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
      <GoogleAnalytics gaId="G-FYNSB90VXK" />
    </html>
  );
}
