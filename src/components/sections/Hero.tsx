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
      className="noise relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 lg:pt-32"
    >
      {/* Fondo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]" />
        <div className="absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-violet/[0.13] blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-15%] size-[30rem] rounded-full bg-azure/[0.06] blur-[140px]" />
      </div>

      <div className="container-x grid flex-1 items-center gap-14 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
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
            className="mt-8 text-balance text-[2.6rem] font-medium leading-[0.98] tracking-[-0.045em] text-snow sm:text-6xl lg:text-[4.6rem] xl:text-[5.4rem]"
            data-reveal
            style={revealDelay(80)}
          >
            I build digital experiences that <Serif><span className="text-gradient pr-1">move businesses</span></Serif>{" "}
            forward.
          </h1>

          <p
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-mist sm:text-lg"
            data-reveal
            style={revealDelay(160)}
          >
            Diseño y desarrollo sitios web modernos para marcas, negocios y personas. Estética premium,
            experiencia de usuario cuidada y un objetivo claro detrás de cada pantalla.
          </p>

          <div
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
            data-reveal
            style={revealDelay(240)}
          >
            <ButtonLink href="#proyectos">
              Ver proyectos
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#contacto" variant="secondary">
              Hablemos
            </ButtonLink>
          </div>

          <ul
            aria-label="Servicios"
            className="mt-10 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-haze"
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

      <div className="container-x flex items-end justify-between border-t border-snow/[0.07] py-6">
        <p className="eyebrow hidden sm:block">{siteConfig.tagline}</p>
        <a
          href="#proyectos"
          aria-label="Desplázate a proyectos"
          className="group flex items-center gap-3 text-xs text-mist transition-colors hover:text-snow"
        >
          <span aria-hidden="true" className="relative flex h-9 w-5 justify-center rounded-full border border-snow/20 pt-2">
            <span className="size-1 animate-scroll-dot rounded-full bg-violet-soft" />
          </span>
          <span className="font-mono uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
