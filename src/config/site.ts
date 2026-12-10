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
  /**
   * WhatsApp profesional (público). El correo de recepción NO va aquí: es privado
   * y solo se lee en el servidor desde CONTACT_TO_EMAIL.
   */
  whatsapp: {
    /** Número internacional sin espacios ni símbolos. */
    number: "51913532059",
    display: "+51 913 532 059",
    message:
      "¡Hola, Steph! 👋 Encontré tu portafolio CallMeSteph y me interesa desarrollar un proyecto web contigo. Me gustaría contarte mi idea, conocer tus servicios y conversar sobre cómo podríamos llevarla a cabo.",
  },
} as const;

/** Enlace oficial wa.me con un mensaje precargado (codificado para URL). */
export function buildWhatsappUrl(message: string = siteConfig.whatsapp.message): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Enlace wa.me con el mensaje inicial por defecto. */
export const whatsappUrl = buildWhatsappUrl();

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/projects" },
  { label: "Servicios", href: "/services" },
  { label: "Sobre mí", href: "/about" },
  { label: "Contacto", href: "/contact" },
] as const;

/** true si la ruta actual pertenece a la sección del enlace. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
