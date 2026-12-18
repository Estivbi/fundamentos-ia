'use client';

import { useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';

interface PropiedadesDebate {
  preguntas: string[];
}

export function DebateGiscus({ preguntas }: PropiedadesDebate) {
  const contenedor = useRef<HTMLDivElement>(null);
  const repo = process.env.NEXT_PUBLIC_GISCUS_REPO?.trim() ?? '';
  const repoId = process.env.NEXT_PUBLIC_GISCUS_REPO_ID?.trim() ?? '';
  const categoria = process.env.NEXT_PUBLIC_GISCUS_CATEGORY?.trim() ?? '';
  const categoriaId = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID?.trim() ?? '';
  const activo = Boolean(repo && repoId && categoria && categoriaId);

  useEffect(() => {
    if (!activo || !contenedor.current) return;
    const nodo = contenedor.current;
    nodo.innerHTML = '';

    const oscuro = document.documentElement.classList.contains('dark');
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', repo);
    script.setAttribute('data-repo-id', repoId);
    script.setAttribute('data-category', categoria);
    script.setAttribute('data-category-id', categoriaId);
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', oscuro ? 'dark_dimmed' : 'light');
    script.setAttribute('data-lang', 'es');
    nodo.appendChild(script);

    return () => {
      nodo.innerHTML = '';
    };
  }, [activo, repo, repoId, categoria, categoriaId]);

  return (
    <section
      aria-labelledby="debate-abierto"
      className="mt-12 rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-6"
    >
      <div className="flex items-center gap-2">
        <MessageSquare className="h-4 w-4 text-[var(--acento)]" />
        <h2 id="debate-abierto" className="text-base font-semibold text-[var(--texto)]">
          Debate y contraste comunitario
        </h2>
      </div>

      {preguntas.length > 0 && (
        <ul className="mt-3 space-y-2 text-sm text-[var(--texto)]">
          {preguntas.map((pregunta) => (
            <li key={pregunta} className="flex gap-2">
              <span aria-hidden="true" className="text-[var(--acento)]">
                •
              </span>
              <span>{pregunta}</span>
            </li>
          ))}
        </ul>
      )}

      {activo ? (
        <div ref={contenedor} className="mt-5 border-t border-[var(--borde)] pt-5" />
      ) : (
        <p className="mt-4 border-t border-[var(--borde)] pt-4 text-xs text-[var(--texto-suave)]">
          Los comentarios incrustados con GitHub Discussions (Giscus) se activarán automáticamente
          al configurar <code>NEXT_PUBLIC_GISCUS_*</code> en las variables de entorno.
        </p>
      )}
    </section>
  );
}
