# Exploración «premium» — misma estructura, otro estilo

> **Exploración, no vigente.** No cambia el sistema de diseño (`../../system/`) ni los mockups v2 (`../../mockups/`). Sirve para decidir una dirección de estilo y las variantes de movimiento antes de tocar tokens o código.

Pregunta que responde: ¿cómo se ve Helu menos infantil y más profesional, limpia y «premium», **sin mover nada de lugar**? Cinco pantallas reales de los mockups v2 (acceso, inicio, agenda de hoy, detalle de misión y documentos) se muestran tal cual están y en tres direcciones; debajo, un laboratorio con tres variantes para cada una de siete interacciones.

| Dirección | En una frase |
|---|---|
| **A · Sereno** | Inter en todo, títulos 600, superficies blancas sobre gris frío con sombra suave en lugar del canto de 3 px, color de módulo solo en el ícono, sin mascota en saludos. El cambio más barato. |
| **B · Editorial** | Neutros cálidos, tinta negra como primario, Fraunces (serif) en títulos grandes y números, chips con contorno, pestañas subrayadas. La de más personalidad y más cambios. |
| **C · Preciso** | Blanco, bordes de 1 px, radios de 12, Inter Tight con tracking cerrado, íconos monocromos y un solo acento azul. La más «herramienta». |
| **Elegida · mezcla A + C («Sereno preciso»)** | Decisión del 2026-11-27. Base A completa más dos reglas de C: íconos y tiles monocromos (gris `#475467` sobre `#F2F4F7`), color solo para estado y acción, y cifras tabulares. La llama de la racha queda como único acento cálido. **Excepción:** en la Agenda (lista del día y hoja del mes), donde conviven módulos, el trazo del ícono recupera su color; el tile sigue gris. **Tipografía:** una sola familia, Inter. Inter Display (tamaño óptico 32) solo en el título de pantalla (en un detalle, el nombre del objeto; también el título de una hoja) y en los números grandes; todo lo demás en Inter 600/500/400, sin 700. Fraunces se comparó y se descartó. **Ajustes:** cinco tamaños de texto por rol (11 · 13 · 15 · 16 · 18), semana de la racha en tinta, azul y gris, y pestañas inactivas en `#667085`. Movimiento: el paquete de A. |

La sección «Mascota» propone cuatro marcas abstractas, sin boca ni brazos, con los mismos cuatro estados (reposo, pensando, mensaje, celebra) y probadas en tres contextos: una recomendación, la IA leyendo un documento y un estado vacío.

Las variantes de movimiento (presionar, entrar a un detalle, hoja inferior, lista al cargar, «Tomar» → «Tomado», misión completada y cambio de pestaña) se eligen una por una; cada dirección precarga las que le sugerimos.

## Ver

```bash
python3 -m http.server 5180 --directory .docs/design
```

`http://localhost:5180/exploration/premium/index.html`. Zoom de los teléfonos arriba a la derecha (Auto entra los cinco en el ancho; 100 % es tamaño real).

## Cómo está hecho

- `index.html` carga `../../system/tokens.css`, el kit y los módulos de los mockups (`m1`, `m2`, `m3`, `m4`, `m12`) **sin renderizar el lienzo**, y `premium.js` toma las pantallas por nombre del registro `MODS` (igual que `wvariant()` en `kit.js`).
- `premium.css` define cada dirección como un wrapper (`.dir-a`, `.dir-b`, `.dir-c`) que redefine las variables de `tokens.css` y los alias del kit (`--b`, `--line`, `--card-bg`…) y sobrescribe las piezas (`.card`, `.btn`, `.chip`, `.tabbar`…). Los selectores `[style*="…"]` pisan estilos en línea de los mockups: son un atajo de exploración, **no** un patrón para el código.
- El laboratorio de movimiento vive en `premium.js` (`DEMOS`) y `premium.css` (`[data-v="…"]`). Respeta `prefers-reduced-motion`.
- La mascota vive en `mascota.js` (`MK` dibuja cada marca en SVG, `MOPTS` describe las opciones) y `mascota.css` (estados por `data-s`: `idle`, `think`, `say`, `cele`). Cuatro opciones abstractas: Destello (la cruz del logo hecha de cápsulas, recomendada), Camino, Pulso y Cápsula mínima. Arriba de todo, la **mascota viva** (`LiveMark`, `KINDS`, `LVARS`, `renderVivas()`): un motor que calcula el movimiento cuadro a cuadro con resortes (ζ ≈ 0,65), ruido suave por parte y gestos espontáneos al azar en reposo, y tres formas con significado de salud: Cruz viva (recomendada), Cápsula que se abre y Gota. Las marcas fuera de pantalla se pausan. Debajo, `DVARS` y `renderDestellos()` muestran cinco variantes de forma de Destello (Cápsulas cruzadas, recomendada; Cruz suave; Sello; Módulos; Trébol) con sus estados, a 64/40/24/16 px y en dos contextos.
- Tipografías desde Google Fonts: Inter variable con eje de tamaño óptico (`opsz` 14–32; el cuerpo queda en 14 con `font-optical-sizing:none` y los títulos de A + C en 32, que es Inter Display), Inter Tight, Fraunces (y Nunito para la referencia actual).

## Siguiente paso (dirección elegida: A + C)

1. Anotar la decisión en `../../CHANGELOG.md` y actualizar `../../system/MASTER.md` §3–§7 y §10 (estilo, color, tipografía, forma, componentes, movimiento) y `pages/movimiento-interacciones.md`.
2. Regenerar `tokens.json` / `tokens.css` desde `build-tokens.py` con los valores nuevos y ajustar `mockups/kit.css` (ya sin `[style*]`).
3. En `@helu/ui`: tokens, `Button` (sin canto, estado presionado nuevo), `Card`, fuente de títulos y la barra de pestañas; probar primero Inicio y Agenda en el simulador.
