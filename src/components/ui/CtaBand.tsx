import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { ButtonLink } from "./ButtonLink";
import { Serif } from "./Serif";
import { WhatsappLink } from "./WhatsappLink";

type CtaBandProps = {
  title?: ReactNode;
  text?: string;
};

/** Cierre común a las páginas: invitación a contactar, con WhatsApp como alternativa directa. */
export function CtaBand({
  title = (
    <>
      ¿Tienes un proyecto <Serif>en mente?</Serif>
    </>
  ),
  text = "Cuéntame qué necesitas y te propondré cómo llevarlo a cabo: alcance, estructura y próximos pasos.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="container-x py-12 sm:py-24" data-cta-zone>
      <div
        className="noise relative isolate overflow-hidden rounded-[2rem] border border-violet/30 bg-[radial-gradient(120%_140%_at_100%_0%,#6d3fe0_0%,#2a1d5c_38%,#15151b_75%)] px-6 py-10 sm:px-12 sm:py-20 lg:px-16"
        data-reveal
      >
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow !text-snow/70">Siguiente paso</p>
            <h2 id="cta-title" className="t-h2 mt-5 text-snow">
              {title}
            </h2>
            <p className="t-lead mt-5 max-w-xl text-snow/75">{text}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <ButtonLink href="/contact" variant="light" className="sm:min-w-56">
              Hablemos de tu proyecto
              <ArrowRight className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            <WhatsappLink className="border-snow/25 sm:min-w-56" />
          </div>
        </div>
      </div>
    </section>
  );
}
