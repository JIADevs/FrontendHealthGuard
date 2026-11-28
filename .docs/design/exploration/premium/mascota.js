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
function setMk(w, s) { w.dataset.s = ''; void w.offsetWidth; w.dataset.s = s; w.dataset.k = (+w.dataset.k || 0) + 1; } /* k: el motor «vivo» detecta que se repitió el mismo estado */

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

/* ═════ Mascota viva (2026-11-27) ═════
   Motor de movimiento orgánico: resortes con poco rebote (ζ ≈ 0,65), cada parte con su propio ritmo, ruido suave
   que nunca se repite igual y gestos espontáneos chicos en reposo cada 3,5–8,5 s. El estado sigue en data-s del .mkw. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const spr = (x = 0) => ({ x, v: 0, t: x });
const stepS = (p, dt, k = 180, c = 17) => { if (RM) { p.x = p.t; p.v = 0; return; } const a = -k * (p.x - p.t) - c * p.v; p.v += a * dt; p.x += p.v * dt; };
const hex = h => { h = h.trim().replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`; };
const r90 = (d, base = 0, step = 90) => base + Math.round((d - base) / step) * step;
const LIVE = [];

const KINDS = {
  /* Cruz viva: el «+» de Helu con brazos de cápsula. Al hablar late dos veces (un pulso). */
  cross: {
    svg: () => `<g transform="translate(32 32)"><g class="lr">${[90, 270, 0, 180].map(a => `<g transform="rotate(${a})"><rect class="la${a % 180 ? ' h' : ''}" x="-7" y="-22" width="14" height="29" rx="7"/></g>`).join('')}</g></g><path class="ck" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.arms = [0, 1, 2, 3].map(() => spr(0)); m.rects = [...m.el.querySelectorAll('.la')]; m.g = m.el.querySelector('.lr'); },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.sc.v += 2.6; m.later(.2, () => { S.sc.v += 1.9; }); m.arms.forEach(a => a.v += .6 + Math.random() * .8); S.rot.v += (Math.random() < .5 ? -1 : 1) * 70; }
      if (s === 'cele') { S.rot.t = r90(S.rot.x) + 90; m.arms.forEach(a => { a.t = .22; }); m.later(.32, () => m.arms.forEach(a => { a.t = 0; })); S.sc.v += 1.4; }
      if (s === 'idle' || s === 'static') S.rot.t = r90(S.rot.x);
    },
    fidget(m) {
      const S = m.sp, r = Math.random();
      if (r < .4) { const a = m.arms[Math.floor(Math.random() * 4)]; a.v += 1.4 + Math.random(); }
      else if (r < .75) S.rot.v += (Math.random() < .5 ? -1 : 1) * (60 + Math.random() * 50);
      else S.sc.v += 1.1;
    },
    update(m, dt, s, t) {
      const S = m.sp;
      if (s === 'think') { m.spin += (80 + 55 * Math.sin(.9 * t + m.ph[0])) * dt; S.rot.t = m.spin; }
      else m.spin = S.rot.x;
      m.arms.forEach((a, i) => {
        const base = s === 'think' ? .13 * Math.sin(3.3 * t - i * 1.57 + .7 * Math.sin(.6 * t + m.ph[i])) : s === 'static' ? 0 : .035 * Math.sin(1.1 * t + m.ph[i]);
        if (s !== 'cele') a.t = base;
        stepS(a, dt, 210, 15);
      });
      S.sc.t = s === 'think' ? .94 : 1;
      m.g.setAttribute('transform', `rotate(${S.rot.x.toFixed(2)}) scale(${S.sc.x.toFixed(4)})`);
      const col = mix(m.cB, m.cG, S.col.x);
      m.rects.forEach((r, i) => { const L = 22 * (1 + m.arms[i].x); r.setAttribute('y', (-L).toFixed(2)); r.setAttribute('height', (L + 7).toFixed(2)); r.setAttribute('fill', col); });
    },
  },
  /* Cápsula que se abre: un medicamento que se abre para entregar algo (la recomendación, el resultado). */
  pod: {
    svg: () => `<g transform="translate(32 32)"><g class="pg"><circle class="dot" r="3.4"/><g class="top"><path d="M-9 0V-16a9 9 0 0 1 18 0V0Z"/></g><g class="bot"><path d="M-9 0V16a9 9 0 0 0 18 0V0Z"/></g></g></g><path class="ck g" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.sp.rot = spr(40); m.sp.gap = spr(0); m.sp.hop = spr(0); m.sp.dot = spr(0); m.g = m.el.querySelector('.pg'); m.top = m.el.querySelector('.top'); m.bot = m.el.querySelector('.bot'); m.dotEl = m.el.querySelector('.dot'); m.spin = 40; },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.gap.t = 6; S.dot.t = 1; S.hop.v -= 34; S.rot.t = r90(S.rot.x, 40, 180); m.later(.75, () => { if (m.state === 'say') { S.gap.t = 0; S.dot.t = 0; } }); }
      if (s === 'cele') { S.gap.t = 8; S.dot.t = 0; S.rot.t = r90(S.rot.x, 40, 180) + 180; S.hop.v -= 40; }
      if (s === 'idle' || s === 'static') { S.gap.t = 0; S.dot.t = 0; S.rot.t = r90(S.rot.x, 40, 180); }
    },
    fidget(m) {
      const S = m.sp, r = Math.random();
      if (r < .35) S.hop.v -= 28 + Math.random() * 14;
      else if (r < .7) S.rot.v += (Math.random() < .5 ? -1 : 1) * (70 + Math.random() * 60);
      else { S.gap.t = 2.2; m.later(.28, () => { if (m.state === 'idle') S.gap.t = 0; }); }
    },
    update(m, dt, s, t) {
      const S = m.sp;
      if (s === 'think') { m.spin += (95 + 60 * Math.sin(.8 * t + m.ph[1])) * dt; S.rot.t = m.spin; S.gap.t = 1.6 + 1.2 * Math.sin(4.2 * t + m.ph[2]); }
      else { m.spin = S.rot.x; if (s === 'idle') S.rot.t = r90(S.rot.t, 40, 180) + 3 * Math.sin(.8 * t + m.ph[0]); }
      ['rot', 'gap', 'hop', 'dot'].forEach(k => stepS(S[k], dt));
      m.g.setAttribute('transform', `translate(0 ${S.hop.x.toFixed(2)}) rotate(${S.rot.x.toFixed(2)})`);
      m.top.setAttribute('transform', `translate(0 ${(-S.gap.x).toFixed(2)})`);
      m.bot.setAttribute('transform', `translate(0 ${S.gap.x.toFixed(2)})`);
      m.dotEl.setAttribute('transform', `scale(${Math.max(0, S.dot.x).toFixed(3)})`);
      const col = mix(m.cB, m.cG, S.col.x);
      m.top.firstChild.setAttribute('fill', col); m.bot.firstChild.setAttribute('fill', col); m.bot.firstChild.setAttribute('fill-opacity', '.55'); m.dotEl.setAttribute('fill', col);
    },
  },
  /* Gota: la forma orgánica de la vida, con la cruz del cuidado adentro. Nunca está del todo quieta. */
  drop: {
    svg: () => `<g transform="translate(32 32)"><path class="bl"/><g class="pl"><rect x="-7" y="-2.3" width="14" height="4.6" rx="2.3" fill="#fff"/><rect x="-2.3" y="-7" width="4.6" height="14" rx="2.3" fill="#fff"/></g></g><path class="ck" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.sp.amp = spr(.025); m.sp.pr = spr(0); m.sp.ps = spr(1); m.sp.po = spr(1); m.bl = m.el.querySelector('.bl'); m.pl = m.el.querySelector('.pl'); m.N = 7; m.ph2 = m.ph.map(p => p * 1.7); m.spin = 0; },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.sc.v += 2.4; m.later(.2, () => { S.sc.v += 1.7; }); S.amp.v += .5; S.ps.v += 3; }
      if (s === 'cele') { S.po.t = 0; S.sc.v += 1.6; S.amp.v += .4; }
      else S.po.t = 1;
      if (s === 'idle' || s === 'static') S.pr.t = r90(S.pr.x);
    },
    fidget(m) {
      const S = m.sp, r = Math.random();
      if (r < .45) S.amp.v += .35 + Math.random() * .25;
      else if (r < .75) S.pr.v += (Math.random() < .5 ? -1 : 1) * 90;
      else S.sc.v += 1.1;
    },
    update(m, dt, s, t) {
      const S = m.sp;
      S.amp.t = s === 'think' ? .07 : s === 'static' ? 0 : .025;
      const w = s === 'think' ? 2.4 : 1;
      if (s === 'think') { m.spin += (70 + 50 * Math.sin(.9 * t + m.ph[3])) * dt; S.pr.t = m.spin; } else m.spin = S.pr.x;
      S.sc.t = 1;
      ['amp', 'pr', 'ps', 'po'].forEach(k => stepS(S[k], dt));
      const R = 21, P = [];
      for (let k = 0; k < m.N; k++) { const th = k / m.N * Math.PI * 2 - Math.PI / 2; const n = .6 * Math.sin(1.1 * w * t + m.ph[k]) + .4 * Math.sin(.7 * w * t + m.ph2[k]); const r = R * (1 + S.amp.x * n); P.push([Math.cos(th) * r, Math.sin(th) * r]); }
      const sy = S.sc.x, sx = 2 - sy;
      let d = '';
      for (let k = 0; k < m.N; k++) { const p0 = P[(k - 1 + m.N) % m.N], p1 = P[k], p2 = P[(k + 1) % m.N], p3 = P[(k + 2) % m.N]; if (!k) d += `M${(p1[0] * sx).toFixed(2)} ${(p1[1] * sy).toFixed(2)}`; const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]; d += `C${(c1[0] * sx).toFixed(2)} ${(c1[1] * sy).toFixed(2)} ${(c2[0] * sx).toFixed(2)} ${(c2[1] * sy).toFixed(2)} ${(p2[0] * sx).toFixed(2)} ${(p2[1] * sy).toFixed(2)}`; }
      m.bl.setAttribute('d', d + 'Z');
      m.bl.setAttribute('fill', mix(m.cB, m.cG, S.col.x));
      m.pl.setAttribute('transform', `rotate(${S.pr.x.toFixed(2)}) scale(${Math.max(0, S.ps.x).toFixed(3)})`);
      m.pl.setAttribute('opacity', Math.max(0, Math.min(1, S.po.x)).toFixed(3));
    },
  },
};

class LiveMark {
  constructor(w) {
    this.w = w; this.kind = KINDS[w.dataset.kind]; const z = +w.dataset.z || 64;
    w.innerHTML = `<svg class="mk lv" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true">${this.kind.svg()}</svg>`;
    this.el = w.firstChild; this.t = Math.random() * 10; this.ph = [...Array(8)].map(() => Math.random() * 6.283);
    this.sp = { rot: spr(0), sc: spr(1), col: spr(0) }; this.spin = 0; this.timers = []; this.next = 1.5 + Math.random() * 4; this.key = null; this.vis = true;
    const cs = getComputedStyle(w); this.cB = hex(cs.getPropertyValue('--b') || '#1D4ED8'); this.cG = hex(cs.getPropertyValue('--color-success-solid') || '#079455');
    this.kind.init(this); this.frame(0);
  }
  later(sec, fn) { this.timers.push([this.t + sec, fn]); }
  frame(dt) {
    const s = this.w.dataset.s || 'idle', key = s + '·' + (this.w.dataset.k || 0);
    if (key !== this.key) { this.key = key; this.state = s; this.timers = []; this.sp.col.t = s === 'cele' ? 1 : 0; this.kind.enter(this, s); }
    if (s !== 'static' && !RM) this.t += dt;
    this.timers = this.timers.filter(([at, fn]) => { if (this.t >= at) { fn(); return false; } return true; });
    if (s === 'idle' && !RM && this.t > this.next) { this.kind.fidget(this); this.next = this.t + 3.5 + Math.random() * 5; }
    stepS(this.sp.rot, dt); stepS(this.sp.sc, dt, 260, 16); stepS(this.sp.col, dt, 120, 22);
    this.kind.update(this, dt, s, this.t);
  }
}
let lvLast = 0;
function lvLoop(ts) { const dt = Math.min(.05, lvLast ? (ts - lvLast) / 1000 : 0); lvLast = ts; for (const m of LIVE) if (m.vis) m.frame(dt); requestAnimationFrame(lvLoop); }
const lvIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const m = LIVE.find(x => x.w === e.target); if (m) m.vis = e.isIntersecting; })) : null;

const LVARS = [
  { id: 'cross', title: 'Cruz viva', rec: true,
    meaning: 'La cruz es el cuidado: el «+» del logo de Helu. Sus brazos son cápsulas: el tratamiento. Cuando habla, late dos veces, como un pulso. Es Helu atenta a tu salud.',
    motion: 'En reposo respira y, cada tanto, estira un brazo o gira un poco, sin patrón fijo. Al pensar, los brazos se estiran en ola y gira a velocidad cambiante. Al celebrar se abre, da un cuarto de vuelta y queda verde con ✓.',
    pro: 'La forma con más sentido para Helu (cuidado + tratamiento + pulso), continuidad total con el logo y la más legible en chico.',
    con: 'Al girar al pensar puede recordar una carga; el giro es irregular y lento justamente para que no parezca un spinner.' },
  { id: 'pod', title: 'Cápsula que se abre',
    meaning: 'Un medicamento que se abre para entregarte algo: la recomendación, el resultado, el siguiente paso. Es la metáfora de lo que hace Helu: te da lo que necesitás, en la dosis justa.',
    motion: 'En reposo se balancea apenas y a veces da un saltito o se entreabre. Al pensar gira y sus mitades respiran. Al hablar se abre y aparece un punto entre las mitades: el mensaje. Al celebrar se abre del todo y deja ver el ✓.',
    pro: 'La animación cuenta una historia propia (abrir y entregar) que ninguna otra marca usa.',
    con: 'Es la más literal: una pastilla puede reforzar «app de medicamentos» y achicar la idea de Helu (documentos, citas, misiones).' },
  { id: 'drop', title: 'Gota',
    meaning: 'La forma orgánica de la vida y el bienestar, con la cruz del cuidado adentro. Nunca está del todo quieta, como algo vivo.',
    motion: 'Su contorno ondula suave todo el tiempo. Al pensar ondula más y la cruz gira. Al hablar late dos veces y la cruz salta. Al celebrar se vuelve verde y la cruz se cambia por un ✓.',
    pro: 'La más orgánica y la más «viva»: es la que más se acerca a la sensación espontánea que buscás.',
    con: 'Una forma blanda es la más difícil de hacer ver precisa; y se parece a las «burbujas» de muchos asistentes de IA.' },
];

function lOpt(v) {
  const W = (s, z, extra = '') => `<div class="mkw lvw ${extra}" data-kind="${v.id}" data-s="${s}" data-z="${z}"></div>`;
  return `<article class="mopt ${v.rec ? 'rec' : ''}" id="lv-${v.id}">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">Mascota viva</div><h3>${v.title}</h3><p>${v.meaning}</p></div>${v.rec ? '<span class="badge">Recomendada</span>' : ''}</div>
  <div class="mstage"><div class="big">${W('idle', 104)}</div><div class="mside"><span class="lb">Estados</span><div class="mstates">${STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'idle' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${v.motion}</div></div></div>
  <div class="msizes">${[64, 40, 24, 16].map(z => `<div>${W('static', z)}<span>${z} px</span></div>`).join('')}</div>
  <div class="row between" style="align-items:center"><span style="font:600 12px Inter;color:#64748B">En contexto</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir mensajes</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Recomendación · Inicio</div>${card(`<div class="row mx ctxA" style="align-items:flex-start;gap:12px">${W('idle', 36)}<div class="grow col g6 msg"><div class="ey">Recomendación</div><div class="mmsg">Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.</div><span class="link" style="min-height:32px">Subir ahora ${ic('chevR', 14, 'currentColor', 2.4)}</span></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">La IA lee un documento</div>${card(`<div class="row mx ctxB" style="align-items:flex-start;gap:12px">${W('think', 36)}<div class="grow col g6"><div class="p1 col g4"><div class="mmsg">Leyendo tu orden médica…</div><div class="s">Tarda unos segundos.</div></div><div class="p2 col g6 msg">${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}<div class="mmsg">Es una orden de Ortopedia para una resonancia de rodilla. ¿La guardo en «Rodilla derecha»?</div><div class="row g8">${btn('Guardar', 'sm')}${btn('Elegir otra', 'sec sm')}</div></div></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Estado vacío · Citas</div>${card(`<div class="col center mx ctxC" style="gap:8px;padding:6px 0">${W('idle', 64)}<div class="msg col center g6"><div class="h3">Todavía no tienes citas</div><div class="s">Agrega tu próxima cita y te avisamos antes.</div>${btn('Agregar cita', 'sm')}</div></div>`, 'tight')}</div>
  </div>
  <div class="mnotes"><div><b>A favor</b>${v.pro}</div><div><b>En contra</b>${v.con}</div></div>
</article>`;
}

function renderVivas() {
  const root = document.getElementById('vivas');
  root.innerHTML = LVARS.map(lOpt).join('');
  root.querySelectorAll('.lvw').forEach(w => { const m = new LiveMark(w); LIVE.push(m); if (lvIO) lvIO.observe(w); });
  root.querySelectorAll('.mopt').forEach(art => {
    const big = art.querySelector('.mstage .mkw');
    art.querySelectorAll('.mstates button').forEach(b => b.addEventListener('click', () => {
      art.querySelectorAll('.mstates button').forEach(x => x.classList.toggle('on', x === b));
      setMk(big, b.dataset.st);
    }));
    art.querySelector('.mplay').addEventListener('click', () => playCtx(art));
    setTimeout(() => playCtx(art), 600);
  });
  requestAnimationFrame(lvLoop);
}
