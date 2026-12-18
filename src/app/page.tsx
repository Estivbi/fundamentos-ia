import Link from 'next/link';
import { BookOpen, BookText, FileText, FlaskConical } from 'lucide-react';
import {
  cargarGlosario,
  cargarPapers,
  todasLasGuias,
  todosLosExperimentos,
} from '@/lib/wiki/repositorio';

export default function PortadaWiki() {
  const guias = todasLasGuias();
  const glosario = cargarGlosario();
  const papers = cargarPapers();
  const experimentos = todosLosExperimentos();

  return (
    <div className="mx-auto max-w-4xl">
      <header className="border-b border-[var(--borde)] pb-8">
        <p className="text-xs font-semibold tracking-wider text-[var(--acento)] uppercase">
          Enciclopedia técnica y cuaderno de investigación
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--texto)] sm:text-4xl">
          Fundamentos de la IA
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--texto-suave)]">
          Base de conocimiento estructurada para estudiar inteligencia artificial desde primeros
          principios, contrastar fuentes primarias y documentar experimentos reproducibles.
        </p>
      </header>

      {/* Índice principal de las 4 Guías Maestras */}
      <section aria-labelledby="indice-guias" className="mt-8">
        <div className="flex items-center justify-between">
          <h2 id="indice-guias" className="text-lg font-semibold text-[var(--texto)]">
            Guías maestras
          </h2>
          <span className="text-xs text-[var(--texto-suave)] tabular-nums">
            {guias.length} capítulos vivos
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {guias.map((guia) => (
            <Link
              key={guia.slug}
              href={`/guias/${guia.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5 transition-colors hover:border-[var(--acento)]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[var(--texto-suave)]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--acento)]">
                    <BookOpen className="h-3.5 w-3.5" />
                    Capítulo {guia.orden}
                  </span>
                  <span className="tabular-nums">{guia.tiempoLecturaMin} min</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-[var(--texto)] group-hover:text-[var(--acento)]">
                  {guia.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--texto-suave)]">
                  {guia.resumen}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--borde)] pt-3 text-xs text-[var(--texto-suave)] tabular-nums">
                {guia.totalFuentes} fuentes primarias · Revisado {guia.actualizado}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Referencia e Investigación */}
      <section aria-labelledby="referencia-investigacion" className="mt-10">
        <h2 id="referencia-investigacion" className="text-lg font-semibold text-[var(--texto)]">
          Referencia e investigación
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/glosario"
            className="rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5 transition-colors hover:border-[var(--acento)]"
          >
            <BookText className="h-5 w-5 text-[var(--acento)]" />
            <h3 className="mt-3 text-sm font-semibold text-[var(--texto)]">Glosario único</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--texto-suave)]">
              {glosario.length} definiciones técnicas centralizadas y enlazadas desde las guías.
            </p>
          </Link>

          <Link
            href="/papers"
            className="rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5 transition-colors hover:border-[var(--acento)]"
          >
            <FileText className="h-5 w-5 text-[var(--acento)]" />
            <h3 className="mt-3 text-sm font-semibold text-[var(--texto)]">Biblioteca de Papers</h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--texto-suave)]">
              {papers.length} artículos científicos con pregunta, hallazgo y límites documentados.
            </p>
          </Link>

          {experimentos[0] && (
            <Link
              href={`/experimentos/${experimentos[0].slug}`}
              className="rounded-xl border border-[var(--borde)] bg-[var(--superficie)] p-5 transition-colors hover:border-[var(--acento)]"
            >
              <FlaskConical className="h-5 w-5 text-[var(--acento)]" />
              <h3 className="mt-3 text-sm font-semibold text-[var(--texto)]">Mis Experimentos</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--texto-suave)]">
                {experimentos.length} protocolo reproducible listo para benchmarks y publicación.
              </p>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
