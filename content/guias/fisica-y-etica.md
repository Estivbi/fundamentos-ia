---
titulo: "Lección 4 · Física, Cuántica e IA (información y ética)"
orden: 4
nivel: 2
resumen: "Por qué la física teórica, la mecánica cuántica y el aprendizaje profundo hablan el mismo idioma matemático, qué son las redes de tensores y por qué la ética es parte inseparable de la ingeniería de IA."
actualizado: "2026-12-15"
prerrequisitos:
  - matematicas
conceptosClave:
  - Información y entropía
  - Espacios vectoriales y cuántica
  - Redes de tensores
  - Ética y contrato social
fuentes:
  - titulo: "Cuántica: Tu futuro en juego"
    autores: "José Ignacio Latorre"
    anio: 2017
    url: "https://www.planetadelibros.com/libro-cuantica/244179"
    tipo: libro
  - titulo: "Ética para máquinas"
    autores: "José Ignacio Latorre"
    anio: 2019
    url: "https://www.planetadelibros.com/libro-etica-para-maquinas/293711"
    tipo: libro
preguntasDebate:
  - "¿Debería exigirse una auditoría pública de errores y sesgos a cualquier sistema de IA usado en sanidad, justicia o empleo?"
  - "¿Qué te parece más prometedor a corto plazo: usar ideas de física para mejorar la IA clásica (redes de tensores, difusión) o esperar al hardware cuántico?"
---

> **Recuerda:** pasa el ratón por las palabras subrayadas (como [entropía](/glosario#entropia) o [redes de tensores](/glosario#red-de-tensores)) para leer su definición sin salir de aquí.

## 1. Por qué la física y la IA hablan el mismo idioma

A primera vista parecen campos distintos, pero si quitas la jerga descubres que trabajan con **las mismas tres herramientas**:

1. **Vectores y rotaciones:** en IA, un texto es un [vector](/glosario#vector) en un [espacio latente](/glosario#embedding) que transformamos multiplicándolo por matrices. En mecánica cuántica, el estado de una partícula ($|\psi\rangle$) es también un vector que evoluciona multiplicándolo por matrices unitarias.
2. **Probabilidad y [entropía](/glosario#entropia):** cuando un LLM duda entre varias palabras posibles tras pasar por [softmax](/glosario#softmax), medimos su incertidumbre con la entropía de Shannon. En física estadística y cuántica se usa exactamente la misma idea matemática para medir el desorden o el entrelazamiento de un sistema.
3. **Difusión física → IA generativa:** los modelos actuales que generan imágenes o vídeo no nacieron en informática clásica; copian las ecuaciones físicas de cómo se difunde una gota de tinta en agua y aprenden a rebobinar esa película paso a paso.

## 2. Qué son las redes de tensores (sin miedo al nombre)

Imagina que tienes un sistema cuántico con solo 50 partículas. Describir todas sus combinaciones posibles a la vez necesitaría $2^{50}$ números — más memoria de la que cabe en un superordenador.

Para resolverlo, los físicos inventaron las **[redes de tensores](/glosario#red-de-tensores)**: en lugar de guardar una tabla gigantesca imposible, la descomponen en una cadena de bloques pequeños conectados entre sí que guardan solo las relaciones realmente importantes.

**¿Por qué importa en IA?** Porque las matrices de pesos de un LLM también son enormes y redundantes. Hoy se investigan las redes de tensores para:
- **Comprimir modelos** (complementando a la [cuantización](/glosario#cuantizacion)) con menor pérdida de calidad.
- **Entender teóricamente** qué patrones puede representar una red profunda y por qué generaliza a datos nuevos.

## 3. Ética para máquinas y un nuevo contrato social

Como explica el físico teórico **José Ignacio Latorre** en *Ética para máquinas*, entender cómo funcionan las ecuaciones no basta: cuando una máquina empieza a cribar currículums, diagnosticar pruebas médicas o recomendar sentencias, **el problema deja de ser solo matemático y pasa a ser cívico**.

Tres hábitos concretos que separan el *hype* de la ciencia honesta:
- **Medir límites, no solo aciertos:** reportar cuándo falla un sistema y cuál es su [latencia p99](/glosario#latencia-p99), no solo el mejor ejemplo bonito.
- **Citar fuentes primarias verificables:** distinguir claramente entre teoría demostrada, experimento propio y opinión abierta.
- **Publicar trabajo reproducible:** compartir código, semillas y datos de prueba, como en [nuestro experimento de RAG local](/experimentos/rag-local).
