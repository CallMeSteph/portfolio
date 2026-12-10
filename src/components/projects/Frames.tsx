import { Lock } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/cn";

type FrameTone = "dark" | "light";

type BrowserFrameProps = {
  image: StaticImageData;
  alt: string;
  host: string;
  sizes: string;
  /** Tono del cromo: se adapta al fondo sobre el que se presenta la captura. */
  tone?: FrameTone;
  /** Imagen principal de la página (LCP): carga prioritaria. */
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

const browserTones: Record<FrameTone, { frame: string; bar: string; dot: string; address: string }> = {
  dark: {
    frame: "border-snow/10 bg-carbon-850",
    bar: "border-snow/[0.07]",
    dot: "bg-snow/15",
    address: "bg-snow/[0.05] text-haze",
  },
  light: {
    frame: "border-ink/10 bg-[#fbfaf8]",
    bar: "border-ink/[0.07]",
    dot: "bg-ink/15",
    address: "bg-ink/[0.05] text-ink-soft",
  },
};

/**
 * Marco de navegador para capturas de escritorio. La captura conserva su
 * proporción original (16:10): nunca se recorta ni se deforma.
 */
export function BrowserFrame({
  image,
  alt,
  host,
  sizes,
  tone = "dark",
  priority,
  className,
  imageClassName,
}: BrowserFrameProps) {
  const t = browserTones[tone];
  return (
    <span
      className={cn(
        "relative block overflow-hidden rounded-lg border shadow-[0_1px_0_0_rgb(255_255_255/0.06)_inset,0_24px_48px_-24px_rgb(0_0_0/0.55),0_60px_120px_-60px_rgb(0_0_0/0.7)] sm:rounded-xl",
        t.frame,
        className,
      )}
    >
      <span className={cn("flex items-center gap-2 border-b px-2.5 py-1.5 sm:px-4 sm:py-2.5", t.bar)}>
        <span aria-hidden="true" className="flex gap-1 sm:gap-1.5">
          <span className={cn("size-1.5 rounded-full sm:size-2.5", t.dot)} />
          <span className={cn("size-1.5 rounded-full sm:size-2.5", t.dot)} />
          <span className={cn("size-1.5 rounded-full sm:size-2.5", t.dot)} />
        </span>
        <span
          className={cn(
            "mx-auto flex min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1 truncate rounded-full px-3 py-0.5 font-mono text-[0.5rem] sm:text-[0.65rem]",
            t.address,
          )}
        >
          <Lock aria-hidden="true" className="size-2 shrink-0 sm:size-2.5" />
          <span className="truncate">{host}</span>
        </span>
        <span aria-hidden="true" className="w-6 sm:w-10" />
      </span>
      <span className="block overflow-hidden">
        <Image
          src={image}
          alt={alt}
          sizes={sizes}
          placeholder="blur"
          {...(priority ? { preload: true, fetchPriority: "high" as const } : {})}
          className={cn("h-auto w-full", imageClassName)}
        />
      </span>
    </span>
  );
}

type PhoneFrameProps = {
  image: StaticImageData;
  alt: string;
  sizes: string;
  className?: string;
};

/**
 * Marco de teléfono para capturas móviles. Las medidas del bisel, las esquinas
 * y la isla se expresan en unidades de contenedor (cqw), así el dispositivo
 * mantiene sus proporciones a cualquier tamaño. La captura se muestra completa.
 */
export function PhoneFrame({ image, alt, sizes, className }: PhoneFrameProps) {
  return (
    <span className={cn("@container block", className)}>
      <span className="relative block rounded-[15cqw] bg-[#0a0a0c] p-[3.2cqw] shadow-[0_0_0_1px_rgb(255_255_255/0.12)_inset,0_0_0_1px_rgb(0_0_0/0.5),0_20px_40px_-16px_rgb(0_0_0/0.6),0_50px_90px_-40px_rgb(0_0_0/0.75)]">
        {/* Botones laterales */}
        <span aria-hidden="true" className="absolute -left-[1.2cqw] top-[22%] h-[9%] w-[1.2cqw] rounded-l-sm bg-[#1d1d22]" />
        <span aria-hidden="true" className="absolute -right-[1.2cqw] top-[28%] h-[14%] w-[1.2cqw] rounded-r-sm bg-[#1d1d22]" />
        <span className="relative block overflow-hidden rounded-[12cqw] bg-[#0a0a0c]">
          {/* Barra de estado con la isla de la cámara: no tapa ninguna parte de la captura */}
          <span aria-hidden="true" className="flex h-[12cqw] items-center justify-center">
            <span className="h-[7cqw] w-[26cqw] rounded-full bg-black shadow-[0_0_0_1px_rgb(255_255_255/0.05)]" />
          </span>
          <Image src={image} alt={alt} sizes={sizes} placeholder="blur" className="h-auto w-full" />
        </span>
      </span>
    </span>
  );
}
