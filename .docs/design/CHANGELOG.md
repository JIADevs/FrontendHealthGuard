# CHANGELOG · Diseño v2

Cambios de la v2 respecto a la v1 (2026-11-17). Hasta la sección 13 la v2 vivía en `.docs/design-v2/` y la v1 en `.docs/design/`, así que en esas secciones `../design/` quiere decir «la v1». Desde la sección 14 la v2 es la versión vigente y está en `.docs/design/`; la v1 queda en el historial de git (`a79a55b`). Origen de la v2: auditoría UX del 2026-11-18 contra un checklist de 132 ítems (leyes UX, formularios, navegación, feedback, estados vacíos, errores, móvil, accesibilidad, tipografía, copy y confianza). El número de cada fila es el ítem del checklist.

Las pantallas cambiadas llevan una nota que empieza por **«v2 ·»** en el lienzo de mockups.


## v3 · A + C «Sereno preciso» vigente (2026-12-09)

| Cambio | Dónde |
|---|---|
| La página A + C pasa a ser el sistema vigente (antes, exploración) | `exploration/premium/README.md`, `README.md` |
| `MASTER.md` 3.0: estilo, color, tipografía (Inter + Inter Display), forma y elevación, componentes, mascota, movimiento y anti-patrones de A + C | `system/MASTER.md` §3–§7, §9, §10, §13, §14 |
| Tokens A + C: neutros fríos, `#1D4ED8` único color de acción, sin cantos (`*-edge`), color de módulo solo en el trazo (tiles grises), escala de ánimo, radios 20/18/24/14/12/10, sombras, Inter + Inter Display, tiempos de `DS_MOTION`. `build-tokens.py` escribe también `tokens.css` | `system/build-tokens.py`, `tokens.json`, `tokens.css` |
| `movimiento-interacciones.md` apunta a la v3 donde difiere | `system/pages/movimiento-interacciones.md` |
| Los mockups v2 (`mockups/`) quedan como historia: cargan los tokens nuevos sin su CSS de A + C, así que se ven a medio camino | — |

## 1. Sistema (kit y MASTER)

| Cambio | Ítems | Dónde |
|---|---|---|
| Áreas táctiles de 44 px visibles: botones `sm`, chips de opción, segmentado, botones de ícono (38 → 44) y enlaces | 113, 108 | `mockups/kit.css`; `MASTER.md` §6–7; `formularios.md` §9 |
| Chip de opción seleccionado con ✓ (no solo color) | 117 | `kit.css`; `MASTER.md` §7 |
| `#94A3B8` fuera de textos e íconos funcionales (pestaña inactiva, mostrar contraseña, «⋯», limpiar, días, horas, insignias bloqueadas) → `#64748B` | 112 | `kit.js`; módulos 1, 2, 4, 6, 7; `MASTER.md` §4.1 |
| Otros contrastes: días de la racha (`#CBA88A` → `#C2410C` / `#6B7280`), día seleccionado del calendario (`#DBEAFE` → blanco), eyebrows esmeralda (`#059669` → `#047857`) | 112 | Módulos 1 y 2 |
| Tipografía: metadatos 12 → 13 px, subtítulos 13 → 14 px, pestañas 11 → 12 px | 118 | `kit.css`; `MASTER.md` §5 |
| Barra de acción inferior fija (`phone({bar})`) para formularios y flujos de pasos | 11, 12, 107 | `kit.js`, `kit.css`; `MASTER.md` §7; `formularios.md` §5 |
| Header sin racha ni nivel repetidos (`mtop()` solo con la campana) | 25, 42, 36 | `kit.js` |
| Toast con acción («Deshacer»), 4 s / 5 s con acción | 92, 93 | `kit.js`; `MASTER.md` §7 |
| Diálogo de confirmación: primero la opción segura con nombre propio («Mantener cita») | 14, 86 | `m7`; `MASTER.md` §7 y §11 |
| Destructivos como enlace rojo al final, nunca junto a guardar/editar ni en la barra inferior | 14 | `kit.js` (`redLink`); `MASTER.md` §7; `formularios.md` §5 |
| Una sola acción primaria por pantalla (con orden de prioridad) | 1, 2, 4, 21, 24 | `MASTER.md` §2 |
| Un color, un significado; progreso siempre verde; leyenda junto a puntos de color | 68, 117 | `MASTER.md` §4.3 |
| Glosario: Reprogramar, Correo, Iniciar sesión, Configuración, Cancelar cita ≠ Eliminar cita; progreso en positivo | 19, 123, 125 | `MASTER.md` §11 |
| Helpers nuevos: `radio`, `moreRow`, `xbtn`, `kebab`, `redLink`, leyendas | — | `kit.js` |

## 2. Pantallas

### Acceso e Inicio (módulos 1 y 2)

| Cambio | Ítems |
|---|---|
| **Nuevas:** Recuperar contraseña, Revisa tu correo, Nueva contraseña (el enlace «¿Olvidaste tu contraseña?» no llevaba a nada) | 53, 102 |
| **Nueva:** Bienvenida después del registro, con 3 primeros pasos y «Explorar por mi cuenta» | 26, 52, 74, 75, 76 |
| Botón «Entrar» → «Iniciar sesión»; sin el placeholder repetido «Mínimo 8 caracteres» | 19, 125, 126 |
| Inicio: «Tomar» es la única acción primaria y sube al bloque 2; check-in y misión pasan a secundarios | 1, 4, 15, 21, 107 |
| **Nuevas:** Inicio · primer uso (lista «Configura Helu · 1 de 4», arranca con la cuenta hecha) e Inicio · todo al día | 27, 30, 48, 101 |
| Chip «IA · revisar» solo en el documento sin revisar | 25 |

### Agenda (módulo 3)

| Cambio | Ítems |
|---|---|
| Calendario: leyenda de colores, tipo de evento en texto, flechas de 44 px, un solo botón destacado en la lista | 117, 113, 21, 66 |
| Registrar toma: «Sí, la tomé» guarda en un toque; **nueva** hoja «No la tomé» con los motivos | 5, 8, 15 |
| Citas: orden cronológico, chips de atributo en gris | 45, 59, 68 |
| Nueva cita: «Fecha y hora» primero, opcionales en «Más detalles», nombre automático, barra «Guardar cita»; **nueva** variante desplegada | 3, 12, 28, 54 |
| Detalle de cita: sin «Completada» en una cita futura, «Cómo llegar», «+ Agregar documento», «Cancelar cita» como enlace rojo; **nueva** variante «¿Pudiste asistir?» | 14, 86, 98, 106 |
| Nuevo profesional → hoja, teléfono con +57 | 12, 39, 57 |
| Nuevo medicamento: título igual a la hoja de agregar, unidad deducida, frecuencia con chips, resumen calculado, barra fija | 43, 44, 91, 125 |
| Medicamentos: «Activos» / «Finalizados», progreso en verde; detalle con «Tomar» | 41, 68, 1 |
| Detalle de ciclo: «Editar» en la cabecera, «Finalizar ciclo» solo al final | 14 |
| Bienestar: caras sobre cada barra, leyenda y etiqueta del resumen | 117 |
| Agregar a agenda: botón cerrar y check-in primero | 45, 110 |
| Meta semanal: «Llevas 12 de 14 esta semana» | 123 |
| Tareas: barra «Guardar tarea», «Reprogramar», copy de resultado | 12, 125, 123 |

### Misiones y tratamientos (módulo 4)

| Cambio | Ítems |
|---|---|
| «PASO n DE N · AHORA» junto a la acción; barra que no arranca vacía | 26, 27, 29 |
| Primer uso con «Explorar por mi cuenta» | 76 |
| Nueva misión: IA como primera opción, radio en tarjetas, barra «Crear misión» | 15, 54, 117 |
| Celebración: «Volver al inicio»; seguimiento posterior ya no tapa la celebración | 51, 52, 82 |
| Terapia: «Llevas 3 de 10 sesiones», «SESIÓN 4 DE 10» | 123, 29 |
| Tratamientos: sin chip «Activo» redundante; nuevo tratamiento → hoja sin «Estado»; «+ Agregar» con texto; síntomas sin rojo | 42, 5, 18, 113, 68 |

### Documentos (módulo 5)

| Cambio | Ítems |
|---|---|
| Tipos de documento con tinte único (sky) + ícono y texto | 68 |
| Sin banner azul de IA sobre la lista | 23, 42 |
| «⋯» de 44 px con etiqueta | 113 |
| **Nuevas:** Escáner · revisar páginas y Escáner · sin permiso de cámara | 53, 89, 93, 97 |
| Escáner: textos de 13 px, sin enlace duplicado | 118, 42 |
| Subir documento: una columna, límite visible, barra «Guardar documento»; **nueva** Subir documento · subiendo (70 %) | 35, 77, 95, 106 |
| Resultado de examen virtual → hoja en una columna | 12, 77 |
| Detalle: «Compartir» primario, «Eliminar documento» al final con «Deshacer» | 1, 14, 86, 93 |
| Editar documento: los mismos campos que al subir, barra «Guardar cambios» | 12, 24, 55 |
| Filtros: mismo control para categorías y etiquetas, botón cerrar, set de categorías único | 66, 61 |

### Mochilas y Compartir (módulos 6 y 7)

| Cambio | Ítems |
|---|---|
| Detalle de mochila: «Editar» en la cabecera, «Eliminar mochila» al final, × de 44 px, tinte teal | 14, 113, 61 |
| Nueva mochila, Agregar documentos y Editar mochila con barra fija | 12, 24 |
| Lista de mochilas sin la selección heredada de web | 25, 70 |
| Compartir: «Paso n de 3», sin tarjeta de enlaces activos en el paso 1, «Ver documentos» fijo, «Revocar enlace» separado | 26, 5, 67, 14 |
| Compartidos: «Nuevo», segmentado Todos / Activos / Inactivos | 1, 55 |
| Detalle de compartido: «Mostrar QR» primario, «Extender plazo», revocar al final | 36, 2, 43 |
| **Nuevas:** Vista pública (móvil) y Vista pública · enlace vencido | 107, 53, 102 |

### Dependientes y Cuenta (módulos 8 y 9)

| Cambio | Ítems |
|---|---|
| «Gestionar» con un solo estilo; «Quitar acceso» visible para cuidadores | 66, 55, 110 |
| Invitar: radio, «Correo del cuidador», botón cerrar | 117, 125 |
| Modo gestión: sin la racha de la cuenta propia en el header | 36 |
| Más: grupos con título, «Configuración», sin «Próximamente» | 41, 42, 125 |
| **Nuevas:** Ayuda y contacto, Mi plan (precio, próximo cobro, cancelar suscripción) | 129, 130, 132 |
| Perfil: datos primero, insignias al final, 8 grupos sanguíneos + «No sé», una columna, barra fija | 55, 12, 42, 77 |
| Notificaciones: hora legible, agrupadas por día, vacío con acción | 112, 41, 98 |
| Configuración: singular, «misión» (no «proceso»), aviso de guardado, sección Cuenta con «Eliminar mi cuenta» | 125, 92, 130 |

### Estados (módulo 10)

| Cambio | Ítems |
|---|---|
| «¿Eliminar cita?» → «¿Cancelar la cita?» con «Mantener cita» | 86, 125 |
| «¿Eliminar documento?» → toast «Documento eliminado» con «Deshacer» (móvil y web) | 86, 93 |
| Confirmaciones con título en pregunta y opción segura nombrada; «Finalizar ciclo» sin naranja | 86, 68 |
| **Nuevas:** ¿Eliminar tu cuenta?, Borrador recuperado, No se pudo guardar | 130, 49, 50, 53, 105 |
| Formulario con errores: barra fija y resumen subrayado | 12, 104 |
| Sin conexión (móvil): «Reintentar» | 53 |

## 3. Decisiones pendientes (no resueltas en v2)

| Tema | Por qué queda abierto |
|---|---|
| **Misiones en la barra de pestañas** | Es la función protagonista y en móvil vive en «Más». Cambiar las 5 pestañas es una decisión de producto (ítems 15 y 46). |
| **Valores de «Mi plan»** | MASTER define freemium con Wompi, pero no hay precio, nombre de plan ni política de reembolso. La pantalla usa marcadores `{…}`. |
| **Canal de soporte** | «Ayuda y contacto» usa `soporte@helu.app` como ejemplo. Hay que confirmar el canal real. |
| **Cuerpo de texto 15 vs 16 px** | El checklist pide 16 px; MASTER fija 15 (mínimo 14). La v2 sube metadatos y subtítulos pero deja el cuerpo en 15 (ítem 118). |
| **Chips de 44 vs 48 px** | `formularios.md` pedía 48 px en chips; la v2 los deja en 44 (el mínimo del checklist) para que no pesen tanto. Campos siguen en 48. |
| **Tipo preseleccionado en Nueva misión** | Sigue «Realizar un examen». Falta el dato de cuál es el tipo más común (ítem 6). |
| **Modo oscuro** | Los tokens existen, pero no hay mockups en oscuro (MASTER §12). |
| **Web** | No se auditó. Solo cambió lo que hereda del kit o comparte función con móvil (orden de citas, chips, toast de borrado, sin estado en «Nuevo tratamiento»). Hace falta una pasada propia. **v2.8–2.8.1:** el grupo A (pantallas que ya existen en el código) está auditado y corregido (secciones 12 y 13); falta el grupo C (Calendario, Bienestar, Misiones, Dependientes, Notificaciones). |
| **Vistas previas del sistema** | `preview.html` y `formularios.html` no se actualizaron y muestran tamaños de v1 (`movimiento.html` se actualizó en v2.5.1). |
| **Diferencias con el código** | El código permite archivos de 25 MB; los diseños dicen 10 MB. Hay que alinear uno de los dos. |
| **`tokens.css` editado a mano** | El generador de `tokens.css` (`generate-tokens.cjs`, de la skill design-system) no está en este equipo. Se regeneró `tokens.json` con `build-tokens.py` y se editaron a mano solo las 3 líneas de tamaño. Al regenerar con la skill, el resultado debería ser idéntico. |

## 4. v2.1 · Ajustes después de revisar la v2

Segunda pasada sobre los mockups v2, medida en el navegador (desbordes, botones aplastados, áreas de menos de 44 px, cantidad de tonos y chips de color por pantalla).

| Cambio | Ítems | Dónde |
|---|---|---|
| **Desviaciones corregidas:** segmentado de 40 → 44 px; el check-in de Inicio usa la variante secundaria del sistema (antes era una variante naranja inventada); etiquetas de insignias, días de la racha y leyendas a 13 px | 113, 66, 118 | `kit.css`, `m1`, `m6` |
| **Tokens de tamaño:** `button.height-sm` 44, `chip.height-option` 44, `icon-button.size` 44 | 113 | `build-tokens.py`, `tokens.json`, `tokens.css` |
| **250 colores escritos a mano → variables** de `tokens.css` (`var(--color-…)`) en todo lo que la v2 agregó o cambió. Quedan 11 valores heredados de v1 que no tienen token (`#E6EFFF` fondo de acceso, `#DB2777` puntos de citas, `#E9EEF5` esqueleto, entre otros): hay que agregarlos a `build-tokens.py` o reemplazarlos | — | Kit y los 7 módulos |
| **Botones que no entraban con su texto** («Programar» quedaba en 39 px, «Ya los tengo» en 52 px): ahora se apilan, principal + fantasma | 11, 82, 84 | Pasos de misión, terapia |
| **Una sola acción primaria:** sin «Guardar» en la cabecera cuando hay barra inferior (12 formularios); en Misiones solo el primer «Continuar»; «Invitar», «Nueva», «Reintentar» y «Volver a mi cuenta» pasan a secundario | 1, 2, 4, 25 | `m2`–`m7` |
| **Menos color:** menú «Más», notificaciones, secciones y filas de tratamiento, filas de información de la cita, acciones rápidas, primer uso y bienvenida en gris o en un solo azul; chips de fecha, atributo, etiqueta de tratamiento, tipo de misión y pasos en gris | 21, 23, 25, 68 | `m1`–`m6` |
| **Menos densidad:** Inicio sin la tarjeta de nivel; filtros rápidos de documentos 7 → 3; textos acortados para que nada se corte; títulos de fila en hasta 2 líneas en vez de «…» | 9, 42, 126 | `kit.js` (`row`), `m1`, `m2`, `m4`, `m5`, `m6` |
| Chip de IA de los documentos debajo del título («IA · sin revisar») | 25, 40 | `m4` |

**Medición final v2.1:** 0 desbordes, 0 botones aplastados, 0 controles de menos de 44 px y ninguna pantalla móvil con 4 o más chips de color. Seis pantallas conservan 4 o más tonos de ícono, siempre en el objeto principal de cada fila (la regla «color con medida»): los selectores «Agregar a agenda», «Agregar documento», «Nueva misión» y «Completar tarea», donde el color identifica la opción, más Inicio y Detalle de cita, que muestran a la vez medicamentos, citas, documentos y mochilas.

## 5. v2.2 · Cumplimiento del estándar de formularios

Revisión de la v2.1 regla por regla contra `system/pages/formularios.md` y `MASTER.md`. Qué campos son obligatorios se tomó de los schemas de `packages/api/src/schemas.ts`: en `UserUpdateSchema` todo es opcional; en `DocumentCreateSchema` solo el título es obligatorio.

| Desviación corregida | Regla | Dónde |
|---|---|---|
| «Notas» (Nuevo profesional) y «Descripción» (Nuevo tratamiento) volvieron a ser áreas de texto | formularios §4 «Texto largo» | `m2`, `m3` |
| Secciones de Nueva cita con títulos sustantivos: «Fecha y hora», «Profesional», «Modalidad y lugar» (antes «¿Cuándo?», «¿Con quién?», «¿Dónde?») | formularios §5 y §10 | `m2`, `m7`, `inicio-agenda.md` |
| «Formulario con errores» alineado con la Nueva cita reordenada; errores con el nuevo `field({err})` | formularios §2, §6 | `m7` |
| Etiqueta «Cada» → «Frecuencia (cada cuánto)» | formularios §10 | `m2` |
| Todos los placeholders son ejemplos («Ej: …»); lo que antes explicaba el placeholder pasa a una ayuda persistente debajo del campo; los campos de contraseña quedan sin placeholder | formularios §2 | `m1`, `m2`, `m3`, `m4`, `m6` |
| Una sola mascota por pantalla: «Revisa tu correo» y «Check-in de hoy» (este último heredado de v1) | MASTER §9 | `m1` |
| «Vista pública · enlace vencido» sin mascota grande (ícono neutro) | documentos-compartir §Compartir | `m5` |
| «Género» pasa de desplegable a chips (4 opciones) | formularios §4 «no usar un desplegable para menos de 6 opciones» | `m6` |
| Ícono inicial, chevron y lupa de los campos en `--color-text-muted` (antes `#94A3B8`) | formularios §2 | `kit.js` |
| Estado «Precargado por IA» (tinte violeta, borde al 40 %, chip «IA») en Título, Tipo, Fecha y Especialidad de Subir documento | formularios §3 | `kit.js` (`field({ai})`), `kit.css`, `m4` |
| Hojas «Agregar a agenda», «Agregar documento», «Filtros» e «Invitar» con el encabezado de MASTER (ícono circular + eyebrow + título + cerrar) | MASTER §7 «Hoja inferior» | `m2`, `m4`, `m6` |
| «(opcional)» en los campos opcionales de Subir y Editar documento, Resultado de examen virtual y todo Perfil | formularios §2 | `m4`, `m6` |

**Kit:** `field()` acepta `help` (ayuda persistente), `err` (error en línea con ícono y `role="alert"`) y `ai` (precargado por IA); `select()` acepta `ai`.

**Pendiente (backend):** `AppointmentCreateSchema` deja todos los campos opcionales, incluida la fecha, pero el diseño la trata como obligatoria («Elige la fecha de la cita»). Hay que decidir cuál de los dos manda.

## 6. v2.3 · Agenda › Calendario (web)

| Problema | Causa | Arreglo |
|---|---|---|
| Columnas desparejas y el domingo fuera de la tarjeta | `repeat(7,1fr)` + etiquetas sin salto: cada columna crecía según su contenido | `repeat(7,minmax(0,1fr))` |
| Eventos del mes sin fondo y con texto de color poco legible | **Error introducido en v2.1:** el tinte se armaba como `${color}18`, que deja de ser un color válido con `var(--…)`; además, texto de color sobre tinte no llegaba a AA | Cada día muestra hasta 3 íconos por tipo y «+n»; el texto queda en la lista del día |
| El día 3 desbordaba su celda | 3 etiquetas en 96 px | Íconos en una sola fila |
| «Medicina interna» en violeta | Color de IA usado para una cita | Todas las citas usan el token de citas |
| Horas partidas en dos líneas en «Hoy, martes 3» | Columna de hora de 56 px | La hora pasa al metadato de la fila (también en móvil) |
| Sin leyenda en web | — | Leyenda con los mismos íconos, en web y en la tira de móvil |
| «Agregar a agenda» competía con «Tomar» | Dos primarios | «Agregar a agenda» pasa a secundario |
| «12 días» en naranja `#EA580C` en la barra lateral (3,56:1) | Valor de v1 en `kit.js` | `--color-motivation-streak-text` (5,18:1) y el resto de la barra lateral con tokens |

## 7. v2.4 · Barra de pestañas igual al código

La barra de los mockups pasa a ser la de `apps/mobile/src/navigation/TabNavigator.tsx`: Inicio como botón circular elevado al centro (`LayoutDashboard`), íconos `FileText`, `CalendarDays`, `Folder` y `Menu` de 24 px, pestaña activa solo por color, etiquetas Inter 500 de 11 px, esquinas superiores de 20 px y sombra hacia arriba. En modo gestión, el botón central muestra las iniciales del dependiente con su color de contexto (`tabbar(activa, {ini, ring})`, opción `manage` de `phone()`). Arregla además el solapamiento de «Documentos» con «Agenda» de la versión anterior.

**Diferencias que se mantienen respecto al código:** los colores salen de los tokens v2 (`brand.solid` `#2563EB` y `text.muted` `#64748B`), no de `brand[500]` (3,68:1) ni de `gray-400` (2,54:1), que no pasan contraste. Las etiquetas de 11 px quedan por debajo del mínimo de MASTER (13): se dejan así para igualar el código y la decisión queda abierta.

**Ajuste (v2.4.1):** con el texto agrandado (al 130 % o con un tamaño mínimo de fuente en el navegador), «Documentos» medía entre 87 y 97 px en pestañas de 75 px y se encimaba con «Agenda». Ahora cada etiqueta está limitada al ancho de su pestaña y, si no entra, termina en «…»; además, la barra tiene menos margen lateral (pestañas de 77 px). En `index.html`, el parámetro de caché de los archivos del kit y los módulos pasó de `?v=5` a `?v=24`, para que el navegador no mezcle versiones viejas.

**Corrección (v2.4.2):** el recorte con «…» de la v2.4.1 cortaba «Documentos», «Mochilas» e «Inicio» cuando el texto se veía más grande, y MASTER §12 pide aguantar el 130 % sin cortar contenido. La barra pasa a tener tres partes: un grupo izquierdo (Documentos, Agenda), Inicio en una columna central fija de 60 px y un grupo derecho (Mochilas, Más). Cada etiqueta toma el ancho que necesita, sin recorte, e Inicio queda siempre centrado. Medido en las 64 pantallas con barra: a 11 px, con fuente de reemplazo, a 14,3 px (130 %) y a 16 px, ninguna etiqueta se corta ni se encima (separación mínima de 6 px a 16 px). Parámetro de caché: `?v=26`.

**Causa real y arreglo (v2.4.3):** el encimado de las etiquetas solo aparecía al alejar el lienzo con el zoom del navegador. Los íconos se achican, pero la letra no baja de su tamaño mínimo: con esta configuración, «Documentos» se veía al doble de su tamaño respecto del ícono. Con la letra al doble, cinco etiquetas y el botón central no entran en 390 px con ningún layout. Se agregó un zoom propio del lienzo (botones 25 / 40 / 60 / 100 % y `?z=`), con `transform: scale`, que achica todo por igual; las instrucciones están en `mockups/README.md`. Medido a 100 %, 60 %, 40 % y 25 %: misma proporción entre etiqueta e ícono y ninguna etiqueta encimada. Parámetro de caché: `?v=27`.


## 8. v2.5 · Reglas de movimiento a partir de leyes de UX

Revisión de las leyes de la sección «More laws» de la checklist de UX (más el umbral de Doherty de la parte 1) contra `system/pages/movimiento-interacciones.md`. La vista previa `movimiento.html` se actualizó después, en v2.5.1.

| Ley | Cambio | Dónde |
|---|---|---|
| Umbral de Doherty (31–32) | Las acciones de bajo riesgo (toma, chip, interruptor, check-in, paso de misión) cambian al tocar y se guardan en segundo plano; si fallan, vuelven atrás con fundido y un toast con «Reintentar». Borrar, compartir, revocar, eliminar la cuenta y cambiar de perfil gestionado esperan al servidor. Las animaciones motivacionales esperan siempre al servidor. **Reemplaza** la regla de v1 «El estado se actualiza al confirmar el servidor» | §1b, §6, §8 · MASTER §10 |
| Similaridad (66–68) | Diccionario de movimiento: cada patrón con un único significado. Separa el halo («estás aquí») del destello de la IA («estoy trabajando») | §1b |
| Proximidad (65) | El feedback principal ocurre en el elemento tocado; el toast lo completa. «Acción guardada» resalta además el elemento en su lista | §1b, §6 |
| Región común (69–71) | Se anima el contenedor, no sus partes | §1b, §2 |
| Chunking y Miller (36, 41) | Escalonado por grupo en listas agrupadas. El ícono y el color de la tarjeta se repiten en la cabecera del detalle (con *View Transitions* en web) | §2, §3 |
| Carga cognitiva (42) | Las secuencias encadenadas terminan en ≤ 1,2 s y el toast entra al final | §2, §6 |
| Pico-final (51–53) | La primera lectura de la IA tiene un momento de nivel medio, una vez por cuenta (sin mascota, porque son datos clínicos). Un reintento que funciona transforma el banner de error en éxito | §6, §7 |
| Zeigarnik (49–50) | «Continuar borrador» lleva al último campo editado y lo resalta | §6 |

**Inconsistencias corregidas:** el toast de «Acción guardada» pasa de «3–5 s» a 4 s, como en MASTER. MASTER §10 suma el destello de la IA a los bucles permitidos, como ya decía la spec de movimiento.

**No aplicadas:** Postel (ya cubierta por los umbrales de la hoja), posición serial, Tesler y estética-usabilidad (no cambian el movimiento; animar la mascota en «Bienvenida» rompería la regla de una sola animación con énfasis).

**Pendiente para el equipo:** en el código, solo dos mutaciones son optimistas (`onMutate` con reversión en `packages/api/src/reactQueryHooks.ts`): los colores de contexto, que encajan con la regla, y **revocar una delegación, que según esta regla debería esperar al servidor** porque quita el acceso a otra persona. Registrar una toma, el check-in y los pasos de misión hoy esperan la respuesta y tendrían que pasar a optimistas.

**v2.5.1 · `system/movimiento.html` actualizado**

| Qué | Antes (v1) | Ahora |
|---|---|---|
| Tamaños | Botón `sm` de 36 px, chips de 40 px, botones de ícono de 38 px | 44 px con los tokens `--button-height-sm`, `--chip-height-option` e `--icon-button-size`; interruptor y casilla con área táctil de 44 px |
| Toast | 300 px, 3,2 s | 320 px, 4 s; 5 s si trae «Deshacer» o «Reintentar» |
| Colores | `#CBD5E1`, `#F8FAFC`, `#fff`, confeti y fondo de la celebración en hex | Tokens. Solo quedan en hex la mascota (ilustración, igual que en `kit.js`) y el marco del teléfono |
| Barra de pestañas | Estilo v1 con pastilla de tinte | La de `TabNavigator.tsx`, igual que en los mockups; la pestaña activa solo cambia de color. La spec (§5) se corrigió igual |
| Propiedades animadas | La barra de progreso, el riel y el segmentado animaban `width`, `height` o `left` | Solo `transform` y `opacity` |
| Reglas v2.5 | — | Secciones «Reglas de base», «Diccionario de movimiento» (con prueba de cada patrón) y «Momentos que importan». Demos: toma optimista con «Simular falla del servidor», check-in y paso de misión que esperan al servidor para animar (≤ 1,2 s, toast al final), quitar con colapso y «Deshacer», carga por grupos, reintento que funciona, ícono que viaja de la tarjeta al detalle, cita guardada resaltada en su lista, primera lectura de la IA y borrador recuperado |

Probado en el navegador: sin errores de consola, sin controles de menos de 44 px a 1280 px, toast de 320 px y cada flujo (también con movimiento reducido). A menos de 400 px de ancho, el teléfono de 360 px no entra en la página.

## 9. v2.6 · Errores de formulario sin resumen arriba

Decisión del equipo: al enviar un formulario con errores, **no** se muestra el banner «Revisa N campos». Los errores aparecen solo junto a cada campo, con la causa y cómo corregirlo.

| Qué | Antes | Ahora |
|---|---|---|
| Al enviar con errores | Resumen arriba con enlaces a cada campo; el foco iba al resumen | La pantalla baja hasta el primer campo con error y le pasa el foco |
| Lector de pantalla | Leía el resumen | Lee la etiqueta y el error del campo enfocado, y anuncia «Revisa 2 campos» por una región `aria-live` que no se ve |
| Componente `FormErrorSummary` | Nuevo (P2) | Descartado |

Archivos: `mockups/m7-estados.js` («Formulario con errores»), `system/pages/formularios.md` §6 y checklist, `system/pages/movimiento-interacciones.md` §6, `system/componentes.md` y `system/formularios.html` (se quitó la tarjeta del resumen).

**Por qué funciona sin el resumen:** el foco y el desplazamiento llevan a la persona al primer error, y los demás quedan marcados en rojo con su mensaje. **A vigilar:** en formularios largos, si el segundo error queda muy abajo, la persona lo descubre recién al corregir el primero y volver a enviar.

**Pendiente:** la versión vigente (`../design/`) todavía muestra el resumen en `mockups/m7-estados.js` y en `system/pages/formularios.md`.

## 10. v2.7 · Estados de carga en los mockups

Nuevo módulo **«11 · Estados de carga»** (`mockups/m8-carga.js`, `?m=carga`): esqueletos de Inicio, Agenda · Calendario, Detalle de cita, Documentos, Detalle de documento, Mochilas, Detalle de mochila y Detalle de misión.

- Cada esqueleto se **genera desde la misma pantalla** con `skel()`: queda con exactamente su forma (medido en Inicio: las tarjetas tienen la misma posición y el mismo alto), así que nada se mueve cuando llega el contenido.
- Real desde el primer momento: barra de estado, encabezado, pestañas internas, buscador, filtros, barra inferior, barra de acción, botón flotante, mascota e íconos sueltos. Esqueleto: el texto que viene del servidor (`.skt`, la barra mide lo que el texto) y los bloques de contenido (`.skb`: íconos en cuadro, chips, botones, avatares, barras, anillos, avisos). Las tarjetas se quedan, sin color de acento.
- En la app los bloques llevan el brillo de 1,4 s y el contenido entra con fundido de 150 ms por grupos; en el lienzo quedan quietos.
- Las reglas completas están en `../design/system/pages/movimiento-interacciones.md` §6c. La spec de esta carpeta (`system/pages/movimiento-interacciones.md`) todavía no tiene esa sección.

## 11. v2.7.1 · «Fundido cruzado» definido como *fade through*

En `system/pages/movimiento-interacciones.md` (§2 y §3), y también en `../design/`: cuando cambia el contenido dentro de una pantalla (pestañas internas de Agenda, «Tomar» → «✓ Tomado», banner de error → éxito), el contenido anterior sale en 100 ms y **después** entra el nuevo (150 ms; 250 ms con 4 px de subida si es una vista completa). Nunca hay dos contenidos encimados, y un toque nuevo a mitad de camino deja entrar directo la última opción. Entre pantallas completas de la barra inferior se mantiene el fundido simultáneo del navegador. Las dos `system/movimiento.html` muestran ahora contenido distinto en Calendario, Citas y Bienestar para que se vea el cambio.

## 12. v2.8 · Auditoría web (en curso)

Primera parte de la pasada propia de la web que quedó pendiente en la sección 3.

| Qué | Detalle | Dónde |
|---|---|---|
| Índice del checklist | Los 132 ítems con la misma numeración de esta auditoría, cómo aplica cada uno en escritorio (✓, ≈, —, manual) y 7 ítems propios de escritorio (W1–W7) | `audit/checklist-ux.md` |
| **Decisión: objetivos de 44 px también en web** (ítem 113) | La regla de MASTER §6 rige en web aunque se use con mouse; no se adopta el mínimo de 24 px de WCAG 2.2 AA (2.5.8). Motivos: el público de MASTER §1 (30–65 años y cuidadores de adultos mayores) no cambia en escritorio; la web del código tiene cortes a 600, 760 y 768 px, así que también se usa con el dedo en tablet y teléfono; y, medido en los 36 mockups web, todos los botones (126), botones de ícono (84), segmentados (42) y campos (45) ya miden 44 px o más, así que la decisión no cambia ninguna pantalla | `MASTER.md` §6 y §12; `audit/checklist-ux.md` |
| Informe del grupo A | 24 pantallas web que ya existen en el código: 18 hallazgos (4 altos, 11 medios, 3 bajos), lo que queda para revisar a mano y 6 reglas para un futuro `pages/web.md`. Todavía no se corrigió ningún mockup | `audit/web-grupo-a.md` |
| **Decisión: 6 reglas web** | (1) En lista + detalle, «Nuevo …» va como secundario y la única primaria es la del detalle. (2) Modales con alto máximo, cuerpo con scroll y pie fijo; página propia solo para Perfil y Configuración. (3) Cabecera fija por página, sin racha ni nivel, con el menú de cuenta en el avatar. (4) Tres anchos: ≥ 1280, 1024–1279 y < 1024 px. (5) URL propia para cada detalle y formulario. (6) Una columna también en web, con pares cortos; **reemplaza** las dos columnas en el modal web que permitía `formularios.md` §5 | `system/pages/web.md`; `formularios.md` §5; `MASTER.md` §7 |
| Excepción posible (sin usar) | Solo si la auditoría encuentra una pantalla que necesite densidad (por ejemplo, una tabla): controles secundarios dentro de una fila que ya es clicable, solo con mouse, con 24 px como piso. Se documenta pantalla por pantalla | — |

**Hallazgos de la medición** (se corrigen dentro de la auditoría):

- El buscador mide 43 px, pero el token de campo (`--input-height`) es de 48: 7 pantallas web y 12 móviles. Es un desvío del kit, no solo de la web.
- El enlace «Copiar» mide 40 px de ancho (web y móvil).
- En el código, la paginación web mide 32 px de alto (`packages/ui/src/primitives/Pagination/Pagination.web.tsx:27`); al implementar pasa a 44.

## 13. v2.8.1 · Mockups web corregidos (grupo A)

Se aplicaron los 18 hallazgos de `audit/web-grupo-a.md` y las 6 reglas de `system/pages/web.md`. El detalle por hallazgo está al final del informe.

| Qué | Dónde |
|---|---|
| Token nuevo `color.text.on-muted` (`#475569` / `#CBD5E1`) para texto sobre `surface-muted`, el segmentado y tintes de marca. `tokens.json` regenerado con `build-tokens.py` (solo cambió ese token); en `tokens.css` se agregaron a mano las 2 líneas | `system/build-tokens.py`, `tokens.json`, `tokens.css`, `MASTER.md` §4.1 |
| Kit: chips grises y segmentado con el token nuevo; buscador a 48 px (`--input-height`); campo con error sin tinte detrás del placeholder (daba 4,39:1); modal con alto máximo; clases `.mfoot`, `.mhd`, `.wfoot`, `.sel`, `.navg`, `.amenu`; tamaños `.w1024` y `.laptop` | `mockups/kit.css` |
| Kit: barra lateral en dos grupos, cabecera con `act`, menú de cuenta y helpers `wnew`, `mfoot`, `msec`, `amenu`, `wvariant` | `mockups/kit.js`, `mockups/README.md` |
| Pantallas web corregidas: Inicio, acceso, Citas, Medicamentos, Nueva cita, Nuevo medicamento, Tratamientos, Nuevo tratamiento, Documentos, Detalle, Subir y Editar documento, Mochilas, Nueva mochila, Compartir, Configurar enlace, Enlace listo, Vista pública, Perfil y Configuración | `m1`–`m6` |
| 25 pantallas web nuevas: error de inicio de sesión, recuperación (3), 2 a 1024 px, 1 en laptop, subiendo, menú de cuenta, vacíos (5), sin resultados, confirmaciones (3), formulario con errores, descartar, no se pudo guardar y esqueletos (4) | `m1`, `m2`, `m4`, `m6`, `m7`, `m8` |
| También en web fuera del grupo A: «Invitar» como secundario (Dependientes) y Nuevo profesional en una columna | `m2`, `m6` |
| Componentes nuevos o extendidos: Modal (web), PageActionBar, AccountMenu, AppSidebar | `system/componentes.md` |
| Parámetro de caché de `index.html`: `?v=29` → `?v=34` | `mockups/index.html` |

**Medición final:** ver «Estado de los arreglos» en el informe. Grupo A sin desvíos medibles; los pendientes de contraste y de una primaria quedan en Misiones y Dependientes (grupo C).

**Efecto en móvil:** el token nuevo, el buscador de 48 px y el campo con error sin tinte también cambian las pantallas móviles. Se midió que ninguna desborda y que chips y segmentos pasan 4,5:1.

**Pendiente:**
- Modo oscuro sin mockups: el valor oscuro de `text.on-muted` (`#CBD5E1`) no se verificó en pantalla.
- El generador `generate-tokens.cjs` sigue sin estar en este equipo; al regenerar con la skill, `tokens.css` debería dar lo mismo.

## 14. v2.9 · La v2 pasa a ser la versión vigente

Decisión del equipo (2026-11-20), después de revisar los mockups web de la v2.8.1. Es el primer paso de la Fase 0.

| Qué | Dónde |
|---|---|
| `.docs/design-v2/` pasa a ser `.docs/design/`. La v1 sale de la carpeta y queda en el historial de git (`a79a55b`). `archive/` se conserva | `.docs/design/` |
| Se trajo de la v1 lo que solo existía allí: la §6c «Estados de carga» de la spec de movimiento, la demo «Estados de carga» de `movimiento.html` y la fila «Esqueleto» de MASTER §7. La §6c suma los esqueletos web de la v2.8 | `system/pages/movimiento-interacciones.md` §6c, `system/movimiento.html#carga`, `MASTER.md` §7 |
| Se restauró el módulo «Estados vacíos (propuesta)» de la v1 (17 pantallas móviles y 3 web), que se había agregado después de crear la v2 (commit `3d3d6bb`) y quedó fuera en el primer reemplazo. Ahora es el módulo 12; funciona con el kit de la v2, sin desbordes ni errores | `mockups/m9-vacios.js`, `mockups/index.html` (`?v=35`), `mockups/README.md` |
| README nuevo: une el de la v1 (contenido, Figma, reglas de mantenimiento) con el de la v2 | `README.md` |
| Rutas y puerto: todo se sirve con `python3 -m http.server 5180 --directory .docs/design` | `README.md`, `mockups/README.md` |
| ADR 0002 pasa a «aceptada» y su tabla de diferencias apunta a la v2 | `../architecture/adr/0002-adopt-design-system-b.md` |
| `AGENTS.md`, `CLAUDE.md` y la skill `design-system` apuntan a la v2 (misma ruta, versión y reglas web) | raíz del repo, `.agents/skills/design-system/SKILL.md` |

**Pendiente:** unificar el módulo 12 con los vacíos del módulo 10 (`m7-estados.js`) y con los vacíos web de la v2.8. En la v1, el módulo de vacíos reemplazaba 7 vacíos de los módulos 9 y 10; en la v2 esos vacíos siguen existiendo, así que hoy hay pantallas repetidas (Citas, Medicamentos, Documentos, Búsqueda, Mochilas y Compartidos).

**Resueltos con este cambio:**
- El pendiente de la v2.6: la v1 todavía mostraba el resumen de errores arriba. Ya no aplica, porque la v1 salió de la carpeta.
- El pendiente de la v2.7: la §6c solo existía en la v1. Ahora está en esta carpeta.

## 15. v2.9.1 · Relleno de marca en modo oscuro

Al implementar los tokens (change `design-system-v2-foundation`, issue #35) apareció una contradicción: la tabla de MASTER §4.1 y `tokens.css` ponían el relleno de marca en oscuro en `#3B82F6`, pero MASTER §4.5 dice que «los rellenos sólidos de botones se mantienen». Con texto blanco, `#3B82F6` da **3,68:1** y no pasa AA, el mismo problema que la v2 corrigió en claro.

| Qué | Antes | Ahora | Dónde |
|---|---|---|---|
| `color.brand.solid` (oscuro) | `#3B82F6` | `#2563EB` (igual que en claro, 5,17:1) | `build-tokens.py`, `tokens.json`, `tokens.css` (1 línea a mano), `MASTER.md` §4.1, `packages/ui/src/tokens/semantic.ts` |

Para íconos y navegación activa en oscuro se usa `brand.focus` (`#60A5FA`): sobre los fondos oscuros pasa 3:1 como gráfico y 4,5:1 como texto.

**Pendiente:** en `tokens.css`, `--button-secondary-fg` usa `--color-brand-solid` como color de texto. En oscuro, sobre `--color-surface`, no llega a 4,5:1 ni con el valor viejo ni con el nuevo. Se resuelve al construir el botón secundario (segunda parte de la Fase 0).

## 16. v2.9.2 · El chip de opción sigue al kit de los mockups

El MASTER decía que todo chip es píldora (radio 999), pero todas las pantallas de `mockups/` dibujan los chips de opción con `.pick`: radio 12, borde de 1,5 px y canto inferior de 3 px. Al comparar la implementación de Agenda (Fase 1) con los mockups, se decidió que manda el kit.

| Cambio | Dónde |
|---|---|
| Chip de opción (seleccionable): radio 12, borde 1,5 px y canto de 3 px; seleccionado en `brand.focus` con ✓. Los chips de etiqueta siguen siendo píldora | `MASTER.md` §6–7; `packages/ui` `Chip` variante `option` |


## 17. v2.10 · Ir a una fecha en el calendario móvil

En móvil la agenda solo tenía la tira semanal: para ver un día de dentro de varias semanas había que avanzar semana por semana. Se compararon dos opciones en el lienzo: una hoja con el mes desde el título y un selector «Semana / Mes» en la pantalla. Se eligió la hoja, porque la grilla del mes en pantalla dejaba poco lugar a la lista del día y el sistema ya decía que la tira es la vista principal en móvil.

| Cambio | Dónde |
|---|---|
| El título del mes («Noviembre 2026 ⌄») abre la hoja «Ir a una fecha»: mes completo con flechas, hasta 3 íconos por tipo por día, leyenda y «Volver a hoy». Tocar un día cierra la hoja y salta a esa semana | `system/pages/inicio-agenda.md` · Calendario; `mockups/m2-agenda.js` «Calendario · ir a una fecha» |
| La semana empieza el domingo en la tira y en la grilla; la grilla siempre tiene 6 filas y muestra atenuados los días del mes anterior y del siguiente | `system/pages/inicio-agenda.md` · Calendario |

## 18. v2.11 · Hoja de toma con los botones juntos

En la hoja «¿Tomaste esta dosis?» la hora quedaba entre «Sí, la tomé» y «No la tomé», y separaba dos respuestas a la misma pregunta. Se compararon dos opciones en el lienzo: botones juntos con la hora debajo, y una fila de dos botones con la hora como dato en una tarjeta. Se eligió la primera, que cambia menos la hoja.

| Cambio | Dónde |
|---|---|
| «Sí, la tomé» y «No la tomé» juntos; «Se registra a las … · Cambiar hora» justo debajo (8 px), antes de la pista | `system/pages/inicio-agenda.md` · Hoja de toma; `mockups/m2-agenda.js` «Registrar toma» |

## 19. v2.12 · Tirar para actualizar con la última actualización

En Inicio, al tirar hacia abajo la pantalla bajaba pero no se veía nada: el spinner nativo quedaba detrás de la barra de estado y la recarga no dejaba rastro si nada cambiaba. Se compararon dos opciones en el lienzo: el spinner nativo con el texto de iOS debajo, y una píldora del kit. Se eligió la píldora, que se ve igual en iOS y Android y confirma la recarga aunque los datos no cambien. Usa el `Spinner` del sistema, sin un spinner nuevo.

| Cambio | Dónde |
|---|---|
| Píldora de tirar para actualizar: tirando (última actualización), actualizando, listo y error. Se aplica a Inicio, Calendario, Citas, Medicamentos, Bienestar y Documentos | `system/pages/movimiento-interacciones.md` §6c; `system/MASTER.md`; `mockups/m1-acceso-inicio.js` «Inicio · actualizar» |

## 20. v2.13 · Buscar y filtrar en Documentos

En Documentos, con un solo filtro sin resultados aparecían debajo dos documentos cualquiera bajo «También te puede servir», que no se podían tocar. Además, al buscar, la lista vieja quedaba quieta mientras el servidor respondía y después cambiaba de golpe, y una búsqueda sin resultados por culpa de un filtro decía «No encontramos» aunque el documento existiera.

| Cambio | Dónde |
|---|---|
| Regla «Buscar y filtrar»: atenuar al 50 % y spinner en el buscador mientras llegan; filas que salen 100 ms, nuevas 150 ms; estado vacío con fundido | `system/pages/movimiento-interacciones.md` §6c |
| Filtro sin resultados: con un solo filtro, sin documentos sueltos; con dos, «Aparecen si quitas «…»» y filas que se pueden tocar | `mockups/m9-vacios.js` «Documentos · filtro sin resultados» y «(un filtro)» |
| Búsqueda sin resultados por el filtro: «No encontramos «…» en Fórmulas» + «Buscar en todos los documentos» | `mockups/m9-vacios.js` «Búsqueda · sin resultados por el filtro», «Búsqueda · buscando» |
| `SearchField` acepta `loading` (spinner en lugar de la ✕) | `@helu/ui` |

## 21. v2.14 · Las acciones de bajo riesgo responden al tocar

La regla decía que en una toma la fila cambiaba al tocar pero el toast esperaba al servidor, así que el toast llegaba 1,5–2 s después de que Helu y la fila ya habían cambiado. Además, las hojas de toma, check-in y completar tarea quedaban abiertas hasta que el servidor respondía. Ahora, en las acciones de bajo riesgo y reversibles, todo responde al tocar: el elemento, la hoja (se cierra) y el toast. Si el servidor falla, todo vuelve atrás y el toast cambia a la causa con «Reintentar». Las celebraciones (racha, misión) siguen esperando al servidor.

| Cambio | Dónde |
|---|---|
| Toast y cierre de hoja al tocar en «Tomar», «Sí, la tomé», «Guardar hora», «Guardar motivo», check-in y «Completar tarea» | `system/pages/movimiento-interacciones.md` §6 «Toma registrada» y §8; `system/movimiento.html` «Toma registrada · al tocar» |
| Completar una tarea pasa a ser optimista | `@helu/api` |

## 22. v2.15 · La racha del check-in responde al tocar

En el check-in la hoja se cerraba y el punto del día se llenaba al tocar, pero la llama, el número y el toast de racha esperaban tres llamadas seguidas al servidor (guardar, releer el perfil y leer la racha), así que la celebración llegaba tarde. Ahora la app calcula la racha con la misma regla del servidor (hoy ya contado: igual; última vez ayer: +1; si no: 1) y todo pasa al tocar; el toast entra al terminar la animación. Si el guardado falla, la racha vuelve a su valor y el toast dice la causa. Un check-in de otro día no mueve la racha y sigue esperando al servidor. Las celebraciones de misión y nivel no cambian. Decisión de producto del 2026-11-23.

| Cambio | Dónde |
|---|---|
| «Check-in guardado» al tocar, con la excepción para la racha | `system/pages/movimiento-interacciones.md` §6 y §8; `system/MASTER.md` §8 |

## 23. v2.16 · Misiones: el paso actual se toca y abre su hoja

El detalle de misión mostraba el paso actual desplegado con sus botones, y las pantallas «Paso 1–4» abrían encima una hoja con los mismos botones: dos patrones para lo mismo y dos acciones primarias a la vista. Ahora la línea de tiempo no lleva botones: el paso actual se resalta (halo + «Toca para continuar» + ›) y al tocarlo se abre su hoja con todas las opciones. Mismo patrón para todos los pasos y tipos. Además, la línea de tiempo tiene más aire entre pasos y el nodo del paso actual queda centrado con su tarjeta. Se compararon tres opciones (tarjeta en línea, todo en hoja, todo en hoja + barra fija «Continuar»); decisión de producto del 2026-11-23: todo en hoja, sin barra fija.

| Cambio | Dónde |
|---|---|
| Paso actual como fila tocable; acciones solo en la hoja del paso | `mockups/m3-misiones.js` (`timeline`, «Detalle de misión»); `system/pages/misiones.md` «Jerarquía», «Estados de paso» y «Reglas» |
| Espaciado: 26 px entre pasos, conector con aire, nodo actual centrado, «Adjuntar documento» separado | `mockups/m3-misiones.js`; `system/pages/misiones.md` «Reglas» |

## 24. v2.17 · Misiones: pantallas del MVP que faltaban

Revisión del PRD de Misiones contra el lienzo: solo el examen estaba dibujado completo. Se agregan las pantallas del MVP que faltaban, todas con el patrón v2.16 (el paso se toca y abre su hoja). Se retiran «Misión de terapia» (copy anterior a DU-30/31) y se marca «Nueva misión» con IA y tratamiento como «después».

| Cambio | Dónde |
|---|---|
| Cita: detalle, «¿Pudiste asistir?», «No pude asistir» (reprogramar o cerrar sin completar) | `mockups/m3-misiones.js` |
| Paso final de documentos («Guardar y terminar» / «Omitir») | `mockups/m3-misiones.js` |
| Seguimiento de cita con varias necesidades, sección «Sugeridas», hoja «Aceptar sugerencia» con documentos preseleccionados | `mockups/m3-misiones.js` |
| Medicamento: detalle con «Surgió de…», recepción completa o parcial, «¿Ya lo tienes?» del primer medicamento | `mockups/m3-misiones.js` |
| Terapia: paso de ciclo «Sesiones» (próxima, ¿asististe?, programar #11, cantidad, ¿terminaste?) | `mockups/m3-misiones.js`; `system/pages/misiones.md` «Nombre y tipos» |
| Menú «⋯», «¿Cancelar la misión?», misión pausada, historial con autor, compartir documentos con aviso solo-dispositivo | `mockups/m3-misiones.js` |
| Tareas de apoyo dentro del paso y su formulario | `mockups/m3-misiones.js` |
| Modo gestión en una misión y celebración en tercera persona | `mockups/m3-misiones.js` |
| «Nueva misión · MVP» (sin IA ni tratamiento) | `mockups/m3-misiones.js`; `system/pages/misiones.md` «v2.17» |

## 25. v2.18 · Racha y nivel con un solo interruptor; celebración del gestor unificada

Decisiones de producto del 2026-11-23. Configuración tenía un interruptor «Pasos de las misiones» que en el MVP no apagaba nada (los avisos de misión son los de la cita) y el PRD guardaba racha y nivel por separado aunque la pantalla tenía un solo interruptor. Además, la celebración del gestor se había dibujado aparte y no mostraba los mismos datos que la del paciente.

| Cambio | Dónde |
|---|---|
| Sin «Pasos de las misiones» en Notificaciones hasta que existan avisos propios de misión | `mockups/m6-cuenta.js` «Configuración» |
| Un solo interruptor «Mostrar racha y nivel», con la lista de lo que oculta | `system/MASTER.md` §8; `mockups/m6-cuenta.js` |
| La celebración del gestor reutiliza la del paciente (mismos datos y estructura; banner, tercera persona y «Volver al inicio de Juan») | `mockups/m3-misiones.js`; `system/pages/misiones.md` |

## 26. v2.19 · Modo gestión sin banner fijo en la documentación

La app ya muestra «Gestionando a…» como un aviso de 1 s al cambiar de cuenta, con la pestaña Inicio (iniciales + anillo de color) como señal permanente (decisión de producto del 2026-11-23, `ManagementBanner.tsx`). La documentación y las pantallas nuevas de Misiones todavía lo dibujaban fijo.

| Cambio | Dónde |
|---|---|
| Sin banner en «Modo gestión · misión de Juan» y «Celebración · gestor» | `mockups/m3-misiones.js` |
| El banner pasa a «Aviso de modo gestión» de 1 s | `system/MASTER.md` §7; `system/pages/documentos-compartir-delegacion.md`; `system/pages/misiones.md` |

## 27. v2.20 · La sugerencia de la lista de Misiones muestra su origen

En «Misiones», la tarjeta «¿Quieres crear una misión para revisar tus resultados con el médico?» no decía de qué misión venía, estaba mezclada con «En curso» y ninguna misión de la pantalla podía haberla generado (el examen estaba en curso). Ahora va en «Sugeridas · de tu examen de sangre», arriba, y ese examen («Hemograma») aparece en «Completadas». Mismo patrón que «Misiones · con sugeridas».

| Cambio | Dónde |
|---|---|
| Sección «Sugeridas» con origen; «Hemograma» en Completadas; tarjeta con el tipo («Una cita para revisar tus resultados») | `mockups/m3-misiones.js` «Misiones» |

## 28. v2.20 · Revisión de Misiones contra el PRD y el sistema de diseño

Revisión pantalla por pantalla del módulo Misiones contra el PRD (`BackendHealthGuard/.docs/features/missions/prd.md`) y contra `MASTER.md`. Se corrigen reglas y pantallas que se contradecían.

| Cambio | Dónde |
|---|---|
| Los pasos son optimistas y el cierre espera al servidor (antes la regla decía que nada cambiaba hasta la respuesta) | `system/pages/misiones.md` «Reglas»; nota de «Paso desbloqueado» |
| La línea de tiempo de misión describe el patrón v2.16 (paso tocable, sin botones) | `system/MASTER.md` §7 |
| El seguimiento posterior del examen crea una **sugerencia** («Sí, la necesito» → «Sugeridas»), no una misión | `mockups/m3-misiones.js` «Seguimiento posterior» |
| Chips de opción del seguimiento con el estilo `.pick` (radio 12, canto inferior, ✓) | `mockups/m3-misiones.js` |
| «Misión pausada» ya no promete apagar recordatorios (los de la cita siguen) | `mockups/m3-misiones.js` |
| Colores escritos a mano → variables de `tokens.css` en las pantallas nuevas | `mockups/m3-misiones.js` |
| Pantallas web de Misiones marcadas «después del MVP» (`DU-12`) | `mockups/m3-misiones.js` |
| Nuevas: «Misión completada · detalle» (RF-60, DU-18) y «Misiones · sin misiones» con contenido clínico (RF-97) | `mockups/m3-misiones.js` |
| Reglas de Nueva misión, Sugerencias y ubicación en «Más» alineadas con el PRD (`DU-9`, RF-21, RF-68) | `system/pages/misiones.md` |

## 29. v2.21 · El nivel con su barra se ve en Perfil

El PRD de Misiones pide un nivel global con nombre y barra (RF-91), pero la barra no estaba en ninguna pantalla: Perfil solo mostraba el chip «Nivel 4». Decisión de producto del 2026-11-23: la tarjeta de nivel va en Perfil, antes de las insignias. Se oculta con «Mostrar racha y nivel».

| Cambio | Dónde |
|---|---|
| Tarjeta «Nivel 4 · Organizada» con barra y «Llevas 26 de 30 acciones de cuidado para el nivel 5» (móvil y web) | `mockups/m6-cuenta.js` «Perfil» |
| La lista de lo que oculta «Mostrar racha y nivel» incluye esta tarjeta | `system/MASTER.md` §8 |

## 30. v2.22 · Los seguimientos se abren sobre Inicio

Las hojas de seguimiento posterior se dibujaban sobre la lista de Misiones con un toast «Misión completada» encima de la capa oscura. No coincidía con el flujo (se abren al cerrar la celebración con «Volver al inicio»), el toast repetía la celebración y tapaba el encabezado. Decisión de producto del 2026-11-23.

| Cambio | Dónde |
|---|---|
| Fondo: Inicio con la siguiente misión en curso; sin toast; ícono en lugar de mascota en la hoja (una mascota por pantalla) | `mockups/m3-misiones.js` «Seguimiento posterior» y «Seguimiento de cita · ¿algo más?» |
| Regla del seguimiento actualizada | `system/pages/misiones.md` «Reglas» |

## 31. v2.23 · El fondo de los seguimientos es el Inicio completo

En v2.22 el fondo de los seguimientos era un Inicio recortado (saludo y misión). Ahora es el Inicio real de m1, con medicamentos de hoy, racha, la siguiente misión en curso, accesos rápidos, citas y documentos. Para no duplicarlo, m1 expone `window.homeScreen(tarjetaDeMisión)` y la pantalla «Inicio» la usa también.

| Cambio | Dónde |
|---|---|
| `window.homeScreen()` | `mockups/m1-acceso-inicio.js` |
| Seguimientos sobre el Inicio completo | `mockups/m3-misiones.js` |

## 32. v2.24 · Motivación: niveles configurables, 8 insignias y sin «pausas»

Se valida el PRD de Motivación (`BackendHealthGuard/.docs/features/motivation/prd.md`, 2026-11-24). Los niveles se guardan en una tabla y se pueden renombrar y ampliar sin publicar una nueva versión de la app (sí con un despliegue del backend); la app muestra el nombre que manda la API. Los nombres son neutros (sin género).

| Cambio | Dónde |
|---|---|
| «Nivel 4 · Organizada» → «Nivel 4 · Constancia» | `mockups/m1-acceso-inicio.js`, `m3-misiones.js`, `m6-cuenta.js`; `system/MASTER.md` |
| Perfil muestra las 8 insignias en una grilla de 4 × 2 con «2 de 8» (móvil y web) | `mockups/m6-cuenta.js` |
| La tarjeta de racha ya no promete «2 pausas» (el código no las tiene) | `mockups/m1-acceso-inicio.js`; `system/MASTER.md` §8 |
| §8 enlaza al PRD de Motivación para valores, nombres y criterios; se quita «primer proceso» y la «meta semanal de tomas» | `system/MASTER.md` §8 |

## 33. v2.25 · El dependiente se entera de lo que completó su gestor

Si un gestor completa una misión del dependiente, el dependiente no estaba presente en la celebración. Ahora, la próxima vez que abre la app, ve un toast una sola vez: «Carlos completó tu misión «…» · Nueva insignia: …» (PRD de Misiones `RF-74`, `DU-36`, 2026-11-24).

| Cambio | Dónde |
|---|---|
| Pantalla «Inicio · misión completada por el gestor» | `mockups/m3-misiones.js` |
| Regla del toast del dependiente | `system/pages/misiones.md` |

## 34. v2.26 · Botón fantasma pequeño sin canto y secundarios con ícono visible

Dos fallas del kit que se veían en la lista de Misiones: el botón fantasma `sm` («Ahora no») heredaba el canto azul de `.btn.sm` y parecía subrayado, y los secundarios del encabezado («Nueva», «Invitar») tenían el ícono en blanco sobre blanco, así que no se veía.

| Cambio | Dónde |
|---|---|
| `.btn.ghost.sm` sin sombra ni canto, como cualquier fantasma | `mockups/kit.css` |
| Ícono de los secundarios en `--color-brand-solid` | `mockups/m3-misiones.js` («Nueva»), `mockups/m6-cuenta.js` («Invitar») |

## 35. v2.27 · `preview.html` al día con Misiones y Motivación

La vista previa del sistema mostraba la línea de tiempo con botones dentro del paso, la racha con «2 pausas», el nivel como «26 de 30 tareas» y el banner de gestión como fijo.

| Cambio | Dónde |
|---|---|
| Columna de misiones con el patrón de la lista (H2): «Tu próximo paso» con su acción, pestañas, fila de misión y fila de sugerencias | `system/preview.html` «Motivación y misiones» |
| Línea de tiempo v2.16: paso actual tocable, sin botones, nodo centrado y 26 px entre pasos | `system/preview.html` |
| Racha sin «pausas»; nivel con nombre configurable y «Llevas 26 de 30…»; 8 insignias | `system/preview.html` |
| Aviso de modo gestión de 1 s (no fijo) | `system/preview.html` «Formularios y navegación» |

## 36. v2.28 · Lista de Misiones «H2»

Decisión de producto del 2026-11-24 (PRD de Misiones `DU-37`, RF-03). Las sugerencias ya no van primero: si eran muchas, empujaban las misiones en curso. Se compararon cinco opciones y una combinación; queda «H2».

| Cambio | Dónde |
|---|---|
| «Tu próximo paso» arriba, con la acción del paso más cercano («Prepararme ahora» abre la hoja del paso) | `mockups/m3-misiones.js` «Misiones» |
| Pestañas «En curso · n | Completadas · n»; misiones en curso como filas ordenadas por cercanía; pausadas al final | `mockups/m3-misiones.js` |
| Sugerencias en una sola fila que abre «Misiones sugeridas» (agrupadas por origen); «Ahora no» con toast y «Deshacer» | `mockups/m3-misiones.js` |
| Estados: completadas, paso desde la lista, sin fecha, muchas sugerencias, con pausada, sin misiones en curso | `mockups/m3-misiones.js` |
| Regla de la lista | `system/pages/misiones.md` |

## 37. v2.32 · Selectores de formulario

Decisión de producto del 2026-11-24. Las listas de los formularios (tipo y subtipo del documento, especialidad y profesional de la cita) eran filas de solo texto o chips sin contexto. Se compararon tres alternativas por caso en el módulo 13 («Selectores de formulario»); quedan 1B, 2C, 3B3 y 3C. El tipo del documento pasa a ser obligatorio.

| Cambio | Dónde |
|---|---|
| Módulo 13 con las alternativas y las elegidas marcadas | `mockups/m10-selectores.js` |
| Reglas de cada selector | `system/pages/formularios.md` §4 «v2.32» |
| «Tipo» sin «(opcional)» en subir y editar documento | `mockups/m4-documentos.js`, `mockups/m3-misiones.js` «D1» |
| Tabla «Qué control usar» alineada: selector con íconos y ayuda (tipo de documento), búsqueda con más de 8 opciones, chips con ícono para el subtipo, «+ Agregar nuevo …» primera en la hoja | `system/pages/formularios.md` §4 |
| `Select`, `CreatableSelect` y `ChoiceChips` con las reglas v2.32; `SpecialtySheet` («Repetir una cita») como componente de Agenda | `system/componentes.md` |
| Tipo obligatorio y subtipo en Documentos; especialidad y profesional en el formulario de cita | `system/pages/documentos-compartir-delegacion.md`, `system/pages/inicio-agenda.md` |
| Ejemplos «1B» (hoja abierta con íconos y ayuda) y «2C» (chips con ícono y ayuda) | `system/formularios.html` |

## 38. v2.33 · Estilo del diálogo de confirmación

Decisión de producto del 2026-11-25. MASTER §7 solo decía qué texto lleva el diálogo, no cómo se ve, y la app móvil se fue separando del mockup `dlg()`: botones en fila, fondo negro y, en 8 pantallas, el modal genérico sin ícono (alineado a la izquierda y con «×»). Queda escrito el estilo del mockup como regla.

| Cambio | Dónde |
|---|---|
| Estilo móvil completo: fondo, tarjeta de 350 px, ícono circular de 52 px siempre presente, título 19, mensaje 14, botones siempre apilados (segura arriba), sin «×»; y el diálogo web de 440 px | `system/MASTER.md` §7 «Diálogo de confirmación» |
| `ConfirmModal`: `icon` obligatorio, sin variante basada en `Modal`; diferencias del código actual | `system/componentes.md` §4 |
| Ejemplo de «Feedback» con el estilo nuevo («¿Cancelar la cita?» / «Mantener cita»); antes mostraba «¿Eliminar documento?» con «Cancelar», que ya no usa modal | `system/preview.html` |

## 39. v2.34 · Acciones al deslizar en las tarjetas de lista

Decisión de producto del 2026-11-26 (issue #127). Las tarjetas de lista en móvil abrían sus acciones con un «⋮» y un menú flotante. Ahora se desliza, como en la lista de chats de iOS: paneles a toda la altura con la acción principal y «Más», que abre una hoja con todas las acciones. Se compararon tres estilos de botones y cinco variantes de paneles; queda «1A» (paneles sólidos). Si se sigue deslizando hasta el 60 % de la tarjeta, se aplica la acción del extremo, con háptica al mostrar las acciones y al pasar ese umbral.

| Cambio | Dónde |
|---|---|
| Regla visual: paneles, colores, qué va en cada lado y que lo destructivo vive solo en «Más» | `system/MASTER.md` §7 «Acciones al deslizar» |
| Umbrales (96 px por panel, 60 % de la tarjeta), háptica, resorte, resistencia, movimiento reducido y accesibilidad | `system/pages/movimiento-interacciones.md` §4b, checklist y nota de háptica |
| Demo interactiva con arrastre, umbrales, háptica y «deslizar hasta aplicar» | `system/movimiento.html` «Acciones al deslizar» |
| `SwipeRow` y la hoja «Más» (`ActionSheet`), con las acciones de cada tarjeta | `system/componentes.md` |
| Módulo 14 con el mapa de acciones, la propuesta de paneles, las hojas «Más» y cómo se descubre el gesto | `mockups/m11-deslizar.js` |
| Hoja «Más»: lo destructivo va aparte, en su propia tarjeta de filas rojas con subtítulo (se compararon enlaces rojos, filas al final de la lista, solo la que aplica y botones de peligro; queda «A · grupo aparte»). La de la cita trae «Cancelar cita» y «Eliminar cita» (resuelve #120 cuando se implemente) | `mockups/m11-deslizar.js`, `system/MASTER.md` §7, `system/componentes.md` |

## 40. v2.35 · Acciones al deslizar en el Calendario y en Compartidos

Decisión de producto del 2026-11-26 (issue #127). v2.34 dejó el gesto solo en las cuatro tarjetas que tenían «⋮»; las filas del día del Calendario y los enlaces de Compartidos quedaban con solo «tocar para abrir», y la app se sentía distinta según la lista. Ahora siguen las mismas reglas.

| Cambio | Dónde |
|---|---|
| Fila del día: cita = «Reprogramar» · «Asistí» (la misma hoja «Más» de Citas); toma = «No la tomé» · «Tomar», con «Más» = las opciones de «¿Tomaste esta dosis?» y sin grupo rojo («No la tomé» es un registro, no un borrado); tarea = «Reprogramar» · «Completar», con las acciones de «Detalle de tarea» y sin grupo rojo (una tarea no se elimina) | `mockups/m11-deslizar.js` (mapa «Calendario y Compartidos», pantallas sobre el Calendario del módulo 3 y hojas), `system/componentes.md` |
| Enlace activo de Compartidos: «Copiar enlace» como principal; «Más» con las acciones de «Detalle compartido» (ver detalle, mostrar QR, copiar enlace, extender plazo) y «Revocar acceso» en rojo | ídem, sobre la lista del módulo 13 |
| No se desliza una fila con una sola acción: check-in, paso de misión, enlace vencido o revocado | `system/MASTER.md` §7, `system/pages/movimiento-interacciones.md` §4b |

## 41. v2.36 · «Deslizar hasta aplicar» con gesto rápido

Ajuste del 2026-11-26 (issue #127). En la app, al soltar un deslizamiento completo el estirado y el ícono se reiniciaban al instante, y con un gesto rápido el rebote no se veía.

| Cambio | Dónde |
|---|---|
| Al aplicar, la tarjeta vuelve en 250 ms con la principal todavía estirada y su ícono grande; se reinician recién al llegar | `system/pages/movimiento-interacciones.md` §4b «Al aplicar», `system/movimiento.html` |
| Gesto rápido: si se suelta antes de que termine el estirado, primero termina (máximo 150 ms) y luego vuelve la tarjeta | ídem |

## 42. Exploración «premium» (no vigente)

Exploración del 2026-11-27, en la rama `design/premium-exploration`. Objetivo: que la app se sienta menos infantil y más profesional y limpia, con animaciones más suaves, **sin cambiar la estructura ni la posición de nada**. No modifica el sistema ni los mockups v2; se decide con ella y después se registran los cambios aquí.

| Qué hay | Dónde |
|---|---|
| Cinco pantallas v2 (acceso, inicio, agenda de hoy, detalle de misión, documentos) en tres direcciones: A «Sereno» (Inter, sombra suave en lugar del canto, color solo en el ícono), B «Editorial» (neutros cálidos, tinta como primario, Fraunces en títulos) y C «Preciso» (blanco, bordes de 1 px, Inter Tight, íconos monocromos) | `exploration/premium/index.html`, `premium.css` (un wrapper por dirección), `premium.js` |
| Laboratorio de movimiento: tres variantes para presionar, entrar a un detalle, hoja inferior, lista al cargar, «Tomar» → «Tomado», misión completada y cambio de pestaña; cada dirección precarga las suyas | ídem, sección 2 |
| Guía de decisión y costo de llevar cada dirección a `@helu/ui` | ídem, sección 3; `exploration/premium/README.md` |

**Decisión (2026-11-27):** mezcla **A + C**, «Sereno preciso». Base A completa (Inter 600, superficies blancas sobre `#F4F5F7` con borde al 6 % y sombra suave en lugar del canto, radios 20/14/12, azul 700 como único color de acción, sin mascota en saludos ni cabeceras) más dos reglas de C: íconos y tiles monocromos (`#475467` sobre `#F2F4F7`) con el color reservado para estado (verde hecho, rojo error, ámbar atrasado) y acción, y cifras tabulares en datos y horas. La llama de la racha conserva el naranja como único acento cálido; el chip «IA» conserva el violeta. Movimiento: presionar con escala 0,97; detalle con fundido + subir 10 px (280 / 180 ms); hoja con resorte amortiguado sin rebote; listas por grupos; «Tomar» → «Tomado» con el ✓ dibujado; misión completada con anillo + ✓ + toast (sin confeti); cambio de pestaña con fundido de 150 ms. Queda pendiente llevarla a `system/MASTER.md`, `tokens`, `mockups/kit.css` y `@helu/ui` (ver `exploration/premium/README.md`).

**Ajustes (2026-11-27):**

- **Excepción de color, decidida.** Con íconos monocromos en todas partes, la Agenda perdía la forma de distinguir tomas, citas, check-in, tareas y misiones, y la hoja del mes dejaba sin sentido su leyenda (íconos de 12 px que solo variaban de forma). Regla: color de módulo solo donde conviven módulos. Hoy eso es la Agenda (lista del día y hoja «Ir a una fecha»), donde el trazo del ícono vuelve a los valores de A; el tile sigue gris, sin bordes ni tintes. Otras pantallas, Inicio incluido, tienen un módulo por tarjeta y siguen monocromas.
- **Títulos en Fraunces, en prueba.** H1 (30), H2 (22), los títulos de cabecera y los números grandes (racha, fecha del día) en Fraunces 500, como la dirección B; H3, filas, botones y cuerpo siguen en Inter, y el logo no cambia. El bloque «Sereno preciso» tiene un interruptor Fraunces / Inter para compararlos. Todavía no es decisión.
- **Tipografía: Inter Display contra Fraunces (reemplaza la prueba anterior).** Con Fraunces en todos los H2, la serif caía en algunos títulos de tarjeta («¡Hola, Alejandra!», «Inicia sesión en tu cuenta», a 18–22 px) mientras otros del mismo nivel («Medicamentos de hoy») seguían en Inter: el mismo rol en dos fuentes. Regla nueva, igual para las dos opciones: la fuente de títulos va solo en el título de pantalla y en los números grandes (racha, fecha del día); títulos de tarjeta, botones y chips en Inter 600, etiquetas y filas en Inter 500, cuerpo en Inter 400, y sin Inter 700. El bloque «Sereno preciso» compara Inter Display 600 (la misma Inter con el eje de tamaño óptico en 32; una sola familia, la recomendada) contra Fraunces 500. Todavía no es decisión.
- **Tipografía decidida (2026-11-27): una sola familia, Inter.** Fraunces se descartó: aun restringida a títulos de pantalla, con dos familias todo lo que no es serif se lee como «otra tipografía» (filas de la Agenda, pasos de la misión). Inter Display 600 (la misma Inter con el eje de tamaño óptico en 32) va solo en el título de pantalla (28 px), en el título de una hoja inferior (24) y en los números grandes (racha 32, fecha del día 21); todo lo demás en Inter de texto, 600/500/400, sin 700. **En un detalle, el título de pantalla es el nombre del objeto, no la etiqueta de la cabecera:** en la Misión, «Vamos a realizar tu examen» pasa a Inter Display 24 y «Misión» queda como navegación en Inter 600 18. Se quitó el interruptor de comparación.
- **Revisión de la A + C (2026-11-27).** Tres ajustes aplicados:
  - **Contraste de las pestañas inactivas.** Etiquetas y botón central de Inicio estaban en `#98A2B3` (2,58:1 sobre blanco; una etiqueta de 11 px pide 4,5:1 y MASTER §4.1 ya prohíbe ese gris en íconos funcionales). Pasan a `#667085` (4,97:1). El error venía de la dirección A; también se corrigió en C (`#9CA3AF` → `#6B7280`, 4,83:1).
  - **Racha sin naranja salvo la llama.** La semana pasa de círculos naranjas a días hechos en tinta con ✓, hoy con aro azul y futuros en gris; la nota «Cada día con check-in…» va en gris y el chip de racha de la cabecera de Misión, en gris con la llama.
  - **Cinco tamaños de texto por rol** (antes eran diez, con saltos de medio píxel y chips a 12 px, por debajo del mínimo de 13): 11 eyebrows y etiquetas de pestaña · 13 metadatos, chips, contadores y etiquetas cortas · 15 cuerpo, subtítulos, campos, botones y enlaces · 16 títulos de tarjeta y nombres de ítem (filas, pasos, la barra «Ahora») · 18 títulos de sección y etiqueta de la cabecera. Los títulos Display quedan aparte (21 · 24 · 28 · 32).
  - **Pendiente de decidir:** «Tomar» en azul (un solo color de acción; el verde solo para «Tomado»), porque contradice el botón «éxito» de MASTER. **Pendiente de diseñar:** modo oscuro y estados vacíos y de error sin mascota.
- **Mascota abstracta (exploración, 2026-11-27).** Se busca conservar una mascota sin que se vea infantil: una forma abstracta que se anima al mostrar mensajes o recomendaciones. Cuatro opciones originales en la sección «Mascota» de `exploration/premium/`, cada una con cuatro estados (reposo, pensando, mensaje, celebra) y en tres contextos (recomendación en Inicio, la IA leyendo un documento, estado vacío): **Destello** (la cruz del logo de Helu hecha de cuatro cápsulas; recomendada), **Camino** (trazo con tres nodos, como la línea de tiempo de una misión), **Pulso** (círculo que respira) y **Cápsula mínima** (la mascota actual sin boca, mejillas ni brazos). Reglas propuestas: una por pantalla; nunca sobre datos clínicos, en borrados ni en el aviso de modo gestión; se anima una vez al entrar y solo «pensando» se repite. Todavía no es decisión.
- **Corrección de la página de exploración.** La clase de las secciones (`.sec`) chocaba con el botón secundario del kit (`.btn.sec`) y les sumaba 40 px de margen arriba a todos los botones secundarios dentro de los teléfonos (por ejemplo «Hacer check-in de hoy»), en todas las direcciones. Pasa a `.psec`.
- **Variantes de Destello (exploración, 2026-11-27).** La idea de Destello gusta pero su forma (cuatro cápsulas separadas) no termina de convencer. Cinco variantes con la misma base (la cruz del logo, con cápsulas, que se abre al hablar), cada una con sus cuatro estados, a 64, 40, 24 y 16 px y en dos contextos: **Cápsulas cruzadas** (una cápsula vertical en dos tonos delante y una horizontal translúcida detrás que gira como un giroscopio al pensar; recomendada), **Cruz suave** (una sola cruz de brazos redondeados), **Sello** (la cruz de cápsulas en blanco dentro del cuadrado del ícono de la app), **Módulos** (cinco cuadrados; los brazos se encienden en orden al pensar) y **Trébol** (cuatro círculos translúcidos superpuestos). Todavía no es decisión.
- **Mascota viva (exploración, 2026-11-27).** Pedido: una forma con sentido para un negocio de salud y animaciones espontáneas y divertidas, pero profesionales, en el espíritu del logo animado de Claude (se toman sus principios de movimiento, no su forma). Nuevo motor en `exploration/premium/mascota.js` que anima cuadro a cuadro: resortes con poco rebote (≈ 7 %), cada parte con su propio ritmo y ruido suave que no se repite, gestos espontáneos chicos al azar cada 3,5–8,5 s en reposo, «pensando» como movimiento continuo pero irregular (no un spinner) y «mensaje» como un latido doble. Tres formas sobre el mismo motor: **Cruz viva** (el «+» de Helu con brazos de cápsula: cuidado + tratamiento; late al hablar; recomendada), **Cápsula que se abre** (un medicamento que se abre para entregar el mensaje) y **Gota** (forma orgánica de la vida con la cruz del cuidado adentro). En la app se construiría con Reanimated (`withSpring` y `useFrameCallback`) o con una máquina de estados de Rive. Todavía no es decisión.
- **Mascota: se reduce a la Cápsula y la Gota (2026-11-27).** Se eliminan de la exploración la primera ronda (Destello, Camino, Pulso, Cápsula mínima), las variantes de Destello y la Cruz viva, con su código. Quedan la **Cápsula que se abre** y la **Gota**. Revisión del concepto de la Gota: se describió como «la forma orgánica de la vida», pero era un círculo que ondula con una cruz adentro; no tenía punta (no era una gota) y la cruz la volvía un botón o una insignia médica. Lo que sí funcionaba era el movimiento (contorno vivo y latido doble). Tres alternativas con ese mismo movimiento: **Gota real** (una gota con punta que se mece como un líquido y, al hablar, cae y se aplasta; sin cruz; recomendada), **Célula** (membrana translúcida, citoplasma y núcleo que se desplaza) y **Brote** (una hoja que se mece desde su base). La Gota actual queda como referencia. Todavía no es decisión.
- **Mascota: formas de la medicina (2026-11-27).** Las alternativas a la Gota (Gota real, Célula, Brote) no convencieron: la mascota tiene que representar la intención de la app y estar ligada a la medicina. Se eliminan, con su código. Junto a la Cápsula que se abre (elegida) se proponen tres formas: **Latido** (cuerpo que respira, con el movimiento de la Gota, atravesado por la línea de un electrocardiograma; late dos veces al hablar, los latidos recorren la línea al pensar y el trazo deja lugar a un ✓ al celebrar; recomendada), **Estetoscopio** (la campana se balancea como un péndulo y emite ondas al pensar, como si escuchara) e **Historia clínica** (un expediente con la cruz en el encabezado; al pensar, una franja de luz lo recorre y enciende los renglones). La Gota queda como referencia de movimiento. Todavía no es decisión.
- **Latido elegido y ajustado (2026-11-27).** Gusta el Latido; se pide más vida en el cuerpo azul al pensar y al celebrar, y que la línea del latido se convierta en el ✓ dentro de la animación. Cambios: al **pensar**, el cuerpo ondula más rápido y con más amplitud, respira, y cada vez que un latido pasa por el centro se expande y suelta una onda; al **celebrar**, da un latido fuerte, el cuerpo rebota y suelta dos ondas mientras pasa a verde, y la línea del electrocardiograma se transforma punto por punto en el ✓ (la línea y el ✓ se muestrean con la misma cantidad de puntos; el ✓ se pasa un poco y se asienta, ≈ 0,5 s). Ya no hay un ✓ aparte. Al volver a reposo, el ✓ se transforma de nuevo en el latido.
- **Latido en los mockups A + C (2026-11-27).** Se eliminan el Estetoscopio y la Historia clínica, con su código. El Latido reemplaza a la mascota en cada lugar donde aparece en las pantallas A + C, con el mismo tamaño; el estado sale de la pose original (saludo y consejo hablan, alegría y celebración celebran, la pensativa piensa, la feliz queda en reposo), y los que hablan o celebran repiten el gesto cada 5–9 s. Segunda fila en el bloque A + C con las pantallas donde la mascota tiene un momento propio: Inicio · todo al día, Misión · consejo, Misión · celebración, Agenda vacía y Escáner sin permiso. En la A + C la celebración de misión va sin confeti (el Latido hace el ✓). Ajuste: al pensar, la línea lleva dos latidos separados para que siempre haya uno a la vista; una raya plana dentro de un círculo se leía como señal de «prohibido».
- **Ajustes con el Latido (2026-11-27).** En los mockups A + C se quita la cruz del logo: queda solo la palabra «helu», y la forma la lleva la mascota. El Latido del saludo de Inicio («¡Hola, Alejandra!») queda centrado con el mensaje (la fila alineaba al pie, pensada para la mascota «parada»; además, la caja del Latido pasa a ser cuadrada). En el laboratorio de movimiento: demo nueva «Mascota · Latido» con sus cuatro estados (reposo, pensando, mensaje, celebra) y variante «Latido: el latido se vuelve ✓» en «Misión completada», que es la que precarga la A + C.
- **Mascota del código con el aire de la A + C (2026-11-28, exploración).** La mascota que hoy usa la app (`apps/mobile/src/components/brand/Mascot.tsx`, igual a `mas()` del kit) se redibuja con el estilo A + C sin cambiar su silueta, poses ni rasgos: relleno plano en el azul de la A + C (sin degradado ni brillo), ojos blancos sin pupila ni destello, boca de línea blanca, sin mejillas, brazos del color del cuerpo y más finos (10 en lugar de 12), y la panza como un panel blanco al 16 %. Se anima con el motor de la mascota viva: en reposo respira, parpadea y, al azar, mira, salta o saluda; al pensar mira hacia arriba e inclina el cuerpo; al hablar salta, abre la boca y saluda (o señala); al celebrar levanta los brazos, entrecierra los ojos, salta dos veces y aparece un ✓ verde a su lado. El bloque A + C tiene un interruptor «Mascota en los mockups: Latido / Cápsula (código)» para comparar las dos en las mismas pantallas. No cambia el código de la app.
- **Cápsula con carácter (2026-11-28, exploración).** La mascota del código redibujada no convenció: seguía siendo el mismo muñeco con otra pintura. Se reemplaza por una propuesta nueva que toma lo reconocible de la mascota (una cápsula con mirada) y le quita lo infantil (brazos, mejillas, panza y boca dibujada): una cápsula de dos tonos del mismo azul, inclinada, con dos ojos blancos, cuya boca es la unión de las dos mitades (la idea de la Cápsula que se abre). Movimiento: flota, parpadea, mira y a veces se entreabre como si sonriera; al pensar mira hacia arriba y se balancea; al hablar abre y cierra la unión como una boca, con los ojos sonriendo; al celebrar salta, da una vuelta completa en el aire, aterriza con un rebote y de su interior sale un ✓ verde. El interruptor del bloque A + C pasa a «Latido / Cápsula con carácter». Se borra el código de la versión anterior.
- **Mascota de Helu con acabado premium (2026-11-28, exploración).** La Cápsula con carácter no convenció; se vuelve a la mascota de la app (`Mascot.tsx`) con la misma forma, pero con un acabado de ilustración cuidada en lugar del relleno plano de la versión anterior: degradado vertical (`#7AA7F7 → #2F62DE → #1A3FA6`) con sombra lateral que redondea, brillo suave tipo luz de estudio, filo de luz blanco de 1 px al 20 %, panza con degradado (`#FFFFFF → #DCE6FB`) y sombra de contacto, ojos azul marino (`#0F1B3D`) con dos reflejos, boca de 2,6 (antes 3,5), rubor difuso en lugar de óvalos rosados sólidos, brazos de 9 (antes 12) con su propio degradado y sombra de piso difusa. Todo con degradados de SVG, sin filtros, para que en móvil (react-native-svg) no pese. Misma animación que la versión anterior. El interruptor del bloque A + C pasa a «Latido / Mascota premium». Se borra el código de la Cápsula con carácter.
- **Mascota premium, menos tierna (2026-11-28, exploración).** Se mantienen la forma y el acabado de volumen, y se ajustan los rasgos de «bebé» que la hacían tierna: ojos más chicos (4,9 de alto, antes 6,8) y algo más altos, con un solo reflejo pequeño; sin rubor; sonrisa leve de 2,2; al hablar la boca se abre apenas y al celebrar sonríe (ya no abre una boca rellena); panza de menos contraste (`#E9EFFC → #C9D6F3`); azul más sobrio (`#6C93E6 → #2A55C4 → #18378C`); brillo más chico y brazos de 8. Movimiento contenido: gestos en reposo cada 5–11 s (mirar e inclinarse son los más frecuentes; saltar y saludar, los menos), salto bajo al hablar y uno solo al celebrar.
- **Concepto de la mascota (2026-11-28, borrador para validar).** La mascota estaba definida solo por su forma (MASTER §9); ningún documento decía qué representa, qué rol cumple, qué personalidad tiene ni cómo se llama, y por eso los rediseños se juzgaban por gusto. Nuevo [`exploration/premium/mascota-concepto.md`](./exploration/premium/mascota-concepto.md), escrito a partir de la visión, las personas y MASTER. Propone que la mascota sea la voz de Helu cuando la app habla por sí misma, con rol de acompañante y no de médico. Su personalidad es calmada, precisa y cercana, en ese orden, y tiene siete cosas que nunca hace. Define seis criterios para elegir la forma y evalúa con ellos las tres candidatas. Solo el Latido cumple todos: la mascota actual y la Cápsula representan solo los medicamentos. Propone que no tenga nombre propio y que hable en plural. Quedan cinco decisiones para validar.
- **Concepto validado: Helu habla, el Latido responde (2026-11-28).** Se validan las cinco decisiones del concepto, con un cambio en la tercera: no se elige entre símbolo y personaje, sino que conviven con roles separados. **Helu**, la mascota azul en su versión sobria, es la cara de los mensajes: bienvenida, saludo, consejos, respuestas de la IA, vacíos y celebración. **El Latido**, solo la línea, es la respuesta del sistema: reemplaza al spinner dentro de los botones que esperan al servidor, late mientras carga y se dobla en ✓ al confirmar. El ancho del botón no cambia. En un botón chico de fila («Tomar»), la línea ocupa el lugar del texto. Si falla, la línea se desvanece y nunca queda plana. En los mockups A + C, Helu reemplaza a la mascota en las 7 pantallas, y «Tomar» (Inicio y Agenda) e «Iniciar sesión» usan el Latido y se tocan solos cada pocos segundos. En el laboratorio hay una demo nueva, «Botón · carga y confirmación» (Latido, spinner actual y Latido si falla). «Tomar → Tomado» suma la variante del Latido, y «Mascota · Helu» y «Misión completada» pasan a usar a Helu. Detalle en [`exploration/premium/mascota-concepto.md`](./exploration/premium/mascota-concepto.md).
- **Racha con corazón (2026-11-28, exploración A + C).** En la A + C, la llama de la racha se reemplaza por un corazón azul plano con la línea del latido en blanco: la racha es «tu salud al día», de la misma familia que el Latido de los botones, y desaparece el último naranja de la dirección. Aparece donde estaba la llama: la tarjeta de racha de Inicio y de «todo al día», el chip de racha de la cabecera de Misión y la celebración. En reposo está quieto. Cuando la racha suma, late dos veces, suelta dos ondas y un latido recorre la línea hasta quedar al centro, mientras el número sube (12 → 13 días) y el día de hoy se marca con ✓ en la semana. En el mockup de Inicio se dispara al guardar el check-in («Hacer check-in de hoy» pasa a botón con Latido: «Guardando…» → «✓ Check-in hecho»). Se suma la pantalla «Racha sumada» a la fila de A + C, y en el laboratorio de movimiento hay una demo nueva, «Racha · se suma el día» (corazón con latido contra la llama actual).
- **Corazón de la racha en rojo y con mejor animación (2026-11-28, exploración A + C).** El corazón pasa a rojo rosado con volumen sutil (degradado `#FB7185 → #E11D48 → #BE123C` y un brillo), con la línea del latido en blanco. **Excepción a «un color, un significado» (MASTER §4.3):** el rojo sigue siendo error o eliminar, salvo el rojo corazón de la racha. Para no confundirlos, el corazón usa `#E11D48`, distinto del rojo de error (`#B91C1C` / `#DC2626`), y siempre va junto al número de días. Animación nueva: en reposo da un latido muy leve cada 5–11 s. Cuando la racha suma, se contrae un instante (anticipación), da un latido fuerte y uno suave estirándose apenas en vertical, aparece un brillo rojo detrás, salen dos ondas y la línea se traza de izquierda a derecha como en un monitor, con el pico en el latido (≈ 1 s).
- **Corazón dibujado en el estilo del Latido (2026-11-28, exploración A + C).** El corazón con degradado y brillo se leía como un emoji. Se rehace como el cuerpo del Latido: forma orgánica a partir de la curva del corazón, con contorno vivo (`organic()`), rojo plano `#E11D48` sin brillo ni volumen, la línea del latido en blanco y ondas con forma de corazón. La animación es impredecible. En reposo late suave a intervalos al azar (2–7 s), con fuerza y forma distintas: uno, dos o un aleteo. Se deforma hacia un lado u otro y el pico aparece en distintos puntos de la línea. Al sumar la racha elige al azar entre cuatro coreografías (latido doble con anticipación, aleteo de tres más uno grande, giro con rebote, inhalar y soltar) y nunca repite la anterior, mientras la línea se traza. Para que lo irregular no se lea como una arritmia, los latidos raros son suaves en reposo y los fuertes quedan solo para cuando la racha suma.
- **Corazón premium (2026-11-28, exploración A + C).** El corazón orgánico no convenció. Se rehace como un ícono premium, sin el brillo de caramelo que lo vuelve emoji. Tiene geometría precisa y simétrica, con lóbulos parejos y la punta apenas redondeada, y un degradado tonal sutil entre tres rojos cercanos (`#FF5C7A → #E11D48 → #B80F37`). Suma un filo de luz interior de 1 px, una sombra suave en el piso y una línea de electrocardiograma blanca y fina. Animación con física real: se comprime (anticipación), late fuerte estirándose hacia arriba y después suave. Al latir suelta un anillo con forma de corazón y seis partículas en tonos de rojo que se abren y desaparecen, y la línea se dibuja con un punto de luz que viaja por el trazo (≈ 1 s). En reposo da un latido leve cada 4–8 s. La dirección de las partículas y la inclinación cambian cada vez. Corrección: la sombra usaba la clase `.sh`, que en el laboratorio es la de la hoja inferior, y se desplazaba hacia abajo; pasa a `.hsh`.
- **Corazón más grande (2026-11-28).** Ocupaba poco más de la mitad de su recuadro. Ahora el dibujo llena más su lienzo (escala 1,2, con la sombra corrida abajo). En la tarjeta de racha pasa de 34 a 42 px, y queda en unos 35 px visibles dentro del recuadro de 56, que no cambia. En la demo del laboratorio pasa de 38 a 46 px. En el chip de la Misión y en la estadística de la celebración solo crece el dibujo, para no mover nada.
- **Corazón un poco más chico y número como calendario de hojas (2026-11-28).** El corazón queda en un punto medio: unos 30 px visibles dentro del recuadro de 56 de la tarjeta (37 px de lienzo, antes 42), y 40 px en la demo del laboratorio. El número de la racha cambia como un calendario de hojas (*split-flap*). La mitad de arriba del número viejo cae girando sobre la línea del medio (0° → −90°, 240 ms) y se oscurece. Después la mitad de abajo del nuevo entra (90° → 0°, 340 ms) y se asienta con un rebote mínimo, con una línea tenue en el medio mientras gira. Solo gira el número: «días» queda fijo. Con movimiento reducido, cambia sin animación (`flipTo()` en `premium.js`).
- **Racha: primero el corazón, después el día, sin superponerse (2026-11-28).** Con el efecto de hojas partidas, el número nuevo se veía detrás del viejo mientras este caía, y los dos quedaban encimados. Ahora es una sola hoja, en secuencia. Primero termina la animación del corazón (≈ 1 s). Después el número viejo se levanta girando desde su borde de arriba hasta desaparecer (260 ms), y recién entonces baja el nuevo desde arriba y se asienta con un rebote mínimo (360 ms). El ✓ del día en la semana se marca junto con el número, también después del corazón. Nunca se ven los dos números a la vez.
- **Racha según las leyes de UX (2026-11-28).** La secuencia de calendario no convenció; se rehace con las leyes de brochbuilds.com/ux. **Umbral de Doherty:** la racha diaria es optimista y responde al tocar «Guardar check-in» (no al terminar el guardado, que sigue de fondo con el Latido del botón); todo termina antes de 400 ms (≈ 300 medidos). **Un solo gesto a la vez:** el día de hoy se completa con ✓ en la semana (la señal principal, progreso visible), el número sube con un giro vertical tipo cuentakilómetros (260 ms; viejo y nuevo apilados en una ventana de una línea, nunca encimados; `rollNum()` reemplaza a `flipTo()`) y el corazón da un solo latido (estado `say` de `KINDS.heart`, sin anillo ni partículas). **Regla pico-final y Von Restorff:** la animación grande del corazón (anillo, partículas, línea dibujada) se reserva para los hitos: 7 y 30 días o un récord nuevo. **Si falla:** el número gira al revés, el día se desmarca, el corazón vuelve a reposo y aparece «No se pudo guardar tu check-in. Revisa tu conexión e intenta de nuevo.». **Movimiento reducido:** cambio instantáneo. La demo del laboratorio «Racha · se suma el día» muestra Diaria (A + C), Hito (7 días), Si falla y Llama (actual).
- **El día de la semana se rellena en su lugar (2026-11-28).** En el hito, el círculo del día de hoy (la D) se encogía al 85 % y volvía a crecer (`wkpop`, 350 ms), y junto al corazón grande se leía como un salto. Ahora no cambia de tamaño ni de lugar: el relleno pasa de blanco con anillo azul a tinta (180 ms), el ✓ entra en fundido y la letra del día pasa de azul a tinta, igual que los días ya hechos.
- **«días» no se reacomoda después del giro (2026-11-28).** Durante el giro, la ventana del número tomaba el ancho del dígito más ancho (el 6) y, al asentarse el 7, «días» saltaba 2 px a la izquierda. Dos arreglos: el número de la racha usa cifras tabulares (todos los dígitos miden lo mismo; la regla de la A + C no se aplicaba porque el atajo `font:` en línea de los mockups resetea `font-variant-numeric`, ahora va con `!important`), y en `rollNum()` la ventana arranca con el ancho exacto del número viejo y llega al del nuevo junto con el giro (260 ms). Así, cuando cambia la cantidad de dígitos (9 → 10), «días» se desliza una sola vez durante el giro y no salta al final.
- **El corazón de la racha toma los colores de la mascota (2026-11-28).** Pedido del usuario: el corazón deja el rojo y usa la paleta de Helu (`KINDS.prem`). Tiene el mismo degradado vertical de azules (`#6C93E6 → #2A55C4 → #18378C`), el mismo sombreado en el borde derecho (`#0B1E5B` al 30 %), el mismo brillo arriba a la izquierda (blanco al 30 %) y la misma sombra neutra en el piso (`#101828` al 22 %). El anillo pasa a `#2A55C4` y las partículas a los azules de la mascota (`#2A55C4`, `#6C93E6`, `#18378C`, `#9DB6EE`, `#C9D6F3`). Siguen la línea blanca del electrocardiograma, la forma y la animación. Se elimina la excepción de color de la racha: el rojo vuelve a significar solo error.
- **Racha en verde y «helu» en el azul de la mascota (2026-11-29, exploración A + C).** Pedido del usuario: los días hechos de la semana de la racha dejan la tinta (`#101828`) y pasan al verde de éxito del sistema (`--color-success-solid`, `#079455` en la A + C; ✓ blanco a 3,9:1), porque «hecho = verde». La letra del día sigue en tinta. Al marcar hoy, el círculo se rellena de verde, y el aro y la letra dejan el azul. Antes, dos reglas de la A + C le ganaban a `.wk-done` y hoy quedaba relleno con aro y letra azules. La palabra «helu» del logo pasa del azul de acción (`#1D4ED8`) al azul del cuerpo de la mascota (`#2A55C4`, `KINDS.prem`; 6,6:1 sobre blanco). Aplica a los mockups A + C y a la demo «Racha · se suma el día».
- **Logo «Helu» con mayúscula (2026-11-29, exploración A + C).** Pedido del usuario: en la A + C la palabra del logo se escribe «Helu», con H mayúscula, como el nombre del producto en los textos («Bienvenido a Helu»). Conserva el azul de la mascota (`#2A55C4`). Las otras direcciones y la referencia actual siguen con «helu».
- **El aviso de la racha pasa a Inter 600 (2026-11-29, exploración A + C).** Al revisar las tipografías de la A + C, el aviso «¡13 días seguidos cuidándote!» seguía en Nunito 800. La fuente venía de la clase `.toast` del kit y no de un estilo en línea, así que la regla `[style*="Nunito"]` de la A + C no lo alcanzaba. Ahora el aviso y su acción usan Inter 600, y la A + C queda sin Nunito: los 369 textos medidos en sus pantallas son Inter.
- **Hoy marcado en las tarjetas «Check-in hecho» (2026-11-29, exploración A + C).** En «Inicio · racha sumada» e «Inicio · todo al día», la tarjeta decía «Check-in hecho. Mañana sumas el día 14.» con 13 días, pero el día de hoy (M) seguía con el aro azul vacío. Ahora aparece marcado como los días hechos: verde de éxito con ✓ blanco y la letra en tinta. Es un estado fijo, sin fundido al cargar (`streakWire()` en `mascota.js` le pone `.wk-done.wk-static` al día de hoy cuando la tarjeta trae ese aviso). La tarjeta interactiva de Inicio no cambia: hoy se marca al tocar «Hacer check-in de hoy».
- **Módulo Misiones completo en A + C (2026-11-29, exploración).** Pedido del usuario: ver las pantallas de misiones con la A + C. Debajo de la segunda fila del bloque A + C hay una sección nueva, «Módulo Misiones en A + C», con las 68 pantallas móviles de misiones de los mockups v2: módulo 4 sin Tratamientos, 4b (hoja «Autorización») y 4c (misiones desde documentos y citas). Están agrupadas en diez flujos: lista, misión de examen, Autorización, cita, medicamento, terapia, opciones y pausa, crear, desde documentos y citas, y modo gestión. Ninguna cambia de estructura. La grilla muestra 5 teléfonos por fila en «Auto», y la barra superior tiene el enlace «Misiones · A + C» (`AC_MISSIONS` y `acMissions()` en `premium.js`). Al sumarlas aparecieron restos del estilo v2, que se corrigen para toda la A + C:
  - **Celebración:** la insignia y el nivel dejan el ámbar (el ámbar es «atrasado»). Tarjeta blanca, tile y estrella en gris, y «Nueva insignia» en gris. «Misión completada» pasa al verde de éxito.
  - **Modales:** sin canto inferior de 4 px, radio 20.
  - **Énfasis:** `<b>` en 600; ya no queda 700.
  - **Contador del anillo** («4/10»): 13 px, no 14.
  - **Barra de progreso e interruptor:** el verde y el riel de la A + C, en lugar de `#22C55E` sobre `#E2E8F0`.
  - **Número del selector de sesiones** (44 px): Inter Display.
  - **Chip «Terminar una terapia»:** gris como los otros tipos; el violeta queda solo para la IA.

  Medido en las 68 pantallas: 1892 textos, todos en Inter, en pesos 400, 500 y 600, sin cantos ni confeti visibles. Siguen fuera de la escala de cinco tamaños los avisos (14 px) y dos etiquetas de sección (14 px).
- **Módulo Agenda completo en A + C (2026-11-29, exploración).** Pedido del usuario: sumar las pantallas de la Agenda con el sistema actualizado. Antes de «Módulo Misiones en A + C» hay una sección nueva, «Módulo Agenda en A + C», con 41 pantallas móviles en seis grupos: Calendario hoy, otros días, primer uso y estados, Citas, Medicamentos, y Bienestar y tareas. La pestaña Calendario es la propuesta «lo importante primero» (módulo 15, `agendaux`, las 24 pantallas). Del módulo 3 entran Citas, Medicamentos y Bienestar con sus formularios y detalles (17). Sus dos pantallas de Calendario quedan fuera, porque la propuesta 15 las reemplaza. El color de módulo en los íconos vuelve solo en el Calendario, la única vista que mezcla módulos (regla del 2026-11-27); Citas, Medicamentos y Bienestar quedan monocromos. La barra superior suma el enlace «Agenda · A + C». `acMissions()` pasa a ser `acModule()` y sirve a las dos secciones (`AC_AGENDA` en `premium.js`). Restos del estilo v2 corregidos en toda la A + C:
  - **Cantos de 3 px en línea:** el selector de días de «Agregar a agenda» y el día elegido del mes.
  - **Sombra-canto** de los botones de ícono de 48 px.
  - **«Más detalles (opcional)»:** de Nunito 800 a Inter 600 15.
  - **Título «Sin conexión»:** de 14 a 15 px.

  Medido: 1150 textos, todos en Inter, en 400, 500 y 600, sin cantos. **Pendiente de decidir:** la escala de ánimo del Bienestar (caras y barras en rojo, naranja y tres verdes) choca con «rojo = error» y con «color solo para estado».
- **Sistema de diseño A + C en la página de la exploración (2026-11-29).** Pedido del usuario: armar el sistema de diseño de la dirección elegida en la misma página y borrar lo descartado. [`exploration/premium/index.html`](./exploration/premium/index.html) pasa a ser «Sistema de diseño "Sereno preciso" (A + C)», con cuatro secciones: Sistema, Pantallas, Mascota y Movimiento.
  - **Sistema, nuevo.** Principios, color (cada muestra con su token, su uso y el contraste calculado en la página con la fórmula WCAG a partir del mismo hex; «nuevo» marca los valores sin token en `tokens.css`: `#D0D5DD`, `#344054`, `#2A55C4` y el degradado de Helu), tipografía (los cuatro Display y los ocho estilos de texto con su rol), espaciado, radios, elevación, íconos y tiles (monocromos, estado y acción, y la excepción del Calendario), componentes dibujados con el kit (botones, chips, campos, selección, tarjeta y fila, aviso y barra de pestañas), movimiento con tiempos y curvas, accesibilidad y qué no se hace.
  - **Borrado.** Las direcciones A, B y C por separado, la referencia «Actual · v2», la sección «Cómo decidir», el selector de dirección del laboratorio, el interruptor Helu / Latido de los mockups (Helu queda fijo en los mensajes), las variantes de movimiento descartadas (canto, opacidad, deslizar, escala, rebote, ease-out, escalonado, sin escalonar, fundido con rebote, ✓ dibujado, solo color, confeti, anillo, tipográfica, subir 4 px, fundido cruzado, llama y spinner) y las formas de mascota descartadas (Cápsula que se abre, Gota y el Latido con cuerpo), con su código y su CSS. La página deja de cargar Inter Tight, Fraunces y Nunito.
  - **Mascota.** Dos fichas: Helu (estados, tamaños de 30 a 104 px y tres contextos) y el Latido (cargando y confirma, y los cuatro botones donde vive: primario, secundario, chico en una fila y si falla).
  - **Movimiento.** Cada demo muestra solo lo elegido; donde quedan varios botones son estados de la misma animación (racha diaria, hito y si falla; Latido y si falla; los cuatro estados de Helu).
  - Medido: 121 teléfonos (6 + 6 + 41 + 68), 4107 textos visibles en Inter con pesos 400, 500 y 600, solo las formas `prem`, `line` y `heart` en el motor, botones con Latido sin cambio de ancho (260, 260 y 98 px), sin desborde horizontal a 375 px y sin errores en la consola. **Dos contrastes medidos no llegan al mínimo y quedan pendientes:** el texto blanco sobre el verde de éxito `#079455` («Tomar», 3,91:1; pide 4,5:1) y el verde gráfico `#17B26A` sobre blanco (anillo, barra e interruptor; 2,76:1, pide 3:1).
- **Sistema A + C: subsecciones, pantallas por módulo e índice (2026-11-29).** Pedido del usuario: separar cada sección en subsecciones, las pantallas por módulo, y poder navegar entre ellas. La barra de arriba pasa a ser un **índice lateral fijo** con tres niveles (sección, subsección y grupo) que marca dónde estás al bajar; los grupos de Agenda y Misiones se despliegan solo en la subsección activa. En pantallas de menos de 1000 px el índice es una barra arriba que se desliza de lado para que el enlace activo quede a la vista (enlaces de 44 px de alto). El zoom de los teléfonos queda al pie del índice.
  - **Pantallas por módulo**, en el orden de la app: Acceso (1), Inicio (3), Agenda (41, seis grupos), Misiones (68, diez grupos) y Documentos (2). Las seis pantallas de referencia y la fila de los momentos de Helu quedan dentro de su módulo, así que ninguna se repite: 115 teléfonos (antes 121, con 6 duplicados). Todas las grillas usan la misma escala (0,42 en «Auto» a 1440 px).
  - **Movimiento** en cuatro subsecciones: Tocar y esperar (presionar, botón con Latido, «Tomar»), Navegar (detalle, hoja, pestañas, listas), Logros (racha y misión completada) y Helu.
  - **Mascota:** Helu y El Latido son subsecciones del índice.
  - Medido: 40 enlaces, ninguno roto; cada enlace deja su destino a 16 px del borde en escritorio y a 128 px (debajo de la barra) en móvil, y queda marcado, también los últimos de la página, que no llegan arriba del todo. Sin desborde horizontal a 375 px.
- **Acceso, Inicio y Documentos completos en A + C (2026-11-29).** Pedido del usuario: completar los tres módulos que solo tenían sus pantallas de referencia. Ahora tienen todas sus pantallas móviles, agrupadas por flujo y con sus grupos en el índice: **Acceso** 7 (iniciar sesión y registrarse; recuperar la contraseña), **Inicio** 9 (el panel del día; check-in y racha; «Tirar para actualizar») y **Documentos** 11 (lista, detalle y filtros; agregar un documento; escáner). En total, 136 pantallas. Restos de la v2 que aparecieron y se corrigieron:
  - **«Guardar check-in»** venía en el botón de racha (`#B93815`, rojo anaranjado): pasa al azul de acción, sin naranja en la A + C, y lleva el Latido mientras guarda.
  - **«Tirar para actualizar»:** el spinner del kit se reemplaza por la línea del Latido en azul, como pide el concepto de la mascota. La píldora pierde el canto de 2 px y pasa de 12,5 a 13 px.
  - **Ánimo elegido en el check-in:** del azul v2 (`#3B82F6` sobre `#EFF6FF`) al azul de la A + C.
  - **Avisos y el banner «Check-in hecho»:** de 14 a 15 px, la escala de cuerpo. Ninguno de los ocho avisos de la página se desborda.
  - **Escáner:** la regla de fondo de la A + C pintaba gris la cámara, que es oscura, y dejaba el título, el contador y el obturador blancos sobre gris (1,09:1). Vuelve a `#0B1020` (18,93:1). La regla se engancha en el visor y no en el atributo `style` del teléfono, porque al escalarlo el navegador lo reescribe (`#0B1020` pasa a `rgb()`).
  - **Etiquetas de grupo:** tocaban el marco negro de los teléfonos (la sombra de 8 px); ahora quedan a 4 px. Afecta también a Agenda y Misiones.

  Medido en las 136 pantallas: 3701 textos, todos en Inter, en 400, 500 y 600; sin spinners ni la mascota v2; 48 enlaces en el índice, ninguno roto; sin errores en la consola. La hoja «Check-in de hoy» usa la misma escala de ánimo que el Bienestar, así que queda con esa decisión pendiente.
- **Índice con interruptores y barra de scroll visible (2026-11-29).** Pedido del usuario: no veía la barra de scroll del índice, no quería que las subsecciones se abrieran solas al cambiar de sección y quería un interruptor donde una sección tiene subsecciones.
  - **Interruptores:** cada entrada con hijos (las cuatro secciones y los cinco módulos de Pantallas) lleva un chevron de 32 × 32 px que gira al abrir, con `aria-expanded` y una etiqueta «Mostrar/Ocultar subsecciones de …». Las secciones arrancan abiertas y los grupos de los módulos, cerrados. El estado se guarda en el navegador (`localStorage`, con respaldo si no hay almacenamiento).
  - **Nada se abre solo:** el scroll ya no despliega grupos. El índice resalta el enlace más profundo que se ve; si el grupo activo está cerrado, resalta su módulo.
  - **Barra de scroll siempre visible** en el índice (8 px, riel `#E4E7EC` y control `#98A2B3`), también en la barra horizontal de pantallas angostas, donde antes estaba oculta. Esa barra no lleva interruptores: muestra secciones y subsecciones en una sola fila.
  - Medido: 9 interruptores; bajar hasta «Misión de terapia» deja los grupos cerrados y resalta «Misiones»; abrir Misiones muestra sus 10 grupos y pasa el resaltado a «Misión de terapia»; cerrar Sistema oculta sus 9 subsecciones; el estado sobrevive a la recarga.
- **Barra de scroll de la página siempre visible (2026-11-29).** Pedido del usuario: una barra de scroll para recorrer el documento. La página muestra siempre su barra (`overflow-y: scroll`), de 14 px, con los colores de la del índice (riel `#E4E7EC`, control `#98A2B3` que se oscurece al pasar y al arrastrar) y un control de al menos 48 px de alto. Sin ese mínimo, con 32 384 px de documento el control natural mide 25 px y cuesta agarrarlo. En macOS la barra del sistema se oculta hasta mover la rueda; esta no. Se aplica en Chrome, Edge y Safari; Firefox usa la suya.
- **Escala de ánimo con Helu (2026-11-29, decisión).** El usuario vio tres alternativas con la cara de Helu (A, un solo azul; B, azul con tono según el ánimo; C, Helu de cuerpo entero) y eligió **C**, con dos cambios: las barras del gráfico sin caras arriba y en una paleta de rojo a verde según el ánimo. Aplicado en el Bienestar (Agenda) y en la hoja «Check-in de hoy» (Inicio):
  - **Selector del check-in:** cada opción es Helu de cuerpo entero, en su azul, con postura: brazos caídos y algo inclinado en «Muy mal», brazos más bajos en «Mal», neutro en «Regular», un brazo arriba en «Bien», los dos arriba y ojos felices en «Excelente». Las cejas tristes solo aparecen en «Muy mal», sin lágrimas: calmada antes que dramática.
  - **Cabecera y lista de check-ins:** solo la cara de Helu, con la misma expresión.
  - **Gráfico:** las barras pierden la cara de arriba y toman el color del ánimo: Muy mal `#D92D20`, Mal `#F38744`, Regular `#FAC515`, Bien `#66C61C`, Excelente `#079455` (el verde de éxito). La leyenda pasa de caras a muestras de color.
  - **Excepciones registradas** en la sección Sistema: la paleta del ánimo es la única excepción a «rojo = error» y a «sin naranja», y la escala es la única pantalla con más de una Helu. El color nunca va solo: la altura de la barra, la expresión y el texto dicen el valor.
  - Medido: no queda ninguna cara vieja del kit; las 7 barras toman el color de su valor; 5 Helu de cuerpo entero (45 × 52 px) en el selector y 5 caras en el Bienestar; sin errores en la consola. **Contraste:** Muy mal (4,83:1) y Excelente (3,91:1) pasan 3:1 sobre blanco; Mal (2,51:1), Regular (1,61:1) y Bien (2,17:1) no. Queda anotado como pendiente.
- **Helu con banderita del ánimo (2026-11-29).** Pedido del usuario: faltaba la paleta del ánimo en la selección del check-in, y Helu tenía que llevar banderitas de esos colores en la selección y en el Bienestar, también en la lista de check-ins y en «Cómo te sentiste últimamente».
  - **Banderita:** Helu sostiene con la mano derecha un banderín del color de su ánimo, en un asta gris neutro (`#475467`). El banderín acompaña la postura: cuelga caído en «Muy mal», se levanta de a poco en «Mal» y «Regular», y flamea arriba en «Bien» y «Excelente». Tiene un filo oscuro al 18 % para que el amarillo no se pierda sobre blanco.
  - **Dónde:** en la hoja «¿Cómo te sientes hoy?» (52 px), en la cabecera «Cómo te sentiste últimamente» (40 px) y en cada fila de la lista de check-ins (44 px). La cabecera y la lista dejan la cara sola y pasan a Helu de cuerpo entero con su banderita, igual que la selección.
  - **Leyenda:** las muestras del gráfico pasan de cuadraditos a banderines, la misma forma que sostiene Helu.
  - **Ajuste tras revisarlo a tamaño real:** la primera versión del banderín era chica y quedaba baja en los ánimos tristes, así que a 40 px casi no se veía. Ahora es más grande (32 × 20 en el dibujo) y está más alto. El lienzo de Helu se ensancha a la derecha para que entre, sin moverlo de lugar.
  - Medido: 5 Helu con banderín en el check-in (58 × 52 px) y 5 en el Bienestar (45 × 40 px en la cabecera, 49 × 44 px en la lista), cada uno del color de su ánimo. Todos entran en su celda y ninguna fila se desborda.
- **Check-in sin desborde y gráfico del Bienestar con cajitas (2026-11-29).** Dos pedidos del usuario:
  - **Desborde en «Check-in y racha»:** en la hoja «¿Cómo te sientes hoy?», cada opción medía 74 px (Helu con banderita de 58 px, más el relleno y el borde de la celda). Las cinco sumaban 418 px en una fila de 350 y «Excelente» quedaba cortada. Ahora Helu mide 48 px de alto (53 de ancho), la celda tiene menos relleno y el espacio entre opciones baja a 4 px: las cinco ocupan 350 de 350.
  - **Cajitas en lugar de barras:** en «Cómo te sentiste últimamente», cada check-in del día es una cajita del color de su ánimo. Se apilan en la columna del día, agrupadas por ánimo con el mejor arriba: si el lunes hubo 2 «Bien» y 3 «Mal», la columna tiene 2 cajitas verdes sobre 3 naranjas. **El tamaño escala:** el día con más check-ins llena el alto del gráfico (118 px) y las cajitas se achican a medida que crecen, entre 20 px como máximo y 6 px como mínimo. Con 5 check-ins miden 20 px, y en una prueba con 9 miden 10,4 px. Cada cajita lleva un filo oscuro suave para que el amarillo se vea sobre blanco. Cada columna tiene una etiqueta para el lector de pantalla («Lunes: 2 bien, 3 mal»). `moodBoxes()` en `mascota.js`, con los datos de ejemplo de la semana en `MOOD_WEEK`.
- **Cajitas del Bienestar como cuadrados chicos (2026-11-29).** Pedido del usuario: que las cajitas sean cuadrados pequeños, siguiendo el sistema. Pasan de ocupar todo el ancho de la columna (unos 38 × 20 px) a **cuadrados de 16 × 16 px**, centrados en su día, con **4 px de separación** y **radio 4**, sobre el ritmo de 4 / 8 de la sección «Espacio, forma y elevación». **Escalado en pasos de 4 px:** si el día con más check-ins ya no entra en los 118 px del gráfico, los cuadrados bajan a 12 y después a 8 px; con 12 o más check-ins en un día, el gráfico crece en alto en lugar de desbordarse sobre la leyenda. Medido: con la semana de ejemplo (máximo 5), 16 cuadrados de 16 × 16 px con 4 px de separación; en la prueba, 7 check-ins dan 12 px, 9 dan 8 px, 12 dan 8 px con el gráfico en 140 px y 20 dan 8 px con el gráfico en 236 px, sin desborde.
- **Gráfico del Bienestar como cubo de Rubik (2026-11-29).** Pedido del usuario: verlo como un cubo de Rubik, con un máximo de 3 de ancho. Cada día es la cara de un cubo: los cuadrados de sus check-ins (12 px, juntas de 2 px, radio 3) se acomodan de a 3 por fila y se llenan desde abajo a la izquierda, del peor ánimo al mejor, así que el mejor queda arriba. Con 5 check-ins el lunes queda con 3 naranjas abajo y 2 verdes arriba. Tres cuadrados más dos juntas miden 40 px; para que entren en cada día, el espacio entre días baja de 8 a 4 px, también en la fila de letras, para que sigan alineadas (medido: 0 px de desfase). **El tamaño escala con los check-ins:** el alto del gráfico sigue al cubo más alto, con un mínimo de una cara completa de 3 × 3 (40 px), y crece una fila de 14 px cada 3 check-ins (10 check-ins dan 54 px, 15 dan 68 y 24 dan 110). Reemplaza al alto fijo de 118 px, que con cuadrados de 12 px dejaba la mayor parte de la tarjeta vacía. Sin desborde en ninguna columna.
- **Bienestar: vuelven las barras verticales, con los cuadrados del cubo (2026-11-29).** Pedido del usuario: le gustó la idea del cubo, pero quería volver a las barras verticales. Cada día vuelve a ser una sola barra vertical, hecha de los mismos cuadrados de 12 px con juntas de 2 px (uno por check-in, del color de su ánimo), apilados desde abajo del peor al mejor. El lunes tiene 3 naranjas abajo y 2 verdes arriba. La altura de la barra es la cantidad de check-ins. El gráfico sigue a la barra más alta, con un mínimo de 3 cuadrados (40 px), y crece 14 px por check-in: con la semana de ejemplo mide 68 px; en la prueba, 9 check-ins dan 124 px y 15 dan 208. El espacio entre días vuelve a 8 px (letras alineadas, 0 px de desfase). En el código es el mismo `moodBoxes()` con una columna de ancho (`W = 1`; con `W = 3` era el cubo).
- **Bienestar con 20 check-ins en un día (2026-11-29, caso de prueba).** Pedido del usuario: ver el gráfico de barras de cuadrados en un día con 20 check-ins. Nueva pantalla «Bienestar · 20 check-ins en un día» en Agenda › Bienestar y tareas, al lado de «Bienestar». Es la misma pantalla con el sábado cargado con 4 excelente, 7 bien, 5 regular, 3 mal y 1 muy mal (`MOOD_WEEK_20` en `mascota.js`; la pantalla se registra en `premium.js` como `CAP_MOOD20`). Resultado medido: la barra del sábado tiene 20 cuadrados, de «Muy mal» abajo a «Excelente» arriba, y mide 278 px. El gráfico pasa de 68 a 278 px, sin desborde. La tarjeta empuja la lista de check-ins y la pantalla crece de 946 a 1156 px. El lector de pantalla lee «Sábado: 4 excelente, 7 bien, 5 regular, 3 mal, 1 muy mal».
- **Bienestar: la tarjeta no crece, la barra se ajusta (2026-11-29).** Pedido del usuario: que la tarjeta mantenga su tamaño y que la barra se ajuste según la cantidad de check-ins. El gráfico vuelve a medir siempre 118 px, el alto del diseño original, y las piezas se ajustan para que la barra más alta entre justa, con una sola escala para todo el gráfico. La barra mantiene su ancho de 16 px y lo que se ajusta es el alto de cada pieza:
  - Hasta 6 check-ins en un día son cuadrados de 16 × 16 con juntas de 2 px (la semana de ejemplo: barra más alta de 88 px).
  - Con más check-ins, las piezas pasan a franjas más bajas: 8 dan 16 × 13 px, 12 dan 16 × 8 px y 20 dan 16 × 4,9 px.
  - Por debajo de 8 px, las juntas pasan a 1 px y el radio se achica con las piezas.
  - Primero se probó que todo se achicara en cuadrados, pero con 20 check-ins las barras quedaban de 5 px de ancho y los demás días se veían como puntos. Por eso el ancho quedó fijo.

  Medido: las dos pantallas de Bienestar tienen la tarjeta de 303 px y el teléfono de 996 px. Antes, la de 20 check-ins crecía a 1156 px. Con 20 check-ins la barra mide 117 de 118 px, sin desborde. **Límite:** con 40 check-ins en un día las franjas bajarían a 1,9 px.
- **Todas las pantallas de los mockups v2 en A + C, móviles y web (2026-11-30).** Pedido del usuario: sumar todas las pantallas de la versión anterior con el sistema nuevo, asegurar que cada una lo siga y después dar otra pasada para encontrar errores y desvíos.
  - **Qué se sumó.** La página carga los módulos `m5` a `m11`, además de los que ya cargaba. Son 108 pantallas móviles nuevas: Mochilas (5), Compartir (7), Dependientes (3), Cuenta (7), Estados vacíos, confirmaciones y errores (24), Estados de carga (8), Estados vacíos en propuesta (20), Selectores de formulario (11) y Acciones al deslizar (18). También Tratamientos (3) en Misiones y el Calendario anterior del módulo 3 (2) al final de la Agenda, como referencia. Además entran las 64 pantallas web, al final de cada módulo, dos por fila en «Auto». En total son 245 móviles y 64 web, y el índice suma los nueve módulos nuevos.
  - **Primera pasada, restos del v2 corregidos en toda la A + C:**
    - La barra lateral web usaba Nunito 700/900; ahora Inter 500, con la activa en 600 azul y el grupo «Más» como eyebrow.
    - Avatares, `<b>` y encabezados de tabla pasan de 700 a 600.
    - Tamaños: títulos web de 30 a 28 y de 22 a 24 (Display); «1/4» web de 23 a 24; días de 11,5 a 11; «Deshacer» de 14 a 15; etiquetas de 14 a 15; textos de 17 a 16.
    - La racha web pasa del naranja a tinta.
    - El punto de avisos sin leer pasa del rojo al azul de acción, porque el rojo es solo para errores.
    - Los avatares de otras personas pasan a gris; el tuyo usa el azul de acción y el violeta queda para el modo gestión.
    - Grises slate y azules `#2563EB` del v2 pasan a los del sistema.
    - Las barras de avance ámbar y los interruptores pasan al verde y al riel del sistema.
    - La celebración web pierde el degradé ámbar.
    - Sin cantos de 3 px: tarjeta de opción elegida, menú de cuenta y zona para soltar archivos.
    - El brillo de carga usa los grises del sistema.
    - El panel de acceso web usa los azules del sistema, con el logo «Helu» con mayúscula.
  - **Errores de la página.** Las tarjetas de 900 px («Mapa de acciones») se escalaban desde el centro y se montaban sobre el teléfono de al lado: ahora se escalan desde la esquina y cada marco mide su ancho real. En los esqueletos de carga se veían Helu, el corazón y los días de la racha en verde, y el botón «Hacer check-in de hoy» se animaba solo: ahora el esqueleto es solo forma gris. La barra fija del Calendario ponía «AHORA», «PRÓXIMO» y «ESTA NOCHE» en el color del módulo, que en medicamentos es el mismo ámbar de «atrasado»: ahora van en gris y solo «ATRASADA» conserva el ámbar.
  - **Segunda pasada (medida en las 309 pantallas).** Sin Nunito, sin pesos mayores a 600, sin tamaños fuera de la escala (salvo el logo y las iniciales de los avatares, que van con su círculo), sin cantos, sin texto recortado ni confeti. Contraste AA en 4984 textos medidos sobre fondo liso. Se corrigieron tres desvíos:
    - El blanco sobre el botón de éxito daba 3,91:1: el botón pasa a `#067647` (5,69:1). Los días de la racha siguen en `#079455`, que como gráfico pide 3:1.
    - El texto secundario sobre el tinte azul daba 4,48:1: pasa a `#475467`.
    - Los encabezados de tabla iban en 700.
  - **Error de consola.** El resorte del parpadeo de Helu (k 900, c 45) divergía cuando un cuadro duraba 0,05 s, algo que pasa en una página pesada, y el `transform` llegaba con notación científica: 205 errores. `stepS()` integra ahora en subpasos de 1/120 s y, después de recorrer la página entera, no hay errores nuevos.
  - **Fuera de alcance:** el marco de detección del escáner (cámara) mantiene su borde azul de 3 px.
- **L6 con la estructura de L7 en la barra fija del Calendario (2026-12-01).** Pedido del usuario: cuando la barra habla de un paso de misión, las dos pantallas deben decir lo mismo en el mismo orden. En L6 («cita de una misión en un rato»), arriba ahora va «MISIÓN · PASO 3 DE 4» en azul, como en L7. El cuándo («Hoy · 7:30 a. m. · En 1 hora») baja a la línea secundaria, donde L7 dice «Antes del viernes · 3 por hacer». Se quita el chip «Misión resonancia · paso 3 de 4», que repetía el eyebrow. «En ayunas · Clínica Central» deja la barra y queda en el detalle de la cita. Las dos barras miden 112 px. El ajuste se hace en `premium.js` sobre el HTML registrado en `MODS`, sin tocar `m12-agenda-foco.js`.
- **«Hecho hoy» cerrado cuenta por tipo (2026-12-01).** Pedido del usuario: definir qué dice el resumen cuando hay más de una cosa hecha, incluso de tipos distintos.
  - **Antes:** con una cosa mostraba el nombre y la hora; con más, los nombres cortos («Losartán · Metformina»). Con una cita no se entendía qué era cada nombre, y con varias la línea se cortaba con «…».
  - **Regla nueva:** con una cosa, el nombre y la hora, igual que antes («Losartán 50 mg · 7:00 a. m.», «Cita de odontología · 10:00 a. m.»). Con dos o más, la cuenta por tipo en las palabras de la Agenda y en este orden: tomas, citas, tareas, pasos y Check-in. Por ejemplo «2 tomas», «1 toma · 1 cita» o «2 tomas · Check-in». Los nombres y las horas se ven al abrirlo (L12). El resumen nunca se corta y siempre dice qué tipo de cosa se hizo; el total está en «Hecho hoy · N».
  - **Dónde se aplica:** L2 y L7 pasan a «2 tomas» y L8 a «2 tomas · Check-in».
  - **Pantallas de prueba nuevas**, sobre L7, en el grupo «Calendario · pruebas del resumen "Hecho hoy"»: «una toma y una cita» («1 toma · 1 cita»), «dos citas» («2 citas») y «seis cosas» («3 tomas · 2 citas · 1 tarea», con el avance en «6 de 10 hoy»). La de seis no incluye el check-in porque la lista de L7 lo tiene pendiente.
  - **Medido:** las 18 tarjetas «Hecho hoy» de la Agenda entran en una línea, sin corte. La Agenda pasa a 47 pantallas móviles.
- **Comentarios del usuario sobre las pantallas A + C (2026-12-01).** Cada comentario se ubicó primero en su pantalla y lo ambiguo se preguntó.
  - **Íconos con color («Citas le quitó color», «todos los íconos principales con color»).** Decidido: el trazo del ícono principal lleva el color de su módulo en toda la app, no solo en el Calendario. El tile sigue gris, y el texto, los chips de atributo y los fondos no llevan color de módulo. Colores: medicamentos `#B54708`, citas `#C11574`, bienestar `#067647`, misiones `#1D4ED8`, documentos `#026AA2`, mochilas `#0E7090` y tratamientos `#6941C6`, el violeta de los mockups v2, que comparte con la IA. Muchas filas usaban el tile gris con el ícono del módulo: `moduleIconsInMockups()` reconoce el dibujo (pastilla, calendario, documento, misión, mochila, corazón) y colorea el trazo. Los íconos sin módulo (campana, ajustes, búsqueda, el latido de un síntoma) quedan grises. Medido: 144 tiles grises recoloreados, además de los que ya tenían la clase del módulo. Se actualizaron los textos del sistema: principios, color, íconos y «Qué no se hace».
  - **Botones con borde y revisión general.** El usuario no tuvo preferencia, así que va la opción recomendada: el botón blanco pasa a un borde `#858D9D` (3,34:1 sobre blanco; el `#D0D5DD` daba 1,47:1). Las 34 acciones de solo texto («Ahora no», «Omitir este paso», «No pude, reprogramar»…) pasan a botón blanco con borde, del mismo alto, y «Eliminar» lleva borde rojo. Revisión de los 463 botones: alto 48 (chico 44), radio 14 (chico 12), Inter 600 15 y contraste AA en todos. El único blanco sin borde es «Reintentar», sobre el aviso oscuro de «Sin conexión».
  - **Misión en la Agenda:** el usuario dice que ya está resuelta y se omite.
  - **«Ver la misión completa» sobra:** se quita de la hoja del paso que se abre desde la lista («Misiones · paso desde la lista»).
  - **Ícono de misión en Misiones:** los chips del tipo de misión («Realizar un examen», «Conseguir un medicamento», «Asistir a una cita médica», «Terminar una terapia») y la línea «Misión: …» traían el ícono del tipo (latido, pastilla, calendario, corazón). Ahora llevan el de misión: 46 chips en todas las pantallas (`missionIconsInMockups()`).
  - **«Explorar por mi cuenta» en Misiones:** se quita de «Misiones · primer uso». El de «Bienvenida (después del registro)», en Acceso, se mantiene.
  - **Visual de tratamiento:** se toma la estructura de los mockups v2 con el sistema actual. El ícono del tratamiento vuelve al violeta (lista, nuevo y detalle), y en el detalle cada sección lleva el color de su módulo: misiones, medicamentos, citas, documentos y check-ins.
- **L16: la cita de una misión con la idea de L6 (2026-12-01).** Pedido del usuario: no le gustaba cómo se mencionaba la misión en la fila de la cita («7:30 a. m. · **Misión resonancia**», en azul y negrita). Ahora la fila dice arriba «MISIÓN · PASO 3 DE 4», con el eyebrow azul como en las barras de L6 y L7. El nombre va en el medio («Resonancia de rodilla») y abajo el cuándo y el tipo, como las demás filas («7:30 a. m. · Cita · Clínica Central»). El ícono sigue siendo el de cita, en rosa. La fila pasa de 64 a 75 px y el texto entra sin corte. El cambio se hace en `premium.js` sobre el HTML registrado en `MODS`.
- **L16: «MISIÓN · PASO 3 DE 4» en gris (2026-12-01).** Pedido del usuario: el texto de la misión en la fila de la cita no va en azul. Pasa al gris de los eyebrows del sistema (`#667085`), el mismo de «CON HORA» y «ESTA NOCHE». Las barras fijas de L6 y L7 conservan su eyebrow azul.
- **Fuera el Calendario anterior (2026-12-01).** Pedido del usuario: borrar los mockups de la versión anterior que se habían sumado. Se identificaron cuatro candidatos y el usuario eligió borrar solo el grupo «Calendario anterior» de la Agenda: «Calendario» y «Calendario · ir a una fecha», del módulo 3, que había entrado el 2026-11-30 como referencia y que reemplaza la propuesta «lo importante primero» (L1 a L24). Se quedan los selectores «(hoy)» y los no elegidos, y el Calendario web. La Agenda pasa a 45 pantallas móviles y el total a 246 más 64 web. El texto de la Agenda ya no dice que el color de módulo va solo en el Calendario.
- **Estados vacíos definidos (2026-12-01).** Pedido del usuario: definir los vacíos con todo lo decidido en el sistema. La sección Sistema suma «Estados vacíos», con un ejemplo vivo y su anatomía, más una tabla de cinco tipos.
  - **Anatomía:** Helu de 104 px de alto, 10 px, título 18/600 en tinta, 10 px, texto 15/400 gris centrado (de 260 a 300 px de ancho, dos líneas como máximo), 16 px y un botón primario de 48 × 260. Debajo, como mucho un secundario con borde. Los espacios son los que ya tenían todas las pantallas.
  - **Tipos:**
    - **Módulo sin nada:** Helu en reposo, «Aún no tienes…» y un primario para crear. Donde la persona no crea nada, como los avisos, va un secundario.
    - **Sin resultados:** Helu pensando, «No encontramos…» y un primario que amplía la búsqueda.
    - **Al día:** Helu con un mensaje, sin botón o con un secundario, y sin confeti.
    - **Sin permiso:** Helu pensando, un primario hacia la solución y un secundario con otro camino.
    - **Día o sección vacía:** sin Helu, título 16/600 y un secundario.
  - **Voz:** en positivo y en plural («te avisamos»), y el botón usa las mismas palabras que en el resto de la app.
  - **«Qué no se hace»:** suma «No tienes … registrados», «Sin X» o «Todavía…», dos primarios, y Helu en un día o una sección vacía.
  - **Aplicado a 30 pantallas** de Agenda, Misiones, Documentos, Cuenta y los módulos 10 y 12 (`EMPTY_SCREENS` en `premium.js`; en cada teléfono, `data-empty`):
    - **Helu:** pasa de entre 98 y 135 px a 104 en todas, con la pose de su tipo.
    - **Títulos:** «No tienes citas registradas» → «Aún no tienes citas», y lo mismo en medicamentos, documentos, mochilas, compartidos, tratamientos y dependientes. «Sin resultados para esta búsqueda» → «No encontramos «electrocardiograma»». «Sin notificaciones» → «Aún no tienes avisos». «No tienes misiones en curso» → «No hay misiones en curso». «Tu agenda está vacía» → «Aún no tienes nada en tu agenda», en 18/600 (antes Display 21).
    - **Botones:** «Nueva cita» → «Agregar cita», «Nuevo medicamento» → «Agregar medicamento», «Subir archivo» → «Subir documento», «Escanear» → «Escanear con la cámara». «Limpiar filtros» pasa a primario y «Hacer mi primer check-in» deja la clase vieja de la racha y pasa al primario azul.
    - **Días y secciones vacías** («Nada para el sábado 21», «Nada agendado este día», «Esta mochila está vacía»): título 16/600 y texto de 15 (antes 13).
  - **Queda afuera** «Misiones · primer uso», que es una bienvenida para elegir por dónde empezar y no un vacío.
- **Un solo juego de vacíos, revisado con las leyes de UX, y fuera la Agenda vieja (2026-12-01).** Pedido del usuario: quedarse con una de las dos secciones de vacíos, revisarla con brochbuilds.com/ux y no usar mockups antiguos de la Agenda.
  - **Vacíos.** Queda la propuesta del módulo 12, que ya cumplía el checklist de vacíos de la página (97–101): nunca en blanco, una sola acción, un ejemplo de lo que va a aparecer, un «sin resultados» que ayuda («¿Quisiste decir…?», ampliar el filtro, relacionados) y el «todo listo» como buena noticia. Se va el grupo «Vacíos» del módulo 10 (seis duplicados). Bienestar, Tratamientos y Dependientes, que no tenían otra versión, pasan a «Estados vacíos» y suman la tarjeta «Así se verá» con un ejemplo (checklist 99). Lo mismo con la web: los vacíos web del módulo 10 pasan a «Estados vacíos», sin los dos que ya estaban en el 12 (Mochilas y Búsqueda). La sección del módulo 10 se llama ahora «Confirmaciones y errores». «Medicamentos · todo tomado hoy» se clasifica como «al día».
  - **Definición.** La tabla de Sistema › Estados vacíos suma la columna «Leyes de UX»:
    - Módulo sin nada: checklist 97–99, Hick y von Restorff (un solo primario).
    - Sin resultados: checklist 100 y Postel (aceptar «electrocardigrama» y sugerir la palabra).
    - Al día: checklist 101, pico y final, y gradiente de meta (decir lo que sigue).
    - Sin permiso: errores 102–103 y Tesler.
    - Día o sección: proximidad y región común.

    La anatomía suma la tarjeta «Así se verá». Revisado: los vacíos de pantalla completa tienen un primario o ninguno (los «al día»), y todos los «módulo sin nada» del juego propuesto tienen su ejemplo, salvo «Agregar documentos · sin documentos» y «Juan sin documentos», que son un paso dentro de un flujo.
  - **Agenda vieja.** Se buscaron todas las pantallas con la tira de días o la lista sin grupos del Calendario del módulo 3, y se quitaron:
    - «Agregar a agenda», que la reemplaza L23;
    - «Calendario · día sin eventos», que la reemplaza L18;
    - «Agenda · Calendario · cargando», que la reemplaza L20;
    - las cinco pantallas de «Calendario» de Acciones al deslizar;
    - el Calendario web.

    El mapa «Calendario y Compartidos» queda como referencia del gesto.
  - **Total:** 232 pantallas móviles y 61 web, y ninguna con el Calendario anterior.
- **Botones centrados y modo gestión sin tarjeta (2026-12-01).** Pedido del usuario:
  - **Botones con el texto o el ícono corrido.** Se midieron los 379 botones en reposo de todas las pantallas. Los corridos eran los que llevan el Latido, porque el hueco de la línea ocupaba lugar aunque estuviera vacío. En el botón chico medía 16 px y sumaba los 8 px de separación, así que «Tomar» quedaba 12 px a la derecha; en los grandes («Iniciar sesión», «Guardar check-in») eran 4 px. Con ícono, el hueco medía 20 px y el ✓, de 15 a 18, quedaba corrido 2 px. Ahora, en reposo, el hueco vacío no mide nada ni suma separación, y el que tiene ícono mide lo mismo que el ícono. Al cargar, vuelve a sus 20 px y el ancho del botón no cambia (lo fija `lbFit`: 107 px antes, durante y después). Medido: los 379 quedan centrados a menos de 1 px. «Qué no se hace» suma «texto o ícono corrido dentro de un botón».
  - **Modo gestión.** La app dice que estás gestionando la cuenta de otra persona con el ícono de Inicio de la barra de pestañas, que muestra sus iniciales («JP») con un borde violeta, como en L22 y «Modo gestión · misión de Juan». Por eso:
    - En «Modo gestión · Juan sin documentos» se quita la tarjeta «Gestionando a Juan Pérez», el ícono de Inicio pasa a «JP» con el borde, y el botón dice «Subir el primer documento» (sin «de Juan»).
    - En «Modo gestión (Inicio de Juan)» también se quita la tarjeta.
    - En «C6 · Modo gestión», el ícono de Inicio salía como «undefined»: ahora es «JP» con el borde.

    «Qué no se hace» suma «una tarjeta "Gestionando a…" para el modo gestión», y la regla de Helu ya no menciona «el aviso de modo gestión». La pantalla web «Modo gestión» conserva su franja porque la web no tiene barra de pestañas: queda pendiente decidir cómo se marca ahí.
- **«Check-in» pasa a palabras más humanas (2026-12-01).** Pedido del usuario: reemplazar «check-in» por algo en español que se sienta más humano. Elegido:

  | Antes | Ahora |
  |---|---|
  | Check-in diario | ¿Cómo te sientes hoy? |
  | Hacer check-in de hoy | Cuéntanos cómo estás |
  | Hacer mi primer check-in | Cuéntanos cómo te sientes |
  | Guardar check-in | Así me siento |
  | Check-in hecho. Mañana sumas el día 14. | Gracias por contarnos. Mañana sumas el día 14. |
  | Aún no tienes check-ins (vacío de Bienestar) | Cuéntanos cómo te sientes |
  | 12 check-ins · Check-ins | 12 estados de ánimo · Estados de ánimo |
  | Racha de check-in | Tu racha |
  | 2 tomas · Check-in («Hecho hoy») | 2 tomas · estado de ánimo |

  Con el mismo criterio se ajustan las frases que lo usaban:
  - «Tomaste tus 3 medicamentos y nos contaste cómo estás».
  - «Cada día que nos cuentas cómo estás suma a tu racha».
  - «Gracias por contarnos. Quedan 2 cosas para hoy».
  - «Contarnos cómo estás ayuda a ver cómo evolucionas».
  - «Cuéntanos cómo estás y suma el día 13».
  - El eyebrow de la hoja pasa a «ESTADO DE ÁNIMO».
  - La leyenda del mes pasa a «Estado de ánimo».
  - En Configuración, el interruptor pasa a «Estado de ánimo diario».
  - El texto del vacío de Bienestar pasa a «Lo anotamos cada día y así empieza tu racha», para no repetir el título.

  La pantalla «Check-in de hoy» se llama «¿Cómo te sientes hoy?» y la prueba, «Bienestar · 20 estados de ánimo en un día». El cambio se hace en `premium.js` (`WORDING`) sobre todas las pantallas registradas, móviles y web, y en el código de la página: los botones con Latido, la racha optimista, las demos y los textos del sistema. Medido: no queda ningún «check-in» en la página, y los botones con Latido son «Cuéntanos cómo estás» (9), «Así me siento» (1), «Iniciar sesión» (2) y «Tomar» (24). **Para revisar:** en el vacío de Bienestar, el título y el botón dicen lo mismo («Cuéntanos cómo te sientes»).
- **18 correcciones del usuario, con las leyes de UX como criterio (2026-12-01).** Cada comentario se ubicó en su pantalla y se corrigió con el sistema. Donde la ley pedía cambiar el sistema, se cambió (ver «Cambios en el sistema» al final). Leyes: brochbuilds.com/ux.
  1. **Acceso: enlace y ayuda de la contraseña** (proximidad). «¿Olvidaste tu contraseña?» quedaba a 28 px del campo y del botón porque su área táctil de 44 px empujaba todo. Ahora queda a 8 px del campo y a 16 del botón, con la misma área táctil. «Usa al menos 8 caracteres.» pasa de 14 a 7 px del campo.
  2. **«Tomar» es primario** (Hick, similitud). Se elimina la excepción del botón verde: la acción es azul y el verde queda para el estado («✓ Tomado»).
  3. **«¿Cómo te sientes hoy?»:** el mensaje «Contarnos cómo estás ayuda a ver cómo evolucionas entre citas» lo dice Helu, a un lado, como los demás consejos.
  4. **Otros días (L15, L16 y L17):** los grupos pasan de «Con hora», «Esta noche», «Tomas» y «Bienestar» a «Esa mañana», «Esa tarde» y «Esa noche», con las filas ordenadas por hora. En el día pasado, «¿Cómo te sientes hoy?» dice «Estado de ánimo».
  5. **L18 sale de la Agenda** y pasa a «Estados vacíos» como «Calendario · día sin nada», con la anatomía del sistema: Helu de 104 px, «Aún no tienes nada el sábado 21», un texto y el primario «Agregar a este día».
  6. **El «+» sigue el estándar de L1** (Jakob, similitud). Agregar es siempre el botón redondo «+» de la cabecera. Se quitan los 11 botones flotantes y los botones «+ Nueva», «+ Crear» y «+ Nuevo» de las cabeceras. Las pestañas de la Agenda (Citas, Medicamentos, Bienestar) toman la cabecera de L1: ir a una fecha y agregar.
  7. **Formularios:** se quita «(opcional)» de todas las etiquetas y textos, y los obligatorios llevan un * en `color-danger-fg` (123 campos). Los filtros no llevan *.
  8. **«Sí, asistí»** (detalle de cita) es primario azul.
  9. **Los demás botones verdes** («Aceptar», «Completar tarea», «Guardar y terminar», «Volver al inicio», «Sí, la tomé») son primarios azules. Las etiquetas verdes no cambian. En las tarjetas «Así se verá», el botón del ejemplo va atenuado para no competir con el primario de la pantalla (von Restorff).
  10. **«›» en lo que se puede tocar.** La tarjeta «Ciclo» del detalle de medicamento y otras 20 pantallas con filas que abren un detalle: la lista de medicamentos, tratamientos y su detalle, misiones completadas, los documentos de una misión, compartidos, «Próximas citas» de Inicio y la tarjeta de perfil de «Más».
  11. **Bienestar:** las cajitas se reemplazan por una barra por día con el degradado de los estados de ánimo de ese día, del peor abajo al mejor arriba. El alto sigue siendo la cantidad de registros y la tarjeta no cambia de tamaño.
  12. **Paso 4 · Obtener resultados:** se quita «Ya tengo los resultados», porque el paso no es opcional. «Subir resultados» es el primario y el texto ya no dice «Subirlos es opcional».
  13. **Misiones:** se quita el «♥ 12» de la racha de la cabecera de las 28 pantallas de misión.
  14. **Interruptor encendido en azul** en todas las pantallas (un color, un significado: el verde es estado).
  15. **Cantidad de sesiones:** el número es un campo que se puede escribir (solo dígitos, de 1 a 99) y también se ajusta con − y + (Postel y Fitts). Funciona en la página.
  16. **Compartir documentos de la misión:** se quita el aviso ámbar «1 documento está guardado solo en este dispositivo…».
  17. **Se elimina «Nueva misión · MVP».**
  18. **Se elimina «D7 · Ahora no → Sugeridas»,** que estaba duplicada.

  **Cambios en el sistema:**
  - No hay botón ni interruptor verde: la acción es azul.
  - Se marca lo obligatorio con *, y el rojo suma ese uso. Los opcionales no se marcan.
  - La ayuda de un campo va pegada a él.
  - Agregar es el «+» redondo de la cabecera, sin botón flotante.
  - Una fila que abre un detalle termina en «›».
  - En los vacíos, un día sin nada usa la anatomía completa con Helu. El tipo «sección vacía» queda para una parte de una pantalla que sí tiene contenido.
  - Se quita el token `button-success-bg`.

  **Medido:** 230 pantallas móviles y 61 web, sin errores en la consola, y ninguna pantalla sin capa encima tiene más de un primario grande.
- **«›» en los pasos completados de una misión (2026-12-02).** Pedido del usuario, a continuación del punto 10 del día anterior: un paso completado se puede tocar (abre «Paso ya completado»), así que lleva «›» como el resto de las filas que abren un detalle. Son 46 pasos en 27 pantallas de misión, con el «›» alineado al título y al estado del paso. Los pasos futuros y los que no aplican siguen sin «›», y el paso actual conserva el suyo en azul. Además, la línea de la misión decía «Sube o confirma tus resultados» en el paso 4: pasa a «Sube tus resultados» (16 pantallas), porque confirmar sin subir ya no existe desde la corrección 12.
- **Las notas que explican qué hace la app las dice Helu (2026-12-02).** Pedido del usuario: en «Seguimiento posterior», «Te la dejamos en «Sugeridas»…» debe tener el estilo de los mensajes de Helu, y lo mismo en los demás mockups que lo tengan.
  - **Qué se revisó:** las 35 notas grises centradas de las pantallas. Siguiendo el concepto de la mascota (Helu habla cuando la app tiene algo propio que decir), pasan al consejo del sistema (Helu de 32 px a un lado, fondo gris y texto 13/500) las que explican qué hace la app, dónde deja algo o que algo es opcional.
  - **Las 15 que cambian:**
    - «Te la dejamos en «Sugeridas»…» (Seguimiento posterior).
    - «Es opcional y no cambia la misión que completaste» (Seguimiento de cita).
    - «Si lo decides después, la dejamos en Sugeridas» (D2, D2b, D4, D5 y D5b; conserva la negrita).
    - «No pasa nada: mañana sigues sumando» (Registrar toma · no la tomé).
    - «Puedes cambiarlo después…» (Cantidad de sesiones).
    - «Queda en tu Agenda con su recordatorio» (Programar sesión).
    - «Lo verás en tu Agenda y en este paso» (Nuevo recordatorio).
    - «No se duplican…» (Crear misión desde una sugerencia).
    - «Después eliges cuánto tiempo dura el enlace» (Compartir documentos de la misión).
    - «La cita queda como «No asistí»…» (Cita · No pude asistir).
    - «El historial no guarda datos clínicos…» (Historial de la misión).
  - **No cambian:**
    - Las notas pegadas a un control, como «Se registra a la 1:40 p. m. · Cambiar hora» y «Podrás marcarla como completada desde el jueves», porque explican ese control (proximidad).
    - Las de pantallas donde Helu ya habla (Bienvenida, Misiones · primer uso, Revisa tu correo, la racha de Inicio), porque va un Helu por capa.
    - Las que son enlaces.
  - **Sistema:** «Qué no se hace» suma «una nota gris que explica qué hace la app: la dice Helu», y la regla de Helu pasa a «uno por capa». Una hoja es su propia capa, así que Helu puede hablar en una hoja aunque detrás esté el saludo. Medido: ninguna capa tiene más de un Helu.
- **El ícono de un mensaje se alinea con la primera línea (2026-12-02).** Pedido del usuario: en «Formulario con errores», el ícono de «Elige la fecha de la cita.» quedaba entre las dos líneas del texto; tiene que estar a la altura de la primera palabra. Era un problema del sistema: las filas de mensaje centraban el ícono en el bloque.
  - **Qué cambia:** en todo mensaje con ícono, el ícono baja hasta el centro de la primera línea (`alignMessageIcons()` en `premium.js`). Aplica a los errores de campo, los avisos (Sin conexión, Borrador recuperado, No se pudo guardar, el error de inicio de sesión), la ayuda de un campo («Usa al menos 8 caracteres») y los avisos de la IA al subir un documento.
  - **Medido:** 47 mensajes en 29 pantallas, móviles y web; 18 ocupan dos líneas o más, y en todos el ícono queda a menos de 1 px del centro de la primera línea.
  - **Sin cambios:** las filas de lista con ícono, título, subtítulo y «›» (como «Hecho hoy») siguen centradas. «Qué no se hace» suma la regla.
- **Selectores y acciones al deslizar validados (2026-12-02).** Pedido del usuario: le gusta el 1B (tipo de documento en hoja con íconos y ayuda) y las acciones al deslizar están bien, así que se quita «propuesta» de las dos secciones.
  - **Títulos:** «Selectores de formulario (propuesta)» → «Selectores de formulario» y «Acciones al deslizar (propuesta)» → «Acciones al deslizar», también en el índice.
  - **Pantallas renombradas:** «Propuesta · cita, deslizar a la izquierda» → «Cita · deslizar a la izquierda», «Propuesta · medicamento, deslizar a la derecha» → «Medicamento · deslizar a la derecha» y «Propuesta · documento y mochila» → «Documento y mochila · deslizar».
  - **Textos de las secciones:** el de Selectores dice qué está decidido (1B, confirmado por el usuario, más 2C, 3B3 y 3C) y que las demás quedan como referencia. El de Acciones al deslizar las da por validadas y ya no menciona el Calendario, cuyas pantallas se quitaron el 2026-12-01.
  - **README:** se corrige la línea de color de módulo, que seguía diciendo «solo en el Calendario».
- **Selectores: solo las elegidas (2026-12-02).** Pedido del usuario: borrar las alternativas que no se eligieron. Quedan 4 pantallas: 1B (tipo), 2C (subtipo), 3B3 (especialidad) y 3C (profesional). Se borran 1A, 2A y 3A (como está hoy en la app) y 1C, 2B, 3B y 3B2. El texto de la sección dice cuál se eligió para cada campo. La página queda con 223 pantallas móviles y 61 web.
- **Movimiento: controles y confirmar (2026-12-02, exploración A + C).** Pedido del usuario después de revisar qué movimientos le faltan al sistema nuevo según brochbuilds.com/ux: empezar por los controles y la confirmación (checklist 31, 92, 93 y 114). Siete demos nuevas en el laboratorio, en dos grupos nuevos, y nueve filas en la tabla de Movimiento del Sistema:
  - **Controles.** Tocar una tarjeta (0,98 y se aclara), una fila dentro de una tarjeta (solo cambia el fondo) o un botón de ícono (0,94 con fondo gris), 100 ms al apoyar y 150 ms al soltar. Elegir una opción: en el chip el ícono se vuelve un ✓ que se dibuja y el chip pasa a azul sin cambiar de ancho (medido: 75, 99 y 135 px en los dos estados); en la lista con radio el punto crece desde el centro. Interruptor: la perilla se estira al apoyar y se desliza en 200 ms; fondo azul (acción), no verde. Casilla: se llena de azul y el ✓ se dibuja (120 + 180 ms). Campo: halo de 4 px que crece en 150 ms; el error abre su lugar y entra con fundido, sin sacudida, con el ícono a la altura de la primera línea, y se va apenas el dato es válido.
  - **Confirmar y deshacer.** Aviso: entra desde arriba con la curva de la hoja (300 ms), se queda 4 s (5 s con «Deshacer» o «Reintentar») y sale en 180 ms; si llega otro, el primero sale en 120 ms y después entra el nuevo. Guardado: el botón espera con el Latido, la hoja baja, el lugar de la fila se abre en su orden (250 ms) y la fila entra con fondo azul claro que se queda 0,3 s y se desvanece en 1,2 s. Quitar: la tarjeta entera se desvanece (150 ms), su lugar se cierra (200 ms) y entra el aviso con «Deshacer»; al deshacer, el lugar se abre y la tarjeta vuelve resaltada.
  - Solo `transform`, `opacity`, colores y el alto de la fila (grid `0fr ↔ 1fr`). Con movimiento reducido todo cambia al instante. Probado en el navegador: sin errores de consola, ninguna demo se sale de su marco a 305 y 506 px, 10 px entre tarjetas después de quitar y de deshacer.
- **Movimiento: carga y esperas (2026-12-02, exploración A + C).** Segundo grupo de los que faltaban según brochbuilds.com/ux (umbral de Doherty y checklist 33–35 y 94–95). Grupo nuevo «Carga y esperas» en el laboratorio con cinco demos y siete filas en la tabla de Movimiento:
  - **Esqueleto y contenido.** Lo fijo se ve real; solo lo del servidor es esqueleto, con un pulso suave único para toda la pantalla (1,6 s), elegido sobre el brillo que recorre por la regla de calma. Aparece solo si la espera pasa de 200 ms y dura al menos 400 ms. El contenido llega con fundido cruzado de 150 ms sin desplazarse. Con datos guardados no hay esqueleto: lo nuevo abre su lugar arriba y entra resaltado. A los 10 s: «Esto está tardando más de lo normal» y «Reintentar».
  - **Subir documentos.** Barra determinada (solo `transform`) con «Subiendo 2 de 3» y el porcentaje; en cada archivo el Latido late mientras se sube y se dobla en ✓ verde; los que esperan dicen «En espera». Al terminar, la barra pasa a verde. Si uno falla, los demás siguen y su fila ofrece «Reintentar».
  - **La IA lee un documento.** Helu piensa y el texto dice en qué paso va; al terminar Helu da el mensaje y los campos se llenan uno por uno (80 ms entre cada uno, máximo 6) con la marca IA.
  - **Buscar y filtrar.** 250 ms después de la última letra, los resultados de antes se atenúan al 50 % y el Latido reemplaza a la ✕ del buscador; los que salen se desvanecen (100 ms) y su lugar se cierra; sin resultados entra el estado vacío con fundido de 150 ms.
  - **Tirar para actualizar.** La píldora dice cuándo se actualizó; al soltar, el Latido late con «Actualizando…» y se dobla en ✓ con «Actualizado ahora»; se queda 1 s y el contenido vuelve en 250 ms.
  - Probado en el navegador: sin errores de consola y ninguna demo se sale de su marco a 305 px de ancho (el ancho más angosto del laboratorio).
- **Corrección · «Con datos guardados» se veía vacío (2026-12-02).** Lo reportó el usuario. La regla que oculta la lista real mientras se ve el esqueleto también la ocultaba en esta variante, que no tiene esqueleto y nunca se marcaba como cargada. Ahora arranca cargada: los documentos guardados se ven al instante y el nuevo entra arriba resaltado (medido: opacidad 1, tres tarjetas de 70 px, resalte `#EEF3FF`).
- **Subir y leer un documento siguen sus pantallas (2026-12-02).** Pedido del usuario: las demos de subir y de la lectura de la IA tenían una tarjeta inventada (tres archivos con el Latido en cada uno, Helu pensando sobre los campos) que no coincidía con el sistema ni con las pantallas de Documentos. Ahora se arman con las mismas piezas del kit que «Subir documento · subiendo» y «Subir documento» (cabecera «Subir archivo», tarjeta del archivo, barra de 8 px, aviso violeta, «Datos del documento», banner «La IA lo clasificó como Orden médica», barra fija con el botón) en un escenario alto de 560 px:
  - **Subir un documento.** El porcentaje sube en la tarjeta y en el botón deshabilitado («Subiendo 70 %…»), la barra avanza solo hacia adelante (200 ms por tramo) y al llegar a 100 % el aviso pasa a «La IA está leyendo el documento…». Si falla: la barra queda donde llegó y pasa a rojo, «Reintentar» reemplaza al porcentaje y el aviso dice qué hacer.
  - **La IA lee el documento.** El destello del aviso respira mientras lee; después el aviso se cierra y el banner abre su lugar, aparecen «máximo 10 MB» y «Cambiar», los campos se llenan uno por uno (80 ms) con su marca «IA» y el botón se habilita: «Guardar documento». Sin Helu.
  - **Diferencia con el mockup:** en «Subir documento · subiendo» los campos en esqueleto no tenían etiqueta, así que al llegar los datos el formulario crecía. En la demo las etiquetas se ven desde el principio (lo fijo se ve real y nada salta). La pantalla se alineó en la entrada siguiente.
  - Probado en el navegador: sin errores de consola; el nombre del archivo se corta con «…» si no entra (12 px hasta el porcentaje a 305 px de ancho).
- **«Subir documento · subiendo» con etiquetas en los campos (2026-12-02).** El usuario aprobó alinear la pantalla con la demo. Los cuatro campos en esqueleto ahora llevan su etiqueta, la misma que en «Subir documento»: Título *, Tipo *, Fecha y Especialidad. Lo fijo se ve real y el formulario ya no crece cuando la IA llena los datos. Se aplica sobre MODS en `premium.js`, sin tocar `m4-documentos.js`; solo la pantalla móvil, porque la de web no tiene campos en esqueleto.
- **Movimiento: errores que terminan bien (2026-12-02, exploración A + C).** Tercer grupo de los que faltaban según brochbuilds.com/ux (regla pico-final y checklist 102–106). Grupo nuevo «Errores que terminan bien» en el laboratorio, con cinco demos armadas sobre las pantallas del módulo Estados y las reglas de `movimiento-interacciones.md` §6; siete filas nuevas en la tabla de movimiento del sistema. Nada se sacude, el error dice qué pasó y qué hacer, y lo escrito se conserva.
  - **No se pudo guardar.** El Latido del botón se desvanece, el aviso rojo abre su lugar arriba con fundido y el botón pasa a «Reintentar». Al reintentar, el mismo aviso cambia a éxito con un fundido cruzado de color, ícono y texto («Listo, ya quedó guardado»), el Latido se dobla en ✓ y a los 3 s el aviso se va.
  - **Acción optimista que falla.** «Completar» pasa a «✓ Completada» al tocar; si el servidor falla, vuelve con fundido cruzado y el aviso cambia a «No pudimos completar la tarea. Revisa tu conexión.» con «Reintentar», que vuelve a aplicar el cambio. Se usó una tarea y no «Tomar» porque la demo de «Tomar» espera al servidor.
  - **Sin conexión.** El aviso oscuro abre su lugar y aparece «Guardado 8:40 a. m.»; al volver la conexión el aviso pasa a éxito («Conectado de nuevo · Ya enviamos tus cambios»), la marca se va y su lugar se cierra.
  - **Error al cargar.** Mensaje en el lugar del contenido con Helu pensando; «Reintentar» lo desvanece, entra el esqueleto y después el contenido.
  - **Borrador recuperado.** «Continuar borrador» desvanece el aviso, cierra su lugar y resalta el borde del último campo editado 1,2 s; el teclado no se abre solo.
  - **Tirar para actualizar · falla.** Estado nuevo en la demo de carga: el Latido se desvanece y la píldora pasa a «No pudimos actualizar» en rojo 2,5 s, como en «Inicio · actualizar · error».
  - **Ajustes al ancho de la demo (305 px):** «Fecha» y «Hora» van una debajo de la otra y la marca «Guardado» va debajo de «Medicamentos de hoy» (en fila se encimaban). Probado en el navegador: sin desbordes ni errores de consola.
- **«Error al cargar» · falla otra vez (2026-12-02).** El usuario pidió ver qué pasa si «Reintentar» tampoco funciona. Estado nuevo en la demo: el esqueleto se va con fundido (después de al menos 400 ms) y el mensaje vuelve a su lugar con fundido y 4 px hacia arriba, sin sacudida. El texto cambia a «Sigue sin cargar. Revisa tu conexión e intenta de nuevo.» para que se note que sí se intentó, y lo anuncia el lector de pantalla. «Reintentar» sigue disponible. Fila «Error al cargar» de la tabla de movimiento actualizada.
- **Movimiento: progreso (2026-12-02, exploración A + C).** Cuarto grupo de los que faltaban según brochbuilds.com/ux (gradiente de meta, efecto Zeigarnik y progreso regalado). Grupo nuevo «Progreso» en el laboratorio, con dos demos armadas sobre «Detalle de misión», «Paso desbloqueado», «Paso que no aplica» e «Inicio · primer uso», siguiendo `movimiento-interacciones.md` §5–§7. Cinco filas nuevas en la tabla de movimiento. En A + C sin rebote: donde la v2 usaba `ease-spring`, el nodo crece con la curva de salida.
  - **Paso de misión.** Completar: el nodo se achica, pasa a verde y el ✓ se dibuja; el riel se llena hasta el siguiente (700 ms) y ese nodo se enciende con su halo y su tarjeta «AHORA»; el contador gira, la barra avanza y entra «¡Listo! Sigue: realizar el examen». «No aplica»: igual, con el nodo gris y guion, nada rojo. Paso bloqueado: solo cambia el fondo de la fila, sin sacudida, y el aviso dice «Primero completa: …».
  - **Primeros pasos.** El anillo arranca en 1/4 porque la cuenta ya cuenta; crece desde 0 solo la primera vez que se abre (600 ms). Un paso más: «›» → «✓ Hecho» con fundido cruzado, el anillo avanza y el número gira. El último: el anillo se cierra, la tarjeta se queda 1,2 s, se desvanece y su lugar se cierra; sin confeti.
  - **Diferencias con el mockup:** la cabecera de la misión va sin «Misión» arriba ni la línea «Resonancia magnética de rodilla · Clínica Central», y el escenario de este grupo mide 680 px: la línea de tiempo completa no entra a 305 px de ancho. En «Primeros pasos» los títulos largos se cortan con «…» porque el lugar de «Hecho» queda reservado para que la fila no salte.
  - Probado en el navegador: las tres variantes de cada demo terminan en su estado, sin errores de consola.
- **Paso bloqueado con gesto de «todavía no» (2026-12-02).** El usuario pidió que el nodo se sacuda, dentro del estilo del sistema. El nodo bloqueado se mueve 4 px a cada lado dos veces, cada vez menos (−4, +4, −2, +1), y se detiene en 320 ms con la curva de salida: sin rebote, sin rojo y sin mover la fila ni la pantalla. Responde en el lugar del toque (proximidad) y antes de 100 ms (Doherty); el aviso «Primero completa: …» sigue explicando, porque el movimiento nunca es la única señal. Con «Reducir movimiento» el nodo queda quieto. Es solo para lo bloqueado: los errores de formulario siguen sin sacudida. Cambia la regla de la v2 («el nodo no se sacude»); la fila «Paso bloqueado» de la tabla de movimiento quedó actualizada.
- **Índice con barra de desplazamiento en pantalla completa (2026-12-02).** El usuario no veía la barra del menú lateral en pantalla completa. Causa: la lista está dentro de un `<nav>` que crecía con todo su contenido, así que la lista nunca se cortaba y lo que no entraba (Mascota, Movimiento y el control «Teléfonos») quedaba fuera de la pantalla. Ahora el `<nav>` ocupa el alto que queda en la columna y la lista se desplaza con su barra visible; el control «Teléfonos» queda siempre abajo. Medido a 1920 × 1080: la lista mide 931 px y su contenido 1278 px. Debajo de 1000 px de ancho el índice sigue siendo la barra horizontal de antes.
- **Movimiento: navegación (2026-12-02, exploración A + C).** Quinto grupo de los que faltaban según brochbuilds.com/ux (modelo mental, consistencia, Jakob). El grupo «Navegar» del laboratorio suma cinco demos armadas con las pantallas definidas (Documentos, Agenda, «Nueva cita» móvil y web, Inicio de Alejandra y de Juan), con teléfonos reducidos a escala (`miniPhone`/`fitMini`). Cinco filas nuevas en la tabla de movimiento. La dirección dice qué pasó: entrar sube, volver baja o sigue al dedo, una tarea temporal sube desde abajo y se cierra hacia abajo, lo hermano cambia en el lugar.
  - **Volver.** Con ‹ el detalle se desvanece y baja 10 px en 180 ms. Gesto de borde: la pantalla sigue al dedo con la lista asomando debajo y sombra; pasada la mitad termina en 250 ms, antes de la mitad vuelve en 200 ms.
  - **Pestañas internas (segmentado).** En Agenda, Citas → Medicamentos: el indicador blanco se desliza en 250 ms y el contenido hace un fundido cruzado (sale en 100 ms, entra en 250 ms subiendo 4 px). Nada se desliza de lado.
  - **Formulario de creación.** El + de Agenda abre «Nueva cita» desde abajo en 350 ms; sin cambios se cierra bajando en 250 ms; con cambios primero pregunta «¿Descartar los cambios?» (escala 0,96 → 1 con fundido, 200 ms) y «Seguir editando» es lo primero.
  - **Modal web.** El fondo pasa a 50 % y el modal crece de 0,96 a 1 en 250 ms; el foco entra al primer campo. Esc lo cierra en 150 ms y el foco vuelve a «Nueva cita». Esta demo ocupa todo el ancho del grupo: a escala de tarjeta (0,33) no se leía.
  - **Modo gestión.** Al gestionar a Juan, Inicio hace un fundido cruzado y el botón de Inicio cambia el ícono por «JP» con el borde violeta, que queda fijo mientras dure. Salir hace lo inverso. Sin banner.
  - **Diferencia de forma:** las demos nuevas muestran el teléfono completo reducido (con barra de estado y barra de pestañas); las viejas («Entrar a un detalle», «Hoja inferior», «Cambiar de pestaña», «Lista al cargar») siguen a escala 1:1 recortada. En las hojas de pantalla completa la barra de estado queda encima, como en iOS.
  - Probado en el navegador a 1400 × 1000 y a 390 px: todas las variantes terminan en su estado, sin desbordes ni errores de consola.
- **Movimiento: gestos (2026-12-02, exploración A + C).** Sexto grupo de los que faltaban según brochbuilds.com/ux (manipulación directa). Grupo nuevo «Gestos» en el laboratorio con dos demos que siguen `movimiento-interacciones.md` §4 (arrastrar la hoja) y §4b (acciones al deslizar), armadas sobre «Agenda › Medicamentos», la hoja «Más · Medicamento», «Cita · deslizar a la izquierda», «Medicamento · deslizar a la derecha» y «D1 · Asomo la primera vez». Un motor nuevo mueve cada cuadro según la posición del dedo y decide al soltar por distancia o por velocidad, con las mismas cifras de la especificación. Tres filas nuevas en la tabla de movimiento.
  - **Arrastrar la hoja.** Sigue al dedo después de 8 px y el fondo se aclara. Pasado el 30 % de su alto, o con más de 800 px/s, se cierra en 220 ms; si no, vuelve en 380 ms con su resorte, sin pasarse. Hacia arriba se resiste (un cuarto del dedo, hasta 16 px) y vuelve en 200 ms. Esta última regla es nueva: la especificación no decía qué pasa hacia arriba.
  - **Deslizar una tarjeta.** Paneles debajo a toda la altura; pasada la mitad (96 px) queda abierta en 192 px; pasado el 60 % del ancho la acción del extremo se estira y se aplica cuando la tarjeta volvió («Tomar» → «Tomado» con fundido cruzado y aviso con «Deshacer»); la velocidad solo abre; el lado sin acción se resiste hasta 24 px; la primera vez la tarjeta asoma 44 px y Helu explica el gesto.
  - **Cambio para A + C:** el ícono de la acción ya no hace «el rebote corto» de la v2: crece a 1,15 en 150 ms con la curva de salida y vuelve cuando la tarjeta llegó.
  - Probado en el navegador a 1400 × 1000 y a 390 px: las nueve variantes terminan en su estado («Deslizar rápido» cerró la hoja en 3 de 3 intentos), sin desbordes ni errores de consola.
- **Movimiento: háptica (2026-12-02, exploración A + C).** Último grupo de los que faltaban según brochbuilds.com/ux. Sigue el vocabulario de `apps/mobile/src/lib/haptics.ts` y la tabla de `movimiento-interacciones.md` §6, sin cambiar qué vibra.
  - **Grupo «Háptica»** con «Los seis toques» (ancho completo). «Los seis»: Selección, Ligera, Impacto medio, Éxito, Advertencia y Error, de más suave a más fuerte, cada uno con su forma de onda, su llamada de `expo-haptics` y cuándo se usa. Tocar una fila la hace vibrar en Android con Chrome. «Cuándo no»: tocar, navegar, abrir o arrastrar una hoja, cargar, el paso bloqueado, lo que no hizo la persona y Helu.
  - **Indicador «Háptica · …»** en 13 demos (tomar, racha, misión completada, campo con error, avisos, guardar, lectura de la IA, paso de misión, primeros pasos, error de red, acción que vuelve atrás, modo gestión y deslizar). Se enciende en el instante exacto en que vibraría el teléfono; las variantes que no vibran dicen «Sin háptica». Solo vibra de verdad si la persona acaba de tocar la demo, para que la página no vibre sola al cargar.
  - **Tabla «Háptica»** en Sistema › Movimiento, con las reglas: un significado por toque, fuerza según importancia, siempre junto a un cambio que se ve y solo por algo que hizo la persona, una por acción (salvo los dos umbrales de deslizar), respeta la vibración del sistema, se mantiene con «Reducir movimiento», no en web y sin duplicar la de un control nativo.
  - **Decisiones nuevas, que completan la v2 sin cambiarla:**
    - Marcar un paso «No aplica» y avanzar un paso de «Primeros pasos»: Ligera. El último paso de «Primeros pasos»: Éxito.
    - El paso bloqueado no vibra: el aviso explica, y vibrar como error alarmaría por algo que no lo es.
    - Las fallas que la persona no causó (se cortó la conexión, una carga que falla sola) no vibran.
  - Probado en el navegador a 1400 × 1000 y a 390 px. Al deslizar hasta aplicar se ven Selección y, 140 ms después, Impacto medio. No hay desbordes ni errores de consola.
- **El zoom de los teléfonos congelaba la página (2026-12-03).** El usuario reportó que, después de tocar Auto · 50 % · 75 % · 100 %, la página dejaba de responder. Medido: cada cambio de zoom bloqueaba la página unos 10–12 s. Causa: `fitPhones()` escribía la escala de cada teléfono y enseguida leía su tamaño, y eso obligaba al navegador a recalcular toda la página (más de 100.000 px de alto) una vez por cada uno de los 284 teléfonos y pantallas web. Ahora primero mide todo y después escribe todo, y el cambio tarda unos 40 ms. Los 223 teléfonos quedan del mismo tamaño que su marco, sin desbordes.
- **Índice: saltos largos directos (2026-12-03).** En una página de más de 100.000 px, el desplazamiento suave del navegador a veces se cortaba en saltos largos: la dirección cambiaba y la página no se movía. Ahora un enlace del índice salta directo si el destino está a más de 3 pantallas, y se desplaza suave si está más cerca. Probado con 10 saltos seguidos: todos llegan a su sección.
- **«Misiones sugeridas»: tres alternativas junto a la actual (2026-12-03, exploración A + C).** Pedido del usuario: tres opciones para la pantalla, según las leyes de UX y el sistema A + C. Problema de la actual: con 3 sugerencias hay 6 botones iguales y ninguno manda (Hick, Von Restorff), y el fondo azul de las tarjetas usa color para algo que no es estado ni acción. Las tres están en Misiones › «Misiones sugeridas · actual y alternativas», al lado de la actual, con los mismos datos. Las piezas son del kit: tile gris con el ícono de misión, eyebrow por origen, «›» en las filas que abren algo y una nota de Helu en lugar del texto gris. Debajo del nombre de cada una, una nota dice qué ley sigue.
  - **A · una a la vez:** la sugerencia más reciente ocupa la tarjeta, con el documento que ya tiene, un solo botón azul («Crear misión») y «Ahora no». Arriba, «1 de 3». Las otras esperan abajo en «Después».
  - **B · lista y hoja:** una fila con «›» por sugerencia, en una tarjeta por origen. Al tocar se abre la hoja que ya existe («Crear misión desde una sugerencia»), y crear o «Ahora no» se deciden ahí.
  - **C · elegir varias:** casillas con las que pidió el médico ya marcadas y un botón fijo abajo, «Crear 2 misiones». Las que no se marcan siguen en Sugeridas.
  - Probado en el navegador a 1400 × 1000 y a 390 px: las notas no tapan el teléfono siguiente y no hay errores en la consola. No se tocaron los mockups: las pantallas se suman a MODS desde `premium.js`.
- **«Misiones sugeridas»: queda la A, una a la vez (2026-12-03).** El usuario eligió la alternativa A y pidió eliminar las demás. La pantalla «Misiones sugeridas» ahora es la A, en su lugar original en «Lista de misiones». Se borraron la versión de tarjetas azules, la B, la C, el grupo de alternativas y sus notas. Las dos pantallas que se armaban sobre la versión vieja también pasan a la A: «Crear misión desde una sugerencia» (la misma hoja, sobre la pantalla nueva) y «Sugerencia descartada · deshacer» (después de «Ahora no» se enfoca la siguiente, «1 de 2», con el toast «Deshacer»). La nota de Helu cambia a «Si eliges «Ahora no», puedes deshacerlo», porque «Ahora no» saca la sugerencia de la lista. Probado en el navegador: ninguna pantalla muestra la versión vieja y no hay avisos en la consola.
- **«Misiones sugeridas · abrir una de «Después»» (2026-12-03).** El usuario notó que faltaba esta pantalla. Al tocar una fila de «Después», esa sugerencia pasa a la tarjeta con su documento y sus dos botones. La que estaba enfocada vuelve a la lista sin decidirse, y el contador muestra la posición de la que se ve («2 de 3»). El cambio se hace en el lugar, con un fundido de 200 ms y sin rebote. Va justo después de «Misiones sugeridas» en «Lista de misiones». Probado en el navegador, sin errores en la consola.
- **«Después» abre una hoja (2026-12-03).** El usuario no quería que la sugerencia tocada se cambiara de lugar con la de la tarjeta. Ahora, al tocar una fila de «Después», sube una hoja como en «Más» y en la hoja del paso. Muestra la sugerencia, su origen y su documento, con «Crear misión» como botón principal y «Eliminar sugerencia» con el estilo de peligro del sistema (texto #B91C1C, borde #DC2626, fondo blanco). La tarjeta enfocada no se mueve. Eliminar no pide confirmación: cierra la hoja, saca la fila y muestra el toast «Sugerencia eliminada» con «Deshacer». «Crear misión» sigue a la hoja de creación. La pantalla «Misiones sugeridas · abrir una de «Después»» ahora muestra esta hoja. Probado en el navegador, sin errores en la consola.
- **Acciones destructivas en rojo (2026-12-03).** El usuario vio «Cancelar misión» en azul en «Opciones de la misión» y pidió revisar todas las pantallas. Causa: en A + C la regla `.dir-a .link` (enlaces en azul) le ganaba a `.link.red` del kit, así que el enlace destructivo salía azul en 17 lugares: Cancelar misión, Cancelar cita (2), Finalizar ciclo, Eliminar documento (2), Eliminar mochila (3), Revocar enlace, Revocar acceso (2), Quitar acceso (3) y Eliminar mi cuenta (2). Se arregla con `.dir-a .link.red` en `premium.css`. `dangerInMockups()` en `premium.js` corrige cinco casos más sobre el HTML ya armado:
  - **«¿Finalizar ciclo?» y «¿Cerrar sesión?» (móvil y web):** el botón de confirmar era azul y ahora va relleno de rojo, como los demás diálogos destructivos.
  - **«Mi plan» · «Cancelar suscripción»:** era gris y ahora tiene borde y texto rojos (`.btn.danger`).
  - **«Más» · Medicamento · «Finalizar ciclo»:** tenía ícono gris, texto negro y «›». Ahora va en rojo, sin «›», en la tarjeta de abajo junto a «Eliminar medicamento».
  - **Menú de cuenta (web) · «Cerrar sesión»:** ahora va en rojo, como en «Más» del móvil.
  - **Regla:** lo que borra, cancela, revoca, quita un acceso o termina algo va con el color de peligro. Enlace al final: texto rojo. Confirmar en un diálogo: relleno rojo, con la opción segura arriba. Botón suelto: borde y texto rojos. Fila de «Más» o de un menú: ícono y texto rojos, sin «›», en la tarjeta del final. «Cancelar subida» sigue gris porque detiene una carga y no borra nada guardado.
  - Medido en el navegador: las 42 acciones destructivas de la página salen en rojo y no hay errores en la consola.
- **Cuatro comentarios del usuario (2026-12-05, exploración A + C).**
  - **Configuración:** se quitó la nota de Helu «Los cambios se guardan al instante.».
  - **«¿Descartar los cambios?» (móvil, web y la demo «Crear»):** «Seguir editando» pasa a botón secundario, con borde, como «Mantener misión» en los demás diálogos. El único botón con relleno es el rojo de «Descartar».
  - **Helu «Pensando» como un gif:** antes casi no se movía (miraba arriba e inclinaba la cabeza ±1°). Ahora es un bucle fijo de 2,4 s:
    - mira arriba de un lado al otro y la cabeza acompaña la mirada (de −6,5° a −1,5°);
    - se toca el mentón dos veces por vuelta y parpadea una vez cada dos vueltas;
    - aparecen tres puntitos de pensamiento, uno tras otro, que se van juntos al final.
    No hay rebote ni azar, así que cada vuelta es igual. Con «Reducir movimiento», la pose queda quieta con los tres puntos. Se aplica a todos los lugares donde Helu piensa: la mascota, los estados vacíos «sin resultados» y «Error al cargar», y la búsqueda.
  - **Selectores · 3C:** el hueco entre «+ Agregar nuevo profesional» y la lista venía de `alignMessageIcons()`, que subía el ícono y el texto al tope de esa fila de 52 px. Ahora esa alineación con la primera línea solo se aplica a los mensajes de dos líneas o más; en una línea, centrado se ve igual.
  - Probado en el navegador: no hay errores ni avisos en la consola.
- **Helu «Pensando»: el brazo doblado se ve (2026-12-05).** El usuario pidió que el doblez de la mano se viera más. Causa: el brazo que va al mentón se dibujaba detrás del cuerpo, así que solo asomaba un pedacito al costado. Ahora, mientras piensa:
  - ese brazo pasa por delante del cuerpo, en dos tramos: del hombro baja al codo, se dobla en V y la mano sube hasta debajo de la boca, con la unión redondeada;
  - lleva un filo claro de 1,75 px que lo separa del azul del cuerpo;
  - aparece junto con los puntitos, y el brazo de atrás se apaga mientras tanto;
  - el toque en el mentón del bucle de 2,4 s sigue igual.
  Probado a 300, 64 y 36 px, sin errores en la consola.
- **Helu «Pensando»: vuelve como antes, con el brazo un poco más doblado (2026-12-05).** Al usuario no le gustó el brazo por delante del cuerpo, así que se deshizo ese cambio y el brazo vuelve a ir detrás del cuerpo. El hombro (90, 78) y la mano (86, 58) quedan en el mismo lugar. Solo el punto de control del codo sale de (104, 70) a (114, 73), así que la curva asoma por fuera del cuerpo y el doblez se nota. El bucle de 2,4 s sigue igual. Probado a 300, 64 y 36 px.
- **Helu «Pensando»: el codo, un poco más visible (2026-12-05).** A pedido del usuario, el punto de control del codo pasa de (114, 73) a (122, 76). El hombro y la mano siguen en el mismo lugar y la curva sale unos 9 px por fuera del cuerpo (antes eran unos 5). Probado a 300, 64 y 36 px.
- **Acciones destructivas con la fila de «Más» · Cita (2026-12-05).** El usuario pidió que los botones de cancelar y eliminar se vieran como en «Más» · Cita. Primero se hizo un reporte y el usuario eligió cambiar las 22. Cada acción ahora es una fila con tile rojo claro, ícono y título en rojo, una línea gris con la consecuencia y sin «›». Si la acción estaba suelta, va en una tarjeta aparte al final; si ya estaba dentro de una tarjeta (paneles web, Configuración, la persona en Dependientes), va al final de esa tarjeta con una línea arriba.
  - **Cancelar y eliminar (12):** Detalle de cita, Citas (web), Opciones de la misión, Detalle de documento (móvil y web), Detalle de mochila, Editar mochila, Mochilas (web), Configuración (móvil y web), «Eliminar sugerencia» y «Cancelar suscripción» en Mi plan. En Mi plan se quitó la nota «Si cancelas…», porque la consecuencia ya va en la fila.
  - **Otras destructivas (10):**
    - Finalizar ciclo (móvil; en web el botón de la cabecera pasa a una tarjeta al final del contenido);
    - Revocar enlace y Revocar acceso (móvil y web);
    - Quitar acceso (Dependientes móvil y web, Invitar);
    - Cerrar sesión, en Más del móvil y en el menú de cuenta web.
  - **Sin cambios:** los botones de confirmar de los diálogos (ahí se confirma, no se elige) y «Cancelar subida».
  - Se hace con `dangerRowsInMockups()` y la tabla `DANGER_ROWS` en `premium.js`, sobre el HTML ya armado y sin tocar los mockups. Medido: 22 filas y ningún enlace ni botón destructivo suelto en la página, sin errores en la consola.
- **Estándar de errores (2026-12-05).** El usuario notó que cada pantalla mostraba su error a su manera. La auditoría encontró 7 formas en 13 pantallas: globo, «i» o «!» en cinco tamaños; a veces todo el texto en rojo y a veces solo el ícono; con o sin borde; «Reintentar» dentro del aviso o en el botón principal. Además había un bug: el campo con error quedaba con borde gris porque `.dir-a .inp` pisaba a `.inp.err`. El usuario aprobó este estándar: el error vive donde ocurrió, con un solo ícono «!» en `danger-solid` (la «i» queda para información). El rojo va en el ícono, el borde y el título; el cuerpo va en gris oscuro.
  - **Sistema › Errores** (sección nueva) muestra los cinco niveles:
    1. **Campo:** borde rojo de 1,5 px y debajo «!» de 14 px con texto rojo de 13 px.
    2. **Aviso en la pantalla:** fondo rojo claro, borde `#FECACA`, título rojo 15/600 y cuerpo gris oscuro. No lleva botón adentro: el principal pasa a «Reintentar».
    3. **Pasajero:** toast o píldora blanca con el «!» rojo y el texto oscuro.
    4. **Sin conexión:** aviso oscuro con el wifi tachado en blanco, sin rojo, y «Reintentar» secundario.
    5. **Pantalla completa:** Helu pensando, título, texto y una sola acción.
    Se agregó la regla correspondiente a «Qué no se hace».
  - **Pantallas** (con `errorsInMockups()` en `premium.js`, sin tocar los mockups):
    - Formulario con errores (móvil y web) y D2b: borde rojo y «!».
    - Error de inicio de sesión (móvil y web): gana el título «No pudimos iniciar sesión».
    - No se pudo guardar (móvil y web): el cuerpo pasa a gris oscuro y el borde a `#FECACA`.
    - Sin conexión y L21 (móvil y web): wifi tachado, ícono alineado con la primera línea y «Reintentar» secundario también en web.
    - Inicio · actualizar · error: el texto pasa a oscuro y el «!» queda rojo.
    - Vista pública · enlace vencido: Helu pensando, chico (72 px), en lugar del tile gris.
  - **Laboratorio:** se actualizaron «No se pudo guardar», «Sin conexión», «Acción optimista que falla», «Tirar para actualizar · falla», el error del botón con Latido, el de la racha, el de «Subir un documento» y el de «Campo · foco y error». Al resolverse, el aviso sigue pasando a éxito con el borde verde claro.
  - Probado en el navegador a 1400 y 390 px, con las variantes de falla y reintento: no hay errores en la consola.
