/* The film, adapted from the Mahabharata's (../mahabharata/film.js): takes the parts, runs the camera, the light, the cards and the menu of parts.
   A scene: len (in screens of scrolling), light [from, to], cam [[k, x, y, width], ...].
   A scene with beats: true is timed by its cards: k is then the card number plus how far through it we are (2.5 = halfway through the third card),
   the camera and the light count the same way, and { wait: 1 } is a pause with no card.
   bank(k, t) = who stands on the land, over(k, t) = the air in front, cards. */
let T = 0;
const TITLE = 'Muna Madan', FILES = ['part-1.js', 'part-2.js', 'part-3.js', 'part-4.js', 'part-5.js', 'part-6.js'];
let PARTS = [];

/* ---------- helpers for the scenes ---------- */
const walkTo = (k, a, b, x0, x1) => { const q = seg(k, a, b); return { x: lerp(x0, x1, q), walk: q > 0 && q < 1 ? Math.min(1, q*8, (1 - q)*8) : 0, ph: lerp(x0, x1, q)/15 }; };
const act = (n, x, y, o = {}) => person(n, x, y, o.s || 1, { t: T, ...o });
const says = (k, i) => k > i + .05 && k < i + .82; // is this person speaking during beat i?
const fade = (a, fn) => { if(a <= .01) return; c.save(); c.globalAlpha *= clamp(a); fn(); c.restore(); };
const flipped = (x, fn) => { c.save(); c.translate(x, 0); c.scale(-1, 1); fn(); c.restore(); };
/* ---------- the film ---------- */
const Film = (() => {
const track = document.getElementById('track'), host = document.getElementById('cards'), cue = document.getElementById('cue'), veilEl = document.getElementById('veil');
let S = [], KEYS = [], total = 1, now = -1, shown = 0, first = true;
function beats(q){ // give each card time to be read, and note where each beat begins
  let u = .1; q.marks = [u]; q.cards.forEach(d => { const words = `${d.voice || ''} ${d.text || ''}`.trim().split(/\s+/).length, n = d.wait || Math.max(1, .55 + words*.088); d.a = u + .03; u += n; d.b = u - .02; q.marks.push(u); });
  const N = q.marks.length - 1, z = q.cam[q.cam.length - 1]; if(z[0] < N - .12) q.cam.push([N - .1, ...z.slice(1)]); // stay until the last card has been read
  q.len = u + .1; q.cards = q.cards.filter(d => !d.wait); q.cards.forEach(d => { d.a /= q.len; d.b /= q.len; }); q.cam = q.cam.map(([k, x, y, w]) => { const i = clamp(Math.floor(k), 0, q.marks.length - 2); return [Math.min(1, lerp(q.marks[i], q.marks[i + 1], k - i)/q.len), x, y, w]; });
}
/* With the poem shown beside the film, a scene that tells many of Devkota's lines plays slower, so that each line stays lit for at least LINE_SECONDS and can be read at its metre. */
const LINE_SECONDS = 4.2, SECONDS_PER_UNIT = () => 3.4*(innerWidth < 700 ? .9 : 1); // the player moves one screen in 3.4 seconds; a unit of film is a screen (90% of one on a phone)
function stretchOf(q){ if(typeof Poem === 'undefined' || !Poem.isOn() || !q.poem || typeof POEM === 'undefined') return 1; let n = 0; for(let j = q.poem[0]; j < q.poem[1]; j++) if(!/^\+?[#@•]/.test(POEM[j])) n++; return Math.max(1, n*LINE_SECONDS/(q.len0*SECONDS_PER_UNIT())); }
function space(keep){ // lay the scenes out along the scroll track, keeping the same moment on screen if asked
  let i = -1, at = 0; if(keep){ i = S.findIndex(q => shown >= q.a && shown < q.b); if(i < 0) i = S.length - 1; at = clamp((shown - S[i].a)/S[i].len); }
  KEYS = []; total = 0; S.forEach(q => { const f = stretchOf(q); q.len = q.len0*f; if(q.marks0) q.marks = q.marks0.map(m => m*f); q.a = total; total += q.len; q.b = total; q.cam.forEach(([k, x, y, w]) => KEYS.push([q.a + k*q.len, x, y, w])); });
  track.style.height = (total*(innerWidth < 700 ? 90 : 100) + 100) + 'vh';
  if(keep && i >= 0){ shown = S[i].a + at*S[i].len; const m = document.documentElement.scrollHeight - innerHeight; if(m > 0) scrollTo(0, shown/total*m); }
}
const beatAt = (q, k) => { const u = k*q.len, M = q.marks; let i = M.findIndex(m => m > u); if(i < 0) i = M.length - 1; i = Math.max(1, i); return clamp(i - 1 + (u - M[i - 1])/(M[i] - M[i - 1]), 0, M.length - 1); };
function load(i, fresh){
  now = i; const P = PARTS[i]; S = P.scenes; KEYS = []; total = 0; host.textContent = '';
  S.forEach(q => { if(q.beats && !q.marks) beats(q); if(q.len0 == null){ q.len0 = q.len; q.marks0 = q.marks && q.marks.slice(); } });
  space(false); shown = Player.enter(0, i, fresh)*total; first = true; // where the viewer stopped in this part
  const last = S[S.length - 1], next = PARTS[i + 1], end = last.cards.find(d => d.end); if(!end) last.cards.push({ end: true, title: next ? `Next, part ${i + 2}` : TITLE, big: next ? next.title : 'The end', go: next ? i + 1 : 0, label: next ? `Play part ${i + 2}` : 'Watch again from part 1', a: 1 - 1.5/last.len, b: 9 });
  if(!S[0].cards.some(d => d.start)) S[0].cards.unshift({ start: true, title: `${TITLE} · Part ${i + 1} of ${FILES.length}`, big: P.title, a: 0, b: S[0].marks ? (S[0].marks[1] - .05)/S[0].len : .25 });
  S.forEach(q => q.cards.forEach(d => { const el = document.createElement('div'); el.className = 'card ' + (d.title ? 'title' : d.count ? 'count' : d.voice ? 'voice' : d.at ? 'speech' : 'tell') + (d.lang ? ' verse' : ''); if(d.lang) el.lang = d.lang; const add = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; e.textContent = txt; el.appendChild(e); return e; };
    if(d.title){ add('p', 'sub', d.title); add('h1', '', d.big); if(d.end){ const b = add('button', 'go', d.label); b.type = 'button'; b.onclick = () => go(d.go); } } else { if(d.who) add('p', 'who', d.who); if(d.voice) add('p', 'shout', d.voice); add('p', 'say', d.text || d.count); } host.appendChild(el); d.el = el; d.on = false; }));
  shrink(); menuLabel(); document.title = `${TITLE}: ${P.title}`;
}
const HAVE = {}, script = src => HAVE[src] ||= new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = () => no(new Error('Could not load ' + src)); document.head.append(e); });
let opened = null; async function open(){ if(!opened){ PARTS = []; for(const f of FILES) await script(f); opened = PARTS; } PARTS = opened; buildMenu(); }
let moving = false;
async function go(i){ if(moving) return; moving = true; const fresh = i === now; /* picking the part that is open starts it again */ play(false); veilEl.classList.add('on'); await new Promise(r => setTimeout(r, reduce ? 0 : 420));
  try { await open(); load(i, fresh); try { history.replaceState(null, '', `${location.pathname}#part-${i + 1}`); } catch {} play(true); } catch(e) { console.error(e); } // if the next book cannot load, stay where we are
  moving = false; requestAnimationFrame(() => veilEl.classList.remove('on')); }
const playBtn = () => document.querySelector('#player button');
function play(on){ const b = playBtn(); if(reduce && on) return; if(b && (b.getAttribute('aria-label') === 'Pause') !== on) b.click(); }
let nudge = 0; // on a narrow phone the camera leans over to whoever is speaking
const wider = w => w;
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
  camera(shown); lean(q, at); if(q.lightFn) setLight(...q.lightFn(k)); else setLight(q.light[0], q.light[1], ease(clamp(k/(q.lightBy || 1))));
  const se = q.season || ['green', 'green']; season.a = se[0]; season.b = se[1]; season.k = ease(clamp(k/(q.seasonBy || .7)));
  c.globalAlpha = 1; drawSky(t);
  if(q.inside){ land(); if(q.set) q.set(k, t); if(q.bank) q.bank(k, t); }
  else { if(cam.y > -900){ mountains(q.peaks ?? .95); bigPeaks(); } clouds(t, q.cloudy ?? 1); if(q.heaven) { land(); heavens(t, q.heaven(k)); }
    if(sy(480) < H){ farHills(); land(); flock(t, 7, 300, 250, 46, .8); flock(t, 4, 1700, 330, 34, .6, '#8A9AB0'); ground(t); places(t); if(q.set) q.set(k, t); if(q.bank) q.bank(k, t); }
    else { land(); if(q.sky) q.bank(k, t); } }
  if(q.over) q.over(k, t);
  flat(); c.fillStyle = lightNow[6]; c.fillRect(0, 0, W, H); placeCards(q, at); if(PARTS[now]) Sound.tick({ part: PARTS[now].title, book: 1, scene: i, k, at, q, t, still: reduce }); if(PARTS[now] && typeof Poem !== "undefined") Poem.tick(now, i, at); cue.style.opacity = !reduce ? 0 : clamp(1 - shown/.4);
}

/* ---------- the menu of the parts of this book ---------- */
const btn = document.getElementById('chapters'), dlg = document.getElementById('books'); let was = false;
const menuLabel = () => { btn.lastElementChild.textContent = `Part ${now + 1} of ${FILES.length}`; dlg.querySelectorAll('[data-part]').forEach(b => b.setAttribute('aria-current', +b.dataset.part === now)); };
function buildMenu(){ const parts = document.createElement('div'); parts.className = 'parts'; PARTS.forEach((p, j) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = `Part ${j + 1}: ${p.title}`; b.dataset.part = j; b.onclick = () => { dlg.close('go'); go(j); }; parts.append(b); }); const read = document.createElement('a'); read.href = 'kavita.html'; read.className = 'read'; read.textContent = 'Read the whole poem in Nepali'; parts.append(read); dlg.querySelector('.parts')?.remove(); dlg.querySelector('h2').textContent = TITLE; dlg.append(parts); }
btn.onclick = () => { was = playBtn().getAttribute('aria-label') === 'Pause'; play(false); dlg.returnValue = ''; dlg.showModal(); };
dlg.addEventListener('close', () => { if(dlg.returnValue !== 'go' && was) play(true); });
dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
dlg.querySelector('.close').onclick = () => dlg.close();
addEventListener('keydown', e => { if(dlg.open) e.stopImmediatePropagation(); else if(e.key === ' ' && e.target.tagName === 'BUTTON') e.stopImmediatePropagation(); }, true); // the player must not also react

async function start(){ const { part: i } = Player.begin(); await open(); load(i < PARTS.length ? i : 0); if(document.readyState !== 'complete') await new Promise(r => addEventListener('load', r)); setTimeout(() => play(true)); (document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(() => { shrink(); requestAnimationFrame(frame); }); }
return { start, go, respace: () => space(true), beats: () => S.flatMap(q => (q.marks || [0]).slice(0, -1).map((m, i) => (q.a + (q.marks ? lerp(m, q.marks[i + 1], .6) : 0))/total)) }; // beats: where each card sits, for checking the film
})();
