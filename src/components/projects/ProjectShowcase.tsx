import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { ProjectMedia } from "./ProjectMedia";

type ProjectShowcaseProps = {
  project: Project;
  index: number;
  /** Lado de la imagen en composiciones divididas. */
  reversed?: boolean;
};

function Meta({ project, number }: { project: Project; number: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="font-mono text-xs text-violet-soft">{number}</span>
      <span aria-hidden="true" className="h-px w-8 bg-snow/20" />
      <span className="eyebrow">{project.category}</span>
      <span className="rounded-full border border-snow/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-haze">
        Concepto
      </span>
    </div>
  );
}

function Actions({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <ButtonLink href={`/projects/${project.slug}`} aria-label={`Ver el caso de estudio de ${project.name}`}>
        Ver caso de estudio
        <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
      </ButtonLink>
      <ButtonLink
        href={project.url}
        external
        variant="secondary"
        aria-label={`Visitar el sitio de ${project.name} (se abre en una pestaña nueva)`}
      >
        Visitar sitio
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </ButtonLink>
    </div>
  );
}

function Stack({ project }: { project: Project }) {
  return (
    <ul aria-label="Tecnologías" className="flex flex-wrap gap-2">
      {project.stack.map((tech) => (
        <li key={tech} className="rounded-full border border-snow/10 px-3 py-1 font-mono text-[0.7rem] text-snow/80">
          {tech}
        </li>
      ))}
    </ul>
  );
}

/**
 * Presentación editorial de un proyecto en la galería /projects.
 * El orden del DOM (título → capturas → descripción) es el de móvil; en
 * escritorio la retícula recoloca las capturas junto al texto o encima de él.
 */
export function ProjectShowcase({ project, index, reversed }: ProjectShowcaseProps) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `project-${project.slug}`;
  const wide = project.layout === "wide";

  return (
    <article
      id={project.slug}
      aria-labelledby={titleId}
      className="group/project grid scroll-mt-24 gap-y-6 sm:gap-y-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-6"
      data-reveal
    >
      <div
        className={cn(
          wide
            ? "lg:col-span-6 lg:col-start-1 lg:row-start-2"
            : cn("lg:col-span-5 lg:row-start-1 lg:self-end", reversed ? "lg:col-start-1" : "lg:col-start-8"),
        )}
      >
        <Meta project={project} number={number} />
        <h2 id={titleId} className="t-h2 mt-4 text-snow sm:mt-5">
          {project.name}
        </h2>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={cn(
          "block",
          wide
            ? "lg:col-span-12 lg:row-start-1 lg:mb-6"
            : cn("lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-center", reversed ? "lg:col-start-6" : "lg:col-start-1"),
        )}
      >
        <ProjectMedia
          project={project}
          index={index}
          sizes={
            wide
              ? "(min-width: 1312px) 1050px, (min-width: 640px) 80vw, 85vw"
              : "(min-width: 1312px) 600px, (min-width: 1024px) 48vw, (min-width: 640px) 80vw, 85vw"
          }
        />
      </Link>

      <div
        className={cn(
          "flex flex-col gap-6 sm:gap-7",
          wide
            ? "lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:pt-2"
            : cn("lg:col-span-5 lg:row-start-2 lg:self-start", reversed ? "lg:col-start-1" : "lg:col-start-8"),
        )}
      >
        <p className="t-lead text-mist">{project.description}</p>
        <Stack project={project} />
        <Actions project={project} />
      </div>
    </article>
  );
}
