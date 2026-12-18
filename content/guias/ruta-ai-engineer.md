---
titulo: "Lección 0 · Ruta para ser AI Engineer (qué piden las ofertas)"
orden: 0
nivel: 1
resumen: "Mapa de habilidades basado en 40 ofertas reales de AI Engineer en España (dic 2026): qué piden, qué ya demuestras con tus proyectos, qué te falta y un plan de 12 semanas con un entregable por semana."
actualizado: "2026-12-18"
prerrequisitos: []
conceptosClave:
  - Habilidades más pedidas en ofertas
  - Evidencia de portfolio frente a huecos
  - Plan de 12 semanas con entregables
  - Preparación de entrevista técnica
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
  - "¿Qué proyecto de tu portfolio enseñarías primero a una empresa que busca un AI Engineer, y por qué?"
  - "¿Cuándo un flujo fijo con LLM es mejor que un agente autónomo?"
---

> **Para qué sirve esta lección:** el resto del wiki explica *cómo funciona* la IA. Esta lección dice *qué se pide para trabajar de ello* y en qué orden estudiarlo. Si hay que priorizar, prioriza lo de aquí.

## 1. Qué piden las ofertas

Se analizaron las 40 ofertas más relevantes para «AI Engineer, LLM, RAG y agentes» en España (índice del 18 de diciembre de 2026). Es una muestra pequeña y sesgada hacia la búsqueda; sirve para ver la dirección, no para sacar porcentajes exactos.

| Habilidad (palabra clave en la oferta) | Ofertas de 40 | Qué significa en la práctica |
|---|---:|---|
| LLM | 40 | Usar modelos por API, estructurar salidas, controlar coste y latencia |
| Python | 22 | Lenguaje de trabajo casi siempre; FastAPI aparece en 4 |
| Agentes de IA | 21 | Bucles con herramientas, memoria, orquestación |
| AWS | 20 | La nube más pedida, por delante de Azure (14) y GCP (9) |
| Machine learning | 15 | Base de ML, no solo consumir APIs |
| MLOps | 13 | Poner modelos y flujos en producción y mantenerlos |
| CI/CD | 12 | Despliegue automatizado y tests |
| Docker | 10 | Empaquetar y desplegar servicios |
| Observabilidad | 10 | Trazas, métricas y logs de sistemas con LLM |
| Kubernetes | 8 | Útil, pero no imprescindible para empezar |
| Inferencia / GPU / kernel | 6 / 7 / 8 | Roles de bajo nivel: rendimiento y entrenamiento. Otro camino |

Otros datos de la muestra:

- **Nivel:** 16 senior, 5 staff, 4 lead, solo 5 junior y 1 mid. Hay pocas ofertas de entrada; compensa llegar con proyectos en producción y experiencia previa de desarrollo.
- **Modalidad:** 18 híbridas y 9 remotas entre las que lo indican.
- **Idioma:** 19 de las 40 mencionan inglés. Las ofertas redactadas en castellano vienen sobre todo de consultoras y empresas españolas (Knowmad Mood, Indra, Capgemini, Deloitte, Vocali). Que una oferta no mencione inglés no garantiza que no se pida.
- **Dos familias de puesto.** *AI Engineer aplicado* (integrar LLMs, RAG y agentes en productos): es el objetivo de este wiki. *Investigación e infraestructura* (post-entrenamiento, kernels, GPU): exige mucha más base de ML y sistemas y queda fuera del plan.

## 2. Qué ya tienes y qué te falta

La columna «Evidencia» solo recoge lo que se ve en tus repositorios `stibios-agents`, `orbitas-gravitacion` y en este wiki.

| Habilidad | Evidencia | Hueco | Dónde estudiarlo |
|---|---|---|---|
| Agentes con herramientas | Agentes en `stibios-agents`; asistente con Google ADK | Comparar LangGraph, ADK y un bucle propio | [Lección 6](/guias/agentes-adk-vertex) |
| MCP | Servidor MCP autenticado de solo lectura | Cliente MCP y más herramientas | [Lección 7](/guias/jobs-y-mcp) |
| Nube (GCP) | Cloud Run, Jobs, Scheduler, Secret Manager | **AWS**: la más pedida | [Lección 5](/guias/cloud-run-gcp) y sección 4 |
| Docker y CI | Dockerfile, CI con GitHub Actions | Despliegue repetible de extremo a extremo | [Lección 5](/guias/cloud-run-gcp) |
| Observabilidad | Logs JSON con `severity` y Cloud Trace | Trazas por llamada a LLM: prompt, tokens, coste | [Lección 7](/guias/jobs-y-mcp) |
| Evaluación | Batería determinista con detección de fuga de secretos | Evaluar calidad de respuestas y de recuperación | [Experimento RAG](/experimentos/rag-local) |
| LLM por API en producto | Tutor con Vercel AI SDK en `orbitas-gravitacion` | Salida estructurada, reintentos, control de coste | [Lección 3](/guias/arquitecturas-llm) |
| **RAG** | Protocolo definido, sin implementar | Índice, embeddings, búsqueda híbrida y su evaluación | [Experimento RAG](/experimentos/rag-local) |
| ML y fine-tuning | Lecciones 1 y 2 del wiki | Entrenar y evaluar un modelo pequeño con PyTorch | [Lección 2](/guias/deep-learning) |
| Seguridad en IA | Bloqueo de secretos y CORS estricto | Inyección de prompts y filtrado de entradas | Sección 4 |

Lo más rentable es **RAG con evaluación** y **AWS**: aparecen en las ofertas y son los dos huecos claros. Tu lección 4 (física y ética) es cultura general: no la necesitas para el empleo, déjala para cuando haya tiempo.

## 3. Plan de 12 semanas

Pensado para unas 4 o 5 horas por semana; ajústalo. Cada semana termina con algo que se pueda enseñar.

### Bloque A · RAG medible (semanas 1 a 4)

1. **Semana 1:** repasa [tokens y atención](/guias/arquitecturas-llm). Entregable: script en Python que trocea un conjunto de documentos y calcula embeddings.
2. **Semana 2:** índice vectorial y búsqueda BM25. Entregable: dos recuperadores con las mismas consultas.
3. **Semana 3:** búsqueda híbrida y métricas (`Recall@k`, `nDCG@10`). Entregable: tabla comparativa.
4. **Semana 4:** generación con citas y evaluación de fidelidad. Entregable: README con resultados, que además sirve de base del [experimento RAG](/experimentos/rag-local).

### Bloque B · Agentes en producción (semanas 5 a 8)

5. **Semana 5:** lee *Building effective agents*. Entregable: nota con cuándo usar flujo fijo y cuándo agente.
6. **Semana 6:** añade a un agente de `stibios-agents` evaluación de pasos y límites de coste. Entregable: informe de una ejecución.
7. **Semana 7:** trazas por llamada (prompt, tokens, latencia, coste). Entregable: panel con 3 consultas.
8. **Semana 8:** pruebas de inyección de prompts y filtrado de herramientas. Entregable: lista de ataques probados y defensas.

### Bloque C · AWS y portfolio (semanas 9 a 12)

9. **Semana 9:** equivalencias de lo que ya sabes de Cloud Run en AWS (contenedores, secretos, permisos). Entregable: diagrama.
10. **Semana 10:** despliega el RAG en AWS con infraestructura como código. Entregable: URL funcionando.
11. **Semana 11:** casos de estudio. Cada proyecto con problema, decisión, coste, métrica y qué haría distinto.
12. **Semana 12:** CV y LinkedIn orientados a AI Engineer, y 5 candidaturas con el portfolio.

## 4. Seguridad: lo que se pregunta en entrevistas

- **Inyección de prompts:** un texto externo (web, correo, documento) puede traer instrucciones. Defensa: tratar todo lo recuperado como datos, limitar las herramientas disponibles y pedir confirmación en acciones con efectos.
- **Fuga de secretos:** no meter claves en prompts ni en logs. Comprobarlo automáticamente, como ya haces en tu batería de evaluación.
- **Coste y límites:** tope de tokens, de reintentos y de peticiones por usuario.

## 5. Preguntas típicas de entrevista

1. ¿Cómo sabes si tu RAG mejora? (métricas de recuperación por separado de las de generación)
2. ¿Cuándo usarías un agente y cuándo un flujo fijo?
3. ¿Qué haces si el modelo alucina o la herramienta falla?
4. ¿Cómo controlas coste y latencia?
5. Cuéntame un sistema tuyo en producción: qué falló y qué cambiaste.

Para la 5, tus proyectos desplegados son la mejor respuesta que existe: prepara dos historias cortas con datos reales.

## 6. Qué no priorizar ahora

Entrenar modelos desde cero, programar kernels de GPU y la teoría cuántica. Son caminos de investigación. Para tu objetivo, un portfolio con un RAG medido, un agente observable y un despliegue en AWS pesa más.
