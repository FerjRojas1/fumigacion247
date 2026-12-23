import { contacto, ubicacion, zonas } from "@/content";

/** Franja con la dirección de la empresa y el mapa de referencia, entre el cierre y el footer. */
export function Ubicacion() {
  const { calle, barrio, ciudad } = contacto.direccion;
  const consulta = encodeURIComponent(`${calle}, ${barrio}, ${ciudad}, Argentina`);
  return (
    <section aria-labelledby="ubicacion-titulo" className="border-b border-grafito">
      <div className="contenedor flex flex-col gap-8 py-12 md:grid md:grid-cols-[1fr_1.4fr] md:items-center md:gap-12 md:py-16">
        <div>
          <h2 id="ubicacion-titulo" className="etiqueta text-rojo">
            {ubicacion.etiqueta}
          </h2>
          <address className="mt-4 not-italic">
            <span className="titulo block text-[clamp(2.25rem,6vw,3.5rem)] text-hueso">{calle}</span>
            <span className="mt-1 block text-[17px] leading-[1.7] text-hueso-suave">
              {barrio}, {ciudad}
            </span>
          </address>
          <p className="mt-4 max-w-sm text-[17px] leading-[1.7] text-hueso-suave">{ubicacion.aclaracion}</p>
          <h3 className="etiqueta mt-8 text-ceniza">{zonas.titulo}</h3>
          <p className="mt-3 max-w-md text-[15px] leading-[1.7] text-hueso-suave">
            {zonas.cabaIntro} {zonas.caba.join(", ")}. {zonas.gba}
          </p>
        </div>
        <div className="mapa-oscuro aspect-[4/3] w-full overflow-hidden border border-grafito md:aspect-[16/10]">
          <iframe
            src={`https://www.google.com/maps?q=${consulta}&output=embed`}
            title={ubicacion.mapaTitulo}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
