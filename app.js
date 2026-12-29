{
const view = document.getElementById('view'), home = document.getElementById('home');
// Level one comes first in each subject, then level two.
const ALL = TRACKS.flatMap(t => [...t.lessons.map(l => ({...l, track: t, two: false})), ...t.more.map(l => ({...l, track: t, two: true}))]);
// The key keeps the site's first working name, so progress already saved still loads.
const KEY = 'kitbench-progress-v1';
let done = {}, last = '', picks = {}, query = '', name = '', issued = {}, answers = [];
// Points and badges are worked out from what is stored here, so lessons finished before they existed count too.
const BLANK = () => ({tried: {}, right: {}, days: 0, best: 0, on: 0, earned: 0, perfect: 0, daily: {day: 0, picks: []}, got: {}, review: {}, recalled: 0, made: {}, beat: {}, told: {}});
let game = BLANK();
try { const s = JSON.parse(localStorage.getItem(KEY)) || {}; done = s.done || {}; last = s.last || ''; name = s.name || ''; issued = s.issued || {}; game = {...game, ...s.game}; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({done, last, name, issued, game})); } catch {} };

const scene = (t, n) => `<canvas class="scene" data-shape="${t.id}" data-n="${n}" aria-hidden="true"></canvas>`;
// Five arcs, one for each lesson. Finished ones light up.
const ring = (t, ls = t.lessons) => { const n = ls.length, arc = 100 / n, have = ls.filter(l => done[l.id]).length; return `<svg class="ring" viewBox="0 0 64 64" role="img" aria-label="${have} of ${n} lessons done">${ls.map((l, i) => `<circle cx="32" cy="32" r="26" pathLength="100" stroke-dasharray="${arc - 6} ${100 - arc + 6}" stroke-dashoffset="${-(i * arc + 3)}" class="${i < have ? 'lit' : ''}" style="animation-delay:${i * .12}s"/>`).join('')}<text x="32" y="39" text-anchor="middle">${have}</text></svg>`; };
// Things below the first screen fade in once, as they are reached.
const enter = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('wait'); enter.unobserve(e.target); } }), {rootMargin: '0px 0px -7% 0px'});
function reveal() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (const e of document.querySelectorAll('main h2, .goals li, .box, .read figure, .key, .quiz fieldset, .tall + .page li')) if (e.getClientRects().length && e.getBoundingClientRect().top > innerHeight * .95 && !e.closest('.wait')) { e.classList.add('fade', 'wait'); enter.observe(e); }
}
const count = t => t.lessons.filter(l => done[l.id]).length, count2 = t => t.more.filter(l => done[l.id]).length;
const mins = l => Math.max(3, Math.round((l.body.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200) + (l.lab ? 3 : 0) + 1));
const list = (ls, cur) => `<ol class="lessons">${ls.map(l => `<li><a href="#${l.id}" class="${done[l.id] ? 'done' : ''}"${l.id === cur ? ' aria-current="page"' : ''}><i role="img" aria-label="${done[l.id] ? 'Completed' : 'Not completed'}"></i><div><b>${l.t}</b>${cur ? '' : `<span>About ${mins(l)} minutes</span>`}</div></a></li>`).join('')}</ol>`;

const POINTS = {lesson: 50, sharp: 10, demo: 10, daily: 10, review: 10, project: 100, boss: 60, story: 10};
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const stats = () => ({lessons: ALL.filter(l => done[l.id]).length, tried: sum(game.tried), sharp: sum(game.right), worlds: TRACKS.filter(count).length, best: game.best, perfect: game.perfect, base: TRACKS.reduce((n, t) => n + count(t), 0), deep: Math.max(...TRACKS.map(count2)), made: Object.keys(game.made).length, beat: Object.keys(game.beat).length, recalled: game.recalled, ...Object.fromEntries(TRACKS.map(t => [t.id, count(t)]))});
const points = () => { const s = stats(); return s.lessons * POINTS.lesson + s.sharp * POINTS.sharp + s.tried * POINTS.demo + s.made * POINTS.project + s.beat * POINTS.boss + Object.keys(game.told).length * POINTS.story + game.earned; };
function level(p = points()) { let i = LEVELS.length - 1; while (p < LEVELS[i][0]) i--; const from = LEVELS[i][0], to = LEVELS[i + 1]?.[0]; return {n: i + 1, name: LEVELS[i][1], to, part: to ? (p - from) / (to - from) : 1}; }
// One missed day is forgiven, so a streak ends only after two.
const streak = () => today() - game.on <= 2 ? game.days : 0;
function learnedToday() { const d = today(); if (game.on === d) return; game.days = streak() + 1; game.on = d; game.best = Math.max(game.best, game.days); }
const chip = () => { const l = level(); document.getElementById('chip').innerHTML = `<i style="--p:${Math.round(l.part * 100)}%"></i><span>Level ${l.n}</span>`; };
const icon = b => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${b[4]}"/></svg>`;
// Runs a change, saves it, and reports the points, level and badges that it brought.
function gain(change) {
  const p = points(), l = level(p).n; change();
  const s = stats(), fresh = BADGES.filter(b => { const [have, need] = b[5](s); return have >= need && !game.got[b[0]]; });
  fresh.forEach(b => { game.got[b[0]] = 1; }); save(); chip();
  const now = level(); return {points: points() - p, up: now.n > l ? now : null, fresh};
}
const prize = g => `<div class="prize"><p class="plus">+${g.points} points</p>${g.up ? `<p><b>Level up! You’re now level ${g.up.n}: ${g.up.name}.</b></p>` : ''}${g.fresh.length ? `<ul class="badges row">${g.fresh.map(b => `<li class="${b[3]} got">${icon(b)}<div><b>${b[1]}</b><span>New badge</span></div></li>`).join('')}</ul>` : ''}</div>`;
// Smart review: a question somebody got wrong comes back after 3 days, then 7, then 16. After three right answers it is learned.
const GAPS = [3, 7, 16];
const missed = key => { game.review[key] = {step: 0, due: today() + GAPS[0]}; };
const recall = key => { const x = game.review[key]; if (++x.step === GAPS.length) delete game.review[key]; else x.due = today() + GAPS[x.step]; };
// Turns a stored key back into a question: lesson:id:number, fact:number or word:term.
function asked(key) {
  const [kind, id, n] = key.split(':');
  if (kind === 'lesson') { const l = ALL.find(x => x.id === id), q = l?.q[n]; return q && {kind: l.t, q: q.q, o: q.o, a: q.a, why: q.why, id, key}; }
  if (kind === 'fact') return FACTS[id] && fact(+id);
  const w = GLOSSARY.find(g => g[0] === id); return w && term(w, today());
}
const waiting = () => Object.keys(game.review).filter(k => game.review[k].due <= today() && asked(k));
const fact = i => { const f = FACTS[i]; return {kind: 'Fact or fiction?', q: f[0], o: ['Fact', 'Fiction'], a: f[1] ? 0 : 1, why: f[2], id: f[3], key: 'fact:' + i}; };
function term(w, n, from = GLOSSARY) {
  const near = from.filter(x => x !== w && !w[1].toLowerCase().includes(x[0].toLowerCase())), same = near.filter(x => x[2].split('-')[0] === w[2].split('-')[0]);
  const o = [same[n % same.length], same[(n + 1) % same.length]].map(x => x[0]), a = n % 3; o.splice(a, 0, w[0]);
  return {kind: 'Which word fits?', q: w[1], o, a, why: `The word is "${w[0]}".`, id: w[2], key: 'word:' + w[0]};
}
// Two kinds of short question: fact or fiction, and which word fits. The day picks them, so everyone gets the same five.
function dailySet(day) {
  // The bank grew on day 20817. Earlier days keep the smaller one, so that saved answers still match their questions.
  const early = day < 20817, facts = early ? OLD_FACTS : FACTS.length, from = early ? GLOSSARY.slice(0, OLD_WORDS) : GLOSSARY, words = from.filter(g => !g[1].toLowerCase().includes(g[0].toLowerCase()));
  const step = [7, 11, 13].find(s => words.length % s), f = k => fact((day * 3 + k) * 17 % facts), w = k => term(words[(day * 2 + k) * step % words.length], day + k, from);
  return [f(0), w(0), f(1), w(1), f(2)];
}

// A short burst of paper when a lesson is finished.
function cheer() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'cheer'; box.setAttribute('aria-hidden', 'true'); document.body.append(box);
  for (let i = 0; i < 36; i++) { const p = document.createElement('i'); p.style.background = ['#a98bff', '#45e0a0', '#5fa8ff', '#ff9d4d'][i % 4]; box.append(p);
    const x = (Math.random() - .5) * innerWidth * .8, y = -innerHeight * (.3 + Math.random() * .5);
    p.animate([{transform: 'none'}, {transform: `translate(${x * .7}px,${y}px) rotate(300deg)`, offset: .4, easing: 'ease-in'}, {transform: `translate(${x}px,80px) rotate(800deg)`}], {duration: 1500 + Math.random() * 700, easing: 'ease-out', fill: 'both'}); }
  setTimeout(() => box.remove(), 2400);
}
function drawToday() {
  const n = game.daily.day === today() ? game.daily.picks.length : 0, due = waiting().length, s = stats(), l = level(), st = streak(), near = BADGES.filter(b => !game.got[b[0]]).map(b => [b, ...b[5](s)]).sort((x, y) => y[1] / y[2] - x[1] / x[2] || x[2] - y[2])[0];
  document.getElementById('today').innerHTML = `<a class="tile daily" href="#daily"><b>${n === 5 ? 'Challenge complete' : 'Daily Challenge'}</b><span>${n === 5 ? 'Nice work. A new challenge drops tomorrow.' : 'Five questions. Two minutes. Can you get them all?'}</span><em>${n === 5 ? 'See my answers' : n ? 'Keep going' : 'Play now'}</em></a>
  <a class="tile" href="#progress"><b>Level ${l.n}: ${l.name}</b><span class="meter"><i style="width:${l.part * 100}%"></i></span><span>${l.to ? `${l.to - points()} points to level up.` : 'You made it to the top.'} ${st > 1 ? `You\'re on a ${st}-day streak.` : ''}</span><em>${near && s.lessons ? `Next badge: ${near[0][1]}` : 'See my badges'}</em></a>
  ${due ? `<a class="tile review" href="#review"><b>Memory check</b><span>${due === 1 ? 'One question that got you is back' : `${due} questions that got you are back`}. Ready for a rematch?</span><em>Bring it on</em></a>` : `<button class="tile" id="lucky"><b>Surprise me</b><span>Feeling curious? Jump into something you haven’t tried.</span><em>Go</em></button>`}`;
  const lucky = document.getElementById('lucky'); if (lucky) lucky.onclick = () => { const left = ALL.filter(x => !done[x.id] && (!x.two || count(x.track) === 5)), from = left.length ? left : ALL; location.hash = from[Math.floor(Math.random() * from.length)].id; };
}
// Shows a set of questions one at a time. on(i, k) stores an answer, and end() draws the result.
function play(box, set, picks, label, on, end) {
  const show = (i, move) => {
    const q = set[i], pick = picks[i], said = pick !== undefined; if (!q) return end(move);
    box.className = 'band starter ' + q.id.split('-')[0];
    box.innerHTML = `<p class="sub" style="margin:0 0 14px">${label}, question ${i + 1} of ${set.length}</p><div class="meter"><i style="width:${(i + said) / set.length * 100}%"></i></div><p class="kind">${q.kind}</p><h1 tabindex="-1">${q.q}</h1><div class="opts${q.o.length === 2 ? ' two' : ''}">${q.o.map((o, k) => `<button data-k="${k}"${said ? ' disabled' : ''} class="${said && k === q.a ? 'right' : said && k === pick ? 'wrong' : ''}">${o}</button>`).join('')}</div><div class="after" aria-live="polite">${said ? `<p><b>${pick === q.a ? 'Yes.' : 'Not quite.'}</b> ${q.why}</p>` : ''}</div>${said ? `<button class="go" data-next>${i < set.length - 1 ? 'Next question' : 'See my score'}</button>` : ''}`;
    if (move) { box.querySelector('h1').focus({preventScroll: true}); scrollTo(0, 0); }
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('next' in b.dataset) return show(i + 1, true); if (!('k' in b.dataset)) return; if (on(i, +b.dataset.k) === false) return; show(i); box.querySelector('[data-next]').focus({preventScroll: true}); };
  };
  show(picks.length);
}
const recap = (set, picks) => `<ol class="recap">${set.map((q, i) => `<li class="${picks[i] === q.a ? '' : 'no'}"><b>${q.q}</b><span>${q.o.length === 2 ? q.o[q.a] + '. ' : ''}${q.why} <a class="${q.id.split('-')[0]}" href="#${q.id}">Learn why</a></span></li>`).join('')}</ol>`;
const merge = (won, g) => { won ||= {points: 0, up: null, fresh: []}; won.points += g.points; won.up = g.up || won.up; won.fresh.push(...g.fresh); return won; };
const arrive = (box, move) => { if (move) { box.querySelector('h1').focus({preventScroll: true}); scrollTo(0, 0); } };
const stage = () => { const box = document.createElement('section'); view.replaceChildren(box); return box; };
// The link that a friend opens. Inside Claude the page cannot see its own address, so SITE is used there.
const link = (day, n) => (window.top === window ? location.href.split('#')[0] : SITE) + `#challenge-${day}-${n}`;
let guest = {day: 0, picks: []};
// Today's five. With a rival, it is the same five questions that a friend answered.
function drawDaily(d = today(), rival = null) {
  const mine = d === today(); if (mine && game.daily.day !== d) game.daily = {day: d, picks: []}; if (!mine && guest.day !== d) guest = {day: d, picks: []};
  const run = mine ? game.daily : guest, set = dailySet(d), box = stage(), score = () => set.filter((q, i) => run.picks[i] === q.a).length; let won = null;
  const end = move => {
    const n = score(), miss = set.filter((q, i) => run.picks[i] !== q.a), pool = [...miss, ...set].map(q => ALL.find(l => l.id === q.id)), l = pool.find(x => !done[x.id]) || ALL.find(x => !done[x.id]) || pool[0], st = streak(), beat = rival !== null && n > rival; if (won && (beat || n > 2)) cheer();
    const url = link(d, n), text = `I scored ${n} out of 5 on Plainfuture. Think you can beat me?`;
    box.onclick = null; box.className = 'band starter ' + l.track.id;
    box.innerHTML = `<p class="sub" style="margin:0 0 14px">${rival !== null ? 'Friend Challenge' : 'Daily Challenge'}</p><h1 tabindex="-1">${rival === null ? `${n} out of 5` : beat ? `You win ${n} to ${rival}!` : n === rival ? `It\u2019s a tie at ${n}` : `Your friend wins ${rival} to ${n}`}</h1><p class="lead">${rival !== null ? (beat ? 'Time to send them your score.' : 'Same questions, same rules. Want a rematch tomorrow?') : n === 5 ? 'Perfect score!' : n > 2 ? 'Nicely done.' : 'Tough round. You still learned something new.'} ${mine && st > 1 ? `That makes ${st} days in a row.` : ''} ${mine ? 'A new challenge drops tomorrow.' : ''}</p>${won && mine && n + won.fresh.length ? prize({...won, points: n * POINTS.daily}) : ''}
    <div class="dare"><h2>Challenge a friend</h2><p>Same five questions. Your score to beat.</p><div class="btns"><button class="go" id="dare">Copy my challenge</button></div><label class="sel" for="dare-url">Or copy the link yourself<input type="text" id="dare-url" readonly value="${url}"></label><p class="note" aria-live="polite"></p></div>
    ${recap(set, run.picks)}${upNext(l, 'Keep going')}`;
    const say = s => { box.querySelector('.dare .note').textContent = s; }, field = document.getElementById('dare-url'); field.onfocus = () => field.select();
    document.getElementById('dare').onclick = async () => { try { await navigator.clipboard.writeText(`${text} ${url}`); say('Copied! Now paste it into a message.'); } catch { field.focus(); say('Copying was blocked. The link is selected, so you can copy it from here.'); } };
    won = null; arrive(box, move);
  };
  const start = () => play(box, set, run.picks, rival !== null ? 'Friend Challenge' : 'Daily Challenge', (i, k) => {
    if (mine && today() !== d) { route(); return false; }
    if (!mine) { run.picks[i] = k; won = {points: 0, fresh: []}; return; }
    won = merge(won, gain(() => { run.picks[i] = k; if (k === set[i].a) game.earned += POINTS.daily; else missed(set[i].key); if (i === 4) { learnedToday(); if (score() === 5) game.perfect = 1; } }));
  }, end);
  if (rival === null || run.picks.length) return start();
  box.className = 'band starter'; box.innerHTML = `<p class="sub" style="margin:0 0 14px">Friend Challenge</p><h1 tabindex="-1">Your friend scored ${rival} out of 5. Beat that.</h1><p class="lead">Five questions on AI, robotics, quantum and cybersecurity. Two minutes, no sign-up.</p><button class="go">I'm in</button>`;
  box.querySelector('.go').onclick = () => { start(); arrive(box, true); };
}
function drawReview() {
  const box = stage(), keys = waiting().slice(0, 8), set = keys.map(asked), picks = [], soon = Object.values(game.review).map(x => x.due).sort((x, y) => x - y)[0]; let won = null; box.className = 'band starter';
  if (!set.length) { const n = soon - today(); box.innerHTML = `<h1 tabindex="-1">You’re all caught up</h1><p class="lead">${soon ? `Your next question comes back ${n === 1 ? 'tomorrow' : `in ${n} days`}.` : 'Miss a question and it comes back here a few days later, so that you remember it for good.'}</p><div class="btns"><a class="button go" href="#daily">Play the Daily Challenge</a><a class="button" href="#subjects">Choose a lesson</a></div>`; return; }
  play(box, set, picks, 'Memory check', (i, k) => { won = merge(won, gain(() => { picks[i] = k; if (k === set[i].a) { recall(keys[i]); game.recalled++; game.earned += POINTS.review; } else missed(keys[i]); if (i === set.length - 1) learnedToday(); })); },
    move => { const n = set.filter((q, i) => picks[i] === q.a).length; if (n) cheer(); box.onclick = null; box.className = 'band starter'; box.innerHTML = `<p class="sub" style="margin:0 0 14px">Memory check</p><h1 tabindex="-1">${n} of ${set.length} remembered</h1><p class="lead">${n === set.length ? 'Locked in. They\u2019ll be back later to make sure.' : 'The ones you missed will be back in three days.'}</p>${won.points + won.fresh.length ? prize(won) : ''}${recap(set, picks)}<p></p><a class="button go" href="#home">Back to home</a>`; arrive(box, move); });
}
function drawProject(t) {
  const p = PROJECT[t.id];
  view.innerHTML = `<section class="band top ${t.id}"><div><a href="#${t.id}">${t.name}</a><h1 tabindex="-1">${p.t}</h1><p>The big project</p></div>${scene(t, 2400)}</section>
  <section class="band page ${t.id}"><p class="lead">${p.about}</p></section><section class="band lab ${t.id}" aria-label="The project"><div class="box" id="lab"></div><div id="made" aria-live="polite"><p class="tried">${game.made[t.id] ? 'You’ve finished this project.' : `Finish it for ${POINTS.project} points.`}</p></div>${card(t, 'boss-' + t.id, 'Now face the boss', BOSS[t.id].hook, BOSS[t.id].t)}</section>`;
  LABS[p.lab](document.getElementById('lab'), () => { if (game.made[t.id]) return; const g = gain(() => { game.made[t.id] = 1; learnedToday(); }); cheer(); document.getElementById('made').innerHTML = `<h2 style="margin:36px 0 0">You built it!</h2>${prize(g)}`; });
}
// A boss battle: twelve questions, eight hits to win, 75 seconds. It can also be played without a clock.
function drawBoss(t) {
  const b = BOSS[t.id], NEED = 8, LIMIT = 75, box = stage();
  let q, hits, left, timed, timer, prev, open, order, slot;
  const page = html => { box.className = 'band boss ' + t.id; box.innerHTML = `<div class="arena">${html}</div>${scene(t, 2600)}`; FIELD.mount(document); };
  const intro = () => { const had = game.beat[t.id]; page(`<p class="sub" style="margin:0 0 14px">Boss battle</p><h1 tabindex="-1">${b.t}</h1><p class="lead">${b.about}</p><p>Get ${NEED} right in ${LIMIT} seconds to win. A miss costs you 5 seconds.</p>${had?.time ? `<p><b>Your record: ${had.time} seconds.</b></p>` : ''}<div class="btns"><button class="go" data-go="1">Start the fight</button><button data-go="0">Play with no timer</button></div>`); };
  const paint = () => { const w = (n, x) => { const e = box.querySelector(n); if (e) e.style.width = Math.max(0, x) * 100 + '%'; }; w('.hp i', 1 - hits / NEED); w('.time i', left / LIMIT); const s = box.querySelector('[data-s]'); if (s) s.textContent = timed ? Math.ceil(left) + ' seconds' : 'No timer'; box.style.setProperty('--hurt', hits / NEED); };
  const ask = () => { if (!q.length) return finish(false); const [text, o, why] = q[0]; order = [0, 1, 2].sort(() => Math.random() - .5); open = true;
    slot.innerHTML = `<h2 tabindex="-1">${text}</h2><div class="opts">${order.map((k, i) => `<button data-k="${k}"><kbd>${i + 1}</kbd>${o[k]}</button>`).join('')}</div><p class="after" aria-live="polite"></p>`; prev = performance.now(); };
  const hit = b2 => { if (!open) return; open = false; const k = +b2.dataset.k, item = q.shift(); slot.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; x.classList.toggle('right', x.dataset.k === '0'); }); const say = slot.querySelector('.after');
    if (k === 0) { hits++; FIELD.hit(box.querySelector('canvas')); say.textContent = 'Hit! ' + item[2]; paint(); setTimeout(() => { if (!slot.isConnected) return; hits >= NEED ? finish(true) : (ask(), slot.querySelector('h2').focus({preventScroll: true})); }, 750); }
    else { b2.classList.add('wrong'); if (timed) left -= 5; q.push(item); paint(); say.innerHTML = `<b>Missed!</b> ${item[2]} <button class="go" data-on>Keep fighting</button>`; say.querySelector('button').focus({preventScroll: true}); } };
  const finish = ok => { clearInterval(timer); open = false; let g = null; const time = Math.round(LIMIT - left);
    if (ok) { g = gain(() => { const was = game.beat[t.id]; game.beat[t.id] = {time: timed ? Math.min(time, was?.time || 999) : was?.time || 0}; learnedToday(); }); cheer(); }
    const next = TRACKS.find(x => x !== t && !game.beat[x.id]);
    page(`<p class="sub" style="margin:0 0 14px">${b.t}</p><h1 tabindex="-1">${ok ? 'Victory!' : 'Time\u2019s up'}</h1><p class="lead">${ok ? b.win : b.lose} ${ok && timed ? `It took ${time} seconds.` : ''}</p>${ok ? '' : `<p>You landed ${hits} of ${NEED} hits. Brush up with the lessons and try again.</p>`}${g && g.points + g.fresh.length ? prize(g) : ''}<div class="btns" style="margin-top:28px"><button class="${ok ? '' : 'go'}" data-go="${+timed}">Fight again</button><a class="button" href="#${t.id}">Back to ${t.name}</a>${ok && next ? `<a class="button go ${next.id}" href="#boss-${next.id}">Next boss: ${BOSS[next.id].t}</a>` : ''}</div>`); arrive(box, true); };
  const begin = clock => { timed = clock; hits = 0; left = LIMIT; q = b.q.slice().sort(() => Math.random() - .5); page(`<p class="sub" style="margin:0 0 18px">${b.t}</p><div class="gauge hp"><span>Boss strength</span><div class="meter"><i></i></div></div><div class="gauge time"${timed ? '' : ' hidden'}><span data-s></span><div class="meter"><i></i></div></div><div class="slot"></div>`); slot = box.querySelector('.slot'); ask(); paint(); scrollTo(0, 0); slot.querySelector('h2').focus({preventScroll: true});
    clearInterval(timer); if (timed) timer = setInterval(() => { if (!slot.isConnected) return clearInterval(timer); const now = performance.now(); if (open && !document.hidden) { left -= Math.min(1, (now - prev) / 1000); if (left <= 0) { left = 0; return finish(false); } paint(); } prev = now; }, 100); };
  box.onclick = e => { const x = e.target.closest('button'); if (!x) return; if ('go' in x.dataset) begin(x.dataset.go === '1'); else if ('on' in x.dataset) { if (timed && left <= 0) { left = 0; return finish(false); } ask(); slot.querySelector('h2').focus({preventScroll: true}); } else if ('k' in x.dataset) hit(x); };
  box.onkeydown = e => { const x = open && /^[123]$/.test(e.key) && box.querySelectorAll('.slot [data-k]')[e.key - 1]; if (x) hit(x); };
  intro();
}
function drawProgress() {
  const s = stats(), l = level(), p = points(), st = streak();
  view.innerHTML = `<section class="band prog"><h1 tabindex="-1">Level ${l.n}: ${l.name}</h1><div class="meter"><i style="width:${l.part * 100}%"></i></div><p>${l.to ? `${l.to - p} points until you reach ${LEVELS[l.n][1]}.` : 'You made it to the top.'}</p>
  <div class="nums"><p><b>${p}</b>points</p><p><b>${s.lessons} of ${ALL.length}</b>lessons</p><p><b>${st}</b>day streak</p><p><b>${game.best}</b>best streak</p></div></section>
  <section class="band"><h2>Badges</h2><ul class="badges">${BADGES.map(b => { const [have, need] = b[5](s), ok = game.got[b[0]]; return `<li class="${b[3]} ${ok ? 'got' : ''}">${icon(b)}<div><b>${b[1]}</b><span>${b[2]}</span><span class="${ok ? 'yes' : ''}">${ok ? 'Earned' : `${Math.min(have, need)} of ${need}`}</span></div></li>`; }).join('')}</ul></section>
  <section class="band"><h2>How to earn points</h2><p style="max-width:42em">Finish a lesson for ${POINTS.lesson} points, a project for ${POINTS.project} or a boss for ${POINTS.boss}. Demos, first-try answers and right answers in the Daily Challenge or a memory check are worth ${POINTS.daily} each. You never lose points, and missing one day won’t break your streak.</p><div class="btns"><a class="button go" href="#daily">Play the Daily Challenge</a><a class="button" href="#review">Memory check</a></div></section>`;
}
const card = (t, id, label, hook, em) => `<a class="upnext ${t.id}" href="#${id}"><span>${label}</span><b>${hook}</b><em>${em}</em></a>`;
const upNext = (l, label) => card(l.track, l.id, label, HOOKS[l.id], `${l.t}, about ${mins(l)} minutes`);
function drawHome() {
  drawToday(); document.getElementById('tales').innerHTML = TRACKS.map(t => { const own = STORIES.filter(s => s.track === t.id); return storyCard(own.find(s => !told(s.id)) || own[0]); }).join('');
  document.getElementById('panels').innerHTML = TRACKS.map(t => { const n = count(t) + count2(t); return `<a class="panel ${t.id}" href="#${t.id}">${scene(t, 1500)}<div><h3>${t.name}</h3><p>${t.intro}</p><span class="pill">${n === 9 ? 'All done!' : n ? `${n} of 9 done` : 'Let\u2019s go'}</span></div></a>`; }).join('');
  const l = ALL.find(x => x.id === last), next = l && (done[l.id] ? ALL.find(x => !done[x.id] && x.track === l.track) || ALL.find(x => !done[x.id]) : l), b = document.getElementById('start');
  if (next) { b.href = '#' + next.id; b.textContent = 'Keep going: ' + next.t; } else { b.href = '#subjects'; b.textContent = 'Start exploring'; }
}
function drawTrack(t) {
  const n = count(t), n2 = count2(t), all = [...t.lessons, ...t.more], next = all.find(l => !done[l.id]) || all[0];
  view.innerHTML = `<section class="band top tall ${t.id}"><div><h1 tabindex="-1">${t.name}</h1><p>${t.intro}</p><p><a class="button go" href="#${next.id}">${n + n2 === 0 ? 'Start lesson one' : n + n2 === all.length ? 'Play it again' : 'Keep going: ' + next.t}</a></p></div>${scene(t, 2400)}</section>
  <section class="band page ${t.id}"><div><div class="headring"><h2>The basics</h2>${ring(t)}</div>${list(t.lessons)}<div class="headring two"><h2>Go deeper</h2>${ring(t, t.more)}</div>${n < 5 ? '<p>Best after the basics, but jump in if you’re feeling bold.</p>' : ''}${list(t.more)}<div class="finals">${card(t, 'project-' + t.id, game.made[t.id] ? 'The big project, done' : 'The big project', PROJECT[t.id].hook, PROJECT[t.id].t)}${card(t, 'boss-' + t.id, game.beat[t.id] ? 'Boss battle, won' : 'Boss battle', BOSS[t.id].t, BOSS[t.id].hook)}</div></div><div><h2>What you need</h2><p>${t.need}</p><p>Read a little, play with the demo, then answer two quick questions. That’s a lesson.</p><h2>Certificate</h2><p>${n === t.lessons.length ? `You earned it. <a href="#certificate-${t.id}">Get my certificate</a>` : `Finish the basics to earn it. ${t.lessons.length - n} to go.`}</p><h2>Real life</h2><p>${STORIES.filter(s => s.track === t.id).map(s => `<a href="#story-${s.id}">${s.t}</a><br>`).join('')}<a href="#careers-${t.id}">Jobs in this field</a></p><h2>Explore more</h2><p>${TRACKS.filter(x => x !== t).map(x => `<a href="#${x.id}">${x.name}</a>`).join('<br>')}</p></div></section>`;
}
function drawLesson(l) {
  const t = l.track, own = l.two ? t.more : t.lessons, i = own.findIndex(x => x.id === l.id), at = ALL.findIndex(x => x.id === l.id), on = ALL[at + 1]?.track === t ? ALL[at + 1] : null;
  last = l.id; save();
  view.innerHTML = `<section class="band top ${t.id}"><div><a href="#${t.id}">${t.name}</a><h1 tabindex="-1">${l.t}</h1><p>${l.two ? 'Go deeper' : 'The basics'}, lesson ${i + 1} of ${own.length}, about ${mins(l)} minutes</p></div>${scene(t, 2400)}</section>
  <section class="band page ${t.id}"><article class="read">${withFigure(l)}</article><aside><h3>Up ahead</h3>${list(own, l.id)}</aside></section>
  <section class="band lab ${t.id}" aria-label="Try it"><div class="box" id="lab"></div><p class="tried" id="tried" aria-live="polite">${game.tried[l.id] ? '' : `Play with it to earn ${POINTS.demo} points.`}</p></section>
  <section class="band key ${t.id}"><h2>The big idea</h2><p>${l.key}</p></section>
  <section class="band ${t.id}"><h2>Quick quiz</h2><div class="quiz">${l.q.map((q, n) => `<fieldset data-q="${n}"><legend>${q.q}</legend>${q.o.map((o, k) => `<button data-o="${k}">${o}</button>`).join('')}<p aria-live="polite"></p></fieldset>`).join('')}</div>
  <div class="next"><p id="state" aria-live="polite"></p></div>${on ? upNext(on, on.two && !l.two ? 'Ready to go deeper?' : 'Up next') : card(t, 'project-' + t.id, 'Time for the big project', PROJECT[t.id].hook, PROJECT[t.id].t)}</section>`;
  const lab = document.getElementById('lab');
  LABS[l.lab](lab);
  if (!game.tried[l.id]) { const tell = document.getElementById('tried'), go = e => { if (!e.isTrusted || !e.target.closest('button,input,select,.tap,.drag')) return; ['click', 'input', 'pointerup'].forEach(k => lab.removeEventListener(k, go)); if (game.tried[l.id]) return; const g = gain(() => { game.tried[l.id] = 1; });
      tell.innerHTML = `<b>+${g.points} points</b> for getting hands-on.${g.up ? ` Level up! You’re now level ${g.up.n}: ${g.up.name}.` : ''}${g.fresh.map(b => ` New badge: ${b[1]}.`).join('')}`; };
    ['click', 'input', 'pointerup'].forEach(k => lab.addEventListener(k, go)); }
  const mine = picks[l.id] ||= [[], []]; let won = null;
  const paint = () => {
    l.q.forEach((q, n) => { const f = view.querySelector(`[data-q="${n}"]`), ok = mine[n].includes(q.a);
      f.querySelectorAll('button').forEach((b, k) => { const p = mine[n].includes(k); b.className = p ? (k === q.a ? 'right' : 'wrong') : ''; b.disabled = ok || p; });
      f.querySelector('p').textContent = ok ? 'Got it! ' + q.why : mine[n].length ? 'Not quite. Try again. You\u2019ll see this one again in a few days.' : ''; });
    if (l.q.every((q, n) => mine[n].includes(q.a)) && !done[l.id]) { won = gain(() => { done[l.id] = 1; game.right[l.id] = mine.filter(m => m.length === 1).length; learnedToday(); }); cheer(); view.querySelector('aside .lessons').outerHTML = list(own, l.id); }
    document.getElementById('state').innerHTML = !done[l.id] ? 'Get both right to finish the lesson.' : !l.two && count(t) === t.lessons.length ? `You finished the basics! <a href="#certificate-${t.id}">Get my certificate</a>` : 'Lesson complete!';
    if (won && !view.querySelector('.prize')) view.querySelector('.next').insertAdjacentHTML('afterend', prize(won));
  };
  view.querySelector('.quiz').onclick = e => { const b = e.target.closest('button'); if (!b) return; const n = +b.closest('fieldset').dataset.q, k = +b.dataset.o; mine[n].push(k); if (k !== l.q[n].a && mine[n].length === 1) { missed(`lesson:${l.id}:${n}`); save(); } paint(); };
  paint();
}
// Puts a lesson's picture after the opening paragraph, and after its list if one follows. Layers come last in "Think like a defender".
function withFigure(l) {
  const f = FIG[l.id], b = l.body, t = l.intro ? `<h2>Your turn</h2><p>${l.intro}</p>` : ''; if (!f) return b + t;
  if (l.id === 'cyber-thinking') return b + f + t;
  const p = b.indexOf('</p>') + 4, i = b.slice(p).trimStart().startsWith('<ul>') ? b.indexOf('</ul>') + 5 : p;
  return b.slice(0, i) + f + b.slice(i) + t;
}
function drawGlossary() {
  view.innerHTML = `<section class="band"><h1 tabindex="-1">Look it up</h1><p style="margin-top:16px">${GLOSSARY.length} future words, minus the jargon.</p><label class="sel" for="find">Search<input type="search" id="find" placeholder="For example, passkey" autocomplete="off"></label><div id="hits" aria-live="polite"></div></section>`;
  const inp = document.getElementById('find'); inp.value = query;
  const show = () => { query = inp.value; const q = query.trim().toLowerCase(), g = GLOSSARY.filter(x => (x[0] + x[1]).toLowerCase().includes(q)), ls = q ? ALL.filter(l => (l.t + l.body.replace(/<[^>]+>/g, ' ')).toLowerCase().includes(q)) : [];
    const name = id => ALL.find(l => l.id === id);
    document.getElementById('hits').innerHTML = (ls.length ? `<h2>Lessons</h2><p>${ls.map(l => `<a href="#${l.id}">${l.t}</a>`).join('<br>')}</p>` : '') + (g.length ? `<dl class="terms">${g.map(([w, d, id]) => `<div><dt>${w}</dt><dd>${d} <a href="#${id}">${name(id).t}</a></dd></div>`).join('')}</dl>` : ls.length ? '' : '<p class="note">No match. Try a shorter word.</p>'); };
  inp.oninput = show; show();
}
// "Where do I start?": one question at a time, then one lesson.
function drawStarter() {
  const at = answers.length, q = STARTER[at];
  if (q) view.innerHTML = `<section class="band starter"><p class="sub" style="margin:0 0 14px">Question ${at + 1} of ${STARTER.length}</p><div class="meter"><i style="width:${at / STARTER.length * 100}%"></i></div><h1 tabindex="-1">${q.q}</h1><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${o[0]}</button>`).join('')}</div>${at ? '<button class="quiet" data-back>Back</button>' : ''}</section>`;
  else {
    const pts = Object.fromEntries(TRACKS.map(t => [t.id, 0])); let style = 'idea', level = 'new';
    answers.forEach((a, i) => { const v = STARTER[i].o[a][1]; if (typeof v === 'object') for (const k in v) pts[k] += v[k]; else if (STARTER[i].style) style = v; else level = v; });
    // On a tie, the first answer decides.
    const lead = Object.keys(STARTER[0].o[answers[0]][1])[0], order = TRACKS.map(t => t.id).sort((x, y) => pts[y] - pts[x] || (y === lead) - (x === lead)), t = TRACKS.find(x => x.id === order[0]), u = TRACKS.find(x => x.id === order[1]);
    let l = ALL.find(x => x.id === FIRST[t.id][level === 'more' ? 'more' : style]); const had = done[l.id]; if (had) l = ALL.find(x => x.track === l.track && !done[x.id]) || l;
    const why = level === 'more' ? 'You know the basics, so let\u2019s skip ahead.' : {use: 'You can use this one today.', play: 'There\u2019s plenty here to play with.', idea: 'This is the big idea that everything else builds on.'}[style];
    view.innerHTML = `<section class="band starter ${t.id}"><p class="sub" style="margin:0 0 14px">Your match</p><h1 tabindex="-1">${l.t}</h1><p class="lead">${had ? 'You\u2019ve done our first pick, so here\u2019s the next one.' : why} It takes about ${mins(l)} minutes.</p><div class="btns"><a class="button go" href="#${l.id}">Let's go</a><a class="button" href="#${t.id}">Explore ${t.name}</a></div><p>${pts[u.id] ? `You might also like <a class="${u.id}" href="#${u.id}">${u.name}</a>.` : ''}</p><button class="quiet" data-again>Start over</button></section>`;
  }
  view.querySelector('.starter').onclick = e => { const b = e.target.closest('button'); if (!b) return; if ('back' in b.dataset) answers.pop(); else if ('again' in b.dataset) answers = []; else answers.push(+b.dataset.i); drawStarter(); view.querySelector('h1').focus({preventScroll: true}); scrollTo(0, 0); };
}
// The certificate is drawn as a picture, so that it can be saved and shared.
async function paintCertificate(t, who) {
  const W = 1600, H = 1130, cv = document.createElement('canvas'), c = cv.getContext('2d'), col = FIELD.color(t.id), full = count2(t) === 4 && game.made[t.id]; cv.width = W; cv.height = H;
  await Promise.race([Promise.all(['400 60px Unbounded', '500 60px Unbounded', '400 30px Sora', '500 30px Sora'].map(f => document.fonts.load(f, who || 'A'))).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
  c.fillStyle = '#0a0722'; c.fillRect(0, 0, W, H);
  const g2 = c.createRadialGradient(1500, 1060, 0, 1500, 1060, 900); g2.addColorStop(0, FIELD.second(t.id) + '59'); g2.addColorStop(1, FIELD.second(t.id) + '00'); c.fillStyle = g2; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(1240, 500, 0, 1240, 500, 760); g.addColorStop(0, col + '70'); g.addColorStop(.5, col + '2a'); g.addColorStop(1, col + '00'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = col + '66'; c.lineWidth = 3; c.beginPath(); c.roundRect(44, 44, W - 88, H - 88, 36); c.stroke();
  FIELD.still(c, t.id, 1225, 500, 270, 3600);
  const text = (s, y, font, fill, max) => { let size = +font.match(/(\d+)px/)[1]; do c.font = font.replace(/\d+px/, size + 'px'); while (c.measureText(s).width > max && --size > 16); c.fillStyle = fill; c.fillText(s, 120, y); };
  c.save(); c.translate(116, 112); c.scale(1.15, 1.15); c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.stroke(new Path2D('M14 58V27a20 20 0 1 1 20 20H28')); c.fillStyle = '#fff'; c.beginPath(); c.arc(34, 27, 6.5, 0, 7); c.fill(); c.restore();
  c.font = '500 34px Sora, sans-serif'; c.fillStyle = '#eef1fb'; c.fillText('Plainfuture', 206, 160);
  text('Certificate of completion', 340, '400 30px Sora, sans-serif', '#a4adc6', 760);
  text(who || 'Your name', 440, '500 72px Unbounded, Sora, sans-serif', who ? '#fff' : '#5d6785', 800);
  text(full ? 'finished every lesson and the big project in' : 'finished all five lessons in', 540, '400 30px Sora, sans-serif', '#a4adc6', 760);
  text(t.name, 624, '400 54px Unbounded, Sora, sans-serif', col, 760);
  c.lineWidth = 9; c.strokeStyle = col; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 1.2566 + .12; c.beginPath(); c.arc(166, 780, 42, a, a + 1.0166); c.stroke(); } c.textAlign = 'center'; c.font = '500 34px Sora, sans-serif'; c.fillStyle = '#fff'; c.fillText(full ? '9' : '5', 166, 792); c.textAlign = 'left';
  c.font = '400 26px Sora, sans-serif'; c.fillStyle = '#c9d1e8'; c.fillText(full ? '9 lessons, 18 questions and a big project' : '5 lessons and 10 questions', 236, 789);
  text('Issued ' + new Date(issued[t.id]).toLocaleDateString('en-US', {day: 'numeric', month: 'long', year: 'numeric'}), 940, '400 28px Sora, sans-serif', '#eef1fb', 800);
  text('A personal record of learning. It is not a formal qualification.', 1000, '400 22px Sora, sans-serif', '#a4adc6', 900);
  return cv;
}
function drawCertificate(t) {
  const full = count2(t) === 4 && game.made[t.id], n = count(t), left = t.lessons.find(l => !done[l.id]);
  if (left) { view.innerHTML = `<section class="band starter ${t.id}"><h1 tabindex="-1">${t.name} certificate</h1><p class="lead">${n} of 5 lessons done. Finish the rest to unlock it.</p>${ring(t)}<p></p><a class="button go" href="#${left.id}">Keep going: ${left.t}</a></section>`; return; }
  if (!issued[t.id]) { issued[t.id] = Date.now(); save(); }
  const share = `I just finished ${t.name} on Plainfuture: ${full ? 'nine lessons and a big project' : 'five lessons and ten questions'}.`;
  view.innerHTML = `<section class="band cert ${t.id}"><div><h1 tabindex="-1">Your ${t.name} certificate</h1><label class="sel" for="cert-name">Name on the certificate<input type="text" id="cert-name" maxlength="40" autocomplete="name"></label><p class="fine" style="margin:0 0 24px">Your name never leaves this browser.</p><div class="btns"><button class="go" id="cert-save">Save my certificate</button><button id="cert-copy">Copy a post to share</button></div><p class="note" id="cert-say" aria-live="polite"></p><p>${share}</p></div><img alt="" id="cert-img" width="1600" height="1130"></section>`;
  const inp = document.getElementById('cert-name'), img = document.getElementById('cert-img'), say = s => { const p = document.getElementById('cert-say'); if (p) p.textContent = s; }; inp.value = name; let cv, turn = 0;
  const show = async () => { const me = ++turn, c = await paintCertificate(t, name.trim()); if (me !== turn) return; cv = c; img.src = c.toDataURL('image/png'); img.alt = `Certificate of completion. ${name.trim() || 'Your name'} finished ${full ? 'every lesson and the big project' : 'all five lessons'} in ${t.name}.`; };
  inp.oninput = () => { name = inp.value; save(); show(); };
  const hand = 'To save it, press and hold the picture, or right-click it, and choose Save Image.';
  document.getElementById('cert-save').onclick = () => {
    if (!name.trim()) { say('Type your name first.'); return inp.focus(); }
    if (!cv) return say('The picture is still being drawn. Try again in a moment.');
    cv.toBlob(async blob => { const filename = `plainfuture-${t.id}-certificate.png`;
      if (saver) { try { await saver.save({filename, data: blob}); say('Saved.'); } catch { say('It was not saved. ' + hand); } }
      else if (window.top === window) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say('Your download has started.'); }
      else say(hand); }, 'image/png'); };
  document.getElementById('cert-copy').onclick = async () => { try { await navigator.clipboard.writeText(share); say('Message copied. Paste it wherever you like, and add the picture.'); } catch { say('Copying was blocked. Select the message below and copy it.'); } };
  show();
}
// Real-life stories. Each one stops at a turning point and asks for a guess before it shows the ending.
const told = id => id in game.told;
const storyCard = s => `<a class="tale ${s.track}" href="#story-${s.id}"><small>${s.when}</small><b>${s.t}</b><span>${s.tease}</span><em>${told(s.id) ? 'Read again' : 'Read the story'}</em></a>`;
function drawStories() {
  view.innerHTML = `<section class="band"><h1 tabindex="-1">It really happened</h1><p class="lead">Eight true stories. Each one stops at the big moment, and you guess what comes next.</p><div class="tales">${STORIES.map(storyCard).join('')}</div></section>`;
}
function drawStory(s) {
  const l = ALL.find(x => x.id === s.go), i = STORIES.indexOf(s), nx = STORIES.slice(i + 1).concat(STORIES.slice(0, i)).find(x => !told(x.id)) || STORIES[(i + 1) % STORIES.length], ps = a => a.map(x => `<p>${x}</p>`).join('');
  view.innerHTML = `<section class="band top ${s.track}"><div><a href="#stories">True stories</a><h1 tabindex="-1">${s.t}</h1><p>${s.when}</p></div>${scene(l.track, 2400)}</section>
  <section class="band tell ${s.track}">${ps(s.s)}<h2>${s.q}</h2><div class="opts">${s.o.map((o, k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div id="ending" aria-live="polite"></div></section>`;
  const box = view.querySelector('.opts'), end = document.getElementById('ending');
  const show = (pick, g) => {
    box.querySelectorAll('button').forEach((b, k) => { b.disabled = true; b.classList.toggle('right', k === s.a); b.classList.toggle('wrong', k === pick && k !== s.a); });
    end.innerHTML = `${pick < 0 ? '' : `<p class="note">${pick === s.a ? 'Good guess!' : 'Not this time.'}</p>`}${ps(s.end)}<div class="dare"><h2>What to take from it</h2><p>${s.why}</p></div>${g && g.points ? prize(g) : ''}<p class="fine">Where we checked this: ${s.src.map(([n, u]) => `<a href="${u}">${n}</a>`).join(', ')}.</p>
    <div class="finals">${card(l.track, s.go, 'See how it works', HOOKS[s.go] || l.t, l.t)}${card(TRACKS.find(t => t.id === nx.track), 'story-' + nx.id, 'Next story', nx.tease, nx.t)}</div>`;
  };
  if (told(s.id)) show(game.told[s.id]);
  box.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const k = +b.dataset.k; if (k === s.a) cheer(); show(k, gain(() => { game.told[s.id] = k; learnedToday(); })); };
}
function drawCareers() {
  view.innerHTML = `<section class="band"><h1 tabindex="-1">Turn curiosity into a career</h1><p class="lead">Twelve jobs, what they pay, and your next three steps.</p><nav class="btns jump" aria-label="Subjects">${TRACKS.map(t => `<button class="${t.id}" data-to="${t.id}">${t.name}</button>`).join('')}</nav></section>
  ${TRACKS.map(t => { const c = JOBS[t.id]; return `<section class="band work ${t.id}" id="work-${t.id}"><h2 tabindex="-1">${t.name}</h2><p class="sub">${c.hook}</p><div class="jobs">${c.jobs.map(([n, what, as, pay, up, study, u]) => `<article><h3>${n}</h3><p>${what}</p><dl><div><dt>Typical US pay</dt><dd class="pay">${pay} a year</dd></div><div><dt>Job growth, 2025 to 2035</dt><dd>${up.replace('-', '\u2212')}</dd></div><div><dt>Way in</dt><dd>${study}</dd></div></dl><p class="as">Figures for <a href="${u}">${as}</a></p></article>`).join('')}</div>
  <div class="path"><div><h3>Start here</h3><ul class="plain">${c.start.map(id => `<li><a href="#${id}">${ALL.find(l => l.id === id).t}</a></li>`).join('')}<li><a href="#project-${t.id}">${PROJECT[t.id].t}</a></li></ul></div><div><h3>Learn next</h3><ol>${c.next.map(x => `<li>${x}</li>`).join('')}</ol></div><div><h3>Try this</h3><p><a href="${c.link[1]}">${c.link[0]}</a></p></div></div></section>`; }).join('')}
  <section class="band"><h2>About these numbers</h2><p style="max-width:44em">Pay is the middle salary in the United States in May 2025, so half of workers earned more and half earned less. New jobs like these aren’t all counted separately, so each card shows the closest job that the US Bureau of Labor Statistics tracks. Beginners usually earn less, and pay differs from country to country.</p></section>`;
  view.querySelector('.jump').onclick = e => { const b = e.target.closest('button'); if (!b) return; const s = document.getElementById('work-' + b.dataset.to); s.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); s.querySelector('h2').focus({preventScroll: true}); };
}
function drawSources() {
  view.innerHTML = `<section class="band"><h1 tabindex="-1">Sources</h1><p style="margin-top:16px;max-width:40em">We checked the facts most likely to change against these pages in December 2026.</p><dl class="terms">${SOURCES.map(([n, d, u]) => `<div><dt><a href="${u}">${n}</a></dt><dd>${d}</dd></div>`).join('')}</dl></section>`;
}
const hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
function route(first) {
  const id = hash(), t = TRACKS.find(x => x.id === id), l = ALL.find(x => x.id === id);
  if (id === 'main') return;
  const by = p => TRACKS.find(x => p + x.id === id), cert = by('certificate-'), proj = by('project-'), boss = by('boss-'), dare = id.match(/^challenge-(\d{5})-([0-5])$/), fair = dare && +dare[1] <= today() + 1, job = by('careers-'), tale = STORIES.find(x => 'story-' + x.id === id), other = t || l || cert || proj || boss || fair || tale || job || ['stories', 'careers', 'glossary', 'sources', 'where-to-start', 'daily', 'progress', 'review'].includes(id);
  home.hidden = !!other; view.hidden = !other; view.textContent = '';
  if (t) drawTrack(t); else if (l) drawLesson(l); else if (id === 'glossary') drawGlossary(); else if (id === 'sources') drawSources(); else if (id === 'stories') drawStories(); else if (tale) drawStory(tale); else if (id === 'careers' || job) drawCareers(); else if (id === 'daily') drawDaily(); else if (id === 'progress') drawProgress(); else if (id === 'review') drawReview(); else if (proj) drawProject(proj); else if (boss) drawBoss(boss); else if (fair) drawDaily(+dare[1], +dare[2]); else if (id === 'where-to-start') { if (!first && answers.length === STARTER.length) answers = []; drawStarter(); } else if (cert) drawCertificate(cert); else drawHome();
  FIELD.mount(document);
  document.title = (l ? l.t + ' | ' : t ? t.name + ' | ' : tale ? tale.t + ' | ' : id === 'stories' ? 'True stories | ' : id === 'careers' || job ? 'Careers | ' : id === 'glossary' ? 'Glossary | ' : id === 'daily' ? 'Daily Challenge | ' : id === 'progress' ? 'Your progress | ' : id === 'review' ? 'Memory check | ' : proj ? PROJECT[proj.id].t + ' | ' : boss ? BOSS[boss.id].t + ' | ' : fair ? 'Friend challenge | ' : id === 'sources' ? 'Sources | ' : id === 'where-to-start' ? 'Where to start | ' : cert ? 'Certificate | ' : '') + 'Plainfuture';
  document.querySelectorAll('header nav a').forEach(a => { const on = a.hash === '#' + ((l && l.track.id) || (cert || proj || boss || job || (tale && {id: tale.track}) || {id}).id); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if (first) return reveal();
  if (id === 'subjects') { reveal(); return document.getElementById('subjects').scrollIntoView(); }
  if (job) { reveal(); const w = document.getElementById('work-' + job.id); w.scrollIntoView(); return w.querySelector('h2').focus({preventScroll: true}); }
  scrollTo(0, 0); const h = document.querySelector((other ? '#view' : '#home') + ' h1'); h.tabIndex = -1; h.focus({preventScroll: true}); reveal();
}
let saver = null; window.claude?.use?.('downloads').then(d => { saver = d; }).catch(() => {});
for (const s of document.querySelectorAll('[data-art]')) s.innerHTML = MINI[s.dataset.art];
LABS.arm(document.getElementById('demo'));
gain(() => {});
addEventListener('hashchange', () => route());
const reset = document.getElementById('reset'); let armed;
reset.onclick = () => { if (!armed) { armed = setTimeout(() => { armed = 0; reset.textContent = 'Reset my progress'; }, 5000); reset.textContent = 'Press again to reset'; return; }
  clearTimeout(armed); armed = 0; done = {}; last = ''; picks = {}; name = ''; issued = {}; answers = []; guest = {day: 0, picks: []}; game = BLANK(); save(); chip(); reset.textContent = 'All reset'; route(true); };
// Keeps quiz answers, the search and demo settings when the page is updated while someone has it open.
const hot = window.claude?.hot;
const start = d => { picks = d?.picks || {}; query = d?.query || ''; answers = d?.answers || []; guest = d?.guest || guest; route(true);
  if (d?.at === hash()) for (const [i, v] of d.fields || []) { const e = document.getElementById(i); if (!e) continue; typeof v === 'boolean' ? e.checked = v : e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); } };
hot?.snapshot?.(() => ({picks, query, answers, guest, at: hash(), fields: [...document.querySelectorAll('input[id],select[id]')].filter(e => e.closest('#view')).map(e => [e.id, /box|radio/.test(e.type) ? e.checked : e.value])}));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
