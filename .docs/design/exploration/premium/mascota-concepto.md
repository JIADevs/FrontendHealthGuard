# Mascota de Helu · Concepto (validado el 2026-11-28)

> **Exploración validada, todavía no vigente.** Define qué es la mascota antes de decidir cómo se ve. Pasa a [`../../system/MASTER.md`](../../system/MASTER.md) §9 junto con el resto de la dirección A + C, y se anota en el [`CHANGELOG`](../../CHANGELOG.md).
>
> 2026-11-28 · Fuentes: [`BackendHealthGuard/.docs/product/vision.md`](../../../../../BackendHealthGuard/.docs/product/vision.md), [`personas.md`](../../../../../BackendHealthGuard/.docs/product/personas.md), MASTER §1–§2, §8–§11, y el PRD de Misiones.

## Decisión 2026-11-28: dos piezas, dos roles

Las cinco decisiones se validaron con un cambio en la tercera. **No es «símbolo o personaje»: son los dos, con roles separados.**

| | **Helu** (la mascota azul, versión sobria) | **El Latido** (la línea del latido) |
|---|---|---|
| Qué es | La cara de los mensajes: Helu hablando | La respuesta del sistema a lo que la persona hace |
| Dónde | Bienvenida, saludo de Inicio, recomendaciones y consejos, respuestas de la IA, estados vacíos, celebración de una misión | Botones que esperan al servidor (guardar, tomar, subir, iniciar sesión), «Tirar para actualizar», la confirmación de una acción |
| Cómo se ve | Personaje con volumen y rasgos sobrios, 30–130 px | Solo la línea, en el color del texto del botón (blanca en el primario, azul en el secundario), 14 px de alto |
| Cómo se mueve | Reposo, pensando, mensaje, celebra | Late mientras carga; al confirmar, la misma línea se dobla en ✓ |

**Reglas del Latido en los controles**

1. **Reemplaza al spinner**, no a los esqueletos: una pantalla que carga sigue mostrando la forma del contenido.
2. **Solo en acciones que esperan al servidor** o que confirman algo importante. La respuesta básica a cualquier toque sigue siendo que el botón se hunda.
3. **El ancho del botón no cambia.** En un botón grande el texto pasa a gerundio («Iniciando sesión…»). En un botón chico dentro de una fila («Tomar»), la línea ocupa el lugar del texto y al confirmar queda el ✓; después la fila pasa al chip «✓ Tomado».
4. **Si falla, la línea se desvanece**, el botón vuelve a su texto y el error se explica debajo. **Nunca queda plana:** en un electrocardiograma una línea plana es grave.
5. **Nunca en rojo** ni con picos agresivos.

**Qué cambia respecto del borrador**

- Decisión 3: Helu (personaje) para hablar, Latido (símbolo) para responder.
- El riesgo del criterio B (la mascota es una pastilla y habla de medicamentos) sigue en pie, pero baja: Helu solo aparece cuando hay un mensaje, no como símbolo de toda la app.
- Validadas sin cambios: 1 (es Helu hablando), 2 (calmada, precisa, cercana), 4 (sin nombre propio) y 5 (habla en plural).

**Racha (2026-11-28).** La llama se reemplaza por un **corazón premium con los colores de Helu, la mascota**: el mismo degradado vertical de azules (`#6C93E6 → #2A55C4 → #18378C`), el sombreado en el borde derecho, el brillo arriba a la izquierda y la sombra neutra en el piso. Lleva además un filo de luz y una línea de electrocardiograma fina, con una animación física (anticipación, latido doble, anillo, partículas y la línea que se dibuja); anillo y partículas también en esos azules. Al no ser rojo, la regla «rojo = error» queda sin excepciones. Es de la misma familia que el Latido: quieto en reposo, late cuando la racha suma (al guardar el check-in), mientras el número sube y el día se marca en la semana. **Ajuste por leyes de UX (2026-11-28):** la racha diaria responde al tocar (optimista, menos de 400 ms): el día se marca con ✓, el número sube con un giro vertical y el corazón da **un solo latido**. La animación completa (anticipación, latido doble, anillo, partículas y línea) queda **solo para los hitos**: 7 y 30 días o un récord nuevo. Si el guardado falla, todo vuelve atrás y se explica qué pasó.

Mockups y demos: bloque A + C y laboratorio de movimiento («Botón · carga y confirmación», «Tomar → Tomado», «Mascota · Helu», «Misión completada») de [`index.html`](./index.html).

## Por qué hacía falta este documento

Hoy la mascota está definida solo por su forma: MASTER §9 dice «personaje en forma de cápsula azul con degradado, barriga blanca lisa (sin cruz), mejillas rosadas y brazos azules», y después lista sus poses y en qué momentos aparece. Ningún documento dice **qué representa, qué rol cumple, qué personalidad tiene ni cómo se llama**.

Sin eso, cada rediseño se juzga por gusto: plana, con volumen, tierna, sobria. Este documento fija el criterio para elegir la forma.

## 1. Para qué existe

Helu ayuda a pacientes y cuidadores a gestionar su identidad de salud: documentos, agenda, tratamientos y el vínculo de cuidado entre personas. La información de salud vive repartida entre PDFs, chats y memoria, y el sistema de salud llena al paciente de trámites. Una de las cuatro capacidades del producto es el **acompañamiento** (visión, «Propuesta de valor»).

**La mascota es la voz de Helu cuando la app habla por sí misma.** No muestra datos de la persona: esos los muestra la interfaz. Aparece cuando Helu tiene algo propio que decir:

- **Recomienda el siguiente paso** («Sube la orden antes del jueves»).
- **Cuenta que hizo algo por la persona** (la IA leyó y clasificó un documento).
- **Recibe** en un estado vacío o en el primer uso.
- **Reconoce un cierre real**: una misión completada que el servidor confirmó.

> **A validar (1).** ¿La mascota es *Helu hablando* o *un personaje que vive dentro de Helu*? Recomendación: **Helu hablando**. Así no hace falta explicar quién es, y su voz y la de la marca son una sola.

## 2. Rol: acompañante, no médico

| Es | No es |
|---|---|
| Un acompañante que ordena y recuerda | Un médico, enfermero ni asistente clínico |
| Quien dice cuál es el siguiente paso | Quien diagnostica, interpreta resultados o recomienda tratamientos |
| Quien avisa qué hizo la app (leyó, guardó, programó) | Quien decide por la persona |
| Una presencia breve en momentos puntuales | Un personaje permanente en cada pantalla |

El paciente crónico quiere encontrar rápido y saber qué tiene hoy. El cuidador quiere saber siempre en nombre de quién actúa. Ninguno de los dos necesita un amigo que lo entretenga. Los dos agradecen que alguien les diga, sin vueltas, qué sigue.

## 3. Personalidad: tres rasgos

| Rasgo | Qué significa | Se nota en | Nunca |
|---|---|---|---|
| **Calmada** | La salud ya genera ansiedad: Helu baja el tono, no lo sube | Movimiento lento y contenido; nada de urgencia visual; colores sin alarma | Rojo, sacudidas, mayúsculas, «¡no te olvides!» |
| **Precisa** | Dice lo justo y lo correcto, y sabe de qué habla | Frases cortas con el dato concreto (fecha, lugar, documento); forma geométrica y limpia | Adornos, rodeos o datos inventados; frases vagas («algo salió mal») |
| **Cercana** | Trata a la persona como un adulto que se está cuidando | Tuteo neutro; un gesto propio cuando habla; celebra lo que importa | Infantilizar (diminutivos, rasgos de bebé), culpar, sermonear |

El orden importa: **calmada y precisa primero, cercana después.** Si un diseño gana calidez a costa de calma o precisión, no sirve. Esto explica por qué las versiones con ojos grandes, mejillas y saltos repetidos se sintieron «tiernas»: subían la cercanía y bajaban las otras dos.

> **A validar (2).** ¿Estos tres rasgos y en este orden?

## 4. Qué nunca hace

Sale de las reglas que ya existen (MASTER §8, §9, §14 y el PRD de motivación) y de la personalidad:

1. **Nunca aparece sobre datos clínicos** (dosis, resultados, autorizaciones), en confirmaciones de borrado ni en el aviso de modo gestión.
2. **Nunca da consejos médicos** ni interpreta un resultado. Si algo requiere un profesional, lo dice así.
3. **Nunca celebra algo que el servidor no confirmó**, ni celebra con confeti, sonidos o premios canjeables.
4. **Nunca culpa ni presiona**: no hay «perdiste tu racha» ni «te faltan 2». El progreso se dice en positivo.
5. **Nunca aparece más de una vez por pantalla**, y nunca sin tener algo que decir (no es decoración).
6. **Nunca habla por el médico** ni por la EPS: dice lo que Helu sabe, no lo que otro decidió.
7. **Nunca se mueve si la persona pidió movimiento reducido** o apagó las celebraciones.

## 5. Símbolo: con qué criterios se elige la forma

La forma tiene que cumplir seis criterios. Los primeros dos son los que más pesan.

| # | Criterio | Por qué |
|---|---|---|
| A | **Pertenece a la salud sin ser clínico ni alarmante** | Es una app de salud, pero no un hospital |
| B | **Representa todo Helu, no un módulo** | Helu es documentos, agenda, misiones y cuidado; no solo medicamentos |
| C | **Se lee a 16 px** | Va en filas, avisos y como ícono |
| D | **Tiene un gesto propio para cada estado** (reposo, pensando, mensaje, celebra) | El movimiento es su forma de hablar |
| E | **Es propio de Helu**: no se parece a otras marcas ni a asistentes de IA genéricos | Identidad |
| F | **Encaja en la A + C**: plana, sobria, un solo color de marca | Coherencia con el resto de la interfaz |

### Las tres candidatas actuales contra esos criterios

| | A · Salud sin alarma | B · Todo Helu | C · 16 px | D · Gestos propios | E · Propio | F · A + C |
|---|---|---|---|---|---|---|
| **Mascota actual** (cápsula con cara, versión premium) | ✓ | ✗ Una pastilla habla de medicamentos | ~ Se pierde la cara | ✓ Saluda, mira, celebra | ✓ Ya es de Helu | ✗ Única pieza con volumen y con cara |
| **Cápsula que se abre** | ✓ | ✗ Medicamento | ✓ | ✓ Se abre y entrega | ✓ | ✓ |
| **Latido** (cuerpo que respira + línea del latido) | ~ El electrocardiograma puede evocar urgencias si no es calmo | ✓ «Tu salud al día» abarca todo | ✓ | ✓ El latido doble habla; el latido se vuelve ✓ | ~ Los círculos son comunes; la línea lo hace propio | ✓ |

**Lectura.** La mascota actual y la Cápsula fallan en el criterio B: representan una parte de Helu. El Latido es la única que cumple los seis, con dos condiciones. Su línea tiene que ser siempre calma, nunca roja y sin picos agresivos. Y su movimiento es lo que la hace propia.

> **A validar (3).** La pregunta de fondo no es «cuál dibujo», sino **símbolo vivo o personaje con cara**:
>
> - **Símbolo vivo (Latido).** Cumple los criterios, es sobrio y transmite compañía solo con el movimiento. Recomendado.
> - **Personaje con cara (mascota actual).** Da más calidez inmediata y continuidad con lo que ya existe. El costo es representar solo los medicamentos y ser la única pieza «dibujada» en una interfaz plana. Si se elige este camino, conviene revisar la forma para que no sea solo una pastilla.

## 6. Nombre

> **A validar (4).** Recomendación: **sin nombre propio.** La mascota es Helu, y la voz es la de la marca («Helu te recuerda…»). Un nombre aparte obliga a presentarla, suma un personaje que explicar y empuja hacia lo infantil.
>
> Si se decide darle un nombre: corto, sin diminutivos («-ito», «-ita») y que no sea un nombre de persona, para no confundirse con el cuidador o el médico.

## 7. Cómo habla

Sigue MASTER §11: tuteo neutro colombiano, frases cortas, verbos al inicio, el objetivo antes que el trámite y el progreso en positivo.

| Momento | Estado | Ejemplo |
|---|---|---|
| Recomendación | Mensaje | «Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.» |
| La IA lee un documento | Pensando → Mensaje | «Leyendo tu orden médica…» → «Es una orden de Ortopedia. ¿La guardo en "Rodilla derecha"?» |
| Estado vacío | Reposo | «Todavía no tienes citas. Agrega la próxima y te avisamos antes.» |
| Error o sin permiso | Pensando | «Necesitamos tu cámara para escanear. Puedes activarla en los ajustes del teléfono.» |
| Misión completada | Celebra | «Completaste tu misión: ya tienes los resultados de tu resonancia.» |

> **A validar (5).** ¿Habla en plural («te avisamos», como hoy en la app) o en singular («te aviso»)? Recomendación: **plural**. Es la voz de Helu como servicio, coincide con el copy existente y evita que parezca una persona.

## 8. Dónde aparece y en qué estado

Mantiene las reglas de MASTER §9 y las ordena por estado:

| Estado | Cuándo | Tamaño |
|---|---|---|
| **Reposo** | Bienvenida, primer uso, estados vacíos | 60–130 |
| **Pensando** | La IA está leyendo; errores recuperables y «no encontrado» | 36–110 |
| **Mensaje** | Recomendaciones y consejos; respuesta de la IA | 30–80 |
| **Celebra** | Solo al completar una misión confirmada por el servidor; subir de nivel, sin animación | 100–130 |

Una por pantalla, como máximo. Nunca en las situaciones de la sección 4.

## 9. Resumen de las decisiones (borrador original)

1. La mascota es **Helu hablando**, no un personaje aparte.
2. Personalidad: **calmada, precisa y cercana**, en ese orden.
3. **Símbolo vivo (Latido)** o personaje con cara. Recomendado: símbolo vivo.
4. **Sin nombre propio.**
5. Habla en **plural** («te avisamos»).

## Siguiente paso

1. La forma ya está elegida: Helu en su versión sobria para los mensajes y el Latido para los controles.
2. Se actualiza MASTER §9 con el concepto, las reglas de la sección 4 y la tabla de estados.
3. En `@helu/ui`: `Mascot` con los cuatro estados, animado con Reanimated, que reemplaza al estático de `apps/mobile/src/components/brand/Mascot.tsx`, y el Latido como estado de carga del `Button` (reemplaza al `Spinner` dentro de los botones).
