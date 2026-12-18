---
titulo: "Lección 7 · Jobs programados, servidor MCP y trazas"
orden: 7
nivel: 3
resumen: "Sustituir workers siempre encendidos por Cloud Run Jobs y Scheduler, exponer herramientas de solo lectura por MCP con autenticación y seguir cada petición con Cloud Trace."
actualizado: "2026-12-18"
prerrequisitos:
  - arquitecturas-llm
conceptosClave:
  - Cloud Run Jobs y Scheduler
  - Servidor MCP autenticado
  - Fallo cerrado y validación de argumentos
  - Trazas con Cloud Trace
fuentes:
  - titulo: "Model Context Protocol: especificación"
    autores: "Model Context Protocol"
    anio: 2025
    url: "https://modelcontextprotocol.io"
    tipo: web
preguntasDebate:
  - "¿Qué parte de este diseño cambiaría si el servicio tuviera 100 veces más tráfico?"
---

# Guía de aprendizaje · Ticket 19: Cloud Run Jobs, Servidor MCP autenticado y Cloud Trace

Esta guía resume las piezas de producción del **Ticket 19 (`feat/gcp-jobs-mcp`)**: cómo pasar de tareas fijas en Redis/Celery a ejecuciones efímeras serverless, cómo exponer herramientas seguras con **MCP** y cómo ver todo trazado en **Cloud Trace**.

---

## 1. Cloud Run Jobs + Cloud Scheduler vs Celery + Redis

| Qué teníamos | Qué montamos en GCP | Por qué ahorra coste y mantenimiento |
|---|---|---|
| `Celery` + `Redis` escuchando 24/7 (`workers/tasks.py`) | `workers/cloud_run_job.py` + **Cloud Scheduler** | Un contenedor de **Cloud Run Job** solo nace a la hora del cron (`0 7 * * *`), ejecuta la tarea en segundos y se destruye: **0 € el resto del día** y sin servidor Redis que vigilar. |
| Crons sin auth o URLs abiertas | **Cloud Scheduler con OIDC** (`--oidc-service-account-email`) | Solo Google Cloud Scheduler actuando con la cuenta de servicio autorizada puede disparar el Job. |

Además, `workers/cloud_run_job.py` respeta el interruptor general (`AGENTS_PAUSED=true`) para pausar ejecuciones sin errores en producción.

---

## 2. Servidor MCP autenticado en Cloud Run (`POST /mcp`)

`api/mcp_server.py` implementa **Model Context Protocol (JSON-RPC 2.0 sobre HTTP)** con 4 herramientas de **solo lectura**:

- `oficina_resumen_sesiones`: sesiones recientes en la Oficina sin tokens, emails ni `owner_id`.
- `oficina_estado_repos`: repositorios locales y PRs abiertas.
- `oficina_prioridades_hoy`: ranking determinista combinando sesiones y repos.
- `adk_evaluacion_salud`: batería determinista del asistente ADK.

### Seguridad estricta
- **Fail-closed (`503`):** si `MCP_AUTH_TOKEN` no está configurado en el servidor, `/mcp` rechaza cualquier llamada (no existe secreto por defecto).
- **Tiempo constante (`401`):** valida `Authorization: Bearer <token>` mediante `hmac.compare_digest`.
- **Validación cerrada (`extra="forbid"`):** cada herramienta valida sus argumentos con Pydantic antes de ejecutarse.

---

## 3. Trazas en Cloud Trace (`core/tracing.py`)

Siguiendo la misma filosofía que montamos en Vercel (`Ticket 14`), `core/tracing.py` envuelve las llamadas MCP (`mcp.request`, `mcp.tools.call`) y los Jobs (`job.run`) con una **lista blanca estricta** (`ATRIBUTOS_PERMITIDOS_GCP`):

- Nunca registra tokens, prompts, correos ni mensajes crudos de excepciones (`exception.type` solamente).
- Si falla o faltan credenciales GCP en local, degrada de forma segura sin romper ninguna ruta.

---

## 4. Cómo desplegarlo y conectar tu cliente MCP (cuando estés en el Mac)

1. Crea el secreto MCP en Secret Manager:
   ```bash
   openssl rand -hex 32 | gcloud secrets create stibios-mcp-token --data-file=- --project="TU_PROJECT_ID"
   ```
2. Prueba el script del Job + Scheduler en seco y luego despliega:
   ```bash
   GCP_PROJECT_ID="TU_PROJECT_ID" bash scripts/gcp/deploy_cloud_run_job.sh --dry-run
   GCP_PROJECT_ID="TU_PROJECT_ID" bash scripts/gcp/deploy_cloud_run_job.sh
   ```
3. Conecta **Claude Code / Cursor / Antigravity** a tu servidor MCP en la nube añadiendo:
   ```json
   {
     "mcpServers": {
       "stibios-oficina": {
         "url": "https://<tu-cloud-run-url>/mcp",
         "headers": {
           "Authorization": "Bearer ${STIBIOS_MCP_TOKEN}"
         }
       }
     }
   }
   ```

---

## 5. Cómo contarlo en 2 minutos en una entrevista de AI Engineer

> *"Para ejecutar agentes programados sin mantener colas Redis ni workers 24/7, añadí un entrypoint efímero para **Cloud Run Jobs** disparado por **Cloud Scheduler con autenticación OIDC**, lo que reduce el coste en reposo a cero.*
>
> *Además expuse las capacidades operativas de solo lectura como un **servidor MCP sobre HTTP (JSON-RPC 2.0)** en Cloud Run, protegido con verificación `Bearer` en tiempo constante, sin secreto por defecto (`503` fail-closed) y esquemas Pydantic cerrados.*
>
> *Toda la ejecución queda trazada con **OpenTelemetry** hacia **Cloud Trace** aplicando una lista blanca de atributos que impide filtrar prompts, tokens o datos personales."*
