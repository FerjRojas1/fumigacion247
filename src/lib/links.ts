import { contacto } from "@/content";

/** Link de WhatsApp con mensaje pre-escrito.
 *  Se usa api.whatsapp.com/send y no wa.me: el redireccionamiento de wa.me rompe los emojis
 *  (llegan como "�"). Es el mismo destino al que redirige wa.me y abre la app igual en el celular. */
export const waLink = (mensaje: string) =>
  `https://api.whatsapp.com/send?phone=${contacto.numero}&text=${encodeURIComponent(mensaje)}`;

/** Link de llamada (mismo número que WhatsApp). */
export const telLink = () => `tel:+${contacto.numero}`;

/** Perfiles en redes (usuario sin @ en content.ts). */
export const instagramLink = () => `https://www.instagram.com/${contacto.instagram}`;
export const tiktokLink = () => `https://www.tiktok.com/@${contacto.tiktok}`;

/** Atributos para abrir links externos (WhatsApp, redes) en pestaña nueva. */
export const externo = { target: "_blank", rel: "noopener" } as const;
