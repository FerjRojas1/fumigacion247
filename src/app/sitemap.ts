import type { MetadataRoute } from "next";
import { paginasPlagas, paginasServicios, rutaPlaga, rutaServicio, siteUrl } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...paginasServicios.map((p) => ({
      url: `${siteUrl}${rutaServicio(p.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...paginasPlagas.map((p) => ({
      url: `${siteUrl}${rutaPlaga(p.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
