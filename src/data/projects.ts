export type ProjectStatus = "Publicado" | "En desarrollo";

export type Project = {
  slug: string;
  name: string;
  type: string;
  /** Indica si el proyecto es conceptual (sin cliente real). */
  conceptual: boolean;
  url: string;
  description: string;
  features: string[];
  stack: string[];
  status: ProjectStatus;
  year?: string;
  /** Paleta usada para la portada ilustrada del proyecto. */
  cover: {
    background: string;
    accent: string;
    ink: string;
  };
};

/**
 * Proyectos del portafolio. Para añadir uno nuevo, agrega un objeto a esta lista:
 * la sección de proyectos se adapta automáticamente.
 */
export const projects: Project[] = [
  {
    slug: "nova-coffee",
    name: "NOVA COFFEE",
    type: "Conceptual coffee shop website",
    conceptual: true,
    url: "https://nova-coffee-theta.vercel.app/",
    description:
      "Diseño y desarrollo de una experiencia web editorial para una marca conceptual de cafetería.",
    features: [
      "Navegación multipágina",
      "Carta de productos",
      "Presentación de marca",
      "Formulario de demostración",
      "Diseño responsive",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Publicado",
    cover: {
      background: "#17130f",
      accent: "#c8a27a",
      ink: "#f3ebe1",
    },
  },
];
