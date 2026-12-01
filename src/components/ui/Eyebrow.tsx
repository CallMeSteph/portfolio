import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type EyebrowProps = {
  index?: string;
  children: ReactNode;
  className?: string;
};

/** Índice + línea + etiqueta: marca el inicio de una sección. */
export function Eyebrow({ index, children, className }: EyebrowProps) {
  return (
    <p className={cn("flex items-center gap-4", className)}>
      {index ? <span className="font-mono text-xs text-violet-soft">{index}</span> : null}
      {index ? <span aria-hidden="true" className="h-px w-10 bg-current opacity-20" /> : null}
      <span className="eyebrow">{children}</span>
    </p>
  );
}
