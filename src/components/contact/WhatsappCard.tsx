import { WhatsappLink } from "@/components/ui/WhatsappLink";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Alternativa directa al formulario: abre WhatsApp con un mensaje inicial editable. */
export function WhatsappCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-snow/[0.08] bg-carbon-850/70 p-6", className)}>
      <p className="eyebrow">¿Prefieres conversar?</p>
      <p className="mt-3 text-sm leading-relaxed text-mist">
        Escríbeme por WhatsApp y cuéntame tu idea. Se abrirá un chat con un mensaje inicial que puedes editar antes de
        enviarlo.
      </p>
      <WhatsappLink className="mt-5 w-full sm:w-auto">Escribir por WhatsApp</WhatsappLink>
      <p className="mt-3 text-xs tabular-nums text-haze">{siteConfig.whatsapp.display}</p>
    </div>
  );
}
