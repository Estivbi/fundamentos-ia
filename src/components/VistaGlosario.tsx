'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { TerminoGlosario } from '@/lib/wiki/esquema';

export function VistaGlosario({ terminos }: { terminos: TerminoGlosario[] }) {
  const [filtro, setFiltro] = useState('');
  const [areaActiva, setAreaActiva] = useState<string>('Todas');

  const areas = useMemo(
    () => ['Todas', ...Array.from(new Set(terminos.map((t) => t.area))).sort()],
    [terminos],
  );

  const filtrados = useMemo(() => {
    const q = filtro.trim().toLowerCase();
    return terminos.filter((t) => {
      const coincideArea = areaActiva === 'Todas' || t.area === areaActiva;
      const coincideTexto =
        !q ||
        t.termino.toLowerCase().includes(q) ||
        t.definicion.toLowerCase().includes(q) ||
        t.area.toLowerCase().includes(q);
      return coincideArea && coincideTexto;
    });
  }, [terminos, filtro, areaActiva]);

  return (
    <div className="mx-auto max-w-4xl">
      <header className="border-b border-[var(--borde)] pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--texto)]">Glosario técnico</h1>
        <p className="mt-2 text-sm text-[var(--texto-suave)]">
          Definiciones breves y rigurosas reunidas en un único índice para consultar al vuelo desde
          cualquier guía.
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--texto-suave)]" />
            <input
              type="search"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              placeholder="Filtrar por término o definición..."
              className="w-full rounded-lg border border-[var(--borde)] bg-[var(--superficie)] py-2 pr-3 pl-9 text-sm text-[var(--texto)] outline-none focus:border-[var(--acento)]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {areas.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => setAreaActiva(area)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  areaActiva === area
                    ? 'border-[var(--acento)] bg-[var(--acento-suave)] text-[var(--acento)]'
                    : 'border-[var(--borde)] bg-[var(--fondo)] text-[var(--texto-suave)] hover:text-[var(--texto)]'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>
      </header>

      <dl className="mt-6 divide-y divide-[var(--borde)]">
        {filtrados.map((item) => (
          <div key={item.id} id={item.id} className="scroll-mt-20 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <dt className="text-base font-semibold text-[var(--texto)]">{item.termino}</dt>
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-full border border-[var(--borde)] bg-[var(--superficie)] px-2.5 py-0.5 text-[var(--texto-suave)]">
                  {item.area}
                </span>
                <Link
                  href={`/guias/${item.guiaSlug}`}
                  className="font-medium text-[var(--acento)] hover:underline"
                >
                  Ver en guía →
                </Link>
              </div>
            </div>
            <dd className="mt-2 text-sm leading-relaxed text-[var(--texto-suave)]">
              {item.definicion}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
