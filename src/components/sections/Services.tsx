import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Serif } from "@/components/ui/Serif";
import { services } from "@/data/services";
import { revealDelay } from "@/lib/reveal";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-title"
      className="relative border-t border-snow/[0.07] bg-carbon-950 py-24 sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet/60 to-transparent" />
      <div className="container-x">
        <SectionHeading
          id="services-title"
          index="02"
          eyebrow="Servicios"
          title={
            <>
              Soluciones web a medida para <Serif>cada etapa</Serif> de tu marca.
            </>
          }
          description="Desde una página para lanzar un producto hasta un sitio completo para tu negocio. Diseño y desarrollo, en un mismo lugar."
        />

        <ul className="mt-16 border-t border-snow/[0.08] sm:mt-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <li
                key={service.title}
                className="group relative border-b border-snow/[0.08]"
                data-reveal
                style={revealDelay(index * 70)}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-violet/[0.09] to-transparent transition-transform duration-700 ease-out-expo group-hover:scale-x-100"
                />
                <div className="relative grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 py-8 sm:gap-x-8 lg:grid-cols-12 lg:items-center lg:py-10">
                  <span className="font-mono text-xs text-haze transition-colors group-hover:text-violet-soft lg:col-span-1">
                    0{index + 1}
                  </span>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-snow sm:text-3xl lg:col-span-5 lg:text-4xl">
                    {service.title}
                  </h3>
                  <p className="col-start-2 max-w-md text-pretty text-sm leading-relaxed text-mist sm:text-base lg:col-span-4 lg:col-start-auto">
                    {service.description}
                  </p>
                  <div className="col-start-2 flex items-center gap-3 lg:col-span-2 lg:col-start-auto lg:justify-end">
                    <span className="flex size-12 items-center justify-center rounded-full border border-snow/10 text-violet-soft transition-[background-color,border-color,color] duration-500 group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 flex justify-end" data-reveal>
          <a
            href="#contacto"
            className="link-underline inline-flex items-center gap-2 py-2 text-sm text-snow transition-colors hover:text-violet-soft"
          >
            ¿Tienes un proyecto en mente? Cuéntamelo
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
