"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Al cambiar de página, la nueva se muestra desde arriba.
 * Next mantiene la posición si la página nueva ya se ve en pantalla (por ejemplo, al tocar un
 * link del footer), así que el salto arriba lo hacemos acá. No se toca:
 * - un link con ancla (/#servicios), que tiene que bajar a su sección;
 * - atrás/adelante del navegador, que restaura la posición donde estaba.
 */
export function ScrollAlInicio() {
  const ruta = usePathname();
  const anterior = useRef(ruta);
  const historial = useRef(false);

  useEffect(() => {
    const alVolver = () => {
      historial.current = true;
    };
    window.addEventListener("popstate", alVolver);
    return () => window.removeEventListener("popstate", alVolver);
  }, []);

  useEffect(() => {
    if (ruta === anterior.current) return;
    anterior.current = ruta;
    if (historial.current) {
      historial.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [ruta]);

  return null;
}
