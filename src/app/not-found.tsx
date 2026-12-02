import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Serif } from "@/components/ui/Serif";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="noise relative isolate overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <div className="container-x max-w-3xl text-center">
        <p className="font-mono text-xs tracking-[0.22em] text-violet-soft">ERROR 404</p>
        <h1 id="not-found-title" className="t-h1 mt-6 text-snow">
          Esta página <Serif>no existe.</Serif>
        </h1>
        <p className="t-lead mx-auto mt-6 max-w-md text-mist">
          Puede que el enlace esté mal escrito o que la página se haya movido. Estas rutas sí existen:
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Volver al inicio</ButtonLink>
          <ButtonLink href="/projects" variant="secondary">
            Ver proyectos
          </ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-mist">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="link-underline hover:text-snow">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
