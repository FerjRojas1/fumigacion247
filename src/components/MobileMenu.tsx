"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { hero, mensajes, nav } from "@/content";
import { BotonLlamar, BotonWhatsApp } from "./ui/Accion";
import { IconCerrar, IconMenu } from "./ui/Icons";

const sinSuscripcion = () => () => {};

/** Menú hamburguesa para pantallas chicas: panel a pantalla completa debajo del header. */
export function MobileMenu() {
  const [abierto, setAbierto] = useState(false);
  const panelId = useId();
  const botonRef = useRef<HTMLButtonElement>(null);
  const primerLinkRef = useRef<HTMLAnchorElement>(null);
  // El panel va por portal a <body>: el backdrop-filter del header crearía un
  // containing block y un `fixed` adentro quedaría atrapado en el header.
  const montado = useSyncExternalStore(sinSuscripcion, () => true, () => false);

  useEffect(() => {
    if (!abierto) return;
    const html = document.documentElement;
    const overflowPrevio = html.style.overflow;
    html.style.overflow = "hidden";
    primerLinkRef.current?.focus();

    const cerrar = () => setAbierto(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cerrar();
        botonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(width >= 48rem)");
    const onCambio = (e: MediaQueryListEvent) => e.matches && cerrar();

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onCambio);
    return () => {
      html.style.overflow = overflowPrevio;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onCambio);
    };
  }, [abierto]);

  const panel = (
    <div
      id={panelId}
      hidden={!abierto}
      className="fixed inset-0 z-45 flex flex-col overflow-y-auto bg-negro pt-[var(--nav-h)] motion-safe:animate-[menu-entra_200ms_ease-out] md:hidden"
    >
      <nav aria-label="Principal" className="contenedor flex flex-1 flex-col pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <ul className="flex flex-col">
          {nav.map((item, i) => (
            <li key={item.href} className="border-b border-grafito">
              <Link
                ref={i === 0 ? primerLinkRef : undefined}
                href={item.href}
                onClick={() => setAbierto(false)}
                className="titulo flex min-h-18 items-center text-[clamp(2.5rem,13vw,3.5rem)] text-hueso transition-colors hover:text-rojo"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-col gap-3 pt-10">
          <BotonWhatsApp mensaje={mensajes.general} ariaLabel="Escribinos por WhatsApp" className="min-h-14 text-[17px]">
            {hero.ctaWhatsapp}
          </BotonWhatsApp>
          <BotonLlamar variante="borde" ariaLabel="Llamar ahora por teléfono" className="min-h-14 text-[17px]">
            {hero.ctaLlamar}
          </BotonLlamar>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="md:hidden">
      <button
        ref={botonRef}
        type="button"
        aria-expanded={abierto}
        aria-controls={panelId}
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
        className="grid size-12 place-items-center rounded-full border border-grafito text-hueso"
      >
        {abierto ? <IconCerrar /> : <IconMenu />}
      </button>
      {montado && createPortal(panel, document.body)}
    </div>
  );
}
