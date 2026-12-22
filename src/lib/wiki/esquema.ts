import { z } from 'zod';

const FECHA_ISO = /^\d{4}-\d{2}-\d{2}$/;

export const esquemaFuente = z.object({
  titulo: z.string().min(3),
  autores: z.string().min(2),
  anio: z.number().int().min(1600).max(2100),
  url: z.url(),
  tipo: z.enum(['arxiv', 'doi', 'libro', 'repo', 'web']),
});

export const esquemaDocumento = z.object({
  titulo: z.string().min(3),
  orden: z.number().int().min(0).default(99),
  nivel: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  resumen: z.string().min(20).max(360),
  actualizado: z.string().regex(FECHA_ISO, 'Usa formato YYYY-MM-DD'),
  prerrequisitos: z.array(z.string()).default([]),
  conceptosClave: z.array(z.string()).default([]),
  fuentes: z.array(esquemaFuente).min(1, 'Todo documento debe citar al menos una fuente primaria'),
  preguntasDebate: z.array(z.string()).default([]),
});

export const esquemaTerminoGlosario = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  termino: z.string().min(2),
  area: z.string().min(2),
  definicion: z.string().min(15),
  guiaSlug: z.string().min(2),
});

export const esquemaPaper = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  autores: z.string().min(2),
  anio: z.number().int().min(1950).max(2100),
  area: z.string().min(2),
  estado: z.enum(['leido', 'en-lectura', 'pendiente']),
  url: z.url(),
  pregunta: z.string().min(10),
  hallazgo: z.string().min(10),
  limites: z.string().min(10),
});

export type Fuente = z.infer<typeof esquemaFuente>;
export type FrontmatterDocumento = z.infer<typeof esquemaDocumento>;
export type TerminoGlosario = z.infer<typeof esquemaTerminoGlosario>;
export type PaperRegistrado = z.infer<typeof esquemaPaper>;

export interface ElementoToc {
  id: string;
  texto: string;
  nivel: 2 | 3;
}

export interface ResumenDocumento {
  slug: string;
  tipo: 'guia' | 'experimento';
  titulo: string;
  orden: number;
  nivel: 1 | 2 | 3;
  resumen: string;
  actualizado: string;
  conceptosClave: string[];
  totalFuentes: number;
  tiempoLecturaMin: number;
}

export interface DocumentoCompleto extends FrontmatterDocumento {
  slug: string;
  tipo: 'guia' | 'experimento';
  tiempoLecturaMin: number;
  html: string;
  toc: ElementoToc[];
}

export interface ItemBusqueda {
  id: string;
  titulo: string;
  subtitulo: string;
  categoria: 'Capítulo' | 'Glosario' | 'Paper' | 'Benchmark';
  href: string;
}
