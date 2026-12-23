import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaDetalle } from "@/components/PaginaDetalle";
import { detalle, mensajes, paginasServicios, rutaServicio } from "@/content";
import { metadataDetalle } from "@/lib/metadata";

const buscar = (slug: string) => paginasServicios.find((p) => p.slug === slug);

export function generateStaticParams() {
  return paginasServicios.map((p) => ({ servicio: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[servicio]">): Promise<Metadata> {
  const pagina = buscar((await params).servicio);
  if (!pagina) return {};
  return metadataDetalle(pagina, rutaServicio(pagina.slug));
}

export default async function PaginaServicio({ params }: PageProps<"/servicios/[servicio]">) {
  const pagina = buscar((await params).servicio);
  if (!pagina) notFound();
  return (
    <PaginaDetalle
      pagina={pagina}
      ruta={rutaServicio(pagina.slug)}
      seccion="Servicios"
      seccionHref="/#servicios"
      mensaje={mensajes.servicio(pagina.nombre, pagina.emoji)}
      relacionadas={{
        titulo: detalle.serviciosTitulo,
        enlaces: paginasServicios
          .filter((p) => p.slug !== pagina.slug)
          .map((p) => ({ nombre: p.nombre, href: rutaServicio(p.slug) })),
      }}
    />
  );
}
