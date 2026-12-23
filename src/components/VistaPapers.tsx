'use client';

import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Sparkles } from 'lucide-react';
import type { PaperHuggingFace } from '@/lib/wiki/huggingface';

export function VistaPapers({ papers }: { papers: PaperHuggingFace[] }) {
  const [consulta, setConsulta] = useState('');

  const filtrados = useMemo(() => {
    const q = consulta.trim().toLowerCase();
    if (!q) return papers;
    return papers.filter(
      (p) =>
        p.titulo.toLowerCase().includes(q) ||
        p.resumen.toLowerCase().includes(q) ||
        p.autores.some((a) => a.toLowerCase().includes(q)),
    );
  }, [papers, consulta]);

  return (
    <div className="mx-auto max-w-4xl">
      <header className="border-b border-[var(--borde)] pb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[var(--acento)] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Actualizado automáticamente cada 24 h
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--texto)]">
          Radar de Papers (Hugging Face)
        </h1>
        <p className="mt-2 text-sm text-[var(--texto-suave)]">
          Selección automática de los artículos de investigación más votados hoy en{' '}
          <a
            href="https://huggingface.co/papers"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--acento)] hover:underline"
          >
            Hugging Face Daily Papers
          </a>
          , con acceso directo al debate y al PDF original en arXiv.
        </p>

        <div className="relative mt-5">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--texto-suave)]" />
          <input
            type="search"
            value={consulta}
            onChange={(e) => setConsulta(e.target.value)}
            placeholder="Filtrar por tema (RAG, LoRA, agents, quantization, diffusion)..."
            className="w-full rounded-lg border border-[var(--borde)] bg-[var(--superficie)] py-2 pr-3 pl-9 text-sm text-[var(--texto)] outline-none focus:border-[var(--acento)]"
          />
        </div>
      </header>

      {filtrados.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-6 text-sm text-[var(--texto-suave)]">
          {papers.length === 0 ? (
            <p>
              No se pudo conectar ahora con la API pública de Hugging Face. Puedes consultar el
              radar directamente en{' '}
              <a
                href="https://huggingface.co/papers"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--acento)] hover:underline"
              >
                huggingface.co/papers
              </a>
              .
            </p>
          ) : (
            <p>No hay papers que coincidan con «{consulta}».</p>
          )}
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {filtrados.map((paper) => (
            <li
              key={paper.id}
              className="rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5 transition-colors hover:border-[var(--acento)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <a
                    href={paper.urlHuggingFace}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-1.5 text-base font-semibold text-[var(--texto)] hover:text-[var(--acento)]"
                  >
                    <span>{paper.titulo}</span>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[var(--acento)]" />
                  </a>
                  <p className="mt-1 text-xs text-[var(--texto-suave)]">
                    {paper.autores.join(', ')}
                    {paper.fecha ? ` · ${paper.fecha}` : ''} · arXiv:{paper.id}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--borde)] bg-[var(--fondo)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--acento)] tabular-nums">
                  ▲ {paper.votos}
                </span>
              </div>

              {paper.resumen && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--texto-suave)]">
                  {paper.resumen}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-4 border-t border-[var(--borde)] pt-3 text-xs font-medium">
                <a
                  href={paper.urlHuggingFace}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--acento)] hover:underline"
                >
                  Ver en Hugging Face ↗
                </a>
                <a
                  href={paper.urlArxiv}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--texto-suave)] hover:text-[var(--texto)] hover:underline"
                >
                  Leer en arXiv ↗
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
