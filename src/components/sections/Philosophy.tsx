import { Serif } from "@/components/ui/Serif";
import { pillars } from "@/data/approach";
import { revealDelay } from "@/lib/reveal";

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="noise relative overflow-hidden py-24 sm:py-32 lg:py-40">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet/[0.08] blur-[140px]" />
      <div className="container-x">
        <div className="flex items-center gap-4" data-reveal>
          <span className="font-mono text-xs text-violet-soft">03</span>
          <span aria-hidden="true" className="h-px w-10 bg-snow/20" />
          <span className="eyebrow">Filosofía de trabajo</span>
        </div>

        <h2
          id="philosophy-title"
          className="mt-10 max-w-6xl text-balance text-4xl font-medium leading-[1.04] tracking-[-0.04em] text-snow sm:text-6xl lg:text-7xl"
          data-reveal
        >
          Cada sitio debe <Serif>verse excepcional</Serif>, funcionar correctamente y tener un{" "}
          <span className="text-violet-soft">propósito claro.</span>
        </h2>

        <ol className="mt-20 grid gap-12 sm:mt-24 md:grid-cols-3 md:gap-8 lg:gap-14">
          {pillars.map((pillar, index) => (
            <li key={pillar.title} className="relative border-t border-snow/15 pt-8" data-reveal style={revealDelay(index * 100)}>
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-14 bg-violet" />
              <span className="font-mono text-xs text-haze">0{index + 1}</span>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-snow">{pillar.title}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-mist">{pillar.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
