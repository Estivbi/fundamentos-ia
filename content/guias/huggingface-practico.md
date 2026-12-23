---
titulo: "Hugging Face en la práctica: Transformers, Datasets, Embeddings y LoRA"
orden: 8
nivel: 2
resumen: "Domina el ecosistema abierto de Hugging Face más allá de las APIs: cargar modelos y tokenizadores con transformers, preparar datos con datasets, calcular embeddings locales y ajustar modelos con LoRA/PEFT."
actualizado: "2026-12-23"
prerrequisitos:
  - arquitecturas-llm
conceptosClave:
  - Hub y Model Cards
  - transformers y datasets
  - sentence-transformers
  - Fine-tuning con LoRA y PEFT
  - Safetensors y GGUF
fuentes:
  - titulo: "Hugging Face Transformers Documentation"
    autores: "Hugging Face"
    anio: 2025
    url: "https://huggingface.co/docs/transformers"
    tipo: web
  - titulo: "LoRA: Low-Rank Adaptation of Large Language Models"
    autores: "Edward J. Hu, Yelong Shen, Phillip Wallis et al."
    anio: 2021
    url: "https://arxiv.org/abs/2106.09685"
    tipo: arxiv
  - titulo: "PEFT: Parameter-Efficient Fine-Tuning"
    autores: "Hugging Face"
    anio: 2025
    url: "https://huggingface.co/docs/peft"
    tipo: web
preguntasDebate:
  - "¿Cuándo compensa hacer fine-tuning con LoRA frente a mejorar el prompt o el recuperador de un sistema RAG?"
  - "¿Qué señales miras primero en una Model Card antes de meter un modelo abierto en producción?"
---

> **Para qué sirve este capítulo:** saber llamar a una API está bien, pero en entrevistas técnicas de AI Engineer quieren ver que entiendes **qué hay debajo**: cómo se carga un modelo abierto, cómo se preparan datos sin fugas, cómo se calculan [embeddings](/glosario#embedding) locales y cómo se ajusta un modelo con [LoRA](/glosario#lora).

## 1. Qué es Hugging Face (sin perderse en el Hub)

Hugging Face es el equivalente a **GitHub para la inteligencia artificial abierta**. Reúne tres piezas clave:

1. **Models:** miles de modelos abiertos (LLMs, embeddings, visión, audio) guardados normalmente en formato **[Safetensors](/glosario#safetensors)** (seguro y rápido) o **[GGUF](/glosario#gguf)** (cuantizado para ejecutar en local en tu ordenador).
2. **Datasets:** conjuntos de datos públicos listos para descargar y auditar en dos líneas de Python.
3. **Spaces:** demos interactivas gratuitas (Gradio / Streamlit) para probar modelos en el navegador.

Antes de usar cualquier modelo abierto, revisa siempre su **[Model Card](/glosario#model-card)**: comprueba la **licencia** (Apache 2.0 / MIT para uso comercial libre), el tamaño en parámetros, el idioma de entrenamiento y en qué benchmarks se evaluó.

## 2. Laboratorio 1 · `transformers` (tokenizador y logits en local)

Cuando usas la librería `transformers`, el flujo siempre tiene dos pasos separados: el **tokenizador** convierte texto en números ([tokens](/glosario#token)) y el **modelo** predice probabilidades sobre el vocabulario siguiente.

```python
from transformers import AutoTokenizer, AutoModelForCausalLM

modelo_id = "Qwen/Qwen2.5-0.5B-Instruct"
tokenizer = AutoTokenizer.from_pretrained(modelo_id)
modelo = AutoModelForCausalLM.from_pretrained(modelo_id)

entradas = tokenizer("La similitud coseno mide", return_tensors="pt")
salidas = modelo.generate(**entradas, max_new_tokens=30, temperature=0.2)
print(tokenizer.decode(salidas[0], skip_special_tokens=True))
```

Inspeccionar `entradas["input_ids"]` te deja ver exactamente cuántos tokens consume cada frase en español y por qué el diseño del tokenizador afecta tanto al coste como a la velocidad.

## 3. Laboratorio 2 · `datasets` (datos limpios y sin fugas)

Un error clásico en entrevistas es evaluar un modelo sobre ejemplos que ya vio al entrenar (*data leakage*). Con la librería `datasets` separas los datos de forma reproducible fijando siempre una semilla (`seed`):

```python
from datasets import load_dataset

ds = load_dataset("squad_es", split="train[:1000]")
particion = ds.train_test_split(test_size=0.2, seed=42)

train_ds = particion["train"]  # 800 ejemplos para ajustar
eval_ds = particion["test"]    # 200 ejemplos intactos para evaluar
```

Regla de oro: **el conjunto de evaluación (`eval_ds`) no se toca nunca** para tomar decisiones de entrenamiento; solo sirve para medir si un cambio mejora de verdad.

## 4. Laboratorio 3 · `sentence-transformers` (embeddings locales para RAG)

Para un sistema [RAG](/glosario#rag) no necesitas pagar por cada embedding: puedes calcularlos en tu propio ordenador con `sentence-transformers` y compararlos por [similitud coseno](/glosario#similitud-coseno).

```python
from sentence_transformers import SentenceTransformer, util

encoder = SentenceTransformer("BAAI/bge-m3")
consulta = encoder.encode("¿Cómo reducir la memoria de un LLM?", normalize_embeddings=True)
docs = encoder.encode([
    "La cuantización reduce pesos de 16 bits a 4 bits.",
    "La receta tradicional de tortilla lleva patata y huevo.",
], normalize_embeddings=True)

puntuaciones = util.cos_sim(consulta, docs)
print(puntuaciones)  # Primer documento muy alto, segundo cercano a 0
```

Este patrón es exactamente la base del [Benchmark RAG local](/experimentos/rag-local), donde comparamos búsqueda densa frente a [BM25](/glosario#bm25) e híbrida.

## 5. Laboratorio 4 · Fine-tuning eficiente con LoRA y PEFT

Reentrenar todos los pesos de un LLM de 7.000 millones de parámetros exige varias GPUs de centro de datos. **[PEFT](/glosario#peft)** (*Parameter-Efficient Fine-Tuning*) y **[LoRA](/glosario#lora)** resuelven esto con una idea muy elegante:

- **Congelas** el 100 % de los pesos originales del modelo base ($W$).
- Añades en paralelo dos matrices muy delgadas ($A$ y $B$ de rango pequeño $r$, por ejemplo $r = 8$ o $r = 16$).
- Solo entrenas esas dos matrices pequeñas: **menos del 1 % de los parámetros totales**, con un consumo de memoria mínimo.

$$\Delta W = B \cdot A, \qquad W_{\text{adaptado}} = W + \frac{\alpha}{r} \, (B \cdot A)$$

| Parámetro en LoRA | Qué controla en la práctica |
|---|---|
| `r` (rango) | Capacidad del adaptador (habitual: `8` o `16`). Más alto = más capacidad y más memoria. |
| `lora_alpha` ($\alpha$) | Escala de peso del adaptador frente al modelo base (suele fijarse en $r$ o $2r$). |
| `target_modules` | En qué capas se inyecta (normalmente las proyecciones `q_proj` y `v_proj` de [atención](/glosario#atencion)). |

```python
from peft import LoraConfig, get_peft_model

config_lora = LoraConfig(
    r=8,
    lora_alpha=16,
    target_modules=["q_proj", "v_proj"],
    lora_dropout=0.05,
    task_type="CAUSAL_LM",
)

modelo_lora = get_peft_model(modelo, config_lora)
modelo_lora.print_trainable_parameters()  # Entrena ~0.3% - 0.8% de los pesos
```

### Cuándo usar RAG y cuándo usar LoRA (pregunta fija de entrevista)

- **Usa [RAG](/glosario#rag)** cuando necesitas conocimiento actualizado, trazable con citas o datos privados que cambian cada semana.
- **Usa [LoRA](/glosario#lora)** cuando necesitas enseñar un **estilo, formato estricto o comportamiento repetitivo** (por ejemplo extraer JSON complejo de documentos médicos) reduciendo la longitud del prompt y la [latencia p99](/glosario#latencia-p99).
