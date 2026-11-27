import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  className?: string;
};

/** Encabezado editorial reutilizable: índice, etiqueta, título y entradilla. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("grid gap-8 lg:grid-cols-12 lg:gap-12", className)} data-reveal>
      <div className="flex items-center gap-4 lg:col-span-3 lg:items-start lg:pt-3">
        <span className="font-mono text-xs text-violet-soft">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-snow/20" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="lg:col-span-9">
        <h2
          id={id}
          className="max-w-4xl text-balance text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-snow sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-mist sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
