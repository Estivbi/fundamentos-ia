---
titulo: "Ruta para ser AI Engineer (qué piden las ofertas)"
orden: 0
nivel: 1
resumen: "Mapa de habilidades basado en 40 ofertas reales de AI Engineer en España (dic 2026): qué pide el mercado, qué competencias conviene dominar y un plan práctico de 12 semanas con un entregable por semana."
actualizado: "2026-12-22"
prerrequisitos: []
conceptosClave:
  - Habilidades más pedidas en ofertas
  - Mapa de competencias y evaluación
  - Plan de 12 semanas con entregables
  - Seguridad y entrevista técnica
fuentes:
  - titulo: "Spanish Top Tech Companies: índice diario de ofertas (consulta del 2026-12-18)"
    autores: "Spanish Top Tech Companies"
    anio: 2026
    url: "https://spanishtoptechcompanies.com"
    tipo: web
  - titulo: "Building effective agents"
    autores: "Anthropic"
    anio: 2024
    url: "https://www.anthropic.com/engineering/building-effective-agents"
    tipo: web
  - titulo: "Model Context Protocol: especificación"
    autores: "Model Context Protocol"
    anio: 2025
    url: "https://modelcontextprotocol.io"
    tipo: web
preguntasDebate:
  - "¿Qué proyecto de portfolio demuestra mejor el dominio real de un AI Engineer en producción?"
  - "¿Cuándo un flujo determinista con LLM supera a un agente autónomo?"
---

> **Para qué sirve este capítulo:** el resto de capítulos explica *cómo funciona* la IA por dentro y cómo operarla en producción. Este capítulo resume *qué pide realmente el mercado* a un AI Engineer y propone un orden práctico para estudiarlo.

## 1. Qué piden las ofertas

Se analizaron 40 ofertas relevantes de «AI Engineer, LLM, RAG y agentes» en España (índice del 18 de diciembre de 2026). Es una muestra acotada que marca la dirección real del mercado, no una estadística censal.

| Habilidad (palabra clave en la oferta) | Ofertas de 40 | Qué significa en la práctica |
|---|---:|---|
| LLM | 40 | Usar modelos por API, estructurar salidas, controlar coste y latencia |
| Python | 22 | Lenguaje principal de trabajo; FastAPI aparece de forma recurrente |
| Agentes de IA | 21 | Bucles con herramientas, memoria, validación y orquestación |
| AWS | 20 | La nube más pedida, por delante de Azure (14) y GCP (9) |
| Machine learning | 15 | Base sólida de ML y evaluación, no solo consumir APIs |
| MLOps | 13 | Poner modelos y flujos en producción y mantenerlos |
| CI/CD | 12 | Despliegue automatizado, tests y control de regresiones |
| Docker | 10 | Empaquetar y desplegar servicios reproducibles |
| Observabilidad | 10 | Trazas, métricas y logs de sistemas con LLM |
| Kubernetes | 8 | Útil a gran escala, no imprescindible para empezar |
| Inferencia / GPU / kernel | 6 / 7 / 8 | Roles de bajo nivel (rendimiento y entrenamiento): otro perfil distinto |

Otros patrones de la muestra:

- **Seniority:** predominan posiciones senior, staff y lead; hay pocas plazas junior puras. Llegar con proyectos reales en producción, métricas medidas y experiencia previa de ingeniería marca la diferencia.
- **Idioma:** casi la mitad menciona inglés explícitamente (y es habitual en documentación, papers y equipos internacionales).
- **Dos familias de puesto:** *AI Engineer aplicado* (diseñar, evaluar y operar sistemas con LLMs, RAG y agentes en producto) frente a *Investigación e infraestructura* (post-entrenamiento, kernels y GPUs a gran escala).

## 2. Mapa de competencias clave (y dónde estudiarlas aquí)

| Competencia | Qué conviene dominar en producción | Capítulo de referencia |
|---|---|---|
| Fundamentos matemáticos y ML | Vectores, similitud coseno, gradiente y optimización | [Capítulo 1 · Matemáticas](/guias/matematicas) y [Capítulo 2 · Deep Learning](/guias/deep-learning) |
| LLMs y salidas fiables | Atención, contexto, salidas estructuradas, reintentos y control de coste | [Capítulo 3 · Arquitecturas y LLMs](/guias/arquitecturas-llm) |
| **RAG con evaluación** | Chunking, búsqueda léxica (BM25), densa e híbrida y métricas por componente | [Benchmark RAG local](/experimentos/rag-local) |
| Agentes con herramientas | Cuándo usar flujo fijo frente a agente, validación y pruebas deterministas | [Capítulo 6 · Agentes con ADK y Vertex](/guias/agentes-adk-vertex) |
| Protocolo MCP | Exponer y consumir herramientas con autenticación y mínimo privilegio | [Capítulo 7 · Jobs, MCP y trazas](/guias/jobs-y-mcp) |
| Nube, contenedores y CI/CD | Docker, despliegue sin pagar 24/7, gestión de secretos y tests en CI | [Capítulo 5 · Google Cloud Run](/guias/cloud-run-gcp) |
| Observabilidad | Trazas por llamada (prompt, tokens, latencia p99 y coste) | [Capítulo 7 · Jobs, MCP y trazas](/guias/jobs-y-mcp) |
| Seguridad en IA | Defensa frente a inyección de prompts, fuga de secretos y límites de tasa | Sección 4 de este capítulo |

## 3. Plan práctico de 12 semanas

Pensado para 4 a 5 horas semanales. Cada semana cierra con un entregable verificable que puede documentarse en un repositorio público.

### Bloque A · RAG medible (semanas 1 a 4)

1. **Semana 1:** repasa [tokens y atención](/guias/arquitecturas-llm). Entregable: script en Python que trocea documentos y calcula embeddings.
2. **Semana 2:** índice vectorial y búsqueda [BM25](/glosario#bm25). Entregable: dos recuperadores ejecutados sobre el mismo conjunto de consultas.
3. **Semana 3:** búsqueda híbrida y métricas deterministas (`Recall@k`, `nDCG@10`). Entregable: tabla comparativa reproducible.
4. **Semana 4:** generación con citas y evaluación de fidelidad. Entregable: README con resultados y protocolo completo (véase [Benchmark RAG local](/experimentos/rag-local)).

### Bloque B · Agentes observables en producción (semanas 5 a 8)

5. **Semana 5:** lectura de *Building effective agents* (Anthropic). Entregable: guía corta sobre cuándo usar un flujo determinista y cuándo un agente.
6. **Semana 6:** evaluación paso a paso y límites de coste/iteraciones en un agente con herramientas. Entregable: informe de ejecución.
7. **Semana 7:** trazas completas por llamada (prompt, tokens, latencia y coste). Entregable: panel o log estructurado con ejemplos reales.
8. **Semana 8:** batería de pruebas de inyección de prompts y filtrado de argumentos. Entregable: catálogo de ataques probados y defensas.

### Bloque C · Despliegue y casos de estudio (semanas 9 a 12)

9. **Semana 9:** equivalencias entre nubes (contenedores sin servidor, secretos, IAM en GCP y AWS). Entregable: diagrama de arquitectura.
10. **Semana 10:** despliegue reproducible del sistema RAG con infraestructura como código. Entregable: servicio accesible y monitorizado.
11. **Semana 11:** documentación de casos de estudio técnicos (problema, decisiones de diseño, coste, métrica y qué se mejoraría).
12. **Semana 12:** revisión de portfolio, repositorio reproducible y preparación de entrevistas técnicas.

## 4. Seguridad: lo que siempre aparece en entrevistas

- **Inyección de prompts:** cualquier texto externo (web, documento, correo) puede contener instrucciones maliciosas. Defensa: tratar el contenido recuperado estrictamente como datos, restringir las herramientas disponibles y exigir confirmación humana en acciones con efectos.
- **Fuga de secretos:** nunca incluir claves en prompts ni en logs, y verificarlo con tests automatizados.
- **Coste y límites de uso:** fijar topes de tokens de salida, reintentos y *rate limits* por usuario y globales.

## 5. Preguntas habituales de entrevista técnica

1. ¿Cómo sabes con datos si un cambio en tu sistema RAG mejora o empeora el resultado? *(evaluar recuperación y generación por separado)*.
2. ¿Cuándo elegirías un flujo fijo con LLM en lugar de un agente autónomo?
3. ¿Cómo manejas alucinaciones o fallos de una herramienta externa en producción?
4. ¿Cómo mides y controlas el coste por consulta y la [latencia p99](/glosario#latencia-p99)?
5. Describe un sistema real en producción: qué falló, cómo lo diagnosticaste y qué cambiaste.

## 6. Qué dejar para una segunda etapa

Si el objetivo inmediato es ingeniería aplicada de IA, conviene no dispersarse al principio en entrenar modelos fundacionales desde cero ni en programar kernels de GPU a bajo nivel. Primero dominar evaluación, RAG, agentes observables y despliegue limpio; después profundizar en investigación o infraestructura según el rumbo profesional elegido.
