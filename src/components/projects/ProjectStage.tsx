import type { CSSProperties, ReactNode } from "react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

type ProjectStageProps = {
  project: Project;
  /** Posición del proyecto (01, 02…) para la numeración editorial. */
  index: number;
  children: ReactNode;
  /** Oculta la etiqueta superior (para composiciones muy pequeñas). */
  bare?: boolean;
  className?: string;
  /** Clases del contenedor interior que aloja los dispositivos. */
  contentClassName?: string;
};

/**
 * Escenario de presentación de un proyecto: un fondo construido con su propia
 * paleta y un motivo gráfico que resume su identidad. Evita que las capturas
 * floten sobre el fondo del portafolio y da a cada proyecto un carácter propio.
 * Puramente decorativo: los textos del escenario se ocultan a lectores de pantalla.
 */
export function ProjectStage({ project, index, children, bare, className, contentClassName }: ProjectStageProps) {
  const { stage } = project;
  const light = stage.tone === "light";
  const number = String(index + 1).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative isolate overflow-hidden",
        light
          ? "shadow-[0_0_0_1px_rgb(16_16_20/0.06)_inset]"
          : "shadow-[0_0_0_1px_rgb(255_255_255/0.06)_inset]",
        stage.pattern === "editorial" && "noise",
        className,
      )}
      style={
        {
          "--stage-from": stage.from,
          "--stage-to": stage.to,
          "--stage-detail": stage.detail,
          backgroundImage: "linear-gradient(160deg, var(--stage-from), var(--stage-to))",
        } as CSSProperties
      }
    >
      <StagePattern pattern={stage.pattern} />

      {bare ? null : (
        <div
          aria-hidden="true"
          className="relative z-10 flex items-center justify-between gap-4 px-4 pt-3.5 font-mono text-[0.55rem] uppercase tracking-[0.2em] text-[var(--stage-detail)] sm:px-7 sm:pt-6 sm:text-[0.62rem]"
        >
          <span className="truncate">{stage.label}</span>
          <span className="shrink-0 tabular-nums opacity-80">
            {number}
            <span className="opacity-60 max-sm:hidden"> / {project.name}</span>
          </span>
        </div>
      )}

      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </div>
  );
}

function StagePattern({ pattern }: { pattern: Project["stage"]["pattern"] }) {
  if (pattern === "editorial") {
    // Gastronómico y editorial: luz cálida, filete de revista y pie de figura.
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[20%] -top-[40%] aspect-square w-[80%] rounded-full bg-[var(--stage-detail)] opacity-[0.16] blur-[80px]" />
        <div className="absolute inset-x-4 top-9 h-px bg-[var(--stage-detail)] opacity-25 sm:inset-x-7 sm:top-13" />
        <div className="absolute inset-y-0 left-[8%] w-px bg-[var(--stage-detail)] opacity-[0.08]" />
      </div>
    );
  }

  if (pattern === "blueprint") {
    // Arquitectónico: retícula de plano y una cota acotada en la parte inferior.
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_45%,black,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--stage-detail) 1px, transparent 1px), linear-gradient(to bottom, var(--stage-detail) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute inset-x-[6%] bottom-3 flex items-center gap-2 opacity-50 sm:bottom-5">
          <span className="h-2.5 w-px bg-[var(--stage-detail)]" />
          <span className="h-px flex-1 bg-[var(--stage-detail)]" />
          <span className="h-2.5 w-px bg-[var(--stage-detail)]" />
        </div>
      </div>
    );
  }

  // Comercial / showroom: línea de horizonte, suelo y sombra de contacto.
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 bottom-0 top-[68%] bg-gradient-to-b from-[var(--stage-detail)]/0 to-[var(--stage-detail)]/[0.14]" />
      <div className="absolute inset-x-0 top-[68%] h-px bg-[var(--stage-detail)] opacity-25" />
      <div className="absolute bottom-[4%] left-1/2 h-[10%] w-[80%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-2xl" />
    </div>
  );
}
