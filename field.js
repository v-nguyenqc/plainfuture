/* The moving pictures: thousands of points that form a shape for each subject.
   Put <canvas data-shape="quantum"> in the page and call FIELD.mount(). "all" cycles through the four.
   Points move away from the pointer, and scatter and re-form on a press or tap. */
const FIELD = {};
{
const TAU = Math.PI * 2, R = (() => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
const on = (r, x = 0, y = 0, z = 0) => { const u = R() * 2 - 1, a = R() * TAU, k = Math.sqrt(1 - u * u); return [x + r * k * Math.cos(a), y + r * u, z + r * k * Math.sin(a)]; };
const tube = (a, b, r) => { const t = R(), w = R() * TAU, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [a[0] + dx * t - dy / l * r * Math.cos(w), a[1] + dy * t + dx / l * r * Math.cos(w), (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t + r * Math.sin(w)]; };
const pick = list => { let k = R() * list.reduce((s, x) => s + x[0], 0); for (const [w, f] of list) if ((k -= w) <= 0) return f(); return list[0][1](); };
const layers = [[-.85, [-.55, 0, .55]], [-.05, [-.75, -.25, .25, .75]], [.8, [-.35, .35]]].map(([x, ys], i) => ys.map((y, j) => [x, y, ((i + j) % 2 ? 1 : -1) * .22]));
const wires = layers.slice(1).flatMap((l, i) => l.flatMap(b => layers[i].map(a => [a, b])));
const any = a => a[R() * a.length | 0];
const SHAPES = {
  quantum: () => pick([[4, () => on(.5)], [1, () => on(.09)], [6, () => { const k = R() * 3 | 0, a = R() * TAU, t = k * Math.PI / 3 + .3, x = Math.cos(a) * 1.02, y = Math.sin(a) * .36, z = Math.sin(a) * .94; return [x * Math.cos(t) - y * Math.sin(t) + (R() - .5) * .02, x * Math.sin(t) + y * Math.cos(t) + (R() - .5) * .02, z]; }]]),
  cyber: () => pick([[6, () => { for (;;) { const x = (R() * 2 - 1) * .66, y = R() * .92 - .02; if (Math.hypot(x, y - .34) > .13 && !(Math.abs(x) < .06 && y > .34 && y < .66)) return [x, y, R() < .5 ? .24 : -.24]; } }],
    [2, () => { const v = R() < .5, s = R() < .5 ? 1 : -1; return v ? [s * .66, R() * .92 - .02, (R() * 2 - 1) * .24] : [(R() * 2 - 1) * .66, s > 0 ? .9 : -.02, (R() * 2 - 1) * .24]; }],
    [3, () => { const a = Math.PI + R() * Math.PI, w = R() * TAU, r = .4 + .09 * Math.cos(w); return [r * Math.cos(a), r * Math.sin(a) - .42, .09 * Math.sin(w)]; }], [1.6, () => { const s = R() < .5 ? .4 : -.4; return tube([s, -.42, 0], [s, -.02, 0], .09); }]]),
  ai: () => pick([[5, () => on(.105, ...any(layers.flat()))], [5, () => { const [a, b] = any(wires), t = R(); return a.map((v, i) => v + (b[i] - v) * t); }]]),
  robotics: () => pick([[2.4, () => { const a = R() * TAU, y = R(); return R() < .4 ? [-.35 + .42 * Math.sqrt(R()) * Math.cos(a), .72, .42 * Math.sin(a) * Math.sqrt(R())] : [-.35 + (.34 + y * .08) * Math.cos(a), .72 + y * .2, (.34 + y * .08) * Math.sin(a)]; }], [1.3, () => on(.17, -.35, .6)], [3, () => tube([-.35, .6], [-.62, -.38], .11)], [1.2, () => on(.16, -.62, -.38)], [3, () => tube([-.62, -.38], [.42, -.62], .09)], [1, () => on(.13, .42, -.62)], [.8, () => tube([.42, -.6], [.42, -.28], .045)], [.7, () => tube([.2, -.28], [.64, -.28], .035)], [.5, () => tube([.2, -.28], [.2, -.02], .035)], [.5, () => tube([.64, -.28], [.64, -.02], .035)], [1.2, () => on(.13, .42, .02)]]) };
const NAMES = Object.keys(SHAPES), cache = {};
const cloud = (name, n) => cache[name + n] ||= Array.from({length: n}, SHAPES[name]);
const HEX = {quantum: '#a98bff', cyber: '#45e0a0', ai: '#5fa8ff', robotics: '#ff9d4d'}, rgb = h => h.match(/\w\w/g).map(x => parseInt(x, 16)), COLOR = NAMES.map(n => rgb(HEX[n]));
// Each subject's second colour, the same as --d in style.css.
const TWO = {quantum: '#ff5fc8', cyber: '#d2f94a', ai: '#36f1ff', robotics: '#ff4a86'}, SECOND = NAMES.map(n => rgb(TWO[n]));
const calm = matchMedia('(prefers-reduced-motion:reduce)');
let live = [];
const seen = new IntersectionObserver(es => es.forEach(e => { const f = live.find(x => x.cv === e.target); if (f) f.on = e.isIntersecting; }));
FIELD.mount = root => {
  live = live.filter(f => f.cv.isConnected || (seen.unobserve(f.cv), false));
  for (const cv of root.querySelectorAll('canvas[data-shape]')) {
    if (live.some(f => f.cv === cv)) continue;
    const all = cv.dataset.shape === 'all', n = +cv.dataset.n || 1100, now = Math.max(0, NAMES.indexOf(cv.dataset.shape));
    live.push({cv, all, n, now, t0: -9e9, since: performance.now(), on: true, ctx: cv.getContext('2d'), tilt: [0, 0], at: null,
      pos: Float32Array.from(cloud(NAMES[now], n).flat()), from: null, off: new Float32Array(n * 2), vel: new Float32Array(n * 2), col: COLOR[now], col0: COLOR[now], two: SECOND[now], two0: SECOND[now]});
    seen.observe(cv);
  }
  live.forEach(f => paint(f, performance.now()));
};
// Changes a canvas to another subject's shape, starting from wherever its points are now.
FIELD.go = (cv, name) => {
  const f = live.find(x => x.cv === cv), i = NAMES.indexOf(name); if (!f || i === f.now) return;
  f.from = f.pos.slice(); f.col0 = f.col; f.two0 = f.two; f.now = i; f.t0 = f.since = performance.now();
  cv.parentElement.style.setProperty('--g', HEX[name]); cv.parentElement.style.setProperty('--h', TWO[name]);
  if (calm.matches) { f.t0 = -9e9; paint(f, performance.now()); }
};
function paint(f, t) {
  const {cv, ctx, n, pos, off, vel} = f, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
  const d = Math.min(2, devicePixelRatio || 1);
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
  if (f.all && !calm.matches && t - f.since > 6000) FIELD.go(cv, NAMES[(f.now + 1) % 4]);
  const B = cloud(NAMES[f.now], n), move = (t - f.t0) / 1700, mix = Math.min(1, Math.max(0, move));
  const fade = (a, b) => b.map((v, i) => Math.round(a[i] + (v - a[i]) * mix)); f.col = fade(f.col0, COLOR[f.now]); f.two = fade(f.two0, SECOND[f.now]);
  const spin = calm.matches ? .5 : t / 1000, turn = NAMES[f.now] === 'quantum' ? Math.sin(spin * .3) * 1.4 : Math.sin(spin * .5) * .55;
  f.turn = f.turn === undefined ? turn : f.turn + (turn - f.turn) * .06;
  const ry = f.turn + f.tilt[0] * .3, rx = .16 + f.tilt[1] * .2, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), S = Math.min(w, h) * .4;
  const bins = Array.from({length: 9}, () => []), reach = S * .5, hit = f.at && !calm.matches;
  for (let i = 0; i < n; i++) {
    const j = i * 3, o = i * 2, b = B[i]; let x = b[0], y = b[1], z = b[2];
    if (move < 1.4 && f.from) { let k = Math.min(1, Math.max(0, move * 1.5 - (i % 97) / 97 * .5)); k = k * k * (3 - 2 * k); const a = f.from, puff = 1 + Math.sin(k * Math.PI) * .35; x = (a[j] + (x - a[j]) * k) * puff; y = (a[j + 1] + (y - a[j + 1]) * k) * puff; z = (a[j + 2] + (z - a[j + 2]) * k) * puff; }
    pos[j] = x; pos[j + 1] = y; pos[j + 2] = z;
    const X = x * cy + z * sy, Z = z * cy - x * sy, Y = y * cx - Z * sx, D = Z * cx + y * sx, p = 3.2 / (3.2 - D), hx = w / 2 + X * S * p, hy = h / 2 + Y * S * p;
    if (hit) { const dx = hx + off[o] - f.at[0], dy = hy + off[o + 1] - f.at[1], q = Math.hypot(dx, dy) || 1; if (q < reach) { const push = (1 - q / reach) * S * .018 * (1 + (i % 7) / 7); vel[o] += dx / q * push; vel[o + 1] += dy / q * push; } }
    vel[o] = (vel[o] - off[o] * .022) * .87; vel[o + 1] = (vel[o + 1] - off[o + 1] * .022) * .87; off[o] += vel[o]; off[o + 1] += vel[o + 1];
    bins[Math.max(0, Math.min(2, Math.floor((D + 1) * 1.5))) + (i % 7 === 0 ? 3 : i % 5 < 2 ? 6 : 0)].push(hx + off[o], hy + off[o + 1], p);
  }
  const base = Math.max(1.35, S / 180);
  bins.forEach((b, k) => { ctx.globalAlpha = [.45, .78, 1][k % 3]; ctx.fillStyle = k < 3 ? `rgb(${f.col})` : k < 6 ? '#fff' : `rgb(${f.two})`; const s = base * [.85, 1.05, 1.35][k % 3]; for (let i = 0; i < b.length; i += 3) ctx.fillRect(b[i], b[i + 1], s * b[i + 2], s * b[i + 2]); });
}
// Draws a shape once, for the certificate.
FIELD.still = (ctx, name, x, y, S, n) => { cloud(name, n).forEach(([a, b, c], i) => { const X = a * .88 + c * .47, Z = c * .88 - a * .47, p = 3.2 / (3.2 - Z); ctx.globalAlpha = Math.min(1, Math.max(.35, .7 + Z * .4)); ctx.fillStyle = i % 7 === 0 ? '#fff' : i % 5 < 2 ? TWO[name] : HEX[name]; const s = S / 95 * p; ctx.fillRect(x + X * S * p, y + b * S * p, s, s); }); ctx.globalAlpha = 1; };
FIELD.color = name => HEX[name]; FIELD.second = name => TWO[name];
// Knocks every point outwards.
const burst = (f, s = 1) => { if (!calm.matches) for (let i = 0; i < f.n; i++) { const a = R() * TAU, v = Math.min(f.cv.clientWidth, f.cv.clientHeight) * (.01 + R() * .045) * s; f.vel[i * 2] += Math.cos(a) * v; f.vel[i * 2 + 1] += Math.sin(a) * v; } };
FIELD.hit = cv => live.filter(f => f.cv === cv).forEach(f => burst(f, 1.4));
let prev = 0;
const loop = t => { requestAnimationFrame(loop); if (calm.matches || t - prev < 15) return; prev = t; for (const f of live) if (f.on && f.cv.isConnected) paint(f, performance.now()); };
requestAnimationFrame(loop);
const track = e => { for (const f of live) { if (!f.on) continue; const r = f.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; f.tilt = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; f.at = x > 0 && y > 0 && x < r.width && y < r.height ? [x, y] : null; } };
const leave = () => live.forEach(f => { f.at = null; });
addEventListener('pointermove', track, {passive: true}); document.documentElement.addEventListener('pointerleave', leave); addEventListener('scroll', leave, {passive: true});
for (const s of ['pointerup', 'pointercancel']) addEventListener(s, e => e.pointerType !== 'mouse' && leave());
// A press sends every point flying; the springs in paint() bring them back.
addEventListener('pointerdown', e => { track(e); if (calm.matches) return; for (const f of live) if (f.on && f.at) burst(f); }, {passive: true});
addEventListener('resize', () => live.forEach(f => paint(f, performance.now())));
}
