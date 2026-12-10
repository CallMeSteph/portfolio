import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { BrowserFrame, PhoneFrame } from "./Frames";
import { ProjectStage } from "./ProjectStage";

type ProjectMediaProps = {
  project: Project;
  index: number;
  /** Valor de `sizes` para la captura de escritorio según la composición. */
  sizes: string;
  /** Incluye la captura móvil superpuesta. */
  withPhone?: boolean;
  /** Esquinas redondeadas (false cuando el escenario va a sangre dentro de una tarjeta). */
  rounded?: boolean;
  className?: string;
  /** Clases extra del área de dispositivos (p. ej. para centrarla en alto). */
  contentClassName?: string;
};

/**
 * Composición de capturas reales sobre el escenario del proyecto: navegador de
 * escritorio y, opcionalmente, un móvil superpuesto. El espacio del móvil se
 * reserva con padding proporcional, así la composición no se desborda en
 * ninguna anchura. Las interacciones dependen de un ancestro `group/project`.
 */
export function ProjectMedia({ project, index, sizes, withPhone = true, rounded = true, className, contentClassName }: ProjectMediaProps) {
  const host = new URL(project.url).host;

  return (
    <ProjectStage
      project={project}
      index={index}
      className={cn(rounded && "rounded-[1.25rem] sm:rounded-[1.75rem]", className)}
      contentClassName={cn("px-4 pb-6 pt-4 sm:px-8 sm:pb-10 sm:pt-6 lg:px-10", contentClassName)}
    >
      <div className={cn("relative", withPhone && "pb-[16%] pr-[13%] sm:pb-[9%] sm:pr-[11%]")}>
        <BrowserFrame
          image={project.images.desktop}
          alt={project.images.alt}
          host={host}
          tone={project.stage.tone === "light" ? "light" : "dark"}
          sizes={sizes}
          className="transition-transform duration-700 ease-out-expo group-hover/project:-translate-y-1"
        />
        {withPhone ? (
          <PhoneFrame
            image={project.images.mobile}
            alt={project.images.mobileAlt}
            sizes="(min-width: 1024px) 11rem, 30vw"
            className="absolute bottom-0 right-0 w-[30%] max-w-[11.5rem] transition-transform duration-700 ease-out-expo group-hover/project:-translate-y-2.5 sm:w-[21%]"
          />
        ) : null}
      </div>
    </ProjectStage>
  );
}
