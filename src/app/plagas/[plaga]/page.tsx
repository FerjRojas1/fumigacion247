import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaDetalle } from "@/components/PaginaDetalle";
import { detalle, mensajes, paginasPlagas, rutaPlaga } from "@/content";
import { metadataDetalle } from "@/lib/metadata";

const buscar = (slug: string) => paginasPlagas.find((p) => p.slug === slug);

export function generateStaticParams() {
  return paginasPlagas.map((p) => ({ plaga: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/plagas/[plaga]">): Promise<Metadata> {
  const pagina = buscar((await params).plaga);
  if (!pagina) return {};
  return metadataDetalle(pagina, rutaPlaga(pagina.slug));
}

export default async function PaginaPlaga({ params }: PageProps<"/plagas/[plaga]">) {
  const pagina = buscar((await params).plaga);
  if (!pagina) notFound();
  return (
    <PaginaDetalle
      pagina={pagina}
      ruta={rutaPlaga(pagina.slug)}
      seccion="Plagas"
      seccionHref="/#plagas"
      mensaje={mensajes.plaga(pagina.nombre, pagina.emoji)}
      relacionadas={{
        titulo: detalle.plagasTitulo,
        enlaces: paginasPlagas
          .filter((p) => p.slug !== pagina.slug)
          .map((p) => ({ nombre: p.nombre, href: rutaPlaga(p.slug) })),
      }}
    />
  );
}
