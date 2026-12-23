import Link from "next/link";

export type Enlace = { nombre: string; href: string };

/** Fila de links internos en forma de píldora (a las páginas de plagas y servicios). */
export function Enlaces({ enlaces, className = "" }: { enlaces: Enlace[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {enlaces.map((e) => (
        <li key={e.href}>
          <Link
            href={e.href}
            className="inline-flex min-h-12 items-center rounded-full border border-grafito px-5 text-[15px] font-medium text-hueso transition-colors hover:border-rojo hover:text-rojo"
          >
            {e.nombre}
          </Link>
        </li>
      ))}
    </ul>
  );
}
