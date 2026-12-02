"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { buttonClasses } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { WhatsappLink } from "@/components/ui/WhatsappLink";
import { isActivePath, navItems } from "@/config/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Cierra el menú al cambiar de ruta (sincronización durante el render, sin efectos).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  // Fondo de la barra al desplazarse
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Menú móvil: Escape, foco atrapado, bloqueo de scroll y cierre al pasar a escritorio
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
      if (event.key === "Tab" && panelRef.current) {
        const focusables = [
          toggleRef.current,
          ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href]")),
        ].filter((element): element is HTMLElement => element !== null);
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => event.matches && close();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ease-out-expo",
        scrolled || open
          ? "border-b border-snow/[0.07] bg-carbon/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <a
        href="#contenido"
        className="sr-only rounded-full bg-violet px-4 py-2 text-sm text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
      >
        Saltar al contenido
      </a>

      <nav aria-label="Principal" className="container-x flex h-16 items-center justify-between lg:h-20">
        <Link href="/" className="rounded-md py-2" aria-label="CallMeSteph, ir al inicio">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 rounded-full border border-snow/[0.07] bg-carbon-850/60 p-1 backdrop-blur lg:flex">
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    active ? "bg-snow/[0.08] text-snow" : "text-mist hover:text-snow",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <WhatsappLink variant="icon" />
          <Link href="/contact" className={buttonClasses("primary", "min-h-10 px-5 max-sm:hidden")}>
            Hablemos
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-snow/10 text-snow transition-colors hover:border-violet/60 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-snow/[0.07] bg-carbon lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col justify-between gap-10 py-8">
          <ul className="flex flex-col">
            {navItems.map((item, index) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-snow/[0.07]">
                  <Link
                    href={item.href}
                    onClick={() => close()}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-baseline gap-4 py-4 text-[1.75rem] font-medium tracking-tight transition-colors hover:text-violet-soft",
                      active ? "text-violet-soft" : "text-snow",
                    )}
                  >
                    <span className="font-mono text-xs text-violet-soft">0{index + 1}</span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col gap-3">
            <Link href="/contact" onClick={() => close()} className={buttonClasses("primary", "w-full")}>
              Hablemos de tu proyecto
            </Link>
            <WhatsappLink className="w-full" onClick={() => close()} />
          </div>
        </div>
      </div>
    </header>
  );
}
