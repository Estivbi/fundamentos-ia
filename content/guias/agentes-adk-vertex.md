---
titulo: "Lección 6 · Agentes con Google ADK y Vertex AI"
orden: 6
nivel: 3
resumen: "Un asistente con Google ADK y Vertex AI: cuándo elegirlo frente a LangGraph, cómo repartir el trabajo entre lógica determinista y modelo y cómo evaluarlo sin gastar tokens."
actualizado: "2026-12-18"
prerrequisitos:
  - arquitecturas-llm
conceptosClave:
  - Google ADK frente a LangGraph
  - Herramientas tipadas
  - Evaluación determinista
  - Autenticación por IAM
fuentes:
  - titulo: "Agent Development Kit documentation"
    autores: "Google"
    anio: 2026
    url: "https://google.github.io/adk-docs/"
    tipo: web
preguntasDebate:
  - "¿Qué parte de este diseño cambiaría si el servicio tuviera 100 veces más tráfico?"
---

# Guía de aprendizaje · Ticket 18: Asistente Operativo con Google ADK y Vertex AI

Esta guía acompaña al **Ticket 18 (`feat/gcp-adk-agent`)**, donde construimos el **Asistente Operativo de la Oficina (`night_briefing` v2)** usando **Google ADK (`google-adk`)** preparado para **Vertex AI**.

---

## 1. ¿Por qué Google ADK además de LangGraph?

Ya tenías grafos con **LangGraph** en los agentes anteriores. Incorporar **Google ADK** en este agente aporta dos cosas clave que buscan las ofertas de **AI Engineer en Google Cloud**:

| Aspecto | LangGraph (grafos explícitos) | Google ADK (`LlmAgent`) |
|---|---|---|
| **Control de flujo** | Tú dibujas cada nodo y arista (`StateGraph`) con flujo rígido o condicional. | El agente razona sobre herramientas tipadas (`tools`) y decide cuáles invocar según la pregunta. |
| **Ecosistema GCP** | Genérico: funciona con cualquier LLM, pero configuras tú los conectores. | Integración nativa con **Vertex AI**, autenticación **IAM** sin API keys fijas, interfaz local **`adk web`** y despliegue directo en **Cloud Run / Agent Engine**. |
| **Cuándo elegirlo** | Pipelines repetitivos y predecibles paso a paso. | Asistentes conversacionales que consultan herramientas vivas y priorizan contexto cambiante. |

---

## 2. Arquitectura del Asistente Operativo (`agents/adk_assistant/`)

```mermaid
flowchart LR
  User["Carol / adk web / API"] --> Agent["LlmAgent (asistente_oficina_stibios · Gemini 2.5)"]
  Agent --> T1["consultar_repositorios_locales()\n(reutiliza night_briefing/collector.py)"]
  Agent --> T2["consultar_sesiones_oficina()\n(solo lectura segura, sin tokens/emails)"]
  Agent --> T3["priorizar_pendientes()\n(reglas deterministas alta/media)"]
```

- **80 % lógica determinista / 20 % LLM:** el escaneo de repositorios (`night_briefing`), el filtrado de campos sensibles de sesiones y las reglas de prioridad (`needs_input` y PRs abiertas = prioridad `alta`) viven en Python puro (`agents/adk_assistant/tools.py`), no en prompts improvisados.
- **Evaluación reproducible a 0 € (`agents/adk_assistant/evals.py`):** comprobamos automáticamente estructura en 3 bloques, cobertura y **detección de fuga de secretos** (`ofc_`, `ghp_`, `Bearer`, `AIza`) sin gastar tokens en CI.

---

## 3. Cómo probarlo en tu Mac con `adk web`

Cuando estés en el Mac mini (con tu `.venv` activo y `GOOGLE_API_KEY` local o `GOOGLE_GENAI_USE_VERTEXAI=true` + `gcloud auth application-default login`):

```bash
.venv/bin/adk web agents
```

1. Abre la URL local que imprime ADK (por defecto `http://127.0.0.1:8000`).
2. Selecciona **`adk_assistant`** en el selector superior izquierdo.
3. Pregunta por ejemplo: *"¿Qué tengo bloqueado hoy en mis proyectos?"* y verás en tiempo real qué herramientas llama el agente y qué JSON seguro devuelve cada una.

---

## 4. Cómo contarlo en 2 minutos en una entrevista de AI Engineer

> *"Combiné dos enfoques según el problema: para flujos deterministas paso a paso mantuve **LangGraph**, y para el **Asistente Operativo de la Oficina** utilicé **Google ADK** conectado a **Vertex AI** mediante IAM de Cloud Run sin API keys estáticas.*
>
> *Apliqué arquitectura de herramienta determinista: el escaneo de repositorios y el ranking de prioridades (`needs_input` y PRs abiertas primero) corren en código Python puro, mientras que **Gemini** sobre ADK solo orquesta las tres herramientas de solo lectura y redacta el resumen ejecutivo.*
>
> *Además incluí una batería de **evaluación determinista en CI** que verifica estructura, relevancia y bloqueo estricto de fuga de credenciales antes de aceptar cambios."*
