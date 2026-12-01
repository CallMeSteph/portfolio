import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/cn";

type BrowserFrameProps = {
  image: StaticImageData;
  alt: string;
  host: string;
  sizes: string;
  /** Imagen principal de la página (LCP): carga prioritaria. */
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/** Marco de navegador para capturas de escritorio. */
export function BrowserFrame({ image, alt, host, sizes, priority, className, imageClassName }: BrowserFrameProps) {
  return (
    <span
      className={cn(
        "relative block overflow-hidden rounded-xl border border-snow/10 bg-carbon-850 shadow-[0_50px_120px_-50px_rgb(0_0_0/0.95)] sm:rounded-2xl",
        className,
      )}
    >
      <span className="flex items-center gap-2 border-b border-snow/[0.07] px-3 py-2.5 sm:px-4 sm:py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
          <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
          <span className="size-2 rounded-full bg-snow/15 sm:size-2.5" />
        </span>
        <span className="ml-2 min-w-0 flex-1 truncate rounded-full bg-snow/[0.05] px-3 py-0.5 text-center font-mono text-[0.6rem] text-haze sm:text-[0.65rem]">
          {host}
        </span>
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

/** Marco de teléfono para capturas móviles. */
export function PhoneFrame({ image, alt, sizes, className }: PhoneFrameProps) {
  return (
    <span
      className={cn(
        "block rounded-[1.1rem] border border-snow/15 bg-carbon-950 p-1 shadow-[0_30px_70px_-20px_rgb(0_0_0/0.9)] sm:rounded-[1.6rem] sm:p-1.5",
        className,
      )}
    >
      <span className="block aspect-[9/17] overflow-hidden rounded-[0.85rem] sm:rounded-[1.25rem]">
        <Image src={image} alt={alt} sizes={sizes} placeholder="blur" className="h-auto w-full" />
      </span>
    </span>
  );
}
