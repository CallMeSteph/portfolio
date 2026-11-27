import { cacheLife } from "next/cache";

/**
 * Año actual para el copyright. Se calcula en una función cacheada y se
 * revalida periódicamente, sin forzar renderizado dinámico de la página.
 */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
