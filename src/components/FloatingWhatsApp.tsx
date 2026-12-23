"use client";

import { useEffect, useState } from "react";
import { mensajes } from "@/content";
import { externo, waLink } from "@/lib/links";
import { IconWhatsApp } from "./ui/Icons";

/**
 * Botón flotante de WhatsApp. Se oculta mientras el cierre (#contacto) o el footer están
 * en pantalla, para no taparlos ni repetir el botón del cierre. Sin JavaScript queda visible.
 */
export function FloatingWhatsApp() {
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    const visibles = new Set<Element>();
    const observer = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) visibles.add(e.target);
        else visibles.delete(e.target);
      }
      setOculto(visibles.size > 0);
    });
    document.querySelectorAll("#contacto, footer").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={waLink(mensajes.general)}
      {...externo}
      aria-label="Escribinos por WhatsApp"
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-rojo text-negro shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-[color,background-color,opacity,visibility] duration-200 hover:bg-[#ff4b3f] motion-reduce:transition-colors ${oculto ? "pointer-events-none invisible opacity-0" : ""}`}
    >
      <IconWhatsApp width={28} height={28} />
    </a>
  );
}
