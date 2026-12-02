import type { NextConfig } from "next";

/**
 * Cabeceras de seguridad conservadoras. La CSP se limita a directivas que no
 * requieren nonces, para que las páginas sigan prerenderizadas como estáticas.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  /*
   * Partial Prefetching desactivado a propósito: todas las rutas se prerenderizan
   * por completo (incluidos los casos de estudio vía generateStaticParams), así que
   * el prefetch completo es barato. Además permite que un slug desconocido en
   * /projects/[slug] responda con un 404 real en lugar de un shell con estado 200.
   */
  partialPrefetching: false,
  images: {
    // Solo capturas locales de los proyectos: sin hosts remotos.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
