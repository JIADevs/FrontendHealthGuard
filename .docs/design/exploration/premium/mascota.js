/* Helu · Exploración «premium» — mascota abstracta (2026-11-27).
   Cuatro marcas originales, cada una con cuatro estados (idle · think · say · cele) y tres contextos reales de Helu. */

const MK = {
  pulse: z => `<svg class="mk mk-pulse" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><circle class="ring r1" cx="32" cy="32" r="15"/><circle class="ring r2" cx="32" cy="32" r="15"/><circle class="core" cx="32" cy="32" r="15"/><circle class="glint" cx="27" cy="27" r="3.5" fill="#fff" opacity=".3"/><path class="ck" d="M25.5 32.5l4.5 4.5 8.5-9"/></svg>`,
  spark: z => `<svg class="mk mk-spark" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 32)"><g class="spin">${[0, 90, 180, 270].map((a, i) => `<g transform="rotate(${a})"><rect class="pt o${i + 1}" x="-5" y="-25" width="10" height="18" rx="5"/></g>`).join('')}</g></g><path class="ck g" d="M27 32.5l3.5 3.5 6.5-7.5"/></svg>`,
  path: z => { const d = 'M12 50 C24 50 20 32 32 32 S40 14 52 14'; return `<svg class="mk mk-path" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><path class="base" d="${d}"/><path class="draw" pathLength="100" d="${d}"/><circle class="halo" cx="52" cy="14" r="5.5"/><circle class="nd n1" cx="12" cy="50" r="4.5"/><circle class="nd n2" cx="32" cy="32" r="4.5"/><circle class="nd n3 last" cx="52" cy="14" r="5.5"/><path class="ck" d="M48.6 14.3l2.4 2.4 4.2-4.8" style="stroke-width:2.4"/></svg>`; },
  pill: z => `<svg class="mk mk-pill" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><g class="fig"><rect class="body" x="20" y="8" width="24" height="48" rx="12"/><rect x="24" y="13" width="4.5" height="12" rx="2.25" fill="#fff" opacity=".25"/><g class="eyes"><ellipse class="eye" cx="28.5" cy="27" rx="2.3" ry="3.2"/><ellipse class="eye" cx="35.5" cy="27" rx="2.3" ry="3.2"/><path class="happy" d="M26.3 28q2.2-3 4.4 0M33.3 28q2.2-3 4.4 0"/></g></g></svg>`,
};

const MOPTS = [
  {
    id: 'spark', n: '1', title: 'Destello', rec: true,
    concept: 'La cruz del logo de Helu hecha de cuatro cápsulas. En reposo es el logo; cuando piensa, gira; cuando habla, se abre.',
    notes: [
      ['Por qué encaja con Helu', 'Sale de la propia marca (el «+» del logo) y cada pétalo es una cápsula, así que dice «salud» y «medicamento» sin ser un ícono clínico. Su movimiento de «se abre y habla» es el de un asistente, que es lo que hace cuando la IA clasifica un documento o recomienda el siguiente paso.'],
      ['Riesgo', 'Al girar puede leerse como un indicador de carga: el giro se reserva solo para «pensando». No es una copia de otras marcas de IA: la forma y el origen son de Helu.'],
      ['Cómo se construye', 'SVG con react-native-svg + Reanimated (cuatro rectángulos y dos transformaciones), o Rive si se quiere una máquina de estados. Es la más barata de las cuatro.'],
      ['Dónde aparece', 'Recomendaciones, «la IA está leyendo», estados vacíos y cierre de misión. Puede reemplazar al ícono de la pestaña Inicio en reposo.'],
    ],
  },
  {
    id: 'path', n: '2', title: 'Camino', rec: false,
    concept: 'Un trazo con tres nodos, como la línea de tiempo de una misión. Cuando piensa, un tramo recorre el camino; cuando habla, el camino se dibuja; cuando celebra, el último nodo se vuelve un ✓.',
    notes: [
      ['Por qué encaja con Helu', 'Es la promesa del producto en una forma: convertir trámites en pasos pequeños. Une la mascota con la línea de tiempo de Misiones, que ya existe.'],
      ['Riesgo', 'Es un diagrama, no un personaje: como «quien habla» en un mensaje se siente más frío que las otras. Funciona mejor en Misiones que en recomendaciones generales.'],
      ['Cómo se construye', 'Un path con pathLength y stroke-dashoffset animado: trivial en web y en react-native-svg.'],
      ['Dónde aparece', 'Ideal en Misiones (siguiente paso, paso desbloqueado, misión completa). En el resto de la app se nota menos.'],
    ],
  },
  {
    id: 'pulse', n: '3', title: 'Pulso', rec: false,
    concept: 'Un círculo que respira. Cuando piensa, emite ondas; cuando habla, asiente; cuando celebra, se vuelve verde con un ✓.',
    notes: [
      ['Por qué encaja con Helu', 'Evoca el signo vital y la calma: acompaña sin pedir atención. Encaja con check-in y bienestar.'],
      ['Riesgo', 'Es la forma más común de los asistentes de voz e IA: la menos propia de Helu y la más fácil de confundir con otras apps.'],
      ['Cómo se construye', 'Tres círculos con escala y opacidad. Lo más simple de todo.'],
      ['Dónde aparece', 'Recomendaciones, check-in y la IA leyendo.'],
    ],
  },
  {
    id: 'pill', n: '4', title: 'Cápsula mínima', rec: false,
    concept: 'La mascota actual reducida a lo esencial: la cápsula azul y dos ojos, sin boca, mejillas ni brazos. Parpadea en reposo, mira hacia arriba cuando piensa, da un saltito al hablar y entrecierra los ojos al celebrar.',
    notes: [
      ['Por qué encaja con Helu', 'Conserva lo que la gente ya conoce y la calidez de un personaje, que ayuda a cuidadores y a personas mayores a sentirse acompañadas.'],
      ['Riesgo', 'Sigue siendo un personaje con ojos: es la que más se acerca a lo infantil que queremos dejar atrás.'],
      ['Cómo se construye', 'SVG con dos grupos animados (cuerpo y ojos). Simple.'],
      ['Dónde aparece', 'Las mismas que hoy, con menos presencia: recomendaciones, vacíos y cierre de misión.'],
    ],
  },
];

const STATES = [['idle', 'Reposo'], ['think', 'Pensando'], ['say', 'Mensaje'], ['cele', 'Celebra']];
const STATE_NOTE = { idle: 'Reposo: casi quieta; solo un respiro o un parpadeo cada pocos segundos.', think: 'Pensando: el único estado que se repite (la IA leyendo, buscando). Se detiene con movimiento reducido.', say: 'Mensaje: un gesto de 0,5–0,7 s cuando aparece una recomendación o una respuesta, y vuelve a reposo.', cele: 'Celebra: solo al completar una misión; vira a verde y termina en ✓, sin confeti.' };

function mOpt(o) {
  const mk = MK[o.id];
  return `<article class="mopt ${o.rec ? 'rec' : ''}" id="masc-${o.id}" data-m="${o.id}">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">Opción ${o.n}</div><h3>${o.title}</h3><p>${o.concept}</p></div>${o.rec ? '<span class="badge">Recomendada</span>' : ''}</div>
  <div class="mstage"><div class="big mkw" data-s="idle">${mk(96)}</div><div class="mside"><span class="lb">Estados</span><div class="mstates">${STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'idle' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${STATE_NOTE.idle}</div></div></div>
  <div class="row between" style="align-items:center"><span class="lb" style="font:600 12px Inter;color:#64748B">En contexto</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir mensajes</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Recomendación · Inicio</div>${card(`<div class="row mx ctxA" style="align-items:flex-start;gap:12px"><div class="mkw" data-s="idle">${mk(36)}</div><div class="grow col g6 msg"><div class="ey">Recomendación</div><div class="mmsg">Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.</div><span class="link" style="min-height:32px">Subir ahora ${ic('chevR', 14, 'currentColor', 2.4)}</span></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">La IA lee un documento</div>${card(`<div class="row mx ctxB" style="align-items:flex-start;gap:12px"><div class="mkw" data-s="think">${mk(36)}</div><div class="grow col g6"><div class="p1 col g4"><div class="mmsg">Leyendo tu orden médica…</div><div class="s">Tarda unos segundos.</div></div><div class="p2 col g6 msg">${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}<div class="mmsg">Es una orden de Ortopedia para una resonancia de rodilla. ¿La guardo en «Rodilla derecha»?</div><div class="row g8">${btn('Guardar', 'sm')}${btn('Elegir otra', 'sec sm')}</div></div></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Estado vacío · Citas</div>${card(`<div class="col center mx ctxC" style="gap:8px;padding:6px 0"><div class="mkw" data-s="idle">${mk(64)}</div><div class="msg col center g6"><div class="h3">Todavía no tienes citas</div><div class="s">Agrega tu próxima cita y te avisamos antes.</div>${btn('Agregar cita', 'sm')}</div></div>`, 'tight')}</div>
  </div>
  <div class="mnotes">${o.notes.map(([k, v]) => `<div><b>${k}</b>${v}</div>`).join('')}</div>
</article>`;
}

/* reinicia un estado aunque ya estuviera puesto (para repetir las animaciones de una vez) */
function setMk(w, s) { w.dataset.s = ''; void w.offsetWidth; w.dataset.s = s; }

function playCtx(art) {
  const T = [];
  const at = (ms, fn) => T.push(setTimeout(fn, ms));
  (art._t || []).forEach(clearTimeout);
  const a = art.querySelector('.ctxA'), b = art.querySelector('.ctxB'), c = art.querySelector('.ctxC');
  [a, b, c].filter(Boolean).forEach(x => { x.classList.remove('enter', 'on', 'done'); void x.offsetWidth; });
  // A · recomendación: entra la marca, habla y aparece el mensaje
  a.classList.add('enter'); setMk(a.querySelector('.mkw'), 'idle');
  at(260, () => { setMk(a.querySelector('.mkw'), 'say'); a.classList.add('on'); });
  at(1500, () => setMk(a.querySelector('.mkw'), 'idle'));
  // B · la IA lee (pensando) y responde
  b.classList.add('enter', 'on'); setMk(b.querySelector('.mkw'), 'think');
  at(2200, () => { b.classList.add('done'); setMk(b.querySelector('.mkw'), 'say'); });
  at(3400, () => setMk(b.querySelector('.mkw'), 'idle'));
  // C · vacío: entra en reposo con el texto
  if (c) {
    at(120, () => { c.classList.add('enter'); setMk(c.querySelector('.mkw'), 'idle'); });
    at(300, () => c.classList.add('on'));
  }
  art._t = T;
}

function renderMascota() {
  const root = document.getElementById('mascotas');
  root.innerHTML = MOPTS.map(mOpt).join('');
  root.querySelectorAll('.mopt').forEach(art => {
    const big = art.querySelector('.mstage .mkw');
    const note = art.querySelector('.mstate-note');
    art.querySelectorAll('.mstates button').forEach(b => b.addEventListener('click', () => {
      art.querySelectorAll('.mstates button').forEach(x => x.classList.toggle('on', x === b));
      setMk(big, b.dataset.st);
      note.textContent = STATE_NOTE[b.dataset.st];
    }));
    art.querySelector('.mplay').addEventListener('click', () => playCtx(art));
    setTimeout(() => playCtx(art), 400);
  });
}

/* ═════ Variantes de Destello (2026-11-27) ═════ */
const CK = (d = 'M27 32.5l3.5 3.5 6.5-7.5', w = 3) => `<path class="ck" d="${d}" style="stroke-width:${w}"/>`;
Object.assign(MK, {
  soft: z => `<svg class="mk mk-soft" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><g class="spin"><rect class="arm" x="24" y="8" width="16" height="48" rx="8"/><rect class="arm" x="8" y="24" width="48" height="16" rx="8"/></g>${CK()}</svg>`,
  cross: z => `<svg class="mk mk-cross" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><g class="hz"><rect x="8" y="24" width="48" height="16" rx="8"/></g><g class="vg"><path class="vt" d="M24 32V16a8 8 0 0 1 16 0v16z"/><path class="vb" d="M24 32v16a8 8 0 0 0 16 0V32z"/></g>${CK()}</svg>`,
  mods: z => { const P = [['c', 25, 25, 0, 0], ['a t1', 25, 7, 0, -3], ['a t2', 43, 25, 3, 0], ['a t3', 25, 43, 0, 3], ['a t4', 7, 25, -3, 0]]; return `<svg class="mk mk-mod" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true">${P.map(([k, x, y, dx, dy]) => `<rect class="md ${k}" x="${x}" y="${y}" width="14" height="14" rx="4.5" style="--dx:${dx}px;--dy:${dy}px"/>`).join('')}${CK('M28.4 32.3l2.6 2.6 4.6-5.2', 2.6)}</svg>`; },
  quatre: z => { const P = [[32, 20, 0, -3], [44, 32, 3, 0], [32, 44, 0, 3], [20, 32, -3, 0]]; return `<svg class="mk mk-quatre" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><g class="spin">${P.map(([x, y, dx, dy]) => `<circle class="lf" cx="${x}" cy="${y}" r="12.5" style="--dx:${dx}px;--dy:${dy}px"/>`).join('')}</g>${CK()}</svg>`; },
  seal: z => `<svg class="mk mk-seal" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true"><rect class="sealbg" x="6" y="6" width="52" height="52" rx="16"/><g transform="translate(32 32)"><g class="spin">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})"><rect class="pw" x="-3.5" y="-17" width="7" height="11" rx="3.5"/></g>`).join('')}</g></g>${CK()}</svg>`,
});

const DVARS = [
  { id: 'spark', title: 'Destello (original)', ref: true, desc: 'Cuatro cápsulas separadas, con hueco al centro.', pro: 'Liviana y se lee como asistente.', con: 'Separada puede parecer el ícono de «mover» o un indicador de carga; a 16 px se vuelve cuatro puntos.' },
  { id: 'cross', title: 'Cápsulas cruzadas', rec: true, desc: 'Dos cápsulas superpuestas: una vertical en dos tonos, como un medicamento, y una horizontal translúcida detrás. Al pensar, la horizontal gira como un giroscopio; al hablar, da media vuelta.', pro: 'La más propia de Helu: medicamento y cruz en una sola forma. Da profundidad sin degradados, y su «pensando» no se confunde con un indicador de carga.', con: 'Los dos tonos y la transparencia piden cuidado en modo oscuro y a 16 px.' },
  { id: 'soft', title: 'Cruz suave', desc: 'Una sola cruz de brazos redondeados, sin huecos: el «+» del logo con volumen. Al hablar gira 45° hasta ser una × y vuelve.', pro: 'La más reconocible como Helu y la más legible a 16 px.', con: 'Una cruz llena se acerca al símbolo de farmacia o de primeros auxilios: es la más genérica.' },
  { id: 'seal', title: 'Sello', desc: 'La cruz de cápsulas en blanco, dentro del cuadrado azul del ícono de la app. Es el logo animado.', pro: 'Máxima coherencia de marca; se ve bien sobre cualquier fondo y a cualquier tamaño.', con: 'Es un ícono más que un personaje: como «quien habla» transmite menos compañía.' },
  { id: 'mods', title: 'Módulos', desc: 'La cruz armada con cinco cuadrados redondeados. Al pensar, los brazos se encienden en orden, como pasos.', pro: 'Encaja con lo «preciso» de A + C y con los pasos de Misiones.', con: 'Puede leerse como píxeles o como un juego de bloques; es la más fría.' },
  { id: 'quatre', title: 'Trébol', desc: 'Cuatro círculos translúcidos que se superponen en cruz; donde se cruzan, el azul se intensifica.', pro: 'La más cálida y orgánica, con un brillo sutil sin degradados.', con: 'Se parece a una flor o a un trébol de la suerte: es la más cercana a lo tierno.' },
];

function dOpt(v) {
  const mk = MK[v.id];
  return `<article class="mopt ${v.rec ? 'rec' : ''}" id="dv-${v.id}" data-m="${v.id}">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">${v.ref ? 'Referencia' : 'Variante'}</div><h3>${v.title}</h3><p>${v.desc}</p></div>${v.rec ? '<span class="badge">Recomendada</span>' : ''}</div>
  <div class="mstage"><div class="big mkw" data-s="idle">${mk(96)}</div><div class="mside"><span class="lb">Estados</span><div class="mstates">${STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'idle' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${STATE_NOTE.idle}</div></div></div>
  <div class="msizes">${[64, 40, 24, 16].map(z => `<div><div class="mkw" data-s="static">${mk(z)}</div><span>${z} px</span></div>`).join('')}</div>
  <div class="row between" style="align-items:center"><span style="font:600 12px Inter;color:#64748B">En contexto</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir mensajes</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Recomendación · Inicio</div>${card(`<div class="row mx ctxA" style="align-items:flex-start;gap:12px"><div class="mkw" data-s="idle">${mk(36)}</div><div class="grow col g6 msg"><div class="ey">Recomendación</div><div class="mmsg">Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.</div><span class="link" style="min-height:32px">Subir ahora ${ic('chevR', 14, 'currentColor', 2.4)}</span></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">La IA lee un documento</div>${card(`<div class="row mx ctxB" style="align-items:flex-start;gap:12px"><div class="mkw" data-s="think">${mk(36)}</div><div class="grow col g6"><div class="p1 col g4"><div class="mmsg">Leyendo tu orden médica…</div><div class="s">Tarda unos segundos.</div></div><div class="p2 col g6 msg">${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}<div class="mmsg">Es una orden de Ortopedia para una resonancia de rodilla. ¿La guardo en «Rodilla derecha»?</div><div class="row g8">${btn('Guardar', 'sm')}${btn('Elegir otra', 'sec sm')}</div></div></div></div>`, 'tight')}</div>
  </div>
  <div class="mnotes"><div><b>A favor</b>${v.pro}</div><div><b>En contra</b>${v.con}</div></div>
</article>`;
}

function renderDestellos() {
  const root = document.getElementById('destellos');
  root.innerHTML = DVARS.map(dOpt).join('');
  root.querySelectorAll('.mopt').forEach(art => {
    const big = art.querySelector('.mstage .mkw');
    const note = art.querySelector('.mstate-note');
    art.querySelectorAll('.mstates button').forEach(b => b.addEventListener('click', () => {
      art.querySelectorAll('.mstates button').forEach(x => x.classList.toggle('on', x === b));
      setMk(big, b.dataset.st);
      note.textContent = STATE_NOTE[b.dataset.st];
    }));
    art.querySelector('.mplay').addEventListener('click', () => playCtx(art));
    setTimeout(() => playCtx(art), 500);
  });
}
