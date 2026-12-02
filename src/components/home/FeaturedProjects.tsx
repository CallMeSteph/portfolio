import { ArrowLink } from "@/components/ui/ArrowLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Serif } from "@/components/ui/Serif";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { revealDelay } from "@/lib/reveal";

/** Portada: los proyectos en una composición tipo bento (una pieza grande y dos secundarias). */
export function FeaturedProjects() {
  const [featured, ...rest] = projects;

  return (
    <section id="destacados" aria-labelledby="featured-title" className="scroll-mt-16 py-16 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <div>
            <Eyebrow index="01">Proyectos destacados</Eyebrow>
            <h2 id="featured-title" className="t-h2 mt-5 max-w-2xl text-snow">
              Tres sectores, <Serif>tres identidades</Serif> propias.
            </h2>
          </div>
          <ArrowLink href="/projects" className="text-snow">
            Ver todos los proyectos
          </ArrowLink>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-12 lg:grid-rows-2 lg:gap-6">
          {featured ? (
            <div className="lg:col-span-7 lg:row-span-2" data-reveal>
              <ProjectCard
                project={featured}
                index={0}
                size="feature"
                sizes="(min-width: 1312px) 680px, (min-width: 1024px) 54vw, 100vw"
                className="h-full"
              />
            </div>
          ) : null}
          {rest.map((project, i) => (
            <div key={project.slug} className="lg:col-span-5" data-reveal style={revealDelay((i + 1) * 100)}>
              <ProjectCard
                project={project}
                index={i + 1}
                sizes="(min-width: 1312px) 480px, (min-width: 1024px) 38vw, 100vw"
                className="h-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
