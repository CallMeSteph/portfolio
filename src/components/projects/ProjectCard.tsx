import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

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
        "group/card relative isolate flex flex-col overflow-hidden rounded-[1.5rem] border border-snow/[0.08] bg-carbon-850 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-snow/20 focus-within:border-violet/60",
        className,
      )}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      {/* Tinte con el acento del proyecto */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_100%_0%,var(--project-accent),transparent_70%)] opacity-[0.1] transition-opacity duration-700 group-hover/card:opacity-[0.18]"
      />

      <div className={cn("relative flex overflow-hidden px-5 pt-5 sm:px-6 sm:pt-6", feature && "lg:flex-1 lg:px-8 lg:pt-8")}>
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-t-xl border border-b-0 border-snow/10",
            feature ? "aspect-[16/10] lg:aspect-auto lg:min-h-80" : "aspect-[16/9]",
          )}
        >
          <Image
            src={project.images.desktop}
            alt={project.images.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            className={cn(
              "object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover/card:scale-[1.03]",
              feature && "lg:object-left-top",
            )}
          />
        </div>
      </div>

      <div className={cn("flex flex-col border-t border-snow/[0.08] p-5 sm:p-6", feature ? "lg:p-8" : "flex-1")}>
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-3">
            <span className="font-mono text-xs text-violet-soft">{number}</span>
            <span className="eyebrow">{project.category}</span>
          </p>
          <span className="rounded-full border border-snow/10 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-haze">
            Concepto
          </span>
        </div>
        <h3 className={cn("mt-4 font-medium tracking-[-0.035em] text-snow", feature ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl")}>
          <Link
            href={`/projects/${project.slug}`}
            className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-violet focus-visible:underline-offset-8"
          >
            {project.name}
          </Link>
        </h3>
        <p className="t-body mt-3 max-w-md text-mist">{project.summary}</p>
        <p className="mt-4 font-mono text-[0.68rem] leading-relaxed text-haze">
          <span className="sr-only">Tecnologías: </span>
          {project.stack.join(" · ")}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-5">
          <span
            aria-hidden="true"
            className="flex items-center gap-2 text-sm font-medium text-snow transition-colors group-hover/card:text-violet-soft"
          >
            Ver caso de estudio
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/card:translate-x-0.5" />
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
