import Link from "next/link";

import { CurrentYear } from "@/components/ui/CurrentYear";
import { Logo } from "@/components/ui/Logo";
import { WhatsappLink } from "@/components/ui/WhatsappLink";
import { navItems, siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

const linkClass = "link-underline inline-block py-1.5 text-sm text-mist transition-colors hover:text-snow";

export function Footer() {
  return (
    <footer className="border-t border-snow/[0.07] bg-carbon-950">
      <div className="container-x py-12 sm:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-block rounded-md" aria-label="CallMeSteph, ir al inicio">
              <Logo className="text-2xl" />
            </Link>
            <p className="mt-5 max-w-xs font-serif text-2xl italic leading-snug text-snow/80">{siteConfig.tagline}</p>
            <WhatsappLink className="mt-8 min-h-11" />
          </div>

          <nav aria-label="Secundaria" className="lg:col-span-2">
            <p className="eyebrow">Navegación</p>
            <ul className="mt-5 space-y-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow">Servicios</p>
            <ul className="mt-5 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services#${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <p className="eyebrow">Proyectos</p>
            <ul className="mt-5 space-y-1">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`} className={linkClass}>
                    {project.name}
                  </Link>
                </li>
              ))}
              {siteConfig.socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {social.label}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-snow/[0.07] pt-8 text-xs text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono uppercase tracking-[0.22em]">
            Crafted by <span className="text-violet-soft">{siteConfig.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
