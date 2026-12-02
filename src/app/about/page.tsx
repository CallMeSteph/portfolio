import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Serif } from "@/components/ui/Serif";
import { siteConfig } from "@/config/site";
import { pillars, principles, values } from "@/data/approach";
import { pageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Sobre mí",
  description:
    "CallMeSteph es un desarrollador web independiente que diseña y construye experiencias digitales modernas, cuidando el detalle, la usabilidad y el propósito de cada sitio.",
  path: "/about",
});

export default function AboutPage() {
  const github = siteConfig.socials.find((social) => social.label === "GitHub");

  return (
    <>
      {/* Presentación */}
      <section aria-labelledby="about-title" className="noise relative isolate overflow-hidden pt-28 pb-14 sm:pt-40 sm:pb-28">
        <div aria-hidden="true" className="absolute -top-48 right-[-10%] -z-10 size-[36rem] rounded-full bg-violet/[0.12] blur-[140px]" />
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div data-reveal>
              <Eyebrow>Sobre mí</Eyebrow>
            </div>
            <h1 id="about-title" className="t-h1 mt-6 text-snow" data-reveal style={revealDelay(80)}>
              Hola, soy Steph. Creo experiencias web <Serif>con intención.</Serif>
            </h1>
            <div className="t-lead mt-8 max-w-2xl space-y-5 text-mist" data-reveal style={revealDelay(160)}>
              <p>
                Soy desarrollador web independiente. Diseño y construyo sitios modernos para marcas, negocios y personas
                que quieren comunicar lo que hacen con claridad y buen gusto.
              </p>
              <p>
                Me interesan los detalles que hacen que un sitio se sienta bien: la tipografía, el ritmo de cada sección,
                cómo responde un botón. Y uso la tecnología y el diseño para resolver necesidades reales, no solo para
                decorar una pantalla.
              </p>
            </div>
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex min-h-11 items-center gap-3 text-sm text-snow transition-colors hover:text-violet-soft"
                data-reveal
                style={revealDelay(220)}
              >
                <GithubIcon className="size-5" />
                <span className="link-underline">Ver mi trabajo en GitHub</span>
                <ArrowUpRight
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">(se abre en una pestaña nueva)</span>
              </a>
            ) : null}
          </div>

          {/* Retrato tipográfico */}
          <div className="order-1 lg:order-2 lg:col-span-5" data-reveal>
            <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-[1.75rem] border border-snow/[0.08] bg-carbon-850 sm:aspect-[4/5] lg:max-w-none">
              <div aria-hidden="true" className="grid-lines absolute inset-0 opacity-60" />
              <div aria-hidden="true" className="absolute -bottom-24 -right-24 size-80 rounded-full bg-violet/30 blur-[100px]" />
              <div aria-hidden="true" className="absolute left-1/2 top-[44%] aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/40" />
              <div aria-hidden="true" className="absolute left-1/2 top-[44%] aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-snow/10" />
              <p aria-hidden="true" className="absolute inset-x-0 top-[44%] -translate-y-1/2 text-center font-serif text-[clamp(3.5rem,12vw,7.5rem)] italic leading-none tracking-[-0.04em] text-snow">
                Steph
              </p>
              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-snow">{siteConfig.name}</p>
                  <p className="font-mono text-xs text-mist">{siteConfig.role} · Independiente</p>
                </div>
                <span className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.22em] text-violet-soft">
                  Design · Code
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofía (superficie clara) */}
      <section aria-labelledby="philosophy-title" className="surface-paper py-16 sm:py-28">
        <div className="container-x">
          <p className="eyebrow" data-reveal>
            Filosofía
          </p>
          <h2 id="philosophy-title" className="t-h2 mt-5 max-w-4xl text-ink" data-reveal>
            Cada sitio debe <Serif>verse excepcional</Serif>, funcionar correctamente y tener un{" "}
            <span className="text-violet-deep">propósito claro.</span>
          </h2>
          <ol className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 md:grid-cols-3 md:gap-8">
            {pillars.map((pillar, index) => (
              <li key={pillar.title} className="border-t border-ink-line pt-6" data-reveal style={revealDelay(index * 100)}>
                <span className="font-mono text-xs text-violet-deep">0{index + 1}</span>
                <h3 className="t-h3 mt-3 text-ink">{pillar.title}</h3>
                <p className="t-body mt-3 text-ink-soft">{pillar.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Forma de trabajar */}
      <section aria-labelledby="approach-title" className="py-16 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4" data-reveal>
            <div className="lg:sticky lg:top-32">
              <Eyebrow>Cómo trabajo</Eyebrow>
              <h2 id="approach-title" className="t-h2 mt-5 text-snow">
                Así abordo <Serif>cada proyecto.</Serif>
              </h2>
              <h3 className="eyebrow mt-10">Valores</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {values.map((value) => (
                  <li key={value} className="rounded-full border border-snow/10 px-4 py-2 text-sm text-snow/85">
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {principles.map((principle, index) => (
              <li
                key={principle.title}
                className="rounded-[1.5rem] border border-snow/[0.08] bg-carbon-850 p-6 sm:p-8"
                data-reveal
                style={revealDelay(index * 80)}
              >
                <span className="font-mono text-xs text-violet-soft">0{index + 1}</span>
                <h3 className="t-h3 mt-4 text-snow">{principle.title}</h3>
                <p className="t-body mt-3 text-mist">{principle.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Construyamos algo <Serif>con propósito.</Serif>
          </>
        }
      />
    </>
  );
}
