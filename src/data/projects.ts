import type { StaticImageData } from "next/image";

import atelierDesktop from "@/assets/projects/atelier-studio-desktop.webp";
import atelierMobile from "@/assets/projects/atelier-studio-mobile.webp";
import formeDesktop from "@/assets/projects/forme-store-desktop.webp";
import formeMobile from "@/assets/projects/forme-store-mobile.webp";
import novaDesktop from "@/assets/projects/nova-coffee-desktop.webp";
import novaMobile from "@/assets/projects/nova-coffee-mobile.webp";

/**
 * Escenario visual de las capturas. Cada proyecto se presenta sobre un fondo
 * construido con su propia paleta, para que conserve su identidad en lugar de
 * flotar sobre el fondo carbón del portafolio:
 * - "editorial": superficie cálida con grano y numeración de página (NOVA COFFEE).
 * - "blueprint": lienzo claro con retícula y cotas de plano (ATELIER).
 * - "showroom": suelo claro con línea de horizonte y sombra de estantería (FORME).
 */
export type ProjectStage = {
  pattern: "editorial" | "blueprint" | "showroom";
  /** Tono del fondo: define el color del cromo del navegador y de los detalles. */
  tone: "dark" | "light";
  /** Colores del fondo (tomados de la paleta del proyecto). */
  from: string;
  to: string;
  /** Color de líneas y detalles del escenario. */
  detail: string;
  /** Etiqueta breve que se muestra en el escenario (texto real del proyecto). */
  label: string;
};

export type ProjectStatus = "Publicado" | "En desarrollo";

/**
 * Composición del caso en la sección de proyectos:
 * - "split": imagen y texto en columnas (alterna el lado automáticamente).
 * - "wide": imagen a todo el ancho con el texto debajo.
 */
export type ProjectLayout = "split" | "wide";

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** true = concepto de portafolio, sin cliente real. */
  conceptual: boolean;
  url: string;
  repo?: string;
  /** Una frase para tarjetas. */
  summary: string;
  description: string;
  /** Qué buscaba demostrar el concepto. */
  objective: string;
  /** Decisiones de dirección visual (tomadas del propio proyecto). */
  direction: string[];
  typography: string;
  /** Colores reales del sistema de diseño del proyecto. */
  palette: { name: string; hex: string }[];
  features: string[];
  stack: string[];
  status: ProjectStatus;
  layout: ProjectLayout;
  /** Color de acento sutil tomado de la identidad del proyecto. */
  accent: string;
  stage: ProjectStage;
  images: {
    desktop: StaticImageData;
    mobile: StaticImageData;
    /** Texto alternativo de la captura de escritorio (portada). */
    alt: string;
    /** Texto alternativo de la captura móvil (pantalla interior). */
    mobileAlt: string;
  };
};

const sharedStack = ["Next.js 16", "React", "TypeScript", "Tailwind CSS v4"];

/**
 * Proyectos del portafolio. Para añadir uno nuevo, agrega un objeto a esta lista
 * y sus capturas en src/assets/projects: la galería, la página de detalle, la
 * navegación entre proyectos y el sitemap se generan automáticamente.
 * Capturas reales en WebP: portada en escritorio (1920 × 1200, 16:10) y una pantalla
 * interior en móvil (780 × 1688, capturada a 390 × 844 con densidad 2×).
 */
export const projects: Project[] = [
  {
    slug: "nova-coffee",
    name: "NOVA COFFEE",
    category: "Gastronomía · Coffee Shop",
    conceptual: true,
    url: "https://nova-coffee-theta.vercel.app/",
    repo: "https://github.com/CallMeSteph/nova-coffee",
    summary: "Una cafetería de especialidad contada como una revista: pausada, cálida y editorial.",
    description:
      "Concepto digital para una cafetería de especialidad. Una experiencia web que combina identidad visual, presentación de productos, carta, información del establecimiento y contacto.",
    objective:
      "Explorar cómo una web puede transmitir la atmósfera de un lugar antes de visitarlo: una marca de cafetería con personalidad propia, una carta fácil de recorrer y una invitación constante a hacer una pausa.",
    direction: [
      "Composición editorial: retículas asimétricas, numeración de páginas y figuras con pie de foto.",
      "Paleta cálida de crema, espresso y un acento terracota.",
      "Fotografía cálida con un grano sutil.",
      "Navegación en cuatro páginas: inicio, carta, nosotros y contacto.",
    ],
    typography: "Fraunces (titulares) · DM Sans (texto e interfaz)",
    palette: [
      { name: "Crema", hex: "#f6f1e9" },
      { name: "Espresso", hex: "#2a1d16" },
      { name: "Tueste", hex: "#6e4b36" },
      { name: "Crema de café", hex: "#c9a27e" },
      { name: "Terracota", hex: "#b3603f" },
    ],
    features: [
      "Identidad visual editorial",
      "Carta con productos por categorías",
      "Página de la marca en formato de ensayo fotográfico",
      "Formulario de contacto de demostración",
      "Diseño responsive",
    ],
    stack: sharedStack,
    status: "Publicado",
    layout: "split",
    accent: "#c8a27a",
    stage: {
      pattern: "editorial",
      tone: "dark",
      from: "#3a281e",
      to: "#2a1d16",
      detail: "#c9a27e",
      label: "N.º 01 — La portada",
    },
    images: {
      desktop: novaDesktop,
      mobile: novaMobile,
      alt: "Portada de NOVA COFFEE: titular «Cada taza, un ritual» junto a la fotografía de una taza de café.",
      mobileAlt: "Página de la carta de NOVA COFFEE en móvil, con el titular «Una pausa, a tu manera».",
    },
  },
  {
    slug: "atelier-studio",
    name: "ATELIER",
    category: "Arquitectura · Interiorismo",
    conceptual: true,
    url: "https://atelier-studio-pink.vercel.app/",
    repo: "https://github.com/CallMeSteph/atelier-studio",
    summary: "Un estudio de arquitectura con estética editorial minimalista y un catálogo filtrable.",
    description:
      "Concepto digital de un estudio de arquitectura e interiorismo con estética editorial minimalista: presentación del estudio, catálogo de proyectos, servicios y contacto.",
    objective:
      "Diseñar un sitio que deje hablar a la obra: un catálogo de proyectos fácil de explorar por disciplina, páginas de proyecto con narrativa propia y una presentación sobria del estudio y sus servicios.",
    direction: [
      "Estética editorial y minimalista, con la fotografía como protagonista.",
      "Tonos lienzo y arena con un acento bronce.",
      "Filtros por categoría guardados en la URL, para compartir vistas filtradas.",
      "Movimiento contenido: revelados suaves y transiciones entre la tarjeta y la página del proyecto.",
    ],
    typography: "Cormorant Garamond (titulares) · Geist (texto e interfaz)",
    palette: [
      { name: "Lienzo", hex: "#f4f0e8" },
      { name: "Superficie", hex: "#ebe5d9" },
      { name: "Arena", hex: "#ddd4c4" },
      { name: "Tinta", hex: "#1c1b19" },
      { name: "Bronce", hex: "#8b6c4a" },
    ],
    features: [
      "Catálogo de proyectos",
      "Filtros por categoría",
      "Páginas individuales de proyecto",
      "Presentación del estudio y servicios",
      "Formulario de contacto de demostración",
    ],
    stack: sharedStack,
    status: "Publicado",
    layout: "split",
    accent: "#9fb4d9",
    stage: {
      pattern: "blueprint",
      tone: "light",
      from: "#f4f0e8",
      to: "#ddd4c4",
      detail: "#8b6c4a",
      label: "Architecture · Interiors · Renovation",
    },
    images: {
      desktop: atelierDesktop,
      mobile: atelierMobile,
      alt: "Portada de ATELIER: titular «Spaces shaped by light, material & time» sobre la fotografía nocturna de una casa.",
      mobileAlt: "Catálogo de proyectos de ATELIER en móvil, con filtros por categoría.",
    },
  },
  {
    slug: "forme-store",
    name: "FORME",
    category: "E-commerce · Furniture & Decor",
    conceptual: true,
    url: "https://forme-store-ten.vercel.app/",
    repo: "https://github.com/CallMeSteph/forme-store",
    summary: "Una tienda de mobiliario y decoración con una experiencia de compra completa.",
    description:
      "Concepto de tienda online de mobiliario y decoración con una experiencia de compra completa, desde la exploración del catálogo hasta una demostración de checkout.",
    objective:
      "Construir un e-commerce que se sienta como una revista de interiorismo sin perder la claridad de una tienda: encontrar, comparar y añadir productos al carrito debe ser sencillo en cualquier dispositivo.",
    direction: [
      "Dirección de arte editorial, inspirada en la arquitectura.",
      "Paleta marfil y papel con tinta oscura y acentos oliva.",
      "Catálogo con categorías, búsqueda y ordenamiento sincronizados con la URL.",
      "Checkout identificado como demostración: no se recogen datos de pago ni se realizan pedidos.",
    ],
    typography: "Instrument Serif (titulares) · Inter (texto e interfaz)",
    palette: [
      { name: "Marfil", hex: "#f5f2ec" },
      { name: "Papel", hex: "#fcfbf8" },
      { name: "Tinta", hex: "#20201e" },
      { name: "Topo", hex: "#8a8074" },
      { name: "Oliva", hex: "#777b64" },
    ],
    features: [
      "Catálogo y categorías",
      "Búsqueda, filtros y ordenamiento",
      "Galerías de producto",
      "Carrito persistente",
      "Demostración de checkout",
    ],
    stack: sharedStack,
    status: "Publicado",
    layout: "wide",
    accent: "#d6c7a8",
    stage: {
      pattern: "showroom",
      tone: "light",
      from: "#fcfbf8",
      to: "#e7e2d8",
      detail: "#777b64",
      label: "Autumn — Winter 2026 Collection",
    },
    images: {
      desktop: formeDesktop,
      mobile: formeMobile,
      alt: "Portada de FORME: titular «Quiet forms for considered living» sobre la fotografía de un salón amueblado.",
      mobileAlt: "Tienda de FORME en móvil: categorías, buscador, ordenamiento y cuadrícula de productos.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Proyectos anterior y siguiente (navegación circular). */
export function getAdjacentProjects(slug: string): { previous: Project; next: Project } {
  const index = projects.findIndex((project) => project.slug === slug);
  const count = projects.length;
  return {
    previous: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}
