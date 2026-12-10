import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsappCard } from "@/components/contact/WhatsappCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Serif } from "@/components/ui/Serif";
import { siteConfig } from "@/config/site";
import { isContactProviderConfigured } from "@/lib/contact/provider";
import { pageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/reveal";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    "Cuéntame tu proyecto web: escríbeme por WhatsApp o completa el formulario con el tipo de proyecto, tu presupuesto aproximado y lo que necesitas.",
  path: "/contact",
});

const nextSteps = [
  "Leo tu mensaje y reviso lo que necesitas.",
  "Te escribo para aclarar dudas sobre objetivos, contenidos y plazos.",
  "Te propongo un alcance y los siguientes pasos.",
];

export default function ContactPage() {
  const emailEnabled = isContactProviderConfigured();
  const otherChannels = siteConfig.socials;

  return (
    <section
      aria-labelledby="contact-title"
      className="noise relative isolate overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-28"
    >
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-violet/[0.12] blur-[160px]" />
      <div aria-hidden="true" className="absolute -top-48 left-[-10%] -z-10 size-[30rem] rounded-full bg-violet/[0.1] blur-[140px]" />

      <div className="container-x grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10">
        {/* Presentación y canales directos */}
        <div className="lg:col-span-5 lg:row-start-1">
          <div data-reveal>
            <Eyebrow>Contacto</Eyebrow>
          </div>
          <h1 id="contact-title" className="t-h1 mt-6 text-snow" data-reveal style={revealDelay(80)}>
            ¿Empezamos <Serif>tu próximo</Serif> proyecto?
          </h1>
          <p className="t-lead mt-6 max-w-md text-mist" data-reveal style={revealDelay(160)}>
            Cuéntame qué necesitas: una landing, un sitio para tu negocio, una tienda online o un rediseño. Puedes
            escribirme por WhatsApp o usar el formulario.
          </p>

          <div className="mt-8 sm:mt-10" data-reveal style={revealDelay(200)}>
            <WhatsappCard />
          </div>

          {otherChannels.length > 0 ? (
            <div className="mt-8" data-reveal style={revealDelay(220)}>
              <h2 className="eyebrow">También me encuentras en</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {otherChannels.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-snow/10 px-4 text-sm text-snow/90 transition-colors hover:border-violet/60 hover:text-snow"
                    >
                      {social.label === "GitHub" ? <GithubIcon className="size-4" /> : null}
                      {social.label}
                      <ArrowUpRight
                        className="size-3.5 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Formulario */}
        <div className="lg:col-span-7 lg:row-span-2 lg:row-start-1" data-reveal style={revealDelay(140)}>
          <ContactForm emailEnabled={emailEnabled} />
        </div>

        {/* Próximos pasos: tras el formulario en móvil, bajo la presentación en escritorio */}
        <div className="lg:col-span-5 lg:row-start-2" data-reveal style={revealDelay(240)}>
          <h2 className="eyebrow">Qué pasa después</h2>
          <ol className="mt-4 divide-y divide-snow/[0.07] border-y border-snow/[0.07]">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex gap-4 py-3.5 text-sm leading-relaxed text-mist">
                <span className="font-mono text-xs leading-relaxed text-violet-soft">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
