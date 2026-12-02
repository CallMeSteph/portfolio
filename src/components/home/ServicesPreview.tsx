import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Serif } from "@/components/ui/Serif";
import { services } from "@/data/services";
import { revealDelay } from "@/lib/reveal";

/**
 * Presentación breve de los servicios en una superficie clara: solo los nombres,
 * enlazados a su detalle en /services (donde viven las descripciones y el proceso).
 */
export function ServicesPreview() {
  return (
    <section aria-labelledby="services-preview-title" className="surface-paper relative overflow-hidden py-16 sm:py-24">
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[28rem] rounded-full bg-violet/15 blur-[120px]" />
      <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="flex items-center gap-4">
            <span className="font-mono text-xs text-violet-deep">02</span>
            <span aria-hidden="true" className="h-px w-10 bg-ink/20" />
            <span className="eyebrow">Servicios</span>
          </p>
          <h2 id="services-preview-title" className="t-h2 mt-5 text-ink">
            Diseño y desarrollo, <Serif>en un mismo lugar.</Serif>
          </h2>
          <p className="t-body mt-5 max-w-md text-ink-soft">
            Desde una landing para lanzar una oferta hasta una tienda online completa. Cada propuesta se adapta al
            alcance de tu proyecto.
          </p>
          <Link
            href="/services"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-violet-deep"
          >
            <span className="link-underline">Ver servicios y proceso</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <ul className="divide-y divide-ink-line border-y border-ink-line lg:col-span-6 lg:col-start-7">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <li key={service.slug} data-reveal style={revealDelay(index * 60)}>
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex min-h-14 items-center gap-4 py-3 text-ink transition-colors hover:text-violet-deep sm:min-h-16"
                >
                  <span className="font-mono text-xs text-ink-soft">0{index + 1}</span>
                  <Icon className="size-[1.15rem] shrink-0 text-violet-deep" strokeWidth={1.5} aria-hidden="true" />
                  <span className="flex-1 text-base font-medium tracking-[-0.015em] sm:text-lg">{service.title}</span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-ink-soft transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-deep"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
