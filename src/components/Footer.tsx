import { cacheLife } from "next/cache";
import { contacto, footer } from "@/content";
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

  return (
    <footer className="pb-[env(safe-area-inset-bottom)]">
      <div className="contenedor flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <LogoMark size={64} />
          <div>
            <p className="titulo text-[28px]">
              <span className="block">{footer.marca}</span>
              <span className="block text-[20px] text-rojo">{footer.marcaRoja}</span>
            </p>
            <p className="etiqueta mt-1.5 text-ceniza">{footer.bajada}</p>
          </div>
        </div>

        <div className="flex gap-3">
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
      </div>

      <div className="border-t border-grafito">
        <div className="contenedor flex flex-col gap-3 py-6 text-[13px] text-ceniza sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anio} {footer.legal}
          </p>
          {contacto.habilitacion && <p>{contacto.habilitacion}</p>}
        </div>
      </div>
    </footer>
  );
}
