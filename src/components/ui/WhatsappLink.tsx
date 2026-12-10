import type { ReactNode } from "react";

import { whatsappUrl } from "@/config/site";
import { cn } from "@/lib/cn";

import { buttonClasses } from "./ButtonLink";
import { WhatsappIcon } from "./WhatsappIcon";

type WhatsappLinkProps = {
  variant?: "button" | "icon";
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  /** Enlace wa.me alternativo (p. ej. con el mensaje redactado en el formulario). */
  href?: string;
};

const label = "Escribir a CallMeSteph por WhatsApp (se abre en una pestaña nueva o en la aplicación)";

/**
 * Acceso directo a WhatsApp mediante wa.me. Solo abre la conversación con el
 * mensaje precargado; el envío lo decide siempre la persona.
 */
export function WhatsappLink({ variant = "button", className, children, onClick, href = whatsappUrl }: WhatsappLinkProps) {
  if (variant === "icon") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title="WhatsApp"
        onClick={onClick}
        className={cn(
          "inline-flex size-11 items-center justify-center rounded-full border border-snow/10 text-[#25D366] transition-[border-color,background-color] duration-300 hover:border-[#25D366]/60 hover:bg-[#25D366]/10",
          className,
        )}
      >
        <WhatsappIcon className="size-[1.15rem]" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={onClick}
      className={buttonClasses("secondary", cn("hover:border-[#25D366]/60 hover:bg-[#25D366]/10", className))}
    >
      <WhatsappIcon className="size-[1.1rem] text-[#25D366]" />
      {children ?? "Escribir por WhatsApp"}
    </a>
  );
}
