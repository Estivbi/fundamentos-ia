import type { Metadata } from 'next';
import { VistaPapers } from '@/components/VistaPapers';
import { cargarPapers } from '@/lib/wiki/repositorio';

export const metadata: Metadata = {
  title: 'Biblioteca de Papers',
  description: 'Registro crítico de literatura científica en IA con pregunta, hallazgo y límites.',
};

export default function PaginaPapers() {
  const papers = cargarPapers();
  return <VistaPapers papers={papers} />;
}
