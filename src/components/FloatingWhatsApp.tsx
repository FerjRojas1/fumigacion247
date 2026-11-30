import { mensajes } from "@/content";
import { externo, waLink } from "@/lib/links";
import { IconWhatsApp } from "./ui/Icons";

/** Botón flotante de WhatsApp, siempre visible en móvil y tablet (menos de 1024px). */
export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(mensajes.general)}
      {...externo}
      aria-label="Escribinos por WhatsApp"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-rojo text-negro shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-colors hover:bg-[#ff4b3f] lg:hidden"
    >
      <IconWhatsApp width={28} height={28} />
    </a>
  );
}
