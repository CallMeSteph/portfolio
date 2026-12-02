import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "light";

const base =
  "group/button relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-tight transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white shadow-[0_0_0_1px_rgb(139_92_246/0.6),0_10px_40px_-12px_rgb(139_92_246/0.8)] hover:bg-violet-soft hover:text-carbon",
  secondary: "border border-snow/15 bg-snow/[0.03] text-snow hover:border-violet/60 hover:bg-violet/10",
  ghost: "px-0 text-snow hover:text-violet-soft",
  /** Para fondos claros o de color. */
  light: "bg-snow text-carbon hover:bg-white hover:shadow-[0_10px_40px_-12px_rgb(0_0_0/0.6)]",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: Variant;
  children: ReactNode;
  /** Abre en una pestaña nueva con rel seguro. */
  external?: boolean;
};

/** Enlace con apariencia de botón: next/link para rutas internas, <a> seguro para externas. */
export function ButtonLink({ href, variant = "primary", className, children, external, ...props }: ButtonLinkProps) {
  const classes = buttonClasses(variant, className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
