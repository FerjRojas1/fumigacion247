"use client";

import { useEffect, useState } from "react";
import { mensajes } from "@/content";
import { externo, waLink } from "@/lib/links";
import { IconWhatsApp } from "./ui/Icons";

/** Secciones que ya tienen su propio botón de WhatsApp: mientras se ven, el flotante se oculta. */
const CON_CTA_PROPIO = ["#inicio", "#contacto", "footer"];

/** Botón flotante de WhatsApp, en móvil y tablet (menos de 1024px). */
export function FloatingWhatsApp() {
  // Arranca oculto: la página carga con el hero en pantalla.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const objetivos = CON_CTA_PROPIO.map((s) => document.querySelector(s)).filter((el): el is Element => !!el);
    const enPantalla = new Set<Element>();
    const observer = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) enPantalla.add(e.target);
        else enPantalla.delete(e.target);
      }
      setVisible(enPantalla.size === 0);
    });
    objetivos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={waLink(mensajes.general)}
      {...externo}
      aria-label="Escribinos por WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? undefined : -1}
      className={`fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-rojo text-negro shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-[opacity,translate] duration-300 motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <IconWhatsApp width={28} height={28} />
    </a>
  );
}
