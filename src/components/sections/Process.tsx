import { SectionHeading } from "@/components/ui/SectionHeading";
import { Serif } from "@/components/ui/Serif";
import { processSteps } from "@/data/approach";
import { revealDelay } from "@/lib/reveal";

export function Process() {
  return (
    <section
      id="proceso"
      aria-labelledby="process-title"
      className="relative border-t border-snow/[0.07] bg-carbon-950 py-24 sm:py-32 lg:py-40"
    >
      <div className="container-x">
        <SectionHeading
          id="process-title"
          index="04"
          eyebrow="Proceso de trabajo"
          title={
            <>
              Un proceso claro, <Serif>de la idea</Serif> al lanzamiento.
            </>
          }
          description="Cuatro etapas para que sepas en todo momento en qué punto está tu proyecto y qué viene después."
        />

        <ol className="relative mt-16 grid gap-0 sm:mt-20 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet via-snow/15 to-transparent lg:left-0 lg:right-0 lg:top-[7px] lg:bottom-auto lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative pb-12 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-14"
              data-reveal
              style={revealDelay(index * 110)}
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1 flex size-[15px] items-center justify-center rounded-full border border-violet bg-carbon-950 lg:top-0"
              >
                <span className="size-[5px] rounded-full bg-violet" />
              </span>
              <span className="font-mono text-xs text-violet-soft">Etapa 0{index + 1}</span>
              <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-snow sm:text-2xl">{step.title}</h3>
              <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-mist sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
