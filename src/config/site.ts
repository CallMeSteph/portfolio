/**
 * Configuración central del sitio.
 *
 * Variables de entorno:
 * - NEXT_PUBLIC_SITE_URL: URL pública definitiva (p. ej. https://callmesteph.dev).
 *   Se usa para la URL canónica, Open Graph, robots y sitemap.
 * - NEXT_PUBLIC_ALLOW_INDEXING: "true" para permitir la indexación pública.
 *   Solo se activa si además existe NEXT_PUBLIC_SITE_URL.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = (rawSiteUrl || "http://localhost:3000").replace(/\/+$/, "");

/** La indexación queda bloqueada hasta configurar el dominio definitivo y activarla explícitamente. */
export const isIndexable =
  Boolean(rawSiteUrl) && process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export type SocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "CallMeSteph",
  role: "Web Developer",
  title: "CallMeSteph — Web Developer",
  tagline: "Design with purpose. Built to make an impact.",
  description:
    "Diseño y desarrollo experiencias web modernas para marcas, negocios y personas, combinando estética premium, experiencia de usuario y objetivos comerciales.",
  locale: "es_ES",
  /**
   * Perfiles públicos confirmados. Añade aquí nuevos perfiles (LinkedIn, Dribbble…)
   * solo cuando existan: el sitio no muestra enlaces vacíos ni ficticios.
   */
  socials: [{ label: "GitHub", href: "https://github.com/CallMeSteph" }] satisfies SocialLink[],
  /** Correo público de contacto. Déjalo en null hasta tener uno confirmado. */
  email: null as string | null,
} as const;

export const navItems = [
  { label: "Inicio", href: "#inicio", id: "inicio" },
  { label: "Proyectos", href: "#proyectos", id: "proyectos" },
  { label: "Servicios", href: "#servicios", id: "servicios" },
  { label: "Sobre mí", href: "#sobre-mi", id: "sobre-mi" },
  { label: "Contacto", href: "#contacto", id: "contacto" },
] as const;
