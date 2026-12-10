"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { buttonClasses } from "@/components/ui/ButtonLink";
import { WhatsappLink } from "@/components/ui/WhatsappLink";
import { cn } from "@/lib/cn";

/**
 * Acceso de contacto fijo en móvil y tablet. Aparece tras el primer pantallazo y
 * se oculta en /contact y cuando el CTA final ([data-cta-zone]) o el pie de página
 * están a la vista, para no duplicar llamadas a la acción.
 */
export function MobileCtaBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);
  const hiddenOnRoute = pathname === "/contact";

  useEffect(() => {
    if (hiddenOnRoute) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const zones = Array.from(document.querySelectorAll<HTMLElement>("[data-cta-zone], footer"));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
      setCtaInView(visible.size > 0);
    });
    zones.forEach((zone) => observer.observe(zone));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      setCtaInView(false);
    };
  }, [pathname, hiddenOnRoute]);

  const show = !hiddenOnRoute && pastHero && !ctaInView;

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-snow/[0.08] bg-carbon/90 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-[transform,opacity] duration-500 ease-out-expo lg:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0",
      )}
    >
      <div className="mx-auto flex max-w-xl items-center gap-2.5">
        <Link href="/contact" className={buttonClasses("primary", "min-h-12 flex-1")}>
          Hablemos de tu proyecto
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <WhatsappLink variant="icon" className="size-12 shrink-0 bg-carbon-850" />
      </div>
    </div>
  );
}
