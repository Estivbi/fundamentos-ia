---
titulo: "Lección 1 · Matemáticas para IA (desde cero)"
orden: 1
nivel: 1
resumen: "Empieza sin saber nada de notación matemática: entiende con ejemplos cotidianos qué es un vector, cómo compara textos una IA y cómo aprende bajando una montaña de error. Pasa el ratón por las palabras subrayadas para ver su definición al instante."
actualizado: "2026-12-11"
prerrequisitos: []
conceptosClave:
  - Vector y mapa de significados
  - Producto escalar con números reales
  - Similitud coseno
  - Gradiente y tasa de aprendizaje
fuentes:
  - titulo: "Mathematics for Machine Learning (Capítulos 2, 3 y 7)"
    autores: "Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong"
    anio: 2020
    url: "https://mml-book.github.io/"
    tipo: libro
  - titulo: "Adam: A Method for Stochastic Optimization"
    autores: "Diederik P. Kingma, Jimmy Ba"
    anio: 2014
    url: "https://arxiv.org/abs/1412.6980"
    tipo: arxiv
preguntasDebate:
  - "¿Qué símbolo matemático te costaba más entender cuando empezaste a leer artículos de IA?"
  - "¿En qué casos reales prefieres medir similitud con coseno frente a distancia clásica (euclídea)?"
---

> **Cómo leer esta lección:** Todas las palabras con subrayado punteado (como [vector](/glosario#vector) o [espacio latente](/glosario#embedding)) tienen definición instantánea: **pasa el ratón por encima o tócalas** y la verás sin salir de aquí.

## 1. Qué es un vector (sin fórmulas raras)

Un ordenador no entiende palabras como *"gato"*, *"perro"* o *"película de acción"*. Solo sabe trabajar con números.

Imagina que quieres describir cualquier película usando **solo dos notas del 0 al 10**: cuánta **acción** tiene y cuánto **romance** tiene.

| Película | Acción | Romance | Su [vector](/glosario#vector) |
|---|---:|---:|---|
| *Mad Max* | 9 | 1 | `[9, 1]` |
| *John Wick* | 10 | 1 | `[10, 1]` |
| *Titanic* | 2 | 9 | `[2, 9]` |

¡Enhorabuena! Acabas de entender qué es un **[vector](/glosario#vector)**: simplemente una **lista ordenada de números**.

En un modelo de lenguaje real (como GPT o Gemini), en lugar de solo 2 características (*acción* y *romance*), cada palabra o frase se describe con **cientos o miles de números** (por ejemplo, 768 o 1536). A esa lista de números que captura el significado la llamamos [embedding](/glosario#embedding), y al mapa imaginario donde viven todas esas listas lo llamamos **[espacio latente](/glosario#embedding)**.

## 2. Cómo sabe la IA si dos cosas se parecen: el producto escalar

Queremos una operación muy rápida para saber si *Mad Max* `[9, 1]` se parece más a *John Wick* `[10, 1]` o a *Titanic* `[2, 9]`.

Hacemos lo más simple posible: **multiplicamos número con número (acción con acción, romance con romance) y sumamos los resultados**:

- **Mad Max vs. John Wick:** $(9 \times 10) + (1 \times 1) = 90 + 1 = \mathbf{91}$ *(número alto → muy parecidas)*
- **Mad Max vs. Titanic:** $(9 \times 2) + (1 \times 9) = 18 + 9 = \mathbf{27}$ *(número mucho más bajo → poco parecidas)*

Esa operación —multiplicar posición a posición y sumar— es el famoso **[producto escalar](/glosario#producto-escalar)** (*dot product*).

### Traductor de jeroglíficos (para no asustarte en los papers)

Ahora que ya sabes hacerlo con los dedos, mira cómo escriben **exactamente esa misma cuenta** los artículos científicos:

$$\mathbf{u} \cdot \mathbf{v} = \sum_{i=1}^{d} u_i v_i$$

No tiene ningún misterio. Aquí tienes la traducción símbolo por símbolo:

| Símbolo en el paper | Cómo se lee en español llano | En nuestro ejemplo |
|---|---|---|
| $\mathbf{u}, \mathbf{v}$ | Dos vectores (dos listas de números) | `[9, 1]` y `[10, 1]` |
| $\mathbf{u} \in \mathbb{R}^d$ | «$\mathbf{u}$ es una lista de $d$ números reales» | $d = 2$ (acción y romance) |
| $\mathbf{u} \cdot \mathbf{v}$ | Producto escalar de $\mathbf{u}$ y $\mathbf{v}$ | Multiplicar por parejas y sumar |
| $\sum_{i=1}^{d} u_i v_i$ | «Suma $u_1 \cdot v_1 + u_2 \cdot v_2 + \dots$ hasta el último elemento $d$» | $(9 \times 10) + (1 \times 1) = 91$ |

## 3. El truco de la similitud coseno (ignorar el tamaño)

El producto escalar tiene una pequeña trampa: si multiplicamos una lista por 10, el resultado se dispara aunque el contenido sea el mismo. Por ejemplo, imagina un artículo corto sobre perros y un libro entero sobre perros: hablan de lo mismo, pero uno es mucho más grande.

Para comparar **solo la dirección** (el tema) e ignorar el tamaño (la longitud de la flecha), dividimos el producto escalar por la longitud de ambos vectores. A eso se le llama **[similitud coseno](/glosario#similitud-coseno)**:

$$\text{similitud\_coseno}(\mathbf{u}, \mathbf{v}) = \frac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\|_2 \, \|\mathbf{v}\|_2}$$

- $\|\mathbf{u}\|_2$ se lee «la longitud (norma) del vector $\mathbf{u}$» — es el teorema de Pitágoras de toda la vida: $\sqrt{9^2 + 1^2} = \sqrt{82} \approx 9{,}05$.
- El resultado siempre queda limpio entre **$-1$ y $+1$**:
  - **$+1$:** apuntan al mismo sitio (significado idéntico).
  - **$0$:** forman un ángulo de 90° (no tienen nada que ver).
  - **$-1$:** apuntan en sentido contrario (opuestos).

### El código real en Python (7 líneas)

```python
import math

def similitud_coseno(u: list[float], v: list[float]) -> float:
    producto = sum(a * b for a, b in zip(u, v))
    longitud_u = math.sqrt(sum(a * a for a in u))
    longitud_v = math.sqrt(sum(b * b for b in v))
    return 0.0 if longitud_u == 0 or longitud_v == 0 else producto / (longitud_u * longitud_v)

print(round(similitud_coseno([9, 1], [10, 1]), 3))  # 0.999 -> casi idénticas
print(round(similitud_coseno([9, 1], [2, 9]), 3))   # 0.324 -> muy distintas
```

Esta única operación está detrás tanto de un buscador [RAG](/glosario#rag) como de la [atención en un Transformer](/guias/arquitecturas-llm).

## 4. Cómo aprende una IA: bajar una montaña con niebla

Entrenar una red neuronal consiste en ajustar sus botones internos (los **pesos** $\theta$) para que se equivoque lo menos posible.

1. Medimos cuánto se equivoca con un número llamado **[función de pérdida](/glosario#funcion-de-perdida)** ($L$). Cuanto más alto, peor.
2. Imagina que estás en una montaña cubierta de niebla: tu altura es el error y quieres llegar al fondo del valle.
3. No ves el mapa entero, pero sí notas con los pies **hacia dónde inclina el suelo**. Esa inclinación es el **[gradiente](/glosario#gradiente)** ($\nabla L$).
4. Das un paso en dirección contraria a la subida. El tamaño de tu paso es la **[tasa de aprendizaje](/glosario#tasa-de-aprendizaje)** ($\eta$).

En los papers, ese paso de aprendizaje se escribe en una sola línea:

$$\theta_{\text{nuevo}} = \theta_{\text{actual}} - \eta \, \nabla L(\theta_{\text{actual}})$$

- Si $\eta$ es **muy grande**, das zancadas enormes y te pasas el valle de largo.
- Si $\eta$ es **muy pequeña**, avanzas a paso de hormiga y el entrenamiento tarda horas.

## 5. De SGD a Momentum y Adam (en llano)

| Optimizador | Analogía física | Por qué se usa |
|---|---|---|
| **SGD** | Bajar paso a paso mirando solo el suelo actual | Sencillo y gasta poquísima memoria |
| **Momentum** | Soltar una bola pesada que coge inercia | No se frena en baches pequeños ni oscila tanto |
| **Adam** | Una bola inteligente que ajusta el tamaño del paso en cada dirección por separado | Es el estándar en Deep Learning porque converge rápido casi sin afinarlo |

En la siguiente lección ([Deep Learning desde cero](/guias/deep-learning)) veremos cómo calcula la red ese gradiente para millones de botones a la vez mediante [backpropagation](/glosario#backpropagation).
