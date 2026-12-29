/* Interactive demos. Each function fills the element it is given. */
const LABS = {};
{
const $ = (el, s) => el.querySelector(s);
const pct = x => Math.round(x * 100) + '%';
const bar = (name, v, text) => `<div class="bar"><span>${name}</span><i><b style="width:${(v * 100).toFixed(1)}%"></b></i><em>${text}</em></div>`;
const range = (id, label, min, max, step, val) => `<label class="range" for="${id}"><span>${label}</span><output id="${id}-v"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
// Turns a click on an SVG into the SVG's own coordinates.
const at = (svg, e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };

LABS.qubit = el => {
  let a = 1, b = 0, steps = [], note = 'The qubit starts at 0.', runs = null;
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 340" role="img" aria-label="The qubit state drawn as an arrow"></svg>
  <div><div class="btns"><button data-g="H">H: halfway</button><button data-g="X">X: swap 0 and 1</button><button data-g="Z">Z: flip sign of 1</button><button data-g="R">Turn by 15°</button></div>
  <p class="steps"></p><div class="bars"></div>
  <div class="btns"><button class="go" data-g="run">Run 100 times</button><button data-g="M">Measure once</button><button class="quiet" data-g="0">Start again</button></div><p class="note" aria-live="polite"></p></div></div>
  <p class="fine">This picture keeps to arrows on a flat circle. A full qubit state also has a direction in and out of the page.</p>`;
  const draw = () => {
    const x = 170 + 115 * a, y = 170 - 115 * b, t = Math.atan2(y - 170, x - 170);
    const h = d => `${x - 20 * Math.cos(t + d)},${y - 20 * Math.sin(t + d)}`;
    $(el, 'svg').innerHTML = `<circle cx="170" cy="170" r="115" fill="none" stroke="var(--line)" stroke-width="2"/>
    <path d="M40 170H300M170 40V300" stroke="var(--line)" stroke-width="2"/>
    <g fill="var(--ink)" font-size="19" font-weight="600" text-anchor="middle"><text x="318" y="177">0</text><text x="170" y="30">1</text><text x="19" y="177">−0</text><text x="170" y="325">−1</text></g>
    <path d="M170 170L${x} ${y}" stroke="var(--c)" stroke-width="7" stroke-linecap="round"/><path d="M${x} ${y}L${h(.5)} ${h(-.5)}Z" fill="var(--c)" stroke="var(--c)" stroke-width="5" stroke-linejoin="round"/><circle cx="170" cy="170" r="8" fill="var(--ink)"/>`;
    $(el, '.steps').textContent = 'Steps so far: ' + (steps.join(', ') || 'none');
    $(el, '.bars').innerHTML = runs ? bar('Read 0', runs / 100, runs + ' of 100') + bar('Read 1', 1 - runs / 100, 100 - runs + ' of 100') : bar('Chance of 0', a * a, pct(a * a)) + bar('Chance of 1', b * b, pct(b * b));
    $(el, '.note').textContent = note;
  };
  el.onclick = e => {
    const g = e.target.dataset.g; if (!g) return;
    const s = Math.SQRT1_2; runs = null; note = '';
    if (g === 'H') [a, b] = [s * (a + b), s * (a - b)];
    if (g === 'X') [a, b] = [b, a];
    if (g === 'Z') { b = -b; note = 'The odds stay the same after Z, but the arrow has moved. Press H to see the effect.'; }
    if (g === 'R') { const c = Math.cos(Math.PI / 12), d = Math.sin(Math.PI / 12); [a, b] = [a * c - b * d, a * d + b * c]; }
    if ('HXZR'.includes(g)) steps.push(g === 'R' ? '15°' : g);
    if (g === '0') { a = 1; b = 0; steps = []; note = 'The qubit is back at 0.'; }
    if (g === 'M') { const one = Math.random() < b * b; a = one ? 0 : 1; b = one ? 1 : 0; steps = ['measured ' + +one]; note = `You read ${+one}. The arrow now points there, so the next reading will agree.`; }
    if (g === 'run') { runs = 0; for (let i = 0; i < 100; i++) if (Math.random() >= b * b) runs++; note = 'Each run prepares a fresh qubit with the same steps and measures it once.'; }
    draw();
  };
  draw();
};

LABS.bell = el => {
  el.innerHTML = `<div class="btns"><button class="go" data-m="e">Measure 20 entangled pairs</button><button data-m="c">Toss 20 pairs of separate coins</button></div><div class="pairs"></div><p class="note" aria-live="polite"></p>`;
  const run = m => {
    const bit = () => +(Math.random() < .5);
    const rows = Array.from({length: 20}, () => { const x = bit(); return [x, m === 'e' ? x : bit()]; });
    const same = rows.filter(r => r[0] === r[1]).length;
    $(el, '.pairs').innerHTML = `<b>First</b><b>Second</b>` + rows.map(r => `<span class="${r[0] === r[1] ? 'same' : ''}"><i>${r[0]}</i><i>${r[1]}</i></span>`).join('');
    $(el, '.note').textContent = `${m === 'e' ? 'Entangled pairs' : 'Separate coins'}: ${same} of 20 pairs match. The first of each pair gave 1 in ${rows.filter(r => r[0]).length} of 20 tries, much like a coin.`;
  };
  el.onclick = e => e.target.dataset.m && run(e.target.dataset.m);
  run('e');
};

LABS.password = el => {
  el.innerHTML = `<div class="split even"><div>${range('pw-len', 'Length in characters', 4, 24, 1, 8)}
  <fieldset><legend>Made from random</legend>${[['low', 'Lower-case letters', 26, 1], ['up', 'Capitals', 26, 0], ['num', 'Numbers', 10, 1], ['sym', 'Symbols', 33, 0]].map(([i, n, c, on]) => `<label class="check" for="pw-${i}"><input type="checkbox" id="pw-${i}" value="${c}" ${on ? 'checked' : ''}>${n}</label>`).join('')}</fieldset>
  <label class="sel" for="pw-rate">How the attacker guesses<select id="pw-rate"><option value="0.03">On the sign-in page, slowed down (100 an hour)</option><option value="1e5">Stolen passwords, stored well (100,000 a second)</option><option value="1e11" selected>Stolen passwords, stored badly (100 billion a second)</option></select></label></div>
  <div class="big"><p>Average time to guess it</p><strong aria-live="polite"></strong><p class="note"></p></div></div>
  <p class="fine">Guessing speeds are round example figures. The times apply only to random passwords. A name, a date or a common word falls much faster, and a leaked password falls at once.</p>`;
  const say = s => {
    if (s < 1) return 'Under a second';
    for (const [n, u] of [[60, 'second'], [60, 'minute'], [24, 'hour'], [365, 'day']]) { if (s < n) { const r = Math.round(s); return `${r} ${u}${r === 1 ? '' : 's'}`; } s /= n; }
    if (s > 1.38e10) return 'Longer than the age of the universe';
    for (const [n, u] of [[1e9, 'billion'], [1e6, 'million'], [1e3, 'thousand']]) if (s >= n) return `${Math.round(s / n)} ${u} years`;
    const r = Math.round(s); return `${r} year${r === 1 ? '' : 's'}`;
  };
  el.oninput = () => {
    const n = +$(el, '#pw-len').value, set = [...el.querySelectorAll('[type=checkbox]:checked')].reduce((s, c) => s + +c.value, 0);
    $(el, '#pw-len-v').textContent = n;
    $(el, 'strong').textContent = set ? say(set ** n / 2 / +$(el, '#pw-rate').value) : 'Choose at least one kind';
    $(el, '.note').textContent = set ? `Each extra character makes this ${set} times harder.` : '';
  };
  el.oninput();
};

LABS.phish = el => {
  const signs = {
    from: ['The sender\'s address', 'The name says Parcelway, but the address ends in a different name.'],
    urgent: ['Pressure to act fast', 'A short deadline is there to stop you from thinking.'],
    greet: ['No name', 'A vague greeting is a small clue. Real companies use one at times, but it adds to the picture.'],
    link: ['A link that does not match', 'The text shows one address and the link goes to another. On a computer, point at a link to see where it goes.'],
    ask: ['A request for a sign-in code', 'Nobody honest needs your code. It is the last lock on your account.'] };
  const found = new Set();
  el.innerHTML = `<div class="mail"><p><b>From:</b> Parcelway Delivery <button data-s="from">&lt;support@parcelway-help.example&gt;</button></p><p><b>Subject:</b> <button data-s="">Your parcel is waiting</button></p><hr>
  <p><button data-s="greet">Dear customer,</button></p><p><button data-s="">We tried to deliver your parcel today.</button> <button data-s="urgent">Pay the $1.45 fee within 2 hours or it will be destroyed.</button></p>
  <p><button data-s="link">www.parcelway.example/pay<small>goes to: pw-redelivery.example/x7</small></button></p><p><button data-s="ask">Then reply with the 6-digit code your bank sends you.</button></p><p><button data-s="">Parcelway customer care</button></p></div>
  <p class="note" aria-live="polite">0 of 5 found.</p><ul class="found"></ul><button class="quiet" data-all>Show me the rest</button><p class="fine">Parcelway is made up for this exercise.</p>`;
  const show = msg => {
    el.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('hit', found.has(b.dataset.s)));
    $(el, '.found').innerHTML = [...found].map(k => `<li><b>${signs[k][0]}.</b> ${signs[k][1]}</li>`).join('');
    $(el, '.note').textContent = `${msg}${found.size} of 5 found.`;
    $(el, '[data-all]').hidden = found.size === 5;
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if ('all' in b.dataset) { Object.keys(signs).forEach(k => found.add(k)); return show('All shown. '); }
    if (b.dataset.s) { found.add(b.dataset.s); show(found.size === 5 ? 'You found them all. ' : 'Good catch. '); } else show('That part looks normal. ');
  };
};

LABS.cipher = el => {
  const shift = (t, n) => t.toUpperCase().replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65));
  el.innerHTML = `<label class="sel" for="ci-text">Your message<input type="text" id="ci-text" maxlength="40" value="Meet me at noon" autocomplete="off"></label>${range('ci-key', 'Key: letters to shift', 1, 25, 1, 7)}
  <p class="cipher" aria-live="polite"></p><button class="go">Try all 25 keys</button><ol class="keys" hidden></ol>`;
  const out = () => {
    const k = +$(el, '#ci-key').value, c = shift($(el, '#ci-text').value, k);
    $(el, '#ci-key-v').textContent = k; $(el, '.cipher').textContent = c || 'Type a message above';
    const ol = $(el, 'ol'); ol.textContent = '';
    for (let i = 1; i < 26; i++) { const li = document.createElement('li'); li.textContent = shift(c, -i); if (i === k) li.className = 'hit'; ol.append(li); }
  };
  el.oninput = out;
  $(el, '.go').onclick = e => { const ol = $(el, 'ol'); ol.hidden = !ol.hidden; e.target.textContent = ol.hidden ? 'Try all 25 keys' : 'Hide the keys'; };
  out();
};

LABS.neuron = el => {
  const first = [[.18,.3,0],[.28,.42,0],[.22,.6,0],[.38,.25,0],[.35,.55,0],[.45,.38,0],[.62,.68,1],[.72,.55,1],[.8,.75,1],[.68,.82,1],[.86,.6,1],[.55,.8,1]];
  let pts, w, n, kind = 1, timer;
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 340" class="tap" role="img" aria-label="Apples and lemons placed by color and length, with the model's dividing line"></svg>
  <div><div class="btns"><button class="go" data-t="50">Train 50 steps</button><button data-t="1">Train 1 step</button><button class="quiet" data-t="0">Start again</button></div>
  <div class="bars"></div><p class="note" aria-live="polite"></p>
  <fieldset><legend>Select the chart to add</legend><label class="check" for="nn-a"><input type="radio" name="nn" id="nn-a" value="0">An apple</label><label class="check" for="nn-l"><input type="radio" name="nn" id="nn-l" value="1" checked>A lemon</label><button data-t="add">Add one in a random place</button></fieldset></div></div>
  <p class="fine">The fruit measurements are invented for this demo.</p>`;
  const p = (x, y) => 1 / (1 + Math.exp(-(w[0] * (x - .5) + w[1] * (y - .5) + w[2])));
  const reset = () => { pts = first.map(q => [...q]); w = [2, -3, .3]; n = 0; };
  const step = () => { const g = [0, 0, 0]; for (const [x, y, c] of pts) { const d = p(x, y) - c; g[0] += d * (x - .5); g[1] += d * (y - .5); g[2] += d; } w = w.map((v, i) => v - 1.5 * g[i] / pts.length * (i < 2 ? 4 : 1)); n++; };
  const draw = () => {
    let cells = ''; for (let i = 0; i < 20; i++) for (let j = 0; j < 20; j++) if (p((i + .5) / 20, (j + .5) / 20) > .5) cells += `M${i * 17} ${340 - (j + 1) * 17}h17v17h-17z`;
    $(el, 'svg').innerHTML = `<rect width="340" height="340" fill="var(--apple)"/><path d="${cells}" fill="var(--lemon)"/>` + pts.map(([x, y, c]) => { const X = x * 340, Y = 340 - y * 340; return c
      ? `<g transform="translate(${X} ${Y}) rotate(-25)"><path d="M-17 0Q-12 -11 0 -11T17 0Q12 11 0 11T-17 0Z" fill="#ffc21a" stroke="#1b1a22" stroke-width="2"/></g>`
      : `<g transform="translate(${X} ${Y})"><path d="M0 -7C-14 -14 -16 11 -4 12Q0 10 4 12C16 11 14 -14 0 -7Z" fill="#d9381e" stroke="#1b1a22" stroke-width="2"/><path d="M0 -7Q1 -13 5 -15" fill="none" stroke="#1b1a22" stroke-width="2.5"/></g>`; }).join('') +
      `<g fill="#fff" font-size="15" font-weight="600"><text x="332" y="331" text-anchor="end">more yellow →</text><text x="-10" y="20" transform="rotate(-90)" text-anchor="end">longer →</text></g>`;
    const ok = pts.filter(([x, y, c]) => (p(x, y) > .5) === !!c).length, loss = -pts.reduce((s, [x, y, c]) => s + Math.log(Math.max(1e-9, c ? p(x, y) : 1 - p(x, y))), 0) / pts.length;
    $(el, '.bars').innerHTML = bar('Correct', ok / pts.length, `${ok} of ${pts.length}`) + bar('Loss', Math.min(1, loss / 1.5), loss.toFixed(2));
    $(el, '.note').textContent = n ? `${n} training step${n > 1 ? 's' : ''} done. The red area is where the model says apple.` : 'The model has not been trained, so its line is in the wrong place.';
  };
  const add = (x, y) => { pts.push([x, y, +el.querySelector('[name=nn]:checked').value]); draw(); };
  $(el, 'svg').onclick = e => { const [x, y] = at($(el, 'svg'), e); add(x / 340, 1 - y / 340); };
  el.addEventListener('click', e => {
    const t = e.target.dataset.t; if (t === undefined) return; clearInterval(timer);
    if (t === 'add') return add(.1 + Math.random() * .8, .1 + Math.random() * .8);
    if (t === '0') { reset(); return draw(); }
    if (t === '1' || matchMedia('(prefers-reduced-motion:reduce)').matches) { for (let i = 0; i < +t; i++) step(); return draw(); }
    let left = 25; timer = setInterval(() => { if (!left-- || !el.isConnected) return clearInterval(timer); step(); step(); draw(); }, 30);
  });
  reset(); draw();
};

LABS.words = el => {
  const words = [['cup', 3.2], ['box', 2.9], ['ball', 2.3], ['phone', 1.4], ['guitar', .4], ['moon', -1.2]];
  let picks = [];
  el.innerHTML = `<p class="cipher">The robot picked up the …</p>${range('lm-t', 'Temperature', .2, 2.5, .1, 1)}<div class="bars"></div><div class="btns"><button class="go">Pick the next word</button><button class="quiet" data-c>Clear</button></div><p class="note" aria-live="polite"></p><p class="fine">A real model scores many thousands of tokens. These six scores are made up to show the idea.</p>`;
  const probs = () => { const T = +$(el, '#lm-t').value, e = words.map(v => Math.exp(v[1] / T)), s = e.reduce((x, y) => x + y); return e.map(v => v / s); };
  const draw = () => { $(el, '#lm-t-v').textContent = (+$(el, '#lm-t').value).toFixed(1); $(el, '.bars').innerHTML = probs().map((v, i) => bar(words[i][0], v, v < .01 ? 'under 1%' : pct(v))).join(''); $(el, '.note').textContent = picks.length ? 'Picked: ' + picks.join(', ') : 'Nothing picked yet.'; };
  el.oninput = draw;
  el.onclick = e => {
    if (e.target.matches('.go')) { let r = Math.random(), i = 0; const p = probs(); while (i < p.length - 1 && (r -= p[i]) > 0) i++; picks = [...picks, words[i][0]].slice(-12); draw(); }
    if (e.target.matches('[data-c]')) { picks = []; draw(); }
  };
  draw();
};

LABS.arm = el => {
  const A = 130, B = 105, ox = 170, oy = 290; let tx = 265, ty = 150, up = 1, down = false;
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 340" class="tap drag" role="img" aria-label="A two-joint robot arm reaching for a cup"></svg><div><p>Drag the cup, or use the sliders.</p>${range('arm-x', 'Cup: left to right', 20, 320, 1, tx)}${range('arm-y', 'Cup: height', 0, 250, 1, oy - ty)}<div class="btns"><button class="go">Swap the elbow</button></div><div class="nums"></div><p class="note" aria-live="polite"></p></div></div>`;
  const svg = $(el, 'svg');
  const draw = () => {
    const dx = tx - ox, dy = oy - ty, d = Math.hypot(dx, dy) || 1, r = Math.max(A - B + .01, Math.min(A + B - .01, d)), ok = Math.abs(r - d) < .5;
    const base = Math.atan2(dy, dx), s = Math.acos((A * A + r * r - B * B) / (2 * A * r)) * up, t = base + s;
    const ex = ox + A * Math.cos(t), ey = oy - A * Math.sin(t), hx = ox + r * Math.cos(base), hy = oy - r * Math.sin(base);
    const elbow = Math.acos((A * A + B * B - r * r) / (2 * A * B)) * 180 / Math.PI, g = Math.atan2(hy - ey, hx - ex) * 180 / Math.PI;
    svg.innerHTML = `<rect width="340" height="340" fill="#0c1020"/><circle cx="${ox}" cy="${oy}" r="${A + B}" fill="#161d33" stroke="#4a5880" stroke-width="2" stroke-dasharray="5 6"/><circle cx="${ox}" cy="${oy}" r="${A - B}" fill="#0c1020"/><rect y="312" width="340" height="28" fill="#2a3457"/>
    <path d="M${tx - 13} ${ty - 14}h26l-4 28h-18z" fill="#e6ebff" stroke="#0c1020" stroke-width="2.5" stroke-linejoin="round"/><path d="M${tx + 12} ${ty - 8}q12 1 8 10q-3 6 -10 5" fill="none" stroke="#e6ebff" stroke-width="4"/>
    <path d="M${ox - 34} 313l10-30h48l10 30z" fill="#5b6a99" stroke="#0c1020" stroke-width="2.5"/>
    ${[['#0c1020', 27], ['#ff9d4d', 22]].map(([c, wd]) => `<path d="M${ox} ${oy}L${ex} ${ey}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`).join('')}${[['#0c1020', 21], ['#ff9d4d', 16]].map(([c, wd]) => `<path d="M${ex} ${ey}L${hx} ${hy}" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/>`).join('')}
    <g transform="translate(${hx} ${hy}) rotate(${g})"><path d="M0 -17h20M0 17h20M0 -17v34" fill="none" stroke="#e6ebff" stroke-width="6" stroke-linecap="round"/></g>
    <circle cx="${ox}" cy="${oy}" r="8" fill="#fff" stroke="#0c1020" stroke-width="3"/><circle cx="${ex}" cy="${ey}" r="7" fill="#fff" stroke="#0c1020" stroke-width="3"/>`;
    $(el, '#arm-x').value = tx; $(el, '#arm-y').value = oy - ty; $(el, '#arm-x-v').textContent = Math.round(tx - ox); $(el, '#arm-y-v').textContent = Math.round(dy);
    $(el, '.nums').innerHTML = `<p><b>${Math.round(t * 180 / Math.PI)}°</b> shoulder</p><p><b>${Math.round(elbow)}°</b> elbow</p>`;
    $(el, '.note').textContent = ok ? 'The hand is on the cup.' : d > r ? 'Out of reach. No set of angles works, so the arm stretches as far as it can.' : 'Too close. The arm cannot fold up small enough.';
  };
  const move = e => { const [x, y] = at(svg, e); tx = Math.max(20, Math.min(320, x)); ty = Math.max(40, Math.min(oy, y)); draw(); };
  svg.onpointerdown = e => { down = true; svg.setPointerCapture(e.pointerId); move(e); };
  svg.onpointermove = e => down && move(e); svg.onpointerup = svg.onpointercancel = () => { down = false; };
  $(el, '#arm-x').oninput = e => { tx = +e.target.value; draw(); }; $(el, '#arm-y').oninput = e => { ty = oy - e.target.value; draw(); };
  $(el, '.go').onclick = () => { up = -up; draw(); };
  draw();
};

LABS.control = el => {
  el.innerHTML = `<div class="split even"><div>${range('pd-p', 'Push (proportional)', .5, 12, .5, 8)}${range('pd-d', 'Brake (derivative)', 0, 8, .5, .5)}</div><div class="nums"></div></div><svg class="plot" height="230" role="img" aria-label="The cart's position over ten seconds compared with the mark"></svg><p class="note" aria-live="polite"></p><p class="fine">A simple simulation: a one-kilogram cart with a little rolling friction and a motor of limited strength.</p>`;
  const svg = $(el, 'svg');
  const draw = () => {
    const P = +$(el, '#pd-p').value, D = +$(el, '#pd-d').value; $(el, '#pd-p-v').textContent = P; $(el, '#pd-d-v').textContent = D;
    let x = 0, v = 0, top = 0, settle = 0; const path = [], dt = .01;
    for (let i = 0; i <= 1000; i++) { if (i % 5 === 0) path.push([i * dt, x]); top = Math.max(top, x); if (Math.abs(x - 1) > .03) settle = i * dt; v += (Math.max(-8, Math.min(8, P * (1 - x) - D * v)) - .3 * v) * dt; x += v * dt; }
    const W = svg.clientWidth || 320, H = 230, X = t => 8 + t / 10 * (W - 16), Y = p => H - 30 - p / 2 * (H - 46);
    svg.innerHTML = `<path d="M8 ${Y(0)}H${W - 8}" stroke="var(--line)" stroke-width="2"/><path d="M8 ${Y(1)}H${W - 8}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 6"/><path d="M${path.map(([t, p]) => X(t).toFixed(1) + ' ' + Y(p).toFixed(1)).join('L')}" fill="none" stroke="var(--c)" stroke-width="4" stroke-linejoin="round"/>
    <g fill="var(--ink)" font-size="14"><text x="${W - 8}" y="16" text-anchor="end">dashed line: the mark</text><text x="8" y="${H - 8}">start</text><text x="${W - 8}" y="${H - 8}" text-anchor="end">10 seconds</text></g>`;
    const over = Math.max(0, top - 1), done = settle < 9.9;
    $(el, '.nums').innerHTML = `<p><b>${done ? settle.toFixed(1) + ' s' : 'Over 10 s'}</b> to settle</p><p><b>${Math.round(over * 100)}%</b> overshoot</p>`;
    $(el, '.note').textContent = over > .05 ? 'The cart shoots past the mark. Add some brake.' : !done || settle > 3 ? 'It gets there, but slowly. Try more push or less brake.' : 'Quick and clean. That is a well-tuned controller.';
  };
  el.oninput = draw;
  const ro = new ResizeObserver(draw); ro.observe(svg);
};

/* ---- Demos added for the lessons that had only a picture ---- */
const pc1 = x => (x * 100 < .1 && x > 0 ? 'under 0.1%' : (x * 100).toFixed(x < .1 ? 1 : 0) + '%');

// quantum-measurement: find a hidden angle from single readings.
LABS.hidden = el => {
  let p, state, ones, runs, same, shown;
  el.innerHTML = `<div class="split even"><div><p>A machine makes qubits that all have the same hidden angle. Your job is to work out its chance of reading 1.</p>
  <div class="btns"><button class="go" data-a="1">Measure a fresh qubit</button><button data-a="50">Measure 50 fresh ones</button><button data-a="same">Measure the last one again</button></div><p class="note" aria-live="polite"></p></div>
  <div><div class="bars"></div>${range('hq-g', 'Your guess for the chance of 1', 0, 100, 1, 50)}<div class="btns"><button data-a="check">Check my guess</button><button class="quiet" data-a="new">New hidden angle</button></div><p class="note" data-r aria-live="polite"></p></div></div>`;
  const draw = msg => { $(el, '.note').textContent = msg; $(el, '.bars').innerHTML = bar('Read 1', runs ? ones / runs : 0, runs ? `${ones} of ${runs}` : 'none yet'); $(el, '#hq-g-v').textContent = $(el, '#hq-g').value + '%'; };
  const fresh = () => { p = .1 + Math.random() * .8; state = null; ones = runs = same = 0; $(el, '[data-r]').textContent = ''; draw('Nothing measured yet.'); };
  const read = () => { state = +(Math.random() < p); ones += state; runs++; same = 1; };
  el.oninput = () => draw($(el, '.note').textContent);
  el.onclick = e => {
    const a = e.target.dataset.a; if (!a) return;
    if (a === 'new') return fresh();
    if (a === '1') { read(); draw(`You read ${state}. That is one clue, and this qubit has nothing more to tell you.`); }
    if (a === '50') { for (let i = 0; i < 50; i++) read(); draw('Fifty fresh qubits, fifty clues. The pattern is what matters.'); }
    if (a === 'same') draw(state === null ? 'Measure a fresh qubit first.' : `You read ${state} again, for time number ${++same}. The angle was lost at the first reading, so repeats teach you nothing.`);
    if (a === 'check') { const g = +$(el, '#hq-g').value, r = Math.round(p * 100), d = Math.abs(g - r); $(el, '[data-r]').textContent = `The hidden chance was ${r}%. You were ${d} point${d === 1 ? '' : 's'} away. ${d <= 7 ? 'Very close.' : runs < 100 ? 'More fresh qubits would help.' : 'Try matching the bar more closely.'}`; }
  };
  fresh();
};

// quantum-algorithms: Grover's search over eight boxes.
LABS.grover = el => {
  let win = 5, amp, rounds, half, found;
  el.innerHTML = `<p>One of eight boxes holds the prize. Choose which one, then run the search and watch the arrows. The quantum computer can recognize the prize, but it does not know where it is.</p><div class="waves" role="group" aria-label="Choose the box with the prize"></div>
  <div class="btns"><button class="go" data-a="step"></button><button data-a="open">Measure</button><button class="quiet" data-a="reset">Start again</button></div><p class="note" aria-live="polite"></p><p class="fine">Opening boxes one by one takes 4.5 tries on average. The bar shows the amplitude, and the number is the chance of reading that box.</p>`;
  const draw = msg => {
    $(el, '.waves').innerHTML = amp.map((a, i) => `<button data-b="${i}" class="${i === win ? 'win' : ''}${i === found ? ' open' : ''}" aria-label="Box ${i + 1}${i === win ? ', holds the prize' : ''}, chance ${pct(a * a)}"><i><b style="height:${Math.abs(a) * 50}%;${a < 0 ? 'top:50%' : 'bottom:50%'}"></b></i><span>${pct(a * a)}</span><em>${i + 1}</em></button>`).join('');
    $(el, '[data-a=step]').textContent = half ? 'Step 2: mirror around the average' : 'Step 1: flip the prize'; $(el, '.note').textContent = msg;
  };
  const reset = msg => { amp = Array(8).fill(Math.sqrt(1 / 8)); rounds = 0; half = false; found = -1; draw(msg || `The prize is in box ${win + 1}. Every box starts with the same small amplitude.`); };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.b) { win = +b.dataset.b; reset(); return $(el, `[data-b="${win}"]`).focus(); }
    if (b.dataset.a === 'reset') return reset();
    if (b.dataset.a === 'open') { let r = Math.random(), i = 0; while (i < 7 && (r -= amp[i] ** 2) > 0) i++; found = i; const right = i === win; amp = amp.map((_, k) => +(k === i)); half = false; rounds = 0; return draw(`You read box ${i + 1}. ${right ? 'That is the prize.' : 'No prize there.'} Measuring ended the search, so start again to have another go.`); }
    if (found >= 0) return reset();
    if (!half) { amp[win] *= -1; half = true; return draw('The prize now points down. The chances have not changed yet, so measuring now would not help.'); }
    const m = amp.reduce((x, y) => x + y) / 8; amp = amp.map(a => 2 * m - a); half = false; rounds++;
    draw(rounds === 1 ? 'Wrong answers shrank and the right one grew. One more round will help.' : rounds === 2 ? `Two rounds, and the prize has a ${pct(amp[win] ** 2)} chance. This is the best moment to measure.` : 'Too many rounds. The wave has swung past its peak, so the timing matters.');
  };
  reset();
};

// quantum-today: many unreliable qubits voting.
LABS.repair = el => {
  let grid = [], sums;
  el.innerHTML = `<div class="split even"><div>${range('qe-p', 'Chance that each qubit goes wrong', 1, 60, 1, 10)}<label class="sel" for="qe-n">Qubits working together<select id="qe-n"><option>3</option><option selected>5</option><option>7</option><option>15</option></select></label><button class="go">Run 1,000 times</button></div><div><p>One run, up close</p><div class="dots"></div><p class="note" aria-live="polite"></p><div class="bars"></div></div></div><p class="fine">This uses a simple majority vote. Real error correction also handles a second kind of error, and it spots mistakes without reading the data itself.</p>`;
  const run = () => {
    const p = +$(el, '#qe-p').value / 100, n = +$(el, '#qe-n').value; $(el, '#qe-p-v').textContent = pct(p);
    let one = 0, all = 0; for (let k = 0; k < 1000; k++) { grid = Array.from({length: n}, () => Math.random() < p); one += grid[0]; all += grid.filter(Boolean).length > n / 2; }
    const bad = grid.filter(Boolean).length;
    $(el, '.dots').innerHTML = grid.map(b => `<i class="${b ? 'bad' : ''}">${b ? '✕' : '✓'}</i>`).join('');
    $(el, '.note').textContent = `${bad} of ${n} went wrong, so the group ${bad > n / 2 ? 'was outvoted and failed' : 'still got it right'}.`;
    $(el, '.bars').innerHTML = `<p>Failures in 1,000 runs</p>` + bar('One alone', one / 1000, one) + bar('The group', all / 1000, all) + (p > .5 ? '<p>Above 50%, a group makes things worse. Error correction works only when the parts are already fairly good.</p>' : '');
  };
  el.oninput = run; $(el, '.go').onclick = run; run();
};

// cyber-thinking: three evenings, four threats.
LABS.defend = el => {
  const does = [['unique', 'Give email its own strong password'], ['two', 'Turn on two-step sign-in for email'], ['lock', 'Set a screen lock on the phone'], ['backup', 'Make a backup and unplug it'], ['call', 'Agree to phone before paying a changed bank account'], ['Wi-Fi', 'Hide the name of the home Wi-Fi'], ['month', 'Change every password each month']];
  const hits = [['A leaked password is tried on the email account', ['unique', 'two'], 'The attacker resets every other account from the inbox.'], ['Ransomware locks the family photos', ['backup'], 'The photos are gone, and paying might not bring them back.'], ['A fake invoice arrives with new bank details', ['call'], 'The money goes to a criminal.'], ['The phone is left on a train', ['lock'], 'Whoever finds it can open the email app.']];
  const picked = new Set(['Wi-Fi']);
  el.innerHTML = `<div class="split even"><div><fieldset class="stack"><legend>Sam has three free evenings. Choose three jobs.</legend>${does.map(([k, t]) => `<label class="check" for="df-${k}"><input type="checkbox" id="df-${k}" value="${k}">${t}</label>`).join('')}</fieldset><p class="note" aria-live="polite"></p><button class="go">See what happens this year</button></div><div aria-live="polite" data-out></div></div>`;
  const out = $(el, '[data-out]'), list = () => [...el.querySelectorAll('input:checked')].map(i => i.value);
  const draw = () => { const n = list().length; el.querySelectorAll('input').forEach(i => { i.disabled = n >= 3 && !i.checked; }); $(el, '.note').textContent = n === 3 ? 'All three evenings used.' : `${3 - n} evening${n === 2 ? '' : 's'} left.`; out.innerHTML = `<p>Four things will happen to Sam:</p><ul class="found">${hits.map(h => `<li>${h[0]}.</li>`).join('')}</ul>`; };
  el.oninput = draw;
  $(el, '.go').onclick = () => { const l = list(), ok = hits.map(h => h[1].some(k => l.includes(k))), n = ok.filter(Boolean).length;
    out.innerHTML = `<ul class="verdict">${hits.map((h, i) => `<li class="${ok[i] ? 'ok' : 'no'}"><b>${h[0]}</b>${ok[i] ? 'Stopped.' : h[2]}</li>`).join('')}</ul><p>${n === 3 ? 'Three of four is the best that three evenings can do. You chose what to leave until later, and that is threat modeling.' : `${n} of 4 stopped. ${l.includes('Wi-Fi') || l.includes('month') ? 'Hiding the Wi-Fi name and changing passwords on a schedule sound safe, but they stopped nothing here.' : l.includes('unique') && l.includes('two') ? 'Two layers on email is a good habit, but here it left another risk open.' : 'Try using all three evenings.'}`}</p>`; };
  draw();
};

// cyber-incident: a bad evening, one decision at a time.
LABS.incident = el => {
  const steps = [
    ['8:05 pm. Your phone says someone signed in to your email from a city you have never visited.', [['Click the link in the alert', 0, 'The alert itself could be fake. Open the email app or type the address yourself.'], ['Open your email account the usual way and change the password', 1, 'Right. You went there yourself, from a device you trust.'], ['Wait and see if anything happens', 0, 'Every minute lets them reset more of your accounts.']]],
    ['8:10 pm. The password is changed. What next?', [['Sign out every other device', 1, 'Yes. Otherwise the attacker may still be signed in.'], ['Delete all your emails', 0, 'That destroys evidence and does not remove the attacker.'], ['Reply to the attacker', 0, 'It tells them the account matters to you, and gains nothing.']]],
    ['8:15 pm. Something still feels wrong. Where do you look?', [['The spam folder', 0, 'It is worth a look later, but it will not let them back in.'], ['Forwarding rules and recovery details', 1, 'You find a rule copying your mail to a stranger. You delete it.'], ['The color theme', 0, 'That one is harmless.']]],
    ['8:25 pm. You see that your shopping account used the same password, and there is an order you did not make.', [['Change that password, then call your bank on the number on your card', 1, 'Good. You closed the second door and moved fast on the money.'], ['Search online for the bank\'s phone number and call the first result', 0, 'Fake support numbers appear in search results. Use the number on your card.'], ['Cancel your internet connection', 0, 'The attacker is not in your house. The account is what needs fixing.']]],
    ['9:00 pm. It is under control. What stops this happening again?', [['A promise to be more careful', 0, 'Good intentions fail on busy days. Set up something that works without you.'], ['Two-step sign-in and a different password for every site', 1, 'Yes. A leaked password alone will not be enough next time.'], ['A new email address', 0, 'The new one would have the same weakness.']]]];
  let at = 0, slips = 0, tried = [];
  const draw = say => {
    if (at === steps.length) { el.innerHTML = `<p class="cipher">Handled in under an hour.</p><p class="note">${slips ? `You took ${slips} wrong turn${slips > 1 ? 's' : ''}. Better here than on the night.` : 'No wrong turns.'}</p><p>The order is worth remembering: password, other devices, hidden rules, money, then prevention.</p><button data-again>Play it again</button>`; return; }
    const [q, o] = steps[at], ok = tried.some(i => o[i][1]);
    el.innerHTML = `<p class="fine" style="margin:0 0 10px">Decision ${at + 1} of ${steps.length}</p><p class="cipher">${q}</p><div class="opts">${o.map((x, i) => `<button data-i="${i}" class="${tried.includes(i) ? (x[1] ? 'right' : 'wrong') : ''}" ${ok || tried.includes(i) ? 'disabled' : ''}>${x[0]}</button>`).join('')}</div><p class="note" aria-live="polite">${say || ''}</p>${ok ? '<button class="go" data-next>Continue</button>' : ''}`;
  };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if ('again' in b.dataset) { at = slips = 0; tried = []; draw(); } else if ('next' in b.dataset) { at++; tried = []; draw(); $(el, 'button')?.focus({preventScroll: true}); }
    else { const i = +b.dataset.i, o = steps[at][1][i]; tried.push(i); if (!o[1]) slips++; draw(o[2]); $(el, '[data-next]')?.focus({preventScroll: true}); } };
  draw();
};

// ai-networks: a real network with one hidden layer, trained on a ring of points.
LABS.layers = el => {
  let H, w, m, v, n, timer, train, test;
  const make = k => Array.from({length: k}, (_, i) => { const inside = i % 2, r = inside ? Math.sqrt(Math.random()) * .42 : .62 + Math.random() * .34, a = Math.random() * 6.283; return [r * Math.cos(a), r * Math.sin(a), inside]; });
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 340" role="img" aria-label="Dots inside and outside a ring, with the area the network has learned"></svg><div><p>The network has to learn that filled dots belong in the middle and empty ones outside.</p>${range('nl-h', 'Neurons in the middle layer', 1, 8, 1, 1)}<div class="btns"><button class="go">Train</button><button class="quiet" data-new>New examples</button></div><div class="bars"></div><p class="note" aria-live="polite"></p></div></div>`;
  const init = () => { clearInterval(timer); H = +$(el, '#nl-h').value; w = Array.from({length: H * 4 + 1}, () => (Math.random() - .5) * 2); m = w.map(() => 0); v = w.map(() => 0); n = 0; };
  const f = (x, y) => { let s = w[H * 4]; for (let i = 0; i < H; i++) s += w[H * 3 + i] * Math.tanh(3 * (w[i * 3] * x + w[i * 3 + 1] * y + w[i * 3 + 2])); return 1 / (1 + Math.exp(-s)); };
  const step = () => { const g = w.map(() => 0); for (const [x, y, c] of train) { const h = []; for (let i = 0; i < H; i++) h.push(Math.tanh(3 * (w[i * 3] * x + w[i * 3 + 1] * y + w[i * 3 + 2]))); const d = f(x, y) - c; g[H * 4] += d; for (let i = 0; i < H; i++) { g[H * 3 + i] += d * h[i]; const b = d * w[H * 3 + i] * (1 - h[i] * h[i]) * 3; g[i * 3] += b * x; g[i * 3 + 1] += b * y; g[i * 3 + 2] += b; } }
    n++; w = w.map((q, i) => { const G = g[i] / train.length; m[i] = .9 * m[i] + .1 * G; v[i] = .99 * v[i] + .01 * G * G; return q - .06 * m[i] / (1 - .9 ** n) / (Math.sqrt(v[i] / (1 - .99 ** n)) + 1e-8); }); };
  const score = d => d.filter(([x, y, c]) => (f(x, y) > .5) === !!c).length / d.length;
  const draw = () => { let p = ''; for (let i = 0; i < 34; i++) for (let j = 0; j < 34; j++) if (f((i + .5) / 17 - 1, 1 - (j + .5) / 17) > .5) p += `M${i * 10} ${j * 10}h10v10h-10z`;
    $(el, 'svg').innerHTML = `<rect width="340" height="340" fill="#0c1020"/><path d="${p}" fill="var(--c1)"/>` + train.map(([x, y, c]) => `<circle cx="${170 + x * 165}" cy="${170 - y * 165}" r="6" fill="${c ? 'var(--c)' : '#0c1020'}" stroke="${c ? '#0c1020' : '#e6ebff'}" stroke-width="2"/>`).join('');
    const a = score(train), b = score(test); $(el, '#nl-h-v').textContent = H; $(el, '.bars').innerHTML = bar('Practice', a, pct(a)) + bar('New dots', b, pct(b));
    $(el, '.note').textContent = !n ? 'Not trained yet. Start with one neuron.' : timer ? 'Training…' : H < 3 ? `${H === 1 ? 'One neuron draws one line' : 'Two neurons draw two lines'}, and that cannot surround the middle. Add more.` : b > .9 ? `${H} neurons joined their lines into a shape that closes around the middle.` : 'It got stuck. Training starts from random numbers, so press Train again.'; };
  const fresh = () => { train = make(60); test = make(400); init(); draw(); };
  $(el, '#nl-h').oninput = () => { init(); draw(); };
  $(el, '.go').onclick = () => { init(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { for (let i = 0; i < 600; i++) step(); return draw(); } let left = 60; timer = setInterval(() => { for (let i = 0; i < 10; i++) step(); if (!--left || !el.isConnected) { clearInterval(timer); timer = 0; } draw(); }, 40); };
  $(el, '[data-new]').onclick = fresh; fresh();
};

// ai-limits: how much checking does each answer need?
LABS.trust = el => {
  const lv = ['Use it', 'Quick check', 'Outside source'], cards = [
    ['Ten names for a goldfish', 0, 'Nothing goes wrong if a name is odd.'],
    ['The dose of a medicine for your child', 2, 'A mistake could do real harm. Ask a pharmacist or doctor, or read the leaflet.'],
    ['A summary of a long article you will discuss with friends', 1, 'Skim the original to see that the main point is right.'],
    ['A court case to quote in a legal letter', 2, 'Chatbots can invent cases. Find it in a legal database first.'],
    ['A friendlier version of an email you wrote', 1, 'Read it once before you send it. It may have changed your meaning.'],
    ['Whether a video of a politician is real', 2, 'A chatbot cannot settle this. Look for the original and for trusted news reports.']];
  let i = 0, right = 0, done = null;
  const draw = () => { if (i === cards.length) { el.innerHTML = `<p class="cipher">${right} of ${cards.length} matched.</p><p>There is no exact rule. Ask what a mistake would cost, and who would pay for it.</p><button data-again>Try again</button>`; return; }
    const [t, a, why] = cards[i]; el.innerHTML = `<p class="fine" style="margin:0 0 10px">Answer ${i + 1} of ${cards.length}. A chatbot gives you:</p><p class="cipher">${t}</p><div class="btns three">${lv.map((x, k) => `<button data-k="${k}" class="${done === null ? '' : k === a ? 'right' : k === done ? 'wrong' : ''}" ${done === null ? '' : 'disabled'}>${x}</button>`).join('')}</div><p class="note" aria-live="polite">${done === null ? 'How much checking does it need?' : (done === a ? 'Agreed. ' : 'We would say "' + lv[a].toLowerCase() + '". ') + why}</p>${done === null ? '' : '<button class="go" data-next>Next</button>'}`; };
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('again' in b.dataset) { i = right = 0; done = null; } else if ('next' in b.dataset) { i++; done = null; } else { done = +b.dataset.k; if (done === cards[i][1]) right++; } draw(); $(el, 'button:not(:disabled)')?.focus({preventScroll: true}); };
  draw();
};

// ai-using: switch parts of a request on and off.
LABS.brief = el => {
  const parts = [['goal', 'The goal', 'Write a notice for my bakery\'s window. We are closed March 3 to 10 for a new oven.'], ['back', 'The background', 'Our regulars will read it on their way to work.'], ['lim', 'The limits', 'Keep it under 30 words. Do not offer a discount.'], ['ex', 'An example', 'Last year\'s notice ended "Back soon, crumbs and all." Match that tone.']];
  el.innerHTML = `<div class="split even top0"><div><fieldset class="stack"><legend>Put these in the request</legend>${parts.map(([k, t], i) => `<label class="check" for="br-${k}"><input type="checkbox" id="br-${k}" ${i ? '' : 'checked'}>${t}</label>`).join('')}</fieldset><p>Your request</p><p class="say" data-q></p></div><div aria-live="polite"><p>A likely reply</p><p class="say" data-r></p><ul class="found"></ul></div></div><p class="fine">We wrote these replies to show the pattern. No AI is running here.</p>`;
  el.oninput = () => {
    const on = Object.fromEntries(parts.map(p => [p[0], $(el, '#br-' + p[0]).checked])), {goal, back, lim, ex} = on, miss = [];
    $(el, '[data-q]').textContent = [goal ? '' : 'Write something for my bakery.', ...parts.filter(p => on[p[0]]).map(p => p[2])].join(' ').trim();
    let r;
    if (!goal) { r = lim ? 'Fresh bread, baked daily. Come in and say hello.' : 'For centuries, the humble bakery has been the heart of the community. From crusty loaves to delicate pastries, there is something for everyone.'; if (back) r = 'Good morning! ' + r; if (ex) r += ' Crumbs and all.'; miss.push('It never mentions the closing dates, because you did not say what the text is for.'); }
    else { r = (back ? 'Morning, regulars! ' : 'NOTICE TO ALL CUSTOMERS: ') + (lim ? 'We are closed March 3 to 10 while our new oven goes in.' : 'Please be advised that the bakery will be closed from March 3 to 10 inclusive while a new oven is installed. We apologize for any inconvenience this may cause.') + (lim ? '' : ' To thank you for your patience, enjoy 20% off everything when we return!') + (ex ? ' Back on the 11th, crumbs and all.' : '');
      if (!lim) miss.push('It is long, and it promises a discount you never offered.'); if (!back) miss.push('It sounds like an office memo, because it does not know who is reading.'); if (!ex) miss.push('It is correct, but it does not sound like you.'); }
    $(el, '[data-r]').textContent = r; $(el, '.found').innerHTML = (miss.length ? miss : ['Short, warm and accurate. It is ready for a last read before it goes in the window.']).map(x => `<li>${x}</li>`).join('');
  };
  el.oninput();
};

// robotics-basics: a fixed program against a robot that senses.
LABS.loop = el => {
  const C = 10, R = 7, key = (x, y) => y * C + x; let chairs = new Set([key(5, 1), key(3, 4)]), seen, bot, timer, stuck, mode, steps;
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 238" class="tap" role="img" aria-label="A room seen from above, with a robot vacuum and chairs"></svg><div><p>Select a floor square to add or remove a chair. Then clean the room both ways.</p><div class="btns"><button data-m="fixed">Run a fixed program</button><button class="go" data-m="sense">Run with sensors</button><button class="quiet" data-m="chair">Add a chair</button></div><div class="bars"></div><p class="note" aria-live="polite"></p></div></div>`;
  const svg = $(el, 'svg'), free = (x, y) => x >= 0 && y >= 0 && x < C && y < R && !chairs.has(key(x, y));
  const reach = () => { const s = new Set([0]), q = [[0, 0]]; while (q.length) { const [x, y] = q.pop(); for (const [a, b] of [[1,0],[-1,0],[0,1],[0,-1]]) if (free(x + a, y + b) && !s.has(key(x + a, y + b))) { s.add(key(x + a, y + b)); q.push([x + a, y + b]); } } return s.size; };
  const draw = msg => { let s = '<rect width="340" height="238" fill="#0c1020"/>'; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) s += `<rect x="${x * 34 + 1.5}" y="${y * 34 + 1.5}" width="31" height="31" rx="5" fill="${seen[key(x, y)] ? 'var(--c1)' : '#161d33'}"/>` + (chairs.has(key(x, y)) ? `<rect x="${x * 34 + 8}" y="${y * 34 + 8}" width="18" height="18" rx="4" fill="#a4adc6"/>` : '');
    s += `<circle cx="${bot[0] * 34 + 17}" cy="${bot[1] * 34 + 17}" r="13" fill="${stuck ? '#ff8a75' : 'var(--c)'}"/><circle cx="${bot[0] * 34 + 17}" cy="${bot[1] * 34 + 17}" r="4" fill="#0c1020"/>`; svg.innerHTML = s;
    const floor = C * R - chairs.size, n = Object.keys(seen).length; $(el, '.bars').innerHTML = bar('Floor clean', n / floor, pct(n / floor)); if (msg) $(el, '.note').textContent = msg; };
  const reset = msg => { clearInterval(timer); seen = {0: 1}; bot = [0, 0]; stuck = false; steps = 0; draw(msg); };
  const step = () => { let [x, y] = bot; steps++;
    if (mode === 'fixed') { const right = y % 2 === 0; let a = x + (right ? 1 : -1), b = y; if (a < 0 || a >= C) { a = x; b++; } if (b >= R) return 'It finished, but only because nothing was in the way. Add a chair and try again.'; if (!free(a, b)) { stuck = true; return 'It hit a chair. The program says "forward", so it keeps pushing.'; } bot = [a, b]; }
    else { const o = [[1,0],[0,1],[-1,0],[0,-1]].map(d => [x + d[0], y + d[1]]).filter(q => free(...q)); if (!o.length) return 'It is boxed in, and it knows it. It would now ask for help.'; bot = o.reduce((p, q) => ((seen[key(...q)] || 0) < (seen[key(...p)] || 0) ? q : p)); }
    seen[key(...bot)] = (seen[key(...bot)] || 0) + 1;
    if (mode === 'sense' && Object.keys(seen).length >= reach()) return Object.keys(seen).length < C * R - chairs.size ? 'It cleaned every square it could get to. The rest is walled off by chairs.' : `The whole floor is clean after ${steps} moves. It checked what was around it before each one.`;
    return steps > 900 ? 'It ran out of battery.' : ''; };
  const toggle = (x, y) => { if (!x && !y) return; const k = key(x, y); chairs.has(k) ? chairs.delete(k) : chairs.add(k); reset('Room changed. Run it again.'); };
  svg.onclick = e => { const [x, y] = at(svg, e); toggle(Math.max(0, Math.min(C - 1, x / 34 | 0)), Math.max(0, Math.min(R - 1, y / 34 | 0))); };
  el.addEventListener('click', e => { const g = e.target.dataset.m; if (!g) return; if (g === 'chair') { let k; do k = 1 + Math.random() * (C * R - 1) | 0; while (chairs.has(k)); return toggle(k % C, k / C | 0); }
    mode = g; reset(g === 'fixed' ? 'Following the program…' : 'Looking, deciding, moving…'); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { let m; while (!(m = step())); return draw(m); }
    timer = setInterval(() => { if (!el.isConnected) return clearInterval(timer); const m = step(); if (m) clearInterval(timer); draw(m); }, 60); });
  reset('The robot starts in the top left corner.');
};

// robotics-sensors: counting wheel turns, with and without landmarks.
LABS.fusion = el => {
  let noise = [];
  el.innerHTML = `<div class="split"><svg viewBox="0 0 340 340" role="img" aria-label="The robot's real path and where it thinks it went"></svg><div>${range('fu-s', 'How much the wheels slip', 0, 10, 1, 5)}<label class="check" for="fu-l"><input type="checkbox" id="fu-l">Also use lidar to spot the four posts</label><p></p><button class="go">Drive two laps again</button><div class="nums"></div><p class="note" aria-live="polite"></p></div></div><p class="fine">The white line is the real path. The colored line is where the robot thinks it is. A simple simulation of a room about 7 meters wide.</p>`;
  const roll = () => { let bias = Math.random() < .5 ? -1 : 1; noise = Array.from({length: 400}, () => [(Math.random() - .5), bias * (.35 + Math.random() * .65)]); };
  const draw = () => { const s = +$(el, '#fu-s').value / 10, fix = $(el, '#fu-l').checked; $(el, '#fu-s-v').textContent = s * 10; let ex = 1, ey = 0, h = Math.PI / 2, worst = 0, tx, ty; const T = [], E = [], N = 400, d = 4 * Math.PI / N, X = v => (170 + v * 112).toFixed(1);
    for (let i = 0; i <= N; i++) { const a = i * d; tx = Math.cos(a); ty = Math.sin(a); T.push(`${X(tx)} ${X(-ty)}`); E.push(`${X(ex)} ${X(-ey)}`); worst = Math.max(worst, Math.hypot(ex - tx, ey - ty)); if (i === N) break; const [p, q] = noise[i]; const l = d * (1 + p * s * .8); ex += l * Math.cos(h + d / 2); ey += l * Math.sin(h + d / 2); h += d + q * s * .009;
      if (fix) { const na = a + d; ex += (Math.cos(na) - ex) * .12; ey += (Math.sin(na) - ey) * .12; h += (na + Math.PI / 2 - h) * .12; } }
    const end = Math.hypot(ex - tx, ey - ty) * 2.5, post = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x, y]) => `<rect x="${170 + x * 142 - 9}" y="${170 + y * 142 - 9}" width="18" height="18" rx="4" fill="${fix ? 'var(--c)' : '#3b4666'}"/>`).join('');
    $(el, 'svg').innerHTML = `<rect width="340" height="340" fill="#0c1020"/>${post}<path d="M${T.join('L')}" fill="none" stroke="#e6ebff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M${E.join('L')}" fill="none" stroke="var(--c)" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(tx)}" cy="${X(-ty)}" r="9" fill="#e6ebff"/><circle cx="${X(ex)}" cy="${X(-ey)}" r="9" fill="var(--c)"/>`;
    $(el, '.nums').innerHTML = `<p><b>${end < 1 ? Math.round(end * 100) + ' cm' : end.toFixed(1) + ' m'}</b> off at the end</p>`;
    $(el, '.note').textContent = !s ? 'With perfect wheels, counting turns is enough. Real wheels are never perfect.' : fix ? 'Each look at the posts pulls the estimate back, so errors cannot build up.' : 'Each small slip is added to the last, and nothing corrects them.'; };
  el.oninput = draw; $(el, '.go').onclick = () => { roll(); draw(); }; roll(); draw();
};

// robotics-people: can the arm stop in time?
LABS.safety = el => {
  el.innerHTML = `<svg class="plot" height="190" role="img" aria-label="A person walking toward a robot arm, with the distance needed to stop"></svg><div class="split even"><div>${range('sf-v', 'Speed of the arm', 1, 20, 1, 15)}${range('sf-r', 'The sensor sees people from', 2, 35, 1, 15)}<label class="sel" for="sf-t">The arm is holding<select id="sf-t"><option value="0">A soft gripper</option><option value="1">A kitchen knife</option></select></label></div><div><div class="nums"></div><p class="note" aria-live="polite"></p></div></div><p class="fine">A simplified model: the person walks at 1.6 meters a second, and the arm needs a tenth of a second to react. Real workplaces follow detailed safety standards.</p>`;
  const svg = $(el, 'svg');
  const draw = () => { const v = $(el, '#sf-v').value / 10, r = $(el, '#sf-r').value / 10, knife = $(el, '#sf-t').value === '1', t = .1 + v / 2, need = 1.6 * t + v * .1 + v * v / 4, gap = r - need, W = svg.clientWidth || 320, X = m => 46 + m / 3.7 * (W - 80);
    $(el, '#sf-v-v').textContent = v.toFixed(1) + ' m/s'; $(el, '#sf-r-v').textContent = r.toFixed(1) + ' m';
    svg.innerHTML = `<rect x="46" y="58" width="${Math.max(0, X(need) - 46)}" height="72" rx="8" fill="${gap >= 0 ? 'var(--c1)' : '#7a2f24'}"/><path d="M${X(r)} 40V146" stroke="#e6ebff" stroke-width="2" stroke-dasharray="4 6"/><path d="M10 94H46" stroke="var(--c)" stroke-width="20" stroke-linecap="round"/>${knife ? '<path d="M46 86h26l-10 14h-16z" fill="#e6ebff"/>' : '<path d="M46 80h14M46 108h14M46 80v28" stroke="#e6ebff" stroke-width="5" fill="none" stroke-linecap="round"/>'}<g transform="translate(${X(r)} 94)"><circle r="17" fill="#e6ebff"/><circle r="8" fill="#10141f"/></g><g fill="#eef1fb" font-size="15"><text x="46" y="28">needed to stop: ${need.toFixed(1)} m</text><text x="${Math.min(W - 6, Math.max(150, X(r) + 40))}" y="172" text-anchor="end">person seen: ${r.toFixed(1)} m</text></g>`;
    $(el, '.nums').innerHTML = gap >= 0 ? `<p><b>${gap.toFixed(1)} m</b> to spare</p>` : '<p><b>Contact</b> before it stops</p>';
    $(el, '.note').textContent = gap >= 0 ? 'The arm stops before the person arrives.' + (knife ? ' With a knife, you would still want a barrier, because sensors can fail.' : '') : knife ? 'The arm is still moving when they meet, and it is holding a knife. No speed makes this gentle.' : v <= .3 ? 'They touch, but the arm is slow and soft. This is the idea behind a cobot: contact is allowed if it cannot hurt.' : 'The arm is still moving when they meet. Slow it down or give the sensor a longer view.'; };
  el.oninput = draw; const ro = new ResizeObserver(draw); ro.observe(svg);
};
LABS.kit = {$, pct, bar, range, at};
}
