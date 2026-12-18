---
titulo: "RAG ligero y local frente a baselines estándar"
orden: 1
nivel: 3
resumen: Protocolo experimental reproducible para medir cuánta calidad de recuperación y latencia p99 gana o pierde un índice local con embeddings cuantizados frente a BM25, denso float32 e híbrido.
actualizado: "2026-12-02"
prerrequisitos:
  - matematicas
  - arquitecturas-llm
conceptosClave:
  - Recall@k y nDCG@10
  - Latencia p99
  - Embeddings cuantizados
  - Evaluación por componente
fuentes:
  - titulo: "Retrieval Augmented Generation Evaluation in the Era of Large Language Models: A Comprehensive Survey"
    autores: "Aoran Gan et al."
    anio: 2025
    url: "https://arxiv.org/abs/2504.14891"
    tipo: arxiv
  - titulo: "Systematic Evaluation of On-Device LLMs"
    autores: "Song et al."
    anio: 2025
    url: "https://arxiv.org/abs/2505.15030"
    tipo: arxiv
preguntasDebate:
  - "¿Qué conjunto de datos abierto en español consideras más limpio para evitar contaminación al evaluar recuperación?"
  - "¿Qué ablación adicional (tamaño de chunk, reranker local o dimensión Matryoshka) aportaría más información?"
---

## Pregunta de investigación

> ¿Cuánta calidad y [latencia p99](/glosario#latencia-p99) gana o pierde un **[RAG](/glosario#rag) ligero y local** (índice embebido + embeddings cuantizados) frente a baselines estándar (**[BM25](/glosario#bm25)**, **denso en float32** e **híbrido**), evaluando recuperación y generación por separado?

## Baselines y protocolo

1. **BM25 léxico:** referencia rápida sin embeddings.
2. **Denso `float32`:** búsqueda exacta por [similitud coseno](/guias/matematicas).
3. **Híbrido (BM25 + Denso):** fusión por rango recíproco (RRF).
4. **RAG local cuantizado:** índice embebido en disco + embeddings en `int8` / binario con reordenamiento ligero.

## Matriz de métricas

| Dimensión | Métricas | Control experimental |
|---|---|---|
| **Recuperación** | `Recall@5`, `Recall@10`, `MRR@10`, `nDCG@10` | Mismos chunks y consultas exactas |
| **Generación** | Fidelidad al contexto y exactitud | Mismo generador y prompt fijo |
| **Eficiencia** | Latencia `p50`/`p95`/`p99` y RAM pico (MB) | 3 repeticiones independientes en hardware local |

## Hoja de ruta

- [x] Definición de hipótesis y revisión de surveys iniciales ([Biblioteca de Papers](/papers)).
- [ ] Comprobación de novedad en arXiv y Google Scholar (5 papers cercanos).
- [ ] Implementación del benchmark reproducible con baselines.
- [ ] Publicación de tablas finales, código abierto y borrador para TMLR / arXiv.
