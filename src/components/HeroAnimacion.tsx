"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { heroPlagas, heroTurnoSegundos, tramaPlaga } from "@/content";
import { Trama } from "./ui/Trama";

/**
 * Animación decorativa del hero: una plaga por turno se acerca a "JACK BLACK",
 * huele, la onda roja la espanta y huye. Cada cambio de turno vuelve a montar
 * la plaga y las ondas (key), así la animación CSS arranca de cero.
 * El turno cambia cuando termina la animación de la plaga, no con un timer: el CSS arranca
 * antes de que cargue el JavaScript, y un timer dejaba el hero vacío durante esa diferencia.
 * Con "reducir movimiento" el CSS oculta todo.
 */
export function HeroAnimacion() {
  const [turno, setTurno] = useState(0);

  const plagaRef = useRef<HTMLSpanElement>(null);

  // Si la primera plaga terminó antes de que cargara el JavaScript, su animationend ya se perdió.
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const termino = plagaRef.current?.getAnimations().some((a) => a.playState === "finished");
      if (termino) setTurno((t) => (t === 0 ? 1 : t));
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const p = heroPlagas[turno % heroPlagas.length];
  const duracion = { "--turno": `${heroTurnoSegundos}s` } as CSSProperties;

  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-[46%] h-0" style={duracion}>
      <span key={`onda-a-${turno}`} className="hero-onda" />
      <span key={`onda-b-${turno}`} className="hero-onda" style={{ "--delay": "0.25s" } as CSSProperties} />
      <span
        key={`plaga-${turno}`}
        ref={plagaRef}
        onAnimationEnd={() => setTurno((t) => t + 1)}
        className={`hero-plaga hero-plaga--${p.modo}`}
        style={
          {
            "--a": `${p.a ?? 0}deg`,
            "--borde": p.borde,
            "--size": `${p.size}px`,
          } as CSSProperties
        }
      >
        <Trama src={tramaPlaga(p.plaga)} color="var(--color-rojo)" />
      </span>
    </div>
  );
}
