import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import {
  esquemaDocumento,
  esquemaPaper,
  esquemaTerminoGlosario,
  type DocumentoCompleto,
  type FrontmatterDocumento,
  type ItemBusqueda,
  type PaperRegistrado,
  type ResumenDocumento,
  type TerminoGlosario,
} from './esquema';
import { renderizarMarkdown } from './markdown';

const CARPETA_CONTENIDO = join(process.cwd(), 'content');

interface RegistroCrudo {
  slug: string;
  tipo: 'guia' | 'experimento';
  datos: FrontmatterDocumento;
  cuerpo: string;
  tiempoLecturaMin: number;
}

function calcularLecturaMin(cuerpo: string): number {
  const palabras = cuerpo.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(palabras / 190));
}

function leerColeccion(subcarpeta: 'guias' | 'experimentos'): RegistroCrudo[] {
  const carpeta = join(CARPETA_CONTENIDO, subcarpeta);
  const tipo: 'guia' | 'experimento' = subcarpeta === 'guias' ? 'guia' : 'experimento';
  const archivos = readdirSync(carpeta)
    .filter((nombre) => nombre.endsWith('.md'))
    .sort();

  return archivos
    .map((nombre) => {
      const slug = basename(nombre, '.md');
      const crudo = readFileSync(join(carpeta, nombre), 'utf8');
      const { data, content } = matter(crudo);
      const datos = esquemaDocumento.parse(data);
      return {
        slug,
        tipo,
        datos,
        cuerpo: content,
        tiempoLecturaMin: calcularLecturaMin(content),
      };
    })
    .sort((a, b) => a.datos.orden - b.datos.orden || a.datos.titulo.localeCompare(b.datos.titulo));
}

function aResumen(r: RegistroCrudo): ResumenDocumento {
  return {
    slug: r.slug,
    tipo: r.tipo,
    titulo: r.datos.titulo,
    orden: r.datos.orden,
    nivel: r.datos.nivel,
    resumen: r.datos.resumen,
    actualizado: r.datos.actualizado,
    conceptosClave: r.datos.conceptosClave,
    totalFuentes: r.datos.fuentes.length,
    tiempoLecturaMin: r.tiempoLecturaMin,
  };
}

export function todasLasGuias(): ResumenDocumento[] {
  return leerColeccion('guias').map(aResumen);
}

export function todosLosExperimentos(): ResumenDocumento[] {
  return leerColeccion('experimentos').map(aResumen);
}

export async function obtenerDocumento(
  subcarpeta: 'guias' | 'experimentos',
  slug: string,
): Promise<{
  documento: DocumentoCompleto;
  prerrequisitosResueltos: ResumenDocumento[];
} | null> {
  const coleccion = leerColeccion(subcarpeta);
  const objetivo = coleccion.find((r) => r.slug === slug);
  if (!objetivo) return null;

  const todasGuias = todasLasGuias();
  const guiaPorSlug = new Map(todasGuias.map((g) => [g.slug, g]));
  const { html, toc } = await renderizarMarkdown(objetivo.cuerpo);

  const documento: DocumentoCompleto = {
    ...objetivo.datos,
    slug: objetivo.slug,
    tipo: objetivo.tipo,
    tiempoLecturaMin: objetivo.tiempoLecturaMin,
    html,
    toc,
  };

  const prerrequisitosResueltos = objetivo.datos.prerrequisitos
    .map((s) => guiaPorSlug.get(s))
    .filter((x): x is ResumenDocumento => Boolean(x));

  return { documento, prerrequisitosResueltos };
}

export function cargarGlosario(): TerminoGlosario[] {
  const ruta = join(CARPETA_CONTENIDO, 'glosario.json');
  const crudo = JSON.parse(readFileSync(ruta, 'utf8')) as unknown;
  return z
    .array(esquemaTerminoGlosario)
    .parse(crudo)
    .sort((a, b) => a.termino.localeCompare(b.termino, 'es'));
}

export function cargarPapers(): PaperRegistrado[] {
  const ruta = join(CARPETA_CONTENIDO, 'papers.json');
  const crudo = JSON.parse(readFileSync(ruta, 'utf8')) as unknown;
  return z
    .array(esquemaPaper)
    .parse(crudo)
    .sort((a, b) => b.anio - a.anio || a.titulo.localeCompare(b.titulo));
}

export function construirIndiceBusqueda(): ItemBusqueda[] {
  const guias = todasLasGuias().map<ItemBusqueda>((g) => ({
    id: `guia-${g.slug}`,
    titulo: g.titulo,
    subtitulo: g.resumen,
    categoria: 'Capítulo',
    href: `/guias/${g.slug}`,
  }));

  const experimentos = todosLosExperimentos().map<ItemBusqueda>((e) => ({
    id: `exp-${e.slug}`,
    titulo: e.titulo,
    subtitulo: e.resumen,
    categoria: 'Benchmark',
    href: `/experimentos/${e.slug}`,
  }));

  const glosario = cargarGlosario().map<ItemBusqueda>((t) => ({
    id: `glos-${t.id}`,
    titulo: t.termino,
    subtitulo: t.definicion,
    categoria: 'Glosario',
    href: `/glosario#${t.id}`,
  }));

  const papers = cargarPapers().map<ItemBusqueda>((p) => ({
    id: `paper-${p.id}`,
    titulo: `${p.titulo} (${p.anio})`,
    subtitulo: `${p.autores} · ${p.hallazgo}`,
    categoria: 'Paper',
    href: `/papers#${p.id}`,
  }));

  return [...guias, ...experimentos, ...glosario, ...papers];
}
