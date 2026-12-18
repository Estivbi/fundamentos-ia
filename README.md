# Fundamentos de la IA

Enciclopedia técnica personal y abierta para estudiar Inteligencia Artificial desde primeros principios, documentar lecturas de papers y publicar experimentos reproducibles.

## Estructura del contenido (sin cientos de archivos sueltos)

- `content/guias/` — **Guías** vivas en Markdown con fórmulas (KaTeX) y fuentes primarias obligatorias, pensadas para llegar a AI Engineer:
  0. `ruta-ai-engineer.md` — qué piden las ofertas, huecos y plan de 12 semanas (empieza aquí)
  1. `matematicas.md`, 2. `deep-learning.md`, 3. `arquitecturas-llm.md` — base
  4. `fisica-y-etica.md` — cultura general, opcional para el empleo
  5. `cloud-run-gcp.md`, 6. `agentes-adk-vertex.md`, 7. `jobs-y-mcp.md` — construir y desplegar agentes
- `content/glosario.json` — **1 único Glosario centralizado** con filtro instantáneo y enlaces directos a las guías.
- `content/papers.json` — **Biblioteca de Papers** estructurada (pregunta, hallazgo, límites y enlace arXiv/DOI).
- `content/experimentos/` — Protocolos y resultados reproducibles para portfolio e investigación.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Comprobaciones

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
