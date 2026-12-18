'use client';

import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { PaperRegistrado } from '@/lib/wiki/esquema';

const ETIQUETA_ESTADO: Record<PaperRegistrado['estado'], string> = {
  leido: 'Leído',
  'en-lectura': 'En lectura',
  pendiente: 'En cola',
};

export function VistaPapers({ papers }: { papers: PaperRegistrado[] }) {
  const [estadoFiltro, setEstadoFiltro] = useState<'todos' | PaperRegistrado['estado']>('todos');

  const filtrados = useMemo(
    () => (estadoFiltro === 'todos' ? papers : papers.filter((p) => p.estado === estadoFiltro)),
    [papers, estadoFiltro],
  );

  return (
    <div className="mx-auto max-w-4xl">
      <header className="border-b border-[var(--borde)] pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--texto)]">
          Biblioteca de Papers
        </h1>
        <p className="mt-2 text-sm text-[var(--texto-suave)]">
          Registro estructurado de literatura científica: qué pregunta responde cada paper, su
          hallazgo principal y los límites que admite.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {(['todos', 'leido', 'en-lectura', 'pendiente'] as const).map((estado) => (
            <button
              key={estado}
              type="button"
              onClick={() => setEstadoFiltro(estado)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                estadoFiltro === estado
                  ? 'border-[var(--acento)] bg-[var(--acento-suave)] text-[var(--acento)]'
                  : 'border-[var(--borde)] bg-[var(--fondo)] text-[var(--texto-suave)] hover:text-[var(--texto)]'
              }`}
            >
              {estado === 'todos' ? `Todos (${papers.length})` : ETIQUETA_ESTADO[estado]}
            </button>
          ))}
        </div>
      </header>

      <ul className="mt-6 space-y-4">
        {filtrados.map((paper) => (
          <li
            key={paper.id}
            id={paper.id}
            className="scroll-mt-20 rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--acento)] hover:underline"
                >
                  <span>{paper.titulo}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
                <p className="mt-1 text-xs text-[var(--texto-suave)]">
                  {paper.autores} · <span className="tabular-nums">{paper.anio}</span> ·{' '}
                  {paper.area}
                </p>
              </div>
              <span className="rounded-full border border-[var(--borde)] bg-[var(--fondo)] px-2.5 py-0.5 text-xs font-medium text-[var(--texto)]">
                {ETIQUETA_ESTADO[paper.estado]}
              </span>
            </div>

            <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--borde)] pt-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold text-[var(--texto-suave)] uppercase">
                  Pregunta
                </dt>
                <dd className="mt-1 text-[var(--texto)]">{paper.pregunta}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--texto-suave)] uppercase">
                  Hallazgo
                </dt>
                <dd className="mt-1 text-[var(--texto)]">{paper.hallazgo}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[var(--texto-suave)] uppercase">
                  Límites
                </dt>
                <dd className="mt-1 text-[var(--texto)]">{paper.limites}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
