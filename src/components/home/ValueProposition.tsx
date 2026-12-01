import { Serif } from "@/components/ui/Serif";
import { pillars } from "@/data/approach";
import { revealDelay } from "@/lib/reveal";

/** Sección clara: cambia el ritmo visual de la portada y explica la propuesta de valor. */
export function ValueProposition() {
  return (
    <section aria-labelledby="value-title" className="surface-paper relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute -right-40 -top-40 size-[30rem] rounded-full bg-violet/15 blur-[120px]" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="flex items-center gap-4">
            <span className="font-mono text-xs text-violet-deep">02</span>
            <span aria-hidden="true" className="h-px w-10 bg-ink/20" />
            <span className="eyebrow">Por qué trabajar conmigo</span>
          </p>
          <h2 id="value-title" className="t-h2 mt-5 text-ink">
            Diseño que se ve bien, <Serif>funciona bien</Serif> y tiene un propósito.
          </h2>
          <p className="t-lead mt-6 max-w-md text-ink-soft">
            Un sitio web no es solo una pieza visual. Es la forma en que muchas personas conocen tu negocio por primera
            vez, así que cada decisión debe ayudar a que entiendan qué haces y den el siguiente paso.
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-[1.5rem] border border-ink-line bg-ink-line lg:col-span-7">
          {pillars.map((pillar, index) => (
            <li
              key={pillar.title}
              className="grid gap-3 bg-white p-6 sm:grid-cols-[4rem_1fr] sm:gap-6 sm:p-8"
              data-reveal
              style={revealDelay(index * 90)}
            >
              <span className="font-mono text-xs text-violet-deep">0{index + 1}</span>
              <div>
                <h3 className="t-h3 text-ink">{pillar.title}</h3>
                <p className="t-body mt-2 text-ink-soft">{pillar.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
