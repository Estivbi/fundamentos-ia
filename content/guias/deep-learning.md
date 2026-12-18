---
titulo: "Lección 2 · Deep Learning desde cero"
orden: 2
nivel: 2
resumen: "Entiende sin magia cómo aprende una red neuronal: qué hace una neurona artificial con números reales, cómo reparte la culpa del error hacia atrás (backpropagation) y por qué PyTorch solo automatiza diez líneas de Python."
actualizado: "2026-12-15"
prerrequisitos:
  - matematicas
conceptosClave:
  - Neurona artificial y activación
  - Regla de la cadena (engranajes)
  - Backpropagation paso a paso
  - Conexiones residuales
fuentes:
  - titulo: "Learning representations by back-propagating errors"
    autores: "David E. Rumelhart, Geoffrey E. Hinton, Ronald J. Williams"
    anio: 1986
    url: "https://doi.org/10.1038/323533a0"
    tipo: doi
  - titulo: "Neural Networks: Zero to Hero (Micrograd y Makemore)"
    autores: "Andrej Karpathy"
    anio: 2022
    url: "https://karpathy.ai/zero-to-hero.html"
    tipo: repo
preguntasDebate:
  - "¿Por qué la diferenciación automática en modo inverso es muchísimo más rápida que probar a mover cada peso uno a uno?"
  - "¿Qué ocurre con la memoria de la GPU cuando una red tiene demasiadas capas y activamos gradient checkpointing?"
---

> **Recuerda:** pasa el ratón por cualquier palabra con subrayado punteado (como [backpropagation](/glosario#backpropagation) o [regla de la cadena](/glosario#regla-de-la-cadena)) para ver su definición sin salir de la lección.

## 1. Qué hace una neurona (con una cuenta de colegio)

Aunque su nombre suena biológico, una neurona artificial es una calculadora diminuta que hace **tres pasos**:

1. Toma una lista de entradas (un [vector](/glosario#vector), por ejemplo horas de estudio y horas de sueño).
2. Multiplica cada entrada por un peso (importancia) mediante un [producto escalar](/glosario#producto-escalar) y suma un ajuste base (*bias*).
3. Pasa el resultado por una **[función de activación](/glosario#funcion-de-activacion)** (como `ReLU`, que simplemente cambia cualquier número negativo por `0`).

**Ejemplo con números reales:**
Si `entrada = 3`, `peso = 2` y `ajuste = -1`, la neurona calcula $3 \times 2 - 1 = 5$. Como $5$ es positivo, `ReLU(5) = 5`.

¿Por qué hace falta `ReLU`? Porque sin ese pequeño quiebre no lineal, encadenar 100 capas de multiplicaciones equivaldría matemáticamente a una sola línea recta y la red no podría aprender formas complejas (como caras, voz o lenguaje).

## 2. El problema: si la red falla, ¿quién tiene la culpa?

En la [Lección 1](/guias/matematicas) vimos que entrenar consiste en reducir la **[función de pérdida](/glosario#funcion-de-perdida)** caminando en contra del **[gradiente](/glosario#gradiente)**.

El problema es que una red moderna tiene **millones o miles de millones de pesos** conectados en cadena. ¿Cómo sabemos cuánto debe subir o bajar cada peso sin probarlos uno por uno?

### La intuición de los engranajes (regla de la cadena)

Imagina tres ruedas dentadas conectadas: **A → B → C**.
- Si giras **A** una vuelta, **B** gira **2 vueltas**.
- Si giras **B** una vuelta, **C** gira **3 vueltas**.

Entonces, si giras **A** una vuelta, ¿cuánto gira **C**? Exacto: **$2 \times 3 = 6$ vueltas**.

Esa multiplicación de efectos locales es exactamente la **[regla de la cadena](/glosario#regla-de-la-cadena)**. **[Backpropagation](/glosario#backpropagation)** consiste en empezar por el error final (**C**) e ir multiplicando hacia atrás por cada engranaje hasta llegar a todos los pesos (**A**) en una sola pasada.

### Traductor de jeroglíficos

En los papers verás la regla de la cadena escrita así:

$$\frac{\partial L}{\partial x} = \sum_{y \in \text{hijos}(x)} \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial x}$$

| Símbolo | Traducción en español llano |
|---|---|
| $\frac{\partial L}{\partial x}$ | «Cuánto cambia el error final $L$ si muevo un poquito $x$» |
| $\frac{\partial L}{\partial y}$ | «La culpa que ya nos llega calculada desde el paso siguiente $y$» |
| $\frac{\partial y}{\partial x}$ | «Cuánto cambia $y$ al mover $x$ (el efecto local del engranaje)» |
| $\sum_{y}$ | «Si $x$ alimenta a varios sitios a la vez, suma todas sus culpas» |

## 3. Diez líneas de Python que explican PyTorch entero

El motor didáctico *Micrograd* de Andrej Karpathy demuestra que el corazón de PyTorch cabe en una clase diminuta. Cada número recuerda de qué operación nació y cómo repartir el error hacia atrás:

```python
class Valor:
    def __init__(self, dato: float, hijos: tuple["Valor", ...] = ()):
        self.dato = dato
        self.grad = 0.0
        self._hijos = hijos
        self._backward = lambda: None

    def __mul__(self, otro: "Valor") -> "Valor":
        salida = Valor(self.dato * otro.dato, (self, otro))
        def _backward():
            # Si z = x * y, mover x afecta a z en 'y' veces (y viceversa)
            self.grad += otro.dato * salida.grad
            otro.grad += self.dato * salida.grad
        salida._backward = _backward
        return salida
```

PyTorch o JAX hacen **exactamente esto mismo**, solo que operando sobre bloques gigantes de números en paralelo dentro de la GPU.

## 4. Tres cosas que rompen una red (y cómo se arreglan)

- **Sobrescribir en vez de sumar (`=` en lugar de `+=`):** si un peso se usa en dos ramas, sus gradientes deben acumularse.
- **Olvidar reiniciar gradientes (`zero_grad`):** antes de cada paso nuevo hay que poner `grad = 0.0` para no mezclar el error de la ronda anterior.
- **Gradientes que se apagan al viajar muy lejos:** al multiplicar muchos números menores que $1$ (por ejemplo $0{,}5 \times 0{,}5 \times 0{,}5 \dots$), la señal del error llega casi a cero a las primeras capas. Las **[conexiones residuales](/glosario#conexion-residual)** crean una autopista directa ($y = x + F(x)$) para que el gradiente cruce decenas de capas sin apagarse.
