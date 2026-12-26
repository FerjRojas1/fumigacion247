import Link from "next/link";
import { cacheLife } from "next/cache";
import { contacto, footer, paginasPlagas, paginasServicios, rutaPlaga, rutaServicio } from "@/content";
import { externo, instagramLink, tiktokLink } from "@/lib/links";
import { IconInstagram, IconTikTok } from "./ui/Icons";
import { LogoMark } from "./ui/LogoMark";

async function anioActual() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const botonRed =
  "grid size-12 place-items-center rounded-full border border-grafito text-hueso transition-colors hover:border-ceniza hover:bg-white/5";

export async function Footer() {
  const anio = await anioActual();

  const grupos = [
    { titulo: footer.servicios, enlaces: paginasServicios.map((p) => ({ nombre: p.nombre, href: rutaServicio(p.slug) })) },
    { titulo: footer.plagas, enlaces: paginasPlagas.map((p) => ({ nombre: p.nombre, href: rutaPlaga(p.slug) })) },
  ];

  return (
    <footer className="pb-[env(safe-area-inset-bottom)]">
      {/* Una sola franja: marca a la izquierda, links en el centro y redes a la derecha (apilado en móvil). */}
      <div className="contenedor grid gap-10 py-12 lg:grid-cols-[auto_1fr_auto] lg:items-start lg:gap-x-14 lg:gap-y-6">
        <div className="lg:col-start-1 lg:row-start-1">
          <div className="flex items-center gap-4">
            <LogoMark size={56} />
            <div>
              <p className="titulo text-[26px]">
                <span className="block">{footer.marca}</span>
                <span className="block text-[19px] text-rojo">{footer.marcaRoja}</span>
              </p>
              <p className="etiqueta mt-1.5 text-ceniza">{footer.bajada}</p>
            </div>
          </div>
        </div>

        <nav aria-label="Plagas y servicios" className="grid gap-8 sm:grid-cols-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-center lg:gap-12">
          {grupos.map((grupo) => (
            <div key={grupo.titulo}>
              <p className="etiqueta text-ceniza">{grupo.titulo}</p>
              <ul className="mt-3 columns-2 gap-6">
                {grupo.enlaces.map((e) => (
                  <li key={e.href} className="break-inside-avoid">
                    <Link
                      href={e.href}
                      className="inline-flex min-h-8 items-center text-[14px] leading-tight text-hueso-suave transition-colors hover:text-hueso"
                    >
                      {e.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex gap-3 lg:col-start-3 lg:row-span-2 lg:row-start-1">
          {contacto.instagram && (
            <a href={instagramLink()} {...externo} aria-label="Seguinos en Instagram" className={botonRed}>
              <IconInstagram width={24} height={24} />
            </a>
          )}
          {contacto.tiktok && (
            <a href={tiktokLink()} {...externo} aria-label="Seguinos en TikTok" className={botonRed}>
              <IconTikTok width={21} height={21} />
            </a>
          )}
        </div>

        {/* En móvil va al final; en desktop, debajo de la marca. */}
        <div className="flex flex-col gap-1 text-[13px] text-ceniza lg:col-start-1 lg:row-start-2">
          <p>
            © {anio} {footer.legal}
          </p>
          {contacto.habilitacion && <p>{contacto.habilitacion}</p>}
        </div>
      </div>
    </footer>
  );
}
