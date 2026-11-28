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
  [a, b, c].forEach(x => { x.classList.remove('enter', 'on', 'done'); void x.offsetWidth; });
  // A · recomendación: entra la marca, habla y aparece el mensaje
  a.classList.add('enter'); setMk(a.querySelector('.mkw'), 'idle');
  at(260, () => { setMk(a.querySelector('.mkw'), 'say'); a.classList.add('on'); });
  at(1500, () => setMk(a.querySelector('.mkw'), 'idle'));
  // B · la IA lee (pensando) y responde
  b.classList.add('enter', 'on'); setMk(b.querySelector('.mkw'), 'think');
  at(2200, () => { b.classList.add('done'); setMk(b.querySelector('.mkw'), 'say'); });
  at(3400, () => setMk(b.querySelector('.mkw'), 'idle'));
  // C · vacío: entra en reposo con el texto
  at(120, () => { c.classList.add('enter'); setMk(c.querySelector('.mkw'), 'idle'); });
  at(300, () => c.classList.add('on'));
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
