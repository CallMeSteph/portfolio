import Image from "next/image";
import type { CSSProperties } from "react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type ProjectMediaProps = {
  project: Project;
  /** Valor de `sizes` para la captura de escritorio según la composición. */
  sizes: string;
  className?: string;
};

/**
 * Composición de capturas reales: navegador de escritorio con un móvil
 * superpuesto. Toda la pieza enlaza al sitio publicado.
 */
export function ProjectMedia({ project, sizes, className }: ProjectMediaProps) {
  const host = new URL(project.url).host;

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      className={cn("relative block pb-10 pr-3 sm:pb-14 sm:pr-6", className)}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      {/* Halo con el acento del proyecto */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-[20%] bottom-0 rounded-full bg-[var(--project-accent)] opacity-[0.07] blur-[90px] transition-opacity duration-700 group-hover/project:opacity-[0.14]"
      />

      {/* Navegador */}
      <span className="relative block overflow-hidden rounded-xl border border-snow/10 bg-carbon-850 shadow-[0_50px_120px_-50px_rgb(0_0_0/0.95)] transition-[border-color] duration-500 group-hover/project:border-snow/20 sm:rounded-2xl">
        <span className="flex items-center gap-2 border-b border-snow/[0.07] px-3 py-2.5 sm:px-4 sm:py-3">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
            <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
            <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
          </span>
          <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-snow/[0.05] px-3 py-0.5 text-center font-mono text-[0.6rem] text-haze sm:text-[0.65rem]">
            {host}
          </span>
        </span>
        <span className="block overflow-hidden">
          <Image
            src={project.images.desktop}
            alt={project.images.alt}
            sizes={sizes}
            placeholder="blur"
            className="h-auto w-full transition-transform duration-[1.2s] ease-out-expo group-hover/project:scale-[1.02]"
          />
        </span>
      </span>

      {/* Móvil */}
      <span className="absolute bottom-0 right-0 block w-[26%] max-w-[13rem] rounded-[1.1rem] border border-snow/15 bg-carbon-950 p-1 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.9)] transition-transform duration-700 ease-out-expo group-hover/project:-translate-y-2 sm:rounded-[1.6rem] sm:p-1.5">
        <span className="block aspect-[9/17] overflow-hidden rounded-[0.85rem] sm:rounded-[1.25rem]">
          <Image
            src={project.images.mobile}
            alt={project.images.mobileAlt}
            sizes="(min-width: 1024px) 13rem, 26vw"
            placeholder="blur"
            className="h-auto w-full"
          />
        </span>
      </span>
    </a>
  );
}
