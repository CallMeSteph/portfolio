import type { Project } from "@/data/projects";

/**
 * Portada ilustrada de un proyecto, construida con su paleta. Evita depender de
 * capturas externas; puede sustituirse por una imagen optimizada con next/image.
 */
export function ProjectCover({ project }: { project: Project }) {
  const { background, accent, ink } = project.cover;
  const [first, ...rest] = project.name.split(" ");

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] transition-transform duration-700 ease-out-expo group-hover/project:scale-[1.015] sm:aspect-[16/11]"
      style={{ backgroundColor: background, color: ink }}
    >
      {/* Círculos concéntricos: vista cenital de una taza */}
      <div className="absolute -right-[12%] top-1/2 aspect-square w-[70%] -translate-y-1/2">
        {[100, 78, 58, 40].map((size, i) => (
          <span
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-[1.2s] ease-out-expo group-hover/project:rotate-12"
            style={{
              width: `${size}%`,
              height: `${size}%`,
              borderColor: `${accent}${["33", "4d", "80", "ff"][i]}`,
              backgroundColor: i === 3 ? `${accent}26` : undefined,
            }}
          />
        ))}
      </div>

      {/* Navegación simulada */}
      <div className="absolute inset-x-[6%] top-[7%] flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.25em] opacity-70 sm:text-[0.65rem]">
        <span>{project.name}</span>
        <span className="hidden gap-5 sm:flex">
          <span>Carta</span>
          <span>Historia</span>
          <span>Visítanos</span>
        </span>
      </div>

      {/* Marca */}
      <div className="absolute bottom-[9%] left-[6%]">
        <p className="font-mono text-[0.55rem] uppercase tracking-[0.3em] sm:text-[0.65rem]" style={{ color: accent }}>
          Specialty coffee · Concept
        </p>
        <p className="mt-2 font-serif text-[clamp(3.5rem,13vw,8.5rem)] italic leading-[0.8] tracking-[-0.03em]">
          {first}
        </p>
        {rest.length > 0 ? (
          <p className="mt-2 font-sans text-[clamp(0.8rem,2.4vw,1.4rem)] font-medium uppercase tracking-[0.55em]">
            {rest.join(" ")}
          </p>
        ) : null}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgb(255_255_255/0.07),transparent_55%)]" />
    </div>
  );
}
