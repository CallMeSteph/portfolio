import type { Metadata } from "next";

import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { ProcessPreview } from "@/components/home/ProcessPreview";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { ValueProposition } from "@/components/home/ValueProposition";
import { CtaBand } from "@/components/ui/CtaBand";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${siteConfig.title} | Diseño y desarrollo web`,
    description: siteConfig.description,
    path: "/",
  }),
  // En la portada el título no lleva la plantilla "| CallMeSteph".
  title: { absolute: `${siteConfig.title} | Diseño y desarrollo web` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <ValueProposition />
      <ServicesOverview />
      <ProcessPreview />
      <CtaBand />
    </>
  );
}
