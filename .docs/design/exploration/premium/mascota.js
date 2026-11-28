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
        /* al pensar van dos latidos separados 24 px: siempre hay uno a la vista (una raya plana en un círculo se lee como «prohibido») */
        const x = -15 + 30 * i / (m.NP - 1), c2 = c < 0 ? c + 24 : c - 24;
        const y = Math.max(-15, Math.min(9, a * (qrs((x - c) / 6) + (think ? qrs((x - c2) / 6) : 0))));
        const px = x + (m.ck[i][0] - x) * mo, py = y + (m.ck[i][1] - y) * mo;
        d += (i ? 'L' : 'M') + f2(px * sx) + ' ' + f2(py * sy);
      }
      m.ecg.setAttribute('d', d);
      m.ecg.setAttribute('stroke-width', S.sw.x.toFixed(2));
    },
  },

  /* Mascota del código (apps/mobile/src/components/brand/Mascot.tsx) con el aire de la A + C:
     misma silueta, poses y rasgos; relleno plano sin degradado ni brillo, ojos blancos sin pupila, boca de línea,
     sin mejillas, brazos del color del cuerpo y más finos, panza como panel sutil. Se anima con el mismo motor. */
  buddy: {
    vb: '0 0 120 140', ratio: 140 / 120,
    svg: () => `<ellipse class="sh" cx="60" cy="134" rx="30" ry="5" fill="#101828"/><g class="bg"><path class="al" fill="none" stroke-width="10" stroke-linecap="round"/><path class="ar" fill="none" stroke-width="10" stroke-linecap="round"/><rect class="bd" x="24" y="16" width="72" height="112" rx="36"/><rect x="38" y="68" width="44" height="46" rx="20" fill="#fff" opacity=".16"/><g class="ey"><ellipse cx="48" cy="46" rx="5.2" ry="6.6" fill="#fff"/><ellipse cx="72" cy="46" rx="5.2" ry="6.6" fill="#fff"/></g><path class="ej" d="M42 48Q48 40 54 48M66 48Q72 40 78 48" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path class="ms" d="M53 58Q60 64 67 58" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/><path class="mf" d="M54 60H66" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><ellipse class="mo" cx="60" cy="60" rx="4.6" ry="3.6" fill="#fff"/><path class="mj" d="M51 57Q60 69 69 57Z" fill="#fff"/></g><g class="bdg"><circle r="11"/><path d="M-4.5 .5l3 3 6-6.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    ARMS: { happy: [30, 78, 14, 86, 18, 102, 90, 78, 106, 86, 102, 102], wave: [30, 78, 14, 86, 18, 102, 90, 76, 110, 64, 106, 40], point: [30, 78, 14, 86, 18, 102, 90, 78, 108, 76, 116, 66], joy: [30, 76, 10, 62, 14, 38, 90, 76, 110, 62, 106, 38], think: [30, 78, 14, 86, 18, 102, 90, 78, 104, 70, 86, 58] },
    init(m) {
      const S = m.sp; m.base = m.w.dataset.pose || 'happy';
      /* pose de reposo: las de saludo y celebración (wave, joy, cele) descansan en «happy»; cualquier pose desconocida también */
      m.rest = ['happy', 'point', 'think'].includes(m.base) ? m.base : 'happy';
      m.arm = KINDS.buddy.ARMS[m.rest].map(v => spr(v));
      ['hop', 'tilt', 'ex', 'ey', 'bdg'].forEach(k => { S[k] = spr(0); }); S.blink = spr(1);
      ['ms', 'mf', 'mo', 'mj', 'ej'].forEach(k => { S[k] = spr(k === 'ms' ? 1 : 0); });
      m.q = k => m.el.querySelector('.' + k);
      ['bg', 'al', 'ar', 'bd', 'ey', 'ej', 'ms', 'mf', 'mo', 'mj', 'sh', 'bdg'].forEach(k => { m['e_' + k] = m.q(k); });
      m.nextBlink = 1 + Math.random() * 3; m.waveUntil = 0;
    },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.hop.v -= 95; S.sc.v -= 1.2; m.waveUntil = m.t + .9; S.mo.t = 1; S.ms.t = 0; m.later(.6, () => { if (m.state === 'say') { S.mo.t = 0; S.ms.t = 1; } }); }
      if (s === 'cele') { S.hop.v -= 120; S.bdg.t = 1; m.later(.45, () => { S.hop.v -= 95; }); }
      else S.bdg.t = 0;
    },
    fidget(m) {
      const S = m.sp, r = Math.random();
      if (r < .3) S.hop.v -= 60;
      else if (r < .55) { S.ex.v += (Math.random() - .5) * 40; S.ey.v -= Math.random() * 18; }
      else if (r < .8) m.waveUntil = m.t + .6;
      else S.tilt.v += (Math.random() < .5 ? -1 : 1) * 40;
    },
    update(m, dt, s, t) {
      const S = m.sp, K = KINDS.buddy;
      const pose = s === 'think' ? 'think' : s === 'cele' ? 'joy' : s === 'say' ? (m.base === 'point' ? 'point' : 'wave') : m.rest;
      const target = K.ARMS[pose];
      m.arm.forEach((a, i) => { a.t = target[i]; stepS(a, dt, 220, 20); });
      if (t < m.waveUntil && !RM) { m.arm[10].x += Math.sin(t * 16) * 1.6; m.arm[11].x += Math.cos(t * 16) * 1.2; }
      /* mirada, inclinación, boca y ojos según el estado */
      if (s === 'think') { S.ex.t = 3; S.ey.t = -3.5; S.tilt.t = -5 + 1.5 * Math.sin(1.1 * t); S.mf.t = 1; S.ms.t = 0; S.mo.t = 0; }
      else { S.ex.t = 0; S.ey.t = 0; S.tilt.t = s === 'static' ? 0 : .8 * Math.sin(.7 * t + m.ph[0]); S.mf.t = 0; if (s !== 'say') { S.ms.t = s === 'cele' ? 0 : 1; S.mo.t = 0; } }
      S.mj.t = s === 'cele' ? 1 : 0; S.ej.t = s === 'cele' ? 1 : 0;
      if (s !== 'static' && s !== 'cele' && t > m.nextBlink && !RM) { S.blink.t = .08; m.later(.11, () => { S.blink.t = 1; }); m.nextBlink = t + 2.5 + Math.random() * 3.5; }
      S.sc.t = s === 'static' ? 1 : 1 + .012 * Math.sin(2.2 * t + m.ph[1]);
      stepS(S.hop, dt, 260, 18); stepS(S.tilt, dt, 120, 12); stepS(S.ex, dt, 160, 16); stepS(S.ey, dt, 160, 16); stepS(S.blink, dt, 900, 45); stepS(S.bdg, dt, 220, 16);
      ['ms', 'mf', 'mo', 'mj', 'ej'].forEach(k => stepS(S[k], dt, 300, 30));
      const hop = Math.min(0, S.hop.x), sy = S.sc.x, sx = 2 - sy;
      m.e_bg.setAttribute('transform', `translate(0 ${f2(hop)}) rotate(${f2(S.tilt.x)} 60 128) translate(60 128) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(-60 -128)`);
      const A = m.arm.map(a => f2(a.x));
      m.e_al.setAttribute('d', `M${A[0]} ${A[1]}Q${A[2]} ${A[3]} ${A[4]} ${A[5]}`);
      m.e_ar.setAttribute('d', `M${A[6]} ${A[7]}Q${A[8]} ${A[9]} ${A[10]} ${A[11]}`);
      const col = `rgb(${m.cB.join(',')})`;
      [m.e_al, m.e_ar].forEach(e => e.setAttribute('stroke', col)); m.e_bd.setAttribute('fill', col);
      const eyeOpen = clamp01(1 - S.ej.x);
      m.e_ey.setAttribute('transform', `translate(${f2(S.ex.x)} ${f2(S.ey.x)}) translate(60 46) scale(1 ${Math.max(.05, S.blink.x).toFixed(3)}) translate(-60 -46)`);
      m.e_ey.setAttribute('opacity', eyeOpen.toFixed(3)); m.e_ej.setAttribute('opacity', clamp01(S.ej.x).toFixed(3));
      ['ms', 'mf', 'mo', 'mj'].forEach(k => m['e_' + k].setAttribute('opacity', clamp01(S[k].x).toFixed(3)));
      m.e_sh.setAttribute('rx', f2(30 * (1 + hop / 140))); m.e_sh.setAttribute('opacity', (.08 * (1 + hop / 120)).toFixed(3));
      m.e_bdg.setAttribute('transform', `translate(100 24) scale(${Math.max(0, S.bdg.x).toFixed(3)})`);
      m.e_bdg.firstChild.setAttribute('fill', `rgb(${m.cG.join(',')})`);
    },
  },
};

class LiveMark {
  constructor(w) {
    this.w = w; this.kind = KINDS[w.dataset.kind]; const z = +w.dataset.z || 64;
    /* data-z es el alto; las formas más altas que anchas (ratio) calculan su ancho */
    const W = this.kind.ratio ? Math.round(z / this.kind.ratio) : z;
    w.innerHTML = `<svg class="mk lv" width="${W}" height="${z}" viewBox="${this.kind.vb || '0 0 64 64'}" aria-hidden="true">${this.kind.svg()}</svg>`;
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
function lvLoop(ts) {
  const dt = Math.min(.05, lvLast ? (ts - lvLast) / 1000 : 0); lvLast = ts;
  for (let i = LIVE.length - 1; i >= 0; i--) { const x = LIVE[i]; if (!x.w.isConnected) { LIVE.splice(i, 1); if (lvIO) lvIO.unobserve(x.w); continue; } if (x.vis) x.frame(dt); }
  requestAnimationFrame(lvLoop);
}
/* monta un Latido (o cualquier forma) en cada .lvw que todavía no tenga motor; el laboratorio lo llama al redibujar */
function mountLive(root) { (root || document).querySelectorAll('.lvw:not([data-live])').forEach(w => { w.dataset.live = '1'; const x = new LiveMark(w); LIVE.push(x); if (lvIO) lvIO.observe(w); }); }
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
  { id: 'buddy', group: 'Del código · con el aire A + C', title: 'Cápsula (mascota actual)',
    meaning: 'La mascota que hoy está en la app (Mascot.tsx), con el estilo de la A + C: misma silueta, poses y rasgos, pero relleno plano en el azul de la A + C, ojos blancos sin pupila ni brillo, boca de línea, sin mejillas, brazos del color del cuerpo y la panza como un panel sutil.',
    motion: 'En reposo respira, parpadea y, cada tanto, mira a un lado, da un saltito o saluda. Al pensar mira hacia arriba, inclina el cuerpo y pone la boca recta. Al hablar salta, abre la boca y saluda (o señala, si la pantalla usa esa pose). Al celebrar levanta los brazos, entrecierra los ojos, salta dos veces y aparece un ✓ verde a su lado.',
    pro: 'Conserva todo lo que la gente ya conoce de Helu y la calidez de un personaje, sin degradado ni mejillas: se ve más adulta y más limpia. Es la que menos cambia en la app (es el mismo componente, otra pintura).',
    con: 'Sigue siendo un personaje con cara y brazos: aun limpia, es la más cercana a lo infantil que se quería dejar atrás. Junto al resto de la A + C (sin color de módulo, sin canto) puede verse como lo único «dibujado» de la app.' },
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
  mountLive(root);
  root.querySelectorAll('.mopt').forEach(art => {
    const big = art.querySelector('.mstage .mkw');
    art.querySelectorAll('.mstates button').forEach(b => b.addEventListener('click', () => {
      art.querySelectorAll('.mstates button').forEach(x => x.classList.toggle('on', x === b));
      setMk(big, b.dataset.st);
    }));
    art.querySelector('.mplay').addEventListener('click', () => playCtx(art));
    setTimeout(() => playCtx(art), 600);
  });
  latidoInMockups();
  mountLive(document.getElementById('labgrid')); /* el laboratorio se dibujó antes de que cargara este archivo */
  requestAnimationFrame(lvLoop);
}

/* ═════ Latido en los mockups A + C ═════
   Cada mascota de las pantallas (svg.mascot, con data-pose que agrega index.html) se reemplaza por el Latido vivo,
   en el mismo lugar y con el mismo tamaño. El estado sale de la pose: saludo y consejo hablan, alegría y celebración
   celebran, la pensativa piensa y la feliz queda en reposo. Los que hablan o celebran repiten el gesto cada tanto. */
const POSE2STATE = { wave: 'say', point: 'say', happy: 'idle', think: 'think', joy: 'cele', cele: 'cele' };
let mockMascot = 'beat';
/* tamaño de la caja según la forma: el Latido es redondo (caja cuadrada); la cápsula conserva la proporción original */
function sizeMock(w) {
  const z0 = +w.dataset.z0, tall = w.dataset.kind === 'buddy';
  w.dataset.z = tall ? Math.round(z0 * 140 / 120) : Math.round(z0 * .9);
  w.style.cssText = `width:${z0}px;height:${tall ? Math.round(z0 * 140 / 120) : z0}px;flex:none`;
}
/* interruptor del bloque A + C: Latido o la mascota del código con el aire A + C */
function setMockMascot(kind) {
  mockMascot = kind;
  document.querySelectorAll('#dir-ac .lvw[data-z0]').forEach(w => {
    for (let i = LIVE.length - 1; i >= 0; i--) if (LIVE[i].w === w) { if (lvIO) lvIO.unobserve(w); LIVE.splice(i, 1); }
    w.dataset.kind = kind; delete w.dataset.live; sizeMock(w); mountLive(w.parentElement);
  });
  document.querySelectorAll('.mocktog button').forEach(b => b.classList.toggle('on', b.dataset.mk === kind));
  if (typeof fitPhones === 'function') fitPhones();
}
function latidoInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('svg.mascot').forEach(svg => {
    const z = +svg.getAttribute('width'), h = +svg.getAttribute('height'), st = POSE2STATE[svg.dataset.pose] || 'idle';
    const w = document.createElement('div');
    w.className = 'mkw lvw'; w.dataset.kind = mockMascot; w.dataset.pose = svg.dataset.pose || 'happy'; w.dataset.z0 = z; w.dataset.s = st === 'say' ? 'idle' : st;
    sizeMock(w);
    svg.replaceWith(w);
    mountLive(w.parentElement);
    if (st === 'say' || st === 'cele') {
      const loop = () => { setMk(w, st); setTimeout(() => { if (st === 'say') setMk(w, 'idle'); }, 1400); setTimeout(loop, (st === 'cele' ? 6500 : 5000) + Math.random() * 3000); };
      setTimeout(loop, 700 + Math.random() * 1500);
    }
  });
  document.querySelectorAll('.mocktog button').forEach(b => b.addEventListener('click', () => setMockMascot(b.dataset.mk)));
  if (typeof fitPhones === 'function') fitPhones(); /* el Latido ocupa el lugar que la mascota oculta liberaba: volver a medir los teléfonos */
}
