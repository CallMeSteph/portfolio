import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";

import { BrowserFrame, PhoneFrame } from "@/components/projects/Frames";
import { ProjectStage } from "@/components/projects/ProjectStage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { Serif } from "@/components/ui/Serif";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { revealDelay } from "@/lib/reveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} — Caso de estudio`,
    description: `${project.description} Proyecto conceptual de portafolio.`,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const index = projects.findIndex((item) => item.slug === project.slug);
  const host = new URL(project.url).host;

  return (
    <article aria-labelledby="project-title" style={{ "--project-accent": project.accent } as CSSProperties}>
      {/* Cabecera */}
      <header className="noise relative isolate overflow-hidden pt-28 sm:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-[var(--project-accent)] opacity-[0.12] blur-[150px]" />
          <div className="absolute -top-56 left-[-15%] size-[30rem] rounded-full bg-violet/[0.12] blur-[140px]" />
        </div>
        <div className="container-x">
          <Link
            href="/projects"
            className="group inline-flex min-h-11 items-center gap-2 text-sm text-mist transition-colors hover:text-snow"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Todos los proyectos
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2" data-reveal>
                <span className="font-mono text-xs text-violet-soft">0{index + 1}</span>
                <span aria-hidden="true" className="h-px w-8 bg-snow/20" />
                <span className="eyebrow">{project.category}</span>
              </p>
              <h1 id="project-title" className="t-display mt-6 text-snow" data-reveal style={revealDelay(80)}>
                {project.name}
              </h1>
              <p className="t-lead mt-6 max-w-xl text-mist" data-reveal style={revealDelay(160)}>
                {project.summary}
              </p>
            </div>

            <div className="lg:col-span-5" data-reveal style={revealDelay(220)}>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-snow/[0.08] pt-6 text-sm">
                <div>
                  <dt className="eyebrow">Tipo</dt>
                  <dd className="mt-2 text-snow/90">Concepto de portafolio</dd>
                </div>
                <div>
                  <dt className="eyebrow">Estado</dt>
                  <dd className="mt-2 flex items-center gap-2 text-snow/90">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-azure" />
                    {project.status}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow">Tecnologías</dt>
                  <dd className="mt-2 text-snow/90">{project.stack.join(" · ")}</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={project.url}
                  external
                  aria-label={`Visitar el sitio de ${project.name} (se abre en una pestaña nueva)`}
                >
                  Visitar sitio
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                {project.repo ? (
                  <ButtonLink
                    href={project.repo}
                    external
                    variant="secondary"
                    aria-label={`Ver el código de ${project.name} en GitHub (se abre en una pestaña nueva)`}
                  >
                    <GithubIcon className="size-4" />
                    Ver código
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* Portada: captura real de escritorio */}
        <div className="container-x mt-10 pb-14 sm:mt-16 sm:pb-24" data-reveal style={revealDelay(260)}>
          <ProjectStage
            project={project}
            index={index}
            className="rounded-[1.25rem] sm:rounded-[2rem]"
            contentClassName="px-3 pb-4 pt-3 sm:px-10 sm:pb-12 sm:pt-6 lg:px-16 lg:pb-16"
          >
            <BrowserFrame
              image={project.images.desktop}
              alt={project.images.alt}
              host={host}
              tone={project.stage.tone}
              priority
              sizes="(min-width: 1312px) 1090px, (min-width: 640px) 86vw, 94vw"
            />
          </ProjectStage>
        </div>
      </header>

      {/* Concepto y dirección visual (superficie clara) */}
      <section aria-labelledby="concept-title" className="surface-paper py-16 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow">El concepto</p>
            <h2 id="concept-title" className="t-h2 mt-5 text-ink">
              Qué es y <Serif>qué buscaba</Serif>
            </h2>
            <p className="t-lead mt-6 text-ink">{project.description}</p>
            <p className="t-body mt-5 text-ink-soft">{project.objective}</p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8" data-reveal style={revealDelay(100)}>
            <h3 className="eyebrow">Dirección visual</h3>
            <ul className="mt-5 divide-y divide-ink-line border-y border-ink-line">
              {project.direction.map((item) => (
                <li key={item} className="t-body py-4 text-ink">
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10">Paleta</h3>
            <ul className="mt-4 grid grid-cols-5 gap-2" aria-label={`Paleta de ${project.name}`}>
              {project.palette.map((color) => (
                <li key={color.hex}>
                  <span
                    aria-hidden="true"
                    className="block aspect-square rounded-xl border border-ink/10"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="mt-2 block truncate text-[0.7rem] text-ink">{color.name}</span>
                  <span className="block font-mono text-[0.62rem] uppercase text-ink-soft">{color.hex}</span>
                </li>
              ))}
            </ul>

            <h3 className="eyebrow mt-10">Tipografía</h3>
            <p className="t-body mt-3 text-ink">{project.typography}</p>
          </div>
        </div>
      </section>

      {/* Vista móvil y funcionalidades */}
      <section aria-labelledby="features-title" className="relative overflow-hidden bg-carbon-850 py-16 sm:py-28">
        <div className="container-x grid items-center gap-10 md:grid-cols-12 lg:gap-12">
          <div className="md:col-span-5 lg:col-span-4" data-reveal>
            <ProjectStage
              project={project}
              index={index}
              bare
              className="mx-auto max-w-[22rem] rounded-[1.5rem] sm:rounded-[2rem]"
              contentClassName="px-[18%] py-8 sm:py-12"
            >
              <PhoneFrame image={project.images.mobile} alt={project.images.mobileAlt} sizes="(min-width: 640px) 15rem, 60vw" />
            </ProjectStage>
          </div>

          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6" data-reveal style={revealDelay(100)}>
            <p className="eyebrow">Escritorio y móvil</p>
            <h2 id="features-title" className="t-h2 mt-5 text-snow">
              Lo que <Serif>incluye</Serif> el sitio
            </h2>
            <p className="t-body mt-5 max-w-lg text-mist">
              El diseño se adapta a cada pantalla: la vista móvil reorganiza la composición en lugar de reducirla.
            </p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 border-b border-snow/[0.08] py-3.5 text-sm text-snow/90">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-violet" />
                  {feature}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs leading-relaxed text-haze">
              {project.name} es una marca ficticia creada para este portafolio. No representa a un cliente real y no
              tiene productos, servicios ni resultados comerciales asociados.
            </p>
          </div>
        </div>
      </section>

      {/* Navegación entre proyectos */}
      <nav aria-label="Otros proyectos" className="container-x pt-16 sm:pt-24">
        <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-snow/[0.08] bg-snow/[0.08] sm:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex flex-col gap-2 bg-carbon p-6 transition-colors hover:bg-carbon-850 sm:p-8"
          >
            <span className="flex items-center gap-2 text-xs text-haze">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              Proyecto anterior
            </span>
            <span className="t-h3 text-snow">{previous.name}</span>
            <span className="text-xs text-mist">{previous.category}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end gap-2 bg-carbon p-6 text-right transition-colors hover:bg-carbon-850 sm:p-8"
          >
            <span className="flex items-center gap-2 text-xs text-haze">
              Siguiente proyecto
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="t-h3 text-snow">{next.name}</span>
            <span className="text-xs text-mist">{next.category}</span>
          </Link>
        </div>
      </nav>

      <CtaBand />
    </article>
  );
}
