import { hero } from "@/content";
import { HeroAnimacion } from "./HeroAnimacion";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden border-b border-grafito md:min-h-[min(calc(100svh-var(--nav-h)),52rem)]"
    >
      {/* Fondo de puntos y animación: decorativos */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="puntos absolute inset-0" />
        <HeroAnimacion />
      </div>

      <div className="contenedor flex flex-col items-center py-14 text-center md:py-20">
        <p className="etiqueta text-ceniza">{hero.etiqueta}</p>

        <h1
          id="hero-titulo"
          className="titulo mt-6 text-[clamp(3.25rem,17vw,13rem)] [text-shadow:0_4px_40px_rgba(7,7,7,0.9),0_0_12px_rgba(7,7,7,0.8)]"
        >
          {/* Marca gigante en hueso; eslogan en rojo, más chico y en una línea. */}
          <span className="block text-hueso">{hero.titulo[0]}</span>
          <span className="mt-2 block text-[clamp(1.9rem,9.5vw,6.5rem)] text-rojo">{hero.titulo[1]}</span>
        </h1>

        <p className="mt-7 max-w-136 text-[17px] leading-[1.7] text-hueso-suave [text-shadow:0_2px_16px_rgba(7,7,7,0.95)] md:text-lg">
          {hero.bajada}
        </p>

        <p className="etiqueta mt-9 flex items-center gap-2.5 text-ceniza">
          <span aria-hidden="true" className="titila size-2 rounded-full bg-rojo" />
          {hero.guardia}
        </p>
      </div>
    </section>
  );
}
