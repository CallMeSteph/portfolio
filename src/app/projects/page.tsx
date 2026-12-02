import type { Metadata } from "next";

import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { Serif } from "@/components/ui/Serif";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Proyectos",
  description:
    "Casos de estudio de CallMeSteph: NOVA COFFEE, ATELIER y FORME. Sitios conceptuales publicados para gastronomía, arquitectura y e-commerce.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Proyectos"
        title={
          <>
            Trabajo seleccionado, <Serif>diseñado y desarrollado</Serif> de principio a fin.
          </>
        }
        lead="Tres sitios publicados para sectores distintos, cada uno con su propia identidad. Son conceptos de portafolio: marcas ficticias creadas para mostrar el proceso de diseño y desarrollo, no encargos de clientes."
        aside={
          <nav aria-label="Índice de proyectos">
            <ol className="divide-y divide-snow/[0.08] border-y border-snow/[0.08]">
              {projects.map((project, index) => (
                <li key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    className="group flex items-baseline gap-4 py-3.5 text-sm text-mist transition-colors hover:text-snow"
                  >
                    <span className="font-mono text-xs text-violet-soft">0{index + 1}</span>
                    <span className="font-medium text-snow">{project.name}</span>
                    <span className="ml-auto text-xs text-haze">{project.category}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      <div className="container-x space-y-20 pb-4 pt-2 sm:pb-8 sm:pt-6 sm:space-y-32 lg:space-y-40">
        {projects.map((project, index) => {
          const splitIndex = projects.slice(0, index).filter((item) => item.layout === "split").length;
          const reversed = project.layout === "split" && splitIndex % 2 === 1;
          return <ProjectShowcase key={project.slug} project={project} index={index} reversed={reversed} />;
        })}
      </div>

      <CtaBand
        title={
          <>
            ¿Quieres un sitio con <Serif>esta atención</Serif> al detalle?
          </>
        }
      />
    </>
  );
}
