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
/* resorte con subpasos de 1/120 s: con un cuadro largo (dt de hasta 0,05 s en una página pesada) el resorte rígido del
   parpadeo (k 900, c 45) divergía y el transform llegaba con números en notación científica (2026-11-30) */
const stepS = (p, dt, k = 180, c = 17) => { if (RM) { p.x = p.t; p.v = 0; return; } const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) { const a = -k * (p.x - p.t) - c * p.v; p.v += a * h; p.x += p.v * h; } };
const clamp01 = v => Math.max(0, Math.min(1, v));
const f2 = v => v.toFixed(2);
const LIVE = [];
let PREM_ID = 0; /* ids únicos de los degradados de cada mascota premium */

const KINDS = {
  /* Mascota de Helu con acabado premium: la misma forma de apps/mobile/src/components/brand/Mascot.tsx (cápsula, panza,
     ojos con brillo, boca, mejillas, brazos y las cinco poses), con sombreado de volumen en lugar de un relleno plano:
     degradado vertical, sombra lateral que redondea, brillo suave tipo luz de estudio, filo de luz de 1 px en el borde,
     panza con degradado y sombra de contacto, ojos azul marino con dos reflejos, boca más fina, rubor difuso y brazos
     más finos con su propio sombreado. Se anima con el mismo motor. */
  prem: {
    vb: '0 0 120 140', ratio: 140 / 120, calm: true, /* gestos en reposo cada 5–11 s */
    svg: () => { const u = 'pm' + (++PREM_ID); return `<defs>
<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C93E6"/><stop offset=".55" stop-color="#2A55C4"/><stop offset="1" stop-color="#18378C"/></linearGradient>
<linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="0"><stop offset=".62" stop-color="#0B1E5B" stop-opacity="0"/><stop offset="1" stop-color="#0B1E5B" stop-opacity=".3"/></linearGradient>
<radialGradient id="${u}s" cx=".3" cy=".2" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9EFFC"/><stop offset="1" stop-color="#C9D6F3"/></linearGradient>
<linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A55C4"/><stop offset="1" stop-color="#18378C"/></linearGradient>
<radialGradient id="${u}g"><stop offset="0" stop-color="#101828" stop-opacity=".22"/><stop offset="1" stop-color="#101828" stop-opacity="0"/></radialGradient>
<linearGradient id="${u}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22C55E"/><stop offset="1" stop-color="#15803D"/></linearGradient>
</defs><ellipse class="sh" cx="60" cy="133" rx="34" ry="6" fill="url(#${u}g)"/><g class="bg"><path class="al" fill="none" stroke="url(#${u}a)" stroke-width="8" stroke-linecap="round"/><path class="ar" fill="none" stroke="url(#${u}a)" stroke-width="8" stroke-linecap="round"/><rect x="24" y="16" width="72" height="112" rx="36" fill="url(#${u}b)"/><rect x="24" y="16" width="72" height="112" rx="36" fill="url(#${u}r)"/><rect x="24" y="16" width="72" height="112" rx="36" fill="url(#${u}s)"/><rect x="24.5" y="16.5" width="71" height="111" rx="35.5" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="1"/><rect x="38" y="69.5" width="44" height="46" rx="20" fill="#0B1E5B" opacity=".1"/><rect x="38" y="68" width="44" height="46" rx="20" fill="url(#${u}w)"/><ellipse cx="43" cy="28" rx="6.5" ry="3" fill="#fff" opacity=".26" transform="rotate(-20 43 28)"/><g class="ey"><ellipse cx="49" cy="44" rx="3.9" ry="4.9" fill="#0F1B3D"/><ellipse cx="71" cy="44" rx="3.9" ry="4.9" fill="#0F1B3D"/><circle cx="50.2" cy="42.4" r="1.1" fill="#fff" opacity=".85"/><circle cx="72.2" cy="42.4" r="1.1" fill="#fff" opacity=".85"/></g><path class="ej" d="M45 45.5Q49 41.5 53 45.5M67 45.5Q71 41.5 75 45.5" stroke="#0F1B3D" stroke-width="2.4" fill="none" stroke-linecap="round"/><path class="ms" d="M55.5 56.5Q60 59.5 64.5 56.5" stroke="#0F1B3D" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="mf" d="M55.5 57.5H64.5" stroke="#0F1B3D" stroke-width="2.2" stroke-linecap="round"/><ellipse class="mo" cx="60" cy="57.5" rx="3" ry="2.2" fill="#0F1B3D"/><path class="mj" d="M53.5 55.5Q60 61.5 66.5 55.5" stroke="#0F1B3D" stroke-width="2.2" fill="none" stroke-linecap="round"/><path class="afo" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"/><path class="af" fill="none" stroke="url(#${u}a)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></g><g class="bdg"><circle r="11" fill="url(#${u}k)"/><path d="M-4.5 .5l3 3 6-6.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="td" fill="#2A55C4" opacity="0"><circle cx="92" cy="13" r="2.2"/><circle cx="100" cy="8" r="2.8"/><circle cx="109" cy="4" r="3.4"/></g>`; },
    ARMS: { happy: [30, 78, 14, 86, 18, 102, 90, 78, 106, 86, 102, 102], wave: [30, 78, 14, 86, 18, 102, 90, 76, 110, 64, 106, 40], point: [30, 78, 14, 86, 18, 102, 90, 78, 108, 76, 116, 66], joy: [30, 76, 10, 62, 14, 38, 90, 76, 110, 62, 106, 38], think: [30, 78, 14, 86, 18, 102, 92, 78, 101, 108, 66, 63] },
    init(m) {
      const S = m.sp; m.base = m.w.dataset.pose || 'happy';
      /* pose de reposo: las de saludo y celebración (wave, joy, cele) descansan en «happy»; cualquier pose desconocida también */
      m.rest = ['happy', 'point', 'think'].includes(m.base) ? m.base : 'happy';
      m.arm = KINDS.prem.ARMS[m.rest].map(v => spr(v));
      ['hop', 'tilt', 'ex', 'ey', 'bdg'].forEach(k => { S[k] = spr(0); }); S.blink = spr(1);
      ['ms', 'mf', 'mo', 'mj', 'ej'].forEach(k => { S[k] = spr(k === 'ms' ? 1 : 0); });
      ['bg', 'al', 'ar', 'af', 'afo', 'ey', 'ej', 'ms', 'mf', 'mo', 'mj', 'sh', 'bdg', 'td'].forEach(k => { m['e_' + k] = m.el.querySelector('.' + k); });
      S.td = spr(0); m.e_tdc = m.e_td ? [...m.e_td.querySelectorAll('circle')] : []; m.tdR = [2.2, 2.8, 3.4];
      m.nextBlink = 1 + Math.random() * 3; m.waveUntil = 0;
    },
    enter(m, s) {
      const S = m.sp;
      if (s === 'say') { S.hop.v -= 50; S.sc.v -= .6; m.waveUntil = m.t + .7; S.mo.t = 1; S.ms.t = 0; m.later(.6, () => { if (m.state === 'say') { S.mo.t = 0; S.ms.t = 1; } }); }
      if (s === 'cele') { S.hop.v -= 70; m.later(.15, () => { S.bdg.t = 1; }); } /* un solo salto, contenido */
      else S.bdg.t = 0;
    },
    fidget(m) {
      const S = m.sp, r = Math.random();
      /* gestos contenidos: mirar es lo más frecuente; saltar y saludar, lo menos */
      if (r < .5) { S.ex.v += (Math.random() - .5) * 26; S.ey.v -= Math.random() * 10; }
      else if (r < .75) S.tilt.v += (Math.random() < .5 ? -1 : 1) * 28;
      else if (r < .9) S.hop.v -= 30;
      else m.waveUntil = m.t + .5;
    },
    update(m, dt, s, t) {
      const S = m.sp, K = KINDS.prem;
      const pose = s === 'think' ? 'think' : s === 'cele' ? 'joy' : s === 'say' ? (m.base === 'point' ? 'point' : 'wave') : m.rest;
      /* «Pensando» es un bucle fijo de 2,4 s, como un gif (2026-12-05, pedido del usuario: antes casi no se movía):
         mira arriba de un lado al otro, la cabeza acompaña la mirada, se toca el mentón dos veces y aparecen tres puntitos
         de pensamiento, uno tras otro, que se van juntos al final del ciclo. Sin rebote ni azar: cada vuelta es igual. */
      const THINK = 2.4, think = s === 'think', p = think && !RM ? (t % THINK) / THINK : .5, w = Math.sin(2 * Math.PI * p);
      let target = K.ARMS[pose];
      if (think && !RM) { target = target.slice(); const tap = Math.max(0, Math.sin(4 * Math.PI * p)); target[10] += 1.5 * tap; target[11] -= 2.5 * tap; }
      m.arm.forEach((a, i) => { a.t = target[i]; stepS(a, dt, 220, 20); });
      if (t < m.waveUntil && !RM) { m.arm[10].x += Math.sin(t * 14) * 1; m.arm[11].x += Math.cos(t * 14) * .8; }
      if (think) { S.ex.t = RM ? 2 : 3 * w; S.ey.t = -2.4; S.tilt.t = RM ? -4 : -4 + 2.5 * w; S.mf.t = 1; S.ms.t = 0; S.mo.t = 0; }
      else { S.ex.t = 0; S.ey.t = 0; S.tilt.t = s === 'static' ? 0 : .8 * Math.sin(.7 * t + m.ph[0]); S.mf.t = 0; if (s !== 'say') { S.ms.t = s === 'cele' ? 0 : 1; S.mo.t = 0; } }
      S.mj.t = s === 'cele' ? 1 : 0; S.ej.t = s === 'cele' ? 1 : 0;
      if (think && !RM) { const cyc = Math.floor(t / THINK); if (cyc % 2 === 0 && p > .55 && m.tBlink !== cyc) { m.tBlink = cyc; S.blink.t = .08; m.later(.11, () => { S.blink.t = 1; }); } m.nextBlink = t + 2.5; }
      else if (s !== 'static' && s !== 'cele' && t > m.nextBlink && !RM) { S.blink.t = .08; m.later(.11, () => { S.blink.t = 1; }); m.nextBlink = t + 2.5 + Math.random() * 3.5; }
      S.sc.t = s === 'static' ? 1 : 1 + .012 * Math.sin(2.2 * t + m.ph[1]);
      stepS(S.hop, dt, 260, 18); stepS(S.tilt, dt, 120, 12); stepS(S.ex, dt, 160, 16); stepS(S.ey, dt, 160, 16); stepS(S.blink, dt, 900, 45); stepS(S.bdg, dt, 220, 16);
      ['ms', 'mf', 'mo', 'mj', 'ej'].forEach(k => stepS(S[k], dt, 300, 30));
      const hop = Math.min(0, S.hop.x), sy = S.sc.x, sx = 2 - sy;
      m.e_bg.setAttribute('transform', `translate(0 ${f2(hop)}) rotate(${f2(S.tilt.x)} 60 128) translate(60 128) scale(${sx.toFixed(4)} ${sy.toFixed(4)}) translate(-60 -128)`);
      const A = m.arm.map(a => f2(a.x));
      m.e_al.setAttribute('d', `M${A[0]} ${A[1]}Q${A[2]} ${A[3]} ${A[4]} ${A[5]}`);
      m.e_ar.setAttribute('d', `M${A[6]} ${A[7]}Q${A[8]} ${A[9]} ${A[10]} ${A[11]}`);
      /* al pensar, el brazo derecho pasa por delante del cuerpo (2026-12-05, pedido del usuario: detrás no se veía el doblez):
         hombro → codo abajo → mano bajo la boca, en dos tramos con la unión redondeada para que el doblez se vea, y un filo
         claro que lo separa del azul del cuerpo. Aparece con los puntitos; el brazo de atrás se apaga mientras tanto. */
      if (m.e_af) { const d = `M${A[6]} ${A[7]}L${A[8]} ${A[9]}L${A[10]} ${A[11]}`, o = clamp01(S.td.x);
        m.e_af.setAttribute('d', d); m.e_afo.setAttribute('d', d); m.e_af.setAttribute('opacity', o.toFixed(3)); m.e_afo.setAttribute('opacity', o.toFixed(3)); m.e_ar.setAttribute('opacity', (1 - o).toFixed(3)); }
      m.e_ey.setAttribute('transform', `translate(${f2(S.ex.x)} ${f2(S.ey.x)}) translate(60 44) scale(1 ${Math.max(.05, S.blink.x).toFixed(3)}) translate(-60 -44)`);
      m.e_ey.setAttribute('opacity', clamp01(1 - S.ej.x).toFixed(3)); m.e_ej.setAttribute('opacity', clamp01(S.ej.x).toFixed(3));
      ['ms', 'mf', 'mo', 'mj'].forEach(k => m['e_' + k].setAttribute('opacity', clamp01(S[k].x).toFixed(3)));
      m.e_sh.setAttribute('rx', f2(34 * (1 + hop / 140))); m.e_sh.setAttribute('opacity', (1 + hop / 120).toFixed(3));
      m.e_bdg.setAttribute('transform', `translate(100 24) scale(${Math.max(0, S.bdg.x).toFixed(3)})`);
      S.td.t = think ? 1 : 0; stepS(S.td, dt, 300, 30);
      if (m.e_td) {
        m.e_td.setAttribute('opacity', clamp01(S.td.x).toFixed(3));
        m.e_tdc.forEach((c, i) => { const a = .12 + .16 * i, o = RM ? .9 : .9 * clamp01((p - a) / .12) * clamp01((.94 - p) / .12);
          c.setAttribute('opacity', o.toFixed(3)); c.setAttribute('r', (m.tdR[i] * (.6 + .4 * o / .9)).toFixed(2)); });
      }
    },
  },
  /* Latido de los controles: solo la línea del latido, en el color del texto del botón (currentColor).
     Pensando = carga (dos latidos que recorren la línea); celebra = la línea se dobla en ✓. En reposo no se muestra. */
  line: {
    vb: '-16 -10 32 20', ratio: 20 / 32,
    svg: () => `<path class="ln" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    init(m) {
      m.sp.mo = spr(0); m.sp.amp = spr(0); m.scan = -20; m.NP = 41; m.ln = m.el.querySelector('.ln');
      const A = [-7, .5], B = [-2.5, 5], C = [8, -6], l1 = Math.hypot(B[0] - A[0], B[1] - A[1]), l2 = Math.hypot(C[0] - B[0], C[1] - B[1]);
      m.ck = [...Array(m.NP)].map((_, i) => { const d = i / (m.NP - 1) * (l1 + l2); if (d <= l1) { const u = d / l1; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]; } const u = (d - l1) / l2; return [B[0] + (C[0] - B[0]) * u, B[1] + (C[1] - B[1]) * u]; });
    },
    enter(m, s) { const S = m.sp; S.mo.t = s === 'cele' ? 1 : 0; S.amp.t = s === 'think' ? 1 : 0; if (s === 'think') m.scan = -20; },
    fidget() {},
    update(m, dt, s, t) {
      const S = m.sp; stepS(S.mo, dt, 170, 16); stepS(S.amp, dt, 200, 18);
      if (s === 'think') { m.scan += (30 + 10 * Math.sin(1.7 * t)) * dt; if (m.scan > 22) m.scan = -22; }
      const qrs = u => u < -.45 || u > 1.2 ? 0 : u < -.2 ? 2 * (u + .45) / .25 : u < 0 ? 2 - 12 * (u + .2) / .2 : u < .25 ? -10 + 14 * u / .25 : u < .45 ? 4 - 4 * (u - .25) / .2 : u < .8 ? 0 : -2 * Math.sin((u - .8) / .4 * Math.PI);
      const c = m.scan, c2 = c < 0 ? c + 22 : c - 22, a = .8 * Math.max(0, S.amp.x), mo = S.mo.x;
      let d = '';
      for (let i = 0; i < m.NP; i++) {
        const x = -14 + 28 * i / (m.NP - 1), y = Math.max(-9, Math.min(7, a * (qrs((x - c) / 4.5) + qrs((x - c2) / 4.5))));
        d += (i ? 'L' : 'M') + f2(x + (m.ck[i][0] - x) * mo) + ' ' + f2(y + (m.ck[i][1] - y) * mo);
      }
      m.ln.setAttribute('d', d);
    },
  },
  /* Corazón de la racha (A + C), versión premium con los colores de Helu (la mascota, KINDS.prem): el mismo degradado
     vertical de azules (#6C93E6 → #2A55C4 → #18378C), el sombreado en el borde derecho (#0B1E5B al 30 %), el brillo arriba
     a la izquierda y la sombra neutra en el piso; filo de luz interior de 1 px y una línea de electrocardiograma blanca y
     fina. Animación con física real: se comprime, late fuerte estirándose hacia arriba y suave; suelta un anillo con forma
     de corazón y seis partículas en los azules de la mascota; la línea se dibuja con un
     punto de luz que viaja por el trazo. En reposo, un latido leve cada tanto. Partículas e inclinación varían cada vez. */
  heart: {
    HP: 'M0 20.5C-2.2 19-22 7.5-22-6C-22-14-16-19.5-9.5-19.5C-5.2-19.5-1.8-17.2 0-13.8C1.8-17.2 5.2-19.5 9.5-19.5C16-19.5 22-14 22-6C22 7.5 2.2 19 0 20.5Z',
    svg() { const u = 'hp' + (++PREM_ID), H = KINDS.heart.HP; return `<defs><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C93E6"/><stop offset=".55" stop-color="#2A55C4"/><stop offset="1" stop-color="#18378C"/></linearGradient><linearGradient id="${u}r" x1="0" y1="0" x2="1" y2="0"><stop offset=".62" stop-color="#0B1E5B" stop-opacity="0"/><stop offset="1" stop-color="#0B1E5B" stop-opacity=".3"/></linearGradient><radialGradient id="${u}g" cx=".3" cy=".2" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="${u}s"><stop offset="0" stop-color="#101828" stop-opacity=".22"/><stop offset="1" stop-color="#101828" stop-opacity="0"/></radialGradient><radialGradient id="${u}d"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><ellipse class="hsh" cx="32" cy="59.5" rx="16" ry="3" fill="url(#${u}s)"/><g transform="translate(32 30) scale(1.2)"><path class="rp" d="${H}" fill="none" stroke="#2A55C4" stroke-width="1.5" opacity="0"/><path class="rp" d="${H}" fill="none" stroke="#2A55C4" stroke-width="1.5" opacity="0"/><g class="pt">${'<circle opacity="0"/>'.repeat(6)}</g><g class="hg"><path d="${H}" fill="url(#${u}f)"/><path d="${H}" fill="url(#${u}r)"/><path d="${H}" fill="url(#${u}g)"/><path d="${H}" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1" transform="scale(.94)"/><path class="hl0" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path class="hl" pathLength="100" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle class="hd" r="3.2" fill="url(#${u}d)" opacity="0"/></g></g>`; },
    init(m) {
      const S = m.sp; S.scx = spr(1); S.scy = spr(1); S.tilt = spr(0);
      ['hg', 'hl', 'hl0', 'hd', 'hsh'].forEach(k => { m['e_' + k] = m.el.querySelector('.' + k); }); /* «hsh», no «sh»: el laboratorio usa .stage .sh para la hoja inferior */
      m.rps = [...m.el.querySelectorAll('.rp')]; m.pts = [...m.el.querySelectorAll('.pt circle')];
      m.rings = []; m.parts = []; m.trace = null; m.nextBeat = 2 + Math.random() * 4;
      const qrs = u => u < -.45 || u > 1.2 ? 0 : u < -.2 ? 2 * (u + .45) / .25 : u < 0 ? 2 - 12 * (u + .2) / .2 : u < .25 ? -10 + 14 * u / .25 : u < .45 ? 4 - 4 * (u - .25) / .2 : u < .8 ? 0 : -2 * Math.sin((u - .8) / .4 * Math.PI);
      const xs = []; for (let x = -13; x <= 13.01; x += .5) xs.push(x); [-1.05, 0, .84].forEach(x => xs.push(x)); xs.sort((p, q) => p - q);
      let d = ''; xs.forEach(x => { d += (d ? 'L' : 'M') + f2(x) + ' ' + f2(Math.max(-10, Math.min(6, .82 * qrs(x / 4.2))) - 1.5); });
      m.e_hl.setAttribute('d', d); m.e_hl0.setAttribute('d', d);
    },
    beat(m, f) { const S = m.sp; S.scy.v += f * 1.25; S.scx.v += f * .78; },
    burst(m) {
      const base = Math.random() * Math.PI * 2, C = ['#2A55C4', '#6C93E6', '#18378C', '#9DB6EE', '#C9D6F3', '#2A55C4'];
      m.parts = m.pts.map((el, i) => ({ el, ang: base + i * Math.PI / 3 + (Math.random() - .5) * .5, dist: 24 + Math.random() * 12, r: 1.4 + Math.random() * 1.2, col: C[i], p: 0 }));
    },
    enter(m, s) {
      if (s === 'say') { KINDS.heart.beat(m, 2.4); return; }   /* racha diaria: un solo latido, sin anillo ni partículas */
      if (s !== 'cele') return;               /* «cele»: la animación completa, solo en los hitos */
      const S = m.sp, K = KINDS.heart;
      S.scx.v += 1.4; S.scy.v -= 2.2;                                   /* anticipación: se comprime */
      S.tilt.v += (Math.random() < .5 ? -1 : 1) * (30 + Math.random() * 30);
      m.trace = { t0: m.t + .13 };
      m.later(.13, () => { K.beat(m, 4.2); m.rings.push(0); K.burst(m); });   /* latido fuerte */
      m.later(.33, () => { K.beat(m, 2.1); m.rings.push(0); });                /* latido suave */
    },
    fidget() {}, calm: true,
    update(m, dt, s, t) {
      const S = m.sp, K = KINDS.heart;
      if (s === 'idle' && !RM && t > m.nextBeat) { K.beat(m, .9); m.later(.17, () => K.beat(m, .5)); m.nextBeat = t + 4 + Math.random() * 4; }
      S.scx.t = 1; S.scy.t = 1; S.tilt.t = 0;
      stepS(S.scx, dt, 260, 15); stepS(S.scy, dt, 260, 15); stepS(S.tilt, dt, 140, 12);
      m.e_hg.setAttribute('transform', `rotate(${f2(S.tilt.x)}) scale(${S.scx.x.toFixed(4)} ${S.scy.x.toFixed(4)})`);
      m.e_hsh.setAttribute('rx', f2(16 * S.scx.x)); m.e_hsh.setAttribute('opacity', clamp01(1.6 - S.scy.x * .6).toFixed(3));
      /* trazo del electrocardiograma con un punto de luz que viaja por la línea */
      let pr = 1;
      if (m.trace && !RM) { const u = clamp01((t - m.trace.t0) / .8); pr = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; if (u >= 1) m.trace = null; }
      m.e_hl.setAttribute('stroke-dasharray', `${(pr * 100).toFixed(1)} 100`);
      m.e_hl0.setAttribute('opacity', pr < 1 ? '1' : '0');
      if (pr > 0 && pr < 1) { const L = m.e_hl.getTotalLength(), q = m.e_hl.getPointAtLength(L * pr); m.e_hd.setAttribute('cx', f2(q.x)); m.e_hd.setAttribute('cy', f2(q.y)); m.e_hd.setAttribute('opacity', '1'); }
      else m.e_hd.setAttribute('opacity', '0');
      /* anillos con forma de corazón */
      m.rings = m.rings.map(p => p + dt / .8).filter(p => p < 1 && !RM);
      m.rps.forEach((el, i) => { const p = m.rings[i]; if (p === undefined) { el.setAttribute('opacity', '0'); return; } const e = 1 - Math.pow(1 - p, 3); el.setAttribute('transform', `scale(${(1 + .42 * e).toFixed(3)})`); el.setAttribute('opacity', (.55 * (1 - p) * (i ? .6 : 1)).toFixed(3)); });
      /* partículas que se abren y desaparecen */
      m.parts.forEach(q => { q.p = Math.min(1, q.p + dt / .7); const e = 1 - Math.pow(1 - q.p, 3), x = Math.cos(q.ang) * q.dist * e, y = Math.sin(q.ang) * q.dist * e - 2; q.el.setAttribute('cx', f2(x)); q.el.setAttribute('cy', f2(y)); q.el.setAttribute('r', f2(q.r * (1 - .5 * q.p))); q.el.setAttribute('fill', q.col); q.el.setAttribute('opacity', RM ? '0' : (1 - q.p).toFixed(3)); });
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
    this.ph = [...Array(8)].map(() => Math.random() * 6.283);
    this.sp = { rot: spr(0), sc: spr(1), col: spr(0) }; this.timers = []; this.next = 1.5 + Math.random() * 4; this.key = null; this.vis = true;
   
    this.kind.init(this); this.frame(0);
  }
  later(sec, fn) { this.timers.push([this.t + sec, fn]); }
  frame(dt) {
    const s = this.w.dataset.s || 'idle', key = s + '·' + (this.w.dataset.k || 0);
    if (key !== this.key) { this.key = key; this.state = s; this.timers = []; this.sp.col.t = s === 'cele' ? 1 : 0; this.kind.enter(this, s); }
    if (s !== 'static' && !RM) this.t += dt;
    this.timers = this.timers.filter(([at, fn]) => { if (this.t >= at) { fn(); return false; } return true; });
    if (s === 'idle' && !RM && this.t > this.next) { this.kind.fidget(this); this.next = this.t + (this.kind.calm ? 5 + Math.random() * 6 : 3.5 + Math.random() * 5); }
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

/* ───── Helu y el Latido (concepto validado el 2026-11-28) ─────
   Helu, la mascota sobria (KINDS.prem), es la cara de los mensajes. El Latido (KINDS.line), solo la línea, es la respuesta
   del sistema dentro de los botones que esperan al servidor. Las otras formas exploradas se descartaron y se borraron. */
const HELU_NOTES = {
  idle: 'Respira, parpadea y, cada 5–11 s, mira a un lado o se inclina. Bienvenida, primer uso y estados vacíos (60–130 px).',
  think: 'Bucle de 2,4 s, como un gif: mira arriba de un lado al otro, se toca el mentón y aparecen tres puntitos que se van juntos. La IA está leyendo o Helu busca algo; también en errores recuperables (36–110 px). La espera de un botón la muestra el Latido, no Helu.',
  say: 'Un salto bajo, la boca apenas abierta y el mensaje entra al lado: una recomendación o una respuesta de la IA (30–80 px).',
  cele: 'Solo al completar una misión que el servidor confirmó: un salto, los brazos arriba y el ✓ verde a su lado. Sin confeti (100–130 px).',
};
const LINE_STATES = [['think', 'Cargando'], ['cele', 'Confirma']];
const LINE_NOTES = {
  think: 'Dos latidos recorren la línea mientras el servidor trabaja. Va en el color del texto del botón: blanca en el primario, azul en el secundario; 14 px de alto.',
  cele: 'Cuando el servidor confirma, la misma línea se dobla punto por punto en el ✓. Después el botón vuelve a su texto o la fila pasa a su estado («✓ Tomado»).',
};
function heluCard() {
  const W = (s, z) => `<div class="mkw lvw" data-kind="prem" data-s="${s}" data-z="${z}"></div>`;
  return `<article class="mopt" id="lv-prem" data-sub="Helu">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">La cara de los mensajes</div><h3>Helu</h3><p>La mascota de la app (<code>Mascot.tsx</code>) con la misma forma y un acabado premium y sobrio: volumen con los azules de la marca (<code>#6C93E6 → #2A55C4 → #18378C</code>), ojos chicos con un reflejo, sin rubor, sonrisa leve y brazos finos. Calmada, precisa y cercana, en ese orden. Habla en plural («te avisamos») y no tiene nombre propio: es Helu hablando.</p></div></div>
  <div class="mstage"><div class="big">${W('idle', 104)}</div><div class="mside"><span class="lb">Estados</span><div class="mstates">${STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'idle' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${HELU_NOTES.idle}</div></div></div>
  <div class="msizes">${[[104, 'Celebra'], [64, 'Reposo'], [36, 'Mensaje'], [30, 'Mínimo']].map(([z, t]) => `<div>${W('static', z)}<span>${z} px · ${t}</span></div>`).join('')}</div>
  <div class="row between" style="align-items:center"><span style="font:600 12px Inter;color:#64748B">En contexto</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir mensajes</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Recomendación · Inicio</div>${card(`<div class="row mx ctxA" style="align-items:flex-start;gap:12px">${W('idle', 42)}<div class="grow col g6 msg"><div class="ey">Recomendación</div><div class="mmsg">Sube la orden de la resonancia antes del jueves: la clínica la pide el día del examen.</div><span class="link" style="min-height:44px;display:inline-flex;align-items:center">Subir ahora ${ic('chevR', 16, 'currentColor', 2.4)}</span></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">La IA lee un documento</div>${card(`<div class="row mx ctxB" style="align-items:flex-start;gap:12px">${W('think', 42)}<div class="grow col g6"><div class="p1 col g4"><div class="mmsg">Leyendo tu orden médica…</div><div class="s">Tarda unos segundos.</div></div><div class="p2 col g6 msg">${chip('Clasificado por IA', 'vi', ic('sparkles', 11))}<div class="mmsg">Es una orden de Ortopedia. ¿La guardamos en «Rodilla derecha»?</div></div></div></div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Estado vacío · Citas</div>${card(`<div class="col center mx ctxC" style="gap:8px;padding:6px 0">${W('idle', 64)}<div class="msg col center g6"><div class="h3">Todavía no tienes citas</div><div class="s">Agrega tu próxima cita y te avisamos antes.</div>${btn('Agregar cita', 'sm')}</div></div>`, 'tight')}</div>
  </div>
  <div class="mnotes"><div><b>Dónde aparece</b>Bienvenida, saludo de Inicio, recomendaciones y consejos, respuestas de la IA, estados vacíos y la celebración de una misión. Una por pantalla, como máximo, y solo cuando tiene algo que decir.</div><div><b>Nunca</b>Sobre datos clínicos (dosis, resultados, autorizaciones), en confirmaciones de borrado ni en el aviso de modo gestión. No da consejos médicos, no celebra lo que el servidor no confirmó, no culpa ni presiona y no se mueve con movimiento reducido.</div></div>
</article>`;
}
function latidoCard() {
  return `<article class="mopt" id="lv-line" data-sub="El Latido">
  <div class="mh"><div style="flex:1;min-width:0"><div class="k">La respuesta del sistema</div><h3>El Latido</h3><p>Solo la línea del latido, sin cuerpo. Reemplaza al spinner dentro de los botones que esperan al servidor (guardar, tomar, subir, iniciar sesión) y en «Tirar para actualizar»: late mientras carga y se dobla en ✓ al confirmar. No reemplaza a los esqueletos: una pantalla que carga sigue mostrando la forma de su contenido.</p></div></div>
  <div class="mstage"><div class="big" style="color:var(--b)"><div class="mkw lvw" data-kind="line" data-s="think" data-z="40"></div></div><div class="mside"><span class="lb">Estados</span><div class="mstates">${LINE_STATES.map(([k, l]) => `<button type="button" data-st="${k}" class="${k === 'think' ? 'on' : ''}">${l}</button>`).join('')}</div><div class="mstate-note">${LINE_NOTES.think}</div></div></div>
  <div class="row between" style="align-items:center"><span style="font:600 12px Inter;color:#64748B">En los botones</span><button type="button" class="mplay">${ic('rotate', 13, 'currentColor', 2.4)}Reproducir</button></div>
  <div class="mctx">
    <div class="col g6"><div class="cap2">Primario · el texto pasa a gerundio</div>${card(`${lbtn('Guardar cita', 'block', '', 'Guardando…', 'Cita guardada')}`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Secundario · línea azul</div>${card(`${lbtn('Subir documento', 'sec block', ic('upload', 16, 'currentColor', 2.2), 'Subiendo…', 'Documento subido')}`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Chico en una fila · solo la línea</div>${card(`<div class="row">${tile('am', 'pill')}<div class="grow"><div class="t">Metformina 850 mg</div><div class="s">1:00 p. m.</div></div>${lbtn('Tomar', 'ok sm', ic('check', 15, '#fff', 3), '', '')}</div>`, 'tight')}</div>
    <div class="col g6"><div class="cap2">Si falla · se desvanece</div>${card(`${lbtn('Así me siento', 'block', '', 'Guardando…', 'Gracias por contarnos')}<div class="s lb-err" style="color:var(--color-danger-fg)">No se pudo guardar. Revisa tu conexión e intenta de nuevo.</div>`, 'tight lfail', 'gap:8px')}</div>
  </div>
  <div class="mnotes"><div><b>Reglas</b>Solo en acciones que esperan al servidor o confirman algo importante; la respuesta básica a cualquier toque sigue siendo que el botón se hunda. El ancho del botón nunca cambia: en un botón chico la línea ocupa el lugar del texto.</div><div><b>Nunca</b>Plana (en un electrocardiograma una línea plana es grave): si falla, se desvanece, el botón vuelve a su texto y el error se explica debajo. Nunca en rojo ni con picos agresivos.</div></div>
</article>`;
}
function playLatido(art) {
  const err = art.querySelector('.lb-err');
  art.querySelectorAll('.btn.lb').forEach((b, i) => setTimeout(() => playButton(b, !!b.closest('.lfail')), i * 350));
  if (err) { err.classList.remove('on'); setTimeout(() => err.classList.add('on'), 1050 + 1700); setTimeout(() => err.classList.remove('on'), 1050 + 4200); }
}

function renderVivas() {
  const root = document.getElementById('vivas');
  root.innerHTML = heluCard() + latidoCard();
  mountLive(root);
  root.querySelectorAll('.mopt').forEach(art => {
    const big = art.querySelector('.mstage .mkw'), note = art.querySelector('.mstate-note'), notes = art.id === 'lv-prem' ? HELU_NOTES : LINE_NOTES;
    art.querySelectorAll('.mstates button').forEach(b => b.addEventListener('click', () => {
      art.querySelectorAll('.mstates button').forEach(x => x.classList.toggle('on', x === b));
      setMk(big, b.dataset.st); note.textContent = notes[b.dataset.st];
    }));
  });
  const helu = document.getElementById('lv-prem'), lat = document.getElementById('lv-line');
  helu.querySelector('.mplay').addEventListener('click', () => playCtx(helu));
  setTimeout(() => playCtx(helu), 600);
  lat.querySelectorAll('.btn.lb').forEach(lbFit); /* .btn: la etiqueta «Estados» también usa la clase .lb */
  lat.querySelector('.mplay').addEventListener('click', () => playLatido(lat));
  setTimeout(() => playLatido(lat), 900);
  heluInMockups();
  moodInMockups();
  heartInMockups();
  latidoInPull();
  latidoButtons();
  streakWire();
  mountLive(document.getElementById('labgrid')); /* el laboratorio se dibujó antes de que cargara este archivo */
  requestAnimationFrame(lvLoop);
}

/* ═════ Helu en los mockups A + C ═════
   Cada mascota de las pantallas (svg.mascot, con data-pose que agrega index.html) se reemplaza por Helu vivo (KINDS.prem),
   en el mismo lugar y con el mismo tamaño. El estado sale de la pose: saludo y consejo hablan, alegría y celebración
   celebran, la pensativa piensa y la feliz queda en reposo. Los que hablan o celebran repiten el gesto cada tanto. */
const POSE2STATE = { wave: 'say', point: 'say', happy: 'idle', think: 'think', joy: 'cele', cele: 'cele' };
function heluInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('svg.mascot').forEach(svg => {
    /* en un estado vacío (EMPTY_SCREENS en premium.js) Helu mide siempre EMPTY_HELU de alto y toma la pose de su tipo */
    const et = typeof emptyTypeOf === 'function' ? emptyTypeOf(svg.closest('.pv')) : null, ep = et && EMPTY_POSE[et];
    const z = ep ? Math.round(EMPTY_HELU * 120 / 140) : +svg.getAttribute('width'), st = ep || POSE2STATE[svg.dataset.pose] || 'idle', h = Math.round(z * 140 / 120);
    const w = document.createElement('div');
    w.className = 'mkw lvw'; w.dataset.kind = 'prem'; w.dataset.pose = svg.dataset.pose || 'happy'; w.dataset.z = h; w.dataset.s = st === 'say' ? 'idle' : st;
    w.style.cssText = `width:${z}px;height:${h}px;flex:none`;
    svg.replaceWith(w);
    mountLive(w.parentElement);
    if (st === 'say' || st === 'cele') {
      const loop = () => { setMk(w, st); setTimeout(() => { if (st === 'say') setMk(w, 'idle'); }, 1400); setTimeout(loop, (st === 'cele' ? 6500 : 5000) + Math.random() * 3000); };
      setTimeout(loop, 700 + Math.random() * 1500);
    }
  });
  if (typeof fitPhones === 'function') fitPhones(); /* Helu ocupa el lugar que la mascota oculta liberaba: volver a medir los teléfonos */
}

/* ═════ Escala de ánimo con Helu (decisión 2026-11-29: alternativa C) ═════
   Las caras de colores del kit (mood(): círculos rojo, naranja, ámbar y dos verdes) se reemplazan según dónde están:
   · selector de la hoja del check-in (44 px), cabecera «Cómo te sentiste últimamente» (36 px) y lista de check-ins (40 px):
     Helu de cuerpo entero con postura (brazos caídos e inclinado en «Muy mal», brazos arriba en «Excelente»), en su azul,
     con una banderita del color de su ánimo (2026-11-29, pedido del usuario);
   · barras del gráfico (20 px): la cara se quita y la barra toma el color de la escala (rojo → amarillo → verde);
   · leyenda (14 px): una muestra de ese color, para leer las barras.
   El valor nunca va solo en el color: lo dicen también la altura de la barra, la postura, el banderín y el texto. */
const MOOD_FILL = { '#EF4444': 0, '#F97316': 1, '#F59E0B': 2, '#22C55E': 3, '#10B981': 4 };
const MOOD_COLORS = ['#D92D20', '#F38744', '#FAC515', '#66C61C', '#079455'];
const MINK = '#0F1B3D';
function moodGrad() { const u = 'md' + (++PREM_ID); return [u, `<linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6C93E6"/><stop offset=".55" stop-color="#2A55C4"/><stop offset="1" stop-color="#18378C"/></linearGradient>`]; }
/* cuerpo entero: la forma de KINDS.prem con la postura del ánimo */
const MOOD_LABELS = ['Muy mal', 'Mal', 'Regular', 'Bien', 'Excelente'];
const MOOD_ARMS = [['M30 82Q25 98 29 112', 'M90 82Q97 96 93 110'], ['M30 80Q20 92 24 106', 'M90 80Q101 90 98 104'], ['M30 78Q14 86 18 102', 'M90 78Q106 86 103 100'], ['M30 78Q14 86 18 102', 'M90 76Q110 64 106 42'], ['M30 76Q10 62 14 38', 'M90 76Q110 62 106 40']];
/* banderita del ánimo (2026-11-29): Helu sostiene con la mano derecha un banderín del color de su ánimo. El banderín
   cuelga caído en «Muy mal», se levanta de a poco y flamea arriba en «Bien» y «Excelente». El asta es gris neutro. */
const MOOD_FLAG = [   /* [base del asta (la mano), punta del asta, ángulo del banderín en grados: + cae, − sube] */
  [[93, 110], [114, 58], 74], [[98, 104], [117, 50], 44], [[103, 100], [120, 44], 14], [[106, 42], [106, 6], -6], [[106, 40], [106, 2], -14]];
function moodFlag(m) {
  const [[hx, hy], [tx, ty], ang] = MOOD_FLAG[m], L = 20, len = 32, r = ang * Math.PI / 180;   /* banderín grande: tiene que leerse a 40 px */
  const tipX = tx + len * Math.cos(r), tipY = ty + L / 2 + len * Math.sin(r);
  return `<g class="mflag"><path d="M${hx} ${hy}L${tx} ${ty}" stroke="#475467" stroke-width="3.5" stroke-linecap="round"/><path d="M${tx} ${ty}L${f2(tipX)} ${f2(tipY)}L${tx} ${ty + L}Z" fill="${MOOD_COLORS[m]}" stroke="#101828" stroke-opacity=".18" stroke-width="1" stroke-linejoin="round"/></g>`;
}
function heluMoodBody(m, z) {
  const [u, d] = moodGrad(), st = `stroke="${MINK}" stroke-width="2.3" fill="none" stroke-linecap="round"`;
  const eye = (cx, cy, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="3.9" ry="${ry}" fill="${MINK}"/><circle cx="${cx + 1.2}" cy="${cy - 1.6}" r="1.1" fill="#fff" opacity=".85"/>`;
  const F = [`<path d="M43 37L52 34.5M77 37L68 34.5" ${st}/>${eye(49, 45, 3)}${eye(71, 45, 3)}<path d="M54 60Q60 55 66 60" ${st}/>`,
    `${eye(49, 45, 4.6)}${eye(71, 45, 4.6)}<path d="M55 59Q60 56 65 59" ${st}/>`,
    `${eye(49, 44, 4.9)}${eye(71, 44, 4.9)}<path d="M55.5 57.5H64.5" ${st}/>`,
    `${eye(49, 44, 4.9)}${eye(71, 44, 4.9)}<path d="M55.5 56.5Q60 59.5 64.5 56.5" ${st}/>`,
    `<path d="M45 45.5Q49 41.5 53 45.5M67 45.5Q71 41.5 75 45.5" ${st}/><path d="M53.5 55.5Q60 61.5 66.5 55.5" ${st}/>`][m];
  /* el lienzo se ensancha a 156 para que entre el banderín a la derecha; Helu no cambia de lugar */
  return `<svg class="helu-mood" width="${Math.round(z * 156 / 140)}" height="${z}" viewBox="0 0 156 140" role="img" aria-label="${MOOD_LABELS[m]}"><defs>${d}</defs><ellipse cx="60" cy="133" rx="30" ry="5" fill="#101828" opacity=".12"/><g${m === 0 ? ' transform="rotate(-4 60 128)"' : ''}><path d="${MOOD_ARMS[m][0]}" stroke="#2A55C4" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="24" y="16" width="72" height="112" rx="36" fill="url(#${u})"/><rect x="38" y="68" width="44" height="46" rx="20" fill="#DCE5F8"/><ellipse cx="43" cy="28" rx="6.5" ry="3" fill="#fff" opacity=".26" transform="rotate(-20 43 28)"/>${F}${moodFlag(m)}<path d="${MOOD_ARMS[m][1]}" stroke="#2A55C4" stroke-width="8" stroke-linecap="round" fill="none"/></g></svg>`;
}
function moodInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('svg[viewBox="0 0 40 40"]').forEach(svg => {
    const c = svg.querySelector('circle[r="18"]'), m = c && MOOD_FILL[c.getAttribute('fill')];
    if (m === undefined) return;
    const z = +svg.getAttribute('width'), next = svg.nextElementSibling, tmp = document.createElement('div');
    if (z === 20 && next && next.tagName === 'DIV') { next.style.background = MOOD_COLORS[m]; next.dataset.mood = m; svg.remove(); return; }   /* barra: sin cara, con el color */
    if (z <= 16) { tmp.innerHTML = `<i class="mood-sw" style="background:${MOOD_COLORS[m]}"></i>`; svg.replaceWith(tmp.firstChild); return; }  /* leyenda: la muestra del color */
    tmp.innerHTML = heluMoodBody(m, z + 4);   /* selector (48 px: más alto desbordaba «Excelente»), cabecera y lista: Helu entero con su banderita */
    svg.replaceWith(tmp.firstChild);
  });
  root.querySelectorAll('.row').forEach(r => { if (!r.querySelector(':scope > .col > [data-mood]')) return; const cap = r.closest('.pv') && r.closest('.pv').querySelector('.cap'); moodBoxes(r, cap && typeof CAP_MOOD20 !== 'undefined' && cap.textContent === CAP_MOOD20 ? MOOD_WEEK_20 : MOOD_WEEK); });
  if (typeof fitPhones === 'function') fitPhones();
}
/* gráfico del Bienestar (2026-11-29, pedido del usuario): barras verticales hechas de cuadrados, uno por check-in, del
   color de su ánimo, con el aire del cubo de Rubik (cuadrados de 12 px con juntas de 2 px). Cada día es una sola columna
   que se llena desde abajo, del peor ánimo al mejor, así que el mejor queda arriba: si el lunes hubo 2 «Bien» y 3 «Mal»,
   su barra tiene 3 cuadrados naranjas abajo y 2 verdes arriba. La altura de la barra es la cantidad de check-ins.
   La tarjeta no cambia de tamaño (pedido del usuario): el gráfico mide siempre 118 px, el alto del diseño original, y los
   piezas se ajustan para que la barra más alta entre justa. La barra mantiene siempre su ancho de 16 px y lo que se ajusta
   es el alto de cada pieza, igual en todo el gráfico (una sola escala para comparar días): cuadrados de 16 × 16 mientras
   entran (hasta 6 check-ins en un día), y franjas más bajas cuando hay más. Juntas de 2 px; con piezas de menos de 8 px,
   de 1 px, y el radio se achica con ellas. Con 20 check-ins, cada franja mide 16 × 4,9 px. Cada día dice su contenido al
   lector de pantalla. */
const MOOD_WEEK = [['miércoles', [3]], ['jueves', [2, 3]], ['viernes', [3, 3]], ['sábado', [4, 3, 4]], ['domingo', [1, 0]], ['lunes', [3, 3, 1, 1, 1]], ['hoy', [3]]];
/* el mismo semana con 20 check-ins el sábado (4 excelente, 7 bien, 5 regular, 3 mal y 1 muy mal), para la pantalla de prueba */
const MOOD_WEEK_20 = MOOD_WEEK.map(([d, c]) => d === 'sábado' ? [d, [...Array(4).fill(4), ...Array(7).fill(3), ...Array(5).fill(2), ...Array(3).fill(1), 0]] : [d, c]);
/* 2026-12-01 (pedido del usuario): las cajitas se reemplazan por una sola barra por día, con el degradado de los estados de
   ánimo de ese día, del peor (abajo) al mejor (arriba). Cada ánimo ocupa su parte de la barra y los colores se funden entre sí;
   con un solo ánimo la barra es de un color. El alto sigue siendo la cantidad de registros, con una sola escala para toda la
   semana, y el gráfico mide siempre 118 px. */
function moodBoxes(row, week = MOOD_WEEK) {
  const H = 118, max = Math.max(1, ...week.map(([, c]) => c.length)), unit = Math.min(18, H / max);
  row.style.height = H + 'px';
  row.innerHTML = week.map(([day, checks]) => {
    const up = [...checks].sort((a, b) => a - b);   /* del peor al mejor: el mejor queda arriba */
    const count = up.reduce((o, m) => (o[m] = (o[m] || 0) + 1, o), {});
    const label = `${day[0].toUpperCase() + day.slice(1)}: ${Object.keys(count).sort((a, b) => b - a).map(m => `${count[m]} ${MOOD_LABELS[m].toLowerCase()}`).join(', ')}`;
    const h = Math.max(16, Math.round(up.length * unit));
    const bg = new Set(up).size === 1 ? MOOD_COLORS[up[0]] : `linear-gradient(to top, ${up.map((m, i) => `${MOOD_COLORS[m]} ${f2((i + .5) / up.length * 100)}%`).join(', ')})`;
    return `<div class="col mood-col" role="img" aria-label="${label}" style="flex:1;justify-content:flex-end;align-items:center;height:100%"><i class="mood-bar" data-n="${up.length}" style="height:${h}px;background:${bg}"></i></div>`;
  }).join('');
  row.dataset.unit = f2(unit);
}

/* ═════ El Latido en los botones de los mockups A + C ═════
   «Tomar» (Inicio y barra de la Agenda) e «Iniciar sesión» pasan a botones con Latido y se «tocan» solos cada 7–11 s. */
/* en un botón chico dentro de una fila, la línea ocupa el lugar del texto mientras carga y al confirmar queda el ✓ solo
   (después la fila pasa al chip «✓ Tomado»): el botón mide lo mismo que hoy y la fila no se ensancha */
const LB_TARGETS = { 'Tomar': ['', ''], 'Cuéntanos cómo estás': ['Guardando…', 'Gracias por contarnos'], 'Iniciar sesión': ['Iniciando sesión…', 'Listo'], 'Así me siento': ['Guardando…', 'Gracias por contarnos'] };
function latidoButtons(root = document.getElementById('dir-ac')) {
  if (!root || typeof lbtn !== 'function') return;
  root.querySelectorAll('.phone .btn').forEach(b => {
    const label = b.textContent.trim(), tgt = LB_TARGETS[label];
    if (!tgt || b.classList.contains('lb') || b.closest('.skel')) return; /* un esqueleto de carga no tiene botones vivos */
    const icon = b.querySelector('svg') ? b.querySelector('svg').outerHTML : '';
    const tmp = document.createElement('div');
    tmp.innerHTML = lbtn(label, '', icon, tgt[0], tgt[1]);
    const nb = tmp.firstElementChild;
    b.classList.add('lb'); Object.assign(b.dataset, { loading: nb.dataset.loading, done: nb.dataset.done, mode: 'beat' });
    b.innerHTML = nb.innerHTML;
    mountLive(b); lbFit(b);
    const loop = () => { playButton(b); setTimeout(loop, 7000 + Math.random() * 4000); };
    setTimeout(loop, 1200 + Math.random() * 3500);
  });
}

/* ═════ Racha con corazón en los mockups A + C ═════
   La llama (flame() del kit) se reemplaza por el corazón en el mismo lugar y tamaño. En Inicio, al guardar el check-in
   («Cuéntanos cómo estás» con Latido), la racha suma: el corazón late, el número sube y el día de hoy se marca. */
/* «Tirar para actualizar» (2026-11-29): el concepto pone el Latido en lugar del spinner también aquí. El spinner del kit
   (sysSpin: ocho rayas que rotan) se reemplaza por la línea del latido en el azul de acción, latiendo mientras carga. */
function latidoInPull(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('svg').forEach(svg => {
    if (svg.querySelectorAll('line[transform^="rotate"]').length !== 8) return;
    const w = document.createElement('span');
    w.className = 'mkw lvw'; w.dataset.kind = 'line'; w.dataset.s = 'think'; w.dataset.z = 14;
    w.style.cssText = 'display:inline-grid;width:22px;height:14px;color:var(--b);flex:none';
    svg.replaceWith(w); mountLive(w.parentElement);
  });
}
function heartInMockups(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('svg').forEach(svg => {
    const p = svg.querySelector('path'); if (!p || !(p.getAttribute('d') || '').startsWith('M12 1.5c.6 3.2')) return;
    /* en la tarjeta de racha el corazón crece un poco (34 → 37 px; ≈ 30 px visibles en su recuadro de 56); en chips y estadísticas queda igual */
    const z0 = +svg.getAttribute('width'), z = z0 >= 30 ? Math.round(z0 * 1.1) : z0, w = document.createElement('div');
    w.className = 'mkw lvw stk-heart'; w.dataset.kind = 'heart'; w.dataset.s = 'idle'; w.dataset.z = z;
    w.style.cssText = `width:${z}px;height:${z}px;flex:none;display:inline-grid`;
    svg.replaceWith(w); mountLive(w.parentElement);
  });
}
/* racha optimista (umbral de Doherty): al tocar, el día se marca, el número gira y el corazón late, todo a la vez y
   en menos de 400 ms; el guardado sigue de fondo en el botón. En los hitos (7, 30 días o récord) el corazón hace la
   animación completa. Al revertir, el número gira al revés y el día se desmarca. */
const STREAK_MILESTONES = [7, 30];
function streakUp(card, up = true) {
  const h = card.querySelector('.lvw[data-kind="heart"]');
  const n = card._stkN || (card._stkN = [...card.querySelectorAll('div')].find(d => /^\d+ días$/.test(d.textContent.trim()) && !d.children.length));
  const today = card.querySelector('.row.between > .col:nth-child(2) > div');
  if (!n) return;
  n.dataset.orig = n.dataset.orig || n.textContent.trim();
  const base = parseInt(n.dataset.orig, 10), rec = parseInt((card.textContent.match(/Récord (\d+)/) || [])[1] || '0', 10);
  if (up) {
    const next = base + 1, milestone = STREAK_MILESTONES.includes(next) || (rec && next > rec);
    if (today) today.classList.add('wk-done');
    rollNum(n, next + ' días');
    if (h) setMk(h, milestone ? 'cele' : 'say');
  } else {
    rollNum(n, base + ' días', -1);
    if (today) today.classList.remove('wk-done');
    if (h) setMk(h, 'idle');
  }
}
function streakWire(root = document.getElementById('dir-ac')) {
  if (!root) return;
  root.querySelectorAll('.lb').forEach(b => {
    if ((b.dataset.label || b.querySelector('.lb-t').textContent).trim() !== 'Cuéntanos cómo estás') return;
    const card = b.closest('.card'); if (!card) return;
    b._onPress = () => streakUp(card, true);                    /* responde al tocar; el botón guarda de fondo */
    b._onReset = () => setTimeout(() => streakUp(card, false), 900);
  });
  /* tarjetas con el check-in ya hecho (aviso «Gracias por contarnos. Mañana sumas…»): el día de hoy queda marcado, sin animar */
  root.querySelectorAll('.card .banner').forEach(bn => {
    if (!/^Gracias por contarnos\./.test(bn.textContent.trim())) return;
    const today = bn.closest('.card').querySelector('.row.between > .col:nth-child(2) > div');
    if (today) today.classList.add('wk-done', 'wk-static');
  });
  /* «Racha sumada»: la racha ya se sumó; el corazón repite su latido cada tanto para mostrarlo */
  root.querySelectorAll('.pv').forEach(pv => {
    if (pv.querySelector('.cap').textContent !== 'Racha sumada') return;
    const h = pv.querySelector('.lvw[data-kind="heart"]'); if (!h) return;
    const loop = () => { setMk(h, 'say'); setTimeout(loop, 5500 + Math.random() * 2500); };
    setTimeout(loop, 900);
  });
}
