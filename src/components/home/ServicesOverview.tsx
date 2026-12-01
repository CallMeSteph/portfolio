import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Serif } from "@/components/ui/Serif";
import { services } from "@/data/services";
import { revealDelay } from "@/lib/reveal";

export function ServicesOverview() {
  return (
    <section aria-labelledby="services-overview-title" className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4" data-reveal>
          <div className="lg:sticky lg:top-32">
            <Eyebrow index="03">Servicios</Eyebrow>
            <h2 id="services-overview-title" className="t-h2 mt-5 text-snow">
              Lo que puedo <Serif>construir</Serif> contigo.
            </h2>
            <p className="t-body mt-5 max-w-sm text-mist">
              Diseño y desarrollo en un mismo lugar, para proyectos de distinto tamaño.
            </p>
            <ArrowLink href="/services" className="mt-6 text-snow">
              Ver todos los servicios
            </ArrowLink>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <li
                key={service.slug}
                className={index === services.length - 1 ? "sm:col-span-2" : undefined}
                data-reveal
                style={revealDelay(index * 60)}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-snow/[0.08] bg-carbon-850/70 p-5 transition-[border-color,background-color] duration-300 hover:border-violet/50 hover:bg-carbon-800 sm:p-6"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-snow/10 text-violet-soft transition-colors duration-300 group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-lg font-medium tracking-[-0.02em] text-snow">{service.title}</span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-haze transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-soft"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="t-body mt-1.5 block text-sm text-mist">{service.short}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
