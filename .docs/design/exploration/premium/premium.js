/* Helu · Exploración «premium» — misma estructura, otro estilo.
   Toma pantallas ya registradas por los módulos de ../../mockups (MODS) y las muestra en tres direcciones de estilo;
   debajo, un laboratorio de movimiento con variantes para cada interacción. */

/* ───────── pantallas de referencia (las mismas en todas las direcciones) ───────── */
const SCREENS = [
  ['acceso', 'Inicio de sesión', 'Acceso'],
  ['inicio', 'Inicio', 'Inicio'],
  ['agendaux', 'L1 · Hoy · al abrir', 'Agenda · hoy'],
  ['misiones', 'Detalle de misión', 'Misión · detalle'],
  ['docs', 'Documentos', 'Documentos'],
];
const pick = (modId, name) => {
  const m = MODS.find(x => x.id === modId);
  const s = m && m.mob.find(x => x.n === name);
  if (!s) throw new Error('No existe la pantalla ' + modId + ' › ' + name);
  return s.h;
};

/* ───────── direcciones ───────── */
const DIRS = [
  {
    id: 'actual', cls: '', k: 'Referencia', title: 'Actual · B «Equilibrada» v2',
    thesis: 'Lo que hay hoy en los mockups: Nunito 900, canto inferior de 3 px en tarjetas y botones, mascota en saludos y vacíos, un tinte de color por módulo y chips píldora. Es el punto de comparación, no una opción.',
    swatches: ['#F6F8FC', '#FFFFFF', '#E2E8F0', '#2563EB', '#F97316', '#22C55E'],
    spec: null, trade: null,
    motion: { press: 'edge', detail: 'slide', sheet: 'bounce', list: 'stagger', take: 'ft', cele: 'confetti', tab: 'rise4', mascot: 'say', button: 'spinner', streak: 'flame' },
  },
  {
    id: 'a', cls: 'dir-a', k: 'Dirección A', title: 'Sereno',
    thesis: 'Una sola familia (Inter) con títulos en 600, superficies blancas sobre gris frío con una sombra muy suave en lugar del canto, radios de 20 px y color de módulo solo en el ícono. La mascota sale de los saludos y queda para vacíos y celebración. Es el camino con menos riesgo: cambia la sensación sin tocar la jerarquía.',
    swatches: ['#F4F5F7', '#FFFFFF', '#E4E7EC', '#1D4ED8', '#101828', '#667085', '#079455'],
    spec: [
      ['Tipografía', 'Inter en todo. H1 24/600 con tracking −0,02 em; H2 18/600; H3 15,5/600; cuerpo 15/400. Eyebrows 11/600 en gris, no en azul.'],
      ['Superficie', 'Fondo #F4F5F7, tarjeta blanca con borde de 1 px al 6 % y sombra 0 12 32 −22 px. Sin canto de 3 px. Radio 20 (tarjeta), 14 (botón), 12 (campo).'],
      ['Color', 'Azul 700 (#1D4ED8) como único acento de acción. Tiles grises; el color de módulo vive solo en el trazo del ícono. Racha sin degradado naranja: blanco, número en tinta.'],
      ['Componentes', 'Botón plano sin canto; secundario con borde #D0D5DD. Chips 12/600 sobre gris; estados (hecho, IA) conservan su tinte. Barra de pestañas blanca con línea de 1 px, sin esquinas ni sombra.'],
    ],
    trade: [
      ['pro', 'Qué gana', 'Se siente adulto y tranquilo sin perder calidez; conserva los contrastes AA (azul 700 sobre blanco 8,6:1). Es el cambio más barato de llevar a @helu/ui: tokens y variantes de Button y Card.'],
      ['con', 'Cuidado con', 'Sin el canto, el estado presionado necesita otra señal (escala u opacidad). Los tiles grises pierden el reconocimiento rápido por color: hay que confiar en el ícono y el texto.'],
      ['mot', 'Movimiento sugerido', 'Presionar: escala 0,97. Detalle: fundido + subir 10 px (280 ms). Hoja: resorte amortiguado sin rebote. Listas por grupos. Toma: el ✓ se dibuja. Celebración: anillo + ✓ + toast, sin confeti.'],
    ],
    motion: { press: 'scale', detail: 'rise', sheet: 'damped', list: 'groups', take: 'draw', cele: 'ring', tab: 'fade', mascot: 'say', button: 'spinner', streak: 'flame' },
  },
  {
    id: 'b', cls: 'dir-b', k: 'Dirección B', title: 'Editorial',
    thesis: 'Neutros cálidos (#FAF9F6), tinta casi negra y una serif con carácter (Fraunces) en los títulos grandes; el resto en Inter. Botones en tinta negra con forma de píldora, chips con contorno y pestañas subrayadas en vez de segmentado. Es la que más se aleja de «app de salud genérica».',
    swatches: ['#FAF9F6', '#FFFFFF', '#E8E4DD', '#1C1917', '#1E3A8A', '#6F6A63', '#2F6B3A'],
    spec: [
      ['Tipografía', 'Fraunces 500 en H1 (30) y H2 (22) y en los números grandes (racha, fecha). H3, botones y cuerpo en Inter. Eyebrows con tracking de 0,1 em.'],
      ['Superficie', 'Fondo cálido #FAF9F6; tarjetas blancas con borde de 1 px #E8E4DD y sin sombra; radio 16. Tiles circulares en beige #F3F1EC.'],
      ['Color', 'Tinta #1C1917 como primario (botones, pestaña activa, botón central). El azul queda como texto de enlace (#1E3A8A). Colores de módulo apagados y solo en el ícono.'],
      ['Componentes', 'Botón píldora en tinta; secundario con contorno de tinta; fantasma subrayado. Segmentado → pestañas con subrayado de 2 px. Chips con contorno, sin relleno.'],
    ],
    trade: [
      ['pro', 'Qué gana', 'Personalidad propia y sensación de producto cuidado. Los neutros cálidos cansan menos la vista en lecturas largas (documentos, detalle de misión).'],
      ['con', 'Cuidado con', 'La serif pide tamaños grandes: no sirve en filas ni metadatos (por eso H3 sigue en Inter). El primario negro quita al azul su papel de «acción» y obliga a redefinir el botón «Tomar» (verde) y el de racha. Es la dirección con más cambios en tokens y en la marca.'],
      ['mot', 'Movimiento sugerido', 'Presionar: opacidad 0,78, sin escala. Detalle: fundido + escala 0,97→1 (260 ms). Hoja: ease-out 320 ms, sin resorte. Listas: un solo fundido, sin escalonar. Toma: fundido cruzado del texto. Celebración: tipográfica, sin partículas.'],
    ],
    motion: { press: 'fade', detail: 'zoom', sheet: 'ease', list: 'none', take: 'color', cele: 'type', tab: 'xfade', mascot: 'say', button: 'spinner', streak: 'flame' },
  },
  {
    id: 'c', cls: 'dir-c', k: 'Dirección C', title: 'Preciso',
    thesis: 'Blanco puro, bordes de 1 px #E5E7EB y radios de 12 px: la tarjeta se define por su línea, no por sombra ni canto. Inter Tight 600 en títulos con tracking cerrado, números tabulares, íconos monocromos (el color queda solo para estado: hecho, atrasado) y un único acento azul en la acción primaria. Botón central y FAB en tinta.',
    swatches: ['#FFFFFF', '#F3F4F6', '#E5E7EB', '#2563EB', '#0B0F19', '#6B7280', '#059669'],
    spec: [
      ['Tipografía', 'Inter Tight 600 en H1 (26), H2 (19) y H3 (16) con tracking −0,025 em; cuerpo Inter 15. Datos en números tabulares. Eyebrows 11/600 gris.'],
      ['Superficie', 'Fondo y tarjeta blancos; la tarjeta se separa con borde de 1 px #E5E7EB, radio 12, padding 14. Sin sombras salvo en FAB y toast.'],
      ['Color', 'Íconos y tiles en gris #374151 / #F3F4F6: el módulo ya no se distingue por color. El color queda para estado (verde «hecho», ámbar «atrasado») y para el único acento azul del botón primario.'],
      ['Componentes', 'Botón 46 px, radio 10; secundario con borde #D1D5DB. Chips rectangulares (radio 6) 12/500. Segmentado compacto. Barra de pestañas con línea de 1 px; botón central de 48 px en tinta #0B0F19.'],
    ],
    trade: [
      ['pro', 'Qué gana', 'Máxima limpieza y densidad legible; cada pantalla parece una herramienta, no un juego. Muy fácil de mantener: casi todo es gris + un acento.'],
      ['con', 'Cuidado con', 'Para el público de 30–65 el gris uniforme puede sentirse frío y las filas se parecen entre sí: hay que compensar con jerarquía tipográfica fuerte y buenos íconos. El borde de 1 px sobre blanco se pierde en pantallas con brillo bajo: validar en un teléfono real.'],
      ['mot', 'Movimiento sugerido', 'Todo más corto: presionar escala 0,97 en 100 ms; detalle deslizando desde la derecha (nativo) en 260 ms; hoja con resorte amortiguado rápido; listas sin escalonar; toma: solo cambia el color en 150 ms; celebración: anillo + ✓ en 600 ms; pestaña: fundido de 120 ms.'],
    ],
    motion: { press: 'scale', detail: 'slide', sheet: 'damped', list: 'none', take: 'color', cele: 'ring', tab: 'fade', mascot: 'say', button: 'spinner', streak: 'flame' },
  },
  {
    id: 'ac', cls: 'dir-a dir-ac', k: 'Elegida · mezcla A + C', title: 'Sereno preciso', extra: [['agendaux', 'L14 · Otros días · mes completo (desde el ícono)', 'Agenda · mes']],
    row2: { title: 'Helu en los mensajes; el Latido en los botones (tocan solos cada pocos segundos)', screens: [['inicio', 'Racha sumada', 'Inicio · racha sumada'], ['inicio', 'Inicio · todo al día', 'Inicio · todo al día'], ['misiones', 'Paso 3 · Realizar el examen', 'Misión · consejo'], ['misiones', 'Celebración', 'Misión · celebración'], ['agendaux', 'L19 · Primer uso · agenda vacía', 'Agenda · vacía'], ['docs', 'Escáner · sin permiso de cámara', 'Escáner · sin permiso']] },
    thesis: 'Decisión del 2026-11-27. La base es A completa (Inter 600, superficies blancas sobre gris frío con sombra suave, radios 20/14, azul 700 como único color de acción, sin canto ni mascota en saludos) y toma de C dos reglas: los íconos y tiles son monocromos (gris #475467 sobre #F2F4F7) y el color se reserva para el estado (verde hecho, rojo error, ámbar atrasado) y para la acción; los números van en cifras tabulares. La racha usa un corazón con los azules de Helu (la mascota) en lugar de la llama naranja. Excepción: en la Agenda (lista del día y hoja del mes), donde conviven varios módulos, el trazo del ícono recupera su color. Tipografía: una sola familia, Inter, con Inter Display en los títulos de pantalla y los números grandes (Fraunces se comparó y se descartó).',
    swatches: ['#F4F5F7', '#FFFFFF', '#E4E7EC', '#1D4ED8', '#101828', '#475467', '#079455', '#EF6820'],
    spec: [
      ['Tipografía', 'Una sola familia: Inter. Inter Display 600 (tamaño óptico 32) solo en el título de pantalla (28; en un detalle, el nombre del objeto a 24, no la etiqueta de la cabecera) y en los números grandes (racha 32, fecha 21). Todo lo demás en Inter de texto, en cinco tamaños por rol: 11 eyebrows y pestañas; 13 metadatos, chips y contadores; 15 cuerpo, subtítulos, campos, botones y enlaces; 16 títulos de tarjeta y nombres de ítem; 18 títulos de sección y cabecera. Pesos 600/500/400, sin 700. Cifras tabulares (de C).'],
      ['Superficie', 'Igual que A: fondo #F4F5F7, tarjeta blanca con borde al 6 % y sombra 0 12 32 −22 px, radio 20; botón 14; campo 12. Sin canto.'],
      ['Color', 'Azul 700 para la acción (botón primario, enlaces, pestaña activa, nodo actual). Íconos y tiles en gris (de C), salvo en la Agenda: ahí el trazo del ícono lleva el color de su módulo porque es la única vista que los mezcla. Verde, rojo y ámbar solo como estado. Violeta solo en el chip «IA». La racha, un corazón con los azules de la mascota (sin naranja ni rojo): la semana de la racha va en tinta (días hechos), azul (hoy) y gris (futuros). Pestañas inactivas en #667085 (4,97:1).'],
      ['Componentes', 'Botones, chips, campos, segmentado y barra de pestañas de A. Los chips de atributo (tipo de cita, documento, mochila) pasan a gris; conservan tinte los de estado («Tomado», «Hecho») y el de IA.'],
    ],
    trade: [
      ['pro', 'Qué gana', 'La calma de A con una regla de color más simple de mantener: «gris salvo acción o estado». Menos tokens de módulo en @helu/ui y ninguna decisión de color por pantalla.'],
      ['con', 'Cuidado con', 'La regla es «color de módulo solo donde conviven módulos»: hoy eso es solo la Agenda. Si otra vista empieza a mezclar tipos (una búsqueda global, un historial), hereda la excepción. Fuera de ahí, los íconos Lucide tienen que ser inequívocos (pastilla, calendario, documento). Inter Display tiene que salir de un único componente de título de pantalla en `@helu/ui`; un uso fuera de lugar no rompe la familia, pero sí la jerarquía.'],
      ['mot', 'Movimiento elegido', 'El paquete de A: presionar con escala 0,97; detalle con fundido + subir 10 px (280 ms); hoja con resorte amortiguado; listas por grupos; «Tomar» → «Tomado» con el ✓ dibujado; celebración con anillo + ✓ + toast; cambio de pestaña con fundido de 150 ms.'],
    ],
    motion: { press: 'scale', detail: 'rise', sheet: 'damped', list: 'groups', take: 'beat', cele: 'helu', tab: 'fade', mascot: 'say', button: 'latido', streak: 'daily' },
  },
];

/* ───────── módulo Misiones completo en la A + C (2026-11-29) ─────────
   Todas las pantallas móviles de misiones de los mockups (módulos 4, 4b y 4c), agrupadas por flujo. Tratamientos queda fuera. */
const AC_MISSIONS = [
  ['Lista de misiones', 'misiones', ['Misiones', 'Misiones · Completadas', 'Misiones · paso desde la lista', 'Misiones · ningún paso con fecha', 'Misiones · muchas sugerencias', 'Misiones · con una pausada', 'Misiones · primer uso', 'Misiones · sin misiones en curso', 'Misiones sugeridas']],
  ['Misión de examen: detalle, pasos y cierre', 'misiones', ['Detalle de misión', 'Paso 1 · Autorizar y programar', 'Paso 2 · Prepararte', 'Paso 3 · Realizar el examen', 'Paso 4 · Obtener resultados', 'Paso que no aplica', 'Paso ya completado', 'Paso desbloqueado', 'Celebración', 'Seguimiento posterior', 'Nueva misión · después', 'Misión completada · detalle']],
  ['Hoja de paso «Autorización» (4b)', 'misiones-paso', ['Autorización · sin documento', 'Autorización · con el documento', 'Autorización · paso omitido']],
  ['Misión de cita', 'misiones', ['Misión de cita · detalle', 'Cita · ¿Pudiste asistir?', 'Cita · No pude asistir', 'Paso final · Guardar documentos', 'Seguimiento de cita · ¿algo más?']],
  ['Misión de medicamento', 'misiones', ['Misión de medicamento · detalle', 'Medicamento · ¿Lo recibiste?', 'Medicamento · Recepción parcial', 'Primer medicamento · ¿lo tienes?']],
  ['Misión de terapia', 'misiones', ['Misión de terapia', 'Sesiones · próxima agendada', 'Sesiones · ¿Asististe?', 'Sesiones · Programar #11', 'Cantidad de sesiones', 'Sesiones · ¿Terminaste?', 'Sesiones · tus sesiones']],
  ['Opciones, pausa, historial y apoyo', 'misiones', ['Opciones de la misión', '¿Cancelar la misión?', 'Misión pausada', 'Historial de la misión', 'Compartir documentos de la misión', 'Paso con tarea de apoyo', 'Nuevo recordatorio del paso']],
  ['Crear una misión', 'misiones', ['Nueva misión · MVP', 'Crear misión desde una sugerencia', 'Sugerencia descartada · deshacer']],
  ['Misiones desde documentos y citas (4c)', 'sugerencias', ['D1 · Subir documento · orden', 'D2 · Orden guardada · elegir el tipo', 'D2b · Orden sin subtipo · elegir', 'D3 · Crear misión desde el documento', 'D4 · Autorización guardada', 'D5 · Ya hay una misión parecida', 'D5b · Varias misiones parecidas', 'D6 · Misión creada', 'D7 · Ahora no → Sugeridas', 'C1 · Cita guardada · misión creada', 'C2 · Detalle de cita · con su misión', 'C3 · Cita que ya pasó', 'C4 · Cita antigua sin misión', 'C5 · Cancelar una cita con misión', 'C6 · Modo gestión']],
  ['Modo gestión', 'misiones', ['Modo gestión · misión de Juan', 'Celebración · gestor', 'Inicio · misión completada por el gestor']],
];
/* ───────── módulo Agenda completo en la A + C (2026-11-29) ─────────
   La pestaña Calendario es la propuesta 15 (agendaux, «lo importante primero»), que reemplaza al Calendario del módulo 3;
   del módulo 3 quedan Citas, Medicamentos, Bienestar y sus formularios y detalles. El color de módulo en los íconos solo
   vuelve en el Calendario (agendaux), la única vista que mezcla módulos. */
const AC_AGENDA = [
  ['Calendario · hoy', 'agendaux', ['L1 · Hoy · al abrir', 'L2 · Hoy · después de tomar', 'L3 · Hoy · temprano, nada pendiente aún', 'L4 · Hoy · cita en un rato', 'L5 · Hoy · después de la cita', 'L6 · Hoy · cita de una misión en un rato', 'L7 · Hoy · lo importante es una misión', 'L8 · Hoy · tarea atrasada', 'L9 · Hoy · toma atrasada', 'L10 · Hoy · toma atrasada, hoja del «⋯»', 'L11 · Hoy · dos tomas a la vez', 'L12 · Hoy · «Hecho hoy» abierto', 'L13 · Hoy · todo al día']],
  ['Calendario · otros días', 'agendaux', ['L14 · Otros días · mes completo (desde el ícono)', 'L15 · Otros días · día futuro', 'L16 · Otros días · cita de una misión en la lista', 'L17 · Otros días · día pasado', 'L18 · Otros días · día sin nada']],
  ['Calendario · primer uso, estados y agregar', 'agendaux', ['L19 · Primer uso · agenda vacía', 'L20 · Cargando', 'L21 · Sin conexión', 'L22 · Gestionando a otra persona', 'L23 · Agregar («+»)', 'L24 · Teléfono chico']],
  ['Citas', 'agenda', ['Citas', 'Nueva cita', 'Nueva cita · más detalles', 'Detalle de cita', 'Detalle de cita · después de la hora', 'Nuevo profesional']],
  ['Medicamentos', 'agenda', ['Medicamentos', 'Registrar toma', 'Registrar toma · no la tomé', 'Nuevo medicamento', 'Detalle de medicamento', 'Detalle de ciclo']],
  ['Bienestar y tareas', 'agenda', ['Bienestar', 'Agregar a agenda', 'Nueva tarea', 'Detalle de tarea', 'Completar tarea']],
];
function acModule(id, title, lead, groups) {
  const n = groups.reduce((a, g) => a + g[2].length, 0);
  return `<section class="acmod" id="${id}">
    <h4>${title} <span>${n} pantallas</span></h4>
    <p>${lead}</p>
    ${groups.map(([t, m, names]) => `<div class="rowlbl">${t} · ${names.length}</div><div class="phones grid">${names.map(nm => `<div class="pv" data-mod="${m}">${pick(m, nm)}<div class="cap">${nm}</div></div>`).join('')}</div>`).join('')}
  </section>`;
}
const acModules = () =>
  acModule('ac-agenda', 'Módulo Agenda en A + C', 'Todas las pantallas móviles de la Agenda con el estilo A + C, sin mover nada de lugar. La pestaña Calendario es la propuesta «lo importante primero» (módulo 15), que reemplaza al Calendario del módulo 3; del módulo 3 quedan Citas, Medicamentos y Bienestar, con sus formularios y detalles. Solo en el Calendario, donde conviven módulos, el ícono lleva el color de su módulo.', AC_AGENDA) +
  acModule('ac-misiones', 'Módulo Misiones en A + C', 'Todas las pantallas móviles de misiones de los mockups v2 (módulos 4, 4b y 4c) con el estilo A + C, sin mover nada de lugar. Mismas reglas que arriba: Helu en los mensajes, el Latido en los botones que esperan al servidor y celebración sin confeti.', AC_MISSIONS);

/* ───────── render · direcciones ───────── */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function dirBlock(d) {
  const spec = d.spec ? `<div class="spec">${d.spec.map(([k, v]) => `<div><b>${k}</b>${v}</div>`).join('')}</div>` : '';
  const trade = d.trade ? `<div class="trade">${d.trade.map(([c, t, v]) => `<div class="${c}"><b>${t}.</b> ${v}</div>`).join('')}</div>` : '';
  const phones = SCREENS.concat(d.extra || []).map(([m, n, cap]) => `<div class="pv" data-mod="${m}">${pick(m, n)}<div class="cap">${cap}</div></div>`).join('');
  return `<article class="dirblock ${d.cls}" id="dir-${d.id}" data-dir="${d.id}">
    <header><div class="ttl"><div class="k">${d.k}</div><h3>${d.title}</h3><p>${d.thesis}</p><div class="swatches" style="margin-top:10px">${d.swatches.map(c => `<span style="background:${c}" title="${c}"></span>`).join('')}</div></div>${spec}</header>
    ${d.id === 'ac' ? '<div class="mocktog" role="group" aria-label="Mascota en los mockups"><span>Cara de los mensajes</span><button type="button" data-mk="prem" class="on">Helu</button><button type="button" data-mk="beat">Latido</button></div>' : ''}
    <div class="phones ${d.id === 'actual' ? 'actual' : ''}">${phones}</div>
    ${d.row2 ? `<div class="rowlbl">${d.row2.title}</div><div class="phones">${d.row2.screens.map(([m, n, cap]) => `<div class="pv" data-mod="${m}">${pick(m, n)}<div class="cap">${cap}</div></div>`).join('')}</div>` : ''}
    ${d.id === 'ac' ? acModules() : ''}
    ${trade}
  </article>`;
}

/* escala de los teléfonos: entran los 5 en el ancho disponible, nunca por debajo de 0,42 */
let userZoom = 0; // 0 = automático
function fitPhones() {
  document.querySelectorAll('.phones').forEach(row => {
    const gap = 20, n = row.classList.contains('grid') ? Math.min(5, row.children.length) : row.children.length; /* la grilla de Misiones se mide como una fila de 5 */
    const auto = Math.min(0.78, (row.clientWidth - gap * (n - 1) - 8) / (390 * n));
    const z = userZoom || Math.max(0.42, auto);
    row.querySelectorAll('.pv').forEach(pv => {
      const ph = pv.firstElementChild;
      ph.style.transform = `scale(${z})`;
      pv.style.width = Math.round(390 * z) + 'px';
      pv.style.height = Math.round(ph.offsetHeight * z) + 'px';
    });
  });
}

/* ───────── botón con Latido (concepto 2026-11-28: Helu habla en los mensajes; el Latido responde en los controles) ─────────
   La línea del latido reemplaza al spinner dentro del botón: late mientras el servidor trabaja y se dobla en ✓ al confirmar.
   El ancho del botón no cambia. Si falla, la línea se desvanece (nunca queda plana: en un electrocardiograma eso es grave). */
const SPIN = `<svg class="lb-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="12" cy="12" r="9" opacity=".25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>`;
const lbtn = (label, cls = '', icon = '', loading = 'Guardando…', done = 'Guardado', mode = 'beat', st = '') =>
  `<div class="btn ${cls} lb" data-loading="${loading}" data-done="${done}" data-mode="${mode}" style="${st}"><span class="lb-slot ${icon ? '' : 'empty'}">${icon ? `<span class="lb-ic">${icon}</span>` : ''}${mode === 'spin' ? `<span class="lb-line">${SPIN}</span><span class="lb-ok">${ic('check', 16, 'currentColor', 3)}</span>` : `<span class="mkw lvw lb-line" data-kind="line" data-s="idle" data-z="14"></span>`}</span><span class="lb-t">${label}</span></div>`;
/* reserva desde el inicio el ancho del texto más largo (normal, cargando, listo): el botón nunca salta ni corta el texto */
function lbFit(b) {
  if (!b || b.dataset.fit) return;
  const t = b.querySelector('.lb-t'), orig = t.textContent; let w = 0;
  b.classList.add('lb-measure');
  [orig, b.dataset.loading, b.dataset.done].forEach(x => { t.textContent = x; w = Math.max(w, b.offsetWidth); });
  t.textContent = orig; b.classList.remove('lb-measure');
  if (w) { b.style.minWidth = w + 'px'; b.dataset.fit = '1'; }
}
/* número de la racha con giro vertical, como un cuentakilómetros (el patrón de iOS para números):
   viejo y nuevo están apilados en una ventana del alto de una línea y suben juntos (260 ms), así nunca se enciman.
   dir = -1 hace el giro al revés (cuando la racha se revierte). Con movimiento reducido, cambia sin animación. */
function rollNum(el, txt, dir = 1) {
  const cur = el.dataset.cur || el.textContent.trim(), a = /^(\d+)(.*)$/.exec(cur), b = /^(\d+)(.*)$/.exec(txt);
  clearTimeout(el._rollT); el.dataset.cur = txt;
  if (!a || !b || a[1] === b[1] || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = txt; return; }
  const [first, second] = dir > 0 ? [a[1], b[1]] : [b[1], a[1]];
  el.innerHTML = `<span class="rolln"><span class="rcol ${dir > 0 ? 'up' : 'down'}"><span>${first}</span><span>${second}</span></span></span>${b[2]}`;
  /* la ventana arranca con el ancho del número viejo y llega al del nuevo junto con el giro: así «días» se desliza
     una sola vez, en el mismo tiempo, y no salta cuando el número vuelve a ser texto (p. ej. 9 → 10) */
  const win = el.firstChild, [s1, s2] = win.firstChild.children, wOld = (dir > 0 ? s1 : s2).getBoundingClientRect().width, wNew = (dir > 0 ? s2 : s1).getBoundingClientRect().width;   /* ancho exacto, sin redondear a píxel */
  win.style.width = wOld + 'px'; void win.offsetWidth; win.style.width = wNew + 'px';
  el._rollT = setTimeout(() => { el.textContent = txt; }, 300);
}
function lbSwap(el, txt) { el.style.opacity = 0; setTimeout(() => { el.textContent = txt; el.style.opacity = 1; }, 100); }
function playButton(b, fail = false) {
  if (!b || b._busy) return; b._busy = true; lbFit(b);
  const t = b.querySelector('.lb-t'), line = b.querySelector('.lvw.lb-line'), label = b.dataset.label || (b.dataset.label = t.textContent);
  b.style.width = b.offsetWidth + 'px';
  b.classList.add('lb-press');
  const at = (ms, fn) => setTimeout(fn, ms);
  if (b._onPress) b._onPress();
  at(110, () => { b.classList.remove('lb-press'); b.classList.add('lb-loading'); lbSwap(t, b.dataset.loading); if (line && window.setMk) setMk(line, 'think'); });
  at(1700, () => {
    if (fail) { b.classList.remove('lb-loading'); b.classList.add('lb-fail'); lbSwap(t, label); if (line && window.setMk) setMk(line, 'idle'); }
    else { b.classList.add('lb-done'); lbSwap(t, b.dataset.done); if (line && window.setMk) setMk(line, 'cele'); if (b._onDone) b._onDone(); }
  });
  at(fail ? 4200 : 3700, () => { b.classList.remove('lb-loading', 'lb-done', 'lb-fail'); lbSwap(t, label); if (line && window.setMk) setMk(line, 'idle'); b.style.width = ''; b._busy = false; if (b._onReset) b._onReset(); });
}

/* ───────── laboratorio de movimiento ───────── */
const DEMOS = [
  {
    id: 'press', title: 'Presionar un botón', q: '¿Me escuchó?',
    vars: { edge: ['Canto baja 3 px', 'actual · 100 / 150 ms'], scale: ['Escala 0,97 + −8 % brillo', '100 / 150 ms'], fade: ['Opacidad 0,78', '100 / 150 ms · sin mover'] },
    note: { edge: 'Depende del canto de 3 px: solo tiene sentido si se conserva ese estilo.', scale: 'Funciona sin canto y se lee como «se hundió». Es lo que hace iOS en celdas y la mayoría de apps premium.', fade: 'La más discreta. Suficiente para enlaces y botones fantasma; en el primario puede sentirse como «deshabilitado».' },
    stage: () => `<div class="col g10" style="margin-top:auto">${card(`<div class="h3">Metformina 850 mg</div><div class="sub">1:00 p. m. · 1 tableta con el almuerzo</div>`, '', 'gap:4px')}${btn('Tomar', 'ok block pressable', ic('check', 17, '#fff', 3))}${btn('Más tarde', 'sec block pressable')}</div>`,
    play(st) { const b = st.querySelectorAll('.pressable'); b[0].classList.add('pressing'); setTimeout(() => b[0].classList.remove('pressing'), 180); },
  },
  {
    id: 'detail', title: 'Entrar a un detalle', q: '¿Dónde estoy?',
    vars: { slide: ['Deslizar desde la derecha', 'actual · 350 / 220 ms'], rise: ['Fundido + subir 10 px', '280 / 180 ms'], zoom: ['Fundido + escala 0,97→1', '260 / 160 ms · la lista se aleja'] },
    note: { slide: 'La convención nativa de iOS y Android: la más clara para «bajé un nivel» y la que mejor acompaña el gesto de volver.', rise: 'Más suave y silenciosa. Pierde la pista de dirección; hay que confiar en la cabecera con «Volver».', zoom: 'Sensación de «abrir» la tarjeta. Elegante, pero cuesta más en Reanimated y marea a algunas personas si se abusa.' },
    stage: () => `<div class="layer list"><div class="h2" style="font-size:18px">Documentos</div>${card(row('sky', 'fileText', 'Orden médica · Resonancia', '28 oct · Orden', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}${card(row('sky', 'activity', 'Hemograma completo', '15 oct · Resultado', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}${card(row('sky', 'shield', 'Autorización N.º 48213', '30 oct', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}</div>
      <div class="layer detail"><div class="row g8"><div class="iconbtn" style="width:36px;height:36px">${ic('chevL', 18, 'currentColor', 2.4)}</div><div class="h3">Orden médica</div></div>${card(`${row('sky', 'fileText', 'Resonancia magnética de rodilla', 'Orden · 28 oct · Dr. Castillo')}<div class="divider"></div><div class="s">Rodilla derecha · Ortopedia · Vigente hasta el 28 ene</div>`)}${btn('Compartir', 'sec block', ic('share', 16, 'currentColor'))}</div>`,
    play(st) { st.classList.add('open'); setTimeout(() => { st.classList.remove('open'); st.classList.add('closing'); setTimeout(() => st.classList.remove('closing'), 400); }, 1500); },
  },
  {
    id: 'sheet', title: 'Hoja inferior', q: '¿Dónde estoy?',
    vars: { bounce: ['Resorte con rebote', 'actual · damping 18'], damped: ['Resorte amortiguado', '380 ms · sin rebote'], ease: ['Ease-out', '320 ms · sin resorte'] },
    note: { bounce: 'El rebote de 3 % es lo que hoy se siente «juguetón». Comunica energía, no calma.', damped: 'Sigue siendo física (frena al llegar) pero no pasa de largo. Es el estándar de iOS 17 y la opción recomendada.', ease: 'Una curva fija: predecible y barata. Un poco más «web»; va bien con la dirección Editorial.' },
    stage: () => `<div class="layer"><div class="h2" style="font-size:18px">Agenda</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', btn('Tomar', 'ok sm')), 'tight')}${card(row('well', 'heart', 'Check-in diario', 'Bienestar · 1 minuto'), 'tight')}</div><div class="ov"></div>
      <div class="sh"><div class="grab"></div><div class="row g10">${tile('am', 'pill', 20)}<div class="grow"><div class="ey">TOMA · 1:00 P. M.</div><div class="h3">Metformina 850 mg</div></div></div>${btn('Ya la tomé', 'ok block', ic('check', 17, '#fff', 3))}${btn('No la tomé', 'sec block')}</div>`,
    play(st) { st.classList.add('open'); setTimeout(() => { st.classList.remove('open'); st.classList.add('closing'); setTimeout(() => st.classList.remove('closing'), 300); }, 1700); },
  },
  {
    id: 'list', title: 'Lista al cargar', q: '¿Qué cambió?',
    vars: { stagger: ['Escalonado 40 ms por tarjeta', 'actual · máx. 6'], groups: ['Por grupos', 'cada grupo entra entero · 90 ms'], none: ['Sin escalonar', 'un fundido de 180 ms'] },
    note: { stagger: 'Las tarjetas «caen» una a una. Vistoso la primera vez, cansa a la décima y suma hasta 200 ms de espera.', groups: 'Respeta cómo se lee (grupos con nombre) y dura la mitad. Es lo que ya pide movimiento-interacciones.md §2.', none: 'La pantalla aparece lista. Es lo más rápido y lo que hacen Linear o Things: la confianza viene de no esperar.' },
    stage: () => `<div class="ey li">ESTA TARDE</div>${card(row('mis', 'route', 'Recoger fórmula', '5:00 p. m. · Tarea'), 'tight li')}<div class="ey li g2">CUANDO PUEDAS HOY</div>${card(row('well', 'heart', 'Check-in diario', 'Bienestar · 1 minuto'), 'tight li g2')}${card(row('mis', 'route', 'Preparar la resonancia', 'Misión · paso 2 de 4'), 'tight li g2')}`,
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); },
  },
  {
    id: 'take', title: '«Tomar» → «Tomado»', q: '¿Funcionó?',
    vars: { ft: ['Fundido cruzado + rebote del chip', 'actual · 100 + 250 ms spring'], draw: ['El ✓ se dibuja', '100 + 320 ms · trazo'], color: ['Solo cambia el color', '150 ms · fila en verde'], beat: ['Latido: carga y se vuelve ✓', 'A + C · ≈ 1,6 s con el servidor'] },
    note: { ft: 'El rebote (`ease-spring` 1,56) es la firma «gamificada» del sistema actual. Confirma con alegría; en un contexto clínico puede sobrar.', draw: 'El trazo que se dibuja es el gesto premium por excelencia (Apple Pay, Things). Mismo tiempo total, cero rebote.', color: 'Nada se mueve: la fila cambia de tinte y el texto pasa a «Tomado». Mínimo y suficiente; ideal con movimiento reducido.', beat: 'Concepto A + C: al tocar «Tomar», el botón se hunde, la línea del latido late adentro mientras el servidor guarda (en un botón chico ocupa el lugar del texto, para no ensanchar la fila) y, cuando confirma, la misma línea se dobla en ✓; después la fila pasa al chip «✓ Tomado». El ancho del botón no cambia. Es el Latido como respuesta del sistema, no como personaje.' },
    stage: (v) => v === 'beat' ? `<div class="h2" style="font-size:18px">Medicamentos de hoy</div>${card(`<div class="row">${tile('am', 'pill')}<div class="grow"><div class="t">Metformina 850 mg</div><div class="s">1:00 p. m. · 1 tableta</div></div>${lbtn('Tomar', 'ok sm', ic('check', 15, '#fff', 3), '', '')}</div>`, '', 'padding:16px 20px')}${card(row('am', 'pill', 'Atorvastatina 20 mg', '9:00 p. m. · 1 tableta', chip('Más tarde', 'gray')), 'tight')}` : `<div class="h2" style="font-size:18px">Medicamentos de hoy</div>${card(`<div class="row takeRow" style="border-radius:12px;margin:-6px;padding:6px">${tile('am', 'pill')}<div class="grow"><div class="t takeTitle">Metformina 850 mg</div><div class="s">1:00 p. m. · 1 tableta</div></div><div class="takeWrap"><div class="takeA">${btn('Tomar', 'ok sm', ic('check', 15, '#fff', 3))}</div><div class="takeB">${chip('Tomado', 'gr', `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`)}</div></div></div>`, '', 'padding:16px 20px')}${card(row('am', 'pill', 'Atorvastatina 20 mg', '9:00 p. m. · 1 tableta', chip('Más tarde', 'gray')), 'tight')}`,
    play(st) { const b = st.querySelector('.lb'); if (b) { playButton(b); return; } st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); setTimeout(() => st.classList.remove('open'), 1900); },
  },
  {
    id: 'cele', title: 'Misión completada', q: '¿Funcionó?',
    vars: { confetti: ['Confeti + mascota', 'actual · 1,2 s'], ring: ['Anillo se completa + ✓ + toast', '700 + 320 + 250 ms'], type: ['Tipográfica', '600 ms · fundido y línea'], helu: ['Helu celebra', 'A + C · un salto + ✓'] },
    note: { confetti: 'Alegre y claramente infantil: partículas de seis colores y la mascota saltando. Es lo que más choca con «profesional».', ring: 'El anillo verde (que ya existe en la misión) se cierra, el ✓ se dibuja y el toast cuenta el logro. Celebra con el propio dato de progreso.', type: 'Solo texto grande con una línea que se extiende. Muy sobrio; puede sentirse frío si la persona esperaba un «¡bien!».', helu: 'Concepto A + C: Helu es la cara de los mensajes, así que el cierre de una misión lo celebra ella: un solo salto, los brazos arriba, una sonrisa y el ✓ verde a su lado. Sin confeti.' },
    stage: (v) => {
      if (v === 'confetti') return `<div class="cele"><div style="position:absolute;inset:0">${conf(28, 300, 40, 11, 10)}</div>${mas(90, 'joy', true)}<div class="h2" style="font-size:20px">¡Misión completada!</div><div class="sub">Resonancia de rodilla · 4 de 4 pasos</div></div>`;
      if (v === 'helu') return `<div class="cele"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="118" style="width:104px;height:120px"></div><div class="h2" style="font-size:20px">Misión completada</div><div class="sub">Resonancia de rodilla · 4 de 4 pasos</div></div>`;
      if (v === 'ring') return `<div class="cele"><div style="position:relative;width:96px;height:96px"><svg width="96" height="96"><circle cx="48" cy="48" r="40" fill="none" stroke="var(--color-motivation-track,#E2E8F0)" stroke-width="7"/><circle class="ringfg" cx="48" cy="48" r="40" fill="none" stroke="var(--color-success-graphic)" stroke-width="7" stroke-linecap="round" stroke-dasharray="251.3 1000" transform="rotate(-90 48 48)"/></svg><svg class="celeCheck" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-success-fg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="position:absolute;left:28px;top:28px"><path d="M20 6 9 17l-5-5"/></svg></div><div class="h2" style="font-size:20px">Misión completada</div><div class="sub">Resonancia de rodilla · 4 de 4 pasos</div></div><div class="ctoast">${tile('gr', 'trophy', 16, '').replace('class="tile', 'style="width:30px;height:30px;border-radius:9px" class="tile')}<span>Sumaste 40 puntos · Nivel 4</span></div>`;
      return `<div class="cele"><div class="ey celeSub" style="margin-bottom:-4px">MISIÓN · RESONANCIA DE RODILLA</div><div class="h1 celeTitle" style="font-size:28px;max-width:240px">Completada</div><div class="celeRule" style="height:2px;background:var(--tx)"></div><div class="sub celeSub">4 de 4 pasos · 12 días</div></div>`;
    },
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); const w = st.querySelector('.lvw'); if (w && window.setMk) { setMk(w, 'idle'); setTimeout(() => setMk(w, 'cele'), 200); } },
  },
  {
    id: 'tab', title: 'Cambiar de pestaña', q: '¿Dónde estoy?',
    vars: { rise4: ['Subir 4 px + fundido', 'actual · 250 ms'], fade: ['Fundido puro', '150 ms'], xfade: ['Fundido cruzado + escala 0,995', '220 / 120 ms'] },
    note: { rise4: 'El pequeño salto hace visible el cambio. Correcto, pero cada toque en la barra «mueve» la pantalla.', fade: 'Lo que hace iOS en sus pestañas: casi instantáneo, nada se desplaza. La pestaña activa de la barra basta como señal.', xfade: 'Las dos vistas se cruzan con una escala imperceptible. Suave; cuidado con que no se encimen contenidos de alturas distintas.' },
    stage: () => `<div class="tabA"><div class="h2" style="font-size:18px">Agenda</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · Toma'), 'tight')}${card(row('mis', 'route', 'Recoger fórmula', '5:00 p. m. · Tarea'), 'tight')}</div><div class="tabB"><div class="h2" style="font-size:18px">Mochilas</div>${card(row('teal', 'backpack', 'Rodilla derecha', '6 documentos · compartida'), 'tight')}${card(row('teal', 'backpack', 'Chequeo anual', '3 documentos'), 'tight')}</div><div class="fakebar"><span></span><span class="tA on"></span><span style="width:34px;height:34px;border-radius:50%"></span><span class="tB"></span><span></span></div>`,
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); st.querySelector('.tA').classList.remove('on'); st.querySelector('.tB').classList.add('on'); setTimeout(() => { st.classList.remove('open'); st.querySelector('.tA').classList.add('on'); st.querySelector('.tB').classList.remove('on'); }, 1800); },
  },
  {
    id: 'streak', title: 'Racha · se suma el día', q: '¿Funcionó?',
    vars: { daily: ['Diaria', 'A + C · < 400 ms'], milestone: ['Hito (7 días)', 'A + C · animación completa'], fail: ['Si falla', 'vuelve atrás y avisa'], flame: ['Llama', 'actual'] },
    note: {
      daily: 'Umbral de Doherty y Von Restorff: al guardar el check-in la racha responde al instante (se guarda de fondo) con un solo gesto. El día de hoy se completa con ✓ en la semana (la señal principal: progreso visible, junto a lo que tocaste), el número sube con un giro vertical de 260 ms y el corazón da un solo latido. Todo termina antes de 400 ms.',
      milestone: 'Regla pico-final: la animación grande se reserva para los hitos (7 días, 30 días, un récord nuevo), así es un pico de verdad y no se vuelve rutina. Se comprime, late fuerte y suave, suelta un anillo con forma de corazón y partículas, y la línea se dibuja con un punto de luz; el número y la semana se actualizan al instante igual que en la diaria.',
      fail: 'Se ve el cambio al instante; si el servidor falla, el número vuelve con el giro al revés, el día se desmarca y se explica qué pasó y qué hacer. Nada queda en un estado falso.',
      flame: 'Lo de hoy: la llama naranja crece con rebote. Ley de Jakob: los juegos usan este gesto; la A + C lo cambia por el corazón y un gesto diario más sobrio.',
    },
    stage: (v) => { const ms = v === 'milestone', start = ms ? 6 : 12, done = ms ? 6 : 1;
      return `<div style="margin:auto 0;width:100%">${card(`<div class="row g16"><div style="width:56px;height:56px;border-radius:18px;background:var(--card-bg,#fff);border:1.5px solid var(--line);display:grid;place-items:center;flex:none">${v === 'flame' ? `<span class="stk-fl" style="display:grid">${flame(34)}</span>` : '<div class="mkw lvw" data-kind="heart" data-s="idle" data-z="40" style="width:40px;height:40px"></div>'}</div><div class="grow"><div class="stk-n" data-start="${start}" style="font:600 30px/1.1 Inter;letter-spacing:-.02em;font-variation-settings:'opsz' 32">${start} días</div><div class="sub">de racha cuidándote</div></div></div><div class="row between stk-wk">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => `<div class="col center g6" style="font:600 13px Inter;color:${i < done ? 'var(--tx)' : i === done ? 'var(--b)' : 'var(--tx2)'}"><div style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;${i < done ? 'background:var(--color-success-solid);border:2px solid var(--color-success-solid)' : i === done ? 'background:#fff;border:2px solid var(--b)' : 'background:#fff;border:1.5px solid var(--line)'}">${i < done ? ic('check', 14, '#fff', 3) : ''}</div>${d}</div>`).join('')}</div>${v === 'fail' ? '<div class="s lb-err" style="color:var(--color-danger-fg)">No se pudo guardar tu check-in. Revisa tu conexión e intenta de nuevo.</div>' : ''}`, '', 'gap:16px')}</div>`; },
    play(st) {
      const v = st.dataset.v, n = st.querySelector('.stk-n'), start = +n.dataset.start, today = st.querySelectorAll('.stk-wk > .col > div')[v === 'milestone' ? 6 : 1];
      const h = st.querySelector('.lvw'), fl = st.querySelector('.stk-fl'), err = st.querySelector('.lb-err');
      (st._t || []).forEach(clearTimeout); clearTimeout(n._rollT);
      n.textContent = start + ' días'; n.dataset.cur = n.textContent; today.classList.remove('wk-done'); if (err) err.classList.remove('on');
      const up = () => { today.classList.add('wk-done'); rollNum(n, (start + 1) + ' días'); };
      st._t = [setTimeout(() => {                                   /* «toque»: todo responde al mismo tiempo */
        up();
        if (h && window.setMk) setMk(h, v === 'milestone' ? 'cele' : 'say');
        if (fl) { fl.classList.remove('flamepop'); void fl.offsetWidth; fl.classList.add('flamepop'); }
      }, 250)];
      if (v === 'fail') st._t.push(setTimeout(() => { rollNum(n, start + ' días', -1); today.classList.remove('wk-done'); if (h && window.setMk) setMk(h, 'idle'); if (err) err.classList.add('on'); }, 1500));
    },
  },
  {
    id: 'button', title: 'Botón · carga y confirmación', q: '¿Me escuchó? ¿Funcionó?',
    vars: { latido: ['Latido', 'A + C · late y se vuelve ✓'], spinner: ['Spinner', 'actual · círculo que gira'], fail: ['Latido · si falla', 'la línea se desvanece'] },
    note: { latido: 'El Latido es la respuesta del sistema: dentro del botón primario va en blanco y en el secundario en azul, solo la línea, sin el círculo. Late mientras el servidor trabaja y se dobla en ✓ al confirmar. Solo en acciones que esperan al servidor (guardar, tomar, subir); el hundimiento del botón sigue siendo la respuesta a cualquier toque.', spinner: 'Lo que hay hoy: el spinner del sistema gira y, al terminar, el texto cambia. Correcto, pero genérico: no dice nada de Helu.', fail: 'Si el servidor falla, la línea no queda plana (en un electrocardiograma una línea plana es grave): se desvanece, el botón vuelve a su texto y el error se explica debajo, en el lugar donde se tocó.' },
    stage: (v) => `<div class="col g10" style="margin:auto 0;width:100%">${card(`<div class="h3">Nueva cita</div><div class="s">Control de odontología · Jue 5 nov · 10:00 a. m.</div>${lbtn('Guardar cita', 'block', '', 'Guardando…', 'Cita guardada', v === 'spinner' ? 'spin' : 'beat')}${lbtn('Subir documento', 'sec block', ic('upload', 16, 'currentColor', 2.2), 'Subiendo…', 'Documento subido', v === 'spinner' ? 'spin' : 'beat')}${v === 'fail' ? '<div class="s lb-err" style="color:var(--color-danger-fg)">No se pudo guardar. Revisa tu conexión e intenta de nuevo.</div>' : ''}`, '', 'gap:10px')}</div>`,
    play(st) { const bs = st.querySelectorAll('.lb'), fail = st.dataset.v === 'fail', err = st.querySelector('.lb-err'); if (err) { err.classList.remove('on'); setTimeout(() => err.classList.add('on'), 1800); setTimeout(() => err.classList.remove('on'), 4200); } bs.forEach((b, i) => setTimeout(() => playButton(b, fail), i * 450)); },
  },
  {
    id: 'mascot', title: 'Mascota · Helu', q: '¿Quién me habla?',
    vars: { idle: ['Reposo', 'respira · gestos cada 5–11 s'], think: ['Pensando', 'mira hacia arriba'], say: ['Mensaje', 'salto bajo · ≈ 0,6 s'], cele: ['Celebra', 'un salto + ✓'] },
    note: { idle: 'Helu es la cara de los mensajes. En reposo respira, parpadea y, cada tanto, mira a un lado o se inclina. Aparece en la bienvenida, en los vacíos y en el primer uso.', think: 'Mira hacia arriba y pone la boca recta: la IA está leyendo o Helu busca algo. En los botones, la espera la muestra el Latido, no Helu.', say: 'Un salto bajo, la boca apenas abierta y el mensaje entra al lado. Es el gesto de una recomendación o de una respuesta de la IA.', cele: 'Solo al completar una misión: un salto, los brazos arriba y el ✓ verde a su lado.' },
    stage: () => `<div class="col center" style="gap:14px;margin:auto"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="110" style="width:96px;height:112px"></div>${card(`<div class="row g8"><div class="ey" style="margin:0">Recomendación</div></div><div class="mmsg" style="font-size:14px">Sube la orden de la resonancia antes del jueves.</div>`, 'tight mmsgcard', 'width:250px;gap:4px')}</div>`,
    play(st) { const w = st.querySelector('.lvw'), v = st.dataset.v, msg = st.querySelector('.mmsgcard'); if (!w || !window.setMk) return; msg.classList.remove('on'); setMk(w, 'idle'); setTimeout(() => { setMk(w, v); if (v === 'say') msg.classList.add('on'); }, 200); if (v === 'say') setTimeout(() => setMk(w, 'idle'), 1600); },
  },
];

const labState = { dir: 'a', v: {} };
function demoCard(d) {
  const v = labState.v[d.id];
  return `<section class="demo" id="demo-${d.id}" data-demo="${d.id}">
    <div class="hd"><h3>${d.title}<span style="display:block;font:500 12px Inter;color:#64748B;margin-top:3px;letter-spacing:0">${d.q}</span></h3><button class="play" type="button">${ic('rotate', 14, 'currentColor', 2.4)}Reproducir</button></div>
    <div class="vars">${Object.entries(d.vars).map(([k, [l, t]]) => `<button type="button" data-v="${k}" class="${k === v ? 'on' : ''}">${l}<span class="tag">${t}</span></button>`).join('')}</div>
    <div class="stage" data-v="${v}">${d.stage(v)}</div>
    <div class="meta"><b>${d.vars[v][0]}.</b> ${d.note[v]}</div>
  </section>`;
}
function renderLab() {
  const d = DIRS.find(x => x.id === labState.dir);
  const lab = document.getElementById('labgrid');
  lab.className = 'lab ' + d.cls;
  lab.innerHTML = DEMOS.map(demoCard).join('');
  if (window.mountLive) mountLive(lab);
  lab.querySelectorAll('.lb').forEach(lbFit);
  // al entrar o cambiar de dirección, todas las demos se reproducen una vez (varias arrancan vacías hasta que se animan)
  setTimeout(() => lab.querySelectorAll('.demo').forEach(el => DEMOS.find(x => x.id === el.dataset.demo).play(el.querySelector('.stage'))), 250);
  lab.querySelectorAll('.demo').forEach(el => {
    const d = DEMOS.find(x => x.id === el.dataset.demo);
    const st = el.querySelector('.stage');
    el.querySelector('.play').addEventListener('click', () => d.play(st));
    el.querySelectorAll('.vars button').forEach(b => b.addEventListener('click', () => {
      labState.v[d.id] = b.dataset.v;
      el.outerHTML = demoCard(d);
      renderLabBind(d.id);
      const s2 = document.querySelector(`#demo-${d.id} .stage`);
      setTimeout(() => d.play(s2), 60);
    }));
  });
}
function renderLabBind(id) {
  const el = document.getElementById('demo-' + id);
  if (window.mountLive) mountLive(el);
  el.querySelectorAll('.lb').forEach(lbFit);
  const d = DEMOS.find(x => x.id === id);
  const st = el.querySelector('.stage');
  el.querySelector('.play').addEventListener('click', () => d.play(st));
  el.querySelectorAll('.vars button').forEach(b => b.addEventListener('click', () => {
    labState.v[d.id] = b.dataset.v;
    el.outerHTML = demoCard(d);
    renderLabBind(d.id);
    const s2 = document.querySelector(`#demo-${d.id} .stage`);
    setTimeout(() => d.play(s2), 60);
  }));
}
function setLabDir(id) {
  labState.dir = id;
  labState.v = { ...DIRS.find(x => x.id === id).motion };
  document.querySelectorAll('#labdir button').forEach(b => b.classList.toggle('on', b.dataset.dir === id));
  renderLab();
}

/* ───────── arranque ───────── */
function renderPremium() {
  document.getElementById('dirs').innerHTML = DIRS.map(dirBlock).join('');
  fitPhones();
  // las fuentes cambian el alto: volver a medir cuando carguen
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPhones);
  addEventListener('resize', fitPhones);
  document.querySelectorAll('#zoom button').forEach(b => b.addEventListener('click', () => {
    userZoom = +b.dataset.z || 0;
    document.querySelectorAll('#zoom button').forEach(x => x.classList.toggle('on', x === b));
    fitPhones();
  }));
  document.querySelectorAll('#labdir button').forEach(b => b.addEventListener('click', () => setLabDir(b.dataset.dir)));
  setLabDir('ac');
}
