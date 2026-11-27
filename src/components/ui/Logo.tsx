import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

/** Logotipo tipográfico de CallMeSteph. */
export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-baseline font-sans text-lg tracking-tight", className)}>
      <span className="font-light text-snow/70">callme</span>
      <span className="font-semibold text-snow">Steph</span>
      <span aria-hidden="true" className="ml-0.5 inline-block size-1.5 rounded-full bg-violet" />
    </span>
  );
}
