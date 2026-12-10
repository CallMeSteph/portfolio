import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { ProjectMedia } from "./ProjectMedia";

type ProjectCardProps = {
  project: Project;
  index: number;
  /** "feature": tarjeta grande; "compact": tarjeta secundaria. */
  size?: "feature" | "compact";
  sizes: string;
  className?: string;
};

/**
 * Tarjeta de proyecto para la portada. Toda la tarjeta enlaza al caso de
 * estudio mediante un enlace extendido sobre el título.
 */
export function ProjectCard({ project, index, size = "compact", sizes, className }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const feature = size === "feature";

  return (
    <article
      className={cn(
        "group/project relative isolate flex flex-col overflow-hidden rounded-[1.5rem] border border-snow/[0.08] bg-carbon-850 transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-snow/20 hover:shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] focus-within:border-violet/60",
        feature && "lg:flex-row",
        className,
      )}
    >
      {/* Capturas reales sobre el escenario del proyecto, a sangre en la tarjeta */}
      <div className={cn("flex", feature && "lg:w-[60%] lg:shrink-0")}>
        <ProjectMedia
          project={project}
          index={index}
          sizes={sizes}
          rounded={false}
          className={cn("w-full", feature && "lg:flex lg:flex-col")}
          contentClassName={cn(feature && "lg:flex lg:flex-1 lg:items-center lg:pb-10 lg:[&>*]:w-full")}
        />
      </div>

      <div className={cn("flex flex-1 flex-col p-5 sm:p-6", feature && "lg:justify-center lg:p-10")}>
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-3">
            <span className="font-mono text-xs text-violet-soft">{number}</span>
            <span className="eyebrow">{project.category}</span>
          </p>
          <span className="rounded-full border border-snow/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-haze">
            Concepto
          </span>
        </div>
        <h3 className={cn("t-h3 mt-4 text-snow", feature && "lg:text-4xl lg:tracking-[-0.035em]")}>
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-violet focus-visible:underline-offset-8"
          >
            {project.name}
          </Link>
        </h3>
        <p className="t-body mt-3 max-w-md text-mist">{project.summary}</p>
        <p className="mt-4 font-mono text-[0.7rem] leading-relaxed text-haze">
          <span className="sr-only">Tecnologías: </span>
          {project.stack.join(" · ")}
        </p>
        <div className={cn("flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5", feature ? "lg:mt-4" : "mt-auto")}>
          <span
            aria-hidden="true"
            className="flex items-center gap-2 text-sm font-medium text-snow transition-colors group-hover/project:text-violet-soft"
          >
            Ver caso de estudio
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/project:translate-x-0.5" />
          </span>
          {/* Enlace externo por encima del enlace extendido de la tarjeta */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-xs text-mist transition-colors hover:text-snow"
          >
            <span className="link-underline">Visitar sitio</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">de {project.name} (se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
