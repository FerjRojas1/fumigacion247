import Link from "next/link";
import { detalle, type PaginaDetalle as Pagina } from "@/content";
import { FaqItem } from "./FaqItem";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { JsonLdDetalle } from "./JsonLd";
import { Navbar } from "./Navbar";
import { BotonLlamar, BotonWhatsApp } from "./ui/Accion";
import { Enlaces, type Enlace } from "./ui/Enlaces";
import { PlagaRing } from "./ui/PlagaRing";
import { Etiqueta } from "./ui/Textos";

type Props = {
  pagina: Pagina;
  /** Ruta de esta página, por ejemplo /plagas/cucarachas. */
  ruta: string;
  /** Nombre de la sección para las migas de pan: "Plagas" o "Servicios". */
  seccion: string;
  /** Ancla de la sección en la home, por ejemplo /#plagas. */
  seccionHref: string;
  mensaje: string;
  /** Links a las otras páginas del mismo tipo (enlazado interno). */
  relacionadas: { titulo: string; enlaces: Enlace[] };
};

/** Página de una plaga o un servicio: H1 con la búsqueda, texto propio, FAQ y CTA. */
export function PaginaDetalle({ pagina, ruta, seccion, seccionHref, mensaje, relacionadas }: Props) {
  return (
    <>
      <JsonLdDetalle pagina={pagina} ruta={ruta} seccion={seccion} />
      <Navbar />
      <main>
        <section aria-labelledby="detalle-titulo" className="relative isolate overflow-hidden border-b border-grafito">
          <div aria-hidden="true" className="puntos absolute inset-0 -z-10 [--dots-mask:linear-gradient(to_bottom,#000_0%,transparent_80%)]" />
          <div className="contenedor py-12 md:py-20">
            <nav aria-label="Migas de pan">
              <ol className="etiqueta flex flex-wrap items-center gap-2 text-ceniza">
                <li>
                  <Link href="/" className="transition-colors hover:text-hueso">
                    {detalle.inicio}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={seccionHref} className="transition-colors hover:text-hueso">
                    {seccion}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-hueso-suave">
                  {pagina.nombre}
                </li>
              </ol>
            </nav>

            <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[1.6fr_1fr] md:items-center md:gap-12">
              <div>
                <h1 id="detalle-titulo" className="titulo text-[clamp(2.4rem,8vw,5.5rem)]">
                  <span className="block text-hueso">{pagina.h1[0]}</span>
                  <span className="block text-rojo">{pagina.h1[1]}</span>
                </h1>
                <p className="mt-6 max-w-2xl text-[17px] leading-[1.75] text-hueso-suave md:text-lg">{pagina.intro}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <BotonWhatsApp mensaje={mensaje} ariaLabel="Escribinos por WhatsApp" className="min-h-14 px-8 text-[17px]">
                    {detalle.ctaWhatsapp}
                  </BotonWhatsApp>
                  <BotonLlamar variante="borde" ariaLabel="Llamar ahora por teléfono" className="min-h-14 px-8 text-[17px]">
                    {detalle.ctaLlamar}
                  </BotonLlamar>
                </div>
                <p className="etiqueta mt-6 flex items-center gap-2.5 text-ceniza">
                  <span aria-hidden="true" className="titila size-2 rounded-full bg-rojo" />
                  {detalle.guardia}
                </p>
              </div>
              {pagina.plagaId && (
                <div className="hidden justify-center md:flex">
                  <PlagaRing plaga={pagina.plagaId} escala={0.74} className="size-65 border-[6px] lg:size-80" />
                </div>
              )}
            </div>
          </div>
        </section>

        <section aria-label="Información" className="border-b border-grafito">
          <div className="contenedor grid gap-10 py-14 md:grid-cols-2 md:gap-12 md:py-20">
            {pagina.secciones.map((s) => (
              <div key={s.titulo}>
                <h2 className="titulo text-[clamp(1.8rem,5vw,2.75rem)] text-hueso">{s.titulo}</h2>
                {s.texto && <p className="mt-4 max-w-xl text-[17px] leading-[1.75] text-hueso-suave">{s.texto}</p>}
                {s.items && (
                  <ul className="mt-4 flex max-w-xl flex-col gap-2.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[17px] leading-[1.6] text-hueso-suave">
                        <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-rojo" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="detalle-faq" className="border-b border-grafito">
          <div className="contenedor grid gap-8 py-14 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-20">
            <h2 id="detalle-faq" className="titulo text-[clamp(1.8rem,5vw,2.75rem)] text-hueso">
              {detalle.faqTitulo}
            </h2>
            <div className="border-t border-grafito">
              {pagina.faq.map((f) => (
                <FaqItem key={f.pregunta} pregunta={f.pregunta} respuesta={f.respuesta} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="detalle-relacionadas" className="border-b border-grafito">
          <div className="contenedor py-14 md:py-20">
            <Etiqueta>
              <span id="detalle-relacionadas">{relacionadas.titulo}</span>
            </Etiqueta>
            <Enlaces enlaces={relacionadas.enlaces} className="mt-6" />
            <p className="mt-12 max-w-xl text-[17px] leading-[1.75] text-hueso-suave">{detalle.cierre}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BotonWhatsApp mensaje={mensaje} ariaLabel="Escribinos por WhatsApp" className="min-h-14 px-8 text-[17px]">
                {detalle.ctaWhatsapp}
              </BotonWhatsApp>
              <BotonLlamar variante="hueso" ariaLabel="Llamar ahora por teléfono" className="min-h-14 px-8 text-[17px]">
                {detalle.ctaLlamar}
              </BotonLlamar>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
