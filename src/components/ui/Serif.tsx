import type { ReactNode } from "react";

/** Acento tipográfico editorial en serif itálica. */
export function Serif({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-[-0.01em]">{children}</em>;
}
