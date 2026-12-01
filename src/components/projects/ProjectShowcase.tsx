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

/** Presentación editorial de un proyecto en la galería /projects. */
export function ProjectShowcase({ project, index, reversed }: ProjectShowcaseProps) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `project-${project.slug}`;
  const media = (sizes: string, className?: string) => (
    <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={cn("block", className)}>
      <ProjectMedia project={project} sizes={sizes} />
    </Link>
  );

  if (project.layout === "wide") {
    return (
      <article id={project.slug} aria-labelledby={titleId} className="group/project scroll-mt-6" data-reveal>
        {media("(min-width: 1312px) 1216px, (min-width: 640px) 92vw, 100vw")}
        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Meta project={project} number={number} />
            <h2 id={titleId} className="t-h2 mt-5 text-snow">
              {project.name}
            </h2>
          </div>
          <div className="flex flex-col gap-7 lg:col-span-6 lg:pt-2">
            <p className="t-lead text-mist">{project.description}</p>
            <Stack project={project} />
            <Actions project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article id={project.slug} aria-labelledby={titleId} className="group/project scroll-mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-14" data-reveal>
      {media("(min-width: 1312px) 700px, (min-width: 1024px) 56vw, 100vw", cn("lg:col-span-7", reversed && "lg:order-2"))}
      <div className={cn("flex flex-col gap-7 lg:col-span-5", reversed && "lg:order-1")}>
        <div>
          <Meta project={project} number={number} />
          <h2 id={titleId} className="t-h2 mt-5 text-snow">
            {project.name}
          </h2>
        </div>
        <p className="t-lead text-mist">{project.description}</p>
        <Stack project={project} />
        <Actions project={project} />
      </div>
    </article>
  );
}
