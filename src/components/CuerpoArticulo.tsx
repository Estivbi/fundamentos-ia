'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { TerminoGlosario } from '@/lib/wiki/esquema';

interface TooltipActivo {
  termino: TerminoGlosario;
  x: number;
  y: number;
}

interface PropiedadesCuerpo {
  html: string;
  glosario: TerminoGlosario[];
}

/**
 * Renderiza el HTML de la lección y convierte cualquier enlace `/glosario#<id>`
 * en un tooltip interactivo al pasar el ratón o hacer clic, sin sacar al lector de la página.
 */
export function CuerpoArticulo({ html, glosario }: PropiedadesCuerpo) {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const ocultarTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activo, setActivo] = useState<TooltipActivo | null>(null);

  useEffect(() => {
    const nodo = contenedorRef.current;
    if (!nodo) return;

    const mapa = new Map(glosario.map((t) => [t.id, t]));
    const enlaces = nodo.querySelectorAll<HTMLAnchorElement>('a[href^="/glosario#"]');

    const cancelarOcultado = () => {
      if (ocultarTimer.current) {
        clearTimeout(ocultarTimer.current);
        ocultarTimer.current = null;
      }
    };

    const programarOcultado = () => {
      cancelarOcultado();
      ocultarTimer.current = setTimeout(() => setActivo(null), 180);
    };

    const mostrarPara = (enlace: HTMLAnchorElement, termino: TerminoGlosario) => {
      cancelarOcultado();
      const rect = enlace.getBoundingClientRect();
      const contRect = nodo.getBoundingClientRect();
      const centroX = rect.left - contRect.left + rect.width / 2;
      const clampedX = Math.max(150, Math.min(centroX, contRect.width - 150));
      setActivo({
        termino,
        x: clampedX,
        y: rect.bottom - contRect.top + 8,
      });
    };

    const limpiadores: (() => void)[] = [];

    enlaces.forEach((enlace) => {
      const id = enlace.getAttribute('href')?.split('#')[1];
      if (!id) return;
      const termino = mapa.get(id);
      if (!termino) return;

      enlace.classList.add('termino-glosario');

      const alEntrar = () => mostrarPara(enlace, termino);
      const alSalir = () => programarOcultado();
      const alClic = (e: MouseEvent) => {
        e.preventDefault();
        mostrarPara(enlace, termino);
      };

      enlace.addEventListener('mouseenter', alEntrar);
      enlace.addEventListener('focus', alEntrar);
      enlace.addEventListener('mouseleave', alSalir);
      enlace.addEventListener('blur', alSalir);
      enlace.addEventListener('click', alClic);

      limpiadores.push(() => {
        enlace.removeEventListener('mouseenter', alEntrar);
        enlace.removeEventListener('focus', alEntrar);
        enlace.removeEventListener('mouseleave', alSalir);
        enlace.removeEventListener('blur', alSalir);
        enlace.removeEventListener('click', alClic);
      });
    });

    const alCerrarFuera = (e: MouseEvent) => {
      if (e.target instanceof Node && !nodo.contains(e.target)) {
        setActivo(null);
      }
    };
    document.addEventListener('click', alCerrarFuera);

    return () => {
      cancelarOcultado();
      limpiadores.forEach((fn) => fn());
      document.removeEventListener('click', alCerrarFuera);
    };
  }, [html, glosario]);

  return (
    <div ref={contenedorRef} className="relative">
      <div
        className="prose wiki-prose mt-8 max-w-none leading-relaxed"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {activo && (
        <div
          role="tooltip"
          onMouseEnter={() => {
            if (ocultarTimer.current) {
              clearTimeout(ocultarTimer.current);
              ocultarTimer.current = null;
            }
          }}
          onMouseLeave={() => setActivo(null)}
          style={{ left: `${activo.x}px`, top: `${activo.y}px` }}
          className="absolute z-40 w-76 -translate-x-1/2 rounded-xl border border-[var(--borde)] bg-[var(--fondo)] p-4 shadow-xl"
        >
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-[var(--texto)]">
              {activo.termino.termino}
            </span>
            <span className="rounded-full border border-[var(--borde)] bg-[var(--superficie)] px-2 py-0.5 text-[10px] font-medium text-[var(--texto-suave)]">
              {activo.termino.area}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--texto-suave)]">
            {activo.termino.definicion}
          </p>
          <div className="mt-2.5 flex justify-end border-t border-[var(--borde)] pt-2">
            <Link
              href={`/glosario#${activo.termino.id}`}
              className="text-[11px] font-medium text-[var(--acento)] hover:underline"
            >
              Abrir en el glosario →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
