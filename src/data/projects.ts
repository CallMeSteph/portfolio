import type { StaticImageData } from "next/image";

import atelierDesktop from "@/assets/projects/atelier-studio-desktop.webp";
import atelierMobile from "@/assets/projects/atelier-studio-mobile.webp";
import formeDesktop from "@/assets/projects/forme-store-desktop.webp";
import formeMobile from "@/assets/projects/forme-store-mobile.webp";
import novaDesktop from "@/assets/projects/nova-coffee-desktop.webp";
import novaMobile from "@/assets/projects/nova-coffee-mobile.webp";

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
  description: string;
  features: string[];
  stack: string[];
  status: ProjectStatus;
  layout: ProjectLayout;
  /** Color de acento sutil tomado de la identidad del proyecto. */
  accent: string;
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
 * y sus capturas en src/assets/projects: la sección se adapta automáticamente.
 * Capturas reales: portada en escritorio (1440 × 900) y una pantalla interior en móvil (390 × 844).
 */
export const projects: Project[] = [
  {
    slug: "nova-coffee",
    name: "NOVA COFFEE",
    category: "Gastronomía · Coffee Shop",
    conceptual: true,
    url: "https://nova-coffee-theta.vercel.app/",
    repo: "https://github.com/CallMeSteph/nova-coffee",
    description:
      "Concepto digital para una cafetería de especialidad. Una experiencia web que combina identidad visual, presentación de productos, carta, información del establecimiento y contacto.",
    features: ["Identidad visual editorial", "Carta de productos", "Información del local", "Página de contacto"],
    stack: sharedStack,
    status: "Publicado",
    layout: "split",
    accent: "#c8a27a",
    images: {
      desktop: novaDesktop,
      mobile: novaMobile,
      alt: "Portada de NOVA COFFEE: titular «Cada taza, un ritual» junto a la fotografía de una taza de café.",
      mobileAlt: "Página de la carta de NOVA COFFEE en móvil, con el titular «Una pausa, a tu manera».",
    },
  },
  {
    slug: "atelier",
    name: "ATELIER",
    category: "Arquitectura · Interiorismo",
    conceptual: true,
    url: "https://atelier-studio-pink.vercel.app/",
    repo: "https://github.com/CallMeSteph/atelier-studio",
    description:
      "Concepto digital de un estudio de arquitectura e interiorismo con estética editorial minimalista: presentación del estudio, catálogo de proyectos, servicios y contacto.",
    features: [
      "Catálogo de proyectos",
      "Filtros por categoría",
      "Páginas individuales de proyecto",
      "Servicios y contacto",
    ],
    stack: sharedStack,
    status: "Publicado",
    layout: "split",
    accent: "#9fb4d9",
    images: {
      desktop: atelierDesktop,
      mobile: atelierMobile,
      alt: "Portada de ATELIER: titular «Spaces shaped by light, material & time» sobre la fotografía nocturna de una casa.",
      mobileAlt: "Catálogo de proyectos de ATELIER en móvil, con filtros por categoría.",
    },
  },
  {
    slug: "forme",
    name: "FORME",
    category: "E-commerce · Furniture & Decor",
    conceptual: true,
    url: "https://forme-store-ten.vercel.app/",
    repo: "https://github.com/CallMeSteph/forme-store",
    description:
      "Concepto de tienda online de mobiliario y decoración con una experiencia de compra completa, desde la exploración del catálogo hasta una demostración de checkout.",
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
    images: {
      desktop: formeDesktop,
      mobile: formeMobile,
      alt: "Portada de FORME: titular «Quiet forms for considered living» sobre la fotografía de un salón amueblado.",
      mobileAlt: "Tienda de FORME en móvil: categorías, buscador, ordenamiento y cuadrícula de productos.",
    },
  },
];
