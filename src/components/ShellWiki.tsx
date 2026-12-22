'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  BookText,
  FileText,
  FlaskConical,
  Home,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type { ItemBusqueda, ResumenDocumento } from '@/lib/wiki/esquema';
import { BuscadorGlobal } from './BuscadorGlobal';

const URL_STIBIOS = 'https://www.stibios.com';

interface PropiedadesShell {
  guias: ResumenDocumento[];
  experimentos: ResumenDocumento[];
  indiceBusqueda: ItemBusqueda[];
  children: ReactNode;
}

export function ShellWiki({ guias, experimentos, indiceBusqueda, children }: PropiedadesShell) {
  const ruta = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscadorAbierto, setBuscadorAbierto] = useState(false);
  const [oscuro, setOscuro] = useState(true);

  useEffect(() => {
    const guardado = window.localStorage.getItem('tema-wiki');
    const esOscuro = guardado !== 'light';
    document.documentElement.classList.toggle('dark', esOscuro);
    const frame = window.requestAnimationFrame(() => setOscuro(esOscuro));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const alAtajo = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBuscadorAbierto((v) => !v);
      }
    };
    window.addEventListener('keydown', alAtajo);
    return () => window.removeEventListener('keydown', alAtajo);
  }, []);

  function alternarTema() {
    const siguiente = !oscuro;
    setOscuro(siguiente);
    document.documentElement.classList.toggle('dark', siguiente);
    window.localStorage.setItem('tema-wiki', siguiente ? 'dark' : 'light');
  }

  const enlaceClase = (activo: boolean) =>
    `flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
      activo
        ? 'bg-[var(--acento-suave)] font-medium text-[var(--acento)]'
        : 'text-[var(--texto-suave)] hover:bg-[var(--superficie)] hover:text-[var(--texto)]'
    }`;

  const contenidoSidebar = (
    <nav aria-label="Índice de la enciclopedia" className="flex flex-col gap-6 p-4">
      <div>
        <Link href="/" onClick={() => setMenuAbierto(false)} className={enlaceClase(ruta === '/')}>
          <Home className="h-4 w-4 shrink-0" />
          <span>Portada</span>
        </Link>
      </div>

      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[var(--texto-suave)] uppercase">
          Guías maestras
        </p>
        <ul className="space-y-1">
          {guias.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guias/${g.slug}`}
                onClick={() => setMenuAbierto(false)}
                className={enlaceClase(ruta === `/guias/${g.slug}`)}
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {g.orden}. {g.titulo}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[var(--texto-suave)] uppercase">
          Referencia
        </p>
        <ul className="space-y-1">
          <li>
            <Link
              href="/glosario"
              onClick={() => setMenuAbierto(false)}
              className={enlaceClase(ruta === '/glosario')}
            >
              <BookText className="h-4 w-4 shrink-0" />
              <span>Glosario</span>
            </Link>
          </li>
          <li>
            <Link
              href="/papers"
              onClick={() => setMenuAbierto(false)}
              className={enlaceClase(ruta === '/papers')}
            >
              <FileText className="h-4 w-4 shrink-0" />
              <span>Biblioteca de Papers</span>
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[var(--texto-suave)] uppercase">
          Mis Experimentos
        </p>
        <ul className="space-y-1">
          {experimentos.map((e) => (
            <li key={e.slug}>
              <Link
                href={`/experimentos/${e.slug}`}
                onClick={() => setMenuAbierto(false)}
                className={enlaceClase(ruta === `/experimentos/${e.slug}`)}
              >
                <FlaskConical className="h-4 w-4 shrink-0" />
                <span className="truncate">{e.titulo}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-[var(--borde)] pt-4">
        <a
          href={URL_STIBIOS}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--texto-suave)] transition-colors hover:bg-[var(--superficie)] hover:text-[var(--acento)]"
        >
          <span>stibios.com</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[var(--fondo)] text-[var(--texto)]">
      {/* Barra superior fija con identidad Stibios */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[var(--borde)] bg-[var(--fondo)]/95 px-4 backdrop-blur-xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-label="Abrir índice"
            className="rounded-lg p-1.5 text-[var(--texto-suave)] hover:bg-[var(--superficie)] hover:text-[var(--texto)] lg:hidden"
          >
            {menuAbierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#00d1ff] to-[#ad00ff] font-mono text-[11px] font-bold text-[#030407]">
              IA
            </span>
            <span className="text-sm sm:text-base">Fundamentos de la IA</span>
          </Link>
          <span aria-hidden="true" className="hidden text-xs text-[var(--borde)] sm:inline">
            /
          </span>
          <a
            href={URL_STIBIOS}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 text-xs font-medium text-[var(--texto-suave)] transition-colors hover:text-[var(--acento)] sm:inline-flex"
          >
            <span>stibios.com</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setBuscadorAbierto(true)}
            className="flex items-center gap-2 rounded-lg border border-[var(--borde)] bg-[var(--superficie)] px-3 py-1.5 text-xs text-[var(--texto-suave)] transition-colors hover:border-[var(--acento)] hover:text-[var(--texto)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Buscar en la wiki…</span>
            <kbd className="hidden rounded border border-[var(--borde)] bg-[var(--fondo)] px-1.5 py-0.5 text-[10px] sm:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={alternarTema}
            aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="rounded-lg border border-[var(--borde)] bg-[var(--superficie)] p-2 text-[var(--texto-suave)] transition-colors hover:border-[var(--acento)] hover:text-[var(--texto)]"
          >
            {oscuro ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Sidebar fija escritorio */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-[var(--borde)] bg-[var(--superficie)]/40 lg:block">
          {contenidoSidebar}
        </aside>

        {/* Cajón móvil */}
        {menuAbierto && (
          <div
            className="fixed inset-0 top-14 z-40 bg-black/50 lg:hidden"
            onClick={() => setMenuAbierto(false)}
          >
            <aside
              className="h-full w-72 overflow-y-auto border-r border-[var(--borde)] bg-[var(--fondo)]"
              onClick={(e) => e.stopPropagation()}
            >
              {contenidoSidebar}
            </aside>
          </div>
        )}

        {/* Contenido principal + pie de ecosistema Stibios */}
        <div className="flex min-w-0 flex-1 flex-col">
          <main className="flex-1 px-5 py-8 sm:px-8 lg:px-12">{children}</main>
          <footer className="mt-8 border-t border-[var(--borde)] px-5 py-6 text-xs text-[var(--texto-suave)] sm:px-8 lg:px-12">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
              <p>
                <span className="font-medium text-[var(--texto)]">Fundamentos de la IA</span> ·
                Cuaderno abierto de estudio e investigación de{' '}
                <a
                  href={URL_STIBIOS}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--acento)] hover:underline"
                >
                  Stibios
                </a>
                .
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={`${URL_STIBIOS}/proyectos/`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--acento)]"
                >
                  Proyectos
                </a>
                <a
                  href={`${URL_STIBIOS}/sobre-mi/`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--acento)]"
                >
                  Sobre mí
                </a>
                <a
                  href={`${URL_STIBIOS}/contacto/`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--acento)]"
                >
                  Contacto
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>

      <BuscadorGlobal
        items={indiceBusqueda}
        abierto={buscadorAbierto}
        alCerrar={() => setBuscadorAbierto(false)}
      />
    </div>
  );
}
