import { ArrowUpRight } from "lucide-react";

import { GithubIcon } from "@/components/ui/GithubIcon";
import { Serif } from "@/components/ui/Serif";
import { siteConfig } from "@/config/site";
import { revealDelay } from "@/lib/reveal";

const values = ["Detalle", "Claridad", "Rendimiento", "Accesibilidad"];

export function About() {
  const github = siteConfig.socials.find((social) => social.label === "GitHub");

  return (
    <section id="sobre-mi" aria-labelledby="about-title" className="relative py-24 sm:py-32 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Retrato tipográfico */}
        <div className="lg:col-span-5" data-reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-snow/[0.08] bg-carbon-850">
            <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-60" />
            <div aria-hidden="true" className="absolute -bottom-24 -right-24 size-80 rounded-full bg-violet/30 blur-[100px]" />
            <div aria-hidden="true" className="absolute left-1/2 top-[42%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/40" />
            <div aria-hidden="true" className="absolute left-1/2 top-[42%] aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-snow/10" />
            <p aria-hidden="true" className="absolute inset-x-0 top-[42%] -translate-y-1/2 text-center font-serif text-[clamp(4rem,14vw,8rem)] italic leading-none tracking-[-0.04em] text-snow">
              Steph
            </p>
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-snow">{siteConfig.name}</p>
                <p className="font-mono text-xs text-mist">{siteConfig.role} · Independiente</p>
              </div>
              <span className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.2em] text-violet-soft">Design · Code</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
          <div className="flex items-center gap-4" data-reveal>
            <span className="font-mono text-xs text-violet-soft">05</span>
            <span aria-hidden="true" className="h-px w-10 bg-snow/20" />
            <span className="eyebrow">Sobre mí</span>
          </div>

          <h2
            id="about-title"
            className="mt-8 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-snow sm:text-5xl lg:text-6xl"
            data-reveal
            style={revealDelay(80)}
          >
            Hola, soy Steph. Creo experiencias web <Serif>con intención.</Serif>
          </h2>

          <div className="mt-8 max-w-2xl space-y-5 text-pretty text-base leading-relaxed text-mist sm:text-lg" data-reveal style={revealDelay(160)}>
            <p>
              Soy desarrollador web independiente. Me interesa crear experiencias digitales modernas que se
              vean bien, se sientan naturales y ayuden a las marcas a comunicar lo que hacen.
            </p>
            <p>
              Cuido los detalles: la tipografía, el ritmo de cada sección, cómo responde un botón. Y uso la
              tecnología y el diseño para resolver necesidades reales, no solo para decorar una pantalla.
            </p>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Valores de trabajo" data-reveal style={revealDelay(220)}>
            {values.map((value) => (
              <li key={value} className="rounded-full border border-snow/10 px-4 py-2 text-sm text-snow/85">
                {value}
              </li>
            ))}
          </ul>

          {github ? (
            <div className="mt-10" data-reveal style={revealDelay(280)}>
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 py-2 text-sm text-snow transition-colors hover:text-violet-soft"
              >
                <GithubIcon className="size-5" />
                <span className="link-underline">Ver mi trabajo en GitHub</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
