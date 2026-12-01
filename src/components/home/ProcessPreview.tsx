import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Serif } from "@/components/ui/Serif";
import { processSteps } from "@/data/approach";
import { revealDelay } from "@/lib/reveal";

/** Resumen del proceso en una franja de superficie elevada. */
export function ProcessPreview() {
  return (
    <section aria-labelledby="process-preview-title" className="border-y border-snow/[0.07] bg-carbon-850 py-20 sm:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <div>
            <Eyebrow index="04">Proceso</Eyebrow>
            <h2 id="process-preview-title" className="t-h2 mt-5 max-w-xl text-snow">
              De la idea al lanzamiento, <Serif>paso a paso.</Serif>
            </h2>
          </div>
          <ArrowLink href="/services#proceso" className="text-snow">
            Cómo trabajo en detalle
          </ArrowLink>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-snow/[0.08] bg-snow/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 bg-carbon-850 p-5 sm:block sm:p-7"
              data-reveal
              style={revealDelay(index * 90)}
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-violet/60 font-mono text-xs text-violet-soft">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-medium tracking-[-0.02em] text-snow sm:mt-6 sm:text-xl">{step.title}</h3>
                <p className="t-body mt-1.5 text-sm text-mist sm:mt-2">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
