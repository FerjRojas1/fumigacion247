import { tramaPlaga, type PlagaId } from "@/content";
import { Trama } from "./Trama";

/** Ícono de plaga en formato logo: anillo rojo + plaga en trama hueso. El tamaño se define con clases. */
export function PlagaRing({
  plaga,
  escala,
  className = "size-[180px] border-[6px]",
}: {
  plaga: PlagaId;
  escala: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full border-solid border-rojo ${className}`}
    >
      <Trama src={tramaPlaga(plaga)} size={`${escala * 100}%`} />
    </span>
  );
}
