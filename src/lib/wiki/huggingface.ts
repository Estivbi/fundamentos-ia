import { z } from 'zod';

export interface PaperHuggingFace {
  id: string;
  titulo: string;
  resumen: string;
  autores: string[];
  votos: number;
  fecha: string;
  urlHuggingFace: string;
  urlArxiv: string;
}

const esquemaItemHF = z.object({
  publishedAt: z.string().optional(),
  paper: z.object({
    id: z.string(),
    title: z.string(),
    summary: z.string().optional().default(''),
    upvotes: z.number().optional().default(0),
    authors: z
      .array(
        z.object({
          name: z.string(),
        }),
      )
      .optional()
      .default([]),
  }),
});

const ENDPOINT_DAILY_PAPERS = 'https://huggingface.co/api/daily_papers';

/**
 * Obtiene los papers destacados del día desde la API pública de Hugging Face.
 * Cachea 24 h en Next.js y degrada de forma segura devolviendo [] si no hay red.
 */
export async function obtenerRadarHuggingFace(limite = 18): Promise<PaperHuggingFace[]> {
  try {
    const respuesta = await fetch(ENDPOINT_DAILY_PAPERS, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(8_000),
    });
    if (!respuesta.ok) return [];

    const crudo: unknown = await respuesta.json();
    const lista = z.array(esquemaItemHF).safeParse(crudo);
    if (!lista.success) return [];

    return lista.data
      .map<PaperHuggingFace>((item) => ({
        id: item.paper.id,
        titulo: item.paper.title.trim(),
        resumen: item.paper.summary.replace(/\s+/g, ' ').trim(),
        autores: item.paper.authors.map((a) => a.name).slice(0, 4),
        votos: item.paper.upvotes,
        fecha: item.publishedAt ? item.publishedAt.slice(0, 10) : '',
        urlHuggingFace: `https://huggingface.co/papers/${item.paper.id}`,
        urlArxiv: `https://arxiv.org/abs/${item.paper.id}`,
      }))
      .sort((a, b) => b.votos - a.votos)
      .slice(0, limite);
  } catch {
    return [];
  }
}
