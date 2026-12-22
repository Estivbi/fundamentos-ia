import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { ShellWiki } from '@/components/ShellWiki';
import {
  construirIndiceBusqueda,
  todasLasGuias,
  todosLosExperimentos,
} from '@/lib/wiki/repositorio';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const URL_SITIO = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://ia.stibios.com';

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: {
    default: 'Fundamentos de la IA · Stibios',
    template: '%s · Fundamentos de la IA',
  },
  description:
    'Enciclopedia técnica y cuaderno abierto de estudio e investigación en Inteligencia Artificial de Stibios: matemáticas, deep learning, LLMs, física e IA y experimentos reproducibles.',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Fundamentos de la IA · Stibios',
    title: 'Fundamentos de la IA · Stibios',
    description:
      'Aprende Inteligencia Artificial desde primeros principios con fuentes primarias verificadas, glosario interactivo y experimentos reproducibles.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const guias = todasLasGuias();
  const experimentos = todosLosExperimentos();
  const indiceBusqueda = construirIndiceBusqueda();

  return (
    <html
      lang="es"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ShellWiki guias={guias} experimentos={experimentos} indiceBusqueda={indiceBusqueda}>
          {children}
        </ShellWiki>
      </body>
    </html>
  );
}
