# Sistema de diseño «Sereno preciso» (A + C)

> **Exploración validada, todavía no vigente.** No cambia el sistema de diseño (`../../system/`) ni los mockups v2 (`../../mockups/`): los dos siguen en la v2 hasta que este sistema se pase a `MASTER.md`, a los tokens y a `@helu/ui`.

Pregunta que respondió: ¿cómo se ve Helu menos infantil y más profesional, limpia y «premium», **sin mover nada de lugar**? Se exploraron tres direcciones (A · Sereno, B · Editorial y C · Preciso) y el 2026-11-27 se eligió la mezcla **A + C, «Sereno preciso»**. El 2026-11-29 la página dejó de comparar direcciones: las opciones A, B y C, la referencia v2, las variantes de movimiento descartadas y las formas de mascota descartadas (Cápsula que se abre, Gota y el Latido con cuerpo) se borraron, con su código. La historia de cada decisión queda en el [`CHANGELOG`](../../CHANGELOG.md).

## Qué decide el sistema

- **Estilo.** Base A completa (Inter, superficies blancas sobre gris frío `#F4F5F7` con borde al 6 % y sombra suave en lugar del canto de 3 px, radios 20 / 14 / 12, azul `#1D4ED8` como único color de acción) más reglas de C: tiles grises (`#F2F4F7`) y color solo para estado y acción en texto y fondos. Desde el 2026-12-01, el trazo del ícono principal lleva el color de su módulo en toda la app: medicamentos `#B54708`, citas `#C11574`, bienestar `#067647`, misiones `#1D4ED8`, documentos `#026AA2`, mochilas `#0E7090` y tratamientos `#6941C6`. Los íconos sin módulo quedan en `#475467`. Botón blanco con borde `#858D9D`; no hay botón ni interruptor verde (la acción es azul). Agregar es el «+» redondo de la cabecera. Los campos obligatorios llevan * y una fila que abre un detalle termina en «›». Cifras tabulares en datos y horas.
- **Color de módulo.** Desde el 2026-12-01, en toda la app: el trazo del ícono principal lleva el color de su módulo; el tile sigue gris y el texto, los chips y los fondos no llevan color de módulo.
- **Rojo = error.** Rojo solo para error y eliminar; ámbar solo para «atrasado»; naranja en ningún lado.
- **Tipografía.** Una sola familia, Inter. Inter Display (tamaño óptico 32) solo en el título de pantalla (28; en un detalle, el nombre del objeto a 24), el título de una hoja (24) y los números grandes (racha 32, fecha 21). Todo lo demás en Inter 600 / 500 / 400, sin 700, en cinco tamaños por rol: 11 · 13 · 15 · 16 · 18.
- **Logo.** La palabra «Helu», con mayúscula, en el azul de la mascota (`#2A55C4`), sin la cruz.
- **Mascota** ([`mascota-concepto.md`](./mascota-concepto.md)). Helu, la mascota sobria con acabado premium (`KINDS.prem`), es la cara de los mensajes. El Latido, solo la línea (`KINDS.line`), reemplaza al spinner dentro de los botones que esperan al servidor: late mientras carga y se dobla en ✓; el ancho del botón nunca cambia.
- **Escala de ánimo (2026-11-29, alternativa C).** Helu de cuerpo entero con su postura (brazos caídos e inclinado en «Muy mal», brazos arriba en «Excelente») y una banderita del color de su ánimo, que cuelga caída en «Muy mal» y flamea arriba en «Excelente». Va en la hoja del check-in, en la cabecera «Cómo te sentiste últimamente» y en la lista de check-ins del Bienestar. El gráfico de «Cómo te sentiste últimamente» tiene barras verticales hechas de cuadrados: uno de 12 px por check-in, del color de su ánimo (`#D92D20 · #F38744 · #FAC515 · #66C61C · #079455`), con juntas de 2 px como un cubo de Rubik, apilados desde abajo con el mejor ánimo arriba. La altura de la barra es la cantidad de check-ins. La tarjeta no cambia de tamaño: el gráfico mide siempre 118 px y las piezas se ajustan para que la barra más alta entre justa. La barra mantiene su ancho de 16 px: son cuadrados de 16 × 16 hasta 6 check-ins en un día y franjas más bajas cuando hay más (16 × 4,9 px con 20). La pantalla de prueba «Bienestar · 20 check-ins en un día» (Agenda › Bienestar y tareas) muestra ese caso. La leyenda usa banderines. Es la única excepción a «rojo = error» y a «una Helu por pantalla». `moodInMockups()` en `mascota.js`.
- **Racha.** Corazón azul con la paleta de Helu; días hechos en verde de éxito (`#079455`), hoy con aro azul hasta que se marca. La racha diaria es optimista (menos de 400 ms); la animación completa del corazón queda para los hitos (7 y 30 días o un récord).
- **Movimiento.** El paquete de A: presionar con escala 0,97; detalle con fundido y subir 10 px (280 ms); hoja con resorte amortiguado (380 ms); listas por grupos; pestañas con fundido de 150 ms; misión completada con Helu y el ✓, sin confeti. Desde el 2026-12-02 también controles (tarjeta 0,98, ícono 0,94, chip con ✓ dibujado sin cambiar de ancho, interruptor azul con perilla que se estira, casilla, campo con halo y error sin sacudida) y confirmar (aviso de 300 ms que frena sin rebote, 4 s o 5 s con acción, uno a la vez; lo guardado entra resaltado en su lista; quitar con colapso y «Deshacer»). También carga y esperas: esqueleto con un pulso único (solo si la espera pasa de 200 ms, mínimo 400 ms) y contenido con fundido cruzado de 150 ms; aviso a los 10 s; subir un documento y la IA que lo lee, armados con las pantallas «Subir documento · subiendo» y «Subir documento» (barra con porcentaje en la tarjeta y en el botón fijo, campos en esqueleto con su etiqueta, banner de la IA y campos que se llenan uno por uno); buscar con los resultados de antes atenuados y el Latido en el buscador; tirar para actualizar con el Latido que se dobla en ✓.

## La página

Un índice lateral fijo lleva a cada sección, subsección y grupo, y marca dónde estás mientras bajás. Lo que tiene subsecciones lleva un interruptor (chevron) y solo se abre o se cierra con él: bajar por la página no despliega nada. Las secciones arrancan abiertas y los grupos de cada módulo cerrados; lo que abrís o cerrás se recuerda en tu navegador. La barra de scroll del índice y la de la página están siempre visibles; la de la página (14 px) sirve para recorrer el documento arrastrándola. En pantallas angostas pasa a una barra arriba, con su barra de scroll visible, que se desliza de lado y muestra secciones y subsecciones en una fila, sin interruptores. `index.html` tiene cuatro secciones:

1. **Sistema:** Principios · Color (con el contraste medido en la página a partir del mismo hex) · Tipografía · Espacio, forma y elevación · Íconos y tiles · Componentes · Estados vacíos (anatomía y cinco tipos, 2026-12-01) · Movimiento · Accesibilidad · Qué no se hace.
2. **Pantallas, por módulo**: todas las pantallas vigentes de los mockups v2, móviles y web, agrupadas por flujo; cada módulo cierra con sus pantallas web. Acceso · Inicio · Agenda (con el Calendario de la propuesta 15 y tres pruebas de «Hecho hoy») · Misiones (con Tratamientos) · Documentos · Mochilas · Compartir · Dependientes · Cuenta · Confirmaciones y errores (módulo 10, sin los vacíos) · Estados de carga · Estados vacíos (un solo juego: el módulo 12 más Bienestar, Tratamientos y Dependientes del 10) · Selectores de formulario (solo las 4 elegidas: 1B, 2C, 3B3 y 3C) · Acciones al deslizar (validadas). Son 223 móviles y 61 web; ninguna usa el Calendario anterior del módulo 3.
3. **Mascota:** Helu (estados, tamaños y tres contextos) · El Latido (estados y los botones donde vive, incluido el error).
4. **Movimiento:** Tocar y esperar · Controles · Confirmar y deshacer · Carga y esperas · Errores que terminan bien · Progreso · Navegar · Gestos · Háptica · Logros · Helu. Donde una demo tiene más de un botón son estados de la misma animación (racha diaria, hito y error), no alternativas.

## Ver

```bash
python3 -m http.server 5180 --directory .docs/design
```

`http://localhost:5180/exploration/premium/index.html`. Zoom de los teléfonos arriba a la derecha (Auto los entra en el ancho; 100 % es tamaño real).

## Cómo está hecho

- `index.html` carga `../../system/tokens.css`, el kit y todos los módulos de los mockups (`m1` a `m12`) **sin renderizar el lienzo**, y `premium.js` toma las pantallas por nombre del registro `MODS`: las móviles con `pick()` y las web con `pickW()` (igual que `wvariant()` en `kit.js`). `fitPhones()` escala cada marco por su ancho real: 390 el teléfono, 375 el teléfono chico, 900 los mapas de acciones y 1440, 1366 o 1024 la web.
- `premium.css` define el estilo con el wrapper `.dir-a.dir-ac`: `.dir-a` es la base (redefine las variables de `tokens.css` y los alias del kit `--b`, `--line`, `--card-bg`… y sobrescribe `.card`, `.btn`, `.chip`, `.tabbar`…) y `.dir-ac` suma las reglas de C y los ajustes. Los selectores `[style*="…"]` pisan estilos en línea de los mockups: son un atajo de exploración, **no** un patrón para el código.
- El índice lo arma `buildToc()` del DOM: cada `.psec` es una sección, cada `[data-sub]` una subsección y cada `[data-sub3]` un grupo. Para sumar una subsección alcanza con ponerle `id` y `data-sub`.
- La sección Sistema la arma `dsSection()` en `premium.js` (`DS_COLORS`, `DS_TYPE`, `DS_RADII`, `DS_ELEV`, `DS_MOTION`, `DS_A11Y`, `DS_DONT`). Los contrastes se calculan con la fórmula WCAG 2.x (`contrast()`), no se escriben a mano.
- El laboratorio de movimiento vive en `premium.js` (`DEMOS`) y `premium.css` (`[data-v="…"]`). Respeta `prefers-reduced-motion`.
- Helu, el Latido y el corazón de la racha viven en `mascota.js` y `mascota.css`. `LiveMark` y `KINDS` (`prem`, `line`, `heart`) son el motor que anima cuadro a cuadro con resortes. `heluInMockups()` reemplaza cada `svg.mascot` de las pantallas por Helu; el estado sale de la pose (`data-pose`, que agrega un envoltorio de `mas()` en `index.html`). `latidoButtons()` pone el Latido en «Tomar», «Hacer check-in de hoy», «Guardar check-in» e «Iniciar sesión», y `latidoInPull()` lo pone en lugar del spinner de «Tirar para actualizar». Las marcas fuera de pantalla se pausan.
- Tipografía: Inter variable desde Google Fonts con el eje de tamaño óptico (`opsz` 14–32). El cuerpo queda en 14 con `font-optical-sizing:none`; Inter Display es `opsz` 32.

## Pendientes conocidos

- Dos contrastes medidos en la página no llegan al mínimo: el texto blanco sobre el verde de éxito `#079455` («Tomar», 3,91:1; pide 4,5:1) y el verde gráfico `#17B26A` sobre blanco (anillo, barra, interruptor; 2,76:1, pide 3:1).
- Tres colores de la escala de ánimo no llegan a 3:1 sobre blanco: Mal `#F38744` (2,51:1), Regular `#FAC515` (1,61:1) y Bien `#66C61C` (2,17:1). Las cajitas llevan un filo oscuro suave, y el valor también lo dicen la cantidad de cajitas y el texto.
- Modo oscuro.

## Siguiente paso

1. Pasar el sistema a `../../system/MASTER.md` §3–§7, §9 y §10 y a `pages/movimiento-interacciones.md`.
2. Regenerar `tokens.json` / `tokens.css` desde `build-tokens.py` con los valores nuevos (incluidos los marcados «nuevo» en la página) y ajustar `mockups/kit.css` (ya sin `[style*]`).
3. En `@helu/ui`: tokens, `Button` (sin canto, estado presionado y el Latido en lugar del `Spinner`), `Card`, el componente de título de pantalla con Inter Display, la barra de pestañas y `Mascot` con sus cuatro estados; probar primero Inicio y Agenda en el simulador.
