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

  /* Latido: un cuerpo que respira (el movimiento de la Gota) atravesado por la línea de un electrocardiograma.
     Al pensar, el cuerpo ondula más rápido, respira y se expande cada vez que un latido pasa por el centro.
     Al celebrar, el cuerpo rebota, se vuelve verde y suelta ondas, y la misma línea del latido se transforma en el ✓. */
  beat: {
    svg: () => `<g transform="translate(32 32)"><circle class="rp" fill="none" stroke-width="1.8"/><circle class="rp" fill="none" stroke-width="1.8"/><path class="bd"/><path class="ecg" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    init(m) {
      m.sp.amp = spr(.022); m.sp.b1 = spr(0); m.sp.b2 = spr(0); m.sp.mo = spr(0); m.sp.sw = spr(3.2);
      m.bd = m.el.querySelector('.bd'); m.ecg = m.el.querySelector('.ecg'); m.rps = [...m.el.querySelectorAll('.rp')];
      m.base = circlePts(22, 8); m.scan = -24; m.rip = [-1, -1];
      /* el ✓ como recorrido A → B → C, muestreado por longitud con la misma cantidad de puntos que la línea del latido */
      const A = [-9, .5], B = [-3, 6.5], C = [10, -7.5], l1 = Math.hypot(B[0] - A[0], B[1] - A[1]), l2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
      m.NP = 61; m.ck = [...Array(m.NP)].map((_, i) => { const d = i / (m.NP - 1) * (l1 + l2); if (d <= l1) { const u = d / l1; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; } const u = (d - l1) / l2; return [B[0] + (C[0] - B[0]) * u, B[1] + (C[1] - B[1]) * u]; });
    },
    ripple(m, strong) { const i = m.rip[0] < 0 || (m.rip[1] >= 0 && m.rip[0] > m.rip[1]) ? 0 : 1; m.rip[i] = 0; m.ripS = strong ? 1 : .45; },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.b1.v += 9; S.sc.v += 2.2; m.later(.2, () => { S.b2.v += 7; S.sc.v += 1.6; }); }
      if (s === 'cele') {
        S.b1.v += 10; S.sc.v += 3.4; S.amp.v += .9; KINDS.beat.ripple(m, true);
        m.later(.22, () => { S.mo.t = 1; S.sw.t = 3.8; S.sc.v -= 1.4; });
        m.later(.42, () => { KINDS.beat.ripple(m, true); S.amp.v += .4; });
      } else { S.mo.t = 0; S.sw.t = 3.2; }
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .5) S.b1.v += 4 + Math.random() * 3; else if (r < .8) S.amp.v += .3; else S.sc.v += 1; },
    update(m, dt, s, t) {
      const S = m.sp, think = s === 'think', cele = s === 'cele';
      S.amp.t = think ? .09 : cele ? .045 : s === 'static' ? 0 : .022;
      S.b1.t = 0; S.b2.t = 0;
      S.sc.t = think ? 1 + .035 * Math.sin(3.1 * t + m.ph[4]) : 1;
      stepS(S.amp, dt); stepS(S.b1, dt, 260, 14); stepS(S.b2, dt, 260, 14); stepS(S.mo, dt, 150, 15); stepS(S.sw, dt);
      if (think) {
        const prev = m.scan;
        m.scan += (26 + 12 * Math.sin(1.3 * t + m.ph[2])) * dt;
        if (prev < 0 && m.scan >= 0) { S.sc.v += 1.5; KINDS.beat.ripple(m, false); } /* el cuerpo se expande cuando el latido pasa por el centro */
        if (m.scan > 24) m.scan = -24;
      }
      const sy = S.sc.x, sx = 2 - sy, col = mix(m.cB, m.cG, S.col.x);
      m.bd.setAttribute('d', organic(m, m.base, S.amp.x, think ? 2.8 : cele ? 2 : 1, t, sx, sy));
      m.bd.setAttribute('fill', col);
      /* ondas que salen del cuerpo */
      m.rip = m.rip.map(p => (p < 0 || RM) ? -1 : p + dt / .8 > 1 ? -1 : p + dt / .8);
      m.rps.forEach((c, i) => { const p = m.rip[i]; c.setAttribute('r', f2(22 + 12 * Math.max(0, p))); c.setAttribute('stroke', col); c.setAttribute('opacity', p < 0 ? '0' : (.5 * (m.ripS || .45) * (1 - p)).toFixed(3)); });
      /* línea del latido (complejo P-QRS-T simplificado; y positivo es hacia abajo) */
      const qrs = u => u < -.45 || u > 1.2 ? 0 : u < -.2 ? 2 * (u + .45) / .25 : u < 0 ? 2 - 12 * (u + .2) / .2 : u < .25 ? -10 + 14 * u / .25 : u < .45 ? 4 - 4 * (u - .25) / .2 : u < .8 ? 0 : -2 * Math.sin((u - .8) / .4 * Math.PI);
      const c = think ? m.scan : -2.5, a = think ? 1.05 : s === 'static' ? 1.1 : .95 + .6 * (S.b1.x + S.b2.x);
      /* misma cantidad de puntos que el ✓: la línea se transforma punto por punto (mo = 0 latido, 1 ✓) */
      const mo = S.mo.x; let d = '';
      for (let i = 0; i < m.NP; i++) {
        const x = -15 + 30 * i / (m.NP - 1), y = Math.max(-15, Math.min(9, a * qrs((x - c) / 6)));
        const px = x + (m.ck[i][0] - x) * mo, py = y + (m.ck[i][1] - y) * mo;
        d += (i ? 'L' : 'M') + f2(px * sx) + ' ' + f2(py * sy);
      }
      m.ecg.setAttribute('d', d);
      m.ecg.setAttribute('stroke-width', S.sw.x.toFixed(2));
    },
  },

  /* Estetoscopio: la herramienta para escuchar. La campana se balancea como un péndulo; al pensar escucha (ondas). */
  steth: {
    svg: () => `<g class="sg"><circle class="rp" fill="none" stroke-width="1.6"/><circle class="rp" fill="none" stroke-width="1.6"/><path class="yk" fill="none" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="M20 8V18Q20 29 32 29Q44 29 44 18V8"/><circle class="ep" cx="20" cy="7" r="2.6"/><circle class="ep" cx="44" cy="7" r="2.6"/><path class="tb" fill="none" stroke-width="4.5" stroke-linecap="round"/><g class="cp"><circle class="cpb" r="8"/><circle r="3.6" fill="none" stroke="#fff" stroke-width="2" opacity=".55" class="cpi"/><path class="ck" d="M-3.6 .3l2.4 2.4 4.8-5.2" style="stroke-width:2.4"/></g></g>`,
    init(m) {
      m.sp.sw = spr(0); m.sp.cs = spr(1); m.sp.hop = spr(0);
      m.sg = m.el.querySelector('.sg'); m.yk = m.el.querySelector('.yk'); m.eps = [...m.el.querySelectorAll('.ep')]; m.tb = m.el.querySelector('.tb');
      m.cp = m.el.querySelector('.cp'); m.cpb = m.el.querySelector('.cpb'); m.cpi = m.el.querySelector('.cpi'); m.rps = [...m.el.querySelectorAll('.rp')];
      m.rip = [-1, -1]; m.nextRip = 0;
    },
    ripple(m) { const i = m.rip[0] < 0 || m.rip[0] > m.rip[1] ? 0 : 1; m.rip[i] = 0; },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.cs.v += 3; m.later(.2, () => { S.cs.v += 2; }); KINDS.steth.ripple(m); S.sw.v += (Math.random() < .5 ? -1 : 1) * 60; }
      if (s === 'cele') { S.cs.v += 2.4; S.sw.t = 0; S.hop.v -= 30; }
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .5) S.sw.v += (Math.random() < .5 ? -1 : 1) * (80 + Math.random() * 60); else if (r < .8) S.hop.v -= 26; else KINDS.steth.ripple(m); },
    update(m, dt, s, t) {
      const S = m.sp, think = s === 'think';
      S.sw.t = think ? 10 * Math.sin(1.4 * t + m.ph[0]) : s === 'static' ? 0 : 4 * Math.sin(.7 * t + m.ph[1]);
      S.cs.t = 1;
      stepS(S.sw, dt, 60, 4); stepS(S.cs, dt, 260, 14); stepS(S.hop, dt);
      if (think && t > m.nextRip) { KINDS.steth.ripple(m); m.nextRip = t + .9; }
      const a = S.sw.x * Math.PI / 180, dx = Math.sin(a), dy = Math.cos(a), cx = 32 + 21 * dx, cy = 29 + 21 * dy;
      m.sg.setAttribute('transform', `translate(0 ${f2(S.hop.x)})`);
      m.tb.setAttribute('d', `M32 29Q32 40 ${f2(cx - 8 * dx)} ${f2(cy - 8 * dy)}`);
      m.cp.setAttribute('transform', `translate(${f2(cx)} ${f2(cy)}) scale(${S.cs.x.toFixed(3)})`);
      const col = mix(m.cB, m.cG, S.col.x);
      m.yk.setAttribute('stroke', col); m.tb.setAttribute('stroke', col); m.cpb.setAttribute('fill', col); m.eps.forEach(e => e.setAttribute('fill', col));
      m.cpi.setAttribute('opacity', (.55 * (1 - clamp01(S.col.x))).toFixed(3));
      m.rip = m.rip.map(p => (p < 0 || RM) ? -1 : p + dt / .9 > 1 ? -1 : p + dt / .9);
      m.rps.forEach((c, i) => { const p = m.rip[i]; c.setAttribute('cx', f2(cx)); c.setAttribute('cy', f2(cy)); c.setAttribute('r', f2(8 + 11 * Math.max(0, p))); c.setAttribute('stroke', col); c.setAttribute('opacity', p < 0 ? '0' : (.5 * (1 - p)).toFixed(3)); });
    },
  },

  /* Historia clínica: tu expediente, ordenado, con la cruz del cuidado en el encabezado. Al pensar, una franja de luz lo lee. */
  chart: {
    svg: () => `<g transform="translate(32 32)"><g class="dg"><rect class="dc" x="-17" y="-22" width="34" height="44" rx="7"/><rect class="scan" x="-17" width="34" height="6" rx="3" fill="#fff"/><rect x="-12" y="-16" width="9" height="9" rx="2.5" fill="#fff" class="hb"/><rect class="pls" x="-10.3" y="-12.3" width="5.6" height="1.6" rx=".8"/><rect class="pls" x="-8.3" y="-14.3" width="1.6" height="5.6" rx=".8"/><rect class="tt" x="0" y="-13" width="10" height="3" rx="1.5" fill="#fff" opacity=".55"/>${[0, 1, 2].map(i => `<rect class="ln" x="-11" y="${-1 + i * 6.5}" height="3" rx="1.5" fill="#fff"/>`).join('')}</g></g><path class="ck" d="M27 33l3.5 3.5 6.5-7.5"/>`,
    init(m) {
      m.sp.rot = spr(-3); m.sp.hop = spr(0); m.sp.lo = spr(1); m.W = [22, 18, 12]; m.lw = m.W.map(w => spr(w));
      m.dg = m.el.querySelector('.dg'); m.dc = m.el.querySelector('.dc'); m.lns = [...m.el.querySelectorAll('.ln')]; m.scanEl = m.el.querySelector('.scan');
      m.pls = [...m.el.querySelectorAll('.pls')]; m.hb = m.el.querySelector('.hb'); m.tt = m.el.querySelector('.tt'); m.sy = -30;
    },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.hop.v -= 34; m.lw[0].v += 60; S.rot.v += (Math.random() < .5 ? -1 : 1) * 50; }
      if (s === 'cele') { S.lo.t = 0; S.hop.v -= 30; S.rot.t = 0; } else S.lo.t = 1;
    },
    fidget(m) { const S = m.sp, r = Math.random(); if (r < .4) S.rot.v += (Math.random() < .5 ? -1 : 1) * (50 + Math.random() * 40); else if (r < .7) S.hop.v -= 26; else { const l = m.lw[Math.floor(Math.random() * 3)]; l.v += 40; } },
    update(m, dt, s, t) {
      const S = m.sp, think = s === 'think';
      if (s !== 'cele') S.rot.t = s === 'static' ? -3 : -3 + 2 * Math.sin(.6 * t + m.ph[0]);
      stepS(S.hop, dt); stepS(S.lo, dt, 140, 18);
      m.lw.forEach((l, i) => { l.t = m.W[i]; stepS(l, dt, 200, 12); });
      if (think) { m.sy += (22 + 10 * Math.sin(1.2 * t + m.ph[1])) * dt; if (m.sy > 16) m.sy = -18; } else m.sy = -30;
      m.dg.setAttribute('transform', `translate(0 ${f2(S.hop.x)}) rotate(${f2(S.rot.x)})`);
      const col = mix(m.cB, m.cG, S.col.x), lo = clamp01(S.lo.x);
      m.dc.setAttribute('fill', col); m.pls.forEach(p => { p.setAttribute('fill', col); p.setAttribute('opacity', lo.toFixed(3)); });
      m.hb.setAttribute('opacity', (.92 * lo).toFixed(3)); m.tt.setAttribute('opacity', (.55 * lo).toFixed(3));
      m.lns.forEach((ln, i) => {
        const y = -1 + i * 6.5, lit = think ? clamp01(1 - Math.abs(m.sy + 3 - y) / 7) : 0;
        ln.setAttribute('width', f2(Math.max(2, m.lw[i].x))); ln.setAttribute('opacity', ((.55 + .45 * lit) * lo).toFixed(3));
      });
      m.scanEl.setAttribute('y', f2(m.sy)); m.scanEl.setAttribute('opacity', think ? '.16' : '0');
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
  { id: 'beat', group: 'Elegida', title: 'Latido', rec: true,
    meaning: 'El signo vital por excelencia: la línea del latido. Helu cuida que tu salud esté al día: tus tomas, tus citas, tus resultados.',
    motion: 'El cuerpo respira y ondula como la Gota, y la línea late suave; cada tanto da un latido más fuerte, sin patrón. Al pensar, los latidos recorren la línea como en un monitor, el cuerpo ondula más rápido y se expande con una onda cada vez que un latido pasa por el centro. Al hablar late dos veces. Al celebrar da un latido fuerte, el cuerpo rebota y suelta dos ondas mientras se vuelve verde, y la misma línea del latido se transforma en el ✓.',
    pro: 'Conserva el movimiento de la Gota y le da un sentido médico inequívoco: el latido doble deja de ser un adorno y pasa a ser el gesto propio del personaje. Se lee hasta 16 px.',
    con: 'Un electrocardiograma también se asocia con cardiología, relojes inteligentes o urgencias: la línea tiene que quedarse calma (sin picos agresivos ni rojo) para no transmitir alarma.' },
  { id: 'steth', group: 'Medicina', title: 'Estetoscopio',
    meaning: 'La herramienta del médico para escuchar. Helu te escucha y te acompaña: lee tus documentos, sigue tus tratamientos y te avisa lo que viene.',
    motion: 'La campana se balancea como un péndulo y, cada tanto, algo la empuja. Al pensar se balancea lento y emite ondas, como si escuchara. Al hablar golpea dos veces y suelta una onda. Al celebrar la campana se vuelve verde con ✓.',
    pro: 'El símbolo de la atención médica más reconocible, y su gesto (escuchar) es justo lo que hace Helu al leer un documento o recomendar el siguiente paso.',
    con: 'Es la forma más compleja: a 16 px el tubo se vuelve fino. Y es el símbolo del médico, no del paciente: Helu podría leerse como «un doctor» en lugar de tu acompañante.' },
  { id: 'chart', group: 'Medicina', title: 'Historia clínica',
    meaning: 'Tu expediente médico, ordenado: el corazón de Helu (órdenes, resultados, autorizaciones), con la cruz del cuidado en el encabezado.',
    motion: 'Se inclina apenas y a veces se levanta o acomoda un renglón. Al pensar, una franja de luz lo recorre y los renglones se encienden a su paso, como al leer. Al hablar se levanta y resalta un renglón. Al celebrar los renglones se ordenan y aparece el ✓.',
    pro: 'Es la que más se parece a lo que Helu hace todos los días; su «pensando» es literalmente la IA leyendo un documento.',
    con: 'Un documento se siente más ícono que compañía, y es la menos «medicina» en lo emocional.' },
  { id: 'drop', group: 'Referencia de movimiento', title: 'Gota (versión actual)',
    meaning: 'Se queda solo como referencia del movimiento que te gustó: el contorno vivo y el latido doble.',
    motion: 'Su contorno ondula suave todo el tiempo. Al pensar ondula más y la cruz gira. Al hablar late dos veces y la cruz salta. Al celebrar se vuelve verde y la cruz se cambia por un ✓.',
    pro: 'El movimiento: el contorno vivo y el latido doble. Es lo que conserva el Latido.',
    con: 'La forma no cuenta una idea de medicina: es un círculo con una cruz, que se lee como un botón o una insignia.' },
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
