# Exploración «premium» — misma estructura, otro estilo

> **Exploración, no vigente.** No cambia el sistema de diseño (`../../system/`) ni los mockups v2 (`../../mockups/`). Sirve para decidir una dirección de estilo y las variantes de movimiento antes de tocar tokens o código.

Pregunta que responde: ¿cómo se ve Helu menos infantil y más profesional, limpia y «premium», **sin mover nada de lugar**? Cinco pantallas reales de los mockups v2 (acceso, inicio, agenda de hoy, detalle de misión y documentos) se muestran tal cual están y en tres direcciones; debajo, un laboratorio con tres variantes para cada una de siete interacciones.

| Dirección | En una frase |
|---|---|
| **A · Sereno** | Inter en todo, títulos 600, superficies blancas sobre gris frío con sombra suave en lugar del canto de 3 px, color de módulo solo en el ícono, sin mascota en saludos. El cambio más barato. |
| **B · Editorial** | Neutros cálidos, tinta negra como primario, Fraunces (serif) en títulos grandes y números, chips con contorno, pestañas subrayadas. La de más personalidad y más cambios. |
| **C · Preciso** | Blanco, bordes de 1 px, radios de 12, Inter Tight con tracking cerrado, íconos monocromos y un solo acento azul. La más «herramienta». |
| **Elegida · mezcla A + C («Sereno preciso»)** | Decisión del 2026-11-27. Base A completa más dos reglas de C: íconos y tiles monocromos (gris `#475467` sobre `#F2F4F7`), color solo para estado y acción, y cifras tabulares. La llama de la racha queda como único acento cálido. **Excepción:** en la Agenda (lista del día y hoja del mes), donde conviven módulos, el trazo del ícono recupera su color; el tile sigue gris. **Tipografía:** una sola familia, Inter. Inter Display (tamaño óptico 32) solo en el título de pantalla (en un detalle, el nombre del objeto; también el título de una hoja) y en los números grandes; todo lo demás en Inter 600/500/400, sin 700. Fraunces se comparó y se descartó. **Ajustes:** cinco tamaños de texto por rol (11 · 13 · 15 · 16 · 18), semana de la racha con los días hechos en verde de éxito (hoy con aro azul, futuros en gris) y el logo «Helu», con mayúscula, en el azul de la mascota (`#2A55C4`), y pestañas inactivas en `#667085`. Movimiento: el paquete de A. |

Debajo del bloque A + C hay dos módulos completos con el mismo estilo y la misma mascota. **«Módulo Agenda en A + C»** tiene 41 pantallas: el Calendario de la propuesta 15 más Citas, Medicamentos y Bienestar del módulo 3. **«Módulo Misiones en A + C»** tiene las 68 pantallas móviles de misiones (módulos 4, 4b y 4c, sin Tratamientos), agrupadas por flujo.

La sección «Mascota» deja la **Cápsula que se abre** y el **Latido** (un cuerpo que respira atravesado por la línea de un electrocardiograma; al celebrar, esa misma línea se transforma en el ✓), las dos elegidas, y la Gota como referencia de movimiento. El Latido ya está puesto en los mockups A + C: reemplaza a la mascota en cada lugar donde aparecía, y una segunda fila del bloque A + C lo muestra en sus momentos clave (todo al día, consejo de misión, celebración sin confeti, agenda vacía, escáner sin permiso). En la A + C el logo es solo la palabra «Helu» (sin la cruz), y el laboratorio de movimiento incluye la demo «Mascota · Latido». También está la **mascota de la app con acabado premium** (`prem` en `KINDS`): la misma forma de `Mascot.tsx` con sombreado de volumen y líneas más finas. Un interruptor en el bloque A + C cambia la mascota de los mockups entre el Latido y esa versión.

Las variantes de movimiento (presionar, entrar a un detalle, hoja inferior, lista al cargar, «Tomar» → «Tomado», misión completada y cambio de pestaña) se eligen una por una; cada dirección precarga las que le sugerimos.

**Concepto de la mascota (validado):** [`mascota-concepto.md`](./mascota-concepto.md). Helu, la mascota sobria, es la cara de los mensajes; el Latido, solo la línea, es la respuesta del sistema en los botones (late al cargar y se dobla en ✓ al confirmar). En la A + C la racha usa un corazón con la línea del latido en lugar de la llama. Al guardar el check-in responde al instante (menos de 400 ms): el día se marca, el número sube con un giro vertical y el corazón da un solo latido; la animación completa queda para los hitos (7 y 30 días o un récord nuevo). Define qué es, qué rol cumple, su personalidad, qué nunca hace y con qué criterios se elige la forma, con cinco decisiones a validar antes de seguir dibujando.

## Ver

```bash
python3 -m http.server 5180 --directory .docs/design
```

`http://localhost:5180/exploration/premium/index.html`. Zoom de los teléfonos arriba a la derecha (Auto entra los cinco en el ancho; 100 % es tamaño real).

## Cómo está hecho

- `index.html` carga `../../system/tokens.css`, el kit y los módulos de los mockups (`m1`, `m2`, `m3`, `m4`, `m12`) **sin renderizar el lienzo**, y `premium.js` toma las pantallas por nombre del registro `MODS` (igual que `wvariant()` en `kit.js`).
- `premium.css` define cada dirección como un wrapper (`.dir-a`, `.dir-b`, `.dir-c`) que redefine las variables de `tokens.css` y los alias del kit (`--b`, `--line`, `--card-bg`…) y sobrescribe las piezas (`.card`, `.btn`, `.chip`, `.tabbar`…). Los selectores `[style*="…"]` pisan estilos en línea de los mockups: son un atajo de exploración, **no** un patrón para el código.
- El laboratorio de movimiento vive en `premium.js` (`DEMOS`) y `premium.css` (`[data-v="…"]`). Respeta `prefers-reduced-motion`.
- La mascota vive en `mascota.js` y `mascota.css`. `LiveMark` y `KINDS` son el motor que anima cuadro a cuadro: resortes (ζ ≈ 0,65), ruido suave por parte, contorno orgánico (`organic()`) y gestos espontáneos al azar en reposo. `LVARS` describe las opciones y `renderVivas()` las dibuja. `latidoInMockups()` reemplaza cada `svg.mascot` de la A + C por el Latido; el estado sale de la pose de la mascota (`data-pose`, que agrega un envoltorio de `mas()` en `index.html`). Las marcas fuera de pantalla se pausan.
- Tipografías desde Google Fonts: Inter variable con eje de tamaño óptico (`opsz` 14–32; el cuerpo queda en 14 con `font-optical-sizing:none` y los títulos de A + C en 32, que es Inter Display), Inter Tight, Fraunces (y Nunito para la referencia actual).

## Siguiente paso (dirección elegida: A + C)

1. Anotar la decisión en `../../CHANGELOG.md` y actualizar `../../system/MASTER.md` §3–§7 y §10 (estilo, color, tipografía, forma, componentes, movimiento) y `pages/movimiento-interacciones.md`.
2. Regenerar `tokens.json` / `tokens.css` desde `build-tokens.py` con los valores nuevos y ajustar `mockups/kit.css` (ya sin `[style*]`).
3. En `@helu/ui`: tokens, `Button` (sin canto, estado presionado nuevo), `Card`, fuente de títulos y la barra de pestañas; probar primero Inicio y Agenda en el simulador.
