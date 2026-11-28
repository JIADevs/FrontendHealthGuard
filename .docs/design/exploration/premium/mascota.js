/* Helu · Exploración «premium» — mascota viva (2026-11-27).
   Motor de movimiento orgánico: resortes con poco rebote (ζ ≈ 0,65), cada parte con su propio ritmo, ruido suave
   que nunca se repite igual y gestos espontáneos chicos en reposo cada 3,5–8,5 s.
   El estado vive en data-s del contenedor .mkw: idle · think · say · cele (y static para la tira de tamaños). */

const STATES = [['idle', 'Reposo'], ['think', 'Pensando'], ['say', 'Mensaje'], ['cele', 'Celebra']];

/* reinicia un estado aunque ya estuviera puesto; k avisa al motor que se repitió */
function setMk(w, s) { w.dataset.s = ''; void w.offsetWidth; w.dataset.s = s; w.dataset.k = (+w.dataset.k || 0) + 1; }

/* contextos: A recomendación · B la IA lee un documento · C estado vacío */
function playCtx(art) {
  const T = [];
  const at = (ms, fn) => T.push(setTimeout(fn, ms));
  (art._t || []).forEach(clearTimeout);
  const a = art.querySelector('.ctxA'), b = art.querySelector('.ctxB'), c = art.querySelector('.ctxC');
  [a, b, c].filter(Boolean).forEach(x => { x.classList.remove('enter', 'on', 'done'); void x.offsetWidth; });
  a.classList.add('enter'); setMk(a.querySelector('.mkw'), 'idle');
  at(260, () => { setMk(a.querySelector('.mkw'), 'say'); a.classList.add('on'); });
  at(1500, () => setMk(a.querySelector('.mkw'), 'idle'));
  b.classList.add('enter', 'on'); setMk(b.querySelector('.mkw'), 'think');
  at(2200, () => { b.classList.add('done'); setMk(b.querySelector('.mkw'), 'say'); });
  at(3400, () => setMk(b.querySelector('.mkw'), 'idle'));
  if (c) {
    at(120, () => { c.classList.add('enter'); setMk(c.querySelector('.mkw'), 'idle'); });
    at(300, () => c.classList.add('on'));
  }
  art._t = T;
}

/* ───── motor ───── */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const spr = (x = 0) => ({ x, v: 0, t: x });
const stepS = (p, dt, k = 180, c = 17) => { if (RM) { p.x = p.t; p.v = 0; return; } const a = -k * (p.x - p.t) - c * p.v; p.v += a * dt; p.x += p.v * dt; };
const hex = h => { h = h.trim().replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`; };
const r90 = (d, base = 0, step = 90) => base + Math.round((d - base) / step) * step;
const clamp01 = v => Math.max(0, Math.min(1, v));
const f2 = v => v.toFixed(2);
const LIVE = [];

/* contorno orgánico: puntos base + ruido radial por punto + deformación opcional + aplastado (sx, sy); curva cerrada suave (Catmull-Rom) */
function organic(m, base, amp, w, t, sx, sy, warp) {
  const P = base.map(([x, y], k) => {
    const n = .6 * Math.sin(1.1 * w * t + m.ph[k % 8] + k) + .4 * Math.sin(.7 * w * t + m.ph2[k % 8] - k * .7);
    let px = x * (1 + amp * n), py = y * (1 + amp * n);
    if (warp) [px, py] = warp(px, py);
    return [px * sx, py * sy];
  });
  const N = P.length; let d = '';
  for (let k = 0; k < N; k++) {
    const p0 = P[(k - 1 + N) % N], p1 = P[k], p2 = P[(k + 1) % N], p3 = P[(k + 2) % N];
    if (!k) d += `M${f2(p1[0])} ${f2(p1[1])}`;
    d += `C${f2(p1[0] + (p2[0] - p0[0]) / 6)} ${f2(p1[1] + (p2[1] - p0[1]) / 6)} ${f2(p2[0] - (p3[0] - p1[0]) / 6)} ${f2(p2[1] - (p3[1] - p1[1]) / 6)} ${f2(p2[0])} ${f2(p2[1])}`;
  }
  return d + 'Z';
}
const circlePts = (R, N) => [...Array(N)].map((_, k) => { const th = k / N * Math.PI * 2 - Math.PI / 2; return [Math.cos(th) * R, Math.sin(th) * R]; });

const KINDS = {
  /* Cápsula que se abre: un medicamento que se abre para entregar algo (la recomendación, el resultado). */
  pod: {
    svg: () => `<g transform="translate(32 32)"><g class="pg"><circle class="dot" r="3.4"/><g class="top"><path d="M-9 0V-16a9 9 0 0 1 18 0V0Z"/></g><g class="bot"><path d="M-9 0V16a9 9 0 0 0 18 0V0Z"/></g></g></g><path class="ck g" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.sp.rot = spr(40); m.sp.gap = spr(0); m.sp.hop = spr(0); m.sp.dot = spr(0); m.g = m.el.querySelector('.pg'); m.topG = m.el.querySelector('.top'); m.botG = m.el.querySelector('.bot'); m.top = m.topG.firstChild; m.bot = m.botG.firstChild; m.dotEl = m.el.querySelector('.dot'); m.spin = 40; },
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
      m.g.setAttribute('transform', `translate(0 ${f2(S.hop.x)}) rotate(${f2(S.rot.x)})`);
      m.topG.setAttribute('transform', `translate(0 ${f2(-S.gap.x)})`);
      m.botG.setAttribute('transform', `translate(0 ${f2(S.gap.x)})`);
      m.dotEl.setAttribute('transform', `scale(${Math.max(0, S.dot.x).toFixed(3)})`);
      const col = mix(m.cB, m.cG, S.col.x);
      m.top.setAttribute('fill', col); m.bot.setAttribute('fill', col); m.bot.setAttribute('fill-opacity', '.55'); m.dotEl.setAttribute('fill', col);
    },
  },

  /* Gota · versión actual (referencia): círculo que ondula con la cruz del cuidado adentro. */
  drop: {
    svg: () => `<g transform="translate(32 32)"><path class="bl"/><g class="pl"><rect x="-7" y="-2.3" width="14" height="4.6" rx="2.3" fill="#fff"/><rect x="-2.3" y="-7" width="4.6" height="14" rx="2.3" fill="#fff"/></g></g><path class="ck" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.sp.amp = spr(.025); m.sp.pr = spr(0); m.sp.ps = spr(1); m.sp.po = spr(1); m.bl = m.el.querySelector('.bl'); m.pl = m.el.querySelector('.pl'); m.base = circlePts(21, 7); m.spin = 0; },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.sc.v += 2.4; m.later(.2, () => { S.sc.v += 1.7; }); S.amp.v += .5; S.ps.v += 3; }
      if (s === 'cele') { S.po.t = 0; S.sc.v += 1.6; S.amp.v += .4; } else S.po.t = 1;
      if (s === 'idle' || s === 'static') S.pr.t = r90(S.pr.x);
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .45) S.amp.v += .35 + Math.random() * .25; else if (r < .75) S.pr.v += (Math.random() < .5 ? -1 : 1) * 90; else S.sc.v += 1.1; },
    update(m, dt, s, t) {
      const S = m.sp;
      S.amp.t = s === 'think' ? .07 : s === 'static' ? 0 : .025;
      if (s === 'think') { m.spin += (70 + 50 * Math.sin(.9 * t + m.ph[3])) * dt; S.pr.t = m.spin; } else m.spin = S.pr.x;
      ['amp', 'pr', 'ps', 'po'].forEach(k => stepS(S[k], dt));
      m.bl.setAttribute('d', organic(m, m.base, S.amp.x, s === 'think' ? 2.4 : 1, t, 2 - S.sc.x, S.sc.x));
      m.bl.setAttribute('fill', mix(m.cB, m.cG, S.col.x));
      m.pl.setAttribute('transform', `rotate(${f2(S.pr.x)}) scale(${Math.max(0, S.ps.x).toFixed(3)})`);
      m.pl.setAttribute('opacity', clamp01(S.po.x).toFixed(3));
    },
  },

  /* Gota real: una gota de verdad, con punta. La punta se mece como un líquido; al hablar sube, cae y se aplasta. */
  tear: {
    svg: () => `<g transform="translate(32 32)"><path class="bl"/><ellipse class="hl" rx="3.2" ry="5.4" fill="#fff" opacity=".32"/></g><path class="ck" d="M27 39.5l3.5 3.5 6.5-7.5"/>`,
    init(m) {
      m.sp.amp = spr(.02); m.sp.sway = spr(0); m.sp.hop = spr(0);
      m.bl = m.el.querySelector('.bl'); m.hl = m.el.querySelector('.hl');
      const N = 18; m.base = [...Array(N)].map((_, k) => { const u = k / N * Math.PI * 2; return [21 * Math.sin(u) * Math.sin(u / 2), -23 * Math.cos(u) - 3]; });
    },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.hop.v -= 46; m.later(.24, () => { S.sc.v -= 2.6; S.amp.v += .4; }); S.sway.v += (Math.random() < .5 ? -1 : 1) * 30; }
      if (s === 'cele') { S.sc.v -= 2; S.amp.v += .3; S.hop.v -= 30; }
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .45) S.sway.v += (Math.random() < .5 ? -1 : 1) * (28 + Math.random() * 18); else if (r < .75) S.amp.v += .3; else S.hop.v -= 26; },
    update(m, dt, s, t) {
      const S = m.sp;
      S.amp.t = s === 'think' ? .055 : s === 'static' ? 0 : .02;
      S.sway.t = s === 'think' ? 5 * Math.sin(2.6 * t + m.ph[4]) : s === 'static' ? 0 : 1.6 * Math.sin(.9 * t + m.ph[5]);
      S.sc.t = 1;
      ['amp', 'sway', 'hop'].forEach(k => stepS(S[k], dt, 170, 14));
      const sy = S.sc.x, sx = 2 - sy, sw = S.sway.x;
      /* la punta se mece más que el cuerpo (como un líquido); el aplastado sale desde la base */
      const warp = (x, y) => { const up = clamp01((-y - 4) / 22); return [x + sw * up * up, y]; };
      m.bl.setAttribute('d', organic(m, m.base, S.amp.x, s === 'think' ? 2.2 : 1, t, sx, sy, warp));
      m.bl.setAttribute('transform', `translate(0 ${f2(S.hop.x + (1 - sy) * 18)})`);
      m.bl.setAttribute('fill', mix(m.cB, m.cG, S.col.x));
      m.hl.setAttribute('transform', `translate(${f2(-6.5 + sw * .15)} ${f2(4 + S.hop.x + (1 - sy) * 14)}) rotate(20)`);
      m.hl.setAttribute('opacity', (.32 * (1 - clamp01(S.col.x))).toFixed(3));
    },
  },

  /* Célula: la unidad de la vida. Membrana translúcida, citoplasma y núcleo; al pensar, el núcleo recorre la célula. */
  cell: {
    svg: () => `<g transform="translate(32 32)"><path class="mb"/><path class="cy"/><circle class="nu" r="6" fill="#fff"/></g><path class="ck" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) { m.sp.amp = spr(.03); m.sp.nx = spr(-3); m.sp.ny = spr(-3); m.sp.no = spr(1); m.mb = m.el.querySelector('.mb'); m.cy = m.el.querySelector('.cy'); m.nu = m.el.querySelector('.nu'); m.outer = circlePts(23, 9); m.inner = circlePts(18, 8); },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.sc.v += 2.3; m.later(.2, () => { S.sc.v += 1.6; }); S.amp.v += .45; S.nx.v += (Math.random() - .5) * 60; S.ny.v -= 30; }
      if (s === 'cele') { S.no.t = 0; S.sc.v += 1.5; S.amp.v += .35; } else S.no.t = 1;
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .45) { S.nx.v += (Math.random() - .5) * 70; S.ny.v += (Math.random() - .5) * 70; } else if (r < .8) S.amp.v += .35; else S.sc.v += 1; },
    update(m, dt, s, t) {
      const S = m.sp;
      S.amp.t = s === 'think' ? .065 : s === 'static' ? 0 : .03;
      if (s === 'think') { S.nx.t = 6 * Math.cos(1.6 * t + m.ph[0]); S.ny.t = 6 * Math.sin(1.9 * t + m.ph[1]); }
      else if (s === 'static') { S.nx.t = -3; S.ny.t = -3; }
      else { S.nx.t = -3 + 1.5 * Math.sin(.6 * t + m.ph[2]); S.ny.t = -3 + 1.5 * Math.sin(.5 * t + m.ph[3]); }
      S.sc.t = 1;
      ['amp', 'nx', 'ny', 'no'].forEach(k => stepS(S[k], dt, 120, 12));
      const sy = S.sc.x, sx = 2 - sy, w = s === 'think' ? 2.2 : 1, col = mix(m.cB, m.cG, S.col.x);
      m.mb.setAttribute('d', organic(m, m.outer, S.amp.x, w, t, sx, sy));
      m.cy.setAttribute('d', organic(m, m.inner, S.amp.x * 1.3, w * 1.2, t + 3, sx, sy));
      m.mb.setAttribute('fill', col); m.mb.setAttribute('fill-opacity', '.28');
      m.cy.setAttribute('fill', col);
      m.nu.setAttribute('transform', `translate(${f2(S.nx.x * sx)} ${f2(S.ny.x * sy)})`);
      m.nu.setAttribute('opacity', (.34 * clamp01(S.no.x)).toFixed(3));
    },
  },

  /* Brote: una hoja que crece. Bienestar y cuidado diario; se mece con la brisa y al hablar se abre. */
  leaf: {
    svg: () => `<g transform="translate(21.7 29.4)"><g class="lg"><path class="lf"/><path class="rib" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/></g></g><path class="ck" d="M27 32.5l3.5 3.5 6.5-7.5"/>`,
    init(m) {
      m.sp.amp = spr(.02); m.sp.sway = spr(0); m.sp.open = spr(1);
      m.lg = m.el.querySelector('.lg'); m.lf = m.el.querySelector('.lf'); m.rib = m.el.querySelector('.rib');
      const N = 16; m.base = [...Array(N)].map((_, k) => { const u = k / N * Math.PI * 2, s = Math.sin(u); return [12.5 * s * Math.pow(Math.abs(s), .45), -24 * Math.cos(u)]; });
    },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.open.v += 2.6; S.sway.v += (Math.random() < .5 ? -1 : 1) * 70; S.amp.v += .3; }
      if (s === 'cele') { S.open.v += 2.2; S.sway.v += 60; }
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .55) S.sway.v += (Math.random() < .5 ? -1 : 1) * (55 + Math.random() * 40); else if (r < .8) S.amp.v += .3; else S.open.v += 1.4; },
    update(m, dt, s, t) {
      const S = m.sp;
      S.amp.t = s === 'think' ? .05 : s === 'static' ? 0 : .02;
      S.sway.t = s === 'think' ? 9 * Math.sin(2.1 * t + m.ph[6]) + 4 * Math.sin(3.7 * t) : s === 'static' ? 0 : 3 * Math.sin(.8 * t + m.ph[7]);
      S.open.t = 1;
      ['amp', 'sway', 'open'].forEach(k => stepS(S[k], dt, 150, 12));
      const op = S.open.x, warp = (x, y) => [x * op, y];
      m.lf.setAttribute('d', organic(m, m.base, S.amp.x, s === 'think' ? 2 : 1, t, 1, 1, warp));
      m.lf.setAttribute('fill', mix(m.cB, m.cG, S.col.x));
      const bend = S.sway.x * .25;
      m.rib.setAttribute('d', `M0 20Q${f2(bend)} 0 ${f2(bend * .4)} -17`);
      m.rib.setAttribute('opacity', (.5 * (1 - clamp01(S.col.x))).toFixed(3));
      m.lg.setAttribute('transform', `rotate(${f2(28 + S.sway.x)} 0 22)`);
    },
  },
};

class LiveMark {
  constructor(w) {
    this.w = w; this.kind = KINDS[w.dataset.kind]; const z = +w.dataset.z || 64;
    w.innerHTML = `<svg class="mk lv" width="${z}" height="${z}" viewBox="0 0 64 64" aria-hidden="true">${this.kind.svg()}</svg>`;
    this.el = w.firstChild; this.t = Math.random() * 10;
    this.ph = [...Array(8)].map(() => Math.random() * 6.283); this.ph2 = this.ph.map(p => p * 1.7);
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
/* las marcas fuera de pantalla se pausan */
const lvIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const m = LIVE.find(x => x.w === e.target); if (m) m.vis = e.isIntersecting; })) : null;

/* ───── opciones ───── */
const LVARS = [
  { id: 'pod', group: 'Elegida', title: 'Cápsula que se abre',
    meaning: 'Un medicamento que se abre para entregarte algo: la recomendación, el resultado, el siguiente paso. Es la metáfora de lo que hace Helu: te da lo que necesitás, en la dosis justa.',
    motion: 'En reposo se balancea apenas y a veces da un saltito o se entreabre. Al pensar gira y sus mitades respiran. Al hablar se abre y aparece un punto entre las mitades: el mensaje. Al celebrar se abre del todo y deja ver el ✓.',
    pro: 'La animación cuenta una historia propia (abrir y entregar) que ninguna otra marca usa.',
    con: 'Es la más literal: una pastilla puede reforzar «app de medicamentos» y achicar la idea de Helu (documentos, citas, misiones).' },
  { id: 'drop', group: 'Gota · referencia', title: 'Gota (versión actual)',
    meaning: 'La describí como «la forma orgánica de la vida», pero es un círculo que ondula con una cruz adentro.',
    motion: 'Su contorno ondula suave todo el tiempo. Al pensar ondula más y la cruz gira. Al hablar late dos veces y la cruz salta. Al celebrar se vuelve verde y la cruz se cambia por un ✓.',
    pro: 'El movimiento: el contorno vivo y el latido doble. Es lo que conservan las tres alternativas.',
    con: 'La forma no cuenta la idea: no tiene punta (no es una gota) y nada en ella es vivo; la cruz la convierte en un botón o una insignia médica.' },
  { id: 'tear', group: 'Alternativa', title: 'Gota real', rec: true,
    meaning: 'Una gota de verdad, con punta: lo más básico de la vida y de la salud (el agua, la sangre de un examen). Sin cruz: la salud la dice la forma.',
    motion: 'La punta se mece como un líquido y el cuerpo ondula. Al pensar se mece más. Al hablar sube, cae y se aplasta contra el piso, como una gota. Al celebrar se vuelve verde con ✓.',
    pro: 'Cumple lo que promete el nombre y es la que mejor aprovecha el movimiento que te gustó: un líquido se mueve así. Hace pareja con la Cápsula (las dos son objetos de la salud). Se lee clara hasta 16 px.',
    con: 'Una gota sola también es el ícono de apps de agua o de donación de sangre; la diferencia la hacen el azul de Helu y el movimiento.' },
  { id: 'cell', group: 'Alternativa', title: 'Célula',
    meaning: 'La unidad de la vida: una membrana translúcida, el citoplasma y un núcleo. Helu cuida tu salud desde lo más pequeño.',
    motion: 'La membrana y el interior ondulan desfasados, y el núcleo flota. Al pensar, el núcleo recorre la célula. Al hablar late dos veces. Al celebrar el núcleo se disuelve y aparece el ✓.',
    pro: 'Es la más literal para «forma orgánica de la vida» y la más viva: tiene capas que se mueven distinto.',
    con: 'Un círculo con un punto adentro puede leerse como un ojo; a 16 px pierde las capas. Tiene algo de «clase de biología».' },
  { id: 'leaf', group: 'Alternativa', title: 'Brote',
    meaning: 'Una hoja que crece: el bienestar y el cuidado de todos los días, que se notan de a poco. Encaja con la racha y con las misiones (avanzar paso a paso).',
    motion: 'Se mece como con brisa, desde su base. Al pensar se mece más. Al hablar se abre y da un vaivén. Al celebrar se abre y se vuelve verde, como una hoja.',
    pro: 'El significado más positivo (crecer, cuidarse) y una silueta elegante.',
    con: 'Una hoja se asocia con marcas ecológicas o naturistas; en azul se aleja de eso, pero se vuelve menos obvia.' },
];

function lOpt(v) {
  const W = (s, z) => `<div class="mkw lvw" data-kind="${v.id}" data-s="${s}" data-z="${z}"></div>`;
  const ref = v.id === 'drop';
  return `<article class="mopt ${v.rec ? 'rec' : ''} ${ref ? 'ref' : ''}" id="lv-${v.id}">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">${v.group}</div><h3>${v.title}</h3><p>${v.meaning}</p></div>${v.rec ? '<span class="badge">Recomendada</span>' : ''}</div>
  <div class="mstage"><div class="big">${W('idle', 104)}</div><div class="mside"><span class="lb">Estados</span><div class="mstates">${STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'idle' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${v.motion}</div></div></div>
  <div class="msizes">${[64, 40, 24, 16].map(z => `<div>${W('static', z)}<span>${z} px</span></div>`).join('')}</div>
  <div class="row between" style="align-items:center"><span style="font:600 12px Inter;color:#64748B">En contexto</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir mensajes</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Recomendación · Inicio</div>${card(`<div class="row mx ctxA" style="align-items:flex-start;gap:12px">${W('idle', 36)}<div class="grow col g6 msg"><div class="ey">Recomendación</div><div class="mmsg">Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.</div><span class="link" style="min-height:32px">Subir ahora ${ic('chevR', 14, 'currentColor', 2.4)}</span></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">La IA lee un documento</div>${card(`<div class="row mx ctxB" style="align-items:flex-start;gap:12px">${W('think', 36)}<div class="grow col g6"><div class="p1 col g4"><div class="mmsg">Leyendo tu orden médica…</div><div class="s">Tarda unos segundos.</div></div><div class="p2 col g6 msg">${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}<div class="mmsg">Es una orden de Ortopedia para una resonancia de rodilla. ¿La guardo en «Rodilla derecha»?</div><div class="row g8">${btn('Guardar', 'sm')}${btn('Elegir otra', 'sec sm')}</div></div></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Estado vacío · Citas</div>${card(`<div class="col center mx ctxC" style="gap:8px;padding:6px 0">${W('idle', 64)}<div class="msg col center g6"><div class="h3">Todavía no tienes citas</div><div class="s">Agrega tu próxima cita y te avisamos antes.</div>${btn('Agregar cita', 'sm')}</div></div>`, 'tight')}</div>
  </div>
  <div class="mnotes"><div><b>${ref ? 'Lo que funciona' : 'A favor'}</b>${v.pro}</div><div><b>${ref ? 'Lo que no' : 'En contra'}</b>${v.con}</div></div>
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
