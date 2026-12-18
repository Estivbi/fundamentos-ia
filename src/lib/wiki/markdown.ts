import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { ElementoToc } from './esquema';

/** Convierte un título en un ancla estable (sin tildes ni caracteres especiales). */
export function slugificar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/** Extrae encabezados H2 y H3 del Markdown para construir la tabla de contenidos lateral. */
export function extraerToc(markdown: string): ElementoToc[] {
  const toc: ElementoToc[] = [];
  let enBloqueCodigo = false;
  for (const linea of markdown.split('\n')) {
    if (linea.trim().startsWith('```')) {
      enBloqueCodigo = !enBloqueCodigo;
      continue;
    }
    if (enBloqueCodigo) continue;
    const match = /^(#{2,3})\s+(.+)$/.exec(linea.trim());
    if (!match) continue;
    const nivel = match[1]!.length as 2 | 3;
    const texto = match[2]!.replace(/[`*_[\]$\\]/g, '').trim();
    toc.push({ id: slugificar(texto), texto, nivel });
  }
  return toc;
}

/** Inserta atributos `id` en las etiquetas <h2> y <h3> del HTML generado. */
function inyectarIdsEnEncabezados(html: string): string {
  return html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, nivel: string, interno: string) => {
    const textoPlano = interno.replace(/<[^>]+>/g, '').trim();
    const id = slugificar(textoPlano);
    return `<h${nivel} id="${id}">${interno}</h${nivel}>`;
  });
}

export async function renderizarMarkdown(
  markdown: string,
): Promise<{ html: string; toc: ElementoToc[] }> {
  const toc = extraerToc(markdown);
  const archivo = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeKatex)
    .use(rehypeStringify)
    .process(markdown);

  const html = inyectarIdsEnEncabezados(String(archivo));
  return { html, toc };
}
