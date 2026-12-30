// Jacket round the book, from the Don Qvixote site (jacket.html), as one plain script.
// DQ.jacket(stage, slider, button) builds the scene inside stage. DQ.cover (cover.js) is the printed sheet.
window.DQ = window.DQ || {};
DQ.jacket = async (stage, slider, go) => {
const { THREE } = DQ.lib; // three.js in this folder
// All sizes in millimetres, from the printed cover: 210 + 42 + 210 wide, 297 tall.
const W = 210, S = 42, H = 297, HALF = W + S / 2;
const NOVEL = 'No muchos años después de la pasión de nuestro Redentor y Salvador Jesucristo, fue un rey cristiano en la pequeña Bretaña, por nombre llamado Garinter, el cual, siendo en la ley de la verdad, de mucha devoción y buenas maneras era acompañado. La razón de la sinrazón que a mi razón se hace, de tal manera mi razón enflaquece, que con razón me quejo de la vuestra fermosura. Los altos cielos que de vuestra divinidad divinamente con las estrellas os fortifican y os hacen merecedora del merecimiento que merece la vuestra grandeza.';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * t * (t * (6 * t - 15) + 10); };   // smootherstep
const D = Math.PI / 180;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;   // keep the printed colours
stage.append(renderer.domElement);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 1, 10, 6000);
scene.add(new THREE.HemisphereLight(0xffffff, 0xf2e9dc, 2.05));
const key = new THREE.DirectionalLight(0xfff4e4, 1.7); key.position.set(-430, 820, 900); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 7; key.shadow.bias = -0.0004; key.shadow.normalBias = 0.6;
Object.assign(key.shadow.camera, { left: -520, right: 520, top: 520, bottom: -520, near: 100, far: 2400 }); scene.add(key);
const shade = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ color: 0x3a2a1c, opacity: 0.2 }));
shade.receiveShadow = true; scene.add(shade);

const tex = (c, srgb = true) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; };
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---- the jacket: one sheet, bent along its width only
const N = 420, ROWS = 2;
const geo = new THREE.BufferGeometry(), nV = (N + 1) * ROWS;
const pos = new Float32Array(nV * 3), nor = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), idx = [];
// half of the columns sit in the two creases, where the paper turns
const cols = [];
{ const seg = (a, b, n) => { for (let i = 0; i < n; i++) cols.push(a + (b - a) * i / n); };
  const c = S / 2, e = 5; seg(-HALF, -c - e, 110); seg(-c - e, -c + e, 70); seg(-c + e, c - e, 60); seg(c - e, c + e, 70); seg(c + e, HALF, 110); cols.push(HALF); }
for (let i = 0; i <= N; i++) for (let r = 0; r < ROWS; r++) {
  const k = i * ROWS + r; uv[k * 2] = (cols[i] + HALF) / (2 * HALF); uv[k * 2 + 1] = r;
  if (i < N && r === 0) idx.push(k, k + ROWS, k + 1, k + 1, k + ROWS, k + ROWS + 1);
}
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);

await Promise.race([document.fonts.load('30px "IM Fell English"'), new Promise((r) => setTimeout(r, 2500))]).catch(() => {});
const cover = await new THREE.TextureLoader().loadAsync(DQ.cover);
cover.colorSpace = THREE.SRGBColorSpace; cover.anisotropy = renderer.capabilities.getMaxAnisotropy();
// inside: the novels of chivalry the jacket is pasted from, printed side in (outside you see them backwards)
const inside = tex(canvas(2310, 1485, (g, w, h) => {
  g.fillStyle = '#efe7d8'; g.fillRect(0, 0, w, h); g.translate(0, h); g.scale(1, -1);
  for (let i = 0; i < 2600; i++) { g.strokeStyle = `rgba(${rnd() < .5 ? '120,96,64' : '255,255,255'},${.05 + rnd() * .07})`; const x = rnd() * w, y = rnd() * h, a = rnd() * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 14 * Math.cos(a), y + 14 * Math.sin(a)); g.stroke(); }
  g.fillStyle = 'rgba(58,44,32,.5)'; g.font = '25px "IM Fell English", Georgia, serif';
  const words = NOVEL.split(' '), sp = 7; let n = 0;
  for (const [x0, cw] of [[90, 480], [600, 390], [1290, 390], [1720, 500]]) for (let y = 100; y < h - 70; y += 33) {
    const line = []; let lw = 0;
    while (true) { const t = words[n % words.length], m = g.measureText(t).width; if (line.length && lw + sp + m > cw) break; line.push([t, m]); lw += m + (line.length > 1 ? sp : 0); n++; }
    let x = x0; const ex = line.length > 1 ? (cw - lw) / (line.length - 1) : 0;
    for (const [t, m] of line) { g.fillText(t, x, y); x += m + sp + ex; }
  }
}));
const book = new THREE.Group(); scene.add(book);
const sheetF = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cover, roughness: 0.82 }));
const sheetB = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: inside, roughness: 0.95, side: THREE.BackSide }));
for (const m of [sheetF, sheetB]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; book.add(m); }
sheetF.material.shadowSide = sheetB.material.shadowSide = THREE.DoubleSide;

// ---- the bare book: kraft board like the letters, a block of pages
const block = new THREE.Group(); book.add(block);
{
  const kraft = tex(canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#a48f76'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1900; i++) { g.strokeStyle = `rgba(${rnd() < .5 ? '70,52,34' : '214,196,166'},${.1 + rnd() * .16})`; const x = rnd() * w, y = rnd() * h, a = rnd() * 6, l = 3 + rnd() * 13; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.stroke(); }
  }));
  const edges = tex(canvas(1024, 4, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 214 + rnd() * 34 - (x % 64 < 2 ? 40 : 0); g.fillStyle = `rgb(${v},${v - 7},${v - 22})`; g.fillRect(x, 0, 1, h); } }));
  const board = new THREE.MeshStandardMaterial({ map: kraft, roughness: 1 }), page = new THREE.MeshStandardMaterial({ map: edges, roughness: 1 });
  const box = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; block.add(b); };
  const t = 2.2, half = S / 2 - 0.7;
  for (const s of [-1, 1]) box(t, H - 1, W - 1, s * (half - t / 2), H / 2, -W / 2 - 0.4, board);
  box(2 * half, H - 1, t, 0, H / 2, -t / 2 - 0.7, board);
  box(2 * (half - t), H - 7, W - 7, 0, H / 2, -(W - 4) / 2 - 1, page);
}

// ---- bend the sheet: q1, q2 = how far the front and the back cover have folded (0–1), curl = the flat sheet's own spring
let zMin = 0, zMax = 0;
function bend(q1, q2, curl) {
  zMin = zMax = 0;
  for (const dir of [1, -1]) {
    const q = dir > 0 ? q1 : q2, mid = cols.findIndex((c) => c >= 0), lag = -62 * D * Math.sin(Math.PI * q) * (1 - 0.35 * q);
    let x = 0, z = 0, sPrev = 0;
    const ang = (s) => {
      const u = clamp((s - S / 2) / W, 0, 1);
      return q * 90 * D * ss(S / 2 - 3.2, S / 2 + 3.2, s) + lag * Math.pow(u, 1.35) - curl * u * u;
    };
    const put = (i, a) => { for (let r = 0; r < ROWS; r++) { const k = (i * ROWS + r) * 3; pos[k] = dir * x; pos[k + 1] = r * H; pos[k + 2] = z; nor[k] = dir * Math.sin(a); nor[k + 1] = 0; nor[k + 2] = Math.cos(a); } zMin = Math.min(zMin, z); zMax = Math.max(zMax, z); };
    for (let i = dir > 0 ? mid : mid - 1; i >= 0 && i <= N; i += dir) {
      const s = Math.abs(cols[i]), a = ang((s + sPrev) / 2); x += Math.cos(a) * (s - sPrev); z -= Math.sin(a) * (s - sPrev); sPrev = s; put(i, ang(s));
    }
  }
  geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
}

// ---- timeline: stand flat → tip face down → book lowers onto the spine → covers fold up → stand and turn
let p = 0, goal = 0, spin = 0, dragYaw = 0, dragEl = 0, dragging = false, hold = 0;
const DUR = 8.5, e = new THREE.Euler(0, 0, 0, 'YXZ'), v = new THREE.Vector3(), qt = new THREE.Quaternion();
function pose(p) {
  const down = ss(0.08, 0.28, p) * (1 - ss(0.74, 0.92, p)), q1 = ss(0.42, 0.62, p), q2 = ss(0.52, 0.73, p), land = ss(0.24, 0.44, p);
  bend(q1, q2, 0.34 * (1 - ss(0.1, 0.4, p)) + 0.02);
  block.visible = p > 0.2; block.position.z = -(1 - land) * 250; 
  block.traverse((m) => { if (m.material) { m.material.transparent = p < 0.34; m.material.opacity = ss(0.2, 0.3, p); } });
  const turn = ss(0.72, 1, p);
  e.set(90 * D * down, -52 * D * turn + spin + dragYaw * (0.3 + 0.7 * turn) + 0.16 * (1 - ss(0, 0.25, p)), 0); qt.setFromEuler(e);
  const cz = lerp(0, -W / 2, turn); let low = Infinity;   // rest on the table whatever the angle
  for (const y of [0, H]) for (const z of [zMin, zMax]) low = Math.min(low, v.set(0, y - H / 2, z - cz).applyQuaternion(qt).y);
  book.quaternion.copy(qt); book.position.copy(v.set(0, -H / 2, -cz).applyQuaternion(qt)); book.position.y += -low + 0.4;
  const el = (lerp(5, 44, down) + 9 * turn) * D + dragEl, mid = Math.sin(Math.PI * ss(0.7, 1, p)), dist = lerp(lerp(800, 1010, down), 860, turn) + 150 * mid, ty = lerp(138, 78, down) + 40 * mid;
  camera.position.set(0, ty + dist * Math.sin(el), dist * Math.cos(el)); camera.lookAt(0, ty, 0);
}
const FIT = 1.5;
function size() {
  const w = stage.clientWidth || innerWidth, h = stage.clientHeight || innerHeight; renderer.setSize(w, h); camera.aspect = w / h;
  camera.fov = camera.aspect < FIT ? 2 * Math.atan(Math.tan(14 * D) * FIT / camera.aspect) / D : 28; camera.updateProjectionMatrix();
}
size(); new ResizeObserver(() => { if (!stage.clientWidth) return; size(); renderer.render(scene, camera); }).observe(stage);

const label = () => { go.textContent = goal === 1 || (goal == null && p > 0.5) ? '攤開' : '包上'; };
let touched = false, wait = 0;
go.onclick = () => { touched = true; goal = goal === 1 || (goal == null && p > 0.5) ? 0 : 1; hold = 0; label(); };
slider.oninput = () => { touched = true; p = slider.value / 1000; goal = null; hold = 0; label(); };   // stays where it is put
let last = null;
stage.addEventListener('pointerdown', (ev) => { last = [ev.clientX, ev.clientY]; dragging = true; stage.setPointerCapture(ev.pointerId); });
stage.addEventListener('pointermove', (ev) => { if (!last) return; dragYaw += (ev.clientX - last[0]) * 0.008; dragEl = clamp(dragEl + (ev.clientY - last[1]) * 0.004, -0.25, 0.7); last = [ev.clientX, ev.clientY]; });
for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, () => { last = null; dragging = false; });

const clock = new THREE.Clock(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let raf = 0;
function step(dt) {
  if (goal != null && p !== goal) p = goal > p ? Math.min(goal, p + dt / DUR) : Math.max(goal, p - dt / (DUR * 0.75));
  if (p >= 1 && !dragging && !still) { hold += dt; spin -= dt * 0.32 * ss(1.2, 3, hold); }
  else if (p < 1) { const k = 1 - Math.exp(-dt * 3), near = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2)); spin = near(spin); dragYaw = near(dragYaw); spin -= spin * k; if (!dragging) { dragYaw -= dragYaw * k * 0.5; dragEl -= dragEl * k * 0.5; } }
  if (goal != null) slider.value = p * 1000;
  pose(p);
}
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (!touched && !goal && (wait += dt) > 0.9) { goal = 1; if (still) p = 1; label(); }   // wraps by itself the first time it is seen
  step(dt); renderer.render(scene, camera); raf = requestAnimationFrame(frame);
}
function reset() { p = goal = spin = dragYaw = dragEl = hold = wait = 0; touched = false; step(0); label(); renderer.render(scene, camera); }
reset();
return { renderer, reset, set(x) { touched = true; p = goal = x; step(0); renderer.render(scene, camera); }, get p() { return p; },
  start() { if (!raf) { clock.getDelta(); frame(); } }, stop() { cancelAnimationFrame(raf); raf = 0; }, paint() { renderer.render(scene, camera); } };
};
