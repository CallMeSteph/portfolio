import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { revealDelay } from "@/lib/reveal";

import { Eyebrow } from "./Eyebrow";

type PageHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Contenido a la derecha en escritorio (acciones, índice, datos…). */
  aside?: ReactNode;
  className?: string;
};

/** Cabecera de las páginas interiores: compacta para reducir el scroll. */
export function PageHeader({ eyebrow, title, lead, aside, className }: PageHeaderProps) {
  return (
    <header className={cn("noise relative isolate overflow-hidden pt-28 pb-10 sm:pt-40 sm:pb-20", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_60%_80%_at_15%_0%,black,transparent)]" />
        <div className="absolute -top-48 left-[-10%] size-[36rem] rounded-full bg-violet/[0.12] blur-[140px]" />
      </div>
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <div data-reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 className="t-h1 mt-6 text-snow" data-reveal style={revealDelay(80)}>
            {title}
          </h1>
          {lead ? (
            <p className="t-lead mt-6 max-w-2xl text-mist" data-reveal style={revealDelay(160)}>
              {lead}
            </p>
          ) : null}
        </div>
        {aside ? (
          <div className="lg:col-span-4" data-reveal style={revealDelay(220)}>
            {aside}
          </div>
        ) : null}
      </div>
    </header>
  );
}
