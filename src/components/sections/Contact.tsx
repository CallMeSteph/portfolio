import { ArrowUpRight, Mail } from "lucide-react";

import { GithubIcon } from "@/components/ui/GithubIcon";
import { Serif } from "@/components/ui/Serif";
import { siteConfig } from "@/config/site";
import { isContactProviderConfigured } from "@/lib/contact/provider";
import { revealDelay } from "@/lib/reveal";

import { ContactForm } from "./ContactForm";

export function Contact() {
  const demoMode = !isContactProviderConfigured();

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="noise relative overflow-hidden border-t border-snow/[0.07] py-24 sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-violet/[0.12] blur-[160px]" />
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4" data-reveal>
            <span className="font-mono text-xs text-violet-soft">06</span>
            <span aria-hidden="true" className="h-px w-10 bg-snow/20" />
            <span className="eyebrow">Contacto</span>
          </div>

          <h2
            id="contact-title"
            className="mt-8 text-balance text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-snow sm:text-6xl lg:text-7xl"
            data-reveal
            style={revealDelay(80)}
          >
            ¿Empezamos <Serif>tu próximo</Serif> proyecto?
          </h2>

          <p className="mt-8 max-w-md text-pretty text-base leading-relaxed text-mist sm:text-lg" data-reveal style={revealDelay(160)}>
            Cuéntame qué necesitas: una landing, un sitio para tu negocio, una tienda online o un rediseño.
            Revisaré tu propuesta y te responderé con los siguientes pasos.
          </p>

          {siteConfig.email || siteConfig.socials.length > 0 ? (
            <ul className="mt-12 space-y-1 border-t border-snow/[0.08] pt-6" data-reveal style={revealDelay(220)}>
              {siteConfig.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between gap-4 py-3 text-snow transition-colors hover:text-violet-soft"
                  >
                    <span className="flex items-center gap-3">
                      <Mail className="size-5" aria-hidden="true" />
                      {siteConfig.email}
                    </span>
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
              {siteConfig.socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-3 text-snow transition-colors hover:text-violet-soft"
                  >
                    <span className="flex items-center gap-3">
                      {social.label === "GitHub" ? <GithubIcon className="size-5" /> : null}
                      {social.label}
                      <span className="sr-only">(se abre en una pestaña nueva)</span>
                    </span>
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="lg:col-span-7" data-reveal style={revealDelay(140)}>
          <ContactForm demoMode={demoMode} />
        </div>
      </div>
    </section>
  );
}
