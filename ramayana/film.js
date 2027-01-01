/* Adapted from ../mahabharata/film.js, whose people, places and props this film uses.
   The film: takes the parts, runs the camera, the light, the cards and the menu of parts.
   A scene: len (in screens of scrolling), light [from, to], cam [[k, x, y, width], ...],
   A scene with beats: true is timed by its cards: k is then the card number plus how far through it we are (2.5 = halfway through the third card),
   the camera and the light count the same way, and { wait: 1 } is a pause with no card.
   poem: [from, to] = the verses it tells, as they are numbered in the book (poem/, poem-panel.js),
   floor(k) = 0..1, a polished stone floor in place of the river (stone = its colours), bank(k, t) = who stands on land (mirrored in the river), water(k, t) = who is in or over the water, over(k, t) = the air, cards. */
let T = 0;
/* the books: more are added as they are made; each one's files load when it is opened */
const COMMON = ['halls.js', 'stage.js', 'book-3/forest.js', 'war.js'].map(f => '../mahabharata/' + f).concat('helpers.js', 'helpers-3.js');
const BOOKS = [ // Bhanubhakta's seven kandas
  { title: 'Childhood', parts: 5 },
  { title: 'The forest', parts: 5 },
  { title: 'The stolen queen', parts: 7 },
  { title: 'The king of the monkeys', parts: 8 },
  { title: 'Hanuman in Lanka', parts: 9 },
  { title: 'The war', parts: 22 },
  { title: 'The last book', parts: 16 },
].map((b, i) => ({ title: b.title, files: [...COMMON, `poem/book-${i + 1}.js`, ...Array.from({ length: b.parts }, (_, j) => `book-${i + 1}/part-${j + 1}.js`)] }));
let PARTS = []; // the parts of the book that is open
const PLACES = []; // places that a book adds to the land

/* ---------- helpers for the scenes ---------- */
const walkTo = (k, a, b, x0, x1) => { const q = seg(k, a, b); return { x: lerp(x0, x1, q), walk: q > 0 && q < 1 ? Math.min(1, q*8, (1 - q)*8) : 0, ph: lerp(x0, x1, q)/15 }; };
const who = (name, s = 1) => (x, y, o) => person(name, x, y, s, { t: T, ...o });
const rise = (x, y, r, fn) => { // someone standing in the river: r = 0 under water, 1 = up
  c.save(); c.beginPath(); c.rect(x - 420, y - 700, 840, 700); c.clip(); c.translate(0, (1 - r)*200); fn(); c.restore();
  c.save(); c.globalAlpha *= .26*r; c.beginPath(); c.rect(x - 200, y, 400, 130); c.clip(); c.translate(0, y*2 - 14); c.scale(1, -1); fn(); c.restore();
};
const rings = (x, y, t, a = 1, n = 4) => { for(let i=0;i<n;i++){ const q = (t*.4 + i/n) % 1; c.strokeStyle = `rgba(255,255,255,${(1 - q)*.8*a})`; c.lineWidth = 2.6*(1 - q) + .6; c.beginPath(); c.ellipse(x, y + 2, 26 + q*110, 5 + q*18, 0, 0, TAU); c.stroke(); } };
const spray = (x, y, t, a, h = 220, n = 46) => { if(a > .1) Sound.hear('rise', a); for(let i=0;i<n;i++){ const R = rng(i + 11), q = (t*(.35 + R()*.4) + R()) % 1, ang = R()*TAU + q*5, r = (18 + R()*34)*(1 - q*.35); c.fillStyle = `rgba(${i % 2 ? '236,250,255' : '168,224,238'},${a*Math.sin(q*Math.PI)*.95})`; c.beginPath(); c.arc(x + Math.cos(ang)*r, y - q*h, 1.6 + R()*4, 0, TAU); c.fill(); } };
const veil = (x, y, t, a, h = 200) => { if(a > .1) Sound.hear('rise', a); // water that stands up like cloth
  if(a <= 0) return; for(let j=0;j<7;j++){ const ph = t*2.4 + j*.9, w = 46 - j*4; c.strokeStyle = `rgba(${j % 2 ? '255,255,255' : '140,212,232'},${.55*a})`; c.lineWidth = 9 - j; c.lineCap = 'round'; c.beginPath(); for(let i=0;i<=16;i++){ const u = i/16, px = x + Math.sin(ph + u*7)*w*(1 - u*.55), py = y - u*h*a; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } };
const spark = (x, y, r, a = 1, t = 0) => { if(a <= 0) return; glow(x, y, r*5, 'rgba(255,224,130,.9)', a*.9); glow(x, y, r*2, 'rgba(255,252,228,1)', a); c.save(); c.globalAlpha *= a; c.fillStyle = '#FFFDF0'; const p = r*(1.5 + .3*Math.sin(t*5 + x)); c.beginPath(); for(let i=0;i<8;i++){ const q = i*TAU/8, m = i % 2 ? r*.42 : p; c.lineTo(x + Math.cos(q)*m, y + Math.sin(q)*m); } c.fill(); c.restore(); };
const act = (n, x, y, o = {}) => person(n, x, y, o.s || 1, { t: T, ...o });
const says = (k, i) => k > i + .05 && k < i + .82; // is this person speaking during beat i?
const fade = (a, fn) => { if(a <= .01) return; c.save(); c.globalAlpha *= clamp(a); fn(); c.restore(); };
const beam = (x, y, a, col = '255,226,140') => { if(a <= .01) return; const g = c.createLinearGradient(0, y - 760, 0, y); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${.65*a})`); c.fillStyle = g; c.beginPath(); c.moveTo(x - 30, y - 760); c.lineTo(x + 30, y - 760); c.lineTo(x + 92, y); c.lineTo(x - 92, y); c.fill(); glow(x, y - 70, 190, `rgba(${col},.8)`, a); };
const arrow = (x, y, a, s = 1) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); c.strokeStyle = '#8A5A34'; c.lineWidth = 3; c.beginPath(); c.moveTo(-34, 0); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#FFF0C0'; c.beginPath(); c.moveTo(32, 0); c.lineTo(18, -5); c.lineTo(18, 5); c.fill(); c.fillStyle = '#E2604A'; c.beginPath(); c.moveTo(-36, -6); c.lineTo(-20, -1); c.lineTo(-20, 1); c.lineTo(-36, 6); c.fill(); c.restore(); };
const aiming = (pull = 1, sz = .85) => ({ handN: [38, -116], handF: [lerp(24, -4, pull), -116], grip: (x, y, fx, fy) => bowInHand(x, y, pull, fx, fy, sz) });
const holdBow = (sz = .85) => ({ handN: [24, -84], grip: (x, y) => bowInHand(x, y, 0, 0, 0, sz) });
const holdBowOnGround = (x, y) => { c.save(); c.translate(x, y - 4); c.rotate(1.45); c.scale(1, 1); bowInHand(0, 0, 0, 0, 0, .8); c.restore(); };
const chariotOf = (x, y, t, go, riders, cols = ['#EFE6DA', '#FFFFFF'], flag = '#3E6DB4') => { const s = .8; contact(x + 60, y, 210, .22); horse(x + 190*s, y - 4, s*.9, t*8, cols[0], !go); horse(x + 215*s, y + 5, s*.94, t*8 + .8, cols[1], !go); c.strokeStyle = '#8A5230'; c.lineWidth = 6; c.beginPath(); c.moveTo(x + 40, y - 48); c.lineTo(x + 190, y - 82); c.stroke(); c.strokeStyle = 'rgba(90,50,30,.8)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x + 26, y - 128); c.quadraticCurveTo(x + 130, y - 106, x + 226, y - 106); c.stroke();
  banner(x - 66, y - 40, 190, flag, t, 1.2); if(riders) riders(x, y - 44); c.fillStyle = '#C8643E'; c.beginPath(); c.moveTo(x - 82, y - 40); c.lineTo(x + 46, y - 40); c.quadraticCurveTo(x + 66, y - 66, x + 52, y - 98); c.lineTo(x + 40, y - 92); c.quadraticCurveTo(x + 46, y - 70, x + 30, y - 64); c.lineTo(x - 78, y - 72); c.closePath(); c.fill(); c.fillStyle = GOLD; c.fillRect(x - 82, y - 46, 130, 7); for(let i=0;i<5;i++){ c.beginPath(); c.arc(x - 62 + i*21, y - 57, 4, 0, TAU); c.fill(); }
  const a = go ? t*7 : 0, wy = y - 34; c.strokeStyle = '#6A3C22'; c.lineWidth = 7; c.beginPath(); c.arc(x - 14, wy, 34, 0, TAU); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 2.4; c.beginPath(); c.arc(x - 14, wy, 30, 0, TAU); for(let i=0;i<10;i++){ c.moveTo(x - 14, wy); c.lineTo(x - 14 + Math.cos(a + i*TAU/10)*30, wy + Math.sin(a + i*TAU/10)*30); } c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.arc(x - 14, wy, 7, 0, TAU); c.fill(); };
const flipped = (x, fn) => { c.save(); c.translate(x, 0); c.scale(-1, 1); fn(); c.restore(); };
const throne = (x, y) => { c.fillStyle = '#C8643E'; c.beginPath(); c.roundRect(x - 44, y - 122, 20, 122, 8); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(x - 34, y - 126, 14, 0, TAU); c.fill(); c.fillStyle = '#E3A23E'; c.fillRect(x - 44, y - 50, 84, 12); c.fillStyle = '#A84A34'; c.fillRect(x - 38, y - 40, 72, 40); c.fillStyle = '#F6CF6E'; for(let i=0;i<4;i++) c.fillRect(x - 32 + i*18, y - 30, 8, 18); };
const boat = (x, y, t, fn) => { const yy = y + Math.sin(t*1.4)*3; c.save(); c.globalAlpha *= .24; c.fillStyle = '#5A3428'; c.beginPath(); c.ellipse(x, yy + 34, 120, 15, 0, 0, TAU); c.fill(); c.restore(); fn(yy);
  c.fillStyle = '#B5653C'; c.beginPath(); c.moveTo(x - 142, yy - 34); c.quadraticCurveTo(x, yy + 14, x + 142, yy - 34); c.quadraticCurveTo(x + 104, yy + 28, x + 56, yy + 30); c.lineTo(x - 56, yy + 30); c.quadraticCurveTo(x - 104, yy + 28, x - 142, yy - 34); c.fill(); c.strokeStyle = '#F6CF6E'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 142, yy - 34); c.quadraticCurveTo(x, yy + 14, x + 142, yy - 34); c.stroke(); c.strokeStyle = 'rgba(90,40,24,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 116, yy - 6); c.quadraticCurveTo(x, yy + 22, x + 116, yy - 6); c.stroke(); for(const d of [-1, 1]){ c.fillStyle = '#FFF4DE'; c.beginPath(); c.ellipse(x + d*112, yy - 12, 8, 5, d*-.4, 0, TAU); c.fill(); c.fillStyle = '#2A1A20'; c.beginPath(); c.arc(x + d*113, yy - 12, 2.8, 0, TAU); c.fill(); } };

/* ---------- the film ---------- */
const Film = (() => {
const track = document.getElementById('track'), host = document.getElementById('cards'), cue = document.getElementById('cue'), veilEl = document.getElementById('veil');
let book = -1, S = [], KEYS = [], total = 1, now = -1, shown = 0, first = true;
function beats(q){ // give each card time to be read, and note where each beat begins
  let u = .1; q.marks = [u]; q.cards.forEach(d => { const words = `${d.voice || ''} ${d.text || ''}`.trim().split(/\s+/).length, n = d.wait || Math.max(1, .55 + words*.088); d.a = u + .03; u += n; d.b = u - .02; q.marks.push(u); });
  const N = q.marks.length - 1, z = q.cam[q.cam.length - 1]; if(z[0] < N - .12) q.cam.push([N - .1, ...z.slice(1)]); // stay until the last card has been read
  q.len = u + .1; q.cards = q.cards.filter(d => !d.wait); q.cards.forEach(d => { d.a /= q.len; d.b /= q.len; }); q.cam = q.cam.map(([k, x, y, w]) => { const i = clamp(Math.floor(k), 0, q.marks.length - 2); return [Math.min(1, lerp(q.marks[i], q.marks[i + 1], k - i)/q.len), x, y, w]; });
}
/* With the poem shown beside the film, a scene that tells many verses plays slower, so that each line stays lit for at least LINE_SECONDS and can be read at its metre. */
const LINE_SECONDS = 5, SECONDS_PER_UNIT = () => 3.4*(innerWidth < 700 ? .9 : 1); // the player moves one screen in 3.4 seconds; a unit of film is a screen (90% of one on a phone)
const stretchOf = q => typeof Poem === 'undefined' || !Poem.isOn() || !q.poem ? 1 : Math.max(1, (q.poem[1] - q.poem[0] + 1)*4*LINE_SECONDS/(q.len0*SECONDS_PER_UNIT()));
function space(keep){ // lay the scenes out along the scroll track, keeping the same moment on screen if asked
  let i = -1, at = 0; if(keep){ i = S.findIndex(q => shown >= q.a && shown < q.b); if(i < 0) i = S.length - 1; at = clamp((shown - S[i].a)/S[i].len); }
  KEYS = []; total = 0; S.forEach(q => { const f = stretchOf(q); q.len = q.len0*f; if(q.marks0) q.marks = q.marks0.map(m => m*f); q.a = total; total += q.len; q.b = total; q.cam.forEach(([k, x, y, w]) => KEYS.push([q.a + k*q.len, x, y, w])); });
  track.style.height = (total*(innerWidth < 700 ? 90 : 100) + 100) + 'vh';
  if(keep && i >= 0){ shown = S[i].a + at*S[i].len; const m = document.documentElement.scrollHeight - innerHeight; if(m > 0) scrollTo(0, shown/total*m); }
}
const beatAt = (q, k) => { const u = k*q.len, M = q.marks; let i = M.findIndex(m => m > u); if(i < 0) i = M.length - 1; i = Math.max(1, i); return clamp(i - 1 + (u - M[i - 1])/(M[i] - M[i - 1]), 0, M.length - 1); };
function load(i, fresh){
  now = i; const P = PARTS[i]; S = P.scenes; host.textContent = '';
  S.forEach(q => { if(q.beats && !q.marks) beats(q); if(q.len0 == null){ q.len0 = q.len; q.marks0 = q.marks && q.marks.slice(); } });
  space(false); shown = Player.enter(book, i, fresh)*total; first = true; // where the viewer stopped in this part
  const last = S[S.length - 1], next = PARTS[i + 1], end = last.cards.find(d => d.end); if(!end) last.cards.push({ end: true, title: next ? `Next, part ${i + 2}` : BOOKS[book].more ? `Book ${book + 1} goes on` : BOOKS[book + 1] ? `Next, book ${book + 2}` : 'The Ramayana', big: next ? next.title : BOOKS[book].more ? 'More parts are coming' : BOOKS[book + 1] ? BOOKS[book + 1].title : `The end of book ${book + 1}`, book: next || BOOKS[book].more || !BOOKS[book + 1] ? book : book + 1, go: next ? i + 1 : 0, label: next ? `Play part ${i + 2}` : BOOKS[book].more ? 'Watch again from part 1' : BOOKS[book + 1] ? `Play book ${book + 2}` : 'Watch again from part 1', a: 1 - 1.5/last.len, b: 9 });
  if(!S[0].cards.some(d => d.start)) S[0].cards.unshift({ start: true, title: `The Ramayana · Book ${book + 1} of 7 · Part ${i + 1}`, big: P.title, a: 0, b: S[0].marks ? (S[0].marks[1] - .05)/S[0].len : .25 });
  S.forEach(q => q.cards.forEach(d => { const el = document.createElement('div'); el.className = 'card ' + (d.title ? 'title' : d.count ? 'count' : d.voice ? 'voice' : d.at ? 'speech' : 'tell'); const add = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; e.textContent = txt; if(d.lang && cls === 'say') e.lang = d.lang; el.appendChild(e); return e; };
    if(d.title){ add('p', 'sub', d.title); add('h1', '', d.big); if(d.end){ const b = add('button', 'go', d.label); b.type = 'button'; b.onclick = () => go(d.go, d.book); } } else { if(d.who) add('p', 'who', d.who); if(d.voice) add('p', 'shout', d.voice); add('p', 'say', d.text || d.count); } host.appendChild(el); d.el = el; d.on = false; }));
  shrink(); menuLabel(); document.title = `The Ramayana: ${P.title}`;
}
const HAVE = {}, script = src => HAVE[src] ||= new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.async = false; e.onload = ok; e.onerror = () => no(new Error('Could not load ' + src)); document.head.append(e); });
async function fetchBook(b){ if(!BOOKS[b].parts){ const open = PARTS; PARTS = []; try { await Promise.all(BOOKS[b].files.map(script)); /* all at once; they still run in this order */ BOOKS[b].parts = PARTS; } finally { PARTS = open; } } return BOOKS[b].parts; }
async function open(b){ PARTS = await fetchBook(b); book = b; buildMenu(); }
let moving = false;
async function go(i, b = book){ if(moving) return; moving = true; const fresh = i === now && b === book; /* picking the part that is open starts it again */ play(false); veilEl.classList.add('on'); await new Promise(r => setTimeout(r, reduce ? 0 : 420));
  try { await open(b); load(i, fresh); try { history.replaceState(null, '', `${location.pathname}${b ? '?book=' + (b + 1) : ''}#part-${i + 1}`); } catch {} play(true); } catch(e) { console.error(e); } // if the next book cannot load, stay where we are
  moving = false; requestAnimationFrame(() => veilEl.classList.remove('on')); }
const playBtn = () => document.querySelector('#player button');
function play(on){ const b = playBtn(); if(reduce && on) return; if(b && (b.getAttribute('aria-label') === 'Pause') !== on) b.click(); }
let nudge = 0; // on a narrow phone the camera leans over to whoever is speaking
const wider = w => H > W && window.PHONEW ? window.PHONEW(w) : w; // the battle books show a little more of the field on a phone
function lean(q, at){ const d = W < H && q.cards.find(d => d.at && at >= d.a && at < d.b), room = W/cam.s*.3, off = d ? d.at[0] - cam.x : 0, goal = Math.sign(off)*Math.max(0, Math.abs(off) - room); nudge = reduce ? goal : nudge + (goal - nudge)*.07; if(Math.abs(nudge) > .5) aim(cam.x + nudge, cam.y - (H/cam.s > 1100 ? 40 : 0), cam.w); }
function camera(u){ let i = KEYS.findIndex(q => q[0] > u); if(i < 0) i = KEYS.length; const a = KEYS[Math.max(0, i - 1)], b = KEYS[Math.min(KEYS.length - 1, i)], k = a === b ? 0 : (u - a[0])/(b[0] - a[0]), e = k*k*(3 - 2*k), far = Math.min(1.5, Math.max(0, Math.abs(b[1] - a[1]) - 2600)/6000), lift = Math.sin(e*Math.PI)*far; // long flights rise and look down on the land
  aim(lerp(a[1], b[1], e), lerp(a[2], b[2], e) - lift*60, wider(Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), e) + lift*.8))); }
function shrink(){ host.querySelectorAll('.tell .say, .voice .say, .speech .say, .title h1').forEach(e => { e.style.width = ''; const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect().width; if(w) e.style.width = Math.ceil(w + 2) + 'px'; }); } // cards hug their balanced lines
addEventListener('resize', shrink);
window.cardTop = null; // phone only: how high the words of the speaker reach, so that a picture can sit above them (null: words are at the top)
function placeCards(q, k){ const phone = W < 700; let top;
  S.forEach(p => p.cards.forEach(d => { const a = p === q ? Math.min(clamp((k - d.a)*p.len/.12 + (d.start ? 1 : 0)), clamp((d.b - k)*p.len/.12)) : 0; if(a <= 0){ if(d.on){ d.on = false; d.el.style.visibility = 'hidden'; } return; } if(!d.on){ d.on = true; d.el.style.visibility = 'visible'; } d.el.style.opacity = a.toFixed(3); if(!d.at) top = null;
    if(d.at){ const w = d.el.offsetWidth, h = d.el.offsetHeight, left = d.at[0] < cam.x, px = sx(d.at[0]), x = clamp(phone ? px - w/2 : left ? px - w + 20 : px - 20, window.poemEdge || 14, W - w - 14), floor = H - (phone ? 96 : 100) - (window.poemFloor || 0) - h, y = clamp(sy(d.at[1]) - h - (phone ? 26 : 0), phone ? 76 : 74, floor); top = phone && H > W ? y : null; d.el.style.transform = `translate(${x.toFixed(1)}px,${(y + (1 - a)*8).toFixed(1)}px)`; d.el.style.setProperty('--tail', clamp((sx(d.at[0]) + (phone ? 0 : left ? 6 : -6) - x)/w*100, 12, 88) + '%'); } }));
  if(top !== undefined) window.cardTop = top;
}
function frame(clock){
  requestAnimationFrame(frame); const t = T = reduce ? 0 : Player.time(clock), m = document.documentElement.scrollHeight - innerHeight, target = m > 0 ? clamp(scrollY/m)*total : 0;
  if(reduce && !first && Math.abs(target - shown) < .0005) return; first = false;
  shown = reduce || Math.abs(target - shown) > 6 ? target : shown + (target - shown)*.12;
  let i = S.findIndex(q => shown >= q.a && shown < q.b); if(i < 0) i = S.length - 1; const q = S[i], at = clamp((shown - q.a)/q.len), k = q.marks ? beatAt(q, at) : at;
  camera(shown); lean(q, at); if(window.poemEdge || window.poemFloor){ aim(cam.x - (window.poemEdge || 0)/2/cam.s, cam.y - (H/cam.s > 1100 ? 40 : 0) + (window.poemFloor || 0)*.3/cam.s, cam.w); } /* the picture moves into the room that the open poem leaves */ if(q.lightFn) setLight(...q.lightFn(k)); else setLight(q.light[0], q.light[1], ease(clamp(k/(q.lightBy || 1))));
  const se = q.season || ['green', 'green']; season.a = se[0]; season.b = se[1]; season.k = ease(clamp(k/(q.seasonBy || .7))); season.burn = q.burn ? q.burn(k) : 0; built.k = q.built ? q.built(k) : 1; lac.burn = q.lac ? q.lac(k) : 0; wheel.hit = q.hit ? q.hit(k) : 0; wheel.on = !!q.hit; if(typeof landOpt === 'object') landOpt.milk = q.milk ? q.milk(k) : 0; Object.assign(halls, { maya: q.maya ? q.maya(k) : 1, broken: q.broken ? q.broken(k) : 0, open: q.open ? q.open(k) : 0 });
  c.globalAlpha = 1; drawSky(t); if(cam.y > -900) mountains(.95); clouds(t, 1);
  if(sy(480) < H){ hills(); land(); flock(t, 9, 300, 250, 46, .8); flock(t, 5, 1700, 330, 34, .6, '#8A9AB0'); bank(t); city(t); newCity(t); village(t); hermitage(t); well(t); arena(t); lacHouse(t); hallOfDrupada(t); potter(t); PLACES.forEach(f => f(t)); if(q.bank) q.bank(k, t); const dry = q.dry ? q.dry(k) : 0, stone = q.floor ? q.floor(k) : 0; if(stone < 1) river(t, { dam: q.dam ? q.dam(k) : 0, dry }); if(stone > 0) polished(t, stone, q.stone); if(cam.y < 900 && !stone) ducks(t, dry); if(!stone && (!dry || cam.x < 1900)) lilies(t, dry); land(); if(q.water) q.water(k, t); if(cam.y < 800 && !stone) reeds(t, q.dry ? 1 - Math.min(1, dry*3) : 1); }
  else { land(); if(q.sky) q.bank(k, t); if(q.water) q.water(k, t); }
  if(q.over) q.over(k, t);
  flat(); c.fillStyle = lightNow[6]; c.fillRect(0, 0, W, H); placeCards(q, at); if(typeof Poem !== 'undefined') Poem.tick(book, now, i, at); if(PARTS[now]) Sound.tick({ part: PARTS[now].title, book: book + 1, scene: i, k, at, q, t, still: reduce }); cue.style.opacity = !reduce ? 0 : clamp(1 - shown/.4);
}

/* ---------- the menu: a row of the seven books, and the parts of the one that is picked ---------- */
const btn = document.getElementById('chapters'), dlg = document.getElementById('books'); let was = false;
let listed = 0; // the book whose parts are in the menu
const menuLabel = () => { btn.lastElementChild.textContent = `Book ${book + 1}, part ${now + 1}`; dlg.querySelectorAll('[data-part]').forEach(b => b.setAttribute('aria-current', listed === book && +b.dataset.part === now)); };
const shelf = document.createElement('div'); shelf.className = 'shelf'; shelf.setAttribute('role', 'group'); shelf.setAttribute('aria-label', 'Books'); { const w = document.createElement('span'); w.textContent = 'Book'; shelf.append(w); }
const spines = BOOKS.map((k, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = i + 1; b.title = k.title; b.setAttribute('aria-label', `Book ${i + 1}: ${k.title}`); b.onclick = () => pick(i); shelf.append(b); return b; });
function buildMenu(of = book){ listed = of; const parts = document.createElement('div'); parts.className = 'parts'; BOOKS[of].parts.forEach((p, j) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = `Part ${j + 1}: ${p.title}`; b.dataset.part = j; b.onclick = () => { dlg.close('go'); go(j, of); }; parts.append(b); }); const read = document.createElement('a'); read.className = 'read'; read.href = `kavita.html#book-${of + 1}`; read.textContent = 'Read the whole poem in Nepali'; parts.append(read); dlg.querySelector('.parts')?.remove(); dlg.querySelector('h2').textContent = `Book ${of + 1}: ${BOOKS[of].title}`; spines.forEach((b, i) => b.setAttribute('aria-pressed', i === of)); dlg.append(shelf, parts); }
async function pick(b){ if(moving || b === listed) return; moving = true; /* nothing else may open while its files load */ try { await fetchBook(b); buildMenu(b); menuLabel(); dlg.scrollTop = 0; } catch(e) { console.error(e); } moving = false; }
btn.onclick = () => { was = playBtn().getAttribute('aria-label') === 'Pause'; play(false); if(listed !== book){ buildMenu(); menuLabel(); } dlg.returnValue = ''; dlg.showModal(); };
dlg.addEventListener('close', () => { if(dlg.returnValue !== 'go' && was) play(true); });
dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
dlg.querySelector('.close').onclick = () => dlg.close();
addEventListener('keydown', e => { if(dlg.open) e.stopImmediatePropagation(); else if(e.key === ' ' && e.target.tagName === 'BUTTON') e.stopImmediatePropagation(); }, true); // the player must not also react

async function start(first = 1){ let { book: b, part: i, asked } = Player.begin(first); b = clamp(b, 0, BOOKS.length - 1); await open(b);
  if(i >= PARTS.length){ i = BOOKS[b].more ? PARTS.length - 1 : 0; if(!asked && BOOKS[b + 1]) await open(b + 1); } // this book was seen to the end: on to the next
  load(i); if(document.readyState !== 'complete') await new Promise(r => addEventListener('load', r)); setTimeout(() => play(true)); (document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(() => { shrink(); requestAnimationFrame(frame); }); }
return { start, go, respace: () => space(true), beats: () => S.flatMap(q => (q.marks || [0]).slice(0, -1).map((m, i) => (q.a + (q.marks ? lerp(m, q.marks[i + 1], .6) : 0))/total)) }; // beats: where each card sits, for checking the film
})();
