import { ArrowDown, ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Serif } from "@/components/ui/Serif";
import { siteConfig } from "@/config/site";
import { revealDelay } from "@/lib/reveal";

import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="noise relative isolate flex flex-col overflow-hidden pt-24 sm:min-h-[100svh] sm:pt-28 lg:min-h-[92svh] lg:pt-32"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
        <div className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-violet/[0.13] blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-15%] size-[30rem] rounded-full bg-azure/[0.06] blur-[140px]" />
      </div>

      <div className="container-x grid flex-1 items-center gap-10 pb-12 sm:gap-14 sm:pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="flex flex-wrap items-center gap-3" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-3 py-1.5 font-mono text-[0.7rem] tracking-[0.22em] text-violet-soft">
              <span className="size-1.5 rounded-full bg-violet" aria-hidden="true" />
              WEB DEVELOPER
            </span>
            <span className="eyebrow">{siteConfig.name} · Independiente</span>
          </p>

          <h1
            id="hero-title"
            className="t-display mt-6 text-snow sm:mt-8"
            data-reveal
            style={revealDelay(80)}
          >
            I build digital experiences that <Serif><span className="text-gradient pr-1">move businesses</span></Serif>{" "}
            forward.
          </h1>

          <p
            className="t-lead mt-6 max-w-xl text-mist sm:mt-8"
            data-reveal
            style={revealDelay(160)}
          >
            Diseño y desarrollo sitios web a medida para marcas, negocios y personas: estética premium,
            navegación clara y un objetivo comercial detrás de cada pantalla.
          </p>

          <div
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center"
            data-reveal
            style={revealDelay(240)}
          >
            <ButtonLink href="/contact">
              Hablemos de tu proyecto
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              Ver proyectos
            </ButtonLink>
          </div>

          <ul
            aria-label="Servicios"
            className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-haze sm:mt-10"
            data-reveal
            style={revealDelay(300)}
          >
            {["Landing pages", "Webs para negocios", "Tiendas online", "Rediseño web"].map((service) => (
              <li key={service} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-violet/70" />
                {service}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5" data-reveal style={revealDelay(200)}>
          <HeroVisual />
        </div>
      </div>

      <div className="container-x hidden items-end justify-between border-t border-snow/[0.07] py-6 sm:flex">
        <p className="eyebrow hidden sm:block">{siteConfig.tagline}</p>
        <a
          href="#destacados"
          aria-label="Desplázate a los proyectos destacados"
          className="group flex items-center gap-3 text-xs text-mist transition-colors hover:text-snow"
        >
          <span aria-hidden="true" className="relative flex h-9 w-5 justify-center rounded-full border border-snow/20 pt-2">
            <span className="size-1 animate-scroll-dot rounded-full bg-violet-soft" />
          </span>
          <span className="font-mono uppercase tracking-[0.22em]">Scroll</span>
          <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
