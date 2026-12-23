import { mensajes, paraQuien } from "@/content";
import { BotonWhatsApp } from "./ui/Accion";
import { iconosParaQuien } from "./ui/Icons";
import { Etiqueta, Titulo } from "./ui/Textos";

export function ParaQuien() {
  return (
    <section aria-labelledby="paraquien-titulo" className="border-b border-grafito">
      <div className="contenedor py-16 md:py-28">
        <Etiqueta>{paraQuien.etiqueta}</Etiqueta>
        <Titulo id="paraquien-titulo" lineas={paraQuien.titulo} className="mt-5" />

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {paraQuien.items.map((item) => {
            const Icono = iconosParaQuien[item.icono];
            return (
              <li
                key={item.titulo}
                className="flex w-full min-w-0 flex-col rounded-sm border border-grafito bg-carbon p-6 md:p-8 md:max-lg:last:col-span-2"
              >
                <Icono width={44} height={44} className="text-rojo" />
                <h3 className="titulo mt-6 text-[clamp(2rem,9vw,2.75rem)] text-hueso md:mt-8 lg:text-[clamp(2.25rem,3.4vw,2.75rem)]">{item.titulo}</h3>
                <p className="etiqueta mt-1 text-rojo">{item.subtitulo}</p>
                <p className="mt-5 mb-8 text-[16px] leading-[1.7] text-hueso-suave">{item.texto}</p>
                <BotonWhatsApp
                  mensaje={mensajes.presupuesto(item.presupuestoPara, item.emoji)}
                  variante="borde"
                  ariaLabel={`Pedir presupuesto para ${item.titulo.toLowerCase()} por WhatsApp`}
                  className="mt-auto max-w-full self-start max-[359px]:px-4 max-[359px]:text-[14px]"
                >
                  {paraQuien.cta}
                </BotonWhatsApp>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
