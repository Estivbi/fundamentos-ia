import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VistaDocumento } from '@/components/VistaDocumento';
import { cargarGlosario, obtenerDocumento, todasLasGuias } from '@/lib/wiki/repositorio';

export const dynamicParams = false;

export function generateStaticParams() {
  return todasLasGuias().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await obtenerDocumento('guias', slug);
  if (!res) return {};
  return {
    title: res.documento.titulo,
    description: res.documento.resumen,
  };
}

export default async function PaginaGuia({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await obtenerDocumento('guias', slug);
  if (!res) notFound();
  const glosario = cargarGlosario();
  return (
    <VistaDocumento
      documento={res.documento}
      prerrequisitos={res.prerrequisitosResueltos}
      glosario={glosario}
    />
  );
}
