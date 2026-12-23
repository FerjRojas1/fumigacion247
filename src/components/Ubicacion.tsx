import { contacto, ubicacion } from "@/content";

/** Franja breve con la dirección de la empresa, entre el cierre y el footer. */
export function Ubicacion() {
  const { calle, barrio, ciudad } = contacto.direccion;
  return (
    <section aria-labelledby="ubicacion-titulo" className="border-b border-grafito">
      <div className="contenedor flex flex-col gap-4 py-12 md:flex-row md:items-center md:justify-between md:gap-8 md:py-14">
        <h2 id="ubicacion-titulo" className="etiqueta text-rojo">
          {ubicacion.etiqueta}
        </h2>
        <address className="not-italic md:text-right">
          <span className="titulo block text-[clamp(2.25rem,6vw,3.5rem)] text-hueso">{calle}</span>
          <span className="mt-1 block text-[17px] leading-[1.7] text-hueso-suave">
            {barrio}, {ciudad}
          </span>
        </address>
      </div>
    </section>
  );
}
