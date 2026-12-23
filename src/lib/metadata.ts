import type { Metadata } from "next";
import { marca, type PaginaDetalle } from "@/content";

/** Campos de Open Graph comunes a todas las páginas (Next reemplaza el objeto entero en cada página). */
export const openGraphBase = {
  type: "website",
  locale: "es_AR",
  siteName: `${marca.nombre} ${marca.eslogan}`,
} as const;

/** Imagen para redes (la misma de la home): las páginas internas la tienen que declarar a mano. */
const imagenRedes = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${marca.nombre} ${marca.eslogan}` };

/** Metadatos de una página de plaga o servicio: título, descripción y canonical propios. */
export function metadataDetalle(pagina: PaginaDetalle, ruta: string): Metadata {
  return {
    title: pagina.title,
    description: pagina.descripcion,
    alternates: { canonical: ruta },
    openGraph: { ...openGraphBase, title: pagina.title, description: pagina.descripcion, url: ruta, images: [imagenRedes] },
    twitter: { card: "summary_large_image", title: pagina.title, description: pagina.descripcion, images: [imagenRedes.url] },
  };
}
