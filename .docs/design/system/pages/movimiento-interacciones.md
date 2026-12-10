# Override · Movimiento, transiciones e interacciones

> **v3 (A + C, 2026-12-09):** los valores de movimiento los define la página A + C (sección Movimiento, `DS_MOTION`, y el laboratorio) y su resumen en `MASTER.md` §10. Donde este archivo diga otra cosa (canto que baja 3 px, rebote corto, confeti, entrada desde la derecha), manda la v3. Este archivo queda como contexto de reglas que la v3 no cambió (optimismo, umbrales de los gestos, háptica).
>
> Manda sobre `MASTER.md` §10 para todo lo que se mueve o responde al usuario: transiciones entre pantallas, hojas y modales, botones, controles, feedback de acciones y momentos de motivación. Vista previa interactiva: [`../movimiento.html`](../movimiento.html).

## 1. Para qué se mueve algo en Helu

El movimiento **comunica**, no decora. Cada animación responde a una de estas cuatro preguntas; si no responde ninguna, no se anima.

| Pregunta del usuario | Lo que comunica el movimiento | Ejemplo |
|---|---|---|
| **¿Me escuchó?** | Respuesta inmediata al toque | El botón baja 3 px; el chip se marca |
| **¿Dónde estoy?** | Continuidad espacial | El detalle entra desde la derecha; la hoja sube desde abajo |
| **¿Qué cambió?** | El estado nuevo | La toma pasa de «Tomar» a «✓ Tomado»; el nodo se pone verde |
| **¿Funcionó?** | El resultado | Toast «Cita guardada»; la llama crece al sumar el día |

Público adulto y mayor en contexto de salud: movimiento **corto, suave y predecible**. Nada que maree, nada que distraiga de un dato clínico.

## 1b. Reglas de base (v2.5)

Salen de leyes de UX conocidas; la ley va entre paréntesis para que se pueda buscar.

1. **Un movimiento, un significado** (similaridad). Cada patrón de la tabla de abajo significa una sola cosa en toda la app. Si dos cosas distintas se mueven igual, la persona cree que son lo mismo.
2. **El feedback ocurre donde se tocó** (proximidad). La señal principal es el cambio en el mismo elemento: la fila, el chip, el nodo. El toast de arriba la completa, nunca es la única señal.
3. **Se anima el contenedor, no sus partes** (región común). La tarjeta entra, sale o se mueve entera. El escalonado va entre tarjetas o grupos, nunca entre el título y el texto de una misma tarjeta.
4. **Primero se ve, después se guarda** (umbral de Doherty, < 400 ms). En acciones de bajo riesgo, el estado cambia al tocar y se guarda en segundo plano. Ver §8.
5. **Lo que importa es el mejor momento y el final** (pico-final). Los momentos de nivel medio o alto (§7) se reservan para cuando la app de verdad le resolvió algo a la persona, y los errores terminan en un estado positivo cuando se resuelven.

### Diccionario de movimiento

| Patrón | Significa | Se usa en | No se usa para |
|---|---|---|---|
| Entra desde la derecha | Bajé un nivel | Detalle de cita, documento, ciclo, misión | Pestañas, formularios de creación |
| Sube desde abajo | Tarea temporal que se cierra | Hojas, formularios de creación | Navegación entre secciones |
| Fundido cruzado (*fade through*: sale 100 ms, después entra 150–250 ms) | Mismo lugar, otro contenido | Pestañas internas, segmentado, «Tomar» → «✓ Tomado» | Cambio de nivel |
| Rebote corto (`ease-spring`) | Salió bien | Chip marcado, nodo desbloqueado, insignia, número de racha | Errores, borrados, datos clínicos |
| Resaltado de borde de 1,2 s | Esto es nuevo o aquí quedaste | Elemento nuevo en una lista, campo donde se retoma un borrador | Errores (usan su propio mensaje) |
| Halo que late (1,8 s, bucle) | Estás aquí | Paso actual de la misión | Carga o espera |
| Destello que recorre (bucle) | Estoy trabajando | «La IA está leyendo…» | Ubicación o pasos |
| Esqueleto | Ya viene el contenido | Carga de pantalla y de listas | Acciones del usuario (usan el botón en carga) |
| Colapso con fundido | Ya no está | Quitar de una lista o de una mochila | Ocultar algo que sigue existiendo |

## 2. Tokens de movimiento

| Token | Valor | Uso |
|---|---|---|
| `--motion-instant` | 100 ms | Color o fondo al presionar, cambio de check |
| `--motion-fast` | 150 ms | Botón presionado, interruptor, salida de toast |
| `--motion-base` | 250 ms | Chips, pestañas, fundido de contenido, entrada de toast |
| `--motion-slow` | 350 ms | Pantallas (push/pop), hojas y modales al entrar |
| `--motion-emphasis` | 600–900 ms | Desbloqueo de paso, llama de racha, anillo de progreso |
| `--motion-celebration` | ≤ 1 200 ms | Celebración de misión (una vez) |
| `--motion-ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | **Entrar**: desacelera al llegar |
| `--motion-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | **Salir**: acelera al irse |
| `--motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Cambios dentro de la misma pantalla |
| `--motion-ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Rebote corto solo en confirmaciones positivas (chip, nodo, insignia) |
| Resorte nativo | `damping 18 · stiffness 220 · mass 1` | Hojas y gestos en móvil (Reanimated) |

**Reglas de duración:**
- **Salir dura entre el 60 y el 70 % de entrar.** La hoja entra en 350 ms y sale en 220 ms.
- **«Fundido cruzado» = *fade through*** cuando cambia el contenido dentro de una pantalla (pestañas internas, «Tomar» → «✓ Tomado», un banner que pasa de error a éxito): el contenido anterior **sale** con fundido en 100 ms (`--motion-instant`, lineal) y **después entra** el nuevo en 150 ms. Si es una vista completa (las pestañas internas de Agenda), entra en 250 ms subiendo 4 px (`--motion-ease-standard`). **Nunca hay dos contenidos encimados**: tienen alturas distintas y se leerían uno sobre otro. Si se toca otra pestaña a mitad de camino, la animación se corta y entra directo la última elegida. Entre pantallas completas (barra inferior) la pestaña nueva entra en 250 ms subiendo 4 px, igual que las pestañas internas de Agenda; la anterior se va al instante, porque cada pantalla cubre todo el fondo.
- Escalonado de listas: 40 ms por elemento, máximo 6 elementos; el resto aparece de una vez. **Si la lista tiene grupos** («Hoy», «Mañana», «Esta semana»), se escalona por grupo y cada grupo entra completo (chunking: la persona lee grupos, no filas sueltas).
- Se anima el contenedor completo (tarjeta, fila, grupo); nunca sus partes por separado.
- **Secuencias encadenadas** (check-in, paso de misión): todo termina en **1,2 s o menos** y el toast entra cuando termina la animación, no al mismo tiempo, para que no compitan.
- Máximo **1 o 2 elementos animados a la vez** por pantalla.

## 3. Transiciones entre pantallas

| Navegación | Móvil (React Navigation) | Web (Next.js) | Por qué |
|---|---|---|---|
| **Avanzar a un detalle** (cita, documento, ciclo, misión) | `slide_from_right` (nativo), 350 ms | Fundido + 8 px hacia arriba, 250 ms | Más profundo = desde la derecha |
| **Continuidad al abrir** (tarjeta → detalle) | El ícono y el color del tipo de la tarjeta se repiten en la cabecera del detalle, en el mismo lugar. La transición compartida (el ícono viaja) es opcional: las de Reanimated siguen siendo experimentales | El ícono viaja con *View Transitions* (`view-transition-name`) cuando el navegador la soporta; si no, fundido | La persona no tiene que recordar qué abrió (Miller) |
| **Volver** | Desliza a la derecha + gesto de borde (iOS) / botón atrás (Android) | Fundido, 150 ms | Dirección inversa; nunca bloquear el gesto del sistema |
| **Cambiar de pestaña** (Documentos, Agenda, Inicio, Mochilas, Más) | La pestaña nueva entra en 250 ms subiendo 4 px (Reanimated), **sin** deslizar de lado | Cambio inmediato + resaltado de la barra lateral (150 ms) | Las pestañas son hermanas, no hay jerarquía |
| **Pestañas internas** (Calendario, Citas, Medicamentos, Bienestar) | El indicador del segmentado se desliza 250 ms; el contenido hace *fade through*: sale en 100 ms y entra en 250 ms subiendo 4 px | Igual | Mismo contenedor, otro contenido. Sin deslizar de lado (eso significa «bajé un nivel») y sin dos listas encimadas |
| **Formulario de creación** (nueva cita, nuevo medicamento) | `slide_from_bottom` / `fullScreenModal`, 350 ms | Modal de 560 px: escala 0,96 → 1 + fundido, 250 ms | Es una tarea temporal que se cierra hacia abajo |
| **Acción rápida** (toma, check-in, paso de misión, filtros) | Hoja inferior con resorte; fondo oscuro con fundido de 250 ms | Modal centrado | Sale desde donde se tocó (abajo) |
| **Celebración** | Fundido + escala 0,9 → 1 de la mascota | Igual | Momento especial, sin desplazar |
| **Abrir desde una notificación** | Directo a la pantalla, con la hoja de acción abierta (por ejemplo «¿Tomaste esta dosis?») | — | El push lleva al flujo, no a la bandeja |
| **Entrar o salir del modo gestión** | Fundido de 250 ms + el banner de color entra desde arriba | Igual | Cambio de contexto visible e inequívoco |
| **Carga de pantalla** | Esqueleto inmediato; el contenido entra con fundido de 150 ms | Igual | Sin spinner a pantalla completa |

**Implementación:**
- **Móvil:** mantener las animaciones nativas de `native-stack` (ya configuradas). En las pestañas (`bottom-tabs` v7) **no** usar `animation: 'fade'`: anima la opacidad con `Animated` desde JS y, en un iPhone real, cambiar rápido entre pestañas podía dejar Inicio en blanco. La entrada la hace cada escena con Reanimated (`TabSceneFade`, vía `screenLayout`): 250 ms subiendo 4 px. Para hojas, gestos y microinteracciones se recomienda **`react-native-reanimated`** (incluido en Expo) en lugar de `Animated`, porque corre en el hilo de UI y es interrumpible.
- **Web:** transiciones CSS con tokens. Para cambios de ruta, la *View Transitions API* cuando el navegador la soporte; si no, fundido simple. No hace falta una librería de animación.

## 4. Hojas inferiores y modales

| Momento | Movimiento |
|---|---|
| Abrir | El fondo pasa de 0 a 50 % en 250 ms; la hoja sube con resorte (≈ 350 ms) |
| Arrastrar | La hoja sigue el dedo en tiempo real; umbral de 8 px antes de empezar a arrastrar |
| Soltar | Si bajó más del 30 % o con velocidad > 800 px/s, se cierra; si no, vuelve con resorte |
| Cerrar | Baja con `--motion-ease-in` en 220 ms; el fondo se desvanece |
| Con cambios sin guardar | Al intentar cerrar, la hoja rebota hasta su lugar y aparece «¿Descartar los cambios?» |
| Teclado | La hoja sube con el teclado; el campo con foco queda visible |
| Modal web | Escala 0,96 → 1 + fundido (250 ms), cierre en 150 ms; `Esc` cierra; el foco queda atrapado dentro y vuelve al disparador al cerrar |

## 4b. Acciones al deslizar (v2.34)

Las tarjetas de lista en móvil (cita, medicamento, documento, mochila), las filas del día del Calendario (cita, toma, tarea) y los enlaces activos de Compartidos (v2.35) no llevan «⋮»: sus acciones aparecen al deslizar, con paneles de color a toda la altura (como la lista de chats de iOS). Demo interactiva: [`../movimiento.html#deslizar`](../movimiento.html#deslizar). Qué acción va en cada tarjeta: [`componentes.md`](../componentes.md) («SwipeRow») y el módulo 14 de los mockups. **Qué no se desliza:** una fila cuya única acción es abrirla o hacerla (check-in, paso de misión, enlace vencido o revocado); tocarla basta y no tiene «Más».

| Momento | Regla |
|---|---|
| Empezar | Solo si el dedo se mueve más en horizontal que en vertical: más de 10 px y 1,5 veces el desplazamiento vertical. Si no, la lista hace scroll |
| Arrastrar | La tarjeta sigue al dedo 1:1, sin animación. Los paneles crecen debajo, cada uno con la misma parte del espacio; la principal queda en el extremo. A la izquierda: «Más» y la principal; a la derecha, como mucho una acción positiva |
| Acciones a la vista | Al llegar a **96 px por panel** (192 px con dos, 96 px con una): háptica de **selección** (`Haptics.selectionAsync`). Una vez por gesto |
| Aplicar | Al pasar el **60 % del ancho de la tarjeta**, nunca a menos de 24 px del borde de los paneles (en una tarjeta de 358 px: 216 px a la izquierda y 215 px a la derecha): háptica de **impacto medio** (`impactAsync(Medium)`), la principal se estira y tapa a «Más» en 150 ms (`--motion-ease-out`) y su ícono hace el rebote corto. Si el dedo vuelve antes de soltar, «Más» reaparece con una háptica de selección |
| Más allá del 90 % | Resistencia: la tarjeta avanza al 40 % de la velocidad del dedo |
| Soltar | Pasado el umbral de aplicar: se aplica. Entre la mitad de los paneles y ese umbral, o con un movimiento rápido hacia afuera (más de 0,5 px/ms): queda abierta. Si no, se cierra. Resorte nativo (`damping 18 · stiffness 220`); en web, 250 ms al abrir y 180 ms al cerrar. **La velocidad nunca aplica una acción**: solo abre |
| Al aplicar | La tarjeta vuelve a su lugar en 250 ms (`--motion-ease-out`) con la principal todavía estirada sobre «Más» y su ícono grande; todo vuelve a su estado recién cuando la tarjeta llegó. **Gesto rápido:** si se suelta antes de que la principal termine de estirarse, primero termina (como máximo 150 ms) y luego la tarjeta vuelve, así el estirado y el rebote siempre se ven. Después se ejecuta la acción del extremo. «Tomar» y «Asistí» responden al tocar (§8) con toast y «Deshacer» (5 s); las demás abren su pantalla u hoja |
| Lado sin acción | La tarjeta se resiste: avanza a un cuarto de la velocidad del dedo, hasta 24 px, y vuelve. Sin háptica |
| Una a la vez | Abrir otra tarjeta, tocar fuera o hacer scroll cierra la abierta (150 ms). Tocar la tarjeta abierta la cierra; no abre el detalle |
| Nunca | Una acción destructiva en los paneles: «Eliminar» y «Cancelar cita» viven solo en la hoja «Más», en su propio grupo de filas rojas (MASTER §7) |
| Sin gesto | Las mismas acciones están en la hoja «Más» (también al mantener presionada la tarjeta 500 ms), en el detalle y como acciones de VoiceOver (`accessibilityActions`). Ninguna acción depende solo del gesto |
| Descubrir | La primera vez que se abre una lista, la primera tarjeta se corre 44 px y vuelve (350 ms) con el aviso de la mascota «Desliza una tarjeta a la izquierda para ver sus acciones». No se repite |
| Movimiento reducido | La tarjeta sigue al dedo igual (es manipulación directa); abrir, cerrar, estirar y aplicar son inmediatos, sin rebote. La háptica se mantiene |
| Web | Conserva el «⋮» con su menú: no hay gesto de deslizar con mouse |

## 5. Botones y controles

| Componente | Reposo → presionado → suelto | Duración |
|---|---|---|
| **Botón** (con canto) | Baja 3 px (`translateY`) y el canto pasa a 0. Al soltar vuelve. Sin cambio de tamaño | 100 ms abajo / 150 ms arriba |
| **Botón** (hover web) | Brillo +7 % | 150 ms |
| **Botón cargando** | El texto cambia a gerundio con fundido; aparece el spinner; el ancho no cambia | 150 ms |
| **Tarjeta tocable / fila** | Escala 0,98 + fondo de tinte | 100 ms |
| **Botón de ícono** | Fondo `surface-muted` al presionar | 100 ms |
| **Chip de opción** | Al marcar: borde y tinte de marca + rebote 0,95 → 1,04 → 1 | 250 ms `--motion-ease-spring` |
| **Segmentado** | El indicador blanco se desliza a la opción elegida | 250 ms `--motion-ease-standard` |
| **Interruptor** | La perilla se desliza; el fondo pasa a verde | 150 ms |
| **Casilla** | El ✓ se dibuja (trazo) + fondo azul | 150 ms |
| **Tarjeta de opción** | El punto del radio crece desde el centro + borde azul | 150 ms |
| **Campo** | Al enfocar: el borde pasa a azul + halo de 3 px | 150 ms |
| **Campo con error** | El mensaje entra con fundido + 4 px desde arriba. **Sin sacudida** (molesta y no es accesible) | 150 ms |
| **Pestaña de la barra inferior** | Solo cambia de color, como en `TabNavigator.tsx` (v2.4); el botón central de Inicio cambia de fondo | 150 ms |
| **Lista que se actualiza** | El elemento nuevo entra resaltado (borde azul 1,2 s); el eliminado se colapsa con fundido | 250 ms |
| **Deslizar para acción** (si se usa) | Revela la acción con ícono y texto; la acción crítica siempre tiene además un botón visible | Sigue el dedo |

**Áreas táctiles:** mínimo 44 × 44 px, aunque el elemento visual sea menor (v2: los botones de ícono miden 44 px).

## 6. Feedback que habla con el usuario

| Situación | Respuesta visual | Texto | Háptica (móvil)* |
|---|---|---|---|
| Acción guardada | El elemento guardado aparece resaltado en su lista (borde de 1,2 s) + toast desde arriba (250 ms), visible 4 s, sale en 150 ms | «Cita guardada» | Ligera (`impactLight`) |
| Acción con deshacer | Toast con «Deshacer» durante 5 s | «Documento quitado de la mochila» | — |
| Toma registrada | **Al tocar** (sin esperar al servidor), la fila cambia «Tomar» → «✓ Tomado» (fundido cruzado) + el anillo de la meta avanza. Si viene de una hoja, la hoja se cierra al tocar | Toast «Toma registrada a las 1:05 p. m.», **también al tocar** (v2.14) | Éxito (`notificationSuccess`) |
| Check-in guardado | **Al tocar** (sin esperar al servidor, v2.15): la hoja baja → el punto del día se llena → la llama escala 1 → 1,6 → 1 (600 ms) → el número sube con rebote. Todo en ≤ 1,2 s. La racha se calcula en la app con la misma regla del servidor (hoy ya contado: igual; última vez ayer: +1; si no: 1) y, si el guardado falla, vuelve a su valor con el mensaje de error. Un check-in de otro día no mueve la racha y sigue esperando al servidor | Toast «¡13 días seguidos cuidándote!», al terminar la secuencia (~700 ms) | Éxito |
| Paso de misión completado | El nodo late (escala 1,2), el riel se dibuja hasta el siguiente (700 ms) y el siguiente nodo se desbloquea con rebote | Toast «¡Paso completado! Sigue: …» | Éxito |
| Misión completada | Pantalla de celebración: **la mascota celebra** (3 saltos, brazos arriba, destellos; ver §6b), estadísticas escalonadas, insignia que gira, confeti de una vez (≤ 1,2 s) | «¡Lo lograste, {nombre}!» | Éxito |
| Subir de nivel | Toast con estrella + la barra se llena y reinicia | «¡Subiste al Nivel 5 · Constante!» | Éxito |
| Subida de archivo | Barra de progreso continua → mensaje «La IA está leyendo…» con destello pulsante → resultado | — | — |
| **Primera lectura de la IA** (solo la primera vez que la persona sube un documento) | Los campos detectados se llenan uno por uno (40 ms cada uno, máximo 6) con su marca de IA. Nivel medio (§7), una sola vez por cuenta | Aviso sobre los campos: «Listo, leímos tu documento. Revisa que todo esté bien.» (sin mascota: son datos clínicos) | Éxito |
| Borrador recuperado | Al tocar «Continuar borrador», el aviso se colapsa, la pantalla baja hasta el último campo editado y lo resalta (borde de 1,2 s); el teclado no se abre solo | El aviso «Tienes un borrador de … sin guardar» del mockup | — |
| Error de validación | Mensaje bajo cada campo + la pantalla baja al primer error y le pasa el foco (sin resumen arriba) | Causa + cómo corregir | Advertencia (`notificationWarning`) |
| Error de red | Banner en la pantalla con «Reintentar»; lo escrito se conserva | «No pudimos guardar. Revisa tu conexión.» | Error |
| Reintento que funciona | El mismo banner cambia a éxito (fundido cruzado de color, ícono y texto) y se va a los 3 s. No desaparece de golpe: el error termina en un final positivo | «Listo, ya quedó guardado» | Éxito |
| Acción optimista que falla (§8) | El elemento vuelve a su estado anterior con fundido cruzado (sin sacudida) + toast con la causa y «Reintentar» | «No pudimos registrar la toma. Revisa tu conexión.» | Error |
| Acción bloqueada (paso aún no disponible) | El nodo **no** se sacude; se muestra un toast explicativo | «Primero completa: Pedir la cita» | — |
| Carga larga (> 1 s) | Esqueleto; a los 10 s, texto «Esto está tardando más de lo normal» + «Reintentar» | — | — |
| Cambio de contexto (cuidador) | El banner de color entra desde arriba; el lector de pantalla anuncia | «Ahora gestionas a Juan Pérez» | Ligera |

\* **Háptica:** con `expo-haptics` (instalado; `apps/mobile/src/lib/haptics.ts`). Usarla solo en confirmaciones y errores, nunca en cada toque, y respetar la vibración del sistema. La única excepción son los dos umbrales del deslizamiento de tarjetas (§4b), que avisan qué va a pasar al soltar.

## 6b. Mascota: celebración al completar una misión

Cuando el servidor confirma que la misión está completa, la mascota (pose «Celebra») **siempre** hace su animación de celebración. Es el único momento en que la mascota se mueve con énfasis.

| Capa | Movimiento | Tiempo |
|---|---|---|
| Cuerpo | 3 saltos de 22 px con estiramiento y aplastamiento (squash & stretch: 1,06 × 0,94 al tocar el suelo, 0,97 × 1,04 en el aire). Pivote en los pies (60, 130) | 3 × 400 ms · `cubic-bezier(.3,.8,.4,1)` |
| Brazos | Arriba, alternando ±16° (como aplaudiendo). Pivote en los hombros | 6 × 200 ms, ida y vuelta |
| Sombra | Se encoge al 62 % y se aclara en cada salto | Sincronizada con el cuerpo |
| Destellos | 5 estrellas de colores alrededor que aparecen, giran 90° y se desvanecen, escalonadas 70 ms | 700 ms, una vez |
| Inicio | 250 ms después de que aparece la tarjeta de celebración | — |
| Final | Queda quieta en pose «Celebra» (brazos arriba, ojos felices). **Sin bucle** | Total ≈ 1,2 s |

- **Movimiento reducido:** la mascota aparece directamente en pose «Celebra», sin saltos ni destellos.
- **«Celebraciones» apagado:** no hay pantalla de celebración; solo un toast «Misión completada · 8 de 8 pasos».
- **Implementación:** en móvil, `Mascot` con `pose="joy"` y `animate="celebrate"` (Reanimated: `withRepeat(withSequence(...), 3)` para el salto y `withRepeat(withTiming(16°), 6, true)` para los brazos). En web, keyframes CSS sobre los grupos del SVG (`.mb`, `.al`, `.ar`, `.msh`, `.spk`) con `transform-box: view-box`.
- La animación no bloquea: «Iniciar una misión nueva» y cerrar responden desde el primer momento.

## 6c. Estados de carga

Demo interactiva: sección «Estados de carga» de [`../movimiento.html`](../movimiento.html#carga). Las reglas salen del umbral de Doherty (la respuesta se ve antes de 400 ms) y de la checklist de UX (ítems 31, 33–35 y 94–96).

**Reglas**

1. **La respuesta se ve en menos de 400 ms.** Cada toque cambia algo enseguida, aunque sea el botón que baja.
2. **Esqueleto, no spinner.** Bloques grises con la forma del contenido; nunca un spinner a pantalla completa.
3. **Nada se mueve al llegar.** El esqueleto, las imágenes y los mensajes tienen el espacio reservado desde el principio.
4. **Lo lento empieza antes.** La página siguiente de una lista se pide cuando faltan 3 filas para el final; un archivo empieza a subir mientras la persona completa el formulario.
5. **Las esperas largas se explican.** Barra determinada y texto concreto («Subiendo 2 de 3»), no un spinner.
6. **Se prueba en un teléfono de gama media**, con red lenta (3G) y con movimiento reducido.

**Cuánto tarda → qué se muestra**

| Espera | Qué se ve | Ejemplo |
|---|---|---|
| 0–100 ms | Solo la respuesta al toque: el botón baja, el chip se marca | Tocar «Tomar» |
| Hay datos guardados | Lo guardado aparece al instante y se actualiza en segundo plano, **sin esqueleto** (TanStack Query: datos en caché + `refetch`). Si llega algo nuevo, entra arriba resaltado | Volver a Inicio |
| Sin datos, < 10 s | Esqueleto inmediato con la forma de la pantalla. Una vez visible dura **al menos 300 ms** para no parpadear. Después, el contenido entra con fundido de 150 ms | Abrir Documentos por primera vez |
| Acción que espera al servidor | Botón en carga (§5): gerundio + spinner pequeño dentro del botón, mismo ancho, deshabilitado | «Guardando…» |
| Duración conocida | Barra de progreso determinada + qué está pasando | «Subiendo 2 de 3» |
| > 10 s | El esqueleto se queda y aparece «Esto está tardando más de lo normal» + «Reintentar». Lo que la persona hizo se conserva | Red lenta |
| Error | Mensaje en el lugar del contenido, con la causa y «Reintentar»; nunca una pantalla en blanco | Sin conexión |

**Anatomía del esqueleto**

| Regla | Valor |
|---|---|
| Forma | Mismo tamaño, radio y posición que el contenido real |
| Qué **no** es esqueleto | Lo fijo de la pantalla se ve real desde el primer momento: título, pestañas, buscador, filtros, barra inferior y botón de volver. También la mascota y los íconos sueltos, que son locales. Solo el contenido que viene del servidor es esqueleto. Las tarjetas se quedan (son la forma), sin color de acento |
| Botones dentro de filas | También tienen su bloque («Tomar», «Hacer»), para que no aparezcan empujando el texto |
| Color | `--color-border`, con un brillo más claro en `--color-surface-muted` (se ve tanto sobre tarjetas blancas como sobre el fondo) |
| Brillo | Uno solo para toda la pantalla (no uno por bloque): 1,4 s, lineal, en bucle |
| Líneas de texto | Alto de la letra, ancho variado (≈ 70 % y 45 %) |
| Cuántas filas | Las que entran en pantalla (3–6), nunca más |
| Movimiento reducido | Sin brillo: bloques quietos |
| Accesibilidad | `aria-busy="true"` en el contenedor y un texto oculto («Cargando documentos»); en móvil, `accessibilityLabel` en el contenedor |

**Esqueletos de las pantallas principales** (mockups, módulo «11 · Estados de carga»: `../../mockups/index.html?m=carga`. Cada esqueleto se genera desde su pantalla real con `skel()`. En web, v2.8: Inicio, Documentos, Detalle de documento y Mochilas; la barra lateral y la cabecera se ven reales)

| Pantalla | Real desde el inicio | Esqueleto |
|---|---|---|
| Inicio | Encabezado, mascota y barra inferior | Saludo, medicamentos de hoy con el bloque de su botón, próxima cita y racha |
| Agenda · Calendario | Título, pestañas y mes | 7 bloques de la semana, título del día y 3 filas con el borde de color en gris |
| Documentos | Título, buscador y filtros | Lista por grupos: etiqueta de fecha + 2 filas por grupo |
| Detalle de documento | Barra con volver y compartir | Vista previa con su proporción, título, fecha, chips y 3 pares etiqueta–valor |
| Mochilas | Título, buscador y barra inferior | Tarjetas con ícono, nombre, descripción y chips |
| Detalle de cita | Barra con volver y compartir | Encabezado de la cita, datos y acciones |
| Detalle de mochila | Barra con volver | Encabezado, «Compartir mochila» y la lista de documentos |
| Detalle de misión | Barra con volver | Encabezado (tipo, objetivo, barra) y 4 pasos con su nodo |

**Cómo entra el contenido**

| Qué | Cómo entra |
|---|---|
| Pantalla o tarjeta | Fundido cruzado esqueleto → contenido, 150 ms; sin deslizar más de 4 px |
| Listas | Por grupos («Hoy», «Mañana»), 40 ms entre grupos (`--motion-stagger`), máximo 6; el resto, de una vez |
| Página siguiente de una lista | Al final aparecen 2 filas de esqueleto; las filas nuevas entran con fundido |
| Imágenes | Espacio reservado desde el principio (proporción fija); la imagen aparece con fundido de 250 ms cuando terminó de cargar |
| Anillos y barras de progreso | Crecen desde 0 solo la primera vez que se abre la pantalla (600 ms). Al actualizar, cambian sin animar |
| Números | Se muestran directo. Solo cuentan hacia arriba cuando cambian por algo que hizo la persona (la racha) |
| Datos nuevos al refrescar | Lo que ya estaba no se mueve; lo nuevo entra arriba con un resaltado de borde de 1,2 s |
| Nunca | Texto letra por letra, rebotes al cargar, spinner a pantalla completa, contenido que empuja lo que la persona está leyendo |

**Buscar y filtrar (v2.13)**

Cuando los resultados de una lista cambian porque la persona escribe en el buscador o toca un filtro:

| Momento | Qué se ve |
|---|---|
| Mientras llegan los resultados | Los anteriores quedan en su lugar y se atenúan al 50 % (150 ms). El buscador muestra el `Spinner` del sistema (sm) en lugar de la ✕ y lo anuncia («Buscando») |
| Cuando llegan | Las filas que siguen no se mueven; las que salen se desvanecen en 100 ms; las nuevas entran con fundido de 150 ms; la lista vuelve a opacidad 100 % |
| Sin resultados | El estado vacío entra con fundido de 150 ms. Si un filtro activo es lo que deja la búsqueda vacía, lo dice («No encontramos «radio» en Fórmulas») y ofrece «Buscar en todos los documentos», con lo que aparecería |
| Filtro sin resultados | Dice qué filtro deja la lista vacía y ofrece quitarlo. Solo si al quitarlo queda otro filtro activo muestra lo que aparecería («Aparecen si quitas «2025»»); esas filas se pueden tocar |
| Movimiento reducido | El cambio es inmediato, sin atenuar ni fundidos |
| Nunca | Vaciar la lista mientras busca, un esqueleto por cada letra, mover filas que siguen siendo resultado |

Demo interactiva: «Buscar y filtrar» en [`../movimiento.html`](../movimiento.html#srch).

**Tirar para actualizar (v2.12, móvil)**

Toda lista o pantalla que se puede actualizar tirando hacia abajo usa `usePullRefresh` + `PullRefreshIndicator` de `@helu/ui`. El spinner nativo de `RefreshControl` se oculta y en su lugar aparece una píldora del kit centrada en el hueco que abre el gesto.

| Estado | Qué dice la píldora |
|---|---|
| Tirando | Flecha hacia abajo + la última actualización («Actualizado hace 3 min», «hace un momento», «hace 2 h», «ayer»). Aparece con fundido solo cuando el hueco ya le alcanza, para no tapar el contenido. Todavía no carga, así que no hay spinner |
| Actualizando | El `Spinner` del sistema (sm, color de marca) + «Actualizando…», el mismo patrón que el botón en carga |
| Listo | Check de éxito + «Actualizado ahora», aunque no haya cambiado nada. Queda 1 s, se desvanece en 150 ms y el contenido vuelve arriba |
| Error | Ícono de alerta + «No pudimos actualizar» en rojo; queda 2,5 s. Los datos de antes siguen en pantalla |

- Solo el gesto muestra la píldora; las recargas en segundo plano (al volver a la pantalla, después de guardar) no.
- La hora sale del `dataUpdatedAt` de las consultas de la pantalla (la más reciente, si son varias).
- Accesibilidad: el lector de pantalla anuncia «Actualizando», «Actualizado» o «No pudimos actualizar». Con movimiento reducido solo cambia el texto.

## 7. Motivación: cuánto y cuándo

| Nivel | Cuándo | Qué se mueve |
|---|---|---|
| **Discreto** (siempre) | Toma, check-in, guardar | Cambio de estado + toast |
| **Medio** | Racha +1, paso de misión, subir de nivel, primera lectura de la IA | Un elemento hace una animación de énfasis (llama, nodo o barra), una sola vez |
| **Alto** | Misión completada | Pantalla de celebración con confeti |

- Nunca dos celebraciones seguidas: si se completa el paso final, solo se muestra la celebración de la misión.
- Ningún movimiento motivacional sobre datos clínicos ni en confirmaciones de borrado.
- Con «Celebraciones: apagado» en Configuración: solo el cambio de estado y el toast.

## 8. Movimiento reducido y rendimiento

- Con `prefers-reduced-motion` (web) o `AccessibilityInfo.isReduceMotionEnabled()` (móvil):
  - las transiciones de pantalla pasan a fundido de 150 ms
  - sin rebotes, sin confeti, sin halo pulsante ni llama animada
  - las barras y anillos cambian sin animar
- Solo se animan `transform` y `opacity`. Nada de `width`, `height`, `top` ni `left` (evita saltos de layout).
- Todas las animaciones son **interrumpibles**: un nuevo toque cancela la anterior y fija el estado final explícitamente.
- La UI nunca se bloquea esperando a que termine una animación.
- **Cuándo cambia el estado** (umbral de Doherty: la respuesta debe verse antes de 400 ms):

  | Tipo de acción | Ejemplos | El estado cambia | Si el servidor falla |
  |---|---|---|---|
  | **Bajo riesgo y reversible** | Registrar una toma, marcar un chip o un filtro, interruptores, check-in, completar una tarea, marcar un paso de misión | Al tocar (actualización optimista) y se guarda en segundo plano. **Todo responde al tocar** (v2.14): el elemento, la hoja (se cierra) y el toast de confirmación. Solo las celebraciones de misión esperan al servidor; la racha del check-in también responde al tocar (v2.15) | Vuelve atrás y el toast cambia a la causa con «Reintentar» (§6) |
  | **Alto riesgo o con efecto fuera de la app** | Borrar, compartir o revocar un enlace, eliminar la cuenta, cambiar de perfil gestionado | Cuando el servidor confirma; mientras tanto, el botón en carga | Mensaje de error; nada cambió |

  Las **animaciones motivacionales** de misión y nivel (nodo que se desbloquea, subir de nivel, celebración) esperan la confirmación del servidor, aunque el cambio de estado sea optimista: no se celebra algo que no quedó guardado (MASTER, anti-patrones). **Excepción v2.15 · racha del check-in:** la llama y el número responden al tocar, porque esperar se sentía lento en la acción diaria; la app calcula la racha con la regla del servidor y, si el guardado falla, la devuelve a su valor y lo dice (§6).
- Bucles permitidos: solo el halo del paso actual (1,8 s) y el destello de «IA leyendo», y se detienen fuera de pantalla.

## 9. Checklist

- [ ] Cada animación responde a «¿me escuchó?», «¿dónde estoy?», «¿qué cambió?» o «¿funcionó?»
- [ ] Cada patrón significa lo mismo que en el diccionario (§1b)
- [ ] El feedback principal ocurre en el elemento tocado; el toast es complementario
- [ ] Se anima el contenedor, no sus partes; el escalonado va por grupos
- [ ] Las acciones de bajo riesgo cambian al tocar y vuelven atrás si fallan; las celebraciones esperan al servidor
- [ ] Entrar con `ease-out`, salir con `ease-in` y salir más rápido que entrar
- [ ] Máximo 1 o 2 elementos animados a la vez
- [ ] Gestos del sistema intactos (volver con el borde, pellizcar en documentos)
- [ ] Probado con movimiento reducido y con «Celebraciones» apagado
- [ ] Toasts sin robar el foco y anunciados (`aria-live="polite"`)
- [ ] Foco atrapado en modales y devuelto al disparador al cerrar
- [ ] Tarjetas de lista en móvil: deslizar según §4b, sin acciones destructivas en los paneles y con las mismas acciones en «Más» y en VoiceOver
