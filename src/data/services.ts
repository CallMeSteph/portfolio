import type { LucideIcon } from "lucide-react";
import { Building2, LayoutTemplate, RefreshCcw, ShoppingBag, UserRound } from "lucide-react";

import type { ServiceSlug } from "./service-contact";

export type Service = {
  slug: ServiceSlug;
  title: string;
  /** Resumen de una línea para tarjetas y listados. */
  short: string;
  icon: LucideIcon;
  what: string;
  forWho: string;
  problem: string;
  deliverables: string[];
  capabilities: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    slug: "landing-pages",
    title: "Landing Pages",
    short: "Una página enfocada en presentar una oferta y convertir visitas en contactos.",
    icon: LayoutTemplate,
    what: "Una página única, diseñada alrededor de un objetivo concreto: presentar un producto, un servicio, un lanzamiento o una campaña, y llevar al visitante a una acción clara.",
    forWho: "Negocios y profesionales que lanzan algo nuevo, campañas de publicidad que necesitan un destino propio o marcas que quieren validar una idea con rapidez.",
    problem: "Cuando una oferta vive dentro de un sitio genérico o solo en redes sociales, el mensaje se diluye. Una landing ordena la información y reduce las distracciones entre el interés y el contacto.",
    deliverables: [
      "Estructura de contenido y jerarquía del mensaje",
      "Diseño responsive a medida",
      "Desarrollo y publicación del sitio",
      "Formulario o acceso directo a WhatsApp",
      "Metadatos SEO y vista previa para redes sociales",
    ],
    capabilities: ["Secciones a medida", "Llamadas a la acción claras", "Carga rápida", "Animaciones sutiles"],
    ctaLabel: "Hablemos de tu landing",
  },
  {
    slug: "websites-para-negocios",
    title: "Websites para negocios",
    short: "Un sitio profesional de varias páginas para presentar tu empresa, servicios y forma de trabajar.",
    icon: Building2,
    what: "Un sitio web completo, de varias páginas, que presenta quién eres, qué ofreces y cómo contactarte, con una identidad visual coherente con tu marca.",
    forWho: "Empresas, emprendimientos, estudios y profesionales que necesitan una presencia digital seria y fácil de recorrer.",
    problem: "Un sitio desactualizado o improvisado transmite poca confianza. Uno bien estructurado ayuda a que cada visitante encuentre lo que busca y entienda por qué elegirte.",
    deliverables: [
      "Arquitectura de páginas y navegación",
      "Diseño de interfaz alineado con tu identidad",
      "Desarrollo responsive y accesible",
      "Página de contacto con formulario y WhatsApp",
      "SEO técnico: metadatos, sitemap y robots",
    ],
    capabilities: ["Multipágina", "Servicios y equipo", "Galerías de trabajos", "Contenido fácil de ampliar"],
    ctaLabel: "Hablemos de tu sitio web",
  },
  {
    slug: "tiendas-online",
    title: "Tiendas online",
    short: "Una experiencia de compra clara para presentar productos y facilitar la decisión.",
    icon: ShoppingBag,
    what: "Una tienda digital donde tus productos se presentan con cuidado: catálogo, fichas de producto, búsqueda y un recorrido de compra pensado para no perder al cliente en el camino.",
    forWho: "Marcas y negocios que venden productos físicos o digitales y quieren un canal propio, con su identidad, más allá de un marketplace.",
    problem: "Un catálogo desordenado o una compra confusa hace que los visitantes abandonen. Una tienda bien diseñada guía desde el descubrimiento hasta el carrito.",
    deliverables: [
      "Catálogo, categorías y fichas de producto",
      "Búsqueda, filtros y ordenamiento",
      "Carrito y recorrido de compra",
      "Diseño responsive centrado en el producto",
      "Integración de pagos según la plataforma elegida",
    ],
    capabilities: ["Galerías de producto", "Carrito persistente", "Filtros", "Optimización de imágenes"],
    ctaLabel: "Hablemos de tu tienda",
  },
  {
    slug: "rediseno-web",
    title: "Rediseño web",
    short: "Renovación visual, estructural y técnica de un sitio que ya existe.",
    icon: RefreshCcw,
    what: "Una revisión completa de tu sitio actual: qué funciona, qué sobra y qué falta. A partir de ahí, una nueva propuesta visual y técnica que conserva lo valioso.",
    forWho: "Negocios cuyo sitio se ve antiguo, no funciona bien en móvil, es lento o ya no representa lo que la marca es hoy.",
    problem: "Un sitio que envejece transmite una imagen que ya no es la tuya. El rediseño actualiza la experiencia sin perder el contenido y la historia que ya tienes.",
    deliverables: [
      "Análisis del sitio actual",
      "Nueva estructura y dirección visual",
      "Desarrollo con tecnología actual",
      "Migración del contenido existente",
      "Mejoras de rendimiento y accesibilidad",
    ],
    capabilities: ["Auditoría inicial", "Diseño responsive", "Contenido reorganizado", "Base técnica moderna"],
    ctaLabel: "Hablemos de tu rediseño",
  },
  {
    slug: "webs-personales-y-portafolios",
    title: "Webs personales y portafolios",
    short: "Presencia digital para profesionales, creativos y freelancers.",
    icon: UserRound,
    what: "Un sitio personal que presenta tu trabajo, tu enfoque y tu manera de colaborar, con un diseño que refleja tu criterio profesional.",
    forWho: "Profesionales independientes, creativos, consultores y freelancers que quieren mostrar su trabajo con más intención que un perfil en redes.",
    problem: "Tu trabajo merece un espacio propio. Un portafolio bien construido ordena tus proyectos y facilita que un posible cliente entienda qué haces y cómo contactarte.",
    deliverables: [
      "Estructura para presentar trabajos y servicios",
      "Diseño editorial a medida",
      "Páginas de proyecto o casos de estudio",
      "Contacto directo",
      "Metadatos para compartir en redes",
    ],
    capabilities: ["Casos de estudio", "Galerías", "Página personal", "Fácil de actualizar"],
    ctaLabel: "Hablemos de tu portafolio",
  },
];

