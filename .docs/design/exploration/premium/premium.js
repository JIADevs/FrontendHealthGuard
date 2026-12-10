/* Helu · Sistema de diseño «Sereno preciso» (A + C), elegido el 2026-11-27.
   La página muestra el sistema (tokens, tipografía, forma, íconos, componentes, movimiento y accesibilidad), las pantallas
   reales de los mockups v2 con ese estilo (toma las pantallas por nombre del registro MODS, como wvariant() en kit.js),
   los módulos Agenda y Misiones completos, la mascota (Helu y el Latido) y el laboratorio de movimiento con lo elegido.
   Las direcciones A, B y C por separado, la referencia v2 y las variantes descartadas se borraron el 2026-11-29. */

/* ───────── pantallas A + C ───────── */
const pick = (modId, name) => {
  const m = MODS.find(x => x.id === modId);
  const s = m && m.mob.find(x => x.n === name);
  if (!s) throw new Error('No existe la pantalla ' + modId + ' › ' + name);
  return s.h;
};
const pickW = (modId, name) => {
  const m = MODS.find(x => x.id === modId);
  const s = m && m.web.find(x => x.n === name);
  if (!s) throw new Error('No existe la pantalla web ' + modId + ' › ' + name);
  return s.h;
};
/* «Check-in de hoy» se llama «¿Cómo te sientes hoy?» (2026-12-01): se renombra antes de armar las listas de pantallas */
MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => { if (sc.n === 'Check-in de hoy') sc.n = '¿Cómo te sientes hoy?'; }));
/* acciones al deslizar validadas (2026-12-02): las pantallas dejan de llamarse «Propuesta · …» */
{ const ren = { 'Propuesta · cita, deslizar a la izquierda': 'Cita · deslizar a la izquierda', 'Propuesta · medicamento, deslizar a la derecha': 'Medicamento · deslizar a la derecha', 'Propuesta · documento y mochila': 'Documento y mochila · deslizar' };
  MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => { if (ren[sc.n]) sc.n = ren[sc.n]; })); }
/* todas las pantallas web de un módulo, en el orden de los mockups v2 (2026-11-30) */
const webOf = modId => { const m = MODS.find(x => x.id === modId); return m ? m.web.map(x => x.n) : []; };
/* módulos Acceso, Inicio y Documentos completos en la A + C (2026-11-29): todas sus pantallas, agrupadas por flujo; las web desde el 2026-11-30 */
const AC_ACCESO = [
  ['Iniciar sesión y registrarse', 'acceso', ['Inicio de sesión', 'Registro', 'Error de inicio de sesión', 'Bienvenida (después del registro)']],
  ['Recuperar la contraseña', 'acceso', ['Recuperar contraseña', 'Revisa tu correo', 'Nueva contraseña']],
  ['Web', 'acceso', webOf('acceso'), 'web'],
];
const AC_INICIO = [
  ['El panel del día', 'inicio', ['Inicio', 'Inicio · primer uso', 'Inicio · todo al día']],
  ['Estado de ánimo y racha', 'inicio', ['¿Cómo te sientes hoy?', 'Racha sumada']],
  ['Tirar para actualizar', 'inicio', ['Inicio · actualizar · tirando', 'Inicio · actualizar · actualizando', 'Inicio · actualizar · listo', 'Inicio · actualizar · error']],
  ['Web', 'inicio', webOf('inicio'), 'web'],
];
const AC_DOCS = [
  ['Lista, detalle y filtros', 'docs', ['Documentos', 'Detalle de documento', 'Editar documento', 'Filtros']],
  ['Agregar un documento', 'docs', ['Agregar documento', 'Subir documento', 'Subir documento · subiendo', 'Resultado de examen virtual']],
  ['Escáner', 'docs', ['Escáner', 'Escáner · revisar páginas', 'Escáner · sin permiso de cámara']],
  ['Web', 'docs', webOf('docs'), 'web'],
];

/* caso de prueba (2026-11-29, pedido del usuario): la misma pantalla Bienestar con 20 estados de ánimo en un día, para ver cómo
   crece la barra. Se registra como una pantalla más del módulo Agenda; los datos los pone moodInMockups() (MOOD_WEEK_20). */
const CAP_MOOD20 = 'Bienestar · 20 estados de ánimo en un día';
{ const m = MODS.find(x => x.id === 'agenda'), b = m && m.mob.find(x => x.n === 'Bienestar'); if (b && !m.mob.some(x => x.n === CAP_MOOD20)) m.mob.push({ n: CAP_MOOD20, h: b.h, nt: '' }); }

/* L6 con la estructura de L7 (2026-12-01, pedido del usuario): cuando la barra fija del Calendario habla de un paso de misión,
   arriba va «MISIÓN · PASO 3 DE 4» (azul, como L7) y el cuándo va abajo, en la línea secundaria. El chip «Misión resonancia ·
   paso 3 de 4» se va porque repetía el eyebrow. Se ajusta acá, sobre el HTML registrado en MODS, sin tocar m12-agenda-foco.js. */
{
  const m = MODS.find(x => x.id === 'agendaux'), sc = m && m.mob.find(x => x.n === 'L6 · Hoy · cita de una misión en un rato');
  if (sc) {
    const h0 = sc.h;
    sc.h = sc.h
      .replace('<div class="ey" style="color:var(--color-feature-appointment-fg)">HOY · 7:30 A. M. · EN 1 HORA</div>', '<div class="ey" style="color:var(--color-brand-solid)">MISIÓN · PASO 3 DE 4</div>')
      .replace('>En ayunas · Clínica Central</div>', '>Hoy · 7:30 a. m. · En 1 hora</div>')
      .replace(/<div class="row" style="margin-top:-4px"><span class="chip c-b">(?:(?!<\/span>).)*Misión resonancia · paso 3 de 4<\/span><\/div>/, '');
    if (sc.h === h0 || /HOY · 7:30 A\. M\. · EN 1 HORA|Misión resonancia · paso 3 de 4/.test(sc.h)) console.warn('L6: la barra no cambió como se esperaba');
  }
}

/* L16 con la idea de L6 (2026-12-01, pedido del usuario): una cita que es parte de una misión dice arriba «MISIÓN · PASO 3 DE 4»
   (en gris, el eyebrow del sistema: el usuario no la quiere en azul), el nombre en el medio y abajo el cuándo y el tipo, como las demás filas. Antes la misión iba
   en la línea de abajo como texto azul en negrita («7:30 a. m. · Misión resonancia»). */
{
  const m = MODS.find(x => x.id === 'agendaux'), sc = m && m.mob.find(x => x.n === 'L16 · Otros días · cita de una misión en la lista');
  if (sc) {
    const h0 = sc.h;
    sc.h = sc.h.replace('<div class="grow"><div class="ell" style="font:600 16px/1.3 Inter;">Resonancia de rodilla</div><div class="ell" style="font:400 14px/1.4 Inter;color:var(--color-text-secondary)">7:30 a. m. · <span style="color:var(--color-brand-text);font-weight:700">Misión resonancia</span></div></div>',
      '<div class="grow"><div class="ey">Misión · paso 3 de 4</div><div class="ell" style="font:600 16px/1.3 Inter;margin-top:2px">Resonancia de rodilla</div><div class="ell" style="font:400 14px/1.4 Inter;color:var(--color-text-secondary)">7:30 a. m. · Cita · Clínica Central</div></div>');
    if (sc.h === h0) console.warn('L16: la fila de la cita no cambió');
  }
}
/* «Hecho hoy» cerrado (2026-12-01, pedido del usuario): con 1 cosa, el nombre y la hora («Losartán 50 mg · 7:00 a. m.»);
   con 2 o más, la cuenta por tipo en las palabras de la Agenda, en este orden: tomas · citas · tareas · pasos · estado de ánimo
   («2 tomas», «1 toma · 1 cita», «2 tomas · estado de ánimo»). Los nombres y las horas se ven al abrirlo (L12). Así el resumen
   nunca se corta con «…» y siempre dice qué tipo de cosa hiciste. Más tres pantallas de prueba sobre L7. */
const CAP_DONE_MIX = 'Prueba · Hecho hoy: una toma y una cita', CAP_DONE_APPTS = 'Prueba · Hecho hoy: dos citas', CAP_DONE_SIX = 'Prueba · Hecho hoy: seis cosas';
{
  const m = MODS.find(x => x.id === 'agendaux');
  if (m) {
    m.mob.forEach(sc => { sc.h = sc.h.replace('>Losartán · Metformina · Check-in</div>', '>2 tomas · estado de ánimo</div>').replace('>Losartán · Metformina</div>', '>2 tomas</div>'); });
    const base = m.mob.find(x => x.n === 'L7 · Hoy · lo importante es una misión');
    if (base && !m.mob.some(x => x.n === CAP_DONE_SIX)) {
      const h = base.h;
      m.mob.push({ n: CAP_DONE_MIX, h: h.replace('>2 tomas</div>', '>1 toma · 1 cita</div>'), nt: '' });
      m.mob.push({ n: CAP_DONE_APPTS, h: h.replace('>2 tomas</div>', '>2 citas</div>'), nt: '' });
      m.mob.push({ n: CAP_DONE_SIX, h: h.replace('Hecho hoy · 2</div>', 'Hecho hoy · 6</div>').replace('>2 tomas</div>', '>3 tomas · 2 citas · 1 tarea</div>')
        .replace('width:33%;background:var(--color-success-graphic)', 'width:60%;background:var(--color-success-graphic)').replace('>2 de 6 hoy<', '>6 de 10 hoy<'), nt: '' });
    }
  }
}

/* comentarios del 2026-12-01: en Misiones sobran «Ver la misión completa» (hoja del paso que se abre desde la lista) y
   «Explorar por mi cuenta» (primer uso). Se quitan del HTML registrado en MODS. */
{
  const m = MODS.find(x => x.id === 'misiones');
  const drop = (name, html) => { const sc = m && m.mob.find(x => x.n === name); if (!sc) return; const h0 = sc.h; sc.h = sc.h.replace(html, ''); if (sc.h === h0) console.warn('No se encontró el botón en ' + name); };
  drop('Misiones · paso desde la lista', '<div class="btn ghost block" style="">Ver la misión completa</div>');
  drop('Misiones · primer uso', '<div class="btn ghost block" style="">Explorar por mi cuenta</div>');
}
/* el ícono de una misión es siempre el de misión (route): los chips del tipo («Realizar un examen», «Conseguir un medicamento»…)
   y la línea «Misión: …» traían el ícono del tipo (latido, pastilla, calendario, corazón) */
const MISSION_TYPES = /^(Realizar un examen|Conseguir un medicamento|Asistir a una cita médica|Terminar una terapia)$/;
/* ícono principal con el color de su módulo (2026-12-01): muchas filas usan el tile gris («gray») con el ícono del módulo
   (la pastilla, el calendario, el documento…). Se reconoce el ícono por su dibujo y el trazo toma el color del módulo. Los
   íconos sin módulo (campana, ajustes, búsqueda, usuario, latido de un síntoma) quedan en gris. */
const MODULE_ICONS = { pill: 'medication', calendar: 'appointment', fileText: 'document', file: 'document', route: 'mission', backpack: 'backpack', heart: 'wellbeing' };
function moduleIconsInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const sig = n => { const t = document.createElement('div'); t.innerHTML = ic(n, 16, 'currentColor'); const e = t.querySelector('path,circle,rect'); return e ? e.outerHTML.replace(/\s+/g, ' ') : ''; };
  const map = Object.entries(MODULE_ICONS).map(([n, m]) => [sig(n), m]);
  root.querySelectorAll('.tile').forEach(t => {
    if (/\bt-(am|pk|em|sky|teal|vi|b|gr|red)\b/.test(t.className) || t.closest('.skel')) return;
    const svg = t.querySelector(':scope > svg'), first = svg && svg.querySelector('path,circle,rect'); if (!first) return;
    const hit = map.find(([d]) => d === first.outerHTML.replace(/\s+/g, ' ')); if (!hit) return;
    svg.setAttribute('stroke', `var(--color-feature-${hit[1]}-fg)`); t.dataset.mod = hit[1];
  });
}
function missionIconsInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const swap = (svg, color) => { const t = document.createElement('div'); t.innerHTML = ic('route', +svg.getAttribute('width') || 12, color, +svg.getAttribute('stroke-width') || 2); svg.replaceWith(t.firstElementChild); };
  root.querySelectorAll('.chip').forEach(c => { const svg = c.querySelector(':scope > svg'); if (svg && MISSION_TYPES.test(c.textContent.trim())) swap(svg, 'currentColor'); });
  root.querySelectorAll('.row').forEach(r => { const svg = r.querySelector(':scope > svg'); if (svg && r.children.length <= 2 && /^Misión: /.test(r.textContent.trim())) swap(svg, svg.getAttribute('stroke') || 'currentColor'); });
}

/* «Misiones sugeridas» · una a la vez (2026-12-03, elegida por el usuario entre tres alternativas). Antes cada sugerencia era
   una tarjeta azul con «Crear misión» y «Ahora no»: con 3 sugerencias, 6 botones iguales y ninguno mandaba (Hick, Von
   Restorff), y el fondo azul no era estado ni acción. Ahora la más reciente ocupa la tarjeta con su contexto (el documento
   que ya tiene) y una sola acción primaria; «1 de 3» marca el avance (gradiente de meta) y las demás esperan en «Después».
   Al crear o decir «Ahora no», pasa a la siguiente. Se reemplaza el HTML registrado en MODS, sin tocar m3-misiones.js;
   B (lista y hoja), C (elegir varias) y la versión de tarjetas azules se descartaron. */
const CAP_SUGG_OPEN = 'Misiones sugeridas · abrir una de «Después»';
{
  const m = MODS.find(x => x.id === 'misiones'), find = n => m && m.mob.find(x => x.n === n);
  const ey = t => `<div class="ey">${t}</div>`;
  const S = { /* origen, misión, tipo, lo que ya tiene (documento), línea de la fila en «Después» */
    med: ['DE TU CITA DE ORTOPEDIA · 6 NOV', 'Conseguir tu Ibuprofeno 400 mg', 'Conseguir un medicamento', 'Fórmula · Ibuprofeno 400 mg', 'La fórmula ya está en Documentos'],
    exam: ['DE TU CITA DE ORTOPEDIA · 6 NOV', 'Realizar tu resonancia de rodilla', 'Realizar un examen', 'Orden · Resonancia de rodilla', 'La orden ya está en Documentos'],
    cita: ['DE TU EXAMEN DE SANGRE · 2 NOV', 'Una cita para revisar tus resultados', 'Asistir a una cita médica', '', 'Para después de tu examen'],
  };
  const row = k => `<div class="row g10">${tile('gray', 'route')}<div class="grow"><div class="t">${S[k][1]}</div><div class="s">${S[k][4]}</div></div>${ic('chevR', 18, 'var(--color-text-muted)', 2)}</div>`;
  /* screen(enfocada, después, «n de m», arriba): una tarjeta con la sugerencia y su documento, una sola acción primaria */
  const screen = (k, rest, count, top = '') => { const [o, t, type, doc, docS] = S[k];
    return `${top}${mback('Misiones sugeridas', chip(count, 'gray'))}
    ${card(`${ey(o)}<div class="row g10">${tile('gray', 'route')}<div class="grow"><div class="h3">${t}</div><div class="s">${type}</div></div></div>
      ${doc ? `<div class="row g10">${tile('gray', 'fileText')}<div class="grow"><div class="t">${doc}</div><div class="s">${docS}</div></div>${ic('check', 16, 'var(--color-success-fg)', 3)}</div>` : ''}
      ${btn('Crear misión', 'block')}${btn('Ahora no', 'ghost block')}`, '', 'gap:12px')}
    ${rest.length ? ey('DESPUÉS') + card(rest.map(row).join(''), 'tight') : ''}
    ${hint('Ninguna es obligatoria. Si eliges «Ahora no», puedes deshacerlo.')}`; };
  const inner = screen('med', ['exam', 'cita'], '1 de 3');
  const sc = find('Misiones sugeridas');
  if (sc) sc.h = phone(inner, { tab: 'mas' }); else console.warn('No se encontró «Misiones sugeridas»');
  /* tocar una fila de «Después» abre una hoja de abajo hacia arriba (como «Más» y la hoja del paso), sin mover la tarjeta
     enfocada: la sugerencia con su documento, «Crear misión» como acción principal y «Eliminar sugerencia» con el estilo de
     peligro del sistema (borde y texto rojos, nunca relleno). Eliminar no pide confirmación: cierra la hoja, saca la fila de
     «Después» y muestra el toast «Sugerencia eliminada» con «Deshacer» (MASTER §7). «Crear misión» sigue a la hoja de creación. */
  const later = k => { const [o, t, type, doc, docS] = S[k];
    return sheet(`${sheetHead('gray', 'route', o, t)}<div class="sub">${type}</div>
      ${doc ? card(`<div class="row g10">${tile('gray', 'fileText')}<div class="grow"><div class="t">${doc}</div><div class="s">${docS}</div></div>${ic('check', 16, 'var(--color-success-fg)', 3)}</div>`, 'tight') : ''}
      ${btn('Crear misión', 'block')}${btn('Eliminar sugerencia', 'danger block')}`); };
  if (sc && !find(CAP_SUGG_OPEN)) m.mob.splice(m.mob.indexOf(sc) + 1, 0, { n: CAP_SUGG_OPEN, h: phone(inner, { tab: 'mas', over: later('exam') }), nt: '' });
  /* «Crear misión» abre la misma hoja de antes (RF-57), ahora sobre la pantalla nueva */
  const sh = find('Crear misión desde una sugerencia'), at = sh ? sh.h.indexOf('<div class="overlay"></div>') : -1;
  if (at > 0) sh.h = phone(inner, { tab: 'mas', over: sh.h.slice(at, sh.h.lastIndexOf('</div>')) });
  else console.warn('No se encontró la hoja de «Crear misión desde una sugerencia»');
  /* «Ahora no»: pasa a la siguiente, con el toast «Deshacer» de 5 s (MASTER §7) */
  const dz = find('Sugerencia descartada · deshacer');
  if (dz) dz.h = phone(screen('exam', ['cita'], '1 de 2', toast('Sugerencia descartada', 'gray', 'x', 'Deshacer')), { tab: 'mas' });
  else console.warn('No se encontró «Sugerencia descartada · deshacer»');
}

/* comentarios del 2026-12-05: «Configuración» pierde la nota «Los cambios se guardan al instante.» (Helu explicaba algo que
   se ve solo) y en «¿Descartar los cambios?» «Seguir editando» es secundario: la opción segura va con borde, como
   «Mantener misión» en los demás diálogos, y el único botón con relleno es el rojo de «Descartar». */
{
  MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => {
    if (sc.n === 'Configuración' && sc.h.includes('Los cambios se guardan al instante.')) { const h0 = sc.h; sc.h = sc.h.replace(/<div class="hint">(?:(?!<div class="hint">).)*?Los cambios se guardan al instante\.<\/span><\/div>/s, ''); if (sc.h === h0) console.warn('Configuración: no se encontró la nota'); }
    if (sc.n === '¿Descartar los cambios?') { const h0 = sc.h; sc.h = sc.h.replace(/<div class="btn ([^"]*)" style="">Seguir editando<\/div>/g, (_, k) => `<div class="btn sec ${k}" style="">Seguir editando</div>`); if (sc.h === h0) console.warn('Descartar: no se encontró «Seguir editando»'); }
  }));
}

/* estándar de errores (2026-12-05): las notas de «Tirar para actualizar» describían el texto en rojo; ahora el rojo va solo en el «!» */
MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => {
  if (sc.nt && sc.nt.includes('«No pudimos actualizar» en rojo')) sc.nt = sc.nt.replace('ícono de alerta y «No pudimos actualizar» en rojo', '«!» rojo y «No pudimos actualizar» en texto oscuro').replace('«No pudimos actualizar» en rojo', '«No pudimos actualizar» con el «!» rojo');
}));

/* ───────── módulo Misiones completo en la A + C (2026-11-29) ─────────
   Todas las pantallas de misiones de los mockups (módulos 4, 4b y 4c), agrupadas por flujo. Tratamientos y las web se suman el 2026-11-30. */
const AC_MISSIONS = [
  ['Lista de misiones', 'misiones', ['Misiones', 'Misiones · Completadas', 'Misiones · paso desde la lista', 'Misiones · ningún paso con fecha', 'Misiones · muchas sugerencias', 'Misiones · con una pausada', 'Misiones · primer uso', 'Misiones · sin misiones en curso', 'Misiones sugeridas', CAP_SUGG_OPEN]],
  ['Misión de examen: detalle, pasos y cierre', 'misiones', ['Detalle de misión', 'Paso 1 · Autorizar y programar', 'Paso 2 · Prepararte', 'Paso 3 · Realizar el examen', 'Paso 4 · Obtener resultados', 'Paso que no aplica', 'Paso ya completado', 'Paso desbloqueado', 'Celebración', 'Seguimiento posterior', 'Nueva misión · después', 'Misión completada · detalle']],
  ['Hoja de paso «Autorización» (4b)', 'misiones-paso', ['Autorización · sin documento', 'Autorización · con el documento', 'Autorización · paso omitido']],
  ['Misión de cita', 'misiones', ['Misión de cita · detalle', 'Cita · ¿Pudiste asistir?', 'Cita · No pude asistir', 'Paso final · Guardar documentos', 'Seguimiento de cita · ¿algo más?']],
  ['Misión de medicamento', 'misiones', ['Misión de medicamento · detalle', 'Medicamento · ¿Lo recibiste?', 'Medicamento · Recepción parcial', 'Primer medicamento · ¿lo tienes?']],
  ['Misión de terapia', 'misiones', ['Misión de terapia', 'Sesiones · próxima agendada', 'Sesiones · ¿Asististe?', 'Sesiones · Programar #11', 'Cantidad de sesiones', 'Sesiones · ¿Terminaste?', 'Sesiones · tus sesiones']],
  ['Opciones, pausa, historial y apoyo', 'misiones', ['Opciones de la misión', '¿Cancelar la misión?', 'Misión pausada', 'Historial de la misión', 'Compartir documentos de la misión', 'Paso con tarea de apoyo', 'Nuevo recordatorio del paso']],
  ['Crear una misión', 'misiones', ['Crear misión desde una sugerencia', 'Sugerencia descartada · deshacer']],
  ['Misiones desde documentos y citas (4c)', 'sugerencias', ['D1 · Subir documento · orden', 'D2 · Orden guardada · elegir el tipo', 'D2b · Orden sin subtipo · elegir', 'D3 · Crear misión desde el documento', 'D4 · Autorización guardada', 'D5 · Ya hay una misión parecida', 'D5b · Varias misiones parecidas', 'D6 · Misión creada', 'C1 · Cita guardada · misión creada', 'C2 · Detalle de cita · con su misión', 'C3 · Cita que ya pasó', 'C4 · Cita antigua sin misión', 'C5 · Cancelar una cita con misión', 'C6 · Modo gestión']],
  ['Modo gestión', 'misiones', ['Modo gestión · misión de Juan', 'Celebración · gestor', 'Inicio · misión completada por el gestor']],
  ['Tratamientos', 'misiones', ['Tratamientos', 'Nuevo tratamiento', 'Detalle de tratamiento']],
  ['Web', 'misiones', webOf('misiones'), 'web'],
];
/* ───────── el resto de los mockups v2 en la A + C (2026-11-30): todas sus pantallas, móviles y web ───────── */
const AC_MOCHILAS = [
  ['Mochilas', 'mochilas', ['Mochilas', 'Detalle de mochila', 'Nueva mochila', 'Agregar documentos', 'Editar mochila']],
  ['Web', 'mochilas', webOf('mochilas'), 'web'],
];
const AC_COMPARTIR = [
  ['Crear un enlace', 'compartir', ['Elegir documentos', 'Configurar enlace', 'Enlace listo · QR']],
  ['Compartidos y vista pública', 'compartir', ['Compartidos', 'Detalle compartido', 'Vista pública (móvil)', 'Vista pública · enlace vencido']],
  ['Web', 'compartir', webOf('compartir'), 'web'],
];
const AC_DEPENDIENTES = [
  ['Dependientes', 'dependientes', ['Dependientes', 'Invitar', 'Modo gestión (Inicio de Juan)']],
  ['Web', 'dependientes', webOf('dependientes'), 'web'],
];
const AC_CUENTA = [
  ['Cuenta', 'cuenta', ['Más', 'Perfil', 'Mi plan', 'Configuración', 'Ayuda y contacto']],
  ['Notificaciones', 'cuenta', ['Notificaciones', 'Notificaciones · vacío']],
  ['Web', 'cuenta', webOf('cuenta'), 'web'],
];
const AC_ESTADOS = [
  ['Confirmaciones y deshacer', 'estados', ['¿Cancelar la cita?', 'Documento eliminado · deshacer', '¿Revocar acceso?', '¿Revocar delegación?', '¿Finalizar ciclo?', '¿Cerrar sesión?', '¿Eliminar tu cuenta?']],
  ['Formularios', 'estados', ['Formulario con errores', '¿Descartar los cambios?', 'Borrador recuperado', 'No se pudo guardar']],
  ['Carga, conexión y errores', 'estados', ['Cargando', 'Sin conexión', 'Error al cargar', 'Cita no encontrada']],
  ['Web', 'estados', webOf('estados').filter(n => !/vacío|sin resultados/.test(n)), 'web'], /* los vacíos web van en «Estados vacíos» */
];
const AC_CARGA = [
  ['Esqueletos', 'carga', ['Inicio · cargando', 'Detalle de cita · cargando', 'Documentos · cargando', 'Detalle de documento · cargando', 'Mochilas · cargando', 'Detalle de mochila · cargando', 'Detalle de misión · cargando']],
  ['Web', 'carga', webOf('carga'), 'web'],
];
const AC_VACIOS = [
  ['Inicio, Agenda y Misiones', 'vacios', ['Inicio · primer uso', 'Inicio · todo al día', 'Citas · vacío', 'Medicamentos · vacío', 'Medicamentos · todo tomado hoy', 'Misiones · todas completadas', 'Tratamiento · recién creado']],
  ['Documentos y búsqueda', 'vacios', ['Documentos · vacío', 'Documentos · filtro sin resultados', 'Documentos · filtro sin resultados (un filtro)', 'Búsqueda sin resultados', 'Búsqueda · buscando', 'Búsqueda · sin resultados por el filtro']],
  ['Agenda · un día sin nada', 'agendaux', ['Calendario · día sin nada']],
  ['Bienestar, tratamientos y dependientes', 'estados', ['Bienestar · vacío', 'Tratamientos · vacío', 'Dependientes · vacío']],
  ['Mochilas, compartidos, gestión y avisos', 'vacios', ['Mochilas · vacío', 'Mochila · sin documentos', 'Agregar documentos · sin documentos', 'Compartidos · vacío', 'Modo gestión · Juan sin documentos', 'Notificaciones · al día']],
  ['Web', 'vacios', webOf('vacios'), 'web'],
  ['Web · módulo 10', 'estados', webOf('estados').filter(n => /vacío|sin resultados/.test(n) && !['Mochilas · vacío', 'Búsqueda sin resultados'].includes(n)), 'web'], /* Mochilas y Búsqueda ya están en la web del módulo 12 */
];
const AC_SELECTORES = [   /* 2026-12-02: solo las elegidas; las «A» (como está hoy) y las alternativas se borraron a pedido del usuario */
  ['Tipo de documento', 'selectores', ['1B · Tipo · hoja con íconos y ayuda · elegida']],
  ['Subtipo', 'selectores', ['2C · Subtipo · chips con ícono · elegida']],
  ['Especialidad y profesional', 'selectores', ['3B3 · Especialidad · repetir con tu profesional · elegida', '3C · Profesional · selector con creación · elegida']],
];
const AC_DESLIZAR = [
  ['Listas: cita, medicamento, documento y mochila', 'deslizar', ['Mapa de acciones', 'Cita · deslizar a la izquierda', 'Medicamento · deslizar a la derecha', 'Documento y mochila · deslizar', '«Más» · Cita', '«Más» · Medicamento', '«Más» · Documento', '«Más» · Mochila']],
  ['Descubrir el gesto', 'deslizar', ['D1 · Asomo la primera vez', 'D2 · Mantener presionado']],
  ['Compartidos', 'deslizar', ['Mapa · Calendario y Compartidos', 'Compartidos · enlace activo', '«Más» · Enlace compartido']],
];
/* ───────── módulo Agenda completo en la A + C (2026-11-29) ─────────
   La pestaña Calendario es la propuesta 15 (agendaux, «lo importante primero»), que reemplaza al Calendario del módulo 3;
   del módulo 3 quedan Citas, Medicamentos, Bienestar y sus formularios y detalles. El color de módulo en los íconos solo
   vuelve en el Calendario (agendaux), la única vista que mezcla módulos. */
const AC_AGENDA = [
  ['Calendario · hoy', 'agendaux', ['L1 · Hoy · al abrir', 'L2 · Hoy · después de tomar', 'L3 · Hoy · temprano, nada pendiente aún', 'L4 · Hoy · cita en un rato', 'L5 · Hoy · después de la cita', 'L6 · Hoy · cita de una misión en un rato', 'L7 · Hoy · lo importante es una misión', 'L8 · Hoy · tarea atrasada', 'L9 · Hoy · toma atrasada', 'L10 · Hoy · toma atrasada, hoja del «⋯»', 'L11 · Hoy · dos tomas a la vez', 'L12 · Hoy · «Hecho hoy» abierto', 'L13 · Hoy · todo al día']],
  ['Calendario · pruebas del resumen «Hecho hoy»', 'agendaux', [CAP_DONE_MIX, CAP_DONE_APPTS, CAP_DONE_SIX]],
  ['Calendario · otros días', 'agendaux', ['L14 · Otros días · mes completo (desde el ícono)', 'L15 · Otros días · día futuro', 'L16 · Otros días · cita de una misión en la lista', 'L17 · Otros días · día pasado']],
  ['Calendario · primer uso, estados y agregar', 'agendaux', ['L19 · Primer uso · agenda vacía', 'L20 · Cargando', 'L21 · Sin conexión', 'L22 · Gestionando a otra persona', 'L23 · Agregar («+»)', 'L24 · Teléfono chico']],
  ['Citas', 'agenda', ['Citas', 'Nueva cita', 'Nueva cita · más detalles', 'Detalle de cita', 'Detalle de cita · después de la hora', 'Nuevo profesional']],
  ['Medicamentos', 'agenda', ['Medicamentos', 'Registrar toma', 'Registrar toma · no la tomé', 'Nuevo medicamento', 'Detalle de medicamento', 'Detalle de ciclo']],
  ['Bienestar y tareas', 'agenda', ['Bienestar', CAP_MOOD20, 'Nueva tarea', 'Detalle de tarea', 'Completar tarea']],
  ['Web', 'agenda', webOf('agenda').filter(n => n !== 'Calendario'), 'web'], /* el Calendario web es el del módulo 3: lo reemplaza la propuesta 15, que no tiene web */
];
function acModule(id, title, lead, groups) {
  groups = groups.filter(g => g[2].length);
  const n = groups.reduce((a, g) => a + g[2].length, 0), many = groups.length > 1;
  return `<section class="acmod" id="${id}" data-sub="${title}">
    <h4>${title} <span>${n} ${n === 1 ? 'pantalla' : 'pantallas'}</span></h4>
    <p>${lead}</p>
    ${groups.map(([t, m, names, kind], i) => `${many ? `<div class="rowlbl" id="${id}-${i + 1}" data-sub3="${t}">${t} · ${names.length}</div>` : ''}${kind === 'web'
      ? `<div class="webs">${names.map(nm => `<div class="wv" data-mod="${m}">${pickW(m, nm)}<div class="cap">${nm}</div></div>`).join('')}</div>`
      : `<div class="phones grid">${names.map(nm => `<div class="pv" data-mod="${m}"${EMPTY_SCREENS[m + '|' + nm] ? ` data-empty="${EMPTY_SCREENS[m + '|' + nm]}"` : ''}>${pick(m, nm)}<div class="cap">${nm}</div></div>`).join('')}</div>`}`).join('')}
  </section>`;
}
/* pantallas por módulo, en el orden de la barra de pestañas y del flujo: Acceso → Inicio → Agenda → Misiones → Documentos */
const acModules = () =>
  acModule('scr-acceso', 'Acceso', 'Todas las pantallas de Acceso, móviles y web: iniciar sesión, registrarse, el error, la bienvenida y la recuperación de la contraseña. El logo «Helu» va en el azul de la mascota, Helu saluda y «Iniciar sesión» lleva el Latido.', AC_ACCESO) +
  acModule('scr-inicio', 'Inicio', 'Todas las pantallas de Inicio, móviles y web: el panel del día, el primer uso, «¿Cómo te sientes hoy?» y la racha, y «Tirar para actualizar». La racha usa el corazón azul: «Cuéntanos cómo estás» suma el día con la racha optimista; en «Racha sumada» y «Todo al día» el día ya está marcado. Helu saluda y celebra.', AC_INICIO) +
  acModule('ac-agenda', 'Agenda', 'Todas las pantallas de la Agenda, móviles y web. La pestaña Calendario es la propuesta «lo importante primero» (módulo 15), que reemplaza al Calendario del módulo 3; del módulo 3 quedan Citas, Medicamentos y Bienestar, con sus formularios y detalles. Como en toda la app, el ícono principal lleva el color de su módulo.', AC_AGENDA) +
  acModule('ac-misiones', 'Misiones', 'Todas las pantallas de misiones y tratamientos de los mockups v2 (módulos 4, 4b y 4c), móviles y web. Helu en los mensajes, el Latido en los botones que esperan al servidor y celebración sin confeti.', AC_MISSIONS) +
  acModule('scr-docs', 'Documentos', 'Todas las pantallas de Documentos, móviles y web: la lista, el detalle, editar, los filtros, agregar y subir un documento y el escáner. Sin permiso de cámara, Helu piensa y explica qué hacer.', AC_DOCS) +
  acModule('scr-mochilas', 'Mochilas', 'Grupos de documentos que la persona arma para llevar o compartir: la lista, el detalle, crear, agregar documentos y editar.', AC_MOCHILAS) +
  acModule('scr-compartir', 'Compartir', 'Crear un enlace con documentos elegidos, configurarlo, el QR, los compartidos y la vista pública que abre quien recibe el enlace.', AC_COMPARTIR) +
  acModule('scr-dependientes', 'Dependientes', 'Cuidado delegado: las personas que gestionas, invitar y el modo gestión.', AC_DEPENDIENTES) +
  acModule('scr-cuenta', 'Cuenta', 'El menú «Más», el perfil, el plan, la configuración, la ayuda y las notificaciones.', AC_CUENTA) +
  acModule('scr-estados', 'Confirmaciones y errores', 'Los estados transversales del módulo 10 que no son vacíos: confirmaciones de borrado y revocación, deshacer, formularios con errores y borradores, carga, sin conexión y errores. Los vacíos están todos en «Estados vacíos».', AC_ESTADOS) +
  acModule('scr-carga', 'Estados de carga', 'Esqueletos del módulo 11: cada uno se genera de la misma pantalla real, con la forma del contenido.', AC_CARGA) +
  acModule('scr-vacios', 'Estados vacíos', 'Todos los vacíos de la app en un solo lugar (2026-12-01): la propuesta del módulo 12 más Bienestar, Tratamientos y Dependientes, del módulo 10, que no tenían otra versión. Siguen la definición de Sistema › Estados vacíos y el checklist de vacíos de las leyes de UX: nunca en blanco, una sola acción, un ejemplo de lo que va a aparecer, un «sin resultados» que ayuda y el «todo listo» como buena noticia.', AC_VACIOS) +
  acModule('scr-selectores', 'Selectores de formulario', 'Los selectores elegidos para tipo, subtipo, especialidad y profesional: 1B para el tipo (confirmado por el usuario el 2026-12-02), 2C para el subtipo, 3B3 para la especialidad y 3C para el profesional.', AC_SELECTORES) +
  acModule('scr-deslizar', 'Acciones al deslizar', 'Las acciones al deslizar en las listas (citas, medicamentos, documentos y mochilas) y en los compartidos, validadas por el usuario el 2026-12-02: la acción principal a un lado, «Más» al otro y lo destructivo solo dentro de «Más».', AC_DESLIZAR);

/* ───────── render · pantallas A + C ───────── */
function acBlock() {
  return `<article class="dirblock dir-a dir-ac" id="dir-ac" data-dir="ac">
    ${acModules()}
  </article>`;
}

/* ───────── sistema de diseño A + C ─────────
   En el Calendario (agendaux) el trazo del ícono va en línea con var(--color-feature-*-fg), no por la clase del tile: la excepción se dibuja igual.
   Los contrastes se calculan en la página (WCAG 2.x) a partir del mismo hex que se muestra: no se escriben a mano. */
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const n2 = v => v.toFixed(2).replace('.', ',');
/* [hex, token, uso, fondo para medir, mínimo (4,5 texto · 3 gráfico · 0 sin medir)] */
const DS_COLORS = [
  ['Neutros', 'Casi todo es gris: la superficie no compite con el contenido. Fondo gris frío y tarjetas blancas.', [
    ['#F4F5F7', 'color-bg', 'Fondo de pantalla'],
    ['#FFFFFF', 'color-surface', 'Tarjeta, hoja, campo y barra de pestañas'],
    ['#F2F4F7', 'color-surface-muted', 'Tiles, chips y segmentado'],
    ['#E4E7EC', 'color-border', 'Bordes, divisores y días futuros de la racha'],
    ['#D0D5DD', 'nuevo · border-input', 'Borde del campo'],
    ['#858D9D', 'nuevo · border-button', 'Borde del botón blanco (secundario y de texto), 2026-12-01', '#FFFFFF', 3],
    ['#101828', 'color-text-primary', 'Títulos y texto', '#FFFFFF', 4.5],
    ['#344054', 'nuevo · text-label', 'Etiquetas de campo y texto del botón secundario', '#FFFFFF', 4.5],
    ['#475467', 'color-text-on-muted', 'Íconos sin módulo (navegación, ajustes, búsqueda) y texto de chips, sobre #F2F4F7', '#F2F4F7', 4.5],
    ['#667085', 'color-text-secondary', 'Subtítulos, metadatos y pestañas inactivas', '#FFFFFF', 4.5],
  ]],
  ['Acción y marca', 'Un solo color de acción. El azul de Helu es de la marca, no de la acción.', [
    ['#1D4ED8', 'color-brand-solid', 'Único color de acción: botón primario (también «Tomar»), enlaces, pestaña activa, nodo actual, interruptor encendido y foco', '#FFFFFF', 4.5],
    ['#EEF3FF', 'color-brand-tint', 'Fondo de selección y de pista'],
    ['#2A55C4', 'nuevo · brand-helu', 'Logo «Helu» y cuerpo de Helu', '#FFFFFF', 4.5],
    ['linear-gradient(#6C93E6,#2A55C4,#18378C)', 'nuevo · helu-volume', 'Volumen de Helu y del corazón de la racha (#6C93E6 → #2A55C4 → #18378C)'],
  ]],
  ['Estado', 'En texto y fondos, el color dice qué pasó y siempre va con un ícono o un texto; el color de módulo va solo en el trazo de los íconos (abajo). Rojo solo para error, eliminar y el * de un campo obligatorio (y la escala de ánimo, abajo). El verde es estado, nunca acción: no hay botón verde.', [
    ['#079455', 'color-success-solid', 'Días hechos de la racha y otros gráficos de éxito, con ✓ blanco (gráfico: pide 3:1)', '#FFFFFF', 3],
    ['#067647', 'color-success-fg', 'Texto de estado («✓ Tomado», «Hecho») sobre #ECFDF3', '#ECFDF3', 4.5],
    ['#ECFDF3', 'color-success-bg', 'Fondo de chip y tile de éxito'],
    ['#17B26A', 'color-success-graphic', 'Anillo de la misión y barra de progreso', '#FFFFFF', 3],
    ['#B54708', 'color-warning-fg', 'Atrasado: texto y punto, sobre #FFFAEB', '#FFFAEB', 4.5],
    ['#B91C1C', 'color-danger-fg', 'Texto de error, enlace «Eliminar» y el * de un campo obligatorio', '#FFFFFF', 4.5],
    ['#DC2626', 'color-danger-solid', 'Borde de un campo con error', '#FFFFFF', 3],
    ['#5925DC', 'IA', 'Solo el chip «IA», sobre #F4F3FF', '#F4F3FF', 4.5],
  ]],
  ['Escala de ánimo · Bienestar', 'Excepción decidida el 2026-11-29: en «¿Cómo te sientes hoy?» y el Bienestar, el ánimo va de rojo a verde. Va en la banderita que sostiene Helu, en las cajitas del gráfico (una por estado de ánimo) y en la leyenda; Helu sigue en su azul. El valor también lo dicen la postura de Helu, la cantidad de cajitas y el texto.', [
    ['#D92D20', 'Muy mal', 'Banderita de Helu, cajita del gráfico y leyenda', '#FFFFFF', 3],
    ['#F38744', 'Mal', 'Banderita, cajita y leyenda', '#FFFFFF', 3],
    ['#FAC515', 'Regular', 'Banderita, cajita y leyenda', '#FFFFFF', 3],
    ['#66C61C', 'Bien', 'Banderita, cajita y leyenda', '#FFFFFF', 3],
    ['#079455', 'Excelente', 'Banderita, cajita y leyenda (el verde de éxito)', '#FFFFFF', 3],
  ]],
  ['Color de módulo · trazo de los íconos principales', 'Decisión del 2026-12-01 (antes, solo en el Calendario): en toda la app, el ícono principal de una fila o tarjeta (cita, toma, documento, misión, mochila, tratamiento, bienestar) lleva el color de su módulo en el trazo. El tile sigue gris, sin bordes ni tintes, y el texto, los chips de atributo y los fondos no llevan color de módulo.', [
    ['#B54708', 'Medicamentos', 'Trazo del ícono, sobre el tile #F2F4F7', '#F2F4F7', 3],
    ['#C11574', 'Citas', 'Trazo del ícono', '#F2F4F7', 3],
    ['#067647', 'Bienestar', 'Trazo del ícono', '#F2F4F7', 3],
    ['#1D4ED8', 'Misiones', 'Trazo del ícono', '#F2F4F7', 3],
    ['#026AA2', 'Documentos', 'Trazo del ícono', '#F2F4F7', 3],
    ['#0E7090', 'Mochilas', 'Trazo del ícono', '#F2F4F7', 3],
    ['#6941C6', 'Tratamientos', 'Trazo del ícono (el violeta del tratamiento, como en los mockups v2; el chip «IA» usa #5925DC)', '#F2F4F7', 3],
  ]],
];
function swatch([hex, tok, use, on, need]) {
  const solid = hex[0] === '#', r = solid && on ? contrast(hex, on) : 0, ok = r >= need;
  const m = need ? `<span class="dsm ${ok ? 'ok' : 'no'}" data-ratio="${r.toFixed(2)}" data-need="${need}">${n2(r)}:1 ${ok ? '✓' : '✗'} <small>mín. ${String(need).replace('.', ',')}${on !== '#FFFFFF' ? ' · sobre ' + on : ''}</small></span>` : '';
  return `<div class="dssw"><span class="chipc" style="background:${hex}"></span><div><b>${tok}</b><code>${solid ? hex : 'degradado'}</code><p>${use}</p>${m}</div></div>`;
}
/* [muestra, especificación, uso, estilo] */
const DS_TYPE = [
  ['display', '13 días', 'Display 600 · 32', 'Racha y números grandes', "font:600 32px/1.05 Inter;font-variation-settings:'opsz' 32;letter-spacing:-.025em"],
  ['display', 'Agenda', 'Display 600 · 28', 'Título de pantalla (pestaña)', "font:600 28px/1.1 Inter;font-variation-settings:'opsz' 32;letter-spacing:-.02em"],
  ['display', 'Resonancia de rodilla', 'Display 600 · 24', 'Título de un detalle (el nombre del objeto) y de una hoja', "font:600 24px/1.15 Inter;font-variation-settings:'opsz' 32;letter-spacing:-.02em"],
  ['display', 'Jueves 5 de noviembre', 'Display 600 · 21', 'Fecha del día en la Agenda', "font:600 21px/1.2 Inter;font-variation-settings:'opsz' 32;letter-spacing:-.015em"],
  ['text', 'Medicamentos de hoy', 'Inter 600 · 18', 'Título de sección y etiqueta de la cabecera', 'font:600 18px/1.3 Inter;letter-spacing:-.02em'],
  ['text', 'Próxima cita', 'Inter 600 · 16', 'Título de tarjeta', 'font:600 16px/1.3 Inter;letter-spacing:-.01em'],
  ['text', 'Metformina 850 mg', 'Inter 500 · 16', 'Nombre de ítem: filas, pasos, la barra «Ahora»', 'font:500 16px/1.35 Inter'],
  ['text', 'Sube la orden de la resonancia antes del jueves.', 'Inter 400 · 15', 'Cuerpo, subtítulos y campos (interlineado 1,5)', 'font:400 15px/1.5 Inter'],
  ['text', 'Guardar cita', 'Inter 600 · 15', 'Botones y enlaces', 'font:600 15px/1.3 Inter;color:#1D4ED8'],
  ['text', '1:00 p. m. · 1 tableta', 'Inter 500 · 13', 'Metadatos, chips, contadores y etiquetas cortas (cifras tabulares)', 'font:500 13px/1.4 Inter;color:#667085;font-variant-numeric:tabular-nums'],
  ['text', 'ESTA TARDE', 'Inter 600 · 11 · +0,07 em', 'Eyebrow, en mayúsculas', 'font:600 11px/1.3 Inter;letter-spacing:.07em;color:#667085'],
  ['text', 'Agenda', 'Inter 500 · 11', 'Etiqueta de pestaña', 'font:500 11px/1.3 Inter;color:#667085'],
];
const DS_RADII = [['Tarjeta', 20], ['Tarjeta compacta', 18], ['Hoja inferior', 24, '24px 24px 0 0'], ['Modal', 20], ['FAB', 18], ['Tile grande', 16], ['Botón', 14], ['Botón chico', 12], ['Campo', 12], ['Tile', 12], ['Segmentado', 12], ['Selector', 10], ['Chip', 999]];
const DS_ELEV = [
  ['Tarjeta', 'Borde 1 px al 6 % y sombra suave en lugar del canto de 3 px.', 'border:1px solid rgba(16,24,40,.06);box-shadow:0 1px 2px rgba(16,24,40,.04),0 12px 32px -22px rgba(16,24,40,.22)', 'border: 1px rgba(16,24,40,.06) · 0 1 2 rgba(16,24,40,.04), 0 12 32 −22 rgba(16,24,40,.22)'],
  ['Barra de acción fija', 'Línea arriba y una sombra hacia el contenido.', 'box-shadow:0 -1px 0 #E4E7EC,0 -16px 40px -24px rgba(16,24,40,.25)', '0 −1 0 border · 0 −16 40 −24 rgba(16,24,40,.25)'],
  ['Aviso (toast)', 'Flota sobre todo; sin canto.', 'border:1px solid #E4E7EC;box-shadow:0 10px 30px -12px rgba(16,24,40,.3)', '0 10 30 −12 rgba(16,24,40,.3)'],
  ['FAB', 'La única sombra con color: es la acción.', 'background:#1D4ED8;box-shadow:0 10px 24px -10px rgba(29,78,216,.6)', '0 10 24 −10 rgba(29,78,216,.6)'],
];
const DS_MOTION = [
  ['Presionar', 'Escala 0,97 y −8 % de brillo', '100 ms al bajar · 150 ms al soltar', '¿Me escuchó?'],
  ['Tocar una tarjeta, fila o ícono', 'Tarjeta a 0,98; fila: solo cambia el fondo; botón de ícono a 0,94 con fondo gris', '100 ms al bajar · 150 ms al soltar', '¿Me escuchó?'],
  ['Elegir una opción', 'Chip: el ícono se vuelve ✓ y pasa a azul, mismo ancho. Radio: el punto crece desde el centro', '150 ms · ✓ dibujado en 180 ms', '¿Me escuchó?'],
  ['Interruptor', 'La perilla se estira al apoyar y se desliza; el fondo pasa a azul', '200 ms', '¿Me escuchó?'],
  ['Casilla', 'Se llena de azul y el ✓ se dibuja de un trazo', '120 ms + 180 ms', '¿Me escuchó?'],
  ['Campo · foco', 'Borde azul y halo de 4 px que crece desde el borde', '150 ms', '¿Dónde estoy?'],
  ['Campo · error', 'Borde rojo; el mensaje abre su lugar y entra con fundido, sin sacudida. Se va apenas se corrige', '150 ms · sale en 100 ms', '¿Qué pasó?'],
  ['Entrar a un detalle', 'Fundido y sube 10 px', '280 ms · sale en 180 ms', '¿Dónde estoy?'],
  ['Esqueleto', 'Forma gris del contenido con un pulso suave, uno solo para toda la pantalla. Solo si la espera pasa de 200 ms; si aparece, dura al menos 400 ms', 'pulso de 1,6 s', '¿Ya viene?'],
  ['Contenido que llega', 'Fundido cruzado desde el esqueleto, sin desplazarse. Con datos guardados no hay esqueleto: lo nuevo abre su lugar arriba y entra resaltado', '150 ms', '¿Qué cambió?'],
  ['Espera larga', 'A los 10 s, debajo del esqueleto: «Esto está tardando más de lo normal» y «Reintentar»', 'entra en 150 ms', '¿Qué pasa?'],
  ['Subir un documento', 'Barra determinada con el porcentaje en la tarjeta del archivo y en el botón fijo («Subiendo 70 %…»); debajo, en violeta, lo que viene. Si falla, la barra pasa a rojo y ofrece «Reintentar»', '200 ms por tramo', '¿Cuánto falta?'],
  ['La IA lee el documento', 'El destello del aviso violeta respira; después el banner abre su lugar, los campos se llenan uno por uno con su marca «IA» y el botón se habilita', '80 ms por campo · máx. 6', '¿Qué está haciendo?'],
  ['Buscar y filtrar', 'Los resultados de antes se atenúan al 50 % y el Latido late en el buscador; los que salen se desvanecen y su lugar se cierra', '150 ms · salen en 100 ms', '¿Me escuchó?'],
  ['Tirar para actualizar', 'La píldora dice cuándo se actualizó; al soltar, el Latido late y se dobla en ✓', '1 s visible · vuelve en 250 ms', '¿Funcionó?'],
  ['Volver', 'Con ‹: lo inverso de entrar, se desvanece y baja 10 px. Con el gesto de borde la pantalla sigue al dedo; al soltar pasada la mitad termina, antes vuelve a su lugar', '180 ms · al soltar 250 ms (200 si vuelve)', '¿Dónde estoy?'],
  ['Hoja inferior', 'Resorte amortiguado, sin rebote', '380 ms · cubic-bezier(.18,.9,.25,1)', '¿Dónde estoy?'],
  ['Formulario de creación', 'Sube desde abajo y cubre la pantalla, sin rebote; se cierra hacia abajo. Con cambios, primero «¿Descartar los cambios?» (0,96 → 1 con fundido)', '350 ms · cierra en 250 ms · diálogo 200 / 150 ms', '¿Dónde estoy?'],
  ['Pestañas internas (segmentado)', 'El indicador se desliza; el contenido hace un fundido cruzado y sube 4 px. Nada se desliza de lado ni hay dos listas encimadas', '250 ms · sale en 100 ms', '¿Dónde estoy?'],
  ['Modal web', 'Fondo a 50 % con fundido; el modal crece de 0,96 a 1 con fundido. Esc, ×, «Cancelar» o clic afuera lo cierran y el foco vuelve al botón que lo abrió', '250 ms · cierra en 150 ms', '¿Dónde estoy?'],
  ['Entrar o salir del modo gestión', 'Fundido cruzado del contenido; el botón de Inicio pasa a las iniciales con el borde de color del dependiente, que queda fijo mientras dure. Sin banner', '100 + 250 ms', '¿De quién es esto?'],
  ['Arrastrar una hoja', 'Sigue al dedo después de 8 px y el fondo se aclara. Al soltar, más del 30 % de su alto o más de 800 px/s la cierran; si no, vuelve con el resorte de la hoja. Hacia arriba se resiste: un cuarto del dedo, hasta 16 px', '380 ms al volver · 220 ms al cerrar', '¿Lo muevo yo?'],
  ['Deslizar una tarjeta', 'Sigue al dedo 1:1 con los paneles debajo. Pasada la mitad de los paneles queda abierta; pasado el 60 % del ancho la acción del extremo se estira (sin rebote) y se aplica cuando la tarjeta volvió. La velocidad solo abre. El lado sin acción se resiste hasta 24 px', '250 ms abrir · 180 ms cerrar · 150 ms estirar', '¿Qué pasa si suelto?'],
  ['Descubrir el deslizamiento', 'La primera vez, la primera tarjeta asoma 44 px con el color de la acción y vuelve; Helu explica el gesto. Una sola vez', '350 ms', '¿Qué puedo hacer aquí?'],
  ['Lista al cargar', 'Por grupos: cada grupo entra entero', '280 ms · +90 ms por grupo', '¿Qué cambió?'],
  ['Cambiar de pestaña', 'Fundido puro, nada se desplaza', '150 ms', '¿Dónde estoy?'],
  ['Botón que espera al servidor', 'Se hunde; el Latido late y se dobla en ✓. El ancho no cambia', 'según el servidor', '¿Funcionó?'],
  ['«Tomar» → «Tomado»', 'Latido en el botón chico (solo la línea) y después el chip «✓ Tomado»', '≈ 1,6 s con el servidor', '¿Funcionó?'],
  ['Racha diaria', 'Optimista: ✓ del día, el número gira y el corazón late una vez', '< 400 ms (≈ 300 medidos)', '¿Funcionó?'],
  ['Hito de racha (7, 30 días o récord)', 'Animación completa del corazón: anticipación, latido doble, anillo y partículas', '≈ 1 s', '¿Funcionó?'],
  ['Misión completada', 'Helu celebra: un salto y el ✓ verde. Sin confeti', '≈ 0,8 s', '¿Funcionó?'],
  ['Aviso', 'Entra desde arriba y frena sin rebote; sale hacia arriba. Uno a la vez', '300 ms · 4 s (5 s con acción) · sale en 180 ms', '¿Funcionó?'],
  ['Guardado en su lista', 'Se abre su lugar y la fila entra con fondo azul claro que se desvanece', '250 ms · resalte 0,3 + 1,2 s', '¿Qué cambió?'],
  ['Quitar con «Deshacer»', 'Se desvanece, su lugar se cierra y entra el aviso; «Deshacer» la devuelve resaltada', '150 + 200 ms · 5 s para deshacer', '¿Qué cambió?'],
  ['Paso de misión completado', 'Al tocar: el nodo se achica, pasa a verde y el ✓ se dibuja; el riel se llena hasta el siguiente y ese nodo se enciende (crece y aparece su halo). El contador gira y la barra avanza. Sin rebote', '✓ 180 ms · riel 700 ms · nodo 250 ms', '¿Funcionó? ¿Qué sigue?'],
  ['Paso que no aplica', 'Como completar, pero el nodo queda gris con guion y dice «No aplica»; nada es rojo', 'igual que completar', '¿Qué cambió?'],
  ['Paso bloqueado', 'El nodo hace un gesto de «todavía no»: 4 px a cada lado, dos veces y cada vez menos, sin rebote ni rojo. Solo el nodo; el aviso dice qué completar antes. Con movimiento reducido, quieto', '320 ms · aviso 4 s', '¿Qué pasó?'],
  ['Anillos y barras de progreso', 'Crecen desde 0 solo la primera vez que se abre la pantalla. Cuando la persona avanza, llegan al valor nuevo y el número gira; al refrescar cambian sin animar', '600 ms', '¿Cuánto falta?'],
  ['Primeros pasos completos', 'El anillo se cierra; la tarjeta se queda 1,2 s, se desvanece y su lugar se cierra. Sin confeti', '600 ms · 1,2 s · 150 + 200 ms', '¿Qué sigue?'],
  ['Error de red', 'El Latido del botón se desvanece, el aviso rojo abre su lugar arriba y entra con fundido, sin sacudida; el botón pasa a «Reintentar» y lo escrito se conserva', '200 ms · fundido 150 ms', '¿Qué pasó?'],
  ['Reintento que funciona', 'El mismo aviso pasa a éxito con un fundido cruzado de color, ícono y texto; el Latido se dobla en ✓. A los 3 s el aviso se va y su lugar se cierra', '100 + 150 ms · se va a los 3 s', '¿Funcionó?'],
  ['Acción optimista que falla', 'Lo tocado vuelve a su estado anterior con fundido cruzado y el aviso cambia a la causa con «Reintentar», que se queda hasta que se toque', '100 + 150 ms', '¿Qué pasó?'],
  ['Sin conexión', 'El aviso oscuro abre su lugar arriba y los datos marcan «Guardado 8:40 a. m.»; al volver la conexión pasa a éxito como el reintento', '200 ms · se va a los 3 s', '¿Qué pasa?'],
  ['Error al cargar', 'El mensaje va en el lugar del contenido; al reintentar sale con fundido, entra el esqueleto y después el contenido. Si vuelve a fallar, el mensaje regresa con fundido y sube 4 px, dice «Sigue sin cargar» y «Reintentar» sigue ahí', '100 ms · fundido cruzado 150 ms', '¿Qué pasó?'],
  ['Borrador recuperado', 'El aviso se desvanece y su lugar se cierra; la pantalla baja al último campo editado y su borde se resalta. El teclado no se abre solo', '150 + 200 ms · resalte 1,2 s', '¿Dónde quedé?'],
  ['Tirar para actualizar · falla', 'El Latido se desvanece y la píldora pasa al «!» rojo con «No pudimos actualizar»; los datos de antes no se mueven', '2,5 s visible', '¿Qué pasó?'],
];
const DS_A11Y = [
  ['Contraste', 'Texto ≥ 4,5:1; texto grande (≥ 24 px, o ≥ 19 px en 600), íconos y gráficos ≥ 3:1. Las cifras de la paleta se miden en esta página.'],
  ['Objetivo táctil', '≥ 44 × 44 px visibles en todo control (botón chico, chip de opción, segmentado, botón de ícono, enlace) y 8 px de separación, también en web.'],
  ['Foco', 'Anillo visible de 4 px en el azul de acción en campos y controles. Ningún control lo pierde.'],
  ['Solo ícono', 'Campana, más, cerrar y filtros llevan etiqueta accesible. Los íconos decorativos se ocultan del lector.'],
  ['No solo color', 'Todo estado lleva ícono o texto: «✓ Tomado», «Atrasado», el ✓ del día de la racha, el nodo de la misión.'],
  ['Texto del sistema', 'Soporta Dynamic Type y la escala de Android hasta 130 % sin cortar contenido; los botones crecen en alto, no se cortan.'],
  ['Movimiento reducido', 'Con «Reducir movimiento» todo cambia al instante: Helu y el Latido quedan quietos y la racha cambia sin giro.'],
  ['Errores', 'Junto al campo o al botón que se tocó, en rojo con texto que dice qué pasó y qué hacer, y anunciados al lector.'],
];
/* ───────── estados vacíos (definidos el 2026-12-01, pedido del usuario) ─────────
   Cinco tipos. Todos usan las piezas del sistema: Helu (una por pantalla, 104 px de alto) solo donde Helu tiene algo que decir,
   título 18/600, texto 15/400 gris centrado, un solo botón primario y la voz de Helu (tuteo, plural: «te avisamos»). */
const EMPTY_HELU = 104; // alto de Helu en un estado vacío de pantalla completa (dentro de 60–130 en reposo y 36–110 al pensar)
const DS_EMPTY = [
  ['modulo', 'Módulo sin nada', 'Primer uso de una sección (todavía no hay citas, medicamentos, documentos, mochilas…) o un día de la Agenda sin nada.', 'Reposo', '«Aún no tienes citas»', 'Qué gana la persona, en la voz de Helu: «Agrega tu próxima cita y te recordamos antes de que llegue.»', 'Primario con la acción de crear, con las mismas palabras que en el resto de la app («Agregar cita»). Debajo, la tarjeta «Así se verá» con el chip «Ejemplo» (punteada, sobre gris). Opcional: un secundario («Escanear con la cámara»). Donde la persona no crea nada (los avisos), un secundario para ajustarlo.', 'Checklist 97–99 (nunca en blanco, una acción, un ejemplo) · Hick y von Restorff: un solo primario'],
  ['sinresultados', 'Sin resultados', 'Una búsqueda o un filtro no encuentra nada.', 'Pensando', '«No encontramos «radio» en Fórmulas»', 'Dónde se buscó y qué hay fuera del filtro: «Hay 1 documento con «radio» en otros tipos.»', 'Primario que amplía la búsqueda («Quitar el filtro «2025»», «Buscar en todos los documentos»). Si hay coincidencias cercanas, se muestran debajo; si la palabra parece mal escrita, «¿Quisiste decir…?».', 'Checklist 100 (corregir la palabra, ampliar el filtro, mostrar relacionados) · Postel: aceptar «electrocardigrama»'],
  ['aldia', 'Al día', 'No queda nada pendiente: todo se hizo o se completó.', 'Mensaje', '«Estás al día», «¡Completaste todas tus misiones!»', 'Lo que pasó y lo que sigue: «Mañana a las 7:00 a. m. sigue Losartán.»', 'Ninguno o un secundario. Sin confeti: Helu celebra solo una misión confirmada.', 'Checklist 101 («todo listo» como buena noticia) · pico y final · gradiente de meta: decir lo que sigue'],
  ['permiso', 'Sin permiso', 'Falta un permiso del teléfono (cámara, notificaciones).', 'Pensando', '«Necesitamos tu cámara»', 'Para qué y por cuánto tiempo: «Solo la usamos mientras escaneas.»', 'Primario que lleva a la solución («Abrir ajustes») y secundario con otro camino («Subir un archivo en su lugar»).', 'Errores 102–103 (en palabras simples, decir cómo se arregla) · Tesler: la app ofrece el otro camino'],
  ['seccion', 'Sección vacía', 'Una parte de una pantalla que sí tiene contenido: una mochila sin documentos, una sección de un tratamiento.', 'Sin Helu', '«Esta mochila está vacía»', 'Qué va a aparecer ahí: «Agrega lo que vas a llevar.»', 'Secundario, o primario si es la única acción de la pantalla. Ícono del módulo en su tile (con el color de su módulo) o tarjeta con borde punteado.', 'Proximidad y región común: el vacío queda dentro de su tarjeta · un Helu por pantalla'],
];
const EMPTY_SCREENS = Object.fromEntries([
  ...['Bienestar · vacío', 'Tratamientos · vacío', 'Dependientes · vacío'].map(n => ['estados|' + n, 'modulo']),
  ...['Citas · vacío', 'Medicamentos · vacío', 'Documentos · vacío', 'Mochilas · vacío', 'Agregar documentos · sin documentos', 'Compartidos · vacío', 'Modo gestión · Juan sin documentos'].map(n => ['vacios|' + n, 'modulo']),
  ['agendaux|L19 · Primer uso · agenda vacía', 'modulo'], ['misiones|Misiones · sin misiones en curso', 'modulo'], ['cuenta|Notificaciones · vacío', 'modulo'],
  ...['Documentos · filtro sin resultados', 'Documentos · filtro sin resultados (un filtro)', 'Búsqueda sin resultados', 'Búsqueda · sin resultados por el filtro'].map(n => ['vacios|' + n, 'sinresultados']),
  ['vacios|Misiones · todas completadas', 'aldia'], ['vacios|Medicamentos · todo tomado hoy', 'aldia'], ['vacios|Notificaciones · al día', 'aldia'],
  ['docs|Escáner · sin permiso de cámara', 'permiso'],
  ['agendaux|Calendario · día sin nada', 'modulo'], ['vacios|Mochila · sin documentos', 'seccion'], ['vacios|Tratamiento · recién creado', 'seccion'],
]);
const EMPTY_POSE = { modulo: 'idle', sinresultados: 'think', aldia: 'say', permiso: 'think' };
const emptyTypeOf = pv => pv && EMPTY_SCREENS[pv.dataset.mod + '|' + (pv.querySelector('.cap') || {}).textContent];
/* modo gestión (2026-12-01, pedido del usuario): la app dice que estás gestionando la cuenta de otra persona con el ícono de
   Inicio de la barra de pestañas, que muestra sus iniciales con un borde violeta (como en L22 y «Modo gestión · misión de Juan»),
   no con una tarjeta «Gestionando a Juan Pérez». Se quita esa tarjeta, el ícono de Inicio pasa a «JP» con el borde, y en C6 se
   arregla el ícono, que salía como «undefined». */
{
  const JP_TAB = '<span class="tw" style="border:3px solid #7C3AED;box-shadow:0 4px 8px color-mix(in srgb,#7C3AED 40%,transparent)"><span style="font:700 13px Inter;color:#fff">JP</span></span>';
  const get = (mod, name) => { const m = MODS.find(x => x.id === mod); return m && m.mob.find(x => x.n === name); };
  const jpTab = sc => { sc.h = sc.h.replace(/(<div class="tab center[^"]*">)<span class="tw"[^>]*>(?:(?!<span class="tl">)[\s\S])*?<\/span>(<span class="tl">Inicio<\/span>)/, '$1' + JP_TAB + '$2'); };
  const noBanner = sc => { sc.h = sc.h.replace(/<div class="banner" style="background:(?:#7C3AED|var\(--color-feature-ai-fg\));color:#fff;border-bottom:3px solid #5B21B6">[\s\S]*?Volver a mi cuenta<\/div><\/div>/, ''); };
  const jsd = get('vacios', 'Modo gestión · Juan sin documentos');
  if (jsd) { noBanner(jsd); jpTab(jsd); jsd.h = jsd.h.replace('</svg>Subir el primer documento de Juan</div>', '</svg>Subir el primer documento</div>'); }
  const dep = get('dependientes', 'Modo gestión (Inicio de Juan)');
  if (dep) noBanner(dep);
  const c6 = get('sugerencias', 'C6 · Modo gestión');
  if (c6) jpTab(c6);
}
/* «Así se verá» (checklist de vacíos de las leyes de UX, 99: mostrar un ejemplo de lo que va a aparecer) en los tres vacíos que
   vienen del módulo 10, con la misma pieza que usa la propuesta del módulo 12: eyebrow, chip «Ejemplo» y tarjeta punteada */
{
  const ex = row => `<div class="col g8"><div class="row g8"><div class="ey grow" style="color:var(--color-text-secondary)">ASÍ SE VERÁ</div><span class="chip c-gray">Ejemplo</span></div><div class="card tight" style="border:1.5px dashed var(--color-border);box-shadow:none;background:var(--color-surface-muted)">${row}</div></div>`;
  const r = (tileHtml, t, sub, end = '') => `<div class="row">${tileHtml}<div class="grow"><div class="t clamp2">${t}</div><div class="s clamp2">${sub}</div></div>${end}</div>`;
  const add = (name, html) => { const m = MODS.find(x => x.id === 'estados'), sc = m && m.mob.find(x => x.n === name); if (!sc) return; const i = sc.h.lastIndexOf('<nav class="tabbar">'); if (i < 0 || sc.h.includes('ASÍ SE VERÁ')) return; sc.h = sc.h.slice(0, i) + html + sc.h.slice(i); };
  add('Bienestar · vacío', ex(r(`<div class="tile t-em">${ic('heart', 19, 'currentColor', 2.2)}</div>`, 'Bien', 'Hoy · 8:12 a. m. · Dormí bien')));
  add('Tratamientos · vacío', ex(r(`<div class="tile t-vi">${ic('activity', 19, 'currentColor', 2.2)}</div>`, 'Rodilla derecha', 'Desde 10 oct · 1 misión · 2 medicamentos')));
  add('Dependientes · vacío', ex(r(`<div class="avatar" style="width:40px;height:40px;background:var(--color-surface-muted);color:#344054;font-size:13px">JP</div>`, 'Juan Pérez', 'Dependiente · gestionas sus citas y medicamentos')));
}
/* textos y botones de los vacíos llevados a la regla (sobre el HTML registrado en MODS, sin tocar los módulos de los mockups) */
{
  const fix = (mod, name, pairs) => { const m = MODS.find(x => x.id === mod), sc = m && m.mob.find(x => x.n === name); if (!sc) return console.warn('Vacío no encontrado: ' + mod + ' › ' + name); pairs.forEach(([a, b]) => { if (!sc.h.includes(a)) console.warn('No está «' + a + '» en ' + name); sc.h = sc.h.split(a).join(b); }); };
  fix('estados', 'Bienestar · vacío', [['class="btn fire block"', 'class="btn block"']]);
  fix('estados', 'Tratamientos · vacío', [['>Todavía no tienes tratamientos<', '>Aún no tienes tratamientos<']]);
  fix('estados', 'Dependientes · vacío', [['>Nadie gestiona tu cuenta todavía<', '>Aún nadie gestiona tu cuenta<']]);
  fix('vacios', 'Compartidos · vacío', [['>No has compartido nada<', '>Aún no has compartido nada<']]);
  fix('misiones', 'Misiones · sin misiones en curso', [['>No tienes misiones en curso<', '>No hay misiones en curso<']]);
  fix('cuenta', 'Notificaciones · vacío', [['>Sin notificaciones<', '>Aún no tienes avisos<']]);
  fix('agendaux', 'L19 · Primer uso · agenda vacía', [['<div style="font:900 20px Nunito">Tu agenda está vacía</div>', '<div style="font:900 18px Nunito">Aún no tienes nada en tu agenda</div>']]);
  fix('vacios', 'Mochila · sin documentos', [['<div class="t">Esta mochila está vacía</div><div class="s" style="text-align:center;max-width:260px">', '<div class="t" style="font-weight:600;font-size:16px">Esta mochila está vacía</div><div class="s" style="text-align:center;max-width:260px;font-size:15px">']]);
}

const DS_DONT = [
  'Inter 700 o Nunito: los pesos son 400, 500 y 600.',
  'Inter Display fuera del título de pantalla, el título de una hoja y los números grandes.',
  'Tamaños fuera de la escala (11 · 13 · 15 · 16 · 18, y Display 21 · 24 · 28 · 32).',
  'Canto inferior de 3 px en tarjetas y botones: la elevación es borde + sombra suave.',
  'Color de módulo en texto, fondos, tiles o chips de atributo: va solo en el trazo del ícono principal.',
  'Rojo fuera de error, eliminar o el * de un campo obligatorio; ámbar fuera de «atrasado»; naranja en ningún lado. La única excepción es la escala de ánimo del Bienestar.',
  'Confeti, rebotes de juguete o sonidos al celebrar.',
  'El ícono de un mensaje (error, aviso, ayuda) centrado en un texto de varias líneas: va a la altura de la primera línea.',
  'Una nota gris centrada que explica qué hace la app («te la dejamos…», «queda en tu Agenda…»): la dice Helu, en un consejo con Helu a un lado.',
  'Botón o interruptor verde: la acción es azul y el verde es estado.',
  '«(opcional)» en una etiqueta: se marca lo obligatorio, con *.',
  'FAB o «+ Nueva» en la cabecera: agregar es el «+» redondo de la cabecera.',
  'Una fila que abre un detalle sin «›».',
  'Una tarjeta «Gestionando a…» para el modo gestión: lo dice el ícono de Inicio de la barra de pestañas, con las iniciales de la persona y el borde violeta.',
  'Texto o ícono corrido dentro de un botón: el contenido va centrado, también en los botones con Latido.',
  'En un vacío: «No tienes … registrados», «Sin X» o «Todavía…» (va «Aún no tienes…»), dos botones primarios, o Helu en una sección vacía dentro de una pantalla con contenido.',
  'Spinner dentro de un botón: va el Latido. Y el Latido nunca plano ni en rojo.',
  'Helu sobre datos clínicos o en borrados; más de un Helu por capa (una hoja es su propia capa; la escala de ánimo es la excepción, donde Helu es cada opción).',
  'Un estado que se entiende solo por el color.',
  'Un error con otro ícono que «!», con todo el texto en rojo o con la acción dentro del aviso rojo; ni rojo en «Sin conexión», que no es un error de la persona.',
];
function dsSection() {
  const sec = (id, t, lead, inner) => `<section class="dss" id="${id}" data-sub="${t}"><h3>${t}</h3>${lead ? `<p class="dsl">${lead}</p>` : ''}${inner}</section>`;
  const colors = DS_COLORS.map(([t, l, items]) => `<div class="dsgrp"><h4>${t}</h4><p class="dsl">${l}</p><div class="dssws">${items.map(swatch).join('')}</div></div>`).join('');
  const type = `<div class="dstype">${DS_TYPE.map(([k, smp, spec, use, st]) => `<div class="dstr ${k}"><div class="smp" style="${st}">${smp}</div><div class="spec"><b>${spec}</b><span>${use}</span></div></div>`).join('')}</div>`;
  const space = `<div class="dsspace">${[4, 8, 12, 16, 20, 24, 32, 48].map(v => `<div><i style="width:${v}px;height:${v}px"></i><span>${v}</span></div>`).join('')}</div>`;
  const radii = `<div class="dsradii">${DS_RADII.map(([t, r, br]) => `<div><i style="border-radius:${br || Math.min(r, 28) + 'px'}"></i><b>${r === 999 ? 'píldora' : r}</b><span>${t}</span></div>`).join('')}</div>`;
  const elev = `<div class="dselev">${DS_ELEV.map(([t, d, st, spec]) => `<div><i style="${st}"></i><b>${t}</b><span>${d}</span><code>${spec}</code></div>`).join('')}</div>`;
  const icons = `<div class="dsicons"><div class="dsic"><div class="row g10">${[['medication', 'pill'], ['appointment', 'calendar'], ['wellbeing', 'heart'], ['mission', 'route'], ['document', 'fileText'], ['backpack', 'backpack'], ['treatment', 'activity']].map(([m, i]) => `<div class="tile">${ic(i, 19, `var(--color-feature-${m}-fg)`, 2.2)}</div>`).join('')}</div><b>Ícono principal · color de módulo</b><span>Trazo en el color de su módulo sobre el tile gris #F2F4F7, radio 12. Lucide, trazo 2. Una misión siempre lleva el ícono de misión.</span></div>
    <div class="dsic"><div class="row g10">${tile('gr', 'check')}${tile('red', 'x')}${tile('b', 'plus')}</div><b>Estado y acción</b><span>Verde hecho, rojo error, azul acción.</span></div>
    <div class="dsic"><div class="row g10">${tile('gray', 'search')}${tile('gray', 'settings')}${tile('gray', 'bell')}</div><b>Sin módulo</b><span>Navegación, ajustes y búsqueda en gris #475467.</span></div></div>`;
  const comps = `<div class="dscomp">
    <div class="dsc"><h4>Botones</h4><div class="col g10">${btn('Guardar cita', 'block')}${btn('Subir documento', 'sec block', ic('upload', 16, 'currentColor', 2.2))}<div class="row g10">${btn('Tomar', 'ok sm', ic('check', 15, '#fff', 3))}${btn('Más tarde', 'sec sm')}${btn('Cancelar', 'ghost sm')}</div>${btn('Eliminar cita', 'danger block', ic('trash', 16, 'currentColor', 2.2))}</div><p>Primario azul, uno por pantalla. Secundario blanco con borde #858D9D (3,34:1); una acción de solo texto también es un botón blanco con borde. No hay botón verde: «Tomar» y «Sí, asistí» son primarios; el verde queda para el estado («✓ Tomado»). Agregar en una lista es el «+» redondo de la cabecera (44 px), como en la Agenda: sin FAB. Eliminar: blanco con borde y texto rojos. Sin canto: al presionar se hunde (escala 0,97). Alto 48, chico 44.</p></div>
    <div class="dsc"><h4>Chips</h4><div class="row g8" style="flex-wrap:wrap">${chip('Tomado', 'gr', ic('check', 12, 'currentColor', 3))}${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}${chip('Orden médica', 'sky')}${chip('Ortopedia', 'pk')}${chip('Más tarde', 'gray')}</div><p>Los de atributo (tipo de cita, documento, mochila) en gris. Conservan tinte solo los de estado y el de IA. 13 px, 600.</p></div>
    <div class="dsc"><h4>Campos</h4><div class="col g10">${field('Medicamento', { val: 'Metformina 850 mg' })}${field('Dosis', { val: '1 tableta', focus: true })}${field('Hora', { ph: 'Elige una hora', err: 'Elige a qué hora la tomas.' })}</div><p>Etiqueta visible arriba (13, 500, #344054), borde #D0D5DD, radio 12. Foco: borde azul y anillo de 4 px. Error: borde rojo de 1,5 px y el mensaje pegado debajo (ver Errores). Los obligatorios llevan un * rojo junto a la etiqueta; los opcionales no se marcan. La ayuda de un campo va pegada a él (6 a 8 px).</p></div>
    <div class="dsc"><h4>Selección</h4><div class="col g10">${seg(['Hoy', 'Semana', 'Mes'], 0)}<div class="row g8" style="flex-wrap:wrap"><span class="pick on">Mañana</span><span class="pick">Tarde</span><span class="pick">Noche</span></div><div class="row g16" style="align-items:center">${tog(true)}${tog(false)}${radio(true)}${radio(false)}</div></div><p>Segmentado gris con la opción en blanco. Selector con ✓ y borde azul. Interruptor encendido en el azul de acción.</p></div>
    <div class="dsc"><h4>Tarjeta y fila</h4>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', btn('Tomar', 'ok sm', ic('check', 15, '#fff', 3))), 'tight')}${card(`<div class="ey">MISIÓN · RESONANCIA DE RODILLA</div><div class="h3">Preparar el examen</div><div class="s">Paso 2 de 4 · vence el jueves</div>${bar(.5)}`, '', 'gap:6px')}<p>Una idea por tarjeta. Tile, nombre de ítem (16, 500), metadato (13) y la acción a la derecha. Una fila que abre un detalle termina en «›».</p></div>
    <div class="dsc"><h4>Aviso y barra de pestañas</h4><div class="dstoast">${toast('¡13 días seguidos cuidándote!', 'gr', 'check', 'Ver')}</div><div class="dstab">${tabbar('agenda')}</div><p>El aviso en Inter 600, con sombra y sin canto. Pestañas inactivas en #667085, activa en azul; Inicio al centro.</p></div>
  </div>`;
  const motion = `<div class="dsmot"><div class="dsmr hd"><span>Interacción</span><span>Qué pasa</span><span>Tiempo</span><span>Responde a</span></div>${DS_MOTION.map(r => `<div class="dsmr">${r.map(c => `<span>${c}</span>`).join('')}</div>`).join('')}</div><p class="dsl" style="margin-top:12px">Curvas: <code>ease-out cubic-bezier(0.2, 0, 0, 1)</code> para entrar y <code>ease-in cubic-bezier(0.4, 0, 1, 1)</code> para salir; salir siempre más rápido que entrar. Se ven funcionando en <a href="#lab">Movimiento</a>.</p>${dsHaptic()}`;
  const empty = `<div class="dsempty"><div class="dsea">
      <div class="dseph"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="${EMPTY_HELU}" style="width:${Math.round(EMPTY_HELU * 120 / 140)}px;height:${EMPTY_HELU}px;flex:none"></div><div class="dset">Aún no tienes citas</div><div class="dseb">Agrega tu próxima cita y te recordamos antes de que llegue.</div><div class="btn block" style="width:260px">${ic('plus', 18, '#fff', 2.4)}Agregar cita</div></div>
      <ol class="dsespec"><li><b>Helu · ${EMPTY_HELU} px de alto</b>En reposo, pensando o con un mensaje, según el tipo. Una por pantalla.</li><li><b>10 px</b></li><li><b>Título · 18 / 600, tinta</b>Dice qué falta, en positivo: «Aún no tienes…», «No encontramos…», «Estás al día».</li><li><b>10 px</b></li><li><b>Texto · 15 / 400, #667085, centrado, de 260 a 300 px de ancho</b>Qué gana la persona o qué hacer, en dos líneas como máximo, en la voz de Helu («te avisamos»).</li><li><b>16 px</b></li><li><b>Un botón primario · 48 px, 260 px de ancho</b>La acción, con un verbo y las mismas palabras que en el resto de la app. Debajo, como mucho un secundario con borde.</li><li><b>«Así se verá» · Ejemplo</b>En un módulo sin nada, una tarjeta punteada con un ejemplo de lo que va a aparecer.</li></ol></div>
    <div class="dsetab"><div class="dser hd"><span>Tipo</span><span>Cuándo</span><span>Helu</span><span>Título</span><span>Texto</span><span>Acción</span><span>Leyes de UX</span></div>${DS_EMPTY.map(([k, t, when, h, title, body, act, law]) => `<div class="dser"><span><b>${t}</b></span><span>${when}</span><span>${h}</span><span>${title}</span><span>${body}</span><span>${act}</span><span>${law}</span></div>`).join('')}</div></div>`;
  const a11y = `<div class="dsa11y">${DS_A11Y.map(([t, d]) => `<div><b>${t}</b>${d}</div>`).join('')}</div>`;
  const dont = `<ul class="dsdont">${DS_DONT.map(d => `<li>${d}</li>`).join('')}</ul>`;
  const errs = `<div class="dscomp">
    <div class="dsc"><h4>1 · Campo</h4><div class="col g10">${field('Fecha <span style="color:var(--color-danger-fg)">*</span>', { icon: 'calendar', ph: 'Elegir', err: 'Elige la fecha de la cita.' })}</div><p>Lo que la persona corrige. Borde rojo de 1,5 px y, pegado debajo, «!» de 14 con el texto rojo en 13: la causa y cómo corregirlo. Un grupo para elegir lo lleva debajo de la lista. Sin resumen arriba: la pantalla baja al primer error y le pasa el foco.</p></div>
    <div class="dsc"><h4>2 · Aviso en la pantalla</h4><div class="col g10">${errBox('No pudimos guardar la cita', 'Revisa tu conexión e intenta de nuevo. Lo que escribiste sigue aquí.')}${btn('Reintentar', 'block', ic('refresh', 17, '#fff', 2.4))}</div><p>Una acción que falló con la persona ahí (iniciar sesión, guardar). Fondo rojo claro con borde #FECACA, «!» de 20, título rojo 15/600 y cuerpo gris oscuro 13 con la causa y la salida. Sin botón adentro: el principal pasa a «Reintentar» y lo escrito se conserva.</p></div>
    <div class="dsc"><h4>3 · Pasajero</h4><div class="dstoast" style="height:auto">${toast('No pudimos completar la tarea.', 'red', 'alert', 'Reintentar')}</div><p>Algo que falló de fondo: una acción optimista (vuelve atrás) o tirar para actualizar (la píldora «No pudimos actualizar»). Blanco, con el «!» en rojo y el texto oscuro. Con «Reintentar» se queda hasta que se toque; sin acción, 2,5 s.</p></div>
    <div class="dsc"><h4>4 · Sin conexión</h4><div class="banner offb" style="background:var(--color-text-primary);color:#fff">${ic('wifiOff', 20, '#fff')}<div class="grow"><div style="font:600 15px/20px Inter">Sin conexión a internet</div><div class="s" style="color:var(--primitive-color-slate-300)">Mostramos lo último guardado.</div></div>${btn('Reintentar', 'sec sm')}</div><p>No es un error de la persona, así que no lleva rojo. Aviso oscuro arriba con el wifi tachado en blanco; los datos marcan desde cuándo son («Guardado 8:40 a. m.») y «Reintentar» es secundario, igual en móvil y web.</p></div>
    <div class="dsc"><h4>5 · Pantalla completa</h4><div class="col center g6" style="background:#fff;border-radius:14px;padding:16px"><div class="mkw lvw" data-kind="prem" data-s="think" data-z="64" style="width:55px;height:64px;flex:none"></div><div class="t" style="font:600 16px Inter">No se pudieron cargar las mochilas</div><div class="s" style="text-align:center">Revisa tu conexión e intenta de nuevo.</div></div><p>No hay nada que mostrar: no cargó, no existe o venció. En el lugar del contenido: Helu pensando, título 18/600, texto gris 15 y una sola acción principal («Reintentar», «Volver a la agenda»). En la vista pública, Helu va chico y sin acción si no hay a dónde ir.</p></div>
  </div>`;
  return `<div class="dsys dir-a dir-ac">
    ${sec('ds-principios', 'Principios', '', `<div class="dsprin"><div><b>Calma</b>La salud ya genera ansiedad: superficies blancas sobre gris frío, movimiento corto y sin rebote, nada de urgencia visual.</div><div><b>Precisión</b>Una sola familia (Inter), cinco tamaños por rol, cifras tabulares y cada color con un solo significado.</div><div><b>Color con sentido</b>Superficies y texto en gris salvo acción (azul) o estado (verde hecho, ámbar atrasado, rojo error). El módulo se reconoce por el ícono: su forma y el color de su trazo.</div><div><b>Misma estructura</b>Cambia el estilo, no el lugar de nada: jerarquía, posiciones, barra de pestañas y textos quedan como en los mockups v2.</div></div>`)}
    ${sec('ds-color', 'Color', 'Cada muestra dice su token, su uso y, si es texto o gráfico, su contraste medido. «nuevo» marca los valores que todavía no tienen token en <code>tokens.css</code>.', colors)}
    ${sec('ds-tipo', 'Tipografía', 'Una sola familia: Inter. Inter Display es la misma Inter con el eje de tamaño óptico en 32, solo en el título de pantalla, el título de una hoja y los números grandes. El resto, Inter de texto en 600 / 500 / 400; nunca 700.', type)}
    ${sec('ds-forma', 'Espacio, forma y elevación', 'Ritmo de 4 y 8; padding de pantalla 16 en móvil y 32 en web; 16 px entre tarjetas.', `<h4>Espaciado</h4>${space}<h4>Radios</h4>${radii}<h4>Elevación</h4>${elev}`)}
    ${sec('ds-iconos', 'Íconos y tiles', '', icons)}
    ${sec('ds-comp', 'Componentes', 'Dibujados con el kit de los mockups y el estilo A + C. El botón con Latido está en <a href="#mascota">Mascota</a>.', comps)}
    ${sec('ds-vacios', 'Estados vacíos', 'Un vacío dice qué falta, qué gana la persona y cuál es el siguiente paso. Cinco tipos, revisados con las leyes de UX de brochbuilds.com/ux; las pantallas de Pantallas › Estados vacíos los siguen.', empty)}
    ${sec('ds-errores', 'Errores', 'El error vive donde ocurrió. Un solo ícono para todos: «!» en rojo #DC2626 (la «i» es información). El rojo va en el ícono, el borde y el título; el cuerpo va en gris oscuro para que se lea. El texto dice qué pasó y qué hacer, sin culpar: «No pudimos…». Cinco niveles; las pantallas de Pantallas › Confirmaciones y errores los siguen.', errs)}
    ${sec('ds-mov', 'Movimiento', 'El paquete de A, con Helu y el Latido. Cada animación responde a una pregunta de la persona.', motion)}
    ${sec('ds-a11y', 'Accesibilidad', 'Obligatorio en cada pantalla.', a11y)}
    ${sec('ds-no', 'Qué no se hace', '', dont)}
  </div>`;
}

/* escala de los teléfonos: entran los 5 en el ancho disponible, nunca por debajo de 0,42 */
let userZoom = 0; // 0 = automático
function fitPhones() {
  /* primero se mide todo y después se escribe todo: leer el tamaño justo después de cambiar la escala obligaba a
     recalcular la página entera una vez por teléfono (284 veces), y el zoom congelaba la página unos 10 s (2026-12-03) */
  const writes = [];
  document.querySelectorAll('.phones').forEach(row => {
    const gap = 20, n = row.classList.contains('grid') ? 5 : row.children.length; /* las grillas se miden como una fila de 5: todos los módulos con la misma escala */
    const auto = Math.min(0.78, (row.clientWidth - gap * (n - 1) - 8) / (390 * n));
    const z = userZoom || Math.max(0.42, auto);
    row.querySelectorAll('.pv').forEach(pv => {
      const ph = pv.firstElementChild;   /* offsetWidth/offsetHeight no cambian con transform: se pueden medir antes de escalar */
      writes.push([ph, pv, z, ph.offsetWidth || 390, ph.offsetHeight]); /* el ancho real: «Teléfono chico» mide 375 y los mapas de acciones son tarjetas de 900 */
    });
  });
  /* pantallas web: dos por fila en «Auto» (medido sobre 1440 px); con un zoom elegido, nunca más anchas que la fila */
  document.querySelectorAll('.webs').forEach(row => {
    const gap = 24, W = row.clientWidth - 4;
    const auto = Math.max(0.25, (W - gap) / (2 * 1440));
    row.querySelectorAll('.wv').forEach(wv => {
      const el = wv.firstElementChild, w = el.offsetWidth || 1440;
      writes.push([el, wv, userZoom ? Math.min(userZoom, W / w) : auto, w, el.offsetHeight]);
    });
  });
  writes.forEach(([el, box, z, w, h]) => { el.style.transform = `scale(${z})`; box.style.width = Math.round(w * z) + 'px'; box.style.height = Math.round(h * z) + 'px'; });
}

/* ───────── botón con Latido (concepto 2026-11-28: Helu habla en los mensajes; el Latido responde en los controles) ─────────
   La línea del latido reemplaza al spinner dentro del botón: late mientras el servidor trabaja y se dobla en ✓ al confirmar.
   El ancho del botón no cambia. Si falla, la línea se desvanece (nunca queda plana: en un electrocardiograma eso es grave). */
const lbtn = (label, cls = '', icon = '', loading = 'Guardando…', done = 'Guardado', st = '') =>
  `<div class="btn ${cls} lb" data-loading="${loading}" data-done="${done}" style="${st}"><span class="lb-slot ${icon ? '' : 'empty'}">${icon ? `<span class="lb-ic">${icon}</span>` : ''}<span class="mkw lvw lb-line" data-kind="line" data-s="idle" data-z="14"></span></span><span class="lb-t">${label}</span></div>`;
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
/* datos del documento de «Subir documento»: la etiqueta se ve desde el principio y solo el campo es esqueleto hasta que la IA lo llena */
const dkFields = (ai) => [field('Título <span style="color:var(--color-danger-fg)">*</span>', { val: 'Orden médica · Resonancia de rodilla', ai }), select('Tipo <span style="color:var(--color-danger-fg)">*</span>', 'Orden médica', '', ai), field('Fecha', { icon: 'calendar', val: '28 oct 2026', ai }), select('Especialidad', 'Ortopedia', '', ai)].map(h => h.replace('class="inp ', 'class="inp skl ')).join('');
/* errores que terminan bien: el aviso de la pantalla (.banner del kit) abre su lugar con .clp; al resolverse, el MISMO aviso
   pasa a éxito con un fundido cruzado (sale el contenido en 100 ms, cambia el color, entra el nuevo en 150 ms) */
/* estándar de errores (2026-12-05): un solo ícono «!» en danger-solid; mensaje de campo (errLine), aviso en la pantalla
   (errBox: título rojo y cuerpo gris oscuro, sin acción adentro: el botón principal pasa a «Reintentar») y sin conexión
   con el wifi tachado en blanco (no es un error de la persona, así que sin rojo). */
IC.alert = '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>';
IC.wifiOff = '<path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/>';
const errIc = (z = 20) => ic('alert', z, 'var(--color-danger-solid)', 2.2);
const errLine = (t, cls = '') => `<div class="row g6 s errm ${cls}" role="alert">${errIc(14)}<span>${t}</span></div>`;
const errBox = (t, s) => `<div class="banner errb" role="alert">${errIc(20)}<div class="grow"><div class="et">${t}</div><div class="s">${s}</div></div></div>`;
const errBanner = (cls, kind, style, icon, t, s, extra = '') => `<div class="clp ebw ${cls}"><div><div class="banner ebn ${kind}" role="alert" style="${style}"><span class="ebi" style="display:flex">${icon}</span><div class="grow ebt"><div class="et">${t}</div><div class="s">${s}</div>${extra}</div></div></div></div>`;
function errOk(bn, t, s, at) {
  const parts = bn.querySelectorAll('.ebi,.ebt'); parts.forEach(x => x.classList.add('out'));
  at(100, () => { bn.classList.add('ok'); bn.setAttribute('role', 'status');
    bn.querySelector('.ebi').innerHTML = ic('check', 20, 'currentColor', 2.6);
    bn.querySelector('.ebt').innerHTML = `<div class="et" style="font:600 15px/20px Inter">${t}</div>${s ? `<div class="s" style="color:inherit">${s}</div>` : ''}`;
    parts.forEach(x => x.classList.remove('out')); });
}
/* botón con Latido sin volver a su texto al final (playButton lo reinicia para repetir la demo; aquí el estado final importa) */
function errRun(b, ok, at, t0, onEnd) {
  const t = b.querySelector('.lb-t'), line = b.querySelector('.lvw.lb-line');
  at(t0, () => b.classList.add('lb-press'));
  at(t0 + 110, () => { b.classList.remove('lb-press'); b.classList.add('lb-loading'); lbSwap(t, b.dataset.loading); if (line && window.setMk) setMk(line, 'think'); });
  at(t0 + 1600, () => { if (ok) { b.classList.add('lb-done'); lbSwap(t, b.dataset.done); if (line && window.setMk) setMk(line, 'cele'); } else { b.classList.remove('lb-loading'); if (line && window.setMk) setMk(line, 'idle'); } if (onEnd) onEnd(); });
}
/* progreso: línea de tiempo de «Detalle de misión» (m3-misiones.js) con la misma forma que en A + C, pero cada fila tiene
   las dos caras (texto y tarjeta «AHORA») en colapsables, así el paso actual cambia de fila sin saltos.
   El nodo mide siempre 40 px y se achica a 0,75 (30 px) cuando no es el actual: crece con transform, no con width. */
const MS_STEPS = [['Autorizar y programar', 'calendar', 'Completado · 30 oct'], ['Prepararte para el examen', 'fileText', 'Adjunta lo que necesites llevar'], ['Realizar el examen', 'activity', 'Vie 6 nov · 7:30 a. m.'], ['Obtener los resultados', 'filePlus', 'Sube o confirma tus resultados']];
const msSeg = (cls, on) => `<div class="mseg ${cls}${on ? ' on' : ''}"><i></i></div>`;
const msTimeline = (done = 1) => card(MS_STEPS.map(([t, n, d], i) => { const st = i < done ? 'd' : i === done ? 'c' : 'o', last = i === MS_STEPS.length - 1;
  return `<div class="row msr ${st}${st === 'c' ? ' cur lit' : ''}"><div class="col msrail">${msSeg('top', i > 0 && i - 1 < done)}<div class="msn"><div class="nd nd-${st}"><span class="ndl ndc">${ic('check', 20, 'currentColor', 3)}</span><span class="ndl ndi">${ic(n, 19, 'currentColor', 2.2)}</span><span class="ndl ndk">–</span></div></div>${last ? '' : msSeg('bot', i < done)}</div>
    <div class="grow"><div class="clp mpl${st === 'c' ? ' gone' : ''}"><div><div class="mplin" style="padding-bottom:${last ? 4 : 22}px"><div class="t mpt">${t}</div><div class="s mps">${st === 'd' ? (i === 0 ? 'Completado · 30 oct' : 'Completado · hoy') : d}</div></div></div></div>
    <div class="clp mcu${st === 'c' ? '' : ' gone'}"><div><div class="mcuin"><div class="mcbox"><div class="grow col" style="gap:3px"><div class="ey">PASO ${i + 1} DE ${MS_STEPS.length} · AHORA</div><div class="t" style="font-size:16px">${t}</div><div class="s" style="color:var(--color-brand-text)">Toca para continuar</div></div>${ic('chevR', 20, 'var(--color-brand-solid)', 2.6)}</div></div></div></div></div>
    <span class="msch">${ic('chevR', 18, 'var(--color-text-muted)')}</span></div>`; }).join(''), '', 'gap:0;padding:20px 16px');
const msHead = (done = 1) => card(`<div class="row g8">${chip('Realizar un examen', 'sky', ic('route', 12))}<span class="grow"></span><span class="mshc">${chip(`${done} de 4 pasos`, 'gray')}</span></div><div class="h2" style="font-size:19px">Vamos a realizar tu examen</div>${bar(1).replace('class="bar"', 'class="bar msbar"').replace('width:100%', `width:100%;transform:scaleX(${done / 4})`)}<div class="s mssig">Sigue: ${MS_STEPS[done][0].toLowerCase()}</div>`, '', 'gap:8px;padding:14px');
/* fundido cruzado de un texto: sale en 100 ms, cambia y entra en 150 ms */
const fadeText = (el, txt, at) => { el.classList.add('fto'); at(100, () => { el.textContent = txt; el.classList.remove('fto'); }); };
/* anillo de «Configura Helu» (ring() del kit) con el avance en stroke-dashoffset para poder animarlo */
const SP_C = 2 * Math.PI * 20;
const spRing = (p, d) => `<div style="position:relative;width:52px;height:52px;flex:none"><svg width="52" height="52" aria-hidden="true"><circle cx="26" cy="26" r="20" fill="none" stroke="var(--line)" stroke-width="8"/><circle class="sprc" cx="26" cy="26" r="20" fill="none" stroke="var(--color-success-graphic)" stroke-width="8" stroke-linecap="round" stroke-dasharray="${SP_C.toFixed(2)}" stroke-dashoffset="${(SP_C * (1 - p)).toFixed(2)}" transform="rotate(-90 26 26)"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center"><span class="sprn" style="font:600 13px Inter;font-variant-numeric:tabular-nums">${d}/4</span></div></div>`;
const SETUP_ROWS = [['gr', 'check', 'Crear tu cuenta', 'Listo'], ['b', 'pill', 'Agregar tu primer medicamento', '1 min'], ['b', 'calendar', 'Agregar tu próxima cita', '1 min'], ['b', 'fileUp', 'Subir un documento', '30 s']];
/* navegación: las pantallas del kit (phone a 390 px, web a 1440 px) reducidas al ancho del escenario, así la demo es la pantalla
   del mockup y no una versión dibujada aparte. fitMini() las escala al reproducir. */
const miniPhone = (inner, o = {}) => `<div class="mini">${phone(inner, { ...o, st: 'border-radius:0;box-shadow:none;' + (o.st || '') })}</div>`;
function fitMini(st) { const m = st.querySelector('.mini'); if (!m) return; const k = st.clientWidth / 390; m.style.transform = `scale(${k})`; const ph = m.querySelector('.phone'); if (ph) { ph.style.minHeight = ph.style.height = Math.ceil(st.clientHeight / k) + 'px'; } }
const agTop = () => mtitle('Agenda', `<div class="row g8"><div class="iconbtn" aria-label="Ir a una fecha">${ic('calendar', 19, 'var(--primitive-color-slate-600,#475569)', 2.2)}</div><div class="iconbtn agplus" aria-label="Agregar a la agenda">${ic('plus', 20, 'var(--color-brand-solid)', 2.6)}</div></div>`);
const agSeg = (on) => `<div class="seg sgx">${['Calendario', 'Citas', 'Medicamentos', 'Bienestar'].map((x, i) => `<div class="${i === on ? 'on' : ''}">${x}</div>`).join('')}<i class="sgi"></i></div>`;
const agCitas = () => [['Control de odontología', 'Jue 5 nov · 10:00 a. m. · Dra. Ruiz'], ['Resonancia magnética de rodilla', 'Vie 6 nov · 7:30 a. m. · Clínica Central'], ['Medicina interna', 'Lun 9 nov · 3:30 p. m. · Virtual']].map(([t, d]) => card(row('pk', 'calendar', t, d, ic('chevR', 18, 'var(--color-text-muted)')), 'tight')).join('');
const agMeds = () => [['Losartán 50 mg', '7:00 a. m. · todos los días'], ['Metformina 850 mg', '1:00 p. m. · todos los días'], ['Atorvastatina 20 mg', '9:00 p. m. · todos los días']].map(([t, d]) => card(row('am', 'pill', t, d, ic('chevR', 18, 'var(--color-text-muted)')), 'tight')).join('');
const mgHome = (juan) => `${mtop()}<div class="row" style="align-items:flex-end;gap:6px"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="60" style="width:52px;height:60px;flex:none"></div><div class="card grow" style="padding:12px 16px;gap:2px"><div class="h2">${juan ? 'Agenda de Juan' : '¡Hola, Alejandra!'}</div><div class="sub">${juan ? '2 tomas y 1 cita pendientes hoy.' : 'Tienes 3 cosas para hoy. Lo siguiente: tu Metformina a la 1:00 p. m.'}</div></div></div>${juan
  ? card(`<div class="row"><div class="h3 grow">Medicamentos de hoy</div>${chip('0 de 2', 'b')}</div>${row('am', 'pill', 'Enalapril 10 mg', '8:00 a. m.', btn('Tomar', 'ok sm'))}${row('am', 'pill', 'Aspirina 100 mg', '2:00 p. m.', chip('Más tarde', 'gray'))}`) + card(row('pk', 'calendar', 'Cardiología · Dr. Lozano', 'Vie 6 nov · 7:30 a. m.', ''))
  : card(`<div class="row"><div class="h3 grow">Medicamentos de hoy</div>${chip('1 de 3', 'gray')}</div>${row('gr', 'check', 'Losartán 50 mg', '7:00 a. m. · tomado', chip('Tomado', 'gr', ic('check', 12, 'currentColor', 3)))}${row('am', 'pill', 'Metformina 850 mg', '1:00 p. m.', btn('Tomar', 'ok sm'))}`) + card(row('pk', 'calendar', 'Control de odontología', 'Jue 5 nov · 10:00 a. m. · Dra. Ruiz', ''))}`;
/* fundido cruzado de un bloque: sale en 100 ms, cambia y entra en 250 ms subiendo 4 px */
const fadeBlock = (el, html, at, after) => { el.classList.add('fbo'); at(100, () => { el.innerHTML = html; if (after) after(); el.classList.remove('fbo'); el.classList.add('fbi'); void el.offsetWidth; el.classList.remove('fbi'); }); };
/* ─── gestos: motor por cuadros. El dedo recorre una ruta y cada cuadro aplica las reglas de movimiento-interacciones.md §4 y §4b.
   st._g cambia en cada reproducción y corta los cuadros de la anterior. ─── */
const EZ = { out: u => 1 - Math.pow(1 - u, 3), in: u => u * u * u, io: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, lin: u => u };
function tween(st, a, b, ms, ez, fn, done) { const g = st._g, t0 = performance.now(), d = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : ms;
  const tick = now => { if (st._g !== g) return; const u = Math.min(1, (now - t0) / d); fn(a + (b - a) * ez(u)); if (u < 1) requestAnimationFrame(tick); else if (done) done(); };
  requestAnimationFrame(tick); }
/* ruta [[ms, valor, curva?], …]: cada tramo con su curva (suave por defecto; «lin» deja velocidad al soltar). frame(valor, px/ms); done(valor, px/ms) al soltar */
function finger(st, path, frame, done) { const g = st._g, t0 = performance.now(), end = path[path.length - 1][0]; let hist = [];
  const val = t => { for (let i = 1; i < path.length; i++) { const [ta, xa] = path[i - 1], [tb, xb, e] = path[i]; if (t <= tb) return xa + (xb - xa) * EZ[e || 'io'](tb > ta ? (t - ta) / (tb - ta) : 1); } return path[path.length - 1][1]; };
  const tick = now => { if (st._g !== g) return; const t = Math.min(end, now - t0), x = val(t); hist.push([t, x]); hist = hist.filter(h => t - h[0] <= 60);
    const v = hist.length > 1 ? (x - hist[0][1]) / Math.max(1, t - hist[0][0]) : 0; frame(x, v); if (t < end) requestAnimationFrame(tick); else if (done) done(x, v); };
  requestAnimationFrame(tick); }
/* posición de un elemento dentro del teléfono reducido, en px del teléfono (390) */
const inPhone = (st, el) => { const k = st.clientWidth / 390, r = el.getBoundingClientRect(), p = st.querySelector('.phone').getBoundingClientRect(); return { x: (r.left - p.left) / k, y: (r.top - p.top) / k, w: r.width / k, h: r.height / k }; };
const gOpt = (n, t, s = '') => row('gray', n, t, s, ic('chevR', 18, 'var(--color-text-muted)'));
const gDel = (n, t, s) => `<div class="row">${tile('red', n)}<div class="grow"><div class="t" style="color:var(--color-danger-fg)">${t}</div><div class="s">${s}</div></div></div>`;
const swP = (cls, n, t) => `<div class="swp ${cls}">${n === 'more' ? `<span style="display:inline-grid;transform:rotate(90deg)">${ic('more', 22, '#fff', 2.4)}</span>` : ic(n, 22, '#fff', 2.4)}<span>${t}</span></div>`;
const swRow = (cardHtml, side, panels) => `<div class="swr">${panels ? `<div class="swa ${side}">${panels}</div>` : ''}<div class="swc">${cardHtml}</div></div>`;
const gCita = ([t, d]) => card(row('pk', 'calendar', t, d, ic('chevR', 18, 'var(--color-text-muted)')), 'tight');
const G_CITAS = [['Control de odontología', 'Jue 5 nov · 10:00 a. m. · Dra. Ruiz'], ['Resonancia magnética de rodilla', 'Vie 6 nov · 7:30 a. m. · Clínica Central'], ['Medicina interna', 'Lun 9 nov · 3:30 p. m. · Virtual']];
/* ─── háptica (2026-12-02): en el navegador no se siente, así que cada demo que vibraría lo muestra con el indicador
   «Háptica · …» en el mismo instante (y vibra de verdad en Android con Chrome si la persona acaba de tocar la demo).
   Vocabulario de apps/mobile/src/lib/haptics.ts y movimiento-interacciones.md §6. ─── */
const HAP = {
  selection: { n: 'Selección', api: 'selectionAsync()', bars: [[4, 0]], vib: [6] },
  light: { n: 'Ligera', api: 'impactAsync(Light)', bars: [[7, 0]], vib: [10] },
  medium: { n: 'Impacto medio', api: 'impactAsync(Medium)', bars: [[11, 0]], vib: [20] },
  success: { n: 'Éxito', api: 'notificationAsync(Success)', bars: [[7, 0], [12, 90]], vib: [10, 70, 18] },
  warning: { n: 'Advertencia', api: 'notificationAsync(Warning)', bars: [[12, 0], [7, 110]], vib: [18, 90, 10] },
  error: { n: 'Error', api: 'notificationAsync(Error)', bars: [[11, 0], [11, 80], [11, 160]], vib: [14, 50, 14, 50, 14] },
};
const HAP_WHEN = {
  selection: 'Al deslizar una tarjeta: ya se ven sus acciones, o la acción del extremo se desarma porque el dedo volvió.',
  light: 'Algo quedó guardado (una cita, un documento) y al entrar o salir del modo gestión.',
  medium: 'Al deslizar una tarjeta: si se suelta ahora, se aplica la acción del extremo. También al mantener presionada una tarjeta (500 ms).',
  success: 'Algo importante salió bien: toma registrada, estado de ánimo y racha, paso o misión completada, primera lectura de la IA.',
  warning: 'Enviar un formulario con errores, junto al mensaje bajo el primer campo.',
  error: 'Algo que hizo la persona no se guardó: error de red o una acción optimista que vuelve atrás.',
};
/* demos que vibran en alguna variante; HAP_NONE: las variantes de esas demos que no vibran */
const HAP_DEMOS = ['take', 'streak', 'cele', 'field', 'toast', 'saved', 'ai', 'mstep', 'setup', 'neterr', 'optfail', 'manage', 'swipe'];
const HAP_NONE = { field: ['focus', 'fixed'], toast: ['undo'], mstep: ['locked'], setup: ['open'], swipe: ['back', 'none', 'peek'] };
const hapBars = (k, z = 1) => HAP[k].bars.map(([h, d]) => `<i style="height:${Math.round(h * z)}px;animation-delay:${d}ms"></i>`).join('');
let hapClickAt = 0;
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.demo')) hapClickAt = Date.now(); }, true);
function hapVibrate(k) { try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && Date.now() - hapClickAt < 6000) navigator.vibrate(HAP[k].vib); } catch (e) { /* sin vibración */ } }
function hapFire(st, k) { if (!st.isConnected) return; hapVibrate(k); const dm = st.closest('.demo'), p = dm && dm.querySelector('.hapi'); if (!p) return;
  const w = p.querySelector('.hw'); p.className = 'hapi on k-' + k; w.innerHTML = hapBars(k); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); p.querySelector('.hl').textContent = 'Háptica · ' + HAP[k].n; }
function hapReset(st) { const dm = st.closest && st.closest('.demo'), p = dm && dm.querySelector('.hapi'); if (!p) return; const none = (HAP_NONE[dm.dataset.demo] || []).includes(st.dataset.v);
  p.className = 'hapi'; p.querySelector('.hw').innerHTML = '<i style="height:3px"></i>'; p.querySelector('.hl').textContent = none ? 'Sin háptica' : 'Háptica · —'; }
const hkGo = r => { const w = r.querySelector('.hw'); r.classList.remove('go'); w.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); w.classList.add('go'); clearTimeout(r._t); r._t = setTimeout(() => r.classList.remove('go'), 700); };
const HAP_NEVER = [
  ['Tocar un botón, una fila o un ícono', 'Ya se hunde y cambia: vibrar en cada toque cansa y deja de significar.'],
  ['Navegar, cambiar de pestaña o de segmento', 'Moverse no es un logro ni un problema.'],
  ['Abrir, arrastrar o cerrar una hoja', 'La hoja sigue al dedo: esa ya es la respuesta.'],
  ['Cargar, actualizar o esperar', 'El Latido y el esqueleto avisan; la espera no se siente en la mano.'],
  ['El paso bloqueado', 'El nodo dice «todavía no» y el aviso explica. Vibrar como error alarmaría por algo que no lo es.'],
  ['Lo que no hizo la persona', 'Se cortó la conexión o una carga falló sola: el aviso basta.'],
  ['Helu', 'La mascota celebra o habla sin vibrar: la háptica es de la acción, no del personaje.'],
];
function dsHaptic() {
  return `<p class="dsl" style="margin-top:22px"><b>Háptica.</b> Seis toques, cada uno con un solo significado (como el color) y con fuerza según la importancia. Siempre acompaña un cambio que se ve, en el mismo instante, y solo responde a algo que hizo la persona: nunca es la única señal. Una por acción; la única excepción son los dos umbrales del deslizamiento. Respeta la vibración del sistema, se mantiene con «Reducir movimiento» y en web no hay. Si un control nativo ya trae la suya, no se suma otra.</p><div class="dsmot"><div class="dsmr hd"><span>Toque</span><span>Cuándo</span><span>En la app</span><span>Fuerza</span></div>${Object.keys(HAP).map((k, i) => `<div class="dsmr"><span><span class="dshap k-${k}"><span class="hw">${hapBars(k)}</span>${HAP[k].n}</span></span><span>${HAP_WHEN[k]}</span><span><code>Haptics.${HAP[k].api}</code></span><span>${['La más suave', 'Suave', 'Media', 'Doble, sube', 'Doble, baja', 'Triple'][i]}</span></div>`).join('')}</div><p class="dsl" style="margin-top:10px">No vibra: ${HAP_NEVER.map(([t]) => t.charAt(0).toLowerCase() + t.slice(1)).join(' · ')}. Se ve en <a href="#lab-haptica">Movimiento › Háptica</a>.</p>`;
}
const DEMOS = [
  {
    id: 'press', title: 'Presionar un botón', q: '¿Me escuchó?',
    vars: { scale: ['Escala 0,97 + −8 % brillo', '100 / 150 ms'] },
    note: { scale: 'Funciona sin canto y se lee como «se hundió», como en iOS. Es la respuesta básica a cualquier toque.' },
    stage: () => `<div class="col g10" style="margin-top:auto">${card(`<div class="h3">Metformina 850 mg</div><div class="sub">1:00 p. m. · 1 tableta con el almuerzo</div>`, '', 'gap:4px')}${btn('Tomar', 'ok block pressable', ic('check', 17, '#fff', 3))}${btn('Más tarde', 'sec block pressable')}</div>`,
    play(st) { const b = st.querySelectorAll('.pressable'); b[0].classList.add('pressing'); setTimeout(() => b[0].classList.remove('pressing'), 180); },
  },
  {
    id: 'detail', title: 'Entrar a un detalle', q: '¿Dónde estoy?',
    vars: { rise: ['Fundido + subir 10 px', '280 / 180 ms'] },
    note: { rise: 'Suave y silenciosa: el detalle aparece en su lugar y la cabecera con «Volver» dice dónde estás.' },
    stage: () => `<div class="layer list"><div class="h2" style="font-size:18px">Documentos</div>${card(row('sky', 'fileText', 'Orden médica · Resonancia', '28 oct · Orden', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}${card(row('sky', 'activity', 'Hemograma completo', '15 oct · Resultado', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}${card(row('sky', 'shield', 'Autorización N.º 48213', '30 oct', ic('chevR', 18, 'var(--color-text-muted)')), 'tight')}</div>
      <div class="layer detail"><div class="row g8"><div class="iconbtn" style="width:36px;height:36px">${ic('chevL', 18, 'currentColor', 2.4)}</div><div class="h3">Orden médica</div></div>${card(`${row('sky', 'fileText', 'Resonancia magnética de rodilla', 'Orden · 28 oct · Dr. Castillo')}<div class="divider"></div><div class="s">Rodilla derecha · Ortopedia · Vigente hasta el 28 ene</div>`)}${btn('Compartir', 'sec block', ic('share', 16, 'currentColor'))}</div>`,
    play(st) { st.classList.add('open'); setTimeout(() => { st.classList.remove('open'); st.classList.add('closing'); setTimeout(() => st.classList.remove('closing'), 400); }, 1500); },
  },
  {
    id: 'sheet', title: 'Hoja inferior', q: '¿Dónde estoy?',
    vars: { damped: ['Resorte amortiguado', '380 ms · sin rebote'] },
    note: { damped: 'Física que frena al llegar sin pasarse de largo: el estándar de iOS 17. Comunica calma, no energía.' },
    stage: () => `<div class="layer"><div class="h2" style="font-size:18px">Agenda</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', btn('Tomar', 'ok sm')), 'tight')}${card(row('well', 'heart', '¿Cómo te sientes hoy?', 'Bienestar · 1 minuto'), 'tight')}</div><div class="ov"></div>
      <div class="sh"><div class="grab"></div><div class="row g10">${tile('am', 'pill', 20)}<div class="grow"><div class="ey">TOMA · 1:00 P. M.</div><div class="h3">Metformina 850 mg</div></div></div>${btn('Ya la tomé', 'ok block', ic('check', 17, '#fff', 3))}${btn('No la tomé', 'sec block')}</div>`,
    play(st) { st.classList.add('open'); setTimeout(() => { st.classList.remove('open'); st.classList.add('closing'); setTimeout(() => st.classList.remove('closing'), 300); }, 1700); },
  },
  {
    id: 'list', title: 'Lista al cargar', q: '¿Qué cambió?',
    vars: { groups: ['Por grupos', 'cada grupo entra entero · 90 ms'] },
    note: { groups: 'Respeta cómo se lee (grupos con nombre) y dura la mitad que escalonar tarjeta por tarjeta. Es lo que pide movimiento-interacciones.md §2.' },
    stage: () => `<div class="ey li">ESTA TARDE</div>${card(row('mis', 'route', 'Recoger fórmula', '5:00 p. m. · Tarea'), 'tight li')}<div class="ey li g2">CUANDO PUEDAS HOY</div>${card(row('well', 'heart', '¿Cómo te sientes hoy?', 'Bienestar · 1 minuto'), 'tight li g2')}${card(row('mis', 'route', 'Preparar la resonancia', 'Misión · paso 2 de 4'), 'tight li g2')}`,
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); },
  },
  {
    id: 'take', title: '«Tomar» → «Tomado»', q: '¿Funcionó?',
    vars: { beat: ['Latido: carga y se vuelve ✓', '≈ 1,6 s con el servidor'] },
    note: { beat: 'Al tocar «Tomar», el botón se hunde, la línea del latido late adentro mientras el servidor guarda (en un botón chico ocupa el lugar del texto, para no ensanchar la fila) y, cuando confirma, la misma línea se dobla en ✓; después la fila pasa al chip «✓ Tomado». El ancho del botón no cambia. Es el Latido como respuesta del sistema, no como personaje.' },
    stage: () => `<div class="h2" style="font-size:18px">Medicamentos de hoy</div>${card(`<div class="row">${tile('am', 'pill')}<div class="grow"><div class="t">Metformina 850 mg</div><div class="s">1:00 p. m. · 1 tableta</div></div>${lbtn('Tomar', 'ok sm', ic('check', 15, '#fff', 3), '', '')}</div>`, '', 'padding:16px 20px')}${card(row('am', 'pill', 'Atorvastatina 20 mg', '9:00 p. m. · 1 tableta', chip('Más tarde', 'gray')), 'tight')}`,
    play(st) { const b = st.querySelector('.lb'); b._onDone = () => hapFire(st, 'success'); playButton(b); },
  },
  {
    id: 'cele', title: 'Misión completada', q: '¿Funcionó?',
    vars: { helu: ['Helu celebra', 'un salto + ✓'] },
    note: { helu: 'Helu es la cara de los mensajes, así que el cierre de una misión lo celebra ella: un solo salto, los brazos arriba, una sonrisa y el ✓ verde a su lado. Sin confeti.' },
    stage: () => `<div class="cele"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="118" style="width:104px;height:120px"></div><div class="h2" style="font-size:20px">Misión completada</div><div class="sub">Resonancia de rodilla · 4 de 4 pasos</div></div>`,
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); const w = st.querySelector('.lvw'); if (w && window.setMk) { setMk(w, 'idle'); setTimeout(() => { setMk(w, 'cele'); hapFire(st, 'success'); }, 200); } },
  },
  {
    id: 'tab', title: 'Cambiar de pestaña', q: '¿Dónde estoy?',
    vars: { fade: ['Fundido puro', '150 ms'] },
    note: { fade: 'Lo que hace iOS en sus pestañas: casi instantáneo y nada se desplaza. La pestaña activa de la barra basta como señal.' },
    stage: () => `<div class="tabA"><div class="h2" style="font-size:18px">Agenda</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · Toma'), 'tight')}${card(row('mis', 'route', 'Recoger fórmula', '5:00 p. m. · Tarea'), 'tight')}</div><div class="tabB"><div class="h2" style="font-size:18px">Mochilas</div>${card(row('teal', 'backpack', 'Rodilla derecha', '6 documentos · compartida'), 'tight')}${card(row('teal', 'backpack', 'Chequeo anual', '3 documentos'), 'tight')}</div><div class="fakebar"><span></span><span class="tA on"></span><span style="width:34px;height:34px;border-radius:50%"></span><span class="tB"></span><span></span></div>`,
    play(st) { st.classList.remove('open'); void st.offsetWidth; st.classList.add('open'); st.querySelector('.tA').classList.remove('on'); st.querySelector('.tB').classList.add('on'); setTimeout(() => { st.classList.remove('open'); st.querySelector('.tA').classList.add('on'); st.querySelector('.tB').classList.remove('on'); }, 1800); },
  },
  {
    id: 'streak', title: 'Racha · se suma el día', q: '¿Funcionó?',
    vars: { daily: ['Diaria', '< 400 ms'], milestone: ['Hito (7 días)', 'animación completa'], fail: ['Si falla', 'vuelve atrás y avisa'] },
    note: {
      daily: 'Umbral de Doherty y Von Restorff: al contarnos cómo estás la racha responde al instante (se guarda de fondo) con un solo gesto. El día de hoy se completa con ✓ en la semana (la señal principal: progreso visible, junto a lo que tocaste), el número sube con un giro vertical de 260 ms y el corazón da un solo latido. Todo termina antes de 400 ms.',
      milestone: 'Regla pico-final: la animación grande se reserva para los hitos (7 días, 30 días, un récord nuevo), así es un pico de verdad y no se vuelve rutina. Se comprime, late fuerte y suave, suelta un anillo con forma de corazón y partículas, y la línea se dibuja con un punto de luz; el número y la semana se actualizan al instante igual que en la diaria.',
      fail: 'Se ve el cambio al instante; si el servidor falla, el número vuelve con el giro al revés, el día se desmarca y se explica qué pasó y qué hacer. Nada queda en un estado falso.',
    },
    stage: (v) => { const ms = v === 'milestone', start = ms ? 6 : 12, done = ms ? 6 : 1;
      return `<div style="margin:auto 0;width:100%">${card(`<div class="row g16"><div style="width:56px;height:56px;border-radius:18px;background:var(--card-bg,#fff);border:1.5px solid var(--line);display:grid;place-items:center;flex:none"><div class="mkw lvw" data-kind="heart" data-s="idle" data-z="40" style="width:40px;height:40px"></div></div><div class="grow"><div class="stk-n" data-start="${start}" style="font:600 30px/1.1 Inter;letter-spacing:-.02em;font-variation-settings:'opsz' 32">${start} días</div><div class="sub">de racha cuidándote</div></div></div><div class="row between stk-wk">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => `<div class="col center g6" style="font:600 13px Inter;color:${i < done ? 'var(--tx)' : i === done ? 'var(--b)' : 'var(--tx2)'}"><div style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;${i < done ? 'background:var(--color-success-solid);border:2px solid var(--color-success-solid)' : i === done ? 'background:#fff;border:2px solid var(--b)' : 'background:#fff;border:1.5px solid var(--line)'}">${i < done ? ic('check', 14, '#fff', 3) : ''}</div>${d}</div>`).join('')}</div>${v === 'fail' ? errLine('No pudimos guardar tu check-in. Revisa tu conexión e intenta de nuevo.', 'lb-err') : ''}`, '', 'gap:16px')}</div>`; },
    play(st) {
      const v = st.dataset.v, n = st.querySelector('.stk-n'), start = +n.dataset.start, today = st.querySelectorAll('.stk-wk > .col > div')[v === 'milestone' ? 6 : 1];
      const h = st.querySelector('.lvw'), err = st.querySelector('.lb-err');
      (st._t || []).forEach(clearTimeout); clearTimeout(n._rollT);
      n.textContent = start + ' días'; n.dataset.cur = n.textContent; today.classList.remove('wk-done'); if (err) err.classList.remove('on');
      const up = () => { today.classList.add('wk-done'); rollNum(n, (start + 1) + ' días'); };
      st._t = [setTimeout(() => {                                   /* «toque»: todo responde al mismo tiempo */
        up(); hapFire(st, 'success');
        if (h && window.setMk) setMk(h, v === 'milestone' ? 'cele' : 'say');
      }, 250)];
      if (v === 'fail') st._t.push(setTimeout(() => { rollNum(n, start + ' días', -1); today.classList.remove('wk-done'); if (h && window.setMk) setMk(h, 'idle'); if (err) err.classList.add('on'); hapFire(st, 'error'); }, 1500));
    },
  },
  {
    id: 'button', title: 'Botón · carga y confirmación', q: '¿Me escuchó? ¿Funcionó?',
    vars: { latido: ['Latido', 'late y se vuelve ✓'], fail: ['Latido · si falla', 'la línea se desvanece'] },
    note: { latido: 'El Latido es la respuesta del sistema: dentro del botón primario va en blanco y en el secundario en azul, solo la línea, sin el círculo. Late mientras el servidor trabaja y se dobla en ✓ al confirmar. Solo en acciones que esperan al servidor (guardar, tomar, subir); el hundimiento del botón sigue siendo la respuesta a cualquier toque.', fail: 'Si el servidor falla, la línea no queda plana (en un electrocardiograma una línea plana es grave): se desvanece, el botón vuelve a su texto y el error se explica debajo, en el lugar donde se tocó.' },
    stage: (v) => `<div class="col g10" style="margin:auto 0;width:100%">${card(`<div class="h3">Nueva cita</div><div class="s">Control de odontología · Jue 5 nov · 10:00 a. m.</div>${lbtn('Guardar cita', 'block', '', 'Guardando…', 'Cita guardada')}${lbtn('Subir documento', 'sec block', ic('upload', 16, 'currentColor', 2.2), 'Subiendo…', 'Documento subido')}${v === 'fail' ? errLine('No pudimos guardar la cita. Revisa tu conexión e intenta de nuevo.', 'lb-err') : ''}`, '', 'gap:10px')}</div>`,
    play(st) { const bs = st.querySelectorAll('.lb'), fail = st.dataset.v === 'fail', err = st.querySelector('.lb-err'); if (err) { err.classList.remove('on'); setTimeout(() => err.classList.add('on'), 1800); setTimeout(() => err.classList.remove('on'), 4200); } bs.forEach((b, i) => setTimeout(() => playButton(b, fail), i * 450)); },
  },
  {
    id: 'mascot', title: 'Mascota · Helu', q: '¿Quién me habla?',
    vars: { idle: ['Reposo', 'respira · gestos cada 5–11 s'], think: ['Pensando', 'mira hacia arriba'], say: ['Mensaje', 'salto bajo · ≈ 0,6 s'], cele: ['Celebra', 'un salto + ✓'] },
    note: { idle: 'Helu es la cara de los mensajes. En reposo respira, parpadea y, cada tanto, mira a un lado o se inclina. Aparece en la bienvenida, en los vacíos y en el primer uso.', think: 'Bucle de 2,4 s, como un gif: mira arriba de un lado al otro, se toca el mentón y aparecen tres puntitos que se van juntos. La IA está leyendo o Helu busca algo. En los botones, la espera la muestra el Latido, no Helu.', say: 'Un salto bajo, la boca apenas abierta y el mensaje entra al lado. Es el gesto de una recomendación o de una respuesta de la IA.', cele: 'Solo al completar una misión: un salto, los brazos arriba y el ✓ verde a su lado.' },
    stage: () => `<div class="col center" style="gap:14px;margin:auto"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="110" style="width:96px;height:112px"></div>${card(`<div class="row g8"><div class="ey" style="margin:0">Recomendación</div></div><div class="mmsg" style="font-size:14px">Sube la orden de la resonancia antes del jueves.</div>`, 'tight mmsgcard', 'width:250px;gap:4px')}</div>`,
    play(st) { const w = st.querySelector('.lvw'), v = st.dataset.v, msg = st.querySelector('.mmsgcard'); if (!w || !window.setMk) return; msg.classList.remove('on'); setMk(w, 'idle'); setTimeout(() => { setMk(w, v); if (v === 'say') msg.classList.add('on'); }, 200); if (v === 'say') setTimeout(() => setMk(w, 'idle'), 1600); },
  },
  /* ─── controles y confirmar (2026-12-02, pedido del usuario: checklist 31, 92, 93 y 114 de brochbuilds.com/ux) ─── */
  {
    id: 'tap', title: 'Tocar una tarjeta, fila o ícono', q: '¿Me escuchó?',
    vars: { tap: ['Tarjeta 0,98 · ícono 0,94', '100 / 150 ms'] },
    note: { tap: 'Lo grande se achica menos que lo chico para que el gesto se vea igual. La tarjeta baja a 0,98 y se aclara; el botón de ícono baja a 0,94 y toma el gris de los tiles; en una fila dentro de una tarjeta solo cambia el fondo de la fila y la tarjeta no se mueve. 100 ms al apoyar y 150 ms al soltar, como el botón.' },
    stage: () => `<div class="row between"><div class="h2" style="font-size:18px">Citas</div><div class="iconbtn tapi" aria-label="Agregar cita">${ic('plus', 18, 'currentColor', 2.4)}</div></div>
      ${card(row('pk', 'calendarDays', 'Cardiología', 'Jue 5 nov · 10:00 a. m.', ic('chevR', 18, 'var(--color-text-muted)')), 'tight tapc')}
      <div class="card tight" style="padding:0;gap:0;overflow:hidden"><div class="tapw">${row('pk', 'calendarDays', 'Odontología', 'Lun 16 nov · 8:00 a. m.', ic('chevR', 18, 'var(--color-text-muted)'))}</div><div class="tapw" style="border-top:1px solid var(--color-border)">${row('pk', 'calendarDays', 'Laboratorio', 'Vie 27 nov · 7:00 a. m.', ic('chevR', 18, 'var(--color-text-muted)'))}</div></div>`,
    play(st) { const tap = (el, at) => { setTimeout(() => el.classList.add('pressing'), at); setTimeout(() => el.classList.remove('pressing'), at + 160); };
      tap(st.querySelector('.tapi'), 200); tap(st.querySelector('.tapc'), 850); tap(st.querySelectorAll('.tapw')[0], 1500); },
  },
  {
    id: 'choose', title: 'Elegir una opción', q: '¿Me escuchó?',
    vars: { pick: ['Chip y radio', '150 ms · ✓ en 180 ms'] },
    note: { pick: 'En el chip, el ícono del tipo se vuelve un ✓ que se dibuja y el chip pasa a azul; el ancho no cambia, así que nada se corre. El elegido antes vuelve a su ícono al mismo tiempo. En una lista con radio, el punto crece desde el centro y el borde de la opción pasa a azul. Sin rebote: elegir es una acción tranquila.' },
    stage: () => `<div style="margin:auto 0;width:100%">${card(`<div class="lbl">Orden de</div><div class="row g8 wrap">${[['calendarDays', 'Cita'], ['activity', 'Examen'], ['pill', 'Medicamento']].map(([n, t], i) => `<span class="pick cp ${i === 0 ? 'on' : ''}"><span class="cpi">${ic(n, 14, 'currentColor', 2.4)}${ic('check', 14, 'currentColor', 3)}</span>${t}</span>`).join('')}</div>
      <div class="lbl" style="margin-top:2px">¿Cuándo te lo recordamos?</div><div class="col g8">${['El día antes, 6:00 p. m.', 'El mismo día, 2 h antes'].map((t, i) => `<div class="optc ${i === 0 ? 'on' : ''}"><span class="radio ${i === 0 ? 'on' : ''}"></span><div class="grow t" style="font-weight:500">${t}</div></div>`).join('')}</div>`, '', 'gap:8px')}</div>`,
    play(st) { st.innerHTML = this.stage(); const cs = st.querySelectorAll('.cp'), os = st.querySelectorAll('.optc');
      const pick = (list, i, at) => { setTimeout(() => list[i].classList.add('pressing'), at); setTimeout(() => { list[i].classList.remove('pressing'); list.forEach((x, k) => { x.classList.toggle('on', k === i); const r = x.querySelector('.radio'); if (r) r.classList.toggle('on', k === i); }); }, at + 110); };
      pick(cs, 1, 350); pick(os, 1, 1250); },
  },
  {
    id: 'toggle', title: 'Interruptor y casilla', q: '¿Me escuchó?',
    vars: { tog: ['Interruptor · casilla', '200 ms · 120 + 180 ms'] },
    note: { tog: 'Al apoyar el dedo, la perilla del interruptor se estira hacia donde va a ir (como en iOS) y al soltar se desliza mientras el fondo pasa a azul. Azul porque es una acción: el verde queda para los estados. La casilla se llena de azul y el ✓ se dibuja de un trazo. Responden al tocar y se guardan de fondo (Doherty).' },
    stage: () => `<div style="margin:auto 0;width:100%">${card(`<div class="row g12"><div class="grow"><div class="t">Recordatorio de tomas</div><div class="s">Te avisamos a la hora de cada dosis</div></div><span class="tg2"><i></i></span></div><div class="divider"></div>
      <div class="lbl">Qué ve Carlos</div>${[['Citas', true], ['Medicamentos', false], ['Documentos', false]].map(([t, on]) => `<div class="row g12" style="min-height:44px"><span class="cbx ${on ? 'on' : ''}">${ic('check', 14, '#fff', 3)}</span><div class="grow t" style="font-weight:500">${t}</div></div>`).join('')}`, '', 'gap:10px')}</div>`,
    play(st) { st.innerHTML = this.stage(); const t = st.querySelector('.tg2'), c = st.querySelectorAll('.cbx')[1];
      setTimeout(() => t.classList.add('pressing'), 300); setTimeout(() => { t.classList.remove('pressing'); t.classList.add('on'); }, 520);
      setTimeout(() => c.classList.add('pressing'), 1250); setTimeout(() => { c.classList.remove('pressing'); c.classList.add('on'); }, 1360); },
  },
  {
    id: 'field', title: 'Campo · foco y error', q: '¿Dónde estoy? ¿Qué pasó?',
    vars: { focus: ['Foco', '150 ms'], error: ['Error', 'entra en 150 ms'], fixed: ['Corregido', 'sale en 100 ms'] },
    note: {
      focus: 'El borde pasa a azul y el halo de 4 px crece desde el borde: se ve dónde se escribe sin que nada se mueva. La etiqueta queda arriba, quieta.',
      error: 'Al tocar «Guardar», el campo que falta pasa a rojo y el mensaje abre su lugar y entra con fundido, con el ícono a la altura de la primera línea. Sin sacudida: molesta y no es accesible. La pantalla baja al primer error y le pasa el foco.',
      fixed: 'El error se va apenas el dato es válido, sin esperar a «Guardar»: el mensaje se desvanece, su lugar se cierra y el borde vuelve al azul del foco. Castigar tarde, premiar temprano.',
    },
    stage: (v) => `<div style="margin:auto 0;width:100%">${card(`<div class="h3">Nueva cita</div><div class="field fx"><div class="lbl">Especialidad <span style="color:var(--color-danger-fg)">*</span></div><div class="inp ${v === 'fixed' ? 'err focus' : ''}"><span class="grow fxv">${v === 'fixed' ? '' : 'Elige una especialidad'}</span><i class="fxc"></i></div><div class="fxm ${v === 'fixed' ? 'on' : ''}"><div><div class="row g6 s" role="alert" style="color:var(--color-danger-fg);align-items:flex-start;padding-top:6px"><span style="display:flex;margin-top:2px">${errIc(14)}</span><span>Elige la especialidad de la cita.</span></div></div></div></div>${field('Fecha', { val: 'Jue 5 nov · 10:00 a. m.', icon: 'calendarDays' })}${btn('Guardar cita', 'block pressable fxb')}`, '', 'gap:12px')}</div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); const inp = st.querySelector('.fx .inp'), m = st.querySelector('.fxm'), val = st.querySelector('.fxv'), b = st.querySelector('.fxb'); (st._t || []).forEach(clearTimeout); const at = (ms, fn) => st._t.push(setTimeout(fn, ms)); st._t = [];
      if (v === 'focus') at(350, () => inp.classList.add('focus'));
      if (v === 'error') { at(300, () => b.classList.add('pressing')); at(420, () => { b.classList.remove('pressing'); inp.classList.add('err', 'focus'); m.classList.add('on'); hapFire(st, 'warning'); }); }
      if (v === 'fixed') { val.classList.add('typed'); const w = 'Odontología'; [...w].forEach((_, i) => at(400 + i * 45, () => { val.textContent = w.slice(0, i + 1); })); at(400 + w.length * 45 + 80, () => { inp.classList.remove('err'); m.classList.remove('on'); }); }
    },
  },
  {
    id: 'toast', title: 'Aviso', q: '¿Funcionó?',
    vars: { save: ['Guardado', '4 s'], undo: ['Con «Deshacer»', '5 s'], swap: ['Uno reemplaza a otro', 'nunca dos'] },
    note: {
      save: 'Entra desde arriba y frena sin rebote (la misma curva de la hoja, 300 ms), se queda 4 s y sale hacia arriba en 180 ms. Completa el cambio del elemento tocado: nunca es la única señal. Mientras el dedo está encima, el tiempo se detiene; deslizarlo hacia arriba lo cierra.',
      undo: 'Con una acción («Deshacer», «Reintentar») se queda 5 s, para que dé tiempo a leer y tocar. La acción va en azul a la derecha, con su área de 44 px.',
      swap: 'Si llega otro aviso, el que está sale en 120 ms y recién después entra el nuevo: nunca hay dos apilados ni encimados.',
    },
    stage: () => `<div class="h2" style="font-size:18px;margin-top:64px">Agenda</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', chip('✓ Tomado', 'gr')), 'tight')}${card(row('pk', 'calendarDays', 'Control de cardiología', 'Jue 5 nov · 10:00 a. m.'), 'tight')}<div class="tst"></div>`,
    play(st) { const v = st.dataset.v, box = st.querySelector('.tst'); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const show = (html, ms) => { box.innerHTML = html; const t = box.firstElementChild; t.classList.add('tin'); at(ms, () => { t.classList.remove('tin'); t.classList.add('tout'); }); return t; };
      box.innerHTML = '';
      if (v === 'save') at(250, () => { show(toast('Cita guardada'), 4000); hapFire(st, 'light'); });
      if (v === 'undo') at(250, () => show(toast('Documento quitado', 'gray', 'trash', 'Deshacer'), 5000));
      if (v === 'swap') { at(250, () => { const t = show(toast('Toma registrada a la 1:05 p. m.'), 99999); hapFire(st, 'success'); at(1700, () => { t.classList.remove('tin'); t.classList.add('tout', 'quick'); }); }); at(1830, () => { show(toast('Cita guardada'), 4000); hapFire(st, 'light'); }); }
    },
  },
  {
    id: 'saved', title: 'Guardado · en su lista', q: '¿Qué cambió?',
    vars: { saved: ['Entra resaltado', '250 ms · resalte 1,2 s'] },
    note: { saved: 'Proximidad: la señal principal es el elemento en su lista. El botón espera al servidor con el Latido; al confirmar, la hoja baja, el lugar de la cita se abre en su orden (nada salta de golpe), la fila entra con un fondo azul claro que se queda 0,3 s y se desvanece en 1,2 s, y el aviso entra arriba. Si la cita queda fuera de la pantalla, la lista baja hasta ella.' },
    stage: () => `<div class="h2" style="font-size:18px">Citas</div><div class="col" style="gap:0">
      <div class="clp"><div>${card(row('pk', 'calendarDays', 'Control de cardiología', 'Jue 5 nov · 10:00 a. m.'), 'tight')}</div></div>
      <div class="clp gone svnew"><div>${card(row('pk', 'calendarDays', 'Odontología', 'Lun 16 nov · 8:00 a. m.'), 'tight hlc')}</div></div>
      <div class="clp"><div>${card(row('pk', 'calendarDays', 'Laboratorio', 'Vie 27 nov · 7:00 a. m.'), 'tight')}</div></div></div>
      <div class="ov"></div><div class="sh"><div class="grab"></div><div class="h3">Nueva cita</div><div class="s">Odontología · Lun 16 nov · 8:00 a. m.</div>${lbtn('Guardar cita', 'block', '', 'Guardando…', 'Cita guardada')}</div><div class="tst"></div>`,
    play(st) { const b = st.querySelector('.lb'); if (b && b._busy) return; (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const nw = st.querySelector('.svnew'), hc = st.querySelector('.hlc'), box = st.querySelector('.tst');
      box.innerHTML = ''; nw.classList.add('gone'); hc.classList.remove('hl'); st.classList.remove('closing'); st.classList.add('open', 'svopen');
      b._onDone = () => at(450, () => { st.classList.remove('open'); st.classList.add('closing');
        at(220, () => { nw.classList.remove('gone'); hapFire(st, 'light'); box.innerHTML = toast('Cita guardada'); const t = box.firstElementChild; t.classList.add('tin'); at(4000, () => { t.classList.remove('tin'); t.classList.add('tout'); }); });
        at(470, () => hc.classList.add('hl')); });
      at(500, () => playButton(b)); },
  },
  {
    id: 'remove', title: 'Quitar con «Deshacer»', q: '¿Qué cambió?',
    vars: { remove: ['Quitar', '150 + 200 ms'], undo: ['Deshacer', 'vuelve resaltado'] },
    note: {
      remove: 'Se anima la tarjeta entera (región común): se desvanece y se achica apenas en 150 ms, y después su lugar se cierra en 200 ms y las de abajo suben. El aviso con «Deshacer» entra al terminar y se queda 5 s. Se usa para lo que se puede recuperar: quitar de una mochila, archivar. Lo que no se recupera pide confirmación antes.',
      undo: '«Deshacer» devuelve la tarjeta a su lugar: primero se abre el espacio (200 ms), después entra con fundido y el mismo resalte azul de lo guardado, para que se vea dónde quedó. El aviso sale.',
    },
    stage: () => `<div class="h2" style="font-size:18px">Rodilla derecha</div><div class="s" style="margin-top:-6px">Mochila · 3 documentos</div><div class="col" style="gap:0">${[['fileText', 'Orden médica · Resonancia', '28 oct · Orden'], ['activity', 'Hemograma completo', '15 oct · Resultado'], ['fileText', 'Autorización N.º 48213', '30 oct · Autorización']].map(([n, t, s], i) => `<div class="clp ${i === 1 ? 'rmv' : ''}"><div>${card(row('sky', n, t, s), 'tight' + (i === 1 ? ' rmc' : ''))}</div></div>`).join('')}</div><div class="tst"></div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const w = st.querySelector('.rmv'), c = st.querySelector('.rmc'), box = st.querySelector('.tst');
      at(300, () => c.classList.add('fadeout')); at(450, () => w.classList.add('gone'));
      at(650, () => { box.innerHTML = toast('Documento quitado', 'gray', 'trash', 'Deshacer'); box.firstElementChild.classList.add('tin'); });
      if (v === 'remove') at(5650, () => { const t = box.firstElementChild; if (t) { t.classList.remove('tin'); t.classList.add('tout'); } });
      if (v === 'undo') { at(1900, () => { const a = box.querySelector('.act'); if (a) a.classList.add('pressing'); });
        at(2020, () => { const t = box.firstElementChild; t.classList.remove('tin'); t.classList.add('tout'); w.classList.remove('gone'); });
        at(2220, () => { c.classList.remove('fadeout'); c.classList.add('hl'); }); }
    },
  },
  /* ─── carga y esperas (2026-12-02, pedido del usuario: umbral de Doherty y checklist 33–35 y 94–95 de brochbuilds.com/ux) ─── */
  {
    id: 'skel', title: 'Esqueleto y contenido', q: '¿Ya viene?',
    vars: { first: ['Primera vez', 'esqueleto → 150 ms'], cached: ['Con datos guardados', 'sin esqueleto'], slow: ['Si tarda', 'a los 10 s avisa'] },
    note: {
      first: 'Lo fijo (título, buscador, barra) se ve real desde el primer momento; solo lo que viene del servidor es esqueleto, con la forma exacta del contenido. Late con un pulso suave, uno solo para toda la pantalla (más tranquilo que un brillo que recorre). Aparece solo si la espera pasa de 200 ms y, si aparece, dura al menos 400 ms para no parpadear. El contenido llega con un fundido cruzado de 150 ms sin desplazarse: nada salta.',
      cached: 'Si ya hay datos guardados no hay esqueleto: se muestra lo de antes al instante y se actualiza de fondo. Lo que llega nuevo abre su lugar arriba y entra con el resalte azul de lo guardado; lo que ya estaba no se mueve de golpe.',
      slow: 'Si a los 10 s no llegó nada, el esqueleto se queda y debajo entra «Esto está tardando más de lo normal» con «Reintentar» (en la demo el tiempo va acortado). Lo que la persona hizo se conserva.',
    },
    stage: (v) => { const sk = () => `<div class="card tight"><div class="row"><span class="skb2" style="width:40px;height:40px;border-radius:12px"></span><div class="grow col" style="gap:7px"><span class="skb2" style="width:72%;height:12px"></span><span class="skb2" style="width:46%;height:10px"></span></div></div></div>`;
      const docs = [['fileText', 'Orden de resonancia', '28 oct · Orden'], ['activity', 'Hemograma completo', '15 oct · Resultado']];
      return `<div class="h2" style="font-size:18px">Documentos</div>${v === 'slow' ? '' : search('Buscar documentos')}<div class="sklist${v === 'cached' ? ' loaded' : ''}" style="position:relative"><div class="col skreal" style="gap:0">${v === 'cached' ? `<div class="clp gone sknew"><div>${card(row('sky', 'fileText', 'Fórmula · Metformina', 'Hoy · Fórmula'), 'tight hlc')}</div></div>` : ''}${docs.map(([n, t, s]) => `<div class="clp"><div>${card(row('sky', n, t, s), 'tight')}</div></div>`).join('')}</div>${v === 'cached' ? '' : `<div class="col sklayer" style="gap:10px">${sk()}${sk()}</div>`}</div>${v === 'slow' ? `<div class="sklate"><div class="s grow">Esto está tardando más de lo normal.</div>${btn('Reintentar', 'sec sm pressable', ic('rotate', 15, 'currentColor', 2.4))}</div>` : ''}`; },
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      if (v === 'first') at(1400, () => st.querySelector('.sklist').classList.add('loaded'));
      if (v === 'cached') { at(900, () => st.querySelector('.sknew').classList.remove('gone')); at(1150, () => st.querySelector('.hlc').classList.add('hl')); }
      if (v === 'slow') at(2200, () => st.querySelector('.sklate').classList.add('on'));
    },
  },
  /* 2026-12-02 (pedido del usuario): subir y leer siguen las pantallas «Subir documento · subiendo» y «Subir documento» del módulo
     Documentos, con las mismas piezas del kit (mback, card, tile, bar, field, select, banner, barra fija con el botón). */
  {
    id: 'upload', title: 'Subir un documento', q: '¿Cuánto falta?', tall: true,
    vars: { progress: ['Avance', 'porcentaje en la tarjeta y el botón'], fail: ['Si falla', 'la barra pasa a rojo'] },
    note: {
      progress: 'Es la pantalla «Subir documento · subiendo». La barra avanza con lo que de verdad se subió (solo hacia adelante, 200 ms por tramo) y el porcentaje se repite en la tarjeta del archivo y en el botón fijo, que queda deshabilitado: «Subiendo 70 %…». Debajo de la barra, en violeta, lo que viene: «después la IA lee el documento». Los datos del documento esperan en esqueleto con un solo pulso; sus etiquetas ya se ven, así nada salta cuando llegan. Lo lento empieza antes: la subida arranca al elegir el archivo.',
      fail: 'Si la subida se corta, la barra se queda donde llegó y pasa a rojo, el porcentaje deja lugar a «Reintentar» y el aviso de abajo dice qué pasó y qué hacer. El archivo elegido se conserva; no hay que volver a buscarlo.',
    },
    stage: () => `${mback('Subir archivo')}${card(`<div class="row">${tile('sky', 'fileText')}<div class="grow"><div class="t ell">orden_resonancia.pdf</div><div class="s">1,2 MB · 2 páginas</div></div><span class="t upp" style="font-variant-numeric:tabular-nums">0 %</span></div><div class="bar upbar2" style="height:8px;background:var(--primitive-color-blue-100)"><i style="width:100%;background:var(--color-brand-solid)"></i></div><div class="row g8 upn">${ic('sparkles', 16, 'var(--color-feature-ai-fg)')}<span class="s" style="color:var(--color-feature-ai-fg)">Subiendo… después la IA lee el documento (unos 10 s).</span></div>`)}${card(`<div class="h3">Datos del documento</div>${dkFields(false)}`, 'dk')}<div class="bbar dkbar">${btn('Subiendo 0 %…', 'block dkbtn', '', 'opacity:.5;box-shadow:none')}</div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const bar = st.querySelector('.upbar2'), fill = bar.firstElementChild, p = st.querySelector('.upp'), b = st.querySelector('.dkbtn'), n = st.querySelector('.upn');
      const set = pct => { fill.style.transform = `scaleX(${pct / 100})`; p.textContent = pct + ' %'; b.textContent = `Subiendo ${pct} %…`; };
      const steps = v === 'fail' ? [8, 19, 31, 44] : [8, 19, 31, 44, 58, 70, 83, 94, 100];
      steps.forEach((pct, i) => at(300 + i * 260, () => set(pct)));
      const end = 300 + steps.length * 260;
      if (v === 'fail') at(end + 300, () => { bar.classList.add('bad'); p.outerHTML = '<span class="link upp" style="font-size:13px">Reintentar</span>'; b.textContent = 'Guardar documento';
        n.classList.add('swap'); at(100, () => { n.innerHTML = `${errIc(14)}<span class="s" style="color:var(--color-danger-fg)">No pudimos subir el archivo. Revisa tu conexión e intenta de nuevo.</span>`; n.classList.remove('swap'); }); });
      else at(end + 150, () => { p.textContent = '100 %'; n.classList.add('swap'); b.textContent = 'Leyendo el documento…'; at(100, () => { n.innerHTML = `<span class="aisp">${ic('sparkles', 16, 'var(--color-feature-ai-fg)')}</span><span class="s" style="color:var(--color-feature-ai-fg)">La IA está leyendo el documento…</span>`; n.classList.remove('swap'); }); });
    },
  },
  {
    id: 'ai', title: 'La IA lee el documento', q: '¿Qué está haciendo?', tall: true,
    vars: { read: ['Leer y llenar', 'campos uno por uno · 80 ms'] },
    note: { read: 'Sigue a la subida y termina en la pantalla «Subir documento». Mientras la IA lee, el destello del aviso violeta respira y los campos siguen en esqueleto. Al terminar, el aviso abre su lugar como el banner «La IA lo clasificó como Orden médica», el archivo suma «Cambiar», los campos se llenan uno por uno (80 ms entre cada uno, máximo 6) con su marca «IA» y el botón fijo se habilita: «Guardar documento». Sin Helu: son datos clínicos y el mensaje lo da el banner.' },
    stage: () => `${mback('Subir archivo')}${card(`<div class="row">${tile('sky', 'fileText')}<div class="grow"><div class="t ell">orden_resonancia.pdf</div><div class="s">1,2 MB · 2 páginas<span class="aimax"> · máximo 10 MB</span></div></div><span class="link aich" style="font-size:13px">Cambiar</span></div><div class="aisw"><div class="aino"><div><div class="row g8">${'<span class="aisp">'}${ic('sparkles', 16, 'var(--color-feature-ai-fg)')}</span><span class="s" style="color:var(--color-feature-ai-fg)">La IA está leyendo el documento…</span></div></div></div><div class="aibn"><div><div class="banner" style="background:var(--color-feature-ai-bg);color:var(--color-feature-ai-fg)">${ic('sparkles', 18, 'var(--color-feature-ai-fg)')}<div class="grow"><div class="t">La IA lo clasificó como Orden médica</div><div class="s" style="color:var(--color-feature-ai-fg)">Revisa los datos marcados con «IA» antes de guardar.</div></div></div></div></div></div>`, 'aifile')}${card(`<div class="h3">Datos del documento</div>${dkFields(true)}`, 'dk')}<div class="bbar dkbar">${btn('Leyendo el documento…', 'block dkbtn', '', 'opacity:.5;box-shadow:none')}</div>`,
    play(st) { st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const f = st.querySelector('.aifile'), b = st.querySelector('.dkbtn');
      at(2200, () => { f.classList.add('read');
        st.querySelectorAll('.dk .inp.skl').forEach((x, i) => at(250 + i * 80, () => x.classList.remove('skl')));
        at(250 + 4 * 80 + 100, () => { b.style.opacity = ''; b.textContent = 'Guardar documento'; st.querySelector('.dk').classList.add('done'); hapFire(st, 'success'); }); });
    },
  },
  {
    id: 'search', title: 'Buscar y filtrar', q: '¿Me escuchó?',
    vars: { results: ['Con resultados', 'atenúa · 150 ms'], none: ['Sin resultados', 'vacío en 150 ms'] },
    note: {
      results: 'Se busca 250 ms después de la última letra. Mientras llegan los resultados, los de antes se quedan en su lugar atenuados al 50 % y el Latido late en el buscador en lugar de la ✕: nunca se vacía la lista ni aparece un esqueleto por letra. Al llegar, los que siguen no cambian, los que salen se desvanecen en 100 ms y su lugar se cierra, y la lista vuelve a opacidad completa.',
      none: 'Si no hay nada, la lista se va y entra el estado vacío «Sin resultados» con un fundido de 150 ms: Helu pensando, dónde se buscó y qué probar. Si un filtro deja la lista vacía, el estado vacío ofrece quitarlo.',
    },
    stage: () => `<div class="search srb">${ic('search', 18, 'var(--color-text-muted)')}<span class="grow srq" style="color:var(--tx)"></span><span class="srt"><span class="srx">${ic('x', 16, 'var(--color-text-muted)', 2.4)}</span><span class="mkw lvw srl" data-kind="line" data-s="idle" data-z="14" style="width:22px;height:14px;color:var(--b)"></span></span></div>
      <div class="col srlist" style="gap:0">${[['fileText', 'Resonancia de rodilla', '28 oct · Orden', 1], ['fileText', 'Orden médica · Resonancia', '28 oct · Orden', 1], ['activity', 'Hemograma completo', '15 oct · Resultado', 0], ['shield', 'Autorización N.º 48213', '30 oct · Autorización', 0]].map(([n, t, s, m]) => `<div class="clp ${m ? 'srm' : 'srn'}"><div>${card(row('sky', n, t, s), 'tight')}</div></div>`).join('')}</div>
      <div class="srempty col center" style="gap:8px;text-align:center"><div class="mkw lvw sreh" data-kind="prem" data-s="think" data-z="64" style="width:54px;height:64px"></div><div class="h3">No encontramos «radio»</div><div class="s" style="max-width:240px">Buscamos en todos tus documentos. Revisa cómo se escribe.</div></div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const q = st.querySelector('.srq'), sb = st.querySelector('.srb'), list = st.querySelector('.srlist'), l = st.querySelector('.srl'), word = v === 'none' ? 'radio' : 'reso';
      [...word].forEach((_, i) => at(300 + i * 110, () => { q.textContent = word.slice(0, i + 1); sb.classList.add('typed'); }));
      const t0 = 300 + word.length * 110 + 250;
      at(t0, () => { list.classList.add('dim'); sb.classList.add('busy'); if (window.setMk) setMk(l, 'think'); });
      at(t0 + 1100, () => { sb.classList.remove('busy'); if (window.setMk) setMk(l, 'idle');
        (v === 'none' ? st.querySelectorAll('.clp') : st.querySelectorAll('.srn')).forEach(c => { c.querySelector('.card').classList.add('fadeout'); at(100, () => c.classList.add('gone')); });
        at(100, () => list.classList.remove('dim')); if (v === 'none') at(300, () => st.querySelector('.srempty').classList.add('on')); });
    },
  },
  {
    id: 'pull', title: 'Tirar para actualizar', q: '¿Funcionó?',
    vars: { pull: ['Tirar y soltar', 'Latido → ✓ · 1 s'], fail: ['Si falla', '2,5 s · «!» rojo'] },
    note: { pull: 'Mientras se tira, la píldora dice cuándo se actualizó por última vez (no carga nada todavía, así que no late nada). Al soltar pasado el punto de recarga, el Latido late con «Actualizando…» y se dobla en ✓ con «Actualizado ahora» aunque no haya nada nuevo; se queda 1 s, se desvanece en 150 ms y el contenido vuelve arriba en 250 ms. Solo el gesto muestra la píldora; las recargas de fondo no.',
      fail: 'Si la recarga falla, el Latido se desvanece (nunca queda plano) y la píldora pasa con un fundido cruzado al «!» rojo y «No pudimos actualizar» en texto oscuro, como todo aviso pasajero (Sistema › Errores); se queda 2,5 s. Los datos de antes siguen en pantalla, quietos: nada se vacía.' },
    stage: () => `<div class="plpill"><span class="plic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-secondary)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg></span><span class="mkw lvw pll" data-kind="line" data-s="idle" data-z="14" style="width:22px;height:14px;color:var(--b)"></span><span class="plt">Actualizado hace 3 min</span></div><div class="plbody col" style="gap:10px"><div class="h2" style="font-size:18px">Hoy</div>${card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', chip('✓ Tomado', 'gr')), 'tight')}${card(row('pk', 'calendarDays', 'Control de cardiología', 'Jue 5 nov · 10:00 a. m.'), 'tight')}${card(row('well', 'heart', '¿Cómo te sientes hoy?', 'Estado de ánimo · 1 minuto'), 'tight')}</div>`,
    play(st) { st.innerHTML = this.stage(); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const b = st.querySelector('.plbody'), p = st.querySelector('.plpill'), l = st.querySelector('.pll'), t = st.querySelector('.plt');
      const swap = (txt) => { t.style.opacity = 0; at(100, () => { t.textContent = txt; t.style.opacity = 1; }); };
      at(250, () => { st.classList.add('pulling'); });
      at(650, () => p.classList.add('on'));
      at(1150, () => { st.classList.remove('pulling'); st.classList.add('held'); p.classList.add('live'); if (window.setMk) setMk(l, 'think'); swap('Actualizando…'); });
      if (st.dataset.v === 'fail') {
        at(2550, () => { l.style.opacity = 0; if (window.setMk) setMk(l, 'idle'); t.style.opacity = 0; });
        at(2650, () => { p.classList.remove('live'); p.querySelector('.plic').innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger-solid)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>'; t.textContent = 'No pudimos actualizar'; p.classList.add('bad'); t.style.opacity = 1; });
        at(5150, () => p.classList.remove('on'));
        at(5300, () => st.classList.remove('held'));
        return;
      }
      at(2550, () => { l.style.color = 'var(--color-success-solid)'; if (window.setMk) setMk(l, 'cele'); swap('Actualizado ahora'); });
      at(3550, () => p.classList.remove('on'));
      at(3700, () => st.classList.remove('held'));
    },
  },
  /* ─── navegación (2026-12-02, pedido del usuario: modelo mental, proximidad y consistencia de brochbuilds.com/ux).
     Siguen movimiento-interacciones.md §3–§4 y las pantallas Documentos, Agenda › Citas, Nueva cita, ¿Descartar los cambios?,
     el modal web de Nueva cita y «Modo gestión (Inicio de Juan)». La dirección dice qué pasó: entrar a un detalle sube,
     una tarea temporal sube desde abajo y se cierra hacia abajo, lo hermano cambia en el lugar. ─── */
  {
    id: 'back', title: 'Volver', q: '¿Dónde estoy?', tall: true,
    vars: { btn: ['Botón ‹', 'fundido + baja 10 px · 180 ms'], edge: ['Gesto de borde', 'sigue al dedo'], cancel: ['Suelta antes', 'vuelve a su lugar'] },
    note: {
      btn: 'Con el botón ‹ el detalle hace lo inverso de entrar: se desvanece y baja 10 px en 180 ms (salir siempre más rápido que entrar) y debajo queda la lista como estaba, en el mismo lugar del desplazamiento.',
      edge: 'Desde el borde izquierdo la pantalla sigue al dedo: nunca se bloquea el gesto del sistema. La lista asoma debajo y la sombra del detalle marca qué se está moviendo. Al soltar pasada la mitad (o con un deslizamiento rápido) termina de irse en 250 ms con la curva de salida.',
      cancel: 'Si se suelta antes de la mitad y sin velocidad, el detalle vuelve a su lugar en 200 ms: nada cambió. El gesto se puede cancelar en cualquier momento.',
    },
    stage: () => miniPhone(`${mtitle('Documentos')}${search('Buscar documentos')}${[['fileText', 'Orden médica · Resonancia', '28 oct · Orden'], ['activity', 'Hemograma completo', '15 oct · Resultado'], ['shield', 'Autorización N.º 48213', '30 oct · Autorización']].map(([n, t, d]) => card(row('sky', n, t, d, ic('chevR', 18, 'var(--color-text-muted)')), 'tight')).join('')}`,
      { tab: 'docs', over: `<div class="bksh"></div><div class="bkd">${mback('Orden médica')}${card(`${row('sky', 'fileText', 'Resonancia magnética de rodilla', 'Orden · 28 oct · Dr. Castillo')}<div class="divider"></div><div class="s">Rodilla derecha · Ortopedia · Vigente hasta el 28 ene</div>`)}${btn('Compartir', 'sec block', ic('share', 16, 'currentColor'))}</div><span class="tch"></span>` }),
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); fitMini(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const d = st.querySelector('.bkd'), sh = st.querySelector('.bksh'), t = st.querySelector('.tch'), b = d.querySelector('.iconbtn');
      if (v === 'btn') { at(500, () => b.classList.add('pressing')); at(600, () => { b.classList.remove('pressing'); d.classList.add('out'); sh.style.opacity = 0; }); return; }
      const far = v === 'edge' ? 45 : 26;
      at(400, () => t.classList.add('on'));
      at(520, () => { d.classList.add('drag'); t.classList.add('drag'); d.style.transform = `translateX(${far}%)`; t.style.transform = `translateX(${far * 3.9}px)`; sh.style.opacity = 1 - far / 100; });
      at(1000, () => { d.classList.remove('drag'); t.classList.remove('drag', 'on'); if (v === 'edge') { d.style.transform = 'translateX(100%)'; sh.style.opacity = 0; } else { d.classList.add('back'); d.style.transform = ''; sh.style.opacity = 1; } });
    },
  },
  {
    id: 'seg', title: 'Pestañas internas', q: '¿Dónde estoy?', tall: true,
    vars: { swap: ['Citas → Medicamentos', 'indicador 250 ms · fundido cruzado'] },
    note: { swap: 'Es Agenda › Citas. Al tocar «Medicamentos», el indicador blanco del segmentado se desliza hasta la opción (250 ms) y el texto cambia de color; el contenido hace un fundido cruzado: la lista de citas sale en 100 ms y la de medicamentos entra en 250 ms subiendo 4 px. Nada se desliza de lado (eso significaría «bajé un nivel»), nunca hay dos listas encimadas y el título y sus botones no se mueven.' },
    stage: () => miniPhone(`${agTop()}${agSeg(1)}<div class="col sgc" style="gap:12px">${agCitas()}</div>`, { tab: 'agenda' }),
    play(st) { st.innerHTML = this.stage(); fitMini(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const sg = st.querySelector('.sgx'), it = sg.querySelectorAll(':scope>div'), ind = sg.querySelector('.sgi'), c = st.querySelector('.sgc');
      const place = el => { ind.style.width = el.offsetWidth + 'px'; ind.style.transform = `translateX(${el.offsetLeft}px)`; };
      ind.style.transition = 'none'; place(it[1]); void ind.offsetWidth; ind.style.transition = '';
      at(600, () => it[2].classList.add('pressing'));
      at(700, () => { it[2].classList.remove('pressing'); it[1].classList.remove('on'); it[2].classList.add('on'); place(it[2]); fadeBlock(c, agMeds(), at); });
    },
  },
  {
    id: 'create', title: 'Formulario de creación', q: '¿Dónde estoy?', tall: true,
    vars: { open: ['Abrir', 'sube desde abajo · 350 ms'], close: ['Cerrar sin cambios', 'baja · 250 ms'], discard: ['Cerrar con cambios', 'pregunta antes'] },
    note: {
      open: 'El «+» de Agenda abre «Nueva cita» como una tarea temporal: sube desde abajo y cubre la pantalla en 350 ms con la curva de salida, sin rebote. No entra desde la derecha porque no es un nivel más de Agenda.',
      close: 'Sin cambios, ‹ la cierra hacia abajo en 250 ms (salir más rápido que entrar) y Agenda queda como estaba, en Citas.',
      discard: 'Con algo escrito, ‹ no la cierra de golpe: el fondo se oscurece y entra «¿Descartar los cambios?» (escala 0,96 → 1 con fundido, 200 ms). «Seguir editando» va arriba y es secundario (la opción segura, como en los demás diálogos); «Descartar», en rojo. Con «Descartar», el diálogo sale en 150 ms y la pantalla baja.',
    },
    stage: (v) => miniPhone(`${agTop()}${agSeg(1)}${agCitas()}`, { tab: 'agenda', over: `<div class="crsh${v === 'open' ? '' : ' on'}">${mback('Nueva cita')}${card(`<div class="h3">Fecha y hora</div><div class="row g10"><div class="grow">${field('Fecha', v === 'discard' ? { icon: 'calendar', val: 'Jue 5 nov' } : { icon: 'calendar', ph: 'Elegir' })}</div><div class="grow">${field('Hora', v === 'discard' ? { icon: 'clock', val: '10:00 a. m.' } : { icon: 'clock', ph: 'Elegir' })}</div></div>`)}${card(`<div class="h3">Modalidad y lugar</div>${seg(['Presencial', 'Virtual', 'Domiciliaria'], 0)}${field('Lugar', v === 'discard' ? { icon: 'mapPin', val: 'Calle 93 #15-20, Bogotá' } : { icon: 'mapPin', ph: 'Ej: Calle 123, Bogotá' })}`)}<div class="bbar">${btn('Guardar cita', 'block')}</div></div><div class="crov"></div><div class="crdlg"><div class="h2" style="font-size:19px">¿Descartar los cambios?</div><div class="sub" style="font-size:14px">Tu nueva cita no se guardará.</div><div class="col g10" style="width:100%">${btn('Seguir editando', 'sec block')}${btn('Descartar', 'block crdel', '', 'background:var(--color-danger-solid);--edge:var(--color-danger-edge)')}</div></div>` }),
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); fitMini(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const sh = st.querySelector('.crsh'), plus = st.querySelector('.agplus'), bk = sh.querySelector('.iconbtn'), ov = st.querySelector('.crov'), dg = st.querySelector('.crdlg');
      const close = () => { sh.classList.add('closing'); sh.classList.remove('on'); };
      if (v === 'open') { at(500, () => plus.classList.add('pressing')); at(600, () => { plus.classList.remove('pressing'); sh.classList.add('on'); }); return; }
      at(700, () => bk.classList.add('pressing'));
      if (v === 'close') { at(800, () => { bk.classList.remove('pressing'); close(); }); return; }
      at(800, () => { bk.classList.remove('pressing'); ov.classList.add('on'); dg.classList.add('on'); });
      at(2200, () => dg.querySelector('.crdel').classList.add('pressing'));
      at(2320, () => { dg.querySelector('.crdel').classList.remove('pressing'); dg.classList.add('out'); ov.classList.add('out'); });
      at(2470, () => { dg.classList.remove('on'); ov.classList.remove('on'); close(); });
    },
  },
  {
    id: 'webmodal', title: 'Modal web', q: '¿Dónde estoy?',
    vars: { open: ['Abrir', '0,96 → 1 · 250 ms'], close: ['Cerrar con Esc', '150 ms · el foco vuelve'] },
    note: {
      open: 'En la web, «Nueva cita» abre el modal sobre la página: el fondo pasa a 50 % con fundido y el modal crece de 0,96 a 1 con fundido, en 250 ms. El foco entra al primer campo y queda atrapado dentro mientras el modal esté abierto.',
      close: 'Esc, la ×, «Cancelar» o un clic afuera lo cierran en 150 ms (salir más rápido que entrar) y el foco vuelve al botón que lo abrió, para seguir con el teclado desde ahí. Si hay cambios, primero pregunta «¿Descartar los cambios?», como en el móvil.',
    },
    stage: (v) => `<div class="wmini">${web({ sel: 'agenda', title: 'Agenda médica', sub: 'Citas, medicamentos y bienestar', act: wnew('Nueva cita').replace('class="btn ', 'class="btn wtrg '), over: `<div class="overlay wov${v === 'close' ? ' on' : ''}"></div><div class="modal wmd${v === 'close' ? ' on' : ''}" style="top:24px"><div class="mhd"><div class="row"><div class="h2 grow">Nueva cita</div>${xbtn()}</div></div>${msec('Fecha y hora', `<div class="row g10"><div class="grow">${field('Fecha', { icon: 'calendar', ph: 'Elegir' }).replace('class="inp', 'class="inp wf1')}</div><div class="grow">${field('Hora', { icon: 'clock', ph: 'Elegir' })}</div></div>`)}${msec('Modalidad y lugar', `${seg(['Presencial', 'Virtual', 'Domiciliaria'], 0)}${field('Lugar', { icon: 'mapPin', ph: 'Ej: Calle 123, Bogotá' })}`)}${mfoot('Cancelar', 'Guardar cita')}</div>` }, `<div style="width:560px">${seg(['Calendario', 'Citas', 'Medicamentos', 'Bienestar'], 1)}</div>${'<div class="card" style="height:110px;opacity:.7"></div>'.repeat(3)}`)}</div><span class="kbd">Esc</span>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const w = st.querySelector('.wmini'), md = st.querySelector('.wmd'), ov = st.querySelector('.wov'), tr = st.querySelector('.wtrg'), f1 = st.querySelector('.wf1'), kb = st.querySelector('.kbd');
      /* encuadre: del borde izquierdo del modal al botón «Nueva cita» */
      /* ancho: desde el título de la página; angosto: desde el borde del modal */
      const h1 = w.querySelector('.h1'), x0 = st.clientWidth >= 700 && h1 ? h1.offsetLeft - 32 : md.offsetLeft - 40, x1 = tr.offsetLeft + tr.offsetWidth + 28, k = Math.min(1, st.clientWidth / (x1 - x0)), pad = (st.clientWidth / k - (x1 - x0)) / 2;
      w.style.transform = `scale(${k}) translateX(${pad - x0}px)`;
      st.style.height = Math.ceil((md.offsetTop + md.offsetHeight + 28) * k) + 'px';
      if (v === 'open') { at(500, () => tr.classList.add('pressing')); at(600, () => { tr.classList.remove('pressing'); ov.classList.add('on'); md.classList.add('on'); }); at(900, () => f1.classList.add('focus')); return; }
      f1.classList.add('focus');
      at(700, () => kb.classList.add('on'));
      at(900, () => { kb.classList.remove('on'); f1.classList.remove('focus'); ov.classList.add('out'); md.classList.add('out'); ov.classList.remove('on'); md.classList.remove('on'); });
      at(1080, () => tr.classList.add('focus'));
    },
  },
  {
    id: 'manage', title: 'Modo gestión', q: '¿De quién es esto?', tall: true,
    vars: { enter: ['Entrar', 'fundido + iniciales'], exit: ['Salir', 'vuelve a tu cuenta'] },
    note: {
      enter: 'Al elegir «Gestionar» en Dependientes, el contenido hace un fundido cruzado (sale en 100 ms, entra en 250 ms subiendo 4 px) a la agenda de Juan, y el botón de Inicio cambia el ícono por sus iniciales «JP» con el borde violeta de su contexto, que aparece en 250 ms. Esa marca queda fija en todas las pantallas mientras dure: el cambio de contexto se ve y no se olvida. Sin banner.',
      exit: 'Al volver a la cuenta propia pasa lo mismo al revés: el contenido vuelve a la agenda de Alejandra con un fundido cruzado y el botón de Inicio pierde las iniciales y el borde violeta.',
    },
    stage: (v) => miniPhone(`<div class="col mgc" style="gap:14px">${mgHome(v === 'exit')}</div>`, v === 'exit' ? { tab: 'inicio', manage: { ini: 'JP', ring: '#7C3AED' } } : { tab: 'inicio' }),
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); fitMini(st); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const c = st.querySelector('.mgc'), tw = st.querySelector('.tab.center .tw'), juan = v === 'enter';
      if (juan) tw.style.border = '3px solid transparent';
      at(700, () => { hapFire(st, 'light'); fadeBlock(c, mgHome(juan), at, () => { if (window.mountLive) mountLive(c); }); tw.classList.add('twout'); });
      at(800, () => { tw.innerHTML = juan ? '<span style="font:700 13px Inter;color:#fff">JP</span>' : ic('layoutDashboard', 24, '#fff', 2);
        tw.style.borderColor = juan ? '#7C3AED' : 'transparent'; tw.style.boxShadow = juan ? '0 4px 8px color-mix(in srgb,#7C3AED 40%,transparent)' : ''; tw.classList.remove('twout'); });
    },
  },
  /* ─── gestos (2026-12-02, pedido del usuario: manipulación directa y física de soltar, brochbuilds.com/ux).
     Siguen movimiento-interacciones.md §4 (arrastrar la hoja) y §4b (acciones al deslizar) sobre «Agenda › Medicamentos»,
     «Más · Medicamento», «Cita · deslizar a la izquierda», «Medicamento · deslizar a la derecha» y «D1 · Asomo la primera vez».
     En A + C sin rebote: el ícono que en la v2 rebotaba crece con la curva de salida. ─── */
  {
    id: 'sdrag', title: 'Arrastrar la hoja', q: '¿Lo muevo yo?', tall: true,
    vars: { close: ['Bajar y soltar', 'más del 30 % · cierra 220 ms'], back: ['Soltar antes', 'vuelve sin pasarse · 380 ms'], flick: ['Deslizar rápido', 'más de 800 px/s · cierra'], up: ['Tirar hacia arriba', 'se resiste · hasta 16 px'] },
    note: {
      close: 'La hoja «Más» sigue al dedo (después de 8 px, para no confundir un toque con un arrastre) y el fondo se aclara a medida que baja. Al soltar pasado el 30 % de su alto se cierra en 220 ms con la curva de entrada: la distancia ya dice qué quería la persona.',
      back: 'Si se suelta antes del 30 % y sin velocidad, la hoja vuelve a su lugar en 380 ms con su resorte amortiguado: frena al llegar y no se pasa de largo. Nada cambió.',
      flick: 'Un deslizamiento corto pero rápido (más de 800 px/s al soltar) también la cierra: la intención cuenta más que la distancia. Se cierra igual que siempre, en 220 ms.',
      up: 'Hacia arriba la hoja ya está en su alto: se resiste, avanza un cuarto de lo que se mueve el dedo, hasta 16 px, y vuelve en 200 ms. Dice «hasta aquí» sin rebote ni sacudida.',
    },
    stage: () => miniPhone(`${agTop()}${agSeg(2)}${agMeds()}`, { tab: 'agenda', over: `<div class="overlay gsov"></div><div class="sheet gsh"><div class="grab"></div>${sheetHead('am', 'pill', 'MEDICAMENTO · CADA 12 HORAS', 'Metformina 850 mg')}${card(gOpt('check', 'Registrar toma', 'Próxima: hoy 1:00 p. m.') + gOpt('edit', 'Editar') + gOpt('plus', 'Nuevo ciclo') + gOpt('list', 'Historial de tomas'), 'tight')}${card(gDel('trash', 'Eliminar medicamento', 'Se borran sus ciclos, tomas y recordatorios'), 'tight')}</div><span class="gfg"></span>` }),
    play(st) { const v = st.dataset.v; st._g = (st._g || 0) + 1; st.innerHTML = this.stage(); fitMini(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const sh = st.querySelector('.gsh'), ov = st.querySelector('.gsov'), f = st.querySelector('.gfg'), H = sh.offsetHeight, g = inPhone(st, sh.querySelector('.grab'));
      const put = y => { sh.style.transform = `translateY(${y}px)`; ov.style.opacity = Math.max(0, 1 - Math.max(0, y) / H); };
      const fput = y => { f.style.transform = `translate(${g.x + g.w / 2}px,${g.y + 16 + y}px)`; };
      const sheetAt = y => y < 0 ? Math.max(-16, y / 4) : Math.max(0, y - 8);
      fput(0);
      const path = { close: [[0, 0], [140, 0], [760, .46 * H, 'lin'], [800, .46 * H + 4, 'lin']], back: [[0, 0], [140, 0], [640, .2 * H], [820, .2 * H]], flick: [[0, 0], [140, 0], [205, .16 * H, 'lin']], up: [[0, 0], [140, 0], [640, -80], [820, -80]] }[v];
      at(450, () => { f.classList.add('on'); finger(st, path, y => { put(sheetAt(y)); fput(y); }, (y, vel) => { f.classList.remove('on'); const p = sheetAt(y);
        if (y > .3 * H || vel * 1000 > 800) tween(st, p, H + 24, 220, EZ.in, put); else tween(st, p, 0, y < 0 ? 200 : 380, EZ.out, put); }); });
    },
  },
  {
    id: 'swipe', title: 'Deslizar una tarjeta', q: '¿Qué pasa si suelto?', tall: true,
    vars: { open: ['Abrir acciones', 'pasa la mitad · queda abierta'], back: ['Soltar antes', 'se cierra · 180 ms'], apply: ['Deslizar completo', 'pasa el 60 % · aplica «Tomar»'], none: ['Lado sin acción', 'se resiste · hasta 24 px'], peek: ['Primera vez', 'asoma 44 px · 350 ms'] },
    note: {
      open: 'Es Agenda › Citas. La tarjeta sigue al dedo 1:1 y debajo crecen «Más» y «Reprogramar», cada uno con la mitad del espacio y la principal en el extremo. Al soltar pasada la mitad de los paneles (96 px) se queda abierta en 192 px, en 250 ms con la curva de salida. Tocar fuera, hacer scroll o abrir otra la cierra.',
      back: 'Si se suelta antes de la mitad de los paneles y sin velocidad, la tarjeta vuelve en 180 ms. Un movimiento rápido hacia afuera solo la abre: la velocidad nunca aplica una acción.',
      apply: 'En Medicamentos, deslizar a la derecha es «Tomar». Al pasar el 60 % del ancho el panel se estira y su ícono crece (150 ms, sin rebote): soltar ahí aplica. La tarjeta vuelve en 250 ms con el ícono todavía grande y recién entonces «Tomar» pasa a «Tomado» con un fundido cruzado y entra el aviso con «Deshacer» (5 s). Nunca es una acción destructiva.',
      none: 'Una cita futura no tiene acción a la derecha: «Asistí» aparece recién a la hora de la cita. La tarjeta se resiste, avanza un cuarto de lo que se mueve el dedo, hasta 24 px, y vuelve en 180 ms. No aparece ningún panel.',
      peek: 'La primera vez que se abre una lista, la primera tarjeta se corre 44 px mostrando el azul de la acción y vuelve (350 ms), y Helu explica el gesto. No se repite. Las mismas acciones siguen en «Más», al mantener presionada la tarjeta y en VoiceOver: nada depende solo del gesto.',
    },
    stage: (v) => v === 'apply'
      ? miniPhone(`${agTop()}${agSeg(2)}${swRow(card(row('am', 'pill', 'Metformina 850 mg', '1:00 p. m. · 1 tableta', `<span class="swact">${btn('Tomar', 'ok sm')}</span>`), 'tight'), 'L', swP('swmain swok', 'check', 'Tomar'))}${[['Losartán 50 mg', '7:00 a. m. · todos los días'], ['Atorvastatina 20 mg', '9:00 p. m. · todos los días']].map(([t, d]) => card(row('am', 'pill', t, d, ic('chevR', 18, 'var(--color-text-muted)')), 'tight')).join('')}`, { tab: 'agenda', over: '<div class="tst" style="top:58px"></div><span class="gfg"></span>' })
      : miniPhone(`${agTop()}${agSeg(1)}${swRow(gCita(G_CITAS[0]), 'R', v === 'none' ? '' : swP('swmore', 'more', 'Más') + swP('swmain', 'calendar', 'Reprogramar'))}${G_CITAS.slice(1).map(gCita).join('')}${v === 'peek' ? `<div class="hint ghint"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="32" style="width:28px;height:32px;flex:none"></div><span class="grow">Desliza una tarjeta a la izquierda para ver sus acciones.</span></div>` : ''}`, { tab: 'agenda', over: '<span class="gfg"></span>' }),
    play(st) { const v = st.dataset.v; st._g = (st._g || 0) + 1; st.innerHTML = this.stage(v); fitMini(st); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      st._rev = st._arm = 0; const r = st.querySelector('.swr'), c = r.querySelector('.swc'), a = r.querySelector('.swa'), f = st.querySelector('.gfg'), b = inPhone(st, c);
      const W = c.offsetWidth, open = a ? a.children.length * 96 : 0, apply = Math.max(.6 * W, open + 24), dir = v === 'apply' || v === 'none' ? 1 : -1;
      const put = p => { c.style.transform = `translateX(${p}px)`; if (a) a.style.width = Math.abs(p) > .5 ? Math.abs(p) + 20 + 'px' : '0'; };
      const cardAt = x => { if (!a) return Math.min(24, Math.max(-24, x / 4)); const d = Math.abs(x), p = d <= .9 * W ? d : .9 * W + (d - .9 * W) * .4; return Math.sign(x) * p; };
      const fx = b.x + (dir < 0 ? b.w - 70 : 70), fput = x => { f.style.transform = `translate(${fx + x}px,${b.y + b.h / 2}px)`; };
      if (v === 'peek') {
        at(500, () => { a.classList.add('peek'); tween(st, 0, -44, 175, EZ.out, put, () => tween(st, -44, 0, 175, EZ.in, put)); });
        at(900, () => { const h = st.querySelector('.ghint'); h.classList.add('on'); const m = h.querySelector('.mkw'); if (window.setMk) setMk(m, 'say'); });
        return;
      }
      fput(0);
      const path = { open: [[0, 0], [640, -205], [800, -200]], back: [[0, 0], [460, -70], [620, -66]], apply: [[0, 0], [680, 246], [820, 246]], none: [[0, 0], [460, 92], [620, 92]] }[v];
      at(450, () => { f.classList.add('on'); finger(st, path, x => { const p = cardAt(x); put(p); fput(x); if (a) { const d = Math.abs(p), on = d >= apply; if (!st._rev && d >= open) { st._rev = 1; hapFire(st, 'selection'); } if (on !== !!st._arm) { st._arm = on; hapFire(st, on ? 'medium' : 'selection'); } a.classList.toggle('apply', on); } }, (x) => { f.classList.remove('on'); const p = cardAt(x), d = Math.abs(p);
        if (a && d >= apply) { tween(st, p, 0, 250, EZ.out, put, () => { a.classList.remove('apply'); const s = st.querySelector('.swact');
          fadeBlock(s, chip('Tomado', 'gr', ic('check', 12, 'currentColor', 3)), at);
          const box = st.querySelector('.tst'); box.innerHTML = toast('Toma registrada', 'gr', 'check', 'Deshacer'); const t = box.firstElementChild; void t.offsetWidth; t.classList.add('tin'); at(5000, () => { t.classList.remove('tin'); t.classList.add('tout'); }); }); }
        else if (a && d >= open / 2) tween(st, p, Math.sign(p) * open, 250, EZ.out, put);
        else tween(st, p, 0, 180, EZ.out, put); }); });
    },
  },
  /* ─── háptica (2026-12-02): el vocabulario de seis toques y lo que no vibra ─── */
  {
    id: 'hapkit', title: 'Los seis toques', q: '¿Lo sentí?', tall: true,
    vars: { all: ['Los seis', 'de más suave a más fuerte'], never: ['Cuándo no', 'sin vibración'] },
    note: {
      all: 'Seis toques, cada uno con un solo significado, como el color. La fuerza va con la importancia: un tic al deslizar, una doble vibración solo cuando algo importante salió bien. Acompaña un cambio que se ve, en el mismo instante, y nunca es la única señal. Toca una fila para sentirla: vibra en Android con Chrome; en iPhone y en el computador se ve. En las demos de arriba el indicador «Háptica» marca el momento exacto.',
      never: 'Casi nada vibra: así, cuando algo vibra, significa algo. Si un control nativo ya trae su propia háptica (el interruptor, el selector de fecha), no se suma otra. Con «Reducir movimiento» la háptica se mantiene; si la persona apagó la vibración del sistema, no suena.',
    },
    stage: (v) => `<div class="col hkl">${v === 'never'
      ? HAP_NEVER.map(([t, w]) => `<div class="hkr nv"><span class="hw"><i class="hz"></i></span><span><span class="hkn">${t}</span><span class="hkw">${w}</span></span></div>`).join('')
      : Object.keys(HAP).map(k => `<div class="hkr k-${k}" data-k="${k}" role="button" tabindex="0" aria-label="${HAP[k].n}: ${HAP_WHEN[k]}"><span class="hw">${hapBars(k, 1.6)}</span><span><span class="hkn">${HAP[k].n}</span><span class="hka">${HAP[k].api}</span><span class="hkw">${HAP_WHEN[k]}</span></span></div>`).join('')}</div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const rows = [...st.querySelectorAll('.hkr')];
      if (v === 'never') { rows.forEach((r, i) => at(150 + i * 60, () => r.classList.add('on'))); return; }
      rows.forEach((r, i) => { r.classList.add('on'); const go = () => { hkGo(r); hapVibrate(r.dataset.k); };
        r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        at(400 + i * 900, () => { hkGo(r); hapVibrate(r.dataset.k); }); });
    },
  },
  /* ─── progreso (2026-12-02, pedido del usuario: gradiente de meta, efecto Zeigarnik y progreso regalado de brochbuilds.com/ux).
     Siguen movimiento-interacciones.md §5–§7 («Paso de misión completado», «Acción bloqueada», «Anillos y barras de progreso»)
     y las pantallas «Detalle de misión», «Paso desbloqueado», «Paso que no aplica» e «Inicio · primer uso». En A + C sin rebote. ─── */
  {
    id: 'mstep', title: 'Paso de misión', q: '¿Funcionó? ¿Qué sigue?', tall: true,
    vars: { done: ['Completar', 'nodo ✓ → riel → siguiente'], skip: ['No aplica', 'gris con guion'], locked: ['Paso bloqueado', '«todavía no» · 320 ms'] },
    note: {
      done: 'Es «Paso desbloqueado». Al confirmar el paso en su hoja («Ya estoy listo»), el cambio se ve al instante (es optimista): el nodo se achica a su tamaño de hecho, pasa a verde y el ✓ se dibuja; la fila deja la tarjeta «AHORA» y muestra «Completado · hoy». El riel se llena de verde hasta el siguiente nodo (700 ms) y recién ahí ese nodo se enciende: crece, pasa a azul con su halo y su tarjeta aparece. Arriba, el contador gira y la barra avanza; entra el aviso «¡Listo! Sigue: …». Sin rebote: el avance se lee por el riel, no por un salto.',
      skip: 'Es «Paso que no aplica». Igual que completar, pero el nodo queda gris con guion y la fila dice «No aplica»: no es un error, así que nada es rojo. El riel sigue verde porque la misión avanzó, y el siguiente paso se enciende.',
      locked: 'Al tocar un paso que todavía no está disponible, el nodo hace un gesto corto de «todavía no»: se mueve 4 px a cada lado dos veces y se detiene, cada vez menos (320 ms, sin rebote). Es la respuesta en el mismo lugar del toque (proximidad) y llega antes de 100 ms (Doherty). No es un error: nada se pone rojo, solo se mueve el nodo (no la fila ni la pantalla) y el aviso de arriba dice qué hay que completar antes («Primero completa: …»), porque el movimiento nunca es la única señal. Se usa solo para lo bloqueado; un error de formulario sigue sin sacudida. Con «Reducir movimiento» el nodo queda quieto y basta el aviso.',
    },
    stage: () => `${msHead(1)}${msTimeline(1)}<div class="tst"></div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const rows = st.querySelectorAll('.msr'), r1 = rows[1], r2 = rows[2], r3 = rows[3], box = st.querySelector('.tst');
      const show = (html, ms) => { box.innerHTML = html; const t = box.firstElementChild; t.classList.add('tin'); at(ms, () => { t.classList.remove('tin'); t.classList.add('tout'); }); };
      const nodeTo = (r, k) => { const n = r.querySelector('.nd'); n.className = 'nd nd-' + k; r.classList.remove('d', 'c', 'o', 'k'); r.classList.add(k); };
      if (v === 'locked') { const sn = r3.querySelector('.msn'); at(500, () => { r3.classList.add('pressing'); sn.classList.remove('no'); void sn.offsetWidth; sn.classList.add('no'); }); at(620, () => { r3.classList.remove('pressing'); show(toast('Primero completa: Prepararte para el examen', 'gray', 'info'), 4000); }); at(900, () => sn.classList.remove('no')); return; }
      const cb = r1.querySelector('.mcbox');
      at(500, () => cb.classList.add('pressing'));
      at(620, () => { cb.classList.remove('pressing'); hapFire(st, v === 'skip' ? 'light' : 'success');
        nodeTo(r1, v === 'skip' ? 'k' : 'd'); r1.classList.remove('cur', 'lit'); r1.querySelector('.mps').textContent = v === 'skip' ? 'No aplica' : 'Completado · hoy';
        r1.querySelector('.mcu').classList.add('gone'); r1.querySelector('.mpl').classList.remove('gone');
        r2.classList.add('cur'); r2.querySelector('.mpl').classList.add('gone'); r2.querySelector('.mcu').classList.remove('gone');
        r1.querySelector('.mseg.bot').classList.add('on');
        rollNum(st.querySelector('.mshc .chip'), '2 de 4 pasos'); st.querySelector('.msbar i').style.transform = 'scaleX(.5)';
        fadeText(st.querySelector('.mssig'), 'Sigue: realizar el examen', at);
        show(toast(v === 'skip' ? 'Paso marcado como «No aplica»' : '¡Listo! Sigue: realizar el examen', v === 'skip' ? 'gray' : 'gr', 'check'), 4000); });
      at(1120, () => r2.querySelector('.mseg.top').classList.add('on'));
      at(1320, () => { nodeTo(r2, 'c'); r2.classList.add('lit'); });
    },
  },
  {
    id: 'setup', title: 'Primeros pasos', q: '¿Cuánto falta?', tall: true,
    vars: { open: ['Al abrir', 'crece desde 0 · 600 ms'], step: ['Un paso más', 'anillo y número avanzan'], last: ['El último', 'se cierra y se va'] },
    note: {
      open: 'Es «Inicio · primer uso». La lista ya arranca con la cuenta hecha, así que el anillo nunca empieza vacío (progreso regalado: quien ya avanzó quiere terminar). El anillo crece desde 0 solo la primera vez que se abre la pantalla (600 ms); las siguientes veces y al refrescar aparece directo. Lo que falta queda a la vista, cada fila con su tiempo («1 min»).',
      step: 'Al volver después de agregar el medicamento, la fila cambia «›» por «✓ Hecho» con un fundido cruzado, el anillo avanza hasta 2/4 (600 ms) y el número gira como la racha. Solo se anima porque lo hizo la persona; si el dato llega al refrescar, cambia sin animar.',
      last: 'Con el último paso el anillo se cierra; la tarjeta se queda 1,2 s para que se vea completa y después se desvanece y su lugar se cierra: lo de abajo sube sin saltos. Sin confeti: es un logro discreto.',
    },
    stage: (v) => { const d = v === 'last' ? 3 : 1;
      return `<div class="row" style="align-items:flex-end;gap:6px"><div class="mkw lvw" data-kind="prem" data-s="idle" data-z="66" style="width:56px;height:66px;flex:none"></div><div class="card grow" style="padding:12px 16px;gap:2px"><div class="h2">¡Hola, Alejandra!</div><div class="sub">Empecemos por lo que más te sirve.</div></div></div>
      <div class="col" style="gap:0"><div class="clp spw" style="--clp-pb:12px"><div>${card(`<div class="row"><div class="grow"><div class="ey">EMPIEZA EN 4 PASOS</div><div class="h3">Configura Helu · <span class="spt">${d}</span> de 4</div></div>${spRing(v === 'open' ? 0 : d / 4, d)}</div>${SETUP_ROWS.map(([t, n, a, b], i) => row(t, n, a, b, `<span class="ofx${i < d ? ' done' : ''}">${ic('chevR', 18, 'var(--color-text-muted)')}${chip('Hecho', 'gr', ic('check', 12, 'currentColor', 3))}</span>`)).join('')}`, 'spc')}</div></div>
      ${card(row('am', 'pill', 'Losartán 50 mg', '7:00 a. m. · 1 tableta', btn('Tomar', 'ok sm')), 'tight')}</div>`; },
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const rc = st.querySelector('.sprc'), num = st.querySelector('.sprn'), tt = st.querySelector('.spt'), xs = st.querySelectorAll('.spc .ofx');
      const to = (p) => { rc.style.strokeDashoffset = (SP_C * (1 - p)).toFixed(2); };
      if (v === 'open') { at(300, () => to(.25)); return; }
      const k = v === 'last' ? 3 : 1;
      at(700, () => xs[k].classList.add('done'));
      at(800, () => { hapFire(st, v === 'last' ? 'success' : 'light'); to((k + 1) / 4); rollNum(num, `${k + 1}/4`); rollNum(tt, `${k + 1}`); });
      if (v === 'last') { at(800 + 600 + 1200, () => st.querySelector('.spc').classList.add('fadeout')); at(800 + 600 + 1200 + 150, () => st.querySelector('.spw').classList.add('gone')); }
    },
  },
  /* ─── errores que terminan bien (2026-12-02, pedido del usuario: pico-final y checklist 102–106 de brochbuilds.com/ux).
     Siguen movimiento-interacciones.md §6 («Error de red», «Reintento que funciona», «Acción optimista que falla»,
     «Borrador recuperado») y las pantallas del módulo Estados: «No se pudo guardar», «Sin conexión», «Error al cargar»,
     «Borrador recuperado». Sin sacudidas: el error explica qué pasó y qué hacer, y cuando se resuelve termina en positivo. ─── */
  {
    id: 'neterr', title: 'No se pudo guardar', q: '¿Qué pasó? ¿Funcionó?', tall: true,
    vars: { fail: ['Falla la red', 'el aviso abre su lugar'], retry: ['Reintentar', 'el aviso pasa a éxito · 3 s'] },
    note: {
      fail: 'Es la pantalla «No se pudo guardar». El Latido late en el botón mientras se guarda; si la red falla, se desvanece (nunca queda plano), el aviso rojo abre su lugar arriba y entra con fundido, sin sacudida, y el botón pasa a «Reintentar». Dice la causa y la salida, y lo escrito sigue ahí.',
      retry: 'Al reintentar y funcionar, el mismo aviso cambia a éxito con un fundido cruzado de color, ícono y texto («Listo, ya quedó guardado») mientras el Latido del botón se dobla en ✓. A los 3 s el aviso se va y su lugar se cierra. No desaparece de golpe: el error termina en un final positivo.',
    },
    stage: (v) => `${mback('Nueva cita')}<div class="col" style="gap:0">${errBanner(v === 'fail' ? 'gone' : '', 'errb', '', errIc(20), 'No pudimos guardar la cita', 'Revisa tu conexión e intenta de nuevo. Lo que escribiste sigue aquí.')}${card(`<div class="h3">Fecha y hora</div>${field('Fecha', { icon: 'calendar', val: 'Jue 5 nov' })}${field('Hora', { icon: 'clock', val: '10:00 a. m.' })}`)}</div><div class="bbar dkbar">${v === 'fail' ? lbtn('Guardar cita', 'block', '', 'Guardando…', 'Cita guardada') : lbtn('Reintentar', 'block', ic('refresh', 17, '#fff', 2.4), 'Guardando…', 'Cita guardada')}</div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const b = st.querySelector('.lb'), w = st.querySelector('.ebw'); lbFit(b);
      if (v === 'fail') errRun(b, false, at, 400, () => { hapFire(st, 'error'); w.classList.remove('gone'); const s = b.querySelector('.lb-slot'); s.classList.remove('empty'); s.insertAdjacentHTML('afterbegin', `<span class="lb-ic">${ic('refresh', 17, '#fff', 2.4)}</span>`); lbSwap(b.querySelector('.lb-t'), 'Reintentar'); });
      else errRun(b, true, at, 700, () => { hapFire(st, 'success'); errOk(w.querySelector('.banner'), 'Listo, ya quedó guardado', '', at); at(3000, () => w.classList.add('gone')); });
    },
  },
  {
    id: 'optfail', title: 'Acción optimista que falla', q: '¿Qué pasó?',
    vars: { fail: ['Vuelve atrás', 'fundido cruzado + aviso'], retry: ['Reintentar', 'cambia y confirma'] },
    note: {
      fail: 'Lo de bajo riesgo cambia al tocar y se guarda de fondo: «Completar» pasa a «✓ Completada» y entra el aviso. Si el servidor falla, la fila vuelve a su estado anterior con un fundido cruzado (sin sacudida) y el aviso cambia a la causa con «Reintentar», que se queda hasta que se toque. Nada queda en un estado falso.',
      retry: '«Reintentar» vuelve a aplicar el cambio al instante, igual que el primer toque: la fila pasa a «✓ Completada», el aviso de error sale y entra «Tarea completada». El error termina en positivo.',
    },
    stage: () => `<div class="h2" style="font-size:18px;margin-top:64px">Agenda</div>${card(row('mis', 'route', 'Recoger fórmula', '5:00 p. m. · Tarea', `<span class="ofx">${btn('Completar', 'sec sm pressable')}${chip('Completada', 'gr', ic('check', 12, 'currentColor', 3))}</span>`), 'tight')}${card(row('pk', 'calendarDays', 'Control de cardiología', 'Jue 5 nov · 10:00 a. m.'), 'tight')}<div class="tst"></div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const x = st.querySelector('.ofx'), b = x.querySelector('.btn'), box = st.querySelector('.tst');
      const show = (html) => { box.innerHTML = html; box.firstElementChild.classList.add('tin'); return box.firstElementChild; };
      const hide = () => { const t = box.firstElementChild; if (t) { t.classList.remove('tin'); t.classList.add('tout', 'quick'); } };
      const bad = () => toast('No pudimos completar la tarea. Revisa tu conexión.', 'red', 'alert', 'Reintentar');
      if (v === 'fail') { at(350, () => b.classList.add('pressing')); at(460, () => { b.classList.remove('pressing'); x.classList.add('done'); show(toast('Tarea completada')); hapFire(st, 'success'); });
        at(1900, () => { x.classList.remove('done'); hide(); }); at(2030, () => { show(bad()); hapFire(st, 'error'); }); }
      else { at(150, () => show(bad())); at(1100, () => box.querySelector('.act').classList.add('pressing'));
        at(1220, () => { x.classList.add('done'); hide(); }); at(1350, () => { const t = show(toast('Tarea completada')); hapFire(st, 'success'); at(4000, () => { t.classList.remove('tin'); t.classList.add('tout'); }); }); }
    },
  },
  {
    id: 'offline', title: 'Sin conexión', q: '¿Qué pasa?', tall: true,
    vars: { lost: ['Se corta', 'el aviso abre su lugar'], back: ['Vuelve', 'pasa a éxito · 3 s'] },
    note: {
      lost: 'Es la pantalla «Sin conexión». El aviso oscuro abre su lugar arriba y entra con fundido; la tarjeta marca desde cuándo son los datos con «Guardado 8:40 a. m.». Nada se vacía: se muestra lo último guardado y lo que la persona hace se envía al reconectar.',
      back: 'Cuando vuelve la conexión (sola o con «Reintentar»), el mismo aviso pasa a éxito con un fundido cruzado de color, ícono y texto, y la marca «Guardado» se desvanece. A los 3 s el aviso se va y su lugar se cierra.',
    },
    stage: (v) => `<div class="col" style="gap:0">${errBanner(v === 'lost' ? 'gone' : '', 'offb', 'background:var(--color-text-primary);color:#fff;border:1.5px solid var(--color-text-primary)', ic('wifiOff', 20, '#fff'), 'Sin conexión a internet', 'Mostramos lo último guardado. Tus cambios se enviarán al reconectar.', `<div style="margin-top:10px">${btn('Reintentar', 'sec sm')}</div>`)}${card(`<div class="col" style="gap:0"><div class="h3" style="margin-bottom:6px">Medicamentos de hoy</div><div class="clp ofcw${v === 'lost' ? ' gone' : ''}"><div><span class="ofc${v === 'lost' ? '' : ' on'}">${chip('Guardado 8:40 a. m.', 'gray')}</span></div></div></div>${row('gr', 'check', 'Losartán 50 mg', '7:00 a. m. · tomado', chip('Tomado', 'gr', ic('check', 12, 'currentColor', 3)))}${row('am', 'pill', 'Metformina 850 mg', '1:00 p. m.', btn('Tomar', 'ok sm'))}`)}${card(row('pk', 'calendar', 'Control de odontología', 'Jue 5 nov · 10:00 a. m.', ''), '', 'margin-top:12px')}</div>`,
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(v); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const w = st.querySelector('.ebw'), c = st.querySelector('.ofc'), cw = st.querySelector('.ofcw');
      if (v === 'lost') { at(400, () => w.classList.remove('gone')); at(600, () => cw.classList.remove('gone')); at(700, () => c.classList.add('on')); }
      else at(1000, () => { errOk(w.querySelector('.banner'), 'Conectado de nuevo', 'Ya enviamos tus cambios.', at); c.classList.remove('on'); at(150, () => cw.classList.add('gone')); at(3000, () => w.classList.add('gone')); });
    },
  },
  {
    id: 'loadfail', title: 'Error al cargar', q: '¿Qué pasó?',
    vars: { retry: ['Reintentar', 'esqueleto → contenido'], again: ['Falla otra vez', 'vuelve el mensaje'] },
    note: { retry: 'Es la pantalla «Error al cargar»: el mensaje va en el lugar del contenido, con Helu pensando, la causa y «Reintentar»; nunca una pantalla en blanco. Al tocar, el mensaje sale con fundido (100 ms), el esqueleto ocupa su lugar con el pulso de siempre y el contenido llega con un fundido cruzado de 150 ms, sin desplazarse.',
      again: 'Si el reintento también falla, el esqueleto se va con fundido (después de al menos 400 ms, para no parpadear) y el mensaje vuelve a su lugar con fundido y 4 px hacia arriba, sin sacudida. Cambia el texto para que se note que sí se intentó: «Sigue sin cargar. Revisa tu conexión e intenta de nuevo.», y el lector de pantalla lo anuncia. «Reintentar» sigue ahí: se puede intentar las veces que haga falta.' },
    stage: () => { const sk = `<div class="card tight"><div class="row"><span class="skb2" style="width:40px;height:40px;border-radius:12px"></span><div class="grow col" style="gap:7px"><span class="skb2" style="width:62%;height:12px"></span><span class="skb2" style="width:44%;height:10px"></span></div></div></div>`;
      return `${mtitle('Mochilas')}<div style="position:relative;flex:1"><div class="lfe col center" style="gap:8px;text-align:center;padding-top:6px"><div class="mkw lvw" data-kind="prem" data-s="think" data-z="64" style="width:54px;height:64px"></div><div class="h3">No se pudieron cargar las mochilas</div><div class="s lfm" role="status" style="margin-bottom:6px">Revisa tu conexión e intenta de nuevo.</div>${btn('Reintentar', 'block pressable', ic('refresh', 17, '#fff', 2.4))}</div><div class="sklist lfl" style="position:absolute;inset:0"><div class="col skreal" style="gap:10px">${card(row('teal', 'backpack', 'Rodilla derecha', '6 documentos · compartida'), 'tight')}${card(row('teal', 'backpack', 'Chequeo anual', '3 documentos'), 'tight')}</div><div class="col sklayer" style="gap:10px">${sk}${sk}</div></div></div>`; },
    play(st) { const v = st.dataset.v; st.innerHTML = this.stage(); if (window.mountLive) mountLive(st); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const e = st.querySelector('.lfe'), l = st.querySelector('.lfl'), b = e.querySelector('.btn');
      at(900, () => b.classList.add('pressing')); at(1000, () => { b.classList.remove('pressing'); e.classList.add('out'); });
      at(1100, () => l.classList.add('on'));
      if (v === 'again') { at(2300, () => { l.classList.remove('on'); st.querySelector('.lfm').textContent = 'Sigue sin cargar. Revisa tu conexión e intenta de nuevo.'; }); at(2450, () => e.classList.remove('out')); }
      else at(2300, () => l.classList.add('loaded'));
    },
  },
  {
    id: 'draft', title: 'Borrador recuperado', q: '¿Dónde quedé?', tall: true,
    vars: { resume: ['Continuar borrador', 'resalta dónde quedó · 1,2 s'] },
    note: { resume: 'Es la pantalla «Borrador recuperado». Al tocar «Continuar borrador», el aviso se desvanece y su lugar se cierra; la pantalla baja hasta el último campo que se editó (si quedó fuera de vista) y su borde se resalta en azul 1,2 s. El teclado no se abre solo: la persona decide cuándo seguir escribiendo.' },
    stage: () => `${mback('Nueva cita')}<div class="col" style="gap:0"><div class="clp dfw"><div><div class="col" style="gap:10px"><div class="banner" style="background:var(--color-brand-tint);color:var(--color-brand-text)">${ic('info', 20, 'currentColor')}<div class="grow"><div style="font:800 14px Nunito">Tienes un borrador de cita sin guardar</div><div class="s" style="color:inherit">Lo guardamos ayer a las 6:40 p. m.</div></div></div><div class="col" style="gap:8px">${btn('Continuar borrador', 'block pressable dfc')}${btn('Empezar de nuevo', 'sec block')}</div></div></div></div>${card(`<div class="h3">Fecha y hora</div>${field('Fecha', { icon: 'calendar', val: 'Jue 5 nov' })}${field('Hora', { icon: 'clock', val: '10:00 a. m.' })}`)}${card(`<div class="h3">Modalidad y lugar</div>${seg(['Presencial', 'Virtual', 'Domiciliaria'], 0)}${field('Lugar', { icon: 'mapPin', val: 'Calle 93 #15-20, Bogotá' }).replace('class="inp', 'class="inp dfl')}`, '', 'margin-top:12px')}</div>`,
    play(st) { st.innerHTML = this.stage(); (st._t || []).forEach(clearTimeout); st._t = []; const at = (ms, fn) => st._t.push(setTimeout(fn, ms));
      const w = st.querySelector('.dfw'), b = st.querySelector('.dfc'), f = st.querySelector('.dfl');
      at(700, () => b.classList.add('pressing')); at(810, () => { b.classList.remove('pressing'); w.classList.add('fade'); });
      at(960, () => w.classList.add('gone')); at(1200, () => f.classList.add('hlb'));
    },
  },
];

/* subsecciones del laboratorio: qué responde cada grupo de animaciones */
DEMOS.forEach(d => { const p = d.play; d.play = function (st) { hapReset(st); return p.call(this, st); }; });
const LAB_GROUPS = [
  ['lab-tocar', 'Tocar y esperar', 'Lo que pasa al tocar: el botón se hunde, el Latido late mientras el servidor trabaja y se dobla en ✓.', ['press', 'button', 'take']],
  ['lab-controles', 'Controles', 'Cómo responde cada control al tocarlo: tarjetas, filas e íconos, opciones, interruptor, casilla y campos. Todos contestan en menos de 100 ms (checklist 31) y el foco siempre se ve (114).', ['tap', 'choose', 'toggle', 'field']],
  ['lab-confirmar', 'Confirmar y deshacer', 'Cómo se confirma una acción (checklist 92 y 93): la señal principal es el cambio en el elemento tocado y el aviso la completa; lo que se puede lamentar se deshace.', ['toast', 'saved', 'remove']],
  ['lab-carga', 'Carga y esperas', 'Qué se ve mientras algo tarda (umbral de Doherty y checklist 33–35 y 94–95): esqueleto en lugar de spinner, nada salta cuando llega el contenido, las esperas largas dicen qué pasa y cuánto falta, y el Latido es la única señal de «estoy trabajando».', ['upload', 'ai', 'skel', 'search', 'pull']],
  ['lab-progreso', 'Progreso', 'Cómo se ve que algo avanza (gradiente de meta, efecto Zeigarnik y progreso regalado): el avance se ve donde se hizo, lo que falta queda a la vista y las barras y anillos solo se animan cuando la persona avanzó. Sin rebote.', ['mstep', 'setup']],
  ['lab-errores', 'Errores que terminan bien', 'Qué pasa cuando algo falla (regla pico-final y checklist 102–106): nada se sacude, el error dice qué pasó y qué hacer, lo escrito se conserva y, cuando se resuelve, el mismo aviso termina en positivo.', ['neterr', 'optfail', 'offline', 'loadfail', 'draft']],
  ['lab-navegar', 'Navegar', 'Cómo entra y sale cada capa (modelo mental y consistencia): la dirección dice qué pasó. Entrar a un detalle sube y volver baja o sigue al dedo; una tarea temporal sube desde abajo y se cierra hacia abajo; lo hermano (pestañas, segmentado) cambia en el lugar con un fundido; un cambio de contexto deja una marca fija.', ['detail', 'back', 'sheet', 'create', 'tab', 'seg', 'list', 'manage', 'webmodal']],
  ['lab-gestos', 'Gestos', 'Lo que se mueve con el dedo (manipulación directa): la pantalla sigue al dedo 1:1, sin retraso, y al soltar decide por distancia o por velocidad; después frena sin rebote. Siguen movimiento-interacciones.md §4 y §4b. Volver con el borde está en «Navegar» y tirar para actualizar, en «Carga y esperas».', ['sdrag', 'swipe']],
  ['lab-haptica', 'Háptica', 'Lo que se siente en la mano (checklist de UX, ítem de retroalimentación háptica): seis toques con un significado cada uno, solo cuando la persona hizo algo y siempre junto a un cambio que se ve. En el navegador no se siente, así que en las demos de arriba el indicador «Háptica» marca el instante exacto en que vibraría el teléfono.', ['hapkit']],
  ['lab-logros', 'Logros', 'La racha diaria, el hito y la misión completada.', ['streak', 'cele']],
  ['lab-helu', 'Helu', 'Los cuatro estados de la mascota.', ['mascot']],
];
/* cada demo arranca en su primer estado (las que tienen más de uno muestran estados, no alternativas) */
const labState = { v: Object.fromEntries(DEMOS.map(d => [d.id, Object.keys(d.vars)[0]])) };
function demoCard(d) {
  const v = labState.v[d.id];
  return `<section class="demo" id="demo-${d.id}" data-demo="${d.id}">
    <div class="hd"><h3>${d.title}<span style="display:block;font:500 12px Inter;color:#64748B;margin-top:3px;letter-spacing:0">${d.q}</span></h3><button class="play" type="button">${ic('rotate', 14, 'currentColor', 2.4)}Reproducir</button></div>
    <div class="vars">${Object.entries(d.vars).map(([k, [l, t]]) => `<button type="button" data-v="${k}" class="${k === v ? 'on' : ''}">${l}<span class="tag">${t}</span></button>`).join('')}${HAP_DEMOS.includes(d.id) ? '<span class="hapi" aria-live="polite"><span class="hw"><i style="height:3px"></i></span><span class="hl">Háptica · —</span></span>' : ''}</div>
    <div class="stage${d.tall ? ' tall' : ''}" data-v="${v}">${d.stage(v)}</div>
    <div class="meta"><b>${d.vars[v][0]}.</b> ${d.note[v]}</div>
  </section>`;
}
function renderLab() {
  const lab = document.getElementById('labgrid');
  lab.className = 'labgrps dir-a dir-ac';
  lab.innerHTML = LAB_GROUPS.map(([id, t, lead, ids]) => `<section class="labgrp" id="${id}" data-sub="${t}"><h3>${t}</h3><p>${lead}</p><div class="lab">${ids.map(k => demoCard(DEMOS.find(d => d.id === k))).join('')}</div></section>`).join('');
  if (window.mountLive) mountLive(lab);
  lab.querySelectorAll('.lb').forEach(lbFit);
  // al entrar, todas las demos se reproducen una vez (varias arrancan vacías hasta que se animan)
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
/* ───────── arranque ───────── */
/* «check-in» pasa a palabras más humanas (2026-12-01, elegido por el usuario): «¿Cómo te sientes hoy?» para la acción del día,
   «Cuéntanos cómo estás» / «Cuéntanos cómo te sientes» para los botones, «Así me siento» para guardar, «Gracias por contarnos»
   al confirmar, «Tu racha» y «estado de ánimo» para contar. Se aplica a todas las pantallas registradas (móviles y web), en este
   orden: primero las frases enteras, después las palabras sueltas. */
const WORDING = [
  ['¿Cómo te sientes hoy? · 1 minuto', 'Estado de ánimo · 1 minuto'],
  ['Tomaste tus 3 medicamentos e hiciste tu check-in.', 'Tomaste tus 3 medicamentos y nos contaste cómo estás.'],
  ['Tomaste tus 3 medicamentos y ya hiciste tu check-in.', 'Tomaste tus 3 medicamentos y ya nos contaste cómo estás.'],
  ['Check-in hecho. Mañana sumas el día 14.', 'Gracias por contarnos. Mañana sumas el día 14.'],
  ['Check-in listo. Quedan 2 cosas para hoy.', 'Gracias por contarnos. Quedan 2 cosas para hoy.'],
  ['Cada día con check-in suma a tu racha.', 'Cada día que nos cuentas cómo estás suma a tu racha.'],
  ['Tu check-in ayuda a ver cómo evolucionas entre citas.', 'Contarnos cómo estás ayuda a ver cómo evolucionas entre citas.'],
  ['Suman tus check-in, tomas, pasos y misiones', 'Suman tus estados de ánimo, tomas, pasos y misiones'],
  ['Haz tu check-in y suma el día 13', 'Cuéntanos cómo estás y suma el día 13'],
  ['Citas, medicamentos y check-ins en tu agenda', 'Citas, medicamentos y estado de ánimo en tu agenda'],
  ['Cuéntanos cómo te sientes hoy y empieza tu racha.', 'Lo anotamos cada día y así empieza tu racha.'],
  ['Aún no tienes check-ins', 'Cuéntanos cómo te sientes'],
  ['Hacer mi primer check-in', 'Cuéntanos cómo te sientes'],
  ['Hacer check-in de hoy', 'Cuéntanos cómo estás'],
  ['Guardar check-in', 'Así me siento'],
  ['Registrar check-in', 'Cuéntanos cómo estás'],
  ['Racha de check-in', 'Tu racha'],
  ['CHECK-IN DE HOY', 'ESTADO DE ÁNIMO'],
  ['2 tomas · Check-in', '2 tomas · estado de ánimo'],
  ['12 check-ins', '12 estados de ánimo'],
  ['Check-in y paso de misión', 'Estado de ánimo y paso de misión'],
  ['Check-ins', 'Estados de ánimo'],
  ['>Check-in<', '>Estado de ánimo<'],
];
{
  MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => {
    let h = sc.h;
    if (m.id === 'cuenta') h = h.split('Check-in' + ' diario').join('Estado de ánimo diario'); /* en Configuración es un interruptor de avisos */
    WORDING.forEach(([a, b]) => { h = h.split(a).join(b); });
    h = h.split('Check-in' + ' diario').join('¿Cómo te sientes hoy?');
    sc.h = h;
  }));
}

/* «Subir documento · subiendo» (2026-12-02, pedido del usuario): los campos en esqueleto llevan su etiqueta, la misma de «Subir documento».
   Lo fijo se ve real y nada salta cuando la IA llena los datos (igual que la demo «La IA lee el documento»). */
{
  const m = MODS.find(x => x.id === 'docs'), sc = m && m.mob.find(x => x.n === 'Subir documento · subiendo');
  const sk = '<div style="height:48px;border-radius:14px;background:#E9EEF5"></div>';
  if (!sc || !sc.h.includes(sk.repeat(4))) console.warn('Subir documento · subiendo: no están los cuatro campos en esqueleto');
  else sc.h = sc.h.replace(sk.repeat(4), ['Título', 'Tipo', 'Fecha (opcional)', 'Especialidad (opcional)'].map(l => `<div class="field"><div class="lbl">${l}</div>${sk}</div>`).join(''));
}

/* ───────── correcciones del 2026-12-01 (18 comentarios del usuario; leyes de UX de brochbuilds.com/ux como criterio) ─────────
   Se aplican sobre el HTML registrado en MODS (móvil y web), sin tocar los módulos de los mockups. */
{
  const dom = (html, fn) => { const d = document.createElement('div'); d.innerHTML = html; fn(d); return d.innerHTML; };
  const all = fn => MODS.forEach(m => [...m.mob, ...m.web].forEach(sc => fn(sc, m)));
  const get = (mod, name, web) => { const m = MODS.find(x => x.id === mod); return m && (web ? m.web : m.mob).find(x => x.n === name); };

  /* 1 · proximidad: el enlace y la ayuda de la contraseña van pegados a su campo (clases .fhelp-link y .fhelp en premium.css) */
  all(sc => {
    sc.h = sc.h.split('<div class="row" style="justify-content:flex-end"><span class="link" style="font-size:13px">¿Olvidaste tu contraseña?</span></div>').join('<div class="row fhelp-link" style="justify-content:flex-end"><span class="link" style="font-size:13px">¿Olvidaste tu contraseña?</span></div>');
    sc.h = sc.h.replace(/<div class="row g6">(<svg[^>]*>(?:(?!<\/svg>)[\s\S])*<\/svg><span class="s">Usa al menos 8 caracteres\.<\/span>)<\/div>/g, '<div class="row g6 fhelp">$1</div>');
  });

  /* 3 · el mensaje de «¿Cómo te sientes hoy?» lo dice Helu, como los demás consejos (hint() del kit) */
  [get('inicio', '¿Cómo te sientes hoy?'), get('inicio', '¿Cómo te sientes hoy?', true)].forEach(sc => { if (!sc) return;
    const a = '<div class="s" style="text-align:center">Contarnos cómo estás ayuda a ver cómo evolucionas entre citas.</div>';
    if (!sc.h.includes(a)) console.warn('¿Cómo te sientes hoy?: no está el mensaje'); sc.h = sc.h.split(a).join(hint('Contarnos cómo estás ayuda a ver cómo evolucionas entre citas.')); });

  /* 4 · otros días (L15–L17): los grupos son momentos de ese día, «Esa mañana», «Esa tarde» y «Esa noche», no «Con hora» / «Esta noche» / «Tomas» */
  const mins = t => { const m = t.match(/(\d{1,2}):(\d{2})\s*([ap])\.\s*m\./); return m ? ((+m[1] % 12) + (m[3] === 'p' ? 12 : 0)) * 60 + +m[2] : 13 * 60; };
  ['L15 · Otros días · día futuro', 'L16 · Otros días · cita de una misión en la lista', 'L17 · Otros días · día pasado'].forEach(name => { const sc = get('agendaux', name); if (!sc) return;
    sc.h = dom(sc.h, d => {
      const groups = [...d.querySelectorAll('.col')].filter(c => c.children.length === 2 && c.firstElementChild.classList.contains('ey') && c.lastElementChild.classList.contains('card') && !c.closest('[style*="bottom:94px"]'));
      if (!groups.length) return console.warn(name + ': sin grupos');
      const rows = groups.flatMap(g => [...g.lastElementChild.children]).map((r, i) => [mins(r.textContent), i, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const mark = document.createComment(''); groups[0].before(mark); const tpl = groups[0].cloneNode(true); groups.forEach(g => g.remove());
      [['ESA MAÑANA', 0, 12 * 60], ['ESA TARDE', 12 * 60, 19 * 60], ['ESA NOCHE', 19 * 60, 24 * 60]].forEach(([label, from, to]) => {
        const part = rows.filter(([t]) => t >= from && t < to); if (!part.length) return;
        const g = tpl.cloneNode(true); g.firstElementChild.textContent = label; const card = g.lastElementChild; card.innerHTML = '';
        part.forEach(([, , r], k) => { r.style.borderTop = k ? '1px solid var(--color-border)' : ''; card.appendChild(r); });
        mark.before(g);
      });
      mark.remove();
    });
  });
  { const sc = get('agendaux', 'L17 · Otros días · día pasado'); if (sc) sc.h = sc.h.split('¿Cómo te sientes hoy?').join('Estado de ánimo'); }

  /* 5 · L18 deja la Agenda y pasa a «Estados vacíos» con la anatomía del sistema: Helu, «Aún no tienes…», texto y un primario */
  { const sc = get('agendaux', 'L18 · Otros días · día sin nada');
    if (sc) { sc.n = 'Calendario · día sin nada';
      sc.h = dom(sc.h, d => { const t = [...d.querySelectorAll('div')].find(e => !e.children.length && e.textContent.trim() === 'Nada para el sábado 21'); if (!t) return console.warn('L18: sin título');
        const blk = document.createElement('div'); blk.className = 'col center g10'; blk.style.cssText = 'padding:28px 10px 0';
        blk.innerHTML = `${mas(89, 'happy')}<div class="h2">Aún no tienes nada el sábado 21</div><div class="sub" style="max-width:290px;font-size:14px">Agrega una cita, una tarea o un recordatorio y te avisamos ese día.</div><div class="col g10" style="width:270px;margin-top:6px"><div class="btn block">${ic('plus', 18, '#fff', 2.6)}Agregar a este día</div></div>`;
        t.closest('.card').replaceWith(blk); }); } }

  /* 12 · paso 4: obtener los resultados no es opcional. Se va «Ya tengo los resultados» y «Subir resultados» es el primario */
  { const sc = get('misiones', 'Paso 4 · Obtener resultados');
    if (sc) sc.h = dom(sc.h, d => { const b = k => [...d.querySelectorAll('.btn')].find(x => x.textContent.trim() === k); const out = b('Ya tengo los resultados'), up = b('Subir resultados');
      if (!out || !up) return console.warn('Paso 4: faltan botones'); out.remove(); up.className = 'btn block'; up.querySelectorAll('svg').forEach(v => v.setAttribute('stroke', '#fff'));
      const sub = [...d.querySelectorAll('.sub')].find(x => /Subirlos es opcional/.test(x.textContent)); if (sub) sub.textContent = 'La misión termina cuando subes los resultados o vinculas un documento que ya tienes.'; }); }

  /* 15 · cantidad de sesiones: el número se escribe directo o se ajusta con − y + (un campo numérico; ver stepWire()) */
  { const sc = get('misiones', 'Cantidad de sesiones');
    if (sc) sc.h = dom(sc.h, d => { const n = [...d.querySelectorAll('div')].find(x => (x.getAttribute('style') || '').startsWith('font:900 44px Nunito')); if (!n) return console.warn('Sesiones: sin número');
      const row = n.parentElement, [minus, , plus] = row.children; minus.dataset.step = '-1'; plus.dataset.step = '1'; minus.setAttribute('role', 'button'); plus.setAttribute('role', 'button'); minus.setAttribute('aria-label', 'Una sesión menos'); plus.setAttribute('aria-label', 'Una sesión más');
      n.outerHTML = `<input class="stepnum" type="text" inputmode="numeric" maxlength="2" value="${n.textContent.trim()}" aria-label="Cantidad de sesiones">`; }); }

  /* 12 (sigue) · la línea de la misión decía «Sube o confirma tus resultados»: confirmar sin subir ya no existe */
  all(sc => { sc.h = sc.h.split('Sube o confirma tus resultados').join('Sube tus resultados'); });

  /* 16 · compartir documentos de la misión: sin el aviso ámbar del documento que solo está en el dispositivo */
  { const sc = get('misiones', 'Compartir documentos de la misión');
    if (sc) sc.h = dom(sc.h, d => { const w = [...d.querySelectorAll('span')].find(x => /^1 documento está guardado/.test(x.textContent.trim())); if (!w) return console.warn('Compartir: sin aviso'); w.closest('.row').remove(); }); }

  /* mensajes de Helu (2026-12-02, pedido del usuario): una nota gris centrada que explica qué hace la app («Te la dejamos en
     «Sugeridas»», «Queda en tu Agenda…», «No pasa nada…») la dice Helu, con el consejo del sistema (hint() del kit: Helu de
     32 px a un lado, fondo gris, 13/500). No se tocan las notas pegadas a un control («Cambiar hora», «Podrás marcarla…») ni
     las de pantallas donde Helu ya habla (una por capa: una hoja es su propia capa). */
  const HELU_SAYS = ['Te la dejamos en «Sugeridas». Es opcional y no cambia la misión que completaste.', 'Es opcional y no cambia la misión que completaste.',
    'Si lo decides después, la dejamos en Sugeridas.', 'No pasa nada: mañana sigues sumando.', 'Puedes cambiarlo después. Sin el total no mostramos porcentaje ni cerramos la misión.',
    'Queda en tu Agenda con su recordatorio.', 'Lo verás en tu Agenda y en este paso.', 'No se duplican: el mismo documento queda en las dos misiones.',
    'Después eliges cuánto tiempo dura el enlace.', 'La cita queda como «No asistí». Cerrar no cuenta como misión completada.', 'El historial no guarda datos clínicos, solo qué cambió y quién.'];
  let said = 0;
  all(sc => { const plain = sc.h.replace(/<[^>]+>/g, ''); if (!HELU_SAYS.some(t => plain.includes(t))) return;
    sc.h = dom(sc.h, d => d.querySelectorAll('.s, .sub').forEach(e => {
      if (!/text-align:\s*center/.test(e.getAttribute('style') || '') || e.closest('.card .row, .hint') || !HELU_SAYS.includes(e.textContent.trim())) return;
      const t = document.createElement('div'); t.innerHTML = hint(e.innerHTML.trim()); e.replaceWith(t.firstElementChild); said++; })); });
  if (said < 15) console.warn('Mensajes de Helu: solo ' + said);
}
/* 15 · el campo de cantidad funciona: solo dígitos, de 1 a 99, y los botones − y + lo ajustan */
function stepWire(root = document) {
  root.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; const inp = b.parentElement.querySelector('.stepnum'); if (!inp) return; inp.value = Math.min(99, Math.max(1, (parseInt(inp.value, 10) || 0) + +b.dataset.step)); });
  root.addEventListener('input', e => { const i = e.target; if (!i.classList || !i.classList.contains('stepnum')) return; i.value = i.value.replace(/\D/g, '').slice(0, 2); });
  root.addEventListener('focusout', e => { const i = e.target; if (i.classList && i.classList.contains('stepnum') && !(parseInt(i.value, 10) >= 1)) i.value = 1; });
}
/* 6 · agregar es siempre el «+» redondo de la cabecera, como en la Agenda (L1): sin FAB y sin botones «+ Nueva / Crear / Nuevo».
   Las pestañas de la Agenda del módulo 3 toman la cabecera de L1 (ir a una fecha y agregar). */
function plusInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const PLUS = 'M12 5v14M5 12h14', isPlus = el => { const p = el && el.querySelector('svg path'); return !!p && p.getAttribute('d') === PLUS; };
  const plusBtn = label => { const t = document.createElement('div'); t.innerHTML = `<div class="iconbtn" data-plus="1" aria-label="${label}">${ic('plus', 20, 'var(--color-brand-solid)', 2.6)}</div>`; return t.firstElementChild; };
  const l1 = root.querySelector('.pv[data-mod="agendaux"] .mhead'), LABEL = { Nueva: 'Nueva misión', Crear: 'Crear tratamiento', Nuevo: 'Nuevo enlace' };
  root.querySelectorAll('.pv > .phone').forEach(ph => {
    const head = ph.querySelector(':scope > .mhead'), fab = ph.querySelector('.fab'); const fabPlus = isPlus(fab); if (fab) fab.remove();
    if (!head) return;
    const title = ((head.querySelector('.h1') || {}).textContent || '').trim();
    if (title === 'Agenda' && l1 && !head.querySelector('[aria-label="Agregar a la agenda"]')) { head.innerHTML = l1.innerHTML; return; }
    head.querySelectorAll('.btn').forEach(b => { if (isPlus(b)) b.replaceWith(plusBtn(LABEL[b.textContent.trim()] || b.textContent.trim())); });
    if (fabPlus && !head.querySelector('[data-plus]')) {
      const b = plusBtn('Agregar'), last = head.lastElementChild;
      if (last && last.classList.contains('iconbtn')) { const w = document.createElement('div'); w.className = 'row g8'; last.replaceWith(w); w.append(last, b); } else head.appendChild(b);
    }
  });
}
/* 7 · formularios: los opcionales no se marcan; los obligatorios llevan un * en color-danger-fg junto a la etiqueta */
function requiredInMockups(roots = [document.getElementById('dir-ac'), document.getElementById('ds-comp')]) {
  const OPT = /\s*\(opcional(es)?\)/i, STAR = ' <span class="req" title="Obligatorio" aria-label="obligatorio">*</span>';
  roots.filter(Boolean).forEach(root => root.querySelectorAll('.pv, .wv, .dsc').forEach(box => {
    const cap = (box.querySelector(':scope > .cap') || {}).textContent || '';
    box.querySelectorAll('.lbl').forEach(l => {
      if (OPT.test(l.textContent)) return;
      const nx = l.nextElementSibling, field = l.parentElement.classList.contains('field') || (nx && (nx.classList.contains('seg') || nx.querySelector(':scope > .pick')));
      if (field && cap !== 'Filtros' && !l.querySelector('.req')) l.insertAdjacentHTML('beforeend', STAR);
    });
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hit = []; let n; while ((n = w.nextNode())) if (OPT.test(n.textContent) && !n.parentElement.closest('.cap')) hit.push(n);
    hit.forEach(t => { t.textContent = t.textContent.replace(OPT, ''); const pe = t.parentElement; if (pe && pe.classList.contains('s') && !pe.textContent.trim()) pe.remove(); });
  }));
}
/* 10 · una fila o tarjeta que abre un detalle termina en «›» */
function chevronsInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const add = row => { if (!row || row.closest('.sheet, .modal, .skel, [style*="dashed"]') || row.querySelector(':scope > .nav-chev, :scope > svg:last-child, :scope > .btn, :scope > .iconbtn, :scope > .tog, :scope > .radio')) return;
    const t = document.createElement('div'); t.innerHTML = ic('chevR', 18, 'var(--color-text-muted)', 2); const c = t.firstElementChild; c.classList.add('nav-chev'); c.setAttribute('aria-hidden', 'true'); row.appendChild(c); };
  const tileRow = r => !!r.querySelector(':scope > .tile, :scope > .avatar') && !!r.querySelector(':scope > .grow');
  root.querySelectorAll('.pv').forEach(pv => {
    const cap = pv.querySelector(':scope > .cap').textContent, ph = pv.firstElementChild, rows = sel => [...ph.querySelectorAll(sel)];
    if (cap === 'Detalle de medicamento') rows('.card > .row:first-child').filter(r => /^Ciclo ·/.test((r.querySelector('.t') || {}).textContent || '')).forEach(add);
    if (['Medicamentos', 'Medicamento · deslizar a la derecha', '«Más» · Medicamento'].includes(cap)) rows('.card > .row:first-child').filter(r => tileRow(r) && r.querySelector(':scope > .chip')).forEach(add);
    if (['Tratamientos', 'Nuevo tratamiento'].includes(cap) && pv.dataset.mod === 'misiones') rows('.card > .row:first-child').filter(tileRow).forEach(add);
    if (cap === 'Detalle de tratamiento') rows('.card > .row').filter(r => tileRow(r) && r.children.length === 2 && !r.querySelector('.tile.lg')).forEach(add);
    if (['Misiones · Completadas', 'Misiones · todas completadas'].includes(cap)) rows('.card > .row').filter(r => tileRow(r) && /^Lista$/.test((r.querySelector(':scope > .chip') || {}).textContent || '')).forEach(add);
    if (['Compartidos', 'Compartidos · enlace activo', '«Más» · Enlace compartido'].includes(cap)) rows('.card > .row:first-child').filter(r => tileRow(r) && r.querySelector(':scope > .chip')).forEach(add);
    if (cap === 'Más') add(rows('.card > .row').find(r => r.querySelector(':scope > .avatar')));
    if (['Misión de cita · detalle', 'Misión completada · detalle'].includes(cap)) rows('.card .row').filter(r => tileRow(r) && r.children.length === 2).forEach(add);
    /* pasos completados de la línea de una misión: se pueden tocar (abren «Paso ya completado»), así que también llevan «›»,
       alineado con el título y el estado del paso (la fila es más alta por el conector) */
    rows('.card > .row[style*="align-items:stretch"]').filter(r => { const st = r.querySelector(':scope > .grow .s'); return st && /--color-success-fg/.test(st.getAttribute('style') || '') && !r.querySelector(':scope > .grow [style*="--b50"]'); })
      .forEach(r => { add(r); const c = r.querySelector(':scope > .nav-chev'); if (c) c.classList.add('step-chev'); });
    rows('.card').filter(c => [...c.querySelectorAll('.h3')].some(h => h.textContent.trim() === 'Próximas citas')).forEach(c => [...c.querySelectorAll('.row')].filter(r => tileRow(r) && r.children.length === 2).forEach(add));
  });
}
/* mensajes con ícono (2026-12-02, pedido del usuario): el ícono va a la altura de la primera línea del mensaje, no al centro
   del bloque. Vale para errores («Elige la fecha de la cita.»), avisos (.banner: sin conexión, borrador, no se pudo guardar),
   la ayuda de un campo y los avisos de la IA. Las filas de lista (ícono, título, subtítulo y «›») siguen centradas. */
function alignMessageIcons(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('.pv > :first-child, .wv > :first-child').forEach(f => f.querySelectorAll('svg').forEach(svg => {
    const p = svg.parentElement, w = +svg.getAttribute('width');
    if (!w || w > 20 || p.firstElementChild !== svg || p.closest('.btn, .chip, .inp, .link, .tab, .pick, .seg, .search, .nav, .mi, .iconbtn, .tile, .tabbar, .legend, .sbar')) return;
    const cs = getComputedStyle(p); if (!cs.display.includes('flex') || cs.flexDirection.startsWith('column')) return;
    const last = p.lastElementChild; if (last !== svg && (last.tagName === 'svg' || last.classList.contains('btn') || last.classList.contains('nav-chev'))) return;   /* fila de lista o con acción */
    const msg = p.classList.contains('banner') || p.getAttribute('role') === 'alert' || p.classList.contains('fhelp') || [...p.children].some(c => c !== svg && (c.classList.contains('s') || c.classList.contains('grow'))) || [...p.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!msg) return;
    const w2 = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n, t = null; while ((n = w2.nextNode())) if (n.textContent.trim()) { t = n.parentElement; break; } if (!t) return;
    const ts = getComputedStyle(t), lh = ts.lineHeight === 'normal' ? parseFloat(ts.fontSize) * 1.2 : parseFloat(ts.lineHeight);
    /* solo si el texto ocupa dos líneas o más: en una línea, centrado es lo mismo, y en una fila alta (min-height, como
       «+ Agregar nuevo profesional» en 3C) subir el contenido dejaba un hueco abajo (2026-12-05) */
    let c = t; while (c && c.parentElement !== p) c = c.parentElement;
    if (c && c !== p && c.offsetHeight < lh * 1.5) return;
    p.style.alignItems = 'flex-start'; p.classList.add('msg-first'); svg.style.marginTop = Math.max(0, (lh - (+svg.getAttribute('height') || w)) / 2).toFixed(1) + 'px'; svg.style.flex = 'none';
  }));
}
/* 13 · la racha («♥ 12») no va en la cabecera de las pantallas de misión */
function noStreakInMissionHeads(root = document.getElementById('dir-ac')) { if (root) root.querySelectorAll('.pv .mhead .chip.c-or').forEach(c => c.remove()); }

/* acciones destructivas en rojo (2026-12-03, pedido del usuario: «Cancelar misión» se veía azul). Regla del sistema: lo que
   borra, cancela, revoca, quita un acceso o termina algo va con el color de peligro, nunca en azul ni en gris:
   - enlace al final de una pantalla u hoja (redLink): texto rojo, lo arregla `.dir-a .link.red` en premium.css;
   - botón de confirmar en el diálogo: relleno rojo (como «¿Cancelar la misión?»), la opción segura va arriba con su nombre;
   - botón suelto: borde y texto rojos (.btn.danger, como «Cerrar sesión» en Más);
   - fila de una hoja «Más» o de un menú: ícono y texto rojos, sin «›», en la tarjeta de las destructivas al final (como «Eliminar cita»).
   Pantallas que no cumplían y se corrigen acá sobre el HTML ya armado, sin tocar los mockups. «Cancelar subida» queda gris:
   detiene una carga, no borra nada guardado. */
const DANGER_CONFIRM = /^(Finalizar ciclo|Cerrar sesión)$/;
function dangerInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const capOf = box => (box.querySelector(':scope > .cap') || {}).textContent || '';
  root.querySelectorAll('.pv, .wv').forEach(box => {
    const cap = capOf(box);
    box.querySelectorAll('.btn').forEach(b => {
      const t = b.textContent.trim();
      /* diálogo: el par «opción segura» + confirmar; el confirmar destructivo va relleno de rojo */
      if (DANGER_CONFIRM.test(t) && !b.classList.contains('danger') && !b.classList.contains('sec') && b.parentElement.querySelector(':scope > .btn.sec')) {
        b.style.background = 'var(--color-danger-solid)'; b.style.setProperty('--edge', 'var(--color-danger-edge)');
      }
      if (cap === 'Mi plan' && t === 'Cancelar suscripción') { b.classList.remove('sec'); b.classList.add('danger'); }
    });
    if (cap === '«Más» · Medicamento') box.querySelectorAll('.row').forEach(r => {
      const t = r.querySelector(':scope > .grow > .t'); if (!t || t.textContent.trim() !== 'Finalizar ciclo') return;
      const tl = r.querySelector(':scope > .tile'); if (tl) { tl.classList.remove('t-gray'); tl.classList.add('t-red'); }
      t.style.color = 'var(--color-danger-fg)';
      const last = r.lastElementChild; if (last && last.tagName.toLowerCase() === 'svg') last.remove();
      /* junto a «Eliminar medicamento», en la tarjeta de las destructivas (como «Cancelar cita» y «Eliminar cita» en «Más» · Cita) */
      const del = [...box.querySelectorAll('.row')].find(x => /^Eliminar medicamento/.test(x.textContent.trim()));
      if (del && del !== r) del.parentElement.insertBefore(r, del);
    });
    box.querySelectorAll('.amenu .mi').forEach(mi => {
      if (mi.textContent.trim() !== 'Cerrar sesión') return;
      mi.style.color = 'var(--color-danger-fg)'; const svg = mi.querySelector('svg'); if (svg) svg.setAttribute('stroke', 'var(--color-danger-fg)');
    });
  });
}

/* acciones destructivas con la fila de «Más» · Cita (2026-12-05, pedido del usuario, las 22): en lugar de un enlace rojo,
   un botón con borde rojo o un ítem de menú, cada una es una fila con tile rojo claro, ícono y título en rojo y una línea
   gris con la consecuencia, sin «›» (abre una confirmación, no un detalle). Va en una tarjeta aparte al final; si ya
   estaba dentro de una tarjeta (paneles web, Configuración, la persona en Dependientes), va al final de esa tarjeta con
   una línea arriba. Los botones de confirmar de los diálogos no cambian: ahí se confirma, no se elige. */
const DANGER_ROWS = [ /* [móvil|web, pantalla, acción, consecuencia, ícono] */
  ['mob', 'Detalle de cita', 'Cancelar cita', 'Queda en tu historial como cancelada', 'x'],
  ['web', 'Citas', 'Cancelar cita', 'Queda en tu historial como cancelada', 'x'],
  ['mob', 'Opciones de la misión', 'Cancelar misión', 'Queda en tu historial como cancelada', 'x'],
  ['mob', 'Detalle de documento', 'Eliminar documento', 'Puedes deshacerlo durante 5 s', 'trash'],
  ['web', 'Detalle de documento', 'Eliminar documento', 'Puedes deshacerlo durante 5 s', 'trash'],
  ['mob', 'Detalle de mochila', 'Eliminar mochila', 'Tus documentos no se borran', 'trash'],
  ['mob', 'Editar mochila', 'Eliminar mochila', 'Tus documentos no se borran', 'trash'],
  ['web', 'Mochilas', 'Eliminar mochila', 'Tus documentos no se borran', 'trash'],
  ['mob', 'Configuración', 'Eliminar mi cuenta', 'Se borran tu cuenta y tus datos', 'trash'],
  ['web', 'Configuración', 'Eliminar mi cuenta', 'Se borran tu cuenta y tus datos', 'trash'],
  ['mob', 'Misiones sugeridas · abrir una de «Después»', 'Eliminar sugerencia', 'Puedes deshacerlo durante 5 s', 'trash'],
  ['mob', 'Mi plan', 'Cancelar suscripción', 'Conservas tu plan hasta el {3 dic 2026}', 'x'],
  ['mob', 'Detalle de ciclo', 'Finalizar ciclo', 'Dejamos de recordarte las tomas', 'x'],
  ['web', 'Detalle de ciclo', 'Finalizar', 'Dejamos de recordarte las tomas', 'x', 'Finalizar ciclo'],
  ['mob', 'Enlace listo · QR', 'Revocar enlace', 'El enlace deja de funcionar', 'x'],
  ['mob', 'Detalle compartido', 'Revocar acceso', 'El enlace deja de funcionar', 'x'],
  ['web', 'Compartir', 'Revocar acceso', 'El enlace deja de funcionar', 'x'],
  ['mob', 'Dependientes', 'Quitar acceso', 'Deja de gestionar tu cuenta', 'x'],
  ['web', 'Dependientes', 'Quitar acceso', 'Deja de gestionar tu cuenta', 'x'],
  ['mob', 'Invitar', 'Quitar acceso', 'Deja de gestionar tu cuenta', 'x'],
  ['mob', 'Más', 'Cerrar sesión', 'Sales de Helu en este teléfono', 'logout'],
  ['web', 'Menú de cuenta', 'Cerrar sesión', 'Sales de Helu en este equipo', 'logout'],
];
function dangerRowsInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const el = html => { const t = document.createElement('div'); t.innerHTML = html; return t.firstElementChild; };
  const rowHTML = (t, sub, n, st = '') => `<div class="row drow"${st ? ` style="${st}"` : ''}><div class="tile t-red">${ic(n, 19, 'currentColor', 2.2)}</div><div class="grow"><div class="t" style="color:var(--color-danger-fg)">${t}</div><div class="s">${sub}</div></div></div>`;
  const cardHTML = r => `<div class="card tight">${r}</div>`;
  const SEP = 'border-top:1px solid var(--line);padding-top:12px;margin-top:4px';
  DANGER_ROWS.forEach(([kind, cap, act, sub, n, title = act]) => {
    const box = [...root.querySelectorAll(kind === 'web' ? '.wv' : '.pv')].find(b => (b.querySelector(':scope > .cap') || {}).textContent === cap);
    const a = box && [...box.querySelectorAll('.link, .btn, .mi')].find(e => e.textContent.trim() === act && !e.classList.contains('skt'));
    if (!a) { if (box && !box.querySelector('.drow')) console.warn('Fila destructiva: no se encontró «' + act + '» en ' + cap); return; }
    if (a.classList.contains('mi')) { /* menú de la cuenta (web): la misma fila, dentro del menú, con la línea de arriba */
      a.replaceWith(el(rowHTML(title, sub, n, 'border-top:1px solid var(--line);padding:10px 12px 6px;margin-top:4px'))); return;
    }
    if (a.closest('.wtop')) { /* web: el botón de la cabecera pasa a una tarjeta al final del contenido */
      const col = box.querySelector('.wct .cols > *') || box.querySelector('.wct'); a.remove(); if (col) col.appendChild(el(cardHTML(rowHTML(title, sub, n)))); return;
    }
    if (a.classList.contains('btn')) { /* botón suelto en una pantalla u hoja */
      const prev = a.previousElementSibling; if (cap === 'Mi plan' && prev && prev.classList.contains('hint')) prev.remove(); /* la consecuencia ya va en la fila */
      a.replaceWith(el(cardHTML(rowHTML(title, sub, n)))); return;
    }
    const wrap = a.parentElement; /* enlace: redLink va solo en su fila; en Dependientes va al lado de la persona */
    if (wrap.children.length > 1) { a.remove(); wrap.insertAdjacentElement('afterend', el(rowHTML(title, sub, n, SEP))); return; }
    if (wrap.parentElement.classList.contains('card')) wrap.replaceWith(el(rowHTML(title, sub, n, SEP)));
    else wrap.replaceWith(el(cardHTML(rowHTML(title, sub, n))));
  });
}

/* estándar de errores en los mockups (2026-12-05, pedido del usuario): cada pantalla mostraba su error a su manera (globo,
   «i» o «!»; todo en rojo o solo el ícono; con o sin borde). Se llevan al estándar de Sistema › Errores sin tocar los módulos. */
function errorsInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const capOf = x => { const b = x.closest('.pv,.wv'); return b && b.querySelector(':scope>.cap'); };
  /* 1 · campo y grupo: la «i» roja pasa a «!» y el mensaje toma la clase del estándar */
  root.querySelectorAll('.row[role=alert]').forEach(m => {
    const svg = m.querySelector(':scope>svg'), d = svg && svg.querySelector('path');
    if (!d || d.getAttribute('d') !== 'M12 16v-4M12 8h.01' || getComputedStyle(m).color !== 'rgb(185, 28, 28)') return;
    svg.replaceWith(el(errIc(14))); m.classList.add('errm');
  });
  /* 2 · avisos rojos de la pantalla: título rojo y cuerpo gris oscuro; el de inicio de sesión gana su título */
  root.querySelectorAll('.banner').forEach(b => {
    if (!/--color-danger-bg/.test(b.getAttribute('style') || '')) return;
    const t = b.querySelector('.grow>div:first-child'), s = b.querySelector('.grow>.s');
    if (t && s) b.replaceWith(el(errBox(t.textContent.trim(), s.textContent.trim())));
    else if (/contraseña/.test(b.textContent)) b.replaceWith(el(errBox('No pudimos iniciar sesión', b.textContent.trim())));
    else console.warn('Aviso rojo sin título: ' + b.textContent.trim());
  });
  /* 4 · sin conexión: wifi tachado en blanco (sale el globo rosa) y «Reintentar» secundario también en web */
  root.querySelectorAll('.banner').forEach(b => {
    const g = [...b.querySelectorAll(':scope>svg')].find(x => x.getAttribute('stroke') === '#FCA5A5'); if (!g) return;
    g.replaceWith(el(ic('wifiOff', 20, '#fff'))); b.classList.add('offb');
    const r = b.querySelector('.btn'); if (r && !r.classList.contains('sec')) r.replaceWith(el(btn('Reintentar', 'sec sm')));
  });
  /* 3 · píldora de «No pudimos actualizar»: el «!» en rojo y el texto oscuro, como el aviso pasajero */
  root.querySelectorAll('[role=status]').forEach(p => {
    if (!/No pudimos actualizar/.test(p.textContent)) return;
    p.style.color = 'var(--color-text-primary)'; const svg = p.querySelector('svg'); if (svg) svg.setAttribute('stroke', 'var(--color-danger-solid)');
  });
  /* 5 · «Vista pública · enlace vencido» es una pantalla completa de error: Helu pensando (chico, regla de la vista pública) en lugar del tile gris */
  root.querySelectorAll('.tile.lg.t-gray').forEach(t => {
    const c = capOf(t); if (!c || c.textContent.trim() !== 'Vista pública · enlace vencido') return;
    t.replaceWith(el(mas(72, 'think')));
  });
}

/* 2026-12-10 (#169, pedido del usuario): las cartas con hoja «Más» (cita, documento, mochila) terminan en un botón «›» que
   abre esa hoja desde abajo; reemplaza al «⋮». Tocar el resto de la carta sigue abriendo el detalle. En las pantallas de
   deslizar, las cartas que no tenían nada al final también lo llevan. Medicamentos, Compartidos y el Calendario ya tenían «›», salvo el medicamento con «Tomar» en la carta. */
const OPTIONS_LBL = /^Opciones (de la cita|del documento|de la mochila)$/;
const OPTIONS_CAPS = ['Cita · deslizar a la izquierda', 'Documento y mochila · deslizar', 'D1 · Asomo la primera vez', 'D2 · Mantener presionado'];
function optionsChevronInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  const chev = () => ic('chevR', 18, 'var(--color-text-muted)', 2);
  root.querySelectorAll('.ghostbtn').forEach(b => { if (OPTIONS_LBL.test(b.getAttribute('aria-label') || '')) b.innerHTML = chev(); });
  root.querySelectorAll('.pv').forEach(pv => {
    if (!OPTIONS_CAPS.includes((pv.querySelector(':scope > .cap') || {}).textContent)) return;
    pv.firstElementChild.querySelectorAll('.card .row').forEach(r => {
      const t = r.querySelector(':scope > .tile'); if (!t || !r.querySelector(':scope > .grow') || r.children.length !== 2 || r.closest('.sheet')) return;
      const lbl = t.classList.contains('t-pk') ? 'Opciones de la cita' : t.classList.contains('t-teal') ? 'Opciones de la mochila' : t.classList.contains('t-sky') ? 'Opciones del documento' : '';
      if (lbl) r.insertAdjacentHTML('beforeend', `<div class="iconbtn ghostbtn" aria-label="${lbl}">${chev()}</div>`);
    });
  });
  /* medicamento con «Tomar» en la carta: el «›» va después del botón */
  root.querySelectorAll('.pv').forEach(pv => {
    if (!['Medicamentos', 'Medicamento · deslizar a la derecha', '«Más» · Medicamento'].includes((pv.querySelector(':scope > .cap') || {}).textContent)) return;
    pv.firstElementChild.querySelectorAll('.card > .row:first-child').forEach(r => {
      if (r.closest('.sheet') || !r.querySelector(':scope > .tile.t-am') || !(r.lastElementChild || {}).classList?.contains('btn')) return;
      r.insertAdjacentHTML('beforeend', `<div class="iconbtn ghostbtn" aria-label="Opciones del medicamento">${chev()}</div>`);
    });
  });
}

function renderPremium() {
  document.getElementById('sistema-ds').innerHTML = dsSection();
  if (window.mountLive) mountLive(document.getElementById('sistema-ds')); /* Helu del ejemplo de estado vacío */
  document.getElementById('dirs').innerHTML = acBlock();
  missionIconsInMockups();
  plusInMockups();
  requiredInMockups();
  optionsChevronInMockups();
  chevronsInMockups();
  dangerInMockups();
  dangerRowsInMockups();
  errorsInMockups();
  errorsInMockups(document.getElementById('sistema-ds'));
  noStreakInMissionHeads();
  alignMessageIcons();
  moduleIconsInMockups();
  stepWire();
  fitPhones();
  // las fuentes cambian el alto: volver a medir cuando carguen
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPhones);
  addEventListener('resize', fitPhones);
  document.querySelectorAll('#zoom button').forEach(b => b.addEventListener('click', () => {
    userZoom = +b.dataset.z || 0;
    document.querySelectorAll('#zoom button').forEach(x => x.classList.toggle('on', x === b));
    fitPhones();
  }));
  renderLab();
}

/* ───────── navegación: índice lateral con secciones, subsecciones y grupos (2026-11-29) ─────────
   Se arma del DOM: cada .psec es una sección (su h2), cada [data-sub] una subsección y cada [data-sub3] un grupo dentro
   de ella. Todo lo que tiene hijos lleva un interruptor (chevron) y solo se abre o se cierra con él: el scroll nunca
   despliega nada. Las secciones arrancan abiertas y los grupos cerrados; lo que la persona abre o cierra se recuerda en
   este navegador. El enlace activo sigue al scroll: se resalta el más profundo que se ve (si su grupo está cerrado,
   se resalta la subsección que lo contiene). */
const TOC_KEY = 'helu-ds-toc';
const tocState = (() => { try { return JSON.parse(localStorage.getItem(TOC_KEY)) || {}; } catch (e) { return {}; } })();
const tocSave = () => { try { localStorage.setItem(TOC_KEY, JSON.stringify(tocState)); } catch (e) { /* sin almacenamiento: el estado vive hasta recargar */ } };
const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
function buildToc() {
  const nav = document.getElementById('toc-list');
  if (!nav) return;
  const item = (el, label, lvl, kids) => {
    const open = kids ? (el.id in tocState ? tocState[el.id] : lvl === 1) : false;
    const tg = kids ? `<button type="button" class="tg" aria-expanded="${open}" aria-controls="toc-${el.id}" aria-label="${open ? 'Ocultar' : 'Mostrar'} subsecciones de ${label}" data-id="${el.id}">${CHEV}</button>` : '';
    return `<li class="l${lvl}${kids ? ' has' : ''}${kids && !open ? ' closed' : ''}"><div class="ti"><a href="#${el.id}" data-t="${el.id}">${label}</a>${tg}</div>${kids ? `<ul id="toc-${el.id}">${kids}</ul>` : ''}</li>`;
  };
  nav.innerHTML = [...document.querySelectorAll('.psec')].map(sec => {
    const subs = [...sec.querySelectorAll('[data-sub]')].map(sub => {
      const g = [...sub.querySelectorAll('[data-sub3]')].map(x => item(x, x.dataset.sub3, 3, '')).join('');
      return item(sub, sub.dataset.sub, 2, g);
    }).join('');
    return item(sec, sec.querySelector('h2').textContent.replace(/^\d+ · /, ''), 1, subs);
  }).join('');
  nav.addEventListener('click', e => {
    /* enlaces: la página mide más de 100.000 px y el desplazamiento suave del navegador a veces se corta en saltos largos
       (la dirección cambia y la página no se mueve). Lejos: salto directo; cerca (menos de 3 pantallas): suave. */
    const a = e.target.closest('a[data-t]');
    if (a) { const t = document.getElementById(a.dataset.t); if (!t) return; e.preventDefault();
      const far = Math.abs(t.getBoundingClientRect().top) > innerHeight * 3, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      t.scrollIntoView({ behavior: far || reduce ? 'instant' : 'smooth', block: 'start' });
      if (location.hash !== '#' + t.id) history.pushState(null, '', '#' + t.id);
      return; }
    const b = e.target.closest('.tg'); if (!b) return;
    const li = b.closest('li'), open = li.classList.toggle('closed') === false, label = li.querySelector('a').textContent;
    b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', `${open ? 'Ocultar' : 'Mostrar'} subsecciones de ${label}`);
    tocState[b.dataset.id] = open; tocSave(); spy();
  });
  const targets = [...document.querySelectorAll('.psec, [data-sub], [data-sub3]')];
  const links = new Map([...nav.querySelectorAll('a')].map(a => [a.dataset.t, a]));
  let ticking = false;
  const spy = () => {
    ticking = false;
    const y = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--toc-off')) || 0) + 24;
    let cur = targets[0];
    for (const t of targets) { if (t.getBoundingClientRect().top - y <= 0) cur = t; else break; }
    /* al final de la página las últimas subsecciones no llegan arriba: si el enlace tocado está a la vista, gana él */
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
      const h = location.hash && document.getElementById(location.hash.slice(1)), r = h && h.getBoundingClientRect();
      if (r && targets.includes(h) && r.top >= 0 && r.top < innerHeight) cur = h;
    }
    nav.querySelectorAll('a.on, a.cur').forEach(x => x.classList.remove('on', 'cur'));
    let el = cur;
    while (el) { const a = links.get(el.id); if (a) a.classList.add('on'); el = el.parentElement && el.parentElement.closest('.psec, [data-sub]'); }
    const act = [...nav.querySelectorAll('a.on')].reverse().find(a => a.offsetParent);   /* el más profundo que se ve (grupo cerrado o barra angosta: su padre) */
    if (!act) return;
    act.classList.add('cur');
    /* el índice largo sigue al enlace activo moviendo solo su propio scroll (nunca el de la página) */
    const r = act.getBoundingClientRect(), n = nav.getBoundingClientRect();
    if (nav.scrollHeight > nav.clientHeight + 4) { if (r.top < n.top) nav.scrollTop += r.top - n.top - 8; else if (r.bottom > n.bottom) nav.scrollTop += r.bottom - n.bottom + 8; }
    if (nav.scrollWidth > nav.clientWidth + 4) { if (r.left < n.left) nav.scrollLeft += r.left - n.left - 16; else if (r.right > n.right) nav.scrollLeft += r.right - n.right + 16; }   /* barra horizontal en pantallas angostas */
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();
}
