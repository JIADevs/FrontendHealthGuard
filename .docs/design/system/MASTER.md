# Helu · Sistema de diseño (MASTER)

> **Fuente global de verdad visual de Helu.** Si existe un archivo en `pages/<pantalla>.md`, sus reglas mandan sobre este para esa pantalla. Los valores exactos están en [`tokens.json`](./tokens.json) (DTCG) y [`tokens.css`](./tokens.css). Vista previa: [`preview.html`](./preview.html).
>
> **Versión:** 3.0 · A + C «Sereno preciso» · 2026-12-09, vigente. Reemplaza a la v2 («Equilibrada»). Referencia visual y de movimiento: [`../exploration/premium/index.html`](../exploration/premium/index.html); historia en [`../CHANGELOG.md`](../CHANGELOG.md).

---

## 1. Para quién diseñamos

**Negocio:** app de gestión de salud personal (B2C, Colombia, español). Identidad documental, agenda de salud, misiones médicas y cuidado delegado. Modelo freemium con suscripción (Wompi).

**Nicho:** salud personal y adherencia en un sistema con EPS, autorizaciones y prestadores: el paciente carga con trámites. Helu convierte esa burocracia en pasos pequeños.

| Persona | Contexto real | Qué exige al diseño |
|---|---|---|
| **Paciente crónico** (30–65) | Varios especialistas, medicación diaria, PDFs sueltos en WhatsApp. | Encontrar rápido, ver «qué tengo hoy», compartir sin fricción. |
| **Cuidador / gestor** (35–60) | Gestiona a un hijo o adulto mayor; cambia de contexto varias veces al día. | Saber **siempre** en nombre de quién actúa. Cero ambigüedad. |
| **Usuario con adherencia** | Vive de las notificaciones; responde en segundos. | Acciones de un toque, feedback inmediato, rachas que motiven sin castigar. |
| **Usuario web ocasional** | Escritorio, documentos y mochilas. | Paridad en lo crítico, layouts amplios, teclado. |

**Consecuencias de diseño:** público adulto y mayor → texto ≥ 15 px, contraste AA (objetivo AAA en texto clave), objetivos táctiles ≥ 44 px. Contexto de salud → nada infantil, nada que culpe. Uso diario y breve → lo siguiente primero, todo lo demás a un toque.

---

## 2. Principios

1. **Lo siguiente, no todo.** Cada pantalla destaca una acción principal (el próximo paso de la misión, la toma de hoy). El resto se consulta. **Una sola acción primaria por pantalla:** las demás van como secundario, fantasma o enlace. Si hay varias candidatas, gana la más urgente (toma pendiente → check-in → paso de misión).
2. **Acompañar sin infantilizar.** Cercano, claro y profesional. La motivación es un apoyo, no el producto.
3. **Progreso visible y honesto.** Nada se marca como hecho solo porque pasó la fecha; el estado viene del servidor.
4. **Claridad clínica primero.** Datos médicos (dosis, fechas, autorizaciones) siempre legibles, nunca decorados.
5. **Accesible para todas las edades.** Contraste, tamaño, foco visible y movimiento reducido no son opcionales.

---

## 3. Estilo: «Sereno preciso» (A + C)

Base **A · Sereno** (Inter, superficies blancas sobre gris frío, borde al 6 % y sombra suave en lugar del canto de 3 px) más las reglas de **C · Preciso** (tiles grises, color solo para estado y acción, cifras tabulares). Elegido el 2026-11-27; la página [`../exploration/premium/index.html`](../exploration/premium/index.html) es la referencia visual y de movimiento de cada pantalla.

| Sí | No |
|---|---|
| Fondo `#F4F5F7`, tarjetas blancas con borde 1 px al 6 % y sombra suave | Canto inferior de 3 px en tarjetas y botones |
| Un solo color de acción: azul `#1D4ED8` | Botón o interruptor verde (el verde es estado) |
| Color de módulo solo en el trazo del ícono principal, sobre tile gris | Color de módulo en texto, fondos, tiles o chips |
| Una familia: Inter, con Inter Display en títulos y números grandes | Nunito, Inter 700, tamaños fuera de la escala |
| Íconos Lucide de trazo 2 | Emojis como íconos, confeti, rebotes de juguete |

---

## 4. Color

Valores en [`tokens.css`](./tokens.css) (generado por `build-tokens.py`). Los contrastes se miden en la página A + C a partir del mismo hex.

### 4.1 Neutros, marca y acción

| Token | Valor | Uso |
|---|---|---|
| `color.bg` | `#F4F5F7` | Fondo de pantalla |
| `color.surface` | `#FFFFFF` | Tarjeta, hoja, campo y barra de pestañas |
| `color.surface-muted` | `#F2F4F7` | Tiles, chips y segmentado |
| `color.border` | `#E4E7EC` | Bordes, divisores, días futuros de la racha |
| `color.border-input` | `#D0D5DD` | Borde del campo |
| `color.border-button` | `#858D9D` | Borde del botón blanco (secundario y de texto) |
| `color.text.primary` | `#101828` | Títulos y texto |
| `color.text.label` | `#344054` | Etiquetas de campo y texto del botón secundario |
| `color.text.on-muted` · `color.text.icon` | `#475467` | Íconos sin módulo y texto de chips sobre `#F2F4F7` |
| `color.text.secondary` · `muted` | `#667085` | Subtítulos, metadatos y pestañas inactivas |
| `color.brand.solid` · `text` · `focus` | `#1D4ED8` | **Único color de acción:** botón primario (también «Tomar»), enlaces, pestaña activa, nodo actual, interruptor encendido y foco |
| `color.brand.tint` | `#EEF3FF` | Fondo de selección y de pista |
| `color.brand.helu` | `#2A55C4` | Logo «Helu», cuerpo de Helu y corazón de la racha (volumen `#6C93E6 → #2A55C4 → #18378C`) |

### 4.2 Estado

Rojo solo para error, eliminar y el `*` de un campo obligatorio; ámbar solo para «atrasado»; naranja en ningún lado. Todo estado va con un ícono o un texto.

| Token | Valor | Uso |
|---|---|---|
| `color.success.solid` | `#079455` | Días hechos de la racha y gráficos de éxito con ✓ blanco |
| `color.success.fg` / `bg` | `#067647` / `#ECFDF3` | «✓ Tomado», «Hecho» |
| `color.success.graphic` | `#17B26A` | Anillo de la misión y barra de progreso |
| `color.warning.fg` / `bg` | `#B54708` / `#FFFAEB` | Atrasado |
| `color.danger.fg` | `#B91C1C` | Texto de error, «Eliminar», `*` obligatorio |
| `color.danger.solid` | `#DC2626` | Borde de un campo con error, botón de confirmar un borrado |
| `color.feature.ai.fg` / `bg` | `#5925DC` / `#F4F3FF` | Solo el chip «IA» |

### 4.3 Color de módulo (trazo del ícono principal)

Desde el 2026-12-01 en toda la app: el ícono principal de una fila o tarjeta lleva el color de su módulo en el trazo; el tile sigue gris (`color.feature.*.bg` = `#F2F4F7`). En el Calendario, el punto del día usa `color.feature.*.solid` (mismo valor).

| Módulo | `color.feature.*.fg` |
|---|---|
| Medicamentos | `#B54708` |
| Citas | `#C11574` |
| Bienestar | `#067647` |
| Misiones · notificaciones | `#1D4ED8` |
| Documentos | `#026AA2` |
| Mochilas | `#0E7090` |
| Tratamientos | `#6941C6` |

### 4.4 Escala de ánimo (excepción)

Solo en el check-in y el Bienestar: `color.mood.1…5` = `#D92D20 · #F38744 · #FAC515 · #66C61C · #079455` (Muy mal → Excelente), en la banderita de Helu, las cajitas del gráfico y la leyenda. El valor también lo dicen la postura de Helu, la cantidad de cajitas y el texto.

### 4.5 Modo oscuro

A + C todavía no lo define: `tokens.css` conserva los valores oscuros de la v2 y no hay mockups. Pendiente.

---

## 5. Tipografía

Una sola familia, **Inter**. **Inter Display** (tamaño óptico 32) solo en el título de pantalla, el título de una hoja y los números grandes. Todo lo demás en Inter 600 / 500 / 400, **sin 700**, en cinco tamaños por rol: 11 · 13 · 15 · 16 · 18.

| Rol | Estilo |
|---|---|
| Racha y números grandes | Display 600 · 32 / 1,05 · −0,025 em |
| Título de pantalla (pestaña) | Display 600 · 28 / 1,1 · −0,02 em |
| Título de un detalle (nombre del objeto) y de una hoja | Display 600 · 24 / 1,15 · −0,02 em |
| Fecha del día en la Agenda | Display 600 · 21 / 1,2 |
| Título de sección y etiqueta de la cabecera | Inter 600 · 18 / 1,3 |
| Título de tarjeta | Inter 600 · 16 / 1,3 |
| Nombre de ítem (filas, pasos, «Ahora») | Inter 500 · 16 / 1,35 |
| Cuerpo, subtítulos y campos | Inter 400 · 15 / 1,5 |
| Botones y enlaces | Inter 600 · 15 |
| Metadatos, chips, contadores (cifras tabulares) | Inter 500 · 13 / 1,4 |
| Eyebrow (mayúsculas, +0,07 em) | Inter 600 · 11 |
| Etiqueta de pestaña | Inter 500 · 11 |

- Cifras tabulares en datos y horas.
- **Mayúsculas solo en eyebrows.**
- Logo: la palabra «Helu» con mayúscula, en `color.brand.helu`, sin la cruz.

---

## 6. Espacio, forma y elevación

| Token | Valor |
|---|---|
| Espaciado (ritmo 4/8) | 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 |
| Padding de pantalla | móvil 16 · web 32 |
| Radios | tarjeta 20 · tarjeta compacta 18 · hoja 24 (arriba) · modal 20 · FAB 18 · tile grande 16 · botón 14 · botón chico 12 · campo 12 · tile 12 · segmentado 12 · selector 10 · chip 999 |
| Tarjeta | borde 1 px `rgba(16,24,40,.06)` + sombra `0 1px 2px rgba(16,24,40,.04), 0 12px 32px -22px rgba(16,24,40,.22)` |
| Barra de acción fija | `0 -1px 0 #E4E7EC, 0 -16px 40px -24px rgba(16,24,40,.25)` |
| Aviso (toast) | borde `#E4E7EC` + `0 10px 30px -12px rgba(16,24,40,.3)` |
| FAB | la única sombra con color: `0 10px 24px -10px rgba(29,78,216,.6)` |
| Objetivo táctil | ≥ 44 × 44 px visibles en todo control y 8 px de separación, también en web |
| Íconos | Lucide, trazo 2. Tile de 40 px (radio 12), gris `#F2F4F7`; sin módulo, trazo `#475467` |

---

## 7. Componentes clave

> Anatomía y estados de cada pieza: sección **Sistema › Componentes** de la página A + C. Reglas de formularios: [`pages/formularios.md`](./pages/formularios.md) (los valores visuales de este archivo mandan).

| Componente | Especificación |
|---|---|
| **Botón** | Inter 600 15, radio 14 (chico 12), alto 52 (chico 44), sin canto. Primario azul; secundario blanco con borde `#858D9D` y texto `#344054`; peligro solo para confirmar un borrado en un diálogo. No hay botón verde ni de racha. Presionar: escala 0,97 y −8 % de brillo. Esperando al servidor: el Latido late y se dobla en ✓, el ancho no cambia y el contenido queda centrado. Si dos botones no entran lado a lado, se apilan. |
| **Destructivos** | Todo lo que borra, cancela, revoca o termina va en el color de peligro: enlace rojo al final del contenido; en «Más», fila roja sin «›» en la tarjeta de abajo; botón suelto con borde y texto rojos; confirmación con relleno rojo. En un diálogo, la opción segura («Seguir editando», «Mantener…») es la secundaria. |
| **Tarjeta** | Superficie, radio 20 (compacta 18), padding 16, elevación de tarjeta. Tocable: escala 0,98. |
| **Fila** | Tile de 40 px (gris, trazo del color del módulo) + nombre Inter 500 16 + metadato 13 + «›» si abre un detalle. Al tocar solo cambia el fondo. |
| **Chip** | Píldora Inter 600 12–13 sobre `#F2F4F7` con texto `#475467`; estado en sus colores (éxito, atrasado, IA). De opción: 44 px de alto; al elegirlo el ícono se vuelve ✓ dibujado y pasa a azul sin cambiar de ancho. |
| **Campo** | Etiqueta visible `#344054` 13/500, caja blanca con borde `#D0D5DD`, radio 12, alto 48. Foco: borde azul y halo de 4 px. Error: borde `#DC2626` y mensaje rojo que abre su lugar, sin sacudida. Obligatorio con `*` rojo; nunca «(opcional)». |
| **Segmentado** | Contenedor `#F2F4F7` radio 12; la activa blanca con sombra mínima, texto Inter 600 13; el indicador se desliza. |
| **Selector** | Radio 10, borde `#D0D5DD`; elegido con borde azul. |
| **Interruptor · casilla** | Azul encendido; la perilla se estira al apoyar. La casilla se llena de azul y el ✓ se dibuja. |
| **Barra de pestañas (móvil)** | Blanca con borde superior `#E4E7EC`, sin sombra ni esquinas. Etiquetas Inter 500 11; inactiva `#667085`, activa azul. Inicio al centro: círculo gris `#667085`, azul cuando está activo. En modo gestión, Inicio muestra las iniciales con el borde violeta del dependiente (sin tarjeta «Gestionando a…»). |
| **Cabecera** | Título Display 28. Agregar es el «+» redondo de la cabecera (sin FAB ni «+ Nueva»). |
| **Barra de acción inferior** | Un primario de ancho completo con verbo + objeto, elevación de barra fija. |
| **Hoja inferior** | Radio 24 arriba, título Display 24, resorte sin rebote (§10). |
| **Diálogo** | Título en pregunta + consecuencia; botones apilados: la opción segura secundaria, la acción abajo (roja si destruye). |
| **Aviso (toast)** | Arriba, uno a la vez, 4 s (5 s con «Deshacer»). Error de red: el mismo aviso pasa a éxito al reintentar. |
| **Estado vacío** | Cinco tipos (módulo sin nada, sin resultados, al día, sin permiso, sección vacía): Helu de 104 px solo donde tiene algo que decir, título 18/600, texto 15 gris centrado, un solo primario. «Aún no tienes…». |
| **Esqueleto** | Forma gris del contenido con un pulso único para toda la pantalla; solo si la espera pasa de 200 ms y dura al menos 400 ms. Con datos guardados no hay esqueleto. |
| **Racha** | Corazón con la paleta de Helu, número Display 32; días hechos en `#079455` con ✓, hoy con aro azul hasta marcarlo. |
| **Línea de tiempo de misión** | Nodo actual azul con halo; hecho verde con ✓; no aplica gris con guion; bloqueado hace el gesto «todavía no». |
| **Acciones al deslizar** | Como la v2 (paneles a toda la altura, «Más» y la acción del extremo), con el movimiento de §10. |

---

## 8. Motivación (gamificación con medida)

**Sí:**
- Racha de check-in diario (cómo se cuenta un día: `agenda/prd.md`). *v2.24:* sin «pausas» en el MVP; el código no las tiene.
- Progreso de misiones (pasos y anillo).
- Nivel global por puntos (check-in, tomas, pasos, misiones). Nombres y umbrales **configurables**: no se escriben en la app, llegan de la API.
- Insignias por hitos reales (8: Primera misión, Paso a paso, Cinco misiones, Terapia completa, Racha de 7, Racha de 30, Semana al día, Documentos listos).
- **Valores, nombres y criterios:** `BackendHealthGuard/.docs/features/motivation/prd.md` es la única fuente. Este archivo no repite números.

**No:**
- Vidas, castigos ni «perdiste tu racha».
- Rankings entre personas.
- Puntos canjeables.
- Sonidos por defecto.
- Celebrar algo que el servidor no confirmó.

**Reglas:**
- Misión completada: Helu celebra con un salto y el ✓ verde, sin confeti. Hito de racha (7, 30 días o récord): la animación completa del corazón. Lo demás se celebra con un aviso.
- Nada motivacional tapa datos clínicos.
- En Configuración se puede **ocultar la racha y el nivel**, y apagar las celebraciones.
  - **v2.18 · Un solo interruptor** («Mostrar racha y nivel»). Apagado, se ocultan: la tarjeta de racha de Inicio (queda «Check-in de hoy» con su botón, sin conteo), el chip de racha del encabezado de misión, los cuadros de racha y nivel de la celebración (quedan los pasos) y, en Perfil, el chip de nivel, el cuadro de racha y la tarjeta «Nivel 4 · Constancia» con su barra (v2.21). Las insignias **no** se ocultan.
- Copy en positivo: «Llevas 12 de 14», nunca «Te faltan 2, ¡no falles!».

---

## 9. Mascota

Concepto completo: [`../exploration/premium/mascota-concepto.md`](../exploration/premium/mascota-concepto.md).

- **Helu** (`KINDS.prem`): la mascota sobria con acabado premium, en `color.brand.helu`. Es la cara de los mensajes. Estados: reposo, mensaje, pensando (bucle de 2,4 s) y celebra (misión completada). Una por pantalla; nunca en datos clínicos, borrados ni errores de formulario.
- **El Latido** (`KINDS.line`, solo la línea): reemplaza al spinner dentro de los botones que esperan al servidor y en «Tirar para actualizar»; late mientras carga y se dobla en ✓.
- **Corazón de la racha** (`KINDS.heart`): late una vez en la racha diaria; animación completa en los hitos.
- Tamaños: 30–40 (consejo) · 60–80 (saludo) · 104 (estado vacío) · 100–130 (acceso, celebración).

---

## 10. Movimiento

> Tabla completa (qué, cuánto, qué pregunta responde): **Movimiento** en la página A + C (`DS_MOTION`) y [`pages/movimiento-interacciones.md`](./pages/movimiento-interacciones.md). Tokens `--motion-*` en `tokens.css`.

| Interacción | Movimiento | Tiempo |
|---|---|---|
| Presionar botón | escala 0,97 y −8 % de brillo | 100 ms al bajar · 150 al soltar |
| Tarjeta · botón de ícono | escala 0,98 · 0,94 | 100 / 150 ms |
| Chip de opción, casilla | ✓ dibujado | 150 ms · ✓ 180 ms |
| Interruptor | perilla que se estira y desliza | 200 ms |
| Campo: foco · error | halo de 4 px · mensaje con fundido, sin sacudida | 150 ms (sale en 100) |
| Entrar a un detalle · volver | fundido y sube 10 px · lo inverso | 280 ms · 180 ms |
| Hoja inferior | resorte amortiguado sin rebote, `cubic-bezier(.18,.9,.25,1)` | 380 ms |
| Formulario de creación | sube desde abajo y cubre | 350 ms · cierra en 250 |
| Cambiar de pestaña | fundido puro | 150 ms |
| Segmentado | indicador desliza; contenido con fundido y sube 4 px | 250 ms |
| Lista al cargar | por grupos | 280 ms + 90 ms por grupo |
| Esqueleto → contenido | pulso único de 1,6 s · fundido cruzado | 150 ms |
| Aviso | entra desde arriba y frena sin rebote | 300 ms · 4–5 s · sale en 180 |
| Guardado en su lista | abre su lugar y entra resaltado en azul claro | 250 ms · resalte 1,2 s |
| Quitar con «Deshacer» | se desvanece y su lugar se cierra | 150 + 200 ms |
| Anillos y barras | crecen desde 0 la primera vez | 600 ms |
| Misión completada | Helu salta y el ✓ verde, sin confeti | ≈ 0,8 s |

- Animar solo `transform` y `opacity`. Salir más rápido que entrar. **Sin rebotes.**
- Con «Reducir movimiento» todo cambia al instante: Helu y el Latido quedan quietos y la racha cambia sin giro.
- Acciones de bajo riesgo (toma, chip, check-in, paso de misión) son optimistas y vuelven atrás si fallan; borrar, compartir y lo que sale de la app esperan al servidor.

---

## 11. Voz y tono

- **Tuteo neutro colombiano.** Corregir el voseo que hay en el código («tenés», «creá», «ingresá») → «tienes», «crea», «ingresa».
- Objetivo antes que trámite: «Vamos a conseguir tu medicamento», no «Gestión de autorización».
- Frases cortas, verbos al inicio en los botones: «Guardar cita», «Ya pedí la cita».
- **Glosario:**
  - **Misión**, no «proceso».
  - **Mochila**, no «carpeta».
  - **Paciente / cuidador**, no «cliente».
  - **Toma**, no «intake».
  - **Reprogramar**, no «reagendar».
  - **Correo**, no «email».
  - **Iniciar sesión** en botones y enlaces, no «Entrar».
  - **Configuración**, en singular.
  - **Cancelar cita** (queda en el historial como cancelada) ≠ **Eliminar cita** (se borra).
- **Errores:** qué pasó + qué hacer. «No se pudieron cargar las mochilas. Revisa tu conexión e intenta de nuevo.»
- **Confirmaciones destructivas:** título en pregunta + consecuencia + botón con el verbo exacto («Eliminar», «Revocar acceso»). La opción segura nombra lo que conserva («Mantener cita», «Conservar mi cuenta»), nunca solo «Cancelar» si la acción también empieza por «Cancelar».
- **Progreso en positivo:** «Llevas 12 de 14», «Llevas 3 de 10 sesiones». Nunca «Te faltan…».

---

## 12. Accesibilidad (obligatorio)

- [ ] Texto normal ≥ 4,5:1; texto grande (≥ 24 px, o ≥ 19 px en 600), íconos y gráficos ≥ 3:1. Medidos en la página A + C.
- [ ] Objetivos táctiles ≥ 44 px y separados al menos 8 px, en móvil y en web (también con mouse).
- [ ] Foco visible: anillo de 4 px en el azul de acción; `accessibilityRole`, `accessibilityLabel` y `accessibilityState` en móvil.
- [ ] Botones de solo ícono con etiqueta accesible: campana, más, cerrar, filtros.
- [ ] El estado nunca va solo por color (línea de tiempo, tomas, enlaces compartidos).
- [ ] Soporta tamaño de texto del sistema (Dynamic Type / escala de fuente de Android) hasta 130 % sin cortar contenido.
- [ ] Respeta las áreas seguras: barra de estado, notch, indicador de inicio. El contenido con scroll no queda oculto bajo la barra de pestañas ni bajo los botones fijos.
- [ ] Probado en teléfono pequeño (375 px), teléfono grande, tablet y web de 1440 px, en claro **y** en oscuro. *(v2: todavía no hay mockups en oscuro.)*
- [ ] `prefers-reduced-motion` respetado.
- [ ] Errores de formulario junto al campo, y anunciados.
- [ ] Modo gestión anunciado al lector de pantalla al cambiar de contexto.

---

## 13. Cómo llevarlo al código (`@helu/ui`)

Plan y avance: épica JIADevs/FrontendHealthGuard#130.

1. `build-tokens.py` → `tokens.json` / `tokens.css` → `packages/ui/src/tokens/semantic.ts` (lo compara `pnpm --filter @helu/ui check:tokens`).
2. Fuentes: solo Inter (400, 500, 600) e Inter Display 600, con `expo-font` y `next/font`.
3. Componentes de `@helu/ui` sin canto, con el estado presionado y el Latido en lugar del `Spinner`.
4. Pantallas módulo por módulo contra la página A + C.

---

## 14. Anti-patrones

Lista completa: **Qué no se hace** en la página A + C (`DS_DONT`). Las principales:

- Inter 700 o Nunito; Inter Display fuera de títulos, hojas y números grandes; tamaños fuera de la escala.
- Canto inferior de 3 px; color de módulo fuera del trazo del ícono principal.
- Rojo fuera de error, eliminar o el `*`; ámbar fuera de «atrasado»; naranja en cualquier lado (salvo la escala de ánimo).
- Botón o interruptor verde; dos botones primarios en una pantalla.
- Confeti, rebotes de juguete o sonidos al celebrar.
- FAB o «+ Nueva» en la cabecera; una fila que abre un detalle sin «›»; «(opcional)» en una etiqueta.
- Una tarjeta «Gestionando a…» para el modo gestión.
- En un vacío: «No tienes … registrados», «Sin X» o «Todavía…», dos primarios, o Helu en una sección vacía.
- «Eliminar» al lado de «Editar» o «Guardar», o en la barra inferior; un modal «no se puede deshacer» para algo con «Deshacer».
- Placeholders como única etiqueta; enlaces que no llevan a ningún lado.
