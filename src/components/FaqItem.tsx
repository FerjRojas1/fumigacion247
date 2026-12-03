"use client";

import { useId, useState } from "react";

/** Fila de acordeón: toda la fila es el botón; el panel se abre con animación de altura. */
export function FaqItem({ pregunta, respuesta }: { pregunta: string; respuesta: string }) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();
  const botonId = `${id}-boton`;
  const panelId = `${id}-panel`;

  return (
    <div className="border-b border-grafito">
      <h3>
        <button
          type="button"
          id={botonId}
          aria-expanded={abierto}
          aria-controls={panelId}
          onClick={() => setAbierto((v) => !v)}
          className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-[18px] font-medium text-hueso"
        >
          {pregunta}
          {/* En < 1360px deja lugar al WhatsApp flotante para que nunca tape el "+". */}
          <span
            aria-hidden="true"
            className={`font-display mr-14 shrink-0 text-4xl leading-none font-black text-rojo transition-transform duration-200 motion-reduce:transition-none min-[1360px]:mr-0 ${abierto ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={botonId}
        inert={!abierto}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 text-[16px] leading-[1.75] text-hueso-suave">{respuesta}</p>
        </div>
      </div>
    </div>
  );
}
