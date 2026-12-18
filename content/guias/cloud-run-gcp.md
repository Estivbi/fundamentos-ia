---
titulo: "Lección 5 · Servir agentes en Google Cloud Run"
orden: 5
nivel: 3
resumen: "Cómo desplegar un servicio de agentes en Cloud Run sin pagar 24/7: escala a cero, cuenta de servicio con permisos mínimos, secretos en Secret Manager y logs que la nube entiende."
actualizado: "2026-12-18"
prerrequisitos:
  - arquitecturas-llm
conceptosClave:
  - Cloud Run y escala a cero
  - IAM con permisos mínimos
  - Secret Manager
  - Logs estructurados
fuentes:
  - titulo: "Cloud Run documentation"
    autores: "Google Cloud"
    anio: 2026
    url: "https://cloud.google.com/run/docs"
    tipo: web
preguntasDebate:
  - "¿Qué parte de este diseño cambiaría si el servicio tuviera 100 veces más tráfico?"
---

# Guía de aprendizaje · Ticket 17: Base de Stibios en Google Cloud Run

Esta guía acompaña al código del **Ticket 17 (`feat/gcp-cloud-run-base`)** para que entiendas **cada pieza de Google Cloud**, cuánto cuesta realmente y cómo defenderla en una entrevista de **AI Engineer / Arquitecto de IA agéntica**.

---

## 1. Qué pieza de GCP estamos usando y qué problema resuelve

| Pieza | Qué hace en Stibios | Qué problema real resuelve |
|---|---|---|
| **Cloud Run** | Ejecuta nuestro contenedor Docker de FastAPI bajo HTTPS con URL pública automática. | En vez de pagar una máquina virtual 24/7, **escala a cero (`--min-instances=0`)** cuando nadie la usa y solo cobra milisegundos de CPU mientras atiende una petición. |
| **IAM mínimo (`Service Account`)** | Creamos una identidad dedicada (`stibios-cloudrun-sa`) solo con permiso para leer secretos, llamar a Vertex AI y escribir logs. | Si un atacante comprometiera la app, **no tendría permisos de administrador** ni acceso al resto del proyecto GCP (y además Vertex AI autentica sin API keys largas en `.env`). |
| **Secret Manager** | Almacena `API_SECRET_KEY` cifrado en la nube e inyecta la versión `:latest` solo en tiempo de ejecución. | Cero secretos en Git, cero secretos copiados en variables planas del panel o del histórico de comandos. |
| **Cloud Logging (`severity` JSON)** | `core/logging_config.py` emite JSON con el campo `severity` en mayúsculas (`INFO`, `ERROR`). | Google Cloud clasifica automáticamente tus logs por nivel para filtrar fallos en producción al instante. |

---

## 2. Qué cambiamos en el código del repo (y por qué)

1. **Puerto dinámico `${PORT:-8080}` (`docker/Dockerfile.cloudrun`):**
   Cloud Run inyecta la variable `PORT=8080` al arrancar el contenedor y mata el servicio si sigue escuchando solo en el `8000`. Además el contenedor corre con un usuario sin privilegios (`USER stibios`).
2. **Arranque sin claves fijas en Vertex AI (`core/config.py`):**
   Antes bastaba importar `core.config` para exigir `GOOGLE_API_KEY` y `TELEGRAM_BOT_TOKEN`. Con `GOOGLE_GENAI_USE_VERTEXAI=true`, en Cloud Run la autenticación contra Gemini ocurre vía **IAM**, sin necesidad de API key estática.
3. **Sonda `/ready` y bloqueo de secretos débiles (`api/routes/health.py`):**
   `/health` confirma que el proceso responde (`status`, `environment`, `runtime`), mientras `/ready` verifica que en producción `API_SECRET_KEY` tenga al menos 16 caracteres y no sea `"changeme"`, devolviendo `503` si algo falla sin filtrar el secreto.
4. **CORS estricto (`api/main.py`):**
   Eliminamos `allow_origins=["*"]` y leemos `CORS_ALLOWED_ORIGINS` para permitir únicamente el dashboard de Stibios (y `localhost:3000` en desarrollo).

---

## 3. Paso a paso cuando te sientes en el Mac (alerta de presupuesto primero)

> [!IMPORTANT]
> **Regla de coste 0 € / sin sustos:** antes de desplegar nada en Google Cloud, crea la alerta de presupuesto el primer día.

1. **Crea el proyecto en Google Cloud Console** (aprovechando los créditos gratuitos iniciales si aplican) y ve a **Facturación → Presupuestos y alertas**:
   - Crea un presupuesto de **5 €** con avisos al **50 % (2,50 €)**, **90 % (4,50 €)** y **100 % (5 €)**.
   - Con `--min-instances=0` y capa gratuita mensual de Cloud Run (2 millones de peticiones / 180.000 vCPU-segundos al mes), en pruebas personales el coste suele ser **0,00 € – < 0,50 €**.
2. **Instala `gcloud` en tu Mac mini:**
   ```bash
   brew install --cask google-cloud-sdk
   gcloud auth login
   ```
3. **Guarda tu secreto en Secret Manager** (genera uno real de ≥ 32 bytes):
   ```bash
   gcloud services enable secretmanager.googleapis.com --project="TU_PROJECT_ID"
   openssl rand -hex 24 | gcloud secrets create stibios-api-secret-key --data-file=- --project="TU_PROJECT_ID"
   ```
4. **Prueba primero en seco (`--dry-run`) y luego despliega:**
   ```bash
   GCP_PROJECT_ID="TU_PROJECT_ID" bash scripts/gcp/deploy_cloud_run.sh --dry-run
   GCP_PROJECT_ID="TU_PROJECT_ID" CORS_ALLOWED_ORIGINS="https://stibios-agents.vercel.app" bash scripts/gcp/deploy_cloud_run.sh
   ```
5. **Comprueba en vivo:** abre `https://<url-cloud-run>/health` y `/ready`.

---

## 4. Cómo contarlo en 2 minutos en una entrevista de AI Engineer

> *"Para la capa de backend en Python con FastAPI separé la ejecución en contenedores serverless sobre **Cloud Run** con escala a cero (`--min-instances=0`) para no mantener costes fijos 24/7.*
>
> *En seguridad, apliqué el principio de mínimo privilegio: creé una **Service Account** dedicada únicamente con acceso a **Secret Manager**, **Vertex AI** y **Cloud Logging** —evitando API keys estáticas en el código— y añadí una sonda `/ready` que impide marcar el servicio como listo si falta una clave de producción válida o si CORS intenta abrir comodines `*`.*
>
> *Por último, adapté el logger estructurado (`structlog`) al campo `severity` JSON de Cloud Logging para trazar incidencias y latencias directamente desde la consola."*
