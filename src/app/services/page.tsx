import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import { Serif } from "@/components/ui/Serif";
import { processSteps } from "@/data/approach";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Servicios",
  description:
    "Landing pages, websites para negocios, tiendas online, rediseño web y webs personales: qué incluye cada servicio, para quién es y cómo trabajo.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Servicios"
        title={
          <>
            Soluciones web a medida para <Serif>cada etapa</Serif> de tu marca.
          </>
        }
        lead="Diseño y desarrollo en un mismo lugar. Elige el punto de partida que más se parece a tu proyecto: cada propuesta se adapta a su alcance, sin paquetes cerrados."
        aside={
          <nav aria-label="Índice de servicios">
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#${service.slug}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-snow/10 px-4 text-sm text-mist transition-colors hover:border-violet/60 hover:text-snow"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="container-x space-y-5 pb-20 sm:space-y-6 sm:pb-28">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <article
              key={service.slug}
              id={service.slug}
              aria-labelledby={`${service.slug}-title`}
              className={cn(
                "scroll-mt-24 overflow-hidden rounded-[1.75rem] border border-snow/[0.08]",
                index % 2 === 0 ? "bg-carbon-850" : "bg-carbon-950",
              )}
              data-reveal
            >
              <div className="grid gap-8 p-5 sm:gap-10 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
                {/* Resumen */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 items-center justify-center rounded-full bg-violet/15 text-violet-soft">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-haze">0{index + 1} / 0{services.length}</span>
                  </div>
                  <h2 id={`${service.slug}-title`} className="t-h2 mt-6 text-snow">
                    {service.title}
                  </h2>
                  <p className="t-lead mt-4 text-mist">{service.what}</p>
                  <ButtonLink href={`/contact?servicio=${service.slug}`} className="mt-7 w-full sm:mt-8 sm:w-auto">
                    {service.ctaLabel}
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </ButtonLink>
                </div>

                {/* Detalle */}
                <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                  <div>
                    <h3 className="eyebrow">Para quién es</h3>
                    <p className="t-body mt-3 text-snow/85">{service.forWho}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow">Qué resuelve</h3>
                    <p className="t-body mt-3 text-snow/85">{service.problem}</p>
                  </div>
                  <div className="sm:col-span-2 sm:border-t sm:border-snow/[0.08] sm:pt-8">
                    <h3 className="eyebrow">Qué recibes</h3>
                    <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-snow/90">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-2">
                    <h3 className="sr-only">Capacidades</h3>
                    <ul className="flex flex-wrap gap-2" aria-label="Capacidades">
                      {service.capabilities.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-snow/10 px-3 py-1 font-mono text-[0.7rem] text-snow/75"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Proceso completo (superficie clara para cambiar de ritmo) */}
      <section id="proceso" aria-labelledby="process-title" className="surface-paper scroll-mt-16 py-16 sm:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
            <div className="lg:col-span-7">
              <p className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-10 bg-ink/20" />
                <span className="eyebrow">Proceso de trabajo</span>
              </p>
              <h2 id="process-title" className="t-h2 mt-5 text-ink">
                Un proceso claro, <Serif>de la idea</Serif> al lanzamiento.
              </h2>
            </div>
            <p className="t-body text-ink-soft lg:col-span-5">
              Sabrás en todo momento en qué etapa está tu proyecto, qué se ha decidido y qué viene después.
            </p>
          </div>

          <ol className="relative mt-10 grid gap-8 sm:mt-14 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-violet-deep via-ink-line to-transparent lg:block"
            />
            {processSteps.map((step, index) => (
              <li key={step.title} className="relative lg:pt-12" data-reveal style={revealDelay(index * 100)}>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden size-[15px] items-center justify-center rounded-full border border-violet-deep bg-paper lg:flex"
                >
                  <span className="size-[5px] rounded-full bg-violet-deep" />
                </span>
                <span className="font-mono text-xs text-violet-deep">Etapa 0{index + 1}</span>
                <h3 className="t-h3 mt-3 text-ink">{step.title}</h3>
                <p className="t-body mt-2 text-ink-soft">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            ¿No sabes qué servicio <Serif>necesitas?</Serif>
          </>
        }
        text="Cuéntame tu objetivo y lo definimos juntos. Te responderé con una propuesta de alcance y los siguientes pasos."
      />
    </>
  );
}
