import Link from "next/link";
import { marca, nav } from "@/content";
import { MobileMenu } from "./MobileMenu";
import { BotonLlamar } from "./ui/Accion";
import { LogoMark } from "./ui/LogoMark";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-grafito bg-[rgba(7,7,7,0.86)] backdrop-blur-[8px]">
      <div className="contenedor flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Link href="/#inicio" aria-label={`${marca.nombre}, inicio`} className="rounded-full">
          <LogoMark size={52} />
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="py-3 text-[15px] font-medium text-hueso-suave transition-colors hover:text-hueso">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <BotonLlamar variante="rojo" ariaLabel="Llamanos por teléfono" className="px-5 max-[359px]:px-3.5">
            {/* En menos de 360px queda solo el ícono; el aria-label conserva el nombre accesible. */}
            <span className="max-[359px]:sr-only">Llamanos</span>
          </BotonLlamar>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
