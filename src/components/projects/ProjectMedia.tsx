import type { CSSProperties } from "react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { BrowserFrame, PhoneFrame } from "./Frames";

type ProjectMediaProps = {
  project: Project;
  /** Valor de `sizes` para la captura de escritorio según la composición. */
  sizes: string;
  className?: string;
};

/** Composición de capturas reales: navegador de escritorio con un móvil superpuesto. */
export function ProjectMedia({ project, sizes, className }: ProjectMediaProps) {
  return (
    <div
      className={cn("relative pb-10 pr-3 sm:pb-14 sm:pr-6", className)}
      style={{ "--project-accent": project.accent } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-[20%] bottom-0 rounded-full bg-[var(--project-accent)] opacity-[0.07] blur-[90px] transition-opacity duration-700 group-hover/project:opacity-[0.14]"
      />
      <BrowserFrame
        image={project.images.desktop}
        alt={project.images.alt}
        host={new URL(project.url).host}
        sizes={sizes}
        className="transition-[border-color] duration-500 group-hover/project:border-snow/20"
        imageClassName="transition-transform duration-[1.2s] ease-out-expo group-hover/project:scale-[1.02]"
      />
      <PhoneFrame
        image={project.images.mobile}
        alt={project.images.mobileAlt}
        sizes="(min-width: 1024px) 13rem, 26vw"
        className="absolute bottom-0 right-0 w-[26%] max-w-[13rem] transition-transform duration-700 ease-out-expo group-hover/project:-translate-y-2"
      />
    </div>
  );
}
