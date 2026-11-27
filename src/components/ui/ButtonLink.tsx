import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group/button relative inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-tight transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white shadow-[0_0_0_1px_rgb(139_92_246/0.6),0_10px_40px_-12px_rgb(139_92_246/0.8)] hover:bg-violet-soft hover:text-carbon",
  secondary:
    "border border-snow/15 bg-snow/[0.03] text-snow hover:border-violet/60 hover:bg-violet/10",
  ghost: "px-0 text-snow hover:text-violet-soft",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
};

/** Enlace con apariencia de botón. Para enlaces externos añade target y rel seguros. */
export function ButtonLink({
  variant = "primary",
  className,
  children,
  external,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={buttonClasses(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
