import type { MetadataRoute } from 'next';
import { todasLasGuias, todosLosExperimentos } from '@/lib/wiki/repositorio';

const BASE = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://ia.stibios.com').replace(
  /\/$/,
  '',
);

export default function sitemap(): MetadataRoute.Sitemap {
  const guias = todasLasGuias().map((g) => ({
    url: `${BASE}/guias/${g.slug}`,
    lastModified: g.actualizado,
  }));

  const experimentos = todosLosExperimentos().map((e) => ({
    url: `${BASE}/experimentos/${e.slug}`,
    lastModified: e.actualizado,
  }));

  return [
    { url: `${BASE}/` },
    { url: `${BASE}/glosario` },
    { url: `${BASE}/papers` },
    ...guias,
    ...experimentos,
  ];
}
