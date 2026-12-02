import type { ProjectType } from "@/lib/contact/schema";

/**
 * Relación entre el slug de cada servicio y la opción del formulario de
 * contacto. Módulo ligero (sin iconos) para poder usarlo en el cliente.
 */
export const contactTypeByService = {
  "landing-pages": "Landing Page",
  "websites-para-negocios": "Website para negocio",
  "tiendas-online": "Tienda online",
  "rediseno-web": "Rediseño web",
  "webs-personales-y-portafolios": "Web personal o portafolio",
} as const satisfies Record<string, ProjectType>;

export type ServiceSlug = keyof typeof contactTypeByService;

export function contactTypeForService(slug: string | null): ProjectType | undefined {
  if (!slug || !(slug in contactTypeByService)) return undefined;
  return contactTypeByService[slug as ServiceSlug];
}
