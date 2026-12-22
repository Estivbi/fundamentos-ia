import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { DocumentoCompleto, ResumenDocumento, TerminoGlosario } from '@/lib/wiki/esquema';
import { CuerpoArticulo } from './CuerpoArticulo';
import { DebateGiscus } from './DebateGiscus';

const ETIQUETA_NIVEL: Record<1 | 2 | 3, string> = {
  1: 'Introductorio',
  2: 'Intermedio',
  3: 'Avanzado',
};

interface PropiedadesVistaDocumento {
  documento: DocumentoCompleto;
  prerrequisitos: ResumenDocumento[];
  glosario: TerminoGlosario[];
}

export function VistaDocumento({ documento, prerrequisitos, glosario }: PropiedadesVistaDocumento) {
  const esExperimento = documento.tipo === 'experimento';

  return (
    <div className="mx-auto flex max-w-5xl gap-10">
      {/* Columna central de lectura */}
      <article className="min-w-0 flex-1 max-w-3xl">
        <nav
          aria-label="Migas de pan"
          className="mb-4 flex items-center gap-2 text-xs text-[var(--texto-suave)]"
        >
          <Link href="/" className="hover:text-[var(--acento)]">
            Portada
          </Link>
          <span aria-hidden="true">/</span>
          <span>{esExperimento ? 'Benchmarks' : `Capítulo ${documento.orden}`}</span>
        </nav>

        <header className="border-b border-[var(--borde)] pb-6">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--texto)] sm:text-4xl">
            {documento.titulo}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--texto-suave)]">
            {documento.resumen}
          </p>

          {/* Infobox estilo enciclopedia */}
          <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-[var(--texto-suave)] uppercase">Nivel y lectura</dt>
              <dd className="mt-1 text-[var(--texto)]">
                {ETIQUETA_NIVEL[documento.nivel]} · {documento.tiempoLecturaMin} min
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--texto-suave)] uppercase">Última revisión</dt>
              <dd className="mt-1 tabular-nums text-[var(--texto)]">{documento.actualizado}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[var(--texto-suave)] uppercase">
                Fuentes primarias
              </dt>
              <dd className="mt-1 tabular-nums text-[var(--texto)]">
                {documento.fuentes.length} verificadas
              </dd>
            </div>

            {prerrequisitos.length > 0 && (
              <div className="border-t border-[var(--borde)] pt-3 sm:col-span-3">
                <dt className="font-semibold text-[var(--texto-suave)] uppercase">
                  Prerrequisitos
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  {prerrequisitos.map((pre) => (
                    <Link
                      key={pre.slug}
                      href={`/guias/${pre.slug}`}
                      className="rounded-md border border-[var(--borde)] bg-[var(--fondo)] px-2.5 py-1 text-xs font-medium text-[var(--acento)] hover:border-[var(--acento)]"
                    >
                      {pre.titulo}
                    </Link>
                  ))}
                </dd>
              </div>
            )}

            {documento.conceptosClave.length > 0 && (
              <div className="border-t border-[var(--borde)] pt-3 sm:col-span-3">
                <dt className="font-semibold text-[var(--texto-suave)] uppercase">
                  Conceptos clave
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-1.5">
                  {documento.conceptosClave.map((concepto) => (
                    <span
                      key={concepto}
                      className="rounded-md bg-[var(--fondo)] px-2 py-0.5 text-xs text-[var(--texto)] border border-[var(--borde)]"
                    >
                      {concepto}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </header>

        {/* Cuerpo Markdown + KaTeX con tooltips interactivos de glosario */}
        <CuerpoArticulo html={documento.html} glosario={glosario} />

        {/* Referencias numeradas */}
        <section
          aria-labelledby="referencias"
          className="mt-12 border-t border-[var(--borde)] pt-8"
        >
          <h2 id="referencias" className="text-lg font-semibold text-[var(--texto)]">
            Referencias y fuentes primarias
          </h2>
          <ol className="mt-4 space-y-3 text-sm">
            {documento.fuentes.map((fuente, indice) => (
              <li key={fuente.url} className="flex gap-3">
                <span className="shrink-0 font-mono text-xs text-[var(--texto-suave)] tabular-nums">
                  [{indice + 1}]
                </span>
                <div>
                  <a
                    href={fuente.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--acento)] hover:underline"
                  >
                    <span>{fuente.titulo}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <p className="text-xs text-[var(--texto-suave)]">
                    {fuente.autores} ({fuente.anio}) · {fuente.tipo.toUpperCase()}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <DebateGiscus preguntas={documento.preguntasDebate} />
      </article>

      {/* Columna derecha: Tabla de contenidos */}
      {documento.toc.length > 0 && (
        <aside className="sticky top-20 hidden h-fit w-56 shrink-0 xl:block">
          <p className="mb-3 text-[11px] font-semibold tracking-wider text-[var(--texto-suave)] uppercase">
            En esta página
          </p>
          <ul className="space-y-2 border-l border-[var(--borde)] pl-3 text-xs">
            {documento.toc.map((item) => (
              <li key={item.id} className={item.nivel === 3 ? 'pl-3' : undefined}>
                <a
                  href={`#${item.id}`}
                  className="block leading-snug text-[var(--texto-suave)] transition-colors hover:text-[var(--acento)]"
                >
                  {item.texto}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#referencias"
                className="block leading-snug text-[var(--texto-suave)] transition-colors hover:text-[var(--acento)]"
              >
                Referencias
              </a>
            </li>
            <li>
              <a
                href="#debate-abierto"
                className="block leading-snug text-[var(--texto-suave)] transition-colors hover:text-[var(--acento)]"
              >
                Debate
              </a>
            </li>
          </ul>
        </aside>
      )}
    </div>
  );
}
