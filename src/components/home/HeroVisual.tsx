/**
 * Composición visual del hero: un lienzo de diseño (wireframe con marco de
 * selección) superpuesto a un fragmento de código. Representa el cruce entre
 * diseño y desarrollo. Puramente decorativo y construido solo con CSS.
 */
export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[5/5.2] w-full max-w-[20rem] select-none sm:max-w-[28rem] lg:max-w-[34rem]">
      {/* Halo */}
      <div className="absolute inset-[12%] rounded-full bg-violet/25 blur-[90px]" />

      {/* Ventana de navegador con wireframe */}
      <div className="absolute right-0 top-[4%] w-[88%] animate-float overflow-hidden rounded-2xl border border-snow/10 bg-carbon-850/90 shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-snow/[0.07] px-4 py-3">
          <span className="size-2.5 rounded-full bg-snow/15" />
          <span className="size-2.5 rounded-full bg-snow/15" />
          <span className="size-2.5 rounded-full bg-snow/15" />
          <span className="ml-3 h-5 flex-1 rounded-full bg-snow/[0.05] px-3 font-mono text-[0.6rem] leading-5 text-haze">
            tu-marca.com
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="h-2 w-14 rounded-full bg-snow/25" />
            <div className="flex gap-2">
              <span className="h-1.5 w-6 rounded-full bg-snow/10" />
              <span className="h-1.5 w-6 rounded-full bg-snow/10" />
              <span className="h-1.5 w-6 rounded-full bg-snow/10" />
            </div>
          </div>

          {/* Bloque seleccionado (marco de diseño) */}
          <div className="relative rounded-md p-3 outline outline-1 outline-violet/80">
            <span className="absolute -top-5 left-0 rounded-sm bg-violet px-1.5 py-0.5 font-mono text-[0.55rem] leading-none text-white">
              Hero · 1440
            </span>
            {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
              <span key={pos} className={`absolute ${pos} size-2 border border-violet bg-carbon`} />
            ))}
            <span className="block h-3.5 w-[86%] rounded-full bg-snow/80" />
            <span className="mt-2.5 block h-3.5 w-[62%] rounded-full bg-snow/80" />
            <span className="mt-4 block h-1.5 w-[70%] rounded-full bg-snow/15" />
            <span className="mt-1.5 block h-1.5 w-[54%] rounded-full bg-snow/15" />
            <div className="mt-4 flex gap-2">
              <span className="h-6 w-20 rounded-full bg-violet" />
              <span className="h-6 w-16 rounded-full border border-snow/20" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-snow/[0.07] bg-snow/[0.03] p-2.5">
                <span className="block size-4 rounded bg-snow/10" />
                <span className="mt-3 block h-1.5 w-[80%] rounded-full bg-snow/20" />
                <span className="mt-1.5 block h-1.5 w-[55%] rounded-full bg-snow/10" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fragmento de código */}
      <div className="absolute bottom-[2%] left-0 w-[70%] animate-float-delayed rounded-xl border border-snow/10 bg-carbon-950/95 p-4 font-mono text-[0.62rem] leading-[1.75] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.95)] sm:p-5 sm:text-[0.7rem]">
        <div className="mb-3 flex items-center justify-between text-haze">
          <span>experience.tsx</span>
          <span className="text-violet-soft">TSX</span>
        </div>
        <p>
          <span className="text-violet-soft">export default</span> <span className="text-azure">function</span>{" "}
          <span className="text-snow">Site</span>
          <span className="text-haze">() {"{"}</span>
        </p>
        <p className="pl-3">
          <span className="text-violet-soft">return</span> <span className="text-haze">(</span>
        </p>
        <p className="pl-6">
          <span className="text-haze">&lt;</span>
          <span className="text-snow">Experience</span>
        </p>
        <p className="pl-9">
          <span className="text-azure">design</span>
          <span className="text-haze">=</span>
          <span className="text-[#c4b5fd]">&quot;premium&quot;</span>
        </p>
        <p className="pl-9">
          <span className="text-azure">purpose</span>
          <span className="text-haze">=</span>
          <span className="text-[#c4b5fd]">&quot;clear&quot;</span>
        </p>
        <p className="pl-6 text-haze">
          /&gt;
          <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-violet" />
        </p>
        <p className="pl-3 text-haze">);</p>
        <p className="text-haze">{"}"}</p>
      </div>

      {/* Indicadores */}
      <div className="absolute right-[4%] bottom-[16%] flex items-center gap-2 rounded-full border border-snow/10 bg-carbon-850/90 px-3 py-1.5 font-mono text-[0.6rem] text-mist backdrop-blur sm:text-[0.65rem]">
        <span className="size-1.5 rounded-full bg-azure" />
        Responsive · Accesible
      </div>
    </div>
  );
}
