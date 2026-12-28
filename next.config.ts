import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next 16 rechaza con 400 cualquier `quality` que no esté declarado aquí.
    // 90 es para las capturas de pantalla: a 75 el texto fino de las UI se deshace.
    qualities: [75, 90],
  },
};

export default nextConfig;
