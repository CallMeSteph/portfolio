import type { LucideIcon } from "lucide-react";
import { LayoutTemplate, Building2, ShoppingBag, RefreshCcw, UserRound } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Landing Pages",
    description:
      "Páginas enfocadas en presentar productos y servicios, y en captar potenciales clientes.",
    icon: LayoutTemplate,
  },
  {
    title: "Websites para negocios",
    description: "Sitios web profesionales para empresas, emprendimientos y marcas.",
    icon: Building2,
  },
  {
    title: "Tiendas online",
    description: "Experiencias digitales para presentar productos y facilitar compras.",
    icon: ShoppingBag,
  },
  {
    title: "Rediseño web",
    description: "Renovación visual, estructural y funcional de sitios existentes.",
    icon: RefreshCcw,
  },
  {
    title: "Webs personales y portafolios",
    description: "Presencia digital para profesionales, creativos y freelancers.",
    icon: UserRound,
  },
];
