import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Serif } from "@/components/ui/Serif";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { ProjectCover } from "./ProjectCover";

function ProjectCase({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const reversed = index % 2 === 1;
  const host = new URL(project.url).host;

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="group/project grid gap-10 lg:grid-cols-12 lg:gap-12"
      data-reveal
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={cn("block lg:col-span-7", reversed && "lg:order-2")}
      >
        <ProjectCover project={project} />
      </a>

      <div className={cn("flex flex-col lg:col-span-5 lg:pt-4", reversed && "lg:order-1")}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-violet-soft">{number}</span>
          <span aria-hidden="true" className="h-px w-8 bg-snow/20" />
          <span className="eyebrow">{project.type}</span>
        </div>

        <h3
          id={`project-${project.slug}`}
          className="mt-6 text-4xl font-medium tracking-[-0.04em] text-snow sm:text-5xl"
        >
          {project.name}
        </h3>

        <p className="mt-5 text-pretty text-base leading-relaxed text-mist sm:text-lg">
          {project.description}
        </p>

        <dl className="mt-8 grid gap-6 border-t border-snow/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div>
            <dt className="eyebrow">Funcionalidades</dt>
            <dd className="mt-3">
              <ul className="space-y-2 text-sm text-snow/85">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="size-1 rounded-full bg-violet" />
                    {feature}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="space-y-6">
            <div>
              <dt className="eyebrow">Tecnologías</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-snow/10 px-3 py-1 font-mono text-[0.7rem] text-snow/80"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Estado</dt>
              <dd className="mt-3 flex flex-wrap items-center gap-2 text-sm text-snow/85">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-azure" />
                {project.status}
                {project.conceptual ? <span className="text-haze">· Proyecto conceptual</span> : null}
              </dd>
            </div>
          </div>
        </dl>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <ButtonLink href={project.url} external>
            Visitar proyecto
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              aria-hidden="true"
            />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </ButtonLink>
          <span className="font-mono text-xs text-haze">{host}</span>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="proyectos" aria-labelledby="projects-title" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeading
          id="projects-title"
          index="01"
          eyebrow="Proyectos destacados"
          title={
            <>
              Trabajo seleccionado, <Serif>diseñado y desarrollado</Serif> de principio a fin.
            </>
          }
          description="Cada proyecto es un caso de estudio: identidad, interfaz y código pensados como un todo."
        />

        <div className="mt-16 space-y-24 sm:mt-20 lg:mt-24 lg:space-y-32">
          {projects.map((project, index) => (
            <ProjectCase key={project.slug} project={project} index={index} />
          ))}
        </div>

        <p className="mt-20 border-t border-snow/[0.07] pt-6 font-mono text-xs text-haze" data-reveal>
          Nuevos casos de estudio se incorporarán a medida que se publiquen.
        </p>
      </div>
    </section>
  );
}
