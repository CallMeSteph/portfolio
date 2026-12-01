import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Ruta canónica relativa, p. ej. "/projects". Se resuelve con metadataBase. */
  path: string;
};

/**
 * Metadatos propios por página: título, descripción, URL canónica, Open Graph
 * y Twitter. Al definir openGraph/twitter en una página, Next.js reemplaza los
 * del layout (incluida la imagen generada), así que se declaran explícitamente
 * las imágenes de app/opengraph-image.tsx y app/twitter-image.tsx.
 */
const socialImage = {
  width: 1200,
  height: 630,
  alt: `${siteConfig.title}. ${siteConfig.tagline}`,
  type: "image/png",
};
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image", ...socialImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: "/twitter-image", ...socialImage }],
    },
  };
}
