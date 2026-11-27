import { CurrentYear } from "@/components/ui/CurrentYear";
import { Logo } from "@/components/ui/Logo";
import { navItems, siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-snow/[0.07] bg-carbon-950">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <a href="#inicio" className="inline-block rounded-md" aria-label="CallMeSteph, volver al inicio">
              <Logo className="text-2xl" />
            </a>
            <p className="mt-5 max-w-sm font-serif text-2xl italic leading-snug text-snow/80">
              {siteConfig.tagline}
            </p>
          </div>

          <nav aria-label="Secundaria" className="lg:col-span-3">
            <p className="eyebrow">Navegación</p>
            <ul className="mt-5 space-y-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className="link-underline inline-block py-1.5 text-sm text-mist transition-colors hover:text-snow">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {siteConfig.socials.length > 0 ? (
            <div className="lg:col-span-3">
              <p className="eyebrow">Perfiles</p>
              <ul className="mt-5 space-y-1">
                {siteConfig.socials.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-block py-1.5 text-sm text-mist transition-colors hover:text-snow"
                    >
                      {social.label}
                      <span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-snow/[0.07] pt-8 text-xs text-haze sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Crafted by <span className="text-violet-soft">{siteConfig.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
