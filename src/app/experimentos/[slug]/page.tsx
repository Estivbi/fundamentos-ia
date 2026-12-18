import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VistaDocumento } from '@/components/VistaDocumento';
import { cargarGlosario, obtenerDocumento, todosLosExperimentos } from '@/lib/wiki/repositorio';

export const dynamicParams = false;

export function generateStaticParams() {
  return todosLosExperimentos().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const res = await obtenerDocumento('experimentos', slug);
  if (!res) return {};
  return {
    title: res.documento.titulo,
    description: res.documento.resumen,
  };
}

export default async function PaginaExperimento({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await obtenerDocumento('experimentos', slug);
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
