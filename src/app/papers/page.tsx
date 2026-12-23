import type { Metadata } from 'next';
import { VistaPapers } from '@/components/VistaPapers';
import { obtenerRadarHuggingFace } from '@/lib/wiki/huggingface';

export const revalidate = 86_400;

export const metadata: Metadata = {
  title: 'Radar de Papers (Hugging Face)',
  description:
    'Papers de IA más votados del día obtenidos automáticamente desde Hugging Face Daily Papers.',
};

export default async function PaginaPapers() {
  const papers = await obtenerRadarHuggingFace();
  return <VistaPapers papers={papers} />;
}
