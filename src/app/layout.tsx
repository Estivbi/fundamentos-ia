import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ShellWiki } from '@/components/ShellWiki';
import {
  construirIndiceBusqueda,
  todasLasGuias,
  todosLosExperimentos,
} from '@/lib/wiki/repositorio';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Fundamentos de la IA',
    template: '%s · Fundamentos de la IA',
  },
  description:
    'Enciclopedia técnica y cuaderno abierto de estudio e investigación en Inteligencia Artificial: matemáticas, deep learning, arquitecturas, física e IA y experimentos reproducibles.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const guias = todasLasGuias();
  const experimentos = todosLosExperimentos();
  const indiceBusqueda = construirIndiceBusqueda();

  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ShellWiki guias={guias} experimentos={experimentos} indiceBusqueda={indiceBusqueda}>
          {children}
        </ShellWiki>
      </body>
    </html>
  );
}
