---
titulo: "Lección 3 · Arquitecturas y LLMs (cómo piensa un Transformer)"
orden: 3
nivel: 3
resumen: "Desmonta un modelo de lenguaje pieza a pieza: qué es un token, cómo funciona la atención (Q, K, V) con una analogía cotidiana, por qué existe RAG y qué logra la cuantización en local."
actualizado: "2026-12-15"
prerrequisitos:
  - matematicas
  - deep-learning
conceptosClave:
  - Tokens y contexto
  - Consulta, Clave y Valor (Q, K, V)
  - Softmax y atención escalada
  - RAG y cuantización local
fuentes:
  - titulo: "Attention Is All You Need"
    autores: "Ashish Vaswani, Noam Shazeer, Niki Parmar et al."
    anio: 2017
    url: "https://arxiv.org/abs/1706.03762"
    tipo: arxiv
  - titulo: "Systematic Evaluation of On-Device LLMs"
    autores: "Song et al."
    anio: 2025
    url: "https://arxiv.org/abs/2505.15030"
    tipo: arxiv
preguntasDebate:
  - "¿Por qué el coste cuadrático O(n²) al alargar la conversación sigue siendo el gran cuello de botella de los LLMs?"
  - "¿Cuándo prefieres un modelo grande muy cuantizado (4-bit) frente a uno pequeño en precisión completa en tu propio ordenador?"
---

> **Recuerda:** pasa el ratón por los términos con subrayado punteado (como [token](/glosario#token), [atención](/glosario#atencion) o [softmax](/glosario#softmax)) para ver su definición al instante.

## 1. De texto a piezas: tokens y embeddings

Cuando escribes una frase a un LLM, el modelo no lee letras sueltas ni palabras enteras una a una: trocea el texto en **[tokens](/glosario#token)** (palabras frecuentes o sílabas) y busca el [embedding](/glosario#embedding) de cada token, igual que vimos en la [Lección 1](/guias/matematicas).

El reto del lenguaje es que una misma palabra cambia de significado según el contexto:
- *«El **banco** está cerrado los domingos»* (entidad financiera).
- *«Me senté en el **banco** del parque»* (asiento).

Para desambiguar qué significa *banco* en cada frase, el modelo necesita que cada palabra «mire» a las demás. Eso es el **[mecanismo de atención](/glosario#atencion)**.

## 2. Qué son Q, K y V (la analogía de la biblioteca)

En un Transformer, cada token fabrica tres etiquetas distintas (tres vectores) a partir de su información:

- **$Q$ (*Query* / Consulta):** «¿Qué estoy buscando?» — En la frase del parque, *banco* pregunta: *«¿hay alguien aquí hablando de muebles, parques o dinero?»*.
- **$K$ (*Key* / Etiqueta del lomo):** «¿Qué ofrezco si alguien busca sobre este tema?» — La palabra *parque* anuncia: *«soy un lugar exterior con asientos»*.
- **$V$ (*Value* / Contenido del libro):** «Si me eliges, esta es la información útil que te paso».

### Paso a paso con intuición

1. Comparamos la consulta $Q$ de *banco* con la etiqueta $K$ de todas las palabras de la frase usando el [producto escalar](/glosario#producto-escalar).
2. Pasamos esas puntuaciones por **[softmax](/glosario#softmax)** para convertirlas en porcentajes que sumen 100 % (por ejemplo: 70 % atención a *parque*, 20 % a *senté*, 10 % al resto).
3. Mezclamos los contenidos $V$ según esos porcentajes. ¡Listo! Ahora el vector de *banco* ya sabe que es un asiento y no una sucursal bancaria.

### Traductor de la fórmula famosa del paper (2017)

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V$$

| Parte de la fórmula | Qué hace en realidad |
|---|---|
| $Q K^\top$ | Calcula el producto escalar entre cada palabra que busca ($Q$) y cada palabra que ofrece ($K$). |
| $\div \sqrt{d_k}$ | Divide por la raíz del tamaño del vector para evitar números gigantes que saturen `softmax` y bloqueen [backpropagation](/glosario#backpropagation). |
| $\text{softmax}(\dots)$ | Convierte las afinidades en pesos entre $0$ y $1$ que suman $100\%$. |
| $\cdot \, V$ | Hace la media ponderada de los contenidos $V$ elegidos. |

### Por qué «Multi-Head» (varias cabezas)

En vez de hacer una única búsqueda, el Transformer lanza **varias cabezas de atención en paralelo**: una puede fijarse en quién es el sujeto del verbo, otra en a qué se refiere un pronombre (*«lo»*, *«su»*) y otra en el tono de la frase.

## 3. RAG: darle chuletas verificables al modelo

Un LLM solo recuerda lo que vio durante su entrenamiento. Con **[RAG](/glosario#rag)** (*Retrieval-Augmented Generation*), antes de responder buscamos los fragmentos relevantes en nuestra propia base de datos (usando [BM25](/glosario#bm25), búsqueda por [similitud coseno](/glosario#similitud-coseno) o ambos) y se los pegamos en el contexto.

Como documentamos en la [Biblioteca de Papers](/papers), evaluar por separado **si el buscador encontró el documento correcto** y **si el LLM fue fiel a él** es clave para no ir a ciegas en producción.

## 4. Cuantización: meter modelos grandes en un ordenador normal

Un modelo de 7.000 millones de parámetros en precisión estándar (`FP16`, 2 bytes por número) ocupa unos **14 GB de RAM** solo para cargarse.

Con **[cuantización](/glosario#cuantizacion)** redondeamos cada peso a 8 bits o 4 bits (como guardar una foto en JPEG de alta calidad en lugar de RAW): el mismo modelo pasa a ocupar unos **4 GB**, cabe en un Mac normal y responde mucho más rápido porque mueve menos datos desde la memoria.
