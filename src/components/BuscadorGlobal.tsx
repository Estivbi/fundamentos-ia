'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { ItemBusqueda } from '@/lib/wiki/esquema';

interface PropiedadesBuscador {
  items: ItemBusqueda[];
  abierto: boolean;
  alCerrar: () => void;
}

export function BuscadorGlobal({ items, abierto, alCerrar }: PropiedadesBuscador) {
  const [consulta, setConsulta] = useState('');
  const entradaRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const t = setTimeout(() => entradaRef.current?.focus(), 20);
    const alTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') alCerrar();
    };
    window.addEventListener('keydown', alTecla);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', alTecla);
    };
  }, [abierto, alCerrar]);

  const resultados = useMemo(() => {
    const q = consulta.trim().toLowerCase();
    if (!q) return items.slice(0, 8);
    return items
      .filter(
        (item) =>
          item.titulo.toLowerCase().includes(q) ||
          item.subtitulo.toLowerCase().includes(q) ||
          item.categoria.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [consulta, items]);

  if (!abierto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en Fundamentos de la IA"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-xs"
      onClick={alCerrar}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--borde)] bg-[var(--fondo)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--borde)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--texto-suave)]" />
          <input
            ref={entradaRef}
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Buscar capítulos, términos del glosario, papers o benchmarks..."
            className="w-full bg-transparent text-sm text-[var(--texto)] outline-none placeholder:text-[var(--texto-suave)]"
          />
          <button
            type="button"
            onClick={alCerrar}
            aria-label="Cerrar buscador"
            className="rounded-md p-1 text-[var(--texto-suave)] hover:bg-[var(--superficie)] hover:text-[var(--texto)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-96 divide-y divide-[var(--borde)] overflow-y-auto">
          {resultados.length === 0 ? (
            <li className="px-4 py-8 text-center text-sm text-[var(--texto-suave)]">
              No hay coincidencias para «{consulta}».
            </li>
          ) : (
            resultados.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => {
                    setConsulta('');
                    alCerrar();
                  }}
                  className="flex flex-col gap-1 px-4 py-3 transition-colors hover:bg-[var(--superficie)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--texto)]">{item.titulo}</span>
                    <span className="shrink-0 rounded-full border border-[var(--borde)] bg-[var(--superficie)] px-2 py-0.5 text-[11px] font-medium text-[var(--texto-suave)]">
                      {item.categoria}
                    </span>
                  </div>
                  <p className="line-clamp-1 text-xs text-[var(--texto-suave)]">{item.subtitulo}</p>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
