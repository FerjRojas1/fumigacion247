import { contacto } from "@/content";

/** Link de WhatsApp con mensaje pre-escrito.
 *  Se usa api.whatsapp.com/send y no wa.me: el redireccionamiento de wa.me rompe los emojis
 *  (llegan como "�"). Es el mismo destino al que redirige wa.me y abre la app igual en el celular. */
export const waLink = (mensaje: string) =>
  `https://api.whatsapp.com/send?phone=${contacto.numero}&text=${encodeURIComponent(mensaje)}`;

/** Link de llamada (mismo número que WhatsApp). */
export const telLink = () => `tel:+${contacto.numero}`;

/** Atributos para abrir WhatsApp en pestaña nueva. */
export const externo = { target: "_blank", rel: "noopener" } as const;
