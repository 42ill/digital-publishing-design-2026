{
const $ = s => document.querySelector(s), root = document.documentElement;
const book = $('#book'), flat = $('#flat'), scene = $('#scene'), shade = $('#shade'), stage = $('#stage');
const N = LEAVES.length, LEN = 600, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)');
// what the live panel on sheet Z-002 changes
const DEF = { stiff: .5, grav: 1, drag: .5, speed: 1 }, phys = { ...DEF };
// per material: straightening, slack at mid-turn, seconds per turn, release angle, shadow
const MAT = {
  paper: { bend: .055, slack: .13, dur: .82, rel: .5, cast: .3, air: .05 },
  film:  { bend: .16,  slack: .07, dur: .95, rel: .42, cast: .05, air: .035 },
  tissue: { bend: .045, slack: .15, dur: 1.0, rel: .46, cast: .1, air: .07 },
  board: { bend: 1,    slack: 0,   dur: 1.0, rel: .3, cast: .34, air: .01 },
};

/* ---------- language ---------- */
// text on the pages carries both languages and css shows one; names and labels are 'English‖中文' and are filled in here
let lang = 'en'; const said = [], tr = s => s.includes('‖') ? s.split('‖')[lang === 'en' ? 0 : 1] : s;
const gather = () => { for (const a of ['alt', 'aria-label']) for (const e of document.querySelectorAll(`[${a}*="‖"]`)) said.push([e, a, e.getAttribute(a)]); };
function speak(v) {
  lang = v === 'zh' ? 'zh' : 'en'; root.lang = lang === 'en' ? 'en' : 'zh-Hant'; for (const [e, a, s] of said) e.setAttribute(a, tr(s));
  const b = $('#lang'); b.textContent = lang === 'en' ? '中文' : 'EN'; b.lang = lang === 'en' ? 'zh-Hant' : 'en'; b.setAttribute('aria-label', lang === 'en' ? '切換成中文' : 'Switch to English');
}

/* ---------- pages ---------- */
const faces = LEAVES.map((l, i) => ['f', 'b'].map(s => {
  const d = l[s], e = document.createElement('section');
  e.className = `face ${s === 'f' ? 'front' : 'back'} ${d.cls || ''}`; e.style.cssText = d.style || '';
  e.innerHTML = d.html.replace(/(<img\b[^>]*?) src=/g, '$1 data-src='); e.setAttribute('aria-label', d.no); // the pictures are fetched by pictures() below
  flat.append(e); return e;
}));
const state = Array(N).fill('R'); // R, L, fly, limbo
const flights = new Map(); let queue = [], target = 0, side = 'R', nextLaunch = 0, S = 600, u = 1, single = false, cam = 1, camV = 0;
const GROUND = LEAVES.findIndex(l => l.f.no === 'A-303'); // the page the letter slides lie on
const solid = i => LEAVES[i].m === 'paper' || i === N - 1;

function refresh() {
  const on = new Map();
  for (let i = 0; i < N; i++) if (state[i] === 'R') { on.set(faces[i][0], N - i); if (solid(i)) break; }
  for (let i = N - 1; i >= 0; i--) if (state[i] === 'L') { on.set(faces[i][1], i + 1); if (solid(i)) break; }
  for (const p of faces) for (const f of p) { const z = on.get(f); f.classList.toggle('on', !!z); if (z) f.style.zIndex = z; }
  const r = state.filter(s => s === 'R').length, l = state.filter(s => s === 'L').length;
  $('#blockR').classList.toggle('off', !r); $('#blockL').classList.toggle('off', !l);
  frost(); $('#blockR').style.setProperty('--n', r); $('#blockL').style.setProperty('--n', l);
  pictures.near();
}

// thin paper blurs what it lies over: hand its reach on both sides to the pages below
const thin = LEAVES.findIndex(l => l.m === 'tissue'), matt = LEAVES.findIndex(l => l.frost);
function reach(i) {
  const F = flights.get(i), s = state[i]; let r = s === 'R' ? 1 : 0, l = s === 'L' ? 1 : 0;
  if (F) for (const a of F.p) { const x = a.x / LEN * 3000 / (3000 - a.z * F.w); r = Math.max(r, x); l = Math.max(l, -x); }
  return [clamp(r, 0, 1).toFixed(4), clamp(l, 0, 1).toFixed(4)];
}
function frost() { const [r, l] = reach(thin); book.style.setProperty('--fr', r); book.style.setProperty('--fl', l); book.style.setProperty('--gr', reach(matt)[0]); }

/* ---------- pictures: those in view and next to it at once, the others one page at a time, so they do not hold up what is being looked at ---------- */
const pictures = (() => {
  const todo = LEAVES.map((_, i) => faces[i].map(f => [...f.querySelectorAll('img[data-src]:not(.boil)')])); let hold = 0, going = false;
  const get = (i, s) => { for (const m of todo[i][s].splice(0)) { m.src = m.dataset.src; m.removeAttribute('data-src'); } };
  const leaf = i => { if (i >= 0 && i < N) { get(i, 0); get(i, 1); } };
  const near = () => { for (let i = target - 2; i < target + 2; i++) leaf(i); faces.forEach((f, i) => f.forEach((e, s) => { if (todo[i][s].length && e.classList.contains('on')) get(i, s); })); };
  const settled = list => Promise.all(list.map(m => m.complete ? 0 : new Promise(r => { m.addEventListener('load', r, { once: true }); m.addEventListener('error', r, { once: true }); })));
  const now = () => settled(faces.flatMap((f, i) => i >= target - 2 && i < target + 2 ? f.flatMap(e => [...e.querySelectorAll('img[src]')]) : []));
  const rest = async () => { // nearest page first; waits while someone is waiting for a 3D piece
    if (going) return; going = true;
    for (;;) {
      await now(); while (hold) await new Promise(r => setTimeout(r, 300));
      const i = todo.map((x, i) => i).filter(i => todo[i][0].length + todo[i][1].length).sort((a, b) => Math.abs(a + .5 - target) - Math.abs(b + .5 - target))[0]; if (i === undefined) return;
      const list = todo[i].flat(); leaf(i); await settled(list);
    }
  };
  return { leaf, near, now, rest, hold(n) { hold += n; } };
})();

/* ---------- a leaf in the air: a chain of points from spine to outer edge ---------- */
function copy(face) {
  const c = face.cloneNode(true); c.classList.remove('on'); c.style.zIndex = ''; c.querySelectorAll('.spot').forEach(e => e.remove());
  c.querySelectorAll('[id]').forEach(e => { if (e.id === 'title') e.style.cssText += ';font-size:calc(84*var(--u));line-height:.88;font-weight:300;letter-spacing:-.04em;text-align:left'; e.removeAttribute('id'); });
  const a = face.querySelectorAll('canvas'), b = c.querySelectorAll('canvas');
  a.forEach((v, i) => { v.paint?.(); b[i].width = v.width; b[i].height = v.height; if (v.width) b[i].getContext('2d').drawImage(v, 0, 0); });
  const live = face.querySelectorAll('paper-swatch'); // a flying page carries a picture of each live sample
  c.querySelectorAll('paper-swatch').forEach((w, i) => {
    const v = live[i].shadowRoot?.querySelector('canvas'); if (!v?.width || !live[i].hasAttribute('live')) return w.remove();
    const k = document.createElement('canvas'); k.width = v.width; k.height = v.height; k.getContext('2d').drawImage(v, 0, 0); w.previousElementSibling.remove(); w.replaceWith(k);
  });
  const ra = face.querySelectorAll('input'), rb = c.querySelectorAll('input'); ra.forEach((v, i) => rb[i].setAttribute('value', v.value));
  return c;
}
function launch(i, from) {
  pictures.leaf(i); const m = LEAVES[i].m, n = m === 'board' ? 1 : (flights.size > 1 ? 6 : 12), M = MAT[m], w = LEAVES[i].w || 1, s = from === 'R' ? 1 : -1;
  const el = document.createElement('div'); el.className = 'leaf ' + m + 'leaf' + (m === 'tissue' ? ' meet' : LEAVES[i].frost ? ' frostleaf' : '') + (LEAVES[i].stay && queue.length + flights.size > 2 ? ' many' : '');
  const lap = m === 'tissue' ? 0 : 1, strips = [], proto = [copy(faces[i][0]), copy(faces[i][1])];
  for (let k = 0; k < n; k++) {
    const st = document.createElement('div'); st.className = 'strip'; st.style.width = `calc(var(--S)*${w / n})`;
    const sh = [];
    for (const q of [0, 1]) {
      const d = document.createElement('div'), o = document.createElement('div'), o2 = document.createElement('div'); d.className = 'side ' + (q ? 'b' : 'f') + (k < n - 1 ? ' o' : '') + (k ? ' i' : '');
      const c = proto[q].cloneNode(true);
      c.querySelectorAll('canvas').forEach((v, x) => { const w = proto[q].querySelectorAll('canvas')[x]; if (w.width) v.getContext('2d').drawImage(w, 0, 0); });
      if (q) { c.style.left = 'auto'; c.style.right = `calc(var(--S)*${-k * w / n} + ${k ? lap : 0}px)`; } else c.style.left = `calc(var(--S)*${-k * w / n} + ${k ? lap : 0}px)`;
      o.className = q ? 'sh e' : 'sh s'; o2.className = q ? 'sh s' : 'sh e'; d.append(c, o, o2); st.append(d); sh.push([o, o2]); // [spine edge, outer edge]
    }
    el.append(st); strips.push({ el: st, sh });
  }
  const cr = document.createElement('div'), cl = document.createElement('div'); cr.className = 'cast r ' + m; cl.className = 'cast l ' + m;
  shade.append(cr, cl); scene.append(el);
  const p = Array.from({ length: n + 1 }, (_, k) => ({ x: s * k * LEN / n, z: 0, px: s * k * LEN / n, pz: 0 }));
  const F = { i, m, M, n, w, el, strips, cr, cl, p, L: LEN / n, want: from, mode: 'auto', t: 0, wait: [], order: 0 };
  flights.set(i, F); state[i] = 'fly'; return F;
}
function drive(F, want, frac) { // carry the free edge over to one side, then let go
  const e = F.p[F.n]; F.want = want; F.mode = 'auto'; F.t = 0; F.free = 0; F.calm = 0;
  F.phi0 = Math.atan2(Math.max(0, e.z), e.x); F.r0 = clamp(Math.hypot(e.x, e.z), 360, LEN);
  F.phi1 = want === 'L' ? Math.PI : 0;
  const left = Math.abs(F.phi1 - F.phi0) / Math.PI;
  F.dur = F.M.dur * (frac || .4 + .6 * left);
}
const ease = t => t < .5 ? 4 * t * t * t * .5 + t * t : 1 - (4 * (1 - t) ** 3 * .5 + (1 - t) ** 2);

function step(F, dt) {
  const { p, n, L, M } = F, tip = p[n]; F.t += dt * (F.mode === 'auto' ? phys.speed : 1);
  let held = false;
  if (F.mode === 'auto' && !F.free) {
    const e = ease(clamp(F.t / F.dur, 0, 1)), phi = F.phi0 + (F.phi1 - F.phi0) * e;
    const rr = LEN * (1 - M.slack * (1.25 - phys.stiff * .5) * Math.sin(phi)) * .998, r = F.r0 + (rr - F.r0) * Math.min(1, F.t / .18);
    tip.px = tip.x; tip.pz = tip.z; tip.x = Math.cos(phi) * r; tip.z = Math.max(0, Math.sin(phi) * r); held = true;
    if (Math.abs(F.phi1 - phi) < M.rel && F.t > .05) F.free = 1e-6;
  } else if (F.mode !== 'auto') {
    tip.px = tip.x; tip.pz = tip.z; const g = F.mode === 'peek' ? .035 : .13;
    tip.x += (F.gx - tip.x) * g; tip.z += (F.gz - tip.z) * g; held = true;
    const r = Math.hypot(tip.x, tip.z), max = LEN * .998; if (r > max) { tip.x *= max / r; tip.z *= max / r; }
  } else F.free += dt;

  const g = 2700 * phys.grav * dt * dt, keep = .9975, air = M.air * (.15 + 1.7 * phys.drag);
  for (let k = 1; k <= n - (held ? 1 : 0); k++) {
    const a = p[k], b = p[k - 1], c = p[Math.min(n, k + 1)];
    let vx = (a.x - a.px) * keep, vz = (a.z - a.pz) * keep;
    const tx = c.x - b.x, tz = c.z - b.z, q = Math.hypot(tx, tz) || 1, nx = -tz / q, nz = tx / q, vn = vx * nx + vz * nz;
    vx -= nx * vn * air; vz -= nz * vn * air;             // air pushes against the face of the sheet
    if (F.free && a.z < 60 && vz < 0) vz *= 1 - .05 * phys.drag * 2; // cushion of air under a landing page
    a.px = a.x; a.pz = a.z; a.x += vx; a.z += vz - g;
  }
  const bend = Math.min(1, M.bend * (F.m === 'board' ? 1 : .15 + 1.7 * phys.stiff) * (12 / n));
  for (let it = 0; it < 14; it++) {
    for (let k = 1; k < n; k++) { // stiffness: pull each point towards the line between its neighbours
      const a = p[k - 1], b = p[k], c = p[k + 1], dx = ((a.x + c.x) / 2 - b.x) * bend, dz = ((a.z + c.z) / 2 - b.z) * bend;
      b.x += dx * .5; b.z += dz * .5; if (k > 1) { a.x -= dx * .25; a.z -= dz * .25; } if (!(held && k + 1 === n)) { c.x -= dx * .25; c.z -= dz * .25; }
    }
    for (let k = 1; k <= n; k++) { // paper does not stretch
      const a = p[k - 1], b = p[k], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz) || 1, f = (d - L) / d;
      const wa = k === 1 ? 0 : 1, wb = held && k === n ? 0 : 1, w = wa + wb; if (!w) continue;
      a.x += dx * f * wa / w; a.z += dz * f * wa / w; b.x -= dx * f * wb / w; b.z -= dz * f * wb / w;
    }
    for (let k = 1; k <= n; k++) if (p[k].z < 0) p[k].z = 0;
  }
  for (let k = 1; k <= n; k++) if (p[k].z === 0 && p[k].pz > 0) { p[k].pz = F.m === 'board' ? -(p[k].pz) * .22 : 0; }
  if (F.free) {
    const top = Math.max(...p.map(a => a.z)); if (top < 5 || F.free > .55) F.calm = 1;
    if (F.calm) { const s = F.want === 'R' ? 1 : -1; let far = 0; p.forEach((a, k) => { const x = s * k * L; a.x += (x - a.x) * .07; a.z *= .93; a.px = a.x; a.pz = a.z; far = Math.max(far, a.z, Math.abs(a.x - x)); }); F.done = far < .5; }
  }
}
function draw(F) {
  const { p, n, w, strips } = F, tip = p[n];
  // a strip lying on the left is at 180 degrees: keep a slight dip there above 180, or the joint between +180 and -180 averages to 0 and goes dark
  const ang = strips.map((_, k) => { const a = Math.atan2(p[k + 1].z - p[k].z, p[k + 1].x - p[k].x); return a < -Math.PI / 2 ? a + 2 * Math.PI : a; });
  strips.forEach((s, k) => {
    const a = p[k], b = p[k + 1], mix = clamp((b.x / LEN + 1) / 2, 0, 1), lift = .4 + .45 * ((N - F.i) * mix + F.i * (1 - mix));
    s.el.style.transform = `translate3d(${a.x * w * u}px,0,${(a.z * w + lift) * u}px) rotateY(${-ang[k]}rad)`;
    // light from upper left, blended across the joints so the bend reads as one curve
    [k ? (ang[k - 1] + ang[k]) / 2 : ang[k], k < n - 1 ? (ang[k] + ang[k + 1]) / 2 : ang[k]].forEach((th, e) => {
      const nx = -Math.sin(th), nz = Math.cos(th), lit = nx * -.42 + nz * .907;
      if (F.m === 'film') s.sh[0][e].style.opacity = s.sh[1][e].style.opacity = Math.abs(nx * -.75 + nz * .66) ** 26 * .22;
      else { const q = F.m === 'tissue' ? .22 : .42; s.sh[0][e].style.opacity = clamp((.907 - lit) * q, 0, .5); s.sh[1][e].style.opacity = clamp((.907 + lit) * q, 0, .5); }
    });
  });
  const h = clamp(tip.z / LEN, 0, 1), c = F.M.cast * (.1 + .9 * h);
  F.cr.style.transform = `scaleX(${clamp((tip.x + tip.z * .55) / LEN, 0, 1) * w})`; F.cl.style.transform = `scaleX(${clamp((-tip.x + tip.z * .12) / LEN, 0, 1) * w})`;
  F.cr.style.opacity = c; F.cl.style.opacity = state.includes('L') || F.i > 0 ? c : c * .5;
  if (F.i === thin || F.i === matt) frost();
}
function land(F) {
  F.el.remove(); F.cr.remove(); F.cl.remove(); flights.delete(F.i);
  state[F.i] = F.want; for (const j of F.wait) state[j] = j < target ? 'L' : 'R';
  refresh();
}

/* ---------- going places ---------- */
const wantOf = i => i < target ? 'L' : 'R';
function go(c, sd, quiet) {
  viewer.shut(true); c = clamp(c, 0, N); target = c; if (Math.abs(c - PROP0) < 7) viewer.warm(); else viewer.clear(); side = c === 0 ? 'R' : c === N ? 'L' : sd || 'R';
  for (const F of flights.values()) if (F.want !== wantOf(F.i) || F.mode !== 'auto') drive(F, wantOf(F.i));
  const todo = []; dq.warm(c); for (let i = 0; i < N; i++) if ((state[i] === 'R' || state[i] === 'L') && state[i] !== wantOf(i)) todo.push(i);
  if (todo.length && wantOf(todo[0]) === 'R') todo.reverse();
  if (calm.matches || quiet) {
    for (const F of [...flights.values()]) land(F);
    todo.forEach(i => state[i] = wantOf(i)); queue = []; cam = camGoal(); refresh();
  } else {
    // long jumps: riffle the first four and last two, the rest travel hidden under the fourth
    const skip = todo.length > 6 && !todo.every(i => LEAVES[i].stay); // letter slides all turn in the open
    const end = c ? -2 : -3; // the way back to the cover shows the index too, because the cover has a window
    queue = skip ? [...todo.slice(0, 4), ...todo.slice(end)] : todo;
    hidden = skip ? { on: todo[3], list: todo.slice(4, end) } : null; nextLaunch = 0;
  }
  pictures.near(); label(); kick();
}
let hidden = null;
// one page at a time: the letter slides turn away without the view following them
function next() { if (single && side === 'R' && LEAVES[target]?.stay) go(target + 1, 'R'); else if (single && side === 'L' && target < N) go(target, 'R'); else if (target < N) go(target + 1, single ? 'L' : 'R'); }
function prev() { if (single && side === 'R' && LEAVES[target - 1]?.stay) go(target - 1, 'R'); else if (single && side === 'R' && target > 0) go(target, 'L'); else if (target > 0) go(target - 1, 'R'); }
function label() {
  const L = target ? LEAVES[target - 1].b.no : '', R = target < N ? LEAVES[target].f.no : '';
  $('#where').textContent = single ? tr(side === 'L' ? L : R) : [L, R].filter(Boolean).map(tr).join('  |  ');
  $('#prev').disabled = target === 0; $('#next').disabled = target === N;
  dq.label();
  let name = 'cover'; for (const k in PLACES) if (PLACES[k][0] <= target) name = k;
  if (location.hash.slice(1) !== name && !(name === 'cover' && !location.hash)) { try { history.replaceState(null, '', '#' + name); } catch { } }
  window.claude?.hot?.snapshot?.(() => snap());
}
const snap = () => ({ c: target, side, lang, phys: { ...phys }, tilt: $('#tilt').value });
const visit = h => { const p = PLACES[h]; if (p) go(...p); };
addEventListener('hashchange', () => visit(location.hash.slice(1)));

/* ---------- clock ---------- */
let running = false, last = 0, acc = 0; const H = 1 / 240;
const jack = { v: 0, s: 0, goal: 0 };
const camGoal = () => {
  if (single) return side === 'R' ? 1 : -1;
  const f = flights.get(0), b = flights.get(N - 1);
  const a = f ? clamp((f.p[f.n].x / LEN + 1) / 2, 0, 1) : state[0] === 'R' ? 1 : 0, z = b ? clamp((1 - b.p[b.n].x / LEN) / 2, 0, 1) : state[N - 1] === 'L' ? 1 : 0;
  return a - z;
};
function kick() { if (!running) { running = true; samples3d.rest(); dq.rest(); last = performance.now(); requestAnimationFrame(tick); } }
function tick(now) {
  const dt = window.flipbook?.hold ? 0 : Math.min(.034, (now - last) / 1000); last = now;
  if (queue.length && now >= nextLaunch) {
    const i = queue.shift(), F = launch(i, state[i]); drive(F, wantOf(i), 1);
    if (flights.size > 1) F.dur = Math.max(F.dur, .92);
    if (hidden && hidden.on === i) { F.wait = hidden.list; hidden.list.forEach(j => state[j] = 'limbo'); hidden = null; }
    draw(F); refresh(); nextLaunch = now + 95 / phys.speed; last = performance.now();
  }
  acc += dt; let k = 0;
  while (acc >= H && k++ < 10) {
    acc -= H; for (const F of flights.values()) step(F, H); if (testing()) runTest(H);
    jack.s += ((jack.goal - jack.v) * 420 - jack.s * 24) * H; jack.v += jack.s * H;
  }
  for (const F of [...flights.values()]) {
    draw(F);
    const under = flights.get(F.want === 'L' ? F.i - 1 : F.i + 1); // land in order
    if (F.done && F.mode === 'auto' && !(under && under.want === F.want)) land(F);
  }
  const g = camGoal(); if (single) { camV += ((g - cam) * 130 - camV * 21) * dt; cam += camV * dt; } else { cam = g; camV = 0; }
  book.style.transform = `translate3d(${-cam * S / 2}px,0,0)`;
  faces[0][0].style.setProperty('--lift', jack.v.toFixed(4));
  plot();
  const busy = testing() || flights.size || queue.length || Math.abs(g - cam) > .0005 || Math.abs(jack.goal - jack.v) > .001 || Math.abs(jack.s) > .01;
  if (busy) requestAnimationFrame(tick); else { running = false; acc = 0; samples3d.wake(); dq.wake(); }
}

/* ---------- size ---------- */
function size() {
  const w = stage.clientWidth, h = stage.clientHeight - 24, two = Math.min((w - 36) / 2, h), one = Math.min(w - 16, h);
  single = two < 460 && one > two * 1.3;
  S = Math.max(240, Math.floor((single ? one : two) / 12) * 12); u = S / 600;
  root.style.setProperty('--S', S + 'px'); root.style.setProperty('--u', u + 'px'); root.style.setProperty('--k', clamp(.96 / u, 1, 1.5)); root.style.setProperty('--lap', 1 / (devicePixelRatio || 1) + 'px');
  cam = camGoal(); book.style.transform = `translate3d(${-cam * S / 2}px,0,0)`;
  const c = $('#plot'), r = devicePixelRatio || 1; c.width = Math.round(540 * u * r); c.height = Math.round(150 * u * r);
  for (const F of flights.values()) draw(F); plot(true); label(); viewer.place();
}

/* ---------- side view on sheet Z-002: one test page, turned over and over with the current settings ---------- */
const test = { i: 1, m: 'paper', M: MAT.paper, n: 12, L: LEN / 12, want: 'R', mode: 'auto', rest: 0,
  p: Array.from({ length: 13 }, (_, k) => ({ x: k * 50, z: 0, px: k * 50, pz: 0 })) };
const lab = LEAVES.findIndex(l => l.b.no === 'Z-002'), testing = () => target === lab + 1 && state[lab] === 'L' && !calm.matches;
drive(test, 'L', .82); test.done = true;
function runTest(dt) { if (test.done) { test.rest += dt; if (test.rest > .5) { test.rest = 0; test.done = false; drive(test, test.want === 'L' ? 'R' : 'L', .82); } } else step(test, dt); }
function plot(force) {
  if (!force && !testing()) return;
  const c = $('#plot'), x = c.getContext('2d'), w = c.width, h = c.height, s = Math.min(w / 1320, h / 700), X = v => w / 2 + v * s, Z = v => h * .93 - v * s;
  const p = force && test.done ? ghost : test.p;
  x.clearRect(0, 0, w, h); x.strokeStyle = '#121212'; x.lineWidth = Math.max(1, w / 700); x.beginPath(); x.moveTo(X(-620), Z(-4)); x.lineTo(X(620), Z(-4)); x.stroke();
  x.fillStyle = x.strokeStyle = '#121212'; x.lineWidth *= 2;
  x.beginPath(); p.forEach((a, k) => k ? x.lineTo(X(a.x), Z(a.z)) : x.moveTo(X(a.x), Z(a.z))); x.stroke(); p.forEach(a => { x.beginPath(); x.arc(X(a.x), Z(a.z), x.lineWidth * 1.5, 0, 7); x.fill(); });
}
const ghost = Array.from({ length: 13 }, (_, k) => { const t = k / 12; return { x: 600 * (.72 * t + .12 * Math.sin(t * 3)), z: 600 * .62 * t * t }; });

/* ---------- loading the 3D pieces ---------- */
const PROP3D = '3d/props3d.js', SWATCH = 'paper-study/paper-swatch.js', DQX = 'don-quixote/', JACKETS = [DQX + 'three.js', DQX + 'jacket.js', DQX + 'cover.js'], KNIGHT = [DQX + 'three.js', DQX + 'knight.js'];
const BYTES = { '3d/props3d.js': 959942, 'paper-study/paper-swatch.js': 872284, 'don-quixote/three.js': 792677, 'don-quixote/jacket.js': 12365, 'don-quixote/cover.js': 543075, 'don-quixote/knight.js': 117151 }; // file sizes, for the percentage only
// what this browser can draw: 'ok', 'slow' (no graphics card behind it) or 'none'
let can = '';
const gpu = again => {
  if (can && !again) return can;
  try {
    const c = document.createElement('canvas').getContext('webgl2'); if (!c) return can = 'none';
    const by = c.getParameter(c.getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL || c.RENDERER); c.getExtension('WEBGL_lose_context')?.loseContext();
    return can = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(by) ? 'slow' : 'ok';
  } catch { return can = 'none'; }
};
// need(files, tell): download and run scripts once each. A download that stalls or breaks is tried again; tell(0–1) follows the progress
const need = (() => {
  const all = {}, nap = t => new Promise(r => setTimeout(r, t));
  const pull = async it => { // download it, counting the bytes; gives the address of what arrived
    if (!location.protocol.startsWith('http')) return;
    const stop = new AbortController(); let timer; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), 15000); };
    try {
      alive(); const r = await fetch(it.src, { signal: stop.signal, priority: 'high' }), rd = r.ok && r.body?.getReader(), got = []; if (!rd) return;
      for (;;) { const { done, value } = await rd.read(); if (done) break; alive(); got.push(value); it.n += value.length; it.tell.forEach(f => f()); }
      return URL.createObjectURL(new Blob(got, { type: 'text/javascript' }));
    } finally { clearTimeout(timer); }
  };
  const run = src => new Promise((ok, no) => {
    const s = document.createElement('script'), end = f => { clearTimeout(timer); s.onload = s.onerror = null; f(); }, bad = () => end(() => { s.remove(); no(new Error('could not load ' + src)); }), timer = setTimeout(bad, 45000);
    s.src = src; s.fetchPriority = 'high'; s.onload = () => end(ok); s.onerror = bad; document.head.append(s);
  });
  const one = src => all[src] ??= (() => {
    const it = { src, n: 0, tell: new Set() };
    it.done = (async () => {
      for (let k = 0; ; k++) try { it.n = 0; const got = await pull(it).catch(() => {});
        if (got) { const ok = await run(got).then(() => true, () => false); URL.revokeObjectURL(got); if (ok) return; } // where that is not allowed, the usual way
        await run(src); it.n = BYTES[src]; return; } catch (e) { if (k === 2) { delete all[src]; throw e; } await nap(700 * 2 ** k); }
    })();
    return it;
  })();
  return async (files, tell) => {
    const its = files.map(one), sum = files.reduce((a, f) => a + BYTES[f], 0), f = () => tell(Math.min(1, its.reduce((a, it) => a + it.n, 0) / sum));
    if (tell) { its.forEach(it => it.tell.add(f)); pictures.hold(1); f(); }
    try { await Promise.all(its.map(it => it.done)); } finally { if (tell) { its.forEach(it => it.tell.delete(f)); pictures.hold(-1); } }
  };
})();
// what a 3D piece is doing, in words: in the title block of the viewer, and in a corner of pages with 3D on them
const SAY = {
  load: p => tx(`Loading 3D ${p}%`, `載入 3D ${p}%`), make: () => tx('Preparing 3D', '準備 3D 中'), wait: () => tx('Preparing 3D, still working', '準備 3D 中，請再稍候'),
  net: () => tx('3D not downloaded', '3D 沒有下載成功'), gl: () => tx('Still picture', '靜態圖'), bad: () => tx('3D stopped', '3D 已停止'),
};
const WHY = {
  net: tx('The 3D files could not be downloaded. Check the connection, then try again.', '3D 檔案沒有下載成功。請確認網路後再試一次。'),
  gl: tx('This browser has 3D graphics (WebGL) turned off, so a still picture is shown. Turn on hardware acceleration in the browser settings, or open the book in another browser.', '這個瀏覽器關閉了 3D 繪圖（WebGL），因此顯示靜態圖。請在瀏覽器設定開啟硬體加速，或改用其他瀏覽器。'),
  bad: tx('The graphics card stopped drawing this piece, so a still picture is shown.', '顯示卡停止繪製這個物件，因此顯示靜態圖。'),
};
const AGAIN = tx('Try again', '再試一次');
const note = host => {
  const e = document.createElement('div'); e.className = 'note3d'; e.hidden = true; host.append(e); let timer = 0, redo = null;
  e.onclick = ev => { ev.stopPropagation(); if (ev.target.closest('button')) { e.hidden = true; redo?.(); } };
  return { e, say(k, f = 0, again) { // nothing flashes up when the wait is short
    redo = again; if (!k || WHY[k]) { clearTimeout(timer); timer = 0; } if (!k) { e.hidden = true; return; }
    e.innerHTML = WHY[k] ? `<p>${WHY[k]}</p>${again ? `<button>${AGAIN}</button>` : ''}` : SAY[k](Math.floor(f * 100));
    if (WHY[k]) e.hidden = false; else if (e.hidden) timer ||= setTimeout(() => { timer = 0; e.hidden = false; }, 500);
  } };
};

/* ---------- 3D viewer: one format for every object ---------- */
const PROP0 = LEAVES.findIndex(l => l.b.no === 'A-102') + 3;
const viewer = (() => {
  const el = $('#viewer'), box = $('#object'), state = $('#vstate'), bar = $('#vbar'), why = $('#vwhy'), made = {}, lost = {}; let from = null, right = true, turn = 0;
  const warm = (src = PROP3D) => { if (gpu() !== 'none') need([src]).catch(() => {}); };
  const say = (k, f = 0) => {
    el.dataset.state = k; state.innerHTML = SAY[k]?.(Math.floor(f * 100)) ?? 'Three.js'; bar.style.transform = `scaleX(${k === 'load' ? f : k === 'make' || k === 'wait' ? 1 : 0})`;
    why.hidden = !WHY[k]; if (WHY[k]) why.innerHTML = `<p>${WHY[k]}</p><button>${AGAIN}</button>`;
  };
  const build = (key, p) => {
    const o = made[key] = document.createElement(p.jacket || p.paper ? 'div' : 'prop-3d');
    if (p.jacket) { o.className = 'jacket3d'; o.tabIndex = -1; o.innerHTML = '<div class="live3d"><img src="assets/dq-jacket.webp" alt="" fetchpriority="high"></div><div class="wrapctl"><input type="range" min="0" max="1000" value="0"></div>'; }
    else if (p.paper) { o.className = 'sample'; o.innerHTML = `<img src="paper-study/posters/${key}.webp" alt="" fetchpriority="high"><paper-swatch material="${p.paper[0]}" tone="${p.paper[1]}" poster="none"${gpu() === 'slow' ? ' dpr=".6" samples="32"' : ''}></paper-swatch>`; } // without a graphics card: coarser and fewer passes
    else { o.setAttribute('model', key); if (gpu() === 'slow') o.setAttribute('lite', ''); o.innerHTML = `<img src="3d/${key}.webp" alt="" fetchpriority="high">`; }
    box.append(o); return o;
  };
  const drop = key => { const o = made[key]; if (!o) return; delete made[key]; o.remove(); const r = o.renderer; if (r) { r.dispose(); r.forceContextLoss(); } };
  // settles when the piece has drawn itself, or has given up
  const drawn = o => new Promise((ok, no) => {
    const t = o.querySelector('paper-swatch') || o, look = () => t.hasAttribute('failed') ? end(no) : (t.hasAttribute('ready') || t.hasAttribute('live')) && end(ok), m = new MutationObserver(look), end = f => { m.disconnect(); f(); };
    m.observe(t, { attributes: true }); look();
  });
  const watch = (key, o) => { // the drawing context can be taken away later: build the piece again, and give up after the second time
    const t = o.querySelector('paper-swatch') || o, m = new MutationObserver(() => {
      if (made[key] !== o) return m.disconnect(); if (!t.hasAttribute('failed')) return;
      m.disconnect(); lost[key] = (lost[key] || 0) + 1; drop(key); if (el.open && el.dataset.key === key) lost[key] < 3 ? fill(key) : (build(key, PROPS[key]), say('bad')); });
    m.observe(t, { attributes: true });
  };
  async function fill(key) {
    const p = PROPS[key], me = ++turn, now = () => me === turn && el.open; let slow = 0;
    let o = made[key]; for (const k in made) made[k].hidden = k !== key;
    if (o && (p.jacket ? dq.scenes.jacket?.it : o.querySelector('paper-swatch[live]') || o.hasAttribute('ready'))) { say('done'); if (p.jacket) dq.wrap(o); return; }
    if (gpu() === 'none') { if (!o) build(key, p); return say('gl'); }
    o ||= build(key, p); o.querySelector('input')?.setAttribute('aria-label', tr('How far the jacket is wrapped‖包覆進度'));
    say('load', 0);
    try { await need(p.jacket ? JACKETS : [p.paper ? SWATCH : PROP3D], f => now() && say(f < 1 ? 'load' : 'make', f)); } catch { if (now()) say('net'); return; }
    if (!now()) return; say('make'); slow = setTimeout(() => now() && say('wait'), 9000);
    try { await (p.jacket ? dq.wrap(o) : drawn(o)); if (!p.jacket) watch(key, o); if (now()) say('done'); }
    catch { if (made[key] === o && !p.jacket) { drop(key); if (now()) build(key, p); } if (now()) say('bad'); }
    finally { clearTimeout(slow); }
  }
  why.onclick = e => { const key = el.dataset.key; if (!e.target.closest('button')) return; if (gpu(true) === 'none') { say('make'); setTimeout(() => el.open && say('gl'), 400); return; } lost[key] = 0; if (!PROPS[key].jacket) drop(key); fill(key); };
  const place = () => { if (!el.open) return; const r = book.getBoundingClientRect(); el.style.left = r.left + (right ? S : 0) + 'px'; el.style.top = r.top + 'px'; };
  // the sheet grows out of the object that was clicked
  const grow = () => { const a = from.getBoundingClientRect(), b = el.getBoundingClientRect(), k = Math.max(.12, a.width / b.width);
    return [{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${k})`, opacity: 0 }, { transform: 'none', opacity: 1 }]; };
  const open = b => {
    const key = b.dataset.prop, p = PROPS[key]; if (el.open || queue.length || d) return;
    for (const F of [...flights.values()]) land(F); // sheets still settling lie down at once
    from = b; right = !!b.closest('.front'); dq.rest(); samples3d.rest();
    el.dataset.key = key; $('#vname').textContent = tr(p.name); $('#vno').textContent = p.no; el.setAttribute('aria-label', tr(p.name));
    el.showModal(); place(); fill(key); made[key].focus({ preventScroll: true });
    if (!calm.matches) el.animate(grow(), { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1)' });
  };
  const shut = now => {
    if (!el.open || el.dataset.out) return; const end = () => { delete el.dataset.out; turn++; el.close(); dq.unwrap(); if (!running) { samples3d.wake(); dq.wake(); } };
    if (now || calm.matches || !from.isConnected) return end();
    el.dataset.out = 1; el.animate(grow().reverse(), { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished.then(a => { end(); a.cancel(); }, end);
  };
  el.addEventListener('cancel', e => { e.preventDefault(); shut(); }); el.addEventListener('click', e => { if (e.target === el) shut(); }); $('#vclose').onclick = () => shut();
  // far from its page a piece gives its memory back
  const clear = () => { if (!el.open) for (const k in made) if (made[k].renderer) drop(k); };
  return { el, open, shut, place, warm, clear, lost(k, over) { if (el.open && el.dataset.key === k) over ? say('bad') : fill(k); } };
})();

/* ---------- paper samples: live on the page, but only while the spread lies still ---------- */
const PAPER0 = LEAVES.findIndex(l => l.b.no === 'A-208') + 1;
const samples3d = (() => {
  const cells = [...flat.querySelectorAll('.cell>.prop')]; let lit = null, tries = 0;
  const chip = note(faces[PAPER0 - 1][1]); chip.e.classList.add('low');
  const rest = () => { for (const b of cells) if (b.sw) b.sw.visible = false; };
  // the dahlia photo is stored inside the component; read it here, because some hosts block fetch() on data: addresses
  const get = window.fetch;
  window.fetch = (q, ...r) => typeof q === 'string' && q.startsWith('data:image/jpeg;base64,')
    ? Promise.resolve(new Response(Uint8Array.from(atob(q.slice(23)), c => c.charCodeAt(0)), { headers: { 'Content-Type': 'image/jpeg' } })) : get.call(window, q, ...r);
  const wake = () => {
    // have the pictures of the neighbouring sheets decoded before they are turned
    for (let i = Math.max(0, target - 2); i < Math.min(N, target + 2); i++) for (const f of faces[i]) for (const m of f.querySelectorAll('img:not(.boil)')) { m.loading = 'eager'; m.decode?.().catch(() => {}); }
    if (Math.abs(target - PAPER0) > 4) { for (const b of cells) if (b.sw) { b.sw.remove(); b.sw = null; } return; }
    if (gpu() !== 'ok') return; // eight samples at once need a graphics card; without one the pictures stay, and a click still opens the 3D
    const here = cells.filter(b => { const r = b.getBoundingClientRect(), on = r.width && r.right > 0 && r.left < innerWidth; if (!on || b.sw?.hasAttribute('failed')) { b.sw?.remove(); b.sw = null; } return on; });
    if (!here.length || viewer.el.open) { need([SWATCH]).catch(() => {}); return; }
    need([SWATCH], f => chip.say(f < 1 ? 'load' : '', f)).then(() => { chip.say(); if (!running && !viewer.el.open) next(here.filter(b => b.isConnected && b.getBoundingClientRect().width)); }, () => chip.say('net', 0, wake));
  };
  // start them two by two, so that a weaker card is not asked for all eight at once
  const next = list => {
    if (running || viewer.el.open) return; let left = 0; const go = () => { if (!--left) next(list.slice(2)); };
    for (const b of list.slice(0, 2)) {
      left++;
      if (b.sw) { if (b.sw.start) { b.sw.visible = true; b.sw.start(); } setTimeout(go); continue; }
      const [m, tone] = PROPS[b.dataset.prop].paper, o = b.sw = document.createElement('paper-swatch'); let said = false;
      const done = () => { if (!said) { said = true; clearTimeout(timer); go(); } }, timer = setTimeout(done, 5000);
      o.setAttribute('material', m); o.setAttribute('tone', tone); o.setAttribute('poster', 'none');
      new MutationObserver(() => { if (o.hasAttribute('live')) done(); else if (o.hasAttribute('failed') && b.sw === o) { o.remove(); b.sw = null; done(); if (tries++ < 8) setTimeout(() => running || wake(), 600); } }).observe(o, { attributes: true });
      b.append(o);
    }
  };
  // the light follows the pointer over a sample; the page itself keeps the drag
  const light = e => {
    const b = running ? null : e.target.closest?.('.cell>.prop'), o = b?.sw || null;
    if (lit && lit !== o) lit.dispatchEvent(new PointerEvent('pointerleave')); lit = o;
    o?.dispatchEvent(new PointerEvent('pointermove', { clientX: e.clientX, clientY: e.clientY }));
  };
  return { rest, wake, light };
})();

/* ---------- Don Quixote: jacket (A-301), title that becomes a knight (A-302), afterimage across A-303 ---------- */
const dq = (() => {
  const JACKET = LEAVES.findIndex(l => l.f.no === 'A-301'), word = $('#word'), ghost = $('#ghost'), all = $('#turnall'), back = $('#restack'), scenes = {}, lost = {};
  const chips = { title: note(word.parentNode), ghost: note(faces[GROUND][0]) };
  // builds a scene once. If its drawing context is taken away it is thrown out, and built again when it is next wanted
  const once = (k, files, el, f, tell) => scenes[k] ??= (async () => {
    if (gpu() === 'none') throw 'gl'; try { await need(files, tell); } catch { throw 'net'; } tell?.(1);
    await new Promise(r => setTimeout(r, 60)); // building it holds the page up for a moment: let the words on screen be drawn first
    let o; try { o = await f(); } catch (e) { console.warn(k, e); el.querySelectorAll('canvas').forEach(c => c.remove()); throw 'bad'; }
    const c = o.renderer.domElement; c.addEventListener('webglcontextlost', () => {
      o.stop(); if (k === 'ghost') stop(true); c.remove(); delete scenes[k]; (k === 'jacket' ? el.parentNode : el).classList.remove('ready', 'awake'); lost[k] = (lost[k] || 0) + 1;
      if (k === 'jacket') setTimeout(() => viewer.lost(k, lost[k] > 2), 800); else if (lost[k] < 3) setTimeout(() => running || wake(), 800);
    });
    return scenes[k].it = o;
  })().catch(e => { delete scenes[k]; throw e; });
  const seen = el => { const r = el.getBoundingClientRect(); return r.width > 0 && Math.min(r.right, innerWidth) - Math.max(r.left, 0) > r.width * .4; };
  const canvas = (el, o) => { el.querySelector('canvas').paint = o.paint; o.stop(); return o; };
  // opens in the 3D viewer: it starts flat and wraps itself round the book each time
  const jacket = el => once('jacket', JACKETS, el.firstElementChild, async () => { return canvas(el, await DQ.jacket(el.firstElementChild, el.querySelector('input'), document.createElement('button'))); });
  const wrap = el => jacket(el).then(o => { if (viewer.el.open && !el.hidden) { o.reset(); el.classList.add('ready'); o.start(); } });
  const title = tell => once('title', KNIGHT, word, async () => { return canvas(word, await DQ.knight({ mount: word.firstChild, transparent: true, lie: true, hole: false, fit: 1.6, seq: ['encabritado'], once: true, onlay: () => word.classList.remove('awake') })); }, tell);
  const after = tell => once('ghost', KNIGHT, ghost, async () => { const o = await DQ.knight({ mount: ghost, ghost: true }); o.stop(); return o; }, tell);
  // fetch the code a few pages ahead
  const warm = c => { if (c >= JACKET - 3 && c <= GROUND + 2) { if (gpu() !== 'none') need([...JACKETS, ...KNIGHT]).catch(() => {}); } };
  // for a click that has to wait: say how far it is, and why if it fails
  const asking = async (k, make, again) => { const c = chips[k], tell = f => c.say(f < 1 ? 'load' : 'make', f); lost[k] = 0; if (gpu(true) !== 'none' && !scenes[k]?.it) need(KNIGHT, tell).catch(() => {}); try { const o = await make(); c.say(); return o; } catch (e) { c.say(WHY[e] ? e : 'bad', 0, again); throw e; } };
  const live = (el, make, key) => {
    if (seen(el)) make().then(o => { if (!running && seen(el)) { el.classList.add('ready'); o.start(); } }, () => {});
    else if (scenes[key]?.it && el.classList.contains('ready')) { el.classList.remove('ready', 'awake'); const o = scenes[key].it; (o.still || o.reset)(); o.stop(); } // from the beginning next time
  };
  const wake = () => { live(word, title, 'title'); if (target <= GROUND && target >= GROUND - LETTERS.length) after().catch(() => {}); };
  const rest = () => { scenes.title?.it?.stop(); stop(true); };

  let on = false, asked = false;
  const wide = (z, now) => { book.classList.toggle('wide', z && single); if (!single) return; book.style.transition = now ? 'none' : 'transform .8s cubic-bezier(.3,.1,.2,1)'; book.style.transform = z ? `scale(${(stage.clientWidth - 16) / 2 / S})` : `translate3d(${-cam * S / 2}px,0,0)`; }; // small screens draw back to show both pages
  const play = async () => {
    if (on) return another(); if (queue.length || d || asked) return; for (const F of [...flights.values()]) land(F);
    asked = true; let o; try { o = await asking('ghost', after, play); } catch { return; } finally { asked = false; }
    if (target !== GROUND || flights.size || queue.length) return;
    o.reset(); o.start(); on = true; book.classList.add('play'); wide(true); label();
  };
  const stop = now => { if (!on) return; on = false; book.classList.remove('play'); wide(false, now); setTimeout(() => { if (!on) scenes.ghost?.it?.stop(); }, 700); label(); };
  const another = () => scenes.ghost.it.shuffle();
  const wakeWord = async () => { let o; try { o = await asking('title', title, wakeWord); } catch { return; } if (running || !seen(word)) return; word.classList.add('ready'); o.start(); if (o.phase === 'lie' || o.phase === 'lay') { o.wake(); word.classList.add('awake'); } else o.lie(); };
  const label = () => { const n = target - (GROUND - LETTERS.length), bare = target === GROUND;
    book.classList.toggle('bare', bare); all.innerHTML = on ? tx('Back to the letters', '回到字母片') : target >= GROUND ? '' : tx('Turn all', '全部翻開'); all.hidden = !on && target >= GROUND; back.hidden = on || n < 1 || n > LETTERS.length; };
  all.onclick = () => on ? stop() : target === GROUND ? play() : go(GROUND, 'R'); back.onclick = () => go(GROUND - LETTERS.length, 'R');
  return { act: { word: wakeWord, ghost: play }, warm, wake, rest, wrap, unwrap: () => scenes.jacket?.it?.stop(), stop, another, label, scenes, get on() { return on; } };
})();

/* ---------- pointer ---------- */
let d = null, peek = null, moved = false;
const spine = () => { const r = book.getBoundingClientRect(); return [(r.left + r.width / 2), r.top]; };
const local = e => { const [sx, sy] = spine(); return { x: (e.clientX - sx) / u, y: (e.clientY - sy) / u }; };
const busyEl = t => t.closest('a,button,input,pre,.tb,label');
function hold(F, x) { // put the free edge under the pointer, allowing for perspective
  x = clamp(x, -LEN, LEN); let z = 0; for (let i = 0; i < 3; i++) { const w = x * (3000 - z) / 3000; z = Math.sqrt(Math.max(0, LEN * LEN * .93 - w * w)) * .8; F.gx = w; }
  F.gz = z;
}
stage.addEventListener('pointerdown', e => {
  moved = false; if (e.button || (busyEl(e.target) && !e.target.closest('.prop,.act,.tab'))) return;
  const p = local(e); d = { id: e.pointerId, x0: e.clientX, y0: e.clientY, p, t: e.timeStamp, lx: e.clientX, v: 0, F: null, right: p.x > 0, inside: Math.abs(p.x) <= LEN && p.y >= 0 && p.y <= LEN };
});
addEventListener('pointermove', e => {
  if (d && d.id === e.pointerId) {
    const dt = Math.max(1, e.timeStamp - d.t); d.v = d.v * .6 + (e.clientX - d.lx) / dt * .4; d.lx = e.clientX; d.t = e.timeStamp;
    if (!d.F && !d.dead && Math.abs(e.clientX - d.x0) > 6 && !calm.matches) {
      const dir = e.clientX < d.x0 ? 'L' : 'R', i = d.right ? target : target - 1;
      if (!d.inside || (d.right ? dir === 'R' : dir === 'L') || i < 0 || i >= N || queue.length) { d.dead = dir; }
      else {
        let F = flights.get(i); if (!F && (state[i] === 'R' || state[i] === 'L')) { F = launch(i, state[i]); refresh(); }
        if (F) { d.F = F; peek = null; F.mode = 'drag'; F.free = 0; F.done = false; F.calm = 0; d.k = LEN / Math.max(260, Math.abs(d.p.x)); try { stage.setPointerCapture(e.pointerId); } catch { } book.classList.add('drag'); }
      }
    }
    if (d.F) { let x = local(e).x; if (single) x = d.right ? LEN - (d.p.x - x) * 2 : -LEN + (x - d.p.x) * 2; else x *= 1 + (d.k - 1) * Math.min(1, Math.abs(x / d.p.x)); hold(d.F, x); kick(); }
    return;
  }
  if (e.pointerType !== 'mouse' || calm.matches) return;
  samples3d.light(e);
  const p = local(e); book.style.setProperty('--px', clamp(-p.x / 420, -1, 1).toFixed(3)); book.style.setProperty('--py', clamp((300 - p.y) / 420, -1, 1).toFixed(3));
  // lift the edge a little when the pointer reaches it
  const i = p.x > 0 ? target : target - 1, edge = LEN * (LEAVES[i]?.w || 1), near = !dq.on && p.y > 0 && p.y < LEN && Math.abs(p.x) > edge - 38 && Math.abs(p.x) < edge + 6 && !busyEl(e.target) && !queue.length && !single;
  if (peek && (!near || peek.i !== i)) { if (peek.mode === 'peek') { drive(peek, wantOf(peek.i)); peek.free = 1e-6; } peek = null; }
  if (near && !peek && i > 0 && i < N - 1 && !flights.size) { peek = launch(i, state[i]); refresh(); peek.mode = 'peek'; const s = p.x > 0 ? 1 : -1; peek.gx = s * 575; peek.gz = 95; kick(); }
});
function drop(e) {
  if (!d || d.id !== e.pointerId) return; const q = d; d = null; book.classList.remove('drag');
  moved = !!q.F || Math.hypot(e.clientX - q.x0, e.clientY - q.y0) > 8;
  if (e.type === 'pointercancel') { if (q.F) go(target, side); return; }
  if (q.F) {
    const F = q.F, left = Math.abs(q.v) > .35 ? q.v < 0 : F.p[F.n].x < 0;
    go(left ? F.i + 1 : F.i, left && !LEAVES[F.i].stay ? 'L' : 'R'); return;
  }
  if (q.dead) { if (single) q.dead === 'L' ? next() : prev(); return; }
  if (Math.hypot(e.clientX - q.x0, e.clientY - q.y0) > 8 || !q.inside) return;
  if (e.target.closest?.('.prop,.act,.tab')) return; // the click opens it
  if (dq.on) { dq.another(); return; }
  const under = q.right && document.elementsFromPoint(e.clientX, e.clientY).find(t => t.matches('.prop')); // seen through the sheets above: turn to it
  if (under) { go(faces.findIndex(f => f[0].contains(under)), 'R'); return; }
  if (target === 0) next(); else if (target === N) prev();
  else if (LEAVES[q.right ? target : target - 1].stay) q.right ? next() : prev(); // a click anywhere on the slides turns one
  else if (Math.abs(q.p.x) > 480) q.right ? next() : prev();
}
addEventListener('pointerup', drop); addEventListener('pointercancel', drop);

/* ---------- controls ---------- */
const keep = v => { try { v ? localStorage.setItem('lang', v) : v = localStorage.getItem('lang'); } catch { } return v; };
$('#lang').onclick = () => { speak(lang === 'en' ? 'zh' : 'en'); keep(lang); label(); };
$('#prev').onclick = prev; $('#next').onclick = next;
addEventListener('keydown', e => {
  if (viewer.el.open || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input')) return;
  if (e.key === 'Escape' && dq.on) { dq.stop(); return; }
  const f = { ArrowRight: next, PageDown: next, ArrowLeft: prev, PageUp: prev, Home: () => go(0), End: () => go(N) }[e.key]; if (f) { e.preventDefault(); f(); }
});
document.addEventListener('click', e => {
  const b = e.target.closest('.prop'); if (b) { if (!moved || e.detail === 0) viewer.open(b); return; }
  const w = e.target.closest('.act'); if (w) { if (!moved || e.detail === 0) dq.act[w.dataset.act](); return; }
  const k = e.target.closest('.tab'); if (k) { if (moved && e.detail) return; const i = faces.findIndex(f => f.includes(k.parentNode)); go(target === i ? i + 1 : i, 'R'); return; } // bring that slide to the top, or turn it if it is there
  const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); a.blur(); lift(0); visit(a.hash.slice(1)); return; }
  const t = e.target.closest('.tb'); document.querySelectorAll('.tb.nav').forEach(x => x !== t && x.classList.remove('nav')); if (t) t.classList.toggle('nav');
});
if (document.fullscreenEnabled) $('#full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen()).catch(() => { $('#full').hidden = true; }); else $('#full').hidden = true;

// cover: the title jacks the table up
const title = $('#title'), tbl = $('#jack'); let timer = 0, touch = false;
function lift(v) { clearTimeout(timer); jack.goal = v; if (calm.matches) { jack.v = v; jack.s = 0; } tbl.classList.toggle('open', !!v); tbl.inert = !v; title.setAttribute('aria-expanded', !!v); kick(); }
for (const el of [title, tbl]) {
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') lift(1); });
  el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(() => lift(0), 260); } });
}
title.addEventListener('pointerdown', e => touch = e.pointerType !== 'mouse');
title.addEventListener('click', e => { if (touch || e.detail === 0) lift(jack.goal ? 0 : 1); else next(); touch = false; });
tbl.inert = true;

// live tilt demo and physics panel
const tilt = $('#tilt'), tiltOn = () => { tilt.closest('.face').style.setProperty('--tilt', tilt.value); $('#tiltv').textContent = tilt.value + '°'; $('#tiltc').textContent = tilt.value; window.claude?.hot?.snapshot?.(() => snap()); };
tilt.oninput = tiltOn;
const show = () => { for (const k in DEF) { $('#' + k).value = phys[k]; $('#' + k + 'v').textContent = (+phys[k]).toFixed(2); } };
for (const k in DEF) $('#' + k).oninput = e => { phys[k] = +e.target.value; show(); window.claude?.hot?.snapshot?.(() => snap()); };
$('#reset').onclick = () => { Object.assign(phys, DEF); show(); }; $('#try').onclick = () => prev();

new ResizeObserver(size).observe(stage);
function start(s = {}) {
  const here = location.hash.slice(1); // read before size() writes the current section
  speak(s.lang || keep()); Object.assign(phys, s.phys || {}); if (s.tilt) tilt.value = s.tilt; tiltOn(); show(); size();
  const p = s.c != null ? [s.c, s.side] : PLACES[here] || PLACES.cover; go(p[0], p[1], true);
  book.style.transform = `translate3d(${-cam * S / 2}px,0,0)`;
}
// the Johan animation is large and only seen under the pointer: fetch it then
for (const ev of ['pointerover', 'focusin']) flat.addEventListener(ev, e => { const m = e.target.closest?.('.prop')?.querySelector('.boil:not([src])'); if (m) m.src = m.dataset.src; });
// once the first pages stand, fetch the still pictures of the 3D pieces, then the 3D files one after another, so they are there before they are wanted
setTimeout(async () => {
  if (navigator.connection?.saveData) return;
  await pictures.now(); pictures.rest();
  await Promise.all(['3d/photo.webp', '3d/cassette.webp', '3d/candy.webp', 'assets/dq-jacket.webp'].map(s => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = s; })));
  if (gpu() === 'none') return; for (const f of [PROP3D, SWATCH, ...JACKETS, ...KNIGHT]) await need([f]).catch(() => {});
}, 1500);
gather(); start(); window.claude?.hot?.ready?.(s => { if (s && s.c != null) start(s); });
window.flipbook = { dq, viewer, go, next, prev, state, flights, phys };
}
