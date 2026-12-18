import type { Metadata } from 'next';
import { VistaGlosario } from '@/components/VistaGlosario';
import { cargarGlosario } from '@/lib/wiki/repositorio';

export const metadata: Metadata = {
  title: 'Glosario técnico',
  description: 'Definiciones breves y rigurosas de los conceptos fundamentales de la IA.',
};

export default function PaginaGlosario() {
  const terminos = cargarGlosario();
  return <VistaGlosario terminos={terminos} />;
}
