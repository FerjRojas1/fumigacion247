import { faq } from "@/content";
import { FaqItem } from "./FaqItem";
import { Etiqueta, Titulo } from "./ui/Textos";

export function FAQ() {
  return (
    <section aria-labelledby="faq-titulo" className="border-b border-grafito">
      <div className="contenedor grid gap-8 py-16 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-28">
        <div>
          <Etiqueta>{faq.etiqueta}</Etiqueta>
          <Titulo id="faq-titulo" lineas={faq.titulo} className="mt-5" />
        </div>

        <div className="border-t border-grafito">
          {faq.items.map((item) => (
            <FaqItem key={item.pregunta} pregunta={item.pregunta} respuesta={item.respuesta} />
          ))}
        </div>
      </div>
    </section>
  );
}
