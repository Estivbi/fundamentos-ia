import { describe, expect, it } from 'vitest';
import { esquemaDocumento } from '@/lib/wiki/esquema';
import { extraerToc, slugificar } from '@/lib/wiki/markdown';
import {
  cargarGlosario,
  cargarPapers,
  construirIndiceBusqueda,
  obtenerDocumento,
  todasLasGuias,
  todosLosExperimentos,
} from '@/lib/wiki/repositorio';

describe('Motor de Fundamentos de la IA', () => {
  it('slugifica encabezados con tildes y signos', () => {
    expect(slugificar('1. Álgebra lineal: ¿qué mide el producto escalar?')).toBe(
      '1-algebra-lineal-que-mide-el-producto-escalar',
    );
  });

  it('extrae encabezados H2 y H3 ignorando código', () => {
    const md = '## Introducción\n```python\n## comentario\n```\n### Fórmula';
    expect(extraerToc(md)).toEqual([
      { id: 'introduccion', texto: 'Introducción', nivel: 2 },
      { id: 'formula', texto: 'Fórmula', nivel: 3 },
    ]);
  });

  it('rechaza documentos sin fuentes primarias verificadas', () => {
    const resultado = esquemaDocumento.safeParse({
      titulo: 'Guía sin fuentes',
      nivel: 1,
      resumen: 'Resumen suficientemente largo para la validación.',
      actualizado: '2026-12-02',
      fuentes: [],
    });
    expect(resultado.success).toBe(false);
  });

  it('carga las guías, glosario, papers y experimentos sin errores', () => {
    const guias = todasLasGuias();
    const glosario = cargarGlosario();
    const papers = cargarPapers();
    const experimentos = todosLosExperimentos();

    expect(guias.length).toBeGreaterThanOrEqual(4);
    expect(glosario.length).toBeGreaterThanOrEqual(8);
    expect(papers.length).toBeGreaterThanOrEqual(5);
    expect(experimentos.length).toBeGreaterThanOrEqual(1);

    const slugsGuias = new Set(guias.map((g) => g.slug));
    for (const termino of glosario) {
      expect(slugsGuias.has(termino.guiaSlug), `Guía inexistente: ${termino.guiaSlug}`).toBe(true);
    }
  });

  it('renderiza KaTeX y construye índice de búsqueda unificado', async () => {
    const res = await obtenerDocumento('guias', 'matematicas');
    expect(res).not.toBeNull();
    expect(res!.documento.html).toContain('katex');
    expect(res!.documento.toc.length).toBeGreaterThan(0);

    const indice = construirIndiceBusqueda();
    expect(indice.some((i) => i.categoria === 'Capítulo')).toBe(true);
    expect(indice.some((i) => i.categoria === 'Glosario')).toBe(true);
    expect(indice.some((i) => i.categoria === 'Paper')).toBe(true);
    expect(indice.some((i) => i.categoria === 'Benchmark')).toBe(true);
  });
});
