import { mensajes, servicios, type AcentoServicio } from "@/content";
import { externo, waLink } from "@/lib/links";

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
          const derecha = i % 2 === 1;
          return (
            <li key={s.nombre} className="border-t border-grafito">
              <a
                href={waLink(mensajes.servicio(s.nombre, s.emoji))}
                {...externo}
                className={`group contenedor block py-7 text-left md:py-11 ${derecha ? "md:text-right" : ""}`}
              >
                <h3 className={`titulo text-[clamp(1.9rem,10vw,8.5rem)] text-hueso transition-colors ${acentos[s.acento ?? "rojo"]}`}>
                  {s.nombre}
                </h3>
                <p
                  className={`mt-3 max-w-xl text-[16px] leading-[1.65] text-hueso-suave md:text-lg ${derecha ? "md:ml-auto" : ""}`}
                >
                  {s.descripcion}
                </p>
                {/* El nombre accesible incluye el texto visible y aclara a dónde lleva el link. */}
                <span className="sr-only">Consultar por WhatsApp</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
