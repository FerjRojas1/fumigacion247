import { mensajes, paginasServicios, rutaServicio, servicios, type AcentoServicio } from "@/content";
import { externo, waLink } from "@/lib/links";
import { Enlaces } from "./ui/Enlaces";

/** Clases completas (no armadas con template) para que Tailwind las detecte. */
const acentos: Record<AcentoServicio, string> = {
  rojo: "group-hover:text-rojo group-focus-visible:text-rojo",
  verde: "group-hover:text-verde group-focus-visible:text-verde",
  celeste: "group-hover:text-celeste group-focus-visible:text-celeste",
};

export function Servicios() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="border-b border-grafito">
      <div className="contenedor flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-16 pb-8 md:pt-28 md:pb-10">
        <h2 id="servicios-titulo" className="etiqueta text-rojo">
          {servicios.etiqueta}
        </h2>
        <p className="etiqueta text-ceniza">{servicios.publico}</p>
      </div>

      <ul>
        {servicios.items.map((s, i) => {
          // En móvil todo alineado a la izquierda; la alternancia es solo desde md.
          // El padding extra (< 1360px) evita que el WhatsApp flotante tape los títulos de la derecha.
          const derecha = i % 2 === 1;
          return (
            <li key={s.nombre} className="border-t border-grafito">
              <a
                href={waLink(mensajes.servicio(s.nombre, s.emoji))}
                {...externo}
                className={`group contenedor block py-7 text-left md:py-11 ${derecha ? "md:text-right md:max-[1359.98px]:pr-24" : ""}`}
              >
                <h3 className={`titulo text-[clamp(1.9rem,10vw,8.5rem)] text-hueso transition-colors ${acentos[s.acento ?? "rojo"]}`}>
                  {s.nombre}
                </h3>
                <p
                  className={`mt-3 max-w-xl text-[16px] leading-[1.65] text-hueso-suave md:text-lg ${derecha ? "md:ml-auto" : ""}`}
                >
                  {s.descripcion}
                </p>
                {/* Visible en móvil y tablets (también acostadas). En escritorio con mouse, el hover del título ya indica que es un link. */}
                <span className="etiqueta mt-4 block text-rojo lg:pointer-fine:sr-only">
                  {servicios.cta}
                  <span className="sr-only"> por WhatsApp</span>{" "}
                  <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <nav aria-labelledby="servicios-mas-info" className="border-t border-grafito">
        <div className="contenedor py-10 md:py-14">
          <h3 id="servicios-mas-info" className="etiqueta text-ceniza">
            {servicios.masInfo}
          </h3>
          <Enlaces
            enlaces={paginasServicios.map((p) => ({ nombre: p.nombre, href: rutaServicio(p.slug) }))}
            className="mt-4"
          />
        </div>
      </nav>
    </section>
  );
}
