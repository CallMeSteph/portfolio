import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Serif } from "@/components/ui/Serif";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { ProjectMedia } from "./ProjectMedia";

const newTab = <span className="sr-only">(se abre en una pestaña nueva)</span>;

function ProjectMeta({ project, number }: { project: Project; number: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="font-mono text-xs text-violet-soft">{number}</span>
      <span aria-hidden="true" className="h-px w-8 bg-snow/20" />
      <span className="eyebrow">{project.category}</span>
      {project.conceptual ? (
        <span className="rounded-full border border-snow/10 px-2.5 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-haze">
          Concepto
        </span>
      ) : null}
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <dl className="grid gap-6 sm:grid-cols-2">
      <div>
        <dt className="eyebrow">Incluye</dt>
        <dd className="mt-3">
          <ul className="space-y-2 text-sm text-snow/85">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-violet" />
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
          <dd className="mt-3 flex items-center gap-2 text-sm text-snow/85">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-azure" />
            {project.status}
          </dd>
        </div>
      </div>
    </dl>
  );
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <ButtonLink href={project.url} external aria-label={`Visitar el sitio de ${project.name} (se abre en una pestaña nueva)`}>
        Visitar sitio
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
          aria-hidden="true"
        />
      </ButtonLink>
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-12 items-center justify-center gap-2.5 text-sm text-snow transition-colors hover:text-violet-soft sm:justify-start"
        >
          <GithubIcon className="size-4" />
          <span className="link-underline">Ver código</span>
          <span className="sr-only">de {project.name}</span>
          {newTab}
        </a>
      ) : null}
    </div>
  );
}

function ProjectCase({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `project-${project.slug}`;

  if (project.layout === "wide") {
    return (
      <article id={`caso-${project.slug}`} aria-labelledby={titleId} className="group/project scroll-mt-6" data-reveal>
        <ProjectMedia project={project} sizes="(min-width: 1312px) 1216px, (min-width: 640px) 92vw, 100vw" />
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ProjectMeta project={project} number={number} />
            <h3 id={titleId} className="mt-6 text-4xl font-medium tracking-[-0.04em] text-snow sm:text-5xl lg:text-6xl">
              {project.name}
            </h3>
            <p className="mt-5 text-pretty text-base leading-relaxed text-mist sm:text-lg">{project.description}</p>
          </div>
          <div className="flex flex-col gap-10 lg:col-span-7 lg:pl-8 lg:pt-2">
            <ProjectDetails project={project} />
            <ProjectActions project={project} />
          </div>
        </div>
      </article>
    );
  }

  const splitIndex = projects.slice(0, index).filter((item) => item.layout === "split").length;
  const reversed = splitIndex % 2 === 1;

  return (
    <article
      id={`caso-${project.slug}`}
      aria-labelledby={titleId}
      className="group/project scroll-mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
      data-reveal
    >
      <ProjectMedia
        project={project}
        sizes="(min-width: 1312px) 700px, (min-width: 1024px) 56vw, 100vw"
        className={cn("lg:col-span-7", reversed && "lg:order-2")}
      />
      <div className={cn("flex flex-col lg:col-span-5", reversed && "lg:order-1")}>
        <ProjectMeta project={project} number={number} />
        <h3 id={titleId} className="mt-6 text-4xl font-medium tracking-[-0.04em] text-snow sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-5 text-pretty text-base leading-relaxed text-mist sm:text-lg">{project.description}</p>
        <div className="mt-8 border-t border-snow/[0.08] pt-8">
          <ProjectDetails project={project} />
        </div>
        <div className="mt-10">
          <ProjectActions project={project} />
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
          description="Tres sitios publicados para sectores distintos — gastronomía, arquitectura y e-commerce — con su propia identidad, pensados para verse bien y funcionar en cualquier dispositivo."
        />

        <ul aria-label="Índice de proyectos" className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-y border-snow/[0.08] py-5 sm:mt-16" data-reveal>
          {projects.map((project, index) => (
            <li key={project.slug}>
              <a
                href={`#caso-${project.slug}`}
                className="group inline-flex items-baseline gap-3 py-1 text-sm text-mist transition-colors hover:text-snow"
              >
                <span className="font-mono text-xs text-violet-soft">{String(index + 1).padStart(2, "0")}</span>
                <span className="link-underline font-medium tracking-tight">{project.name}</span>
                <span className="hidden text-xs text-haze sm:inline">{project.category}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 space-y-28 sm:mt-24 lg:space-y-40">
          {projects.map((project, index) => (
            <ProjectCase key={project.slug} project={project} index={index} />
          ))}
        </div>

        <p className="mt-24 max-w-2xl border-t border-snow/[0.07] pt-6 text-xs leading-relaxed text-haze" data-reveal>
          Estos proyectos son conceptos desarrollados para el portafolio de CallMeSteph: marcas ficticias creadas para
          mostrar el proceso de diseño y desarrollo, no encargos de clientes.
        </p>
      </div>
    </section>
  );
}
