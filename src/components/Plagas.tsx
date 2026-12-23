import { mensajes, paginasPlagas, plagas, rutaPlaga } from "@/content";
import { externo, waLink } from "@/lib/links";
import { Enlaces } from "./ui/Enlaces";
import { PlagaRing } from "./ui/PlagaRing";
import { Etiqueta, Titulo } from "./ui/Textos";

const tarjeta = "group flex w-full min-w-0 flex-col rounded-sm border p-3 transition-colors sm:p-5 lg:p-7";

export function Plagas() {
  return (
    <section id="plagas" aria-labelledby="plagas-titulo" className="border-b border-grafito">
      <div className="contenedor py-16 md:py-28">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-8">
          <div>
            <Etiqueta>{plagas.etiqueta}</Etiqueta>
            <Titulo id="plagas-titulo" lineas={plagas.titulo} className="mt-5" />
          </div>
          <p className="max-w-md text-[17px] leading-[1.7] text-hueso-suave md:justify-self-end">{plagas.texto}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-14 md:gap-4 lg:grid-cols-4">
          {plagas.items.map((p) => (
            <li key={p.id} className="flex min-w-0">
              {/* Toda la tarjeta es el link a WhatsApp, con mensaje que nombra la plaga. */}
              <a
                href={waLink(mensajes.plaga(p.nombre, p.emoji))}
                {...externo}
                className={`${tarjeta} border-grafito bg-carbon hover:border-rojo lg:min-h-[25rem]`}
              >
                <PlagaRing
                  plaga={p.id}
                  escala={p.escala}
                  className="size-20 border-[3px] sm:size-[120px] sm:border-4 lg:size-[180px] lg:border-[6px]"
                />
                <h3 className="titulo mt-4 text-[clamp(1rem,5.4vw,2.5rem)] text-hueso lg:mt-7 lg:text-[clamp(1.6rem,2.3vw,2.5rem)]">{p.nombre}</h3>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-hueso-suave sm:mt-2 sm:text-[15px] sm:leading-[1.6]">
                  {p.linea}
                </p>
                <span className="etiqueta mt-auto pt-4 text-rojo lg:pt-6">
                  {plagas.cta}
                  <span className="sr-only"> por WhatsApp</span>{" "}
                  <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            </li>
          ))}
          {/* 7 plagas + esta = 8: ocupa el hueco que queda al lado de la última (2×4 en móvil, 4×2 en desktop). */}
          <li className="flex min-w-0">
            <a
              href={waLink(mensajes.otraPlaga)}
              {...externo}
              className={`${tarjeta} border-rojo bg-rojo text-negro hover:bg-[#ff4b3f] lg:min-h-[25rem]`}
            >
              <h3 className="titulo text-[clamp(1.5rem,8vw,3rem)] lg:text-[clamp(2.25rem,3.6vw,4rem)]">{plagas.otra.titulo}</h3>
              <p className="mt-2 text-[14px] leading-[1.5] font-medium sm:mt-3 sm:text-[16px] lg:mt-4 lg:text-[17px]">
                {plagas.otra.texto}
              </p>
              <span className="etiqueta mt-auto pt-4 lg:pt-6">
                {plagas.otra.cta}
                <span className="sr-only"> por WhatsApp</span> <span aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        </ul>

        <nav aria-labelledby="plagas-mas-info" className="mt-10 md:mt-14">
          <h3 id="plagas-mas-info" className="etiqueta text-ceniza">
            {plagas.masInfo}
          </h3>
          <Enlaces
            enlaces={paginasPlagas.map((p) => ({ nombre: p.nombre, href: rutaPlaga(p.slug) }))}
            className="mt-4"
          />
        </nav>
      </div>
    </section>
  );
}
