/* Cine: the engine under the classic films, from the second film on. Needs shared/kit.js, player.js, sound.js and moon/cast.js (people and drawing helpers).
   Cine({ part, S, drop, scenery, front }) plays a list of scenes:
     { n, sky: [top, middle, low, stars], cam: [[k, x, y, width], ...], tall (the same for upright phones), ride(k) (camera x is counted from here),
       act(k, t), over(k, t), jolt(k), white(k), cards: [{ start|end, title, big, text } | { who, text, at } | { voice, text } | { text }] }
   k counts in cards: 0 to 1 is the first card, 1 to 2 the second. drop = the scenes that open with the iris; to all others the camera flies. */
const cv = document.getElementById('stage'); c = cv.getContext('2d');
let DPR = 1, W = 0, H = 0; const cam = { x: 0, y: 500, w: 1600, s: 1 };
function resize(){ DPR = Player.dpr(); W = innerWidth; H = innerHeight; cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR); }
addEventListener('resize', resize); resize();
const fit = w => Math.max(W/w, Math.min(H/(w*.5625), W/(w*.47)));
let shakeX = 0, shakeY = 0;
function aim(x, y, w){ cam.x = x + shakeX; cam.y = y + shakeY; cam.w = w; cam.s = fit(w); VX0 = cam.x - W/2/cam.s; VX1 = cam.x + W/2/cam.s; VY0 = cam.y - H/2/cam.s; VY1 = cam.y + H/2/cam.s; }
const sx = x => W/2 + (x - cam.x)*cam.s, sy = y => H/2 + (y - cam.y)*cam.s;
const land = () => c.setTransform(DPR*cam.s, 0, 0, DPR*cam.s, DPR*(W/2 - cam.x*cam.s), DPR*(H/2 - cam.y*cam.s));
const flat = () => c.setTransform(DPR, 0, 0, DPR, 0, 0);
const seen = (x0, x1, y0 = -1e9, y1 = 1e9) => VX1 > x0 && VX0 < x1 && VY1 > y0 && VY0 < y1;
const hex = (a, b, k) => k <= 0 ? a : k >= 1 ? b : '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');
const hg = (x0, x1, ...s) => { const g = c.createLinearGradient(x0, 0, x1, 0); s.forEach((q, i) => g.addColorStop(i/(s.length - 1), q)); return g; };
const vg = (y0, y1, ...s) => { const g = c.createLinearGradient(0, y0, 0, y1); s.forEach((q, i) => g.addColorStop(i/(s.length - 1), q)); return g; };
const rg = (x, y, r, ...s) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((q, i) => g.addColorStop(i/(s.length - 1), q)); return g; };
const arch = (x, y, w, h) => { c.beginPath(); c.moveTo(x - w/2, y); c.lineTo(x - w/2, y - h + w/2); c.arc(x, y - h + w/2, w/2, Math.PI, 0); c.lineTo(x + w/2, y); c.closePath(); };

/* a backdrop is painted once on a sheet of its own; only the few nearest are kept */
const SHEETS = {}; let sheetClock = 0;
function sheet(key, x, y, w, h, fn){ let S = SHEETS[key]; if(!S){ const k = Math.min(1.15, Math.max(.55, cam.s*DPR*1.05, W < 700 ? .6 : .8)), q = document.createElement('canvas'); q.width = Math.round(w*k); q.height = Math.round(h*k); const old = c; c = q.getContext('2d'); c.scale(k, k); c.translate(-x, -y); fn(); c = old; S = SHEETS[key] = { q, x, y, w, h }; const all = Object.keys(SHEETS); if(all.length > 5){ const last = all.filter(a => a !== key).sort((a, b) => SHEETS[a].used - SHEETS[b].used)[0]; SHEETS[last].q.width = 0; delete SHEETS[last]; } } S.used = ++sheetClock; return S; }
const paste = S => c.drawImage(S.q, S.x, S.y, S.w, S.h);
const backdrop = (key, x, y, w, h, fn) => () => { if(seen(x, x + w, y, y + h)) paste(sheet(key, x, y, w, h, fn)); };

/* smoke, birds, sparks: the small living things */
function smoke(x, y, t, o = {}){ const n = o.n || 7, h = o.h || 260, w = o.w || 60, col = o.col || '#FFFFFF', drift = o.drift ?? 60; for(let i=0;i<n;i++){ const q = (t*(o.v || .13) + i/n) % 1, r = w*(.25 + q*.9); c.globalAlpha = (o.a || .8)*Math.min(1, q*7)*(1 - q); oval(x + drift*q*q + Math.sin(q*7 + i*2)*w*.25, y - h*q, r, r*.86, i % 3 ? col : shade(col, .5)); } c.globalAlpha = 1; }
function sparks(x, y, t, o = {}){ const n = o.n || 26, v = o.v || 200, spread = o.spread || 1; for(let i=0;i<n;i++){ const R = rng(i + (o.seed || 3)), q = (t*(.6 + R()*.7) + R()) % 1, a = (R() - .5)*spread*2, px = x + a*v*q, py = y - (v*(1.2 + R())*q - v*2.1*q*q); c.globalAlpha = 1 - q; oval(px, py, 3.4*(1 - q) + 1, 3.4*(1 - q) + 1, i % 3 ? '#FFD36A' : '#FFF6D0'); } c.globalAlpha = 1; }
function flock(t, n, x, y, v, s = 1, col = '#7C86A8', L = 3400){ const X = VX0 - 300 + (((x + t*v - VX0) % L) + L) % L; c.strokeStyle = col; c.lineCap = 'round'; for(let i=0;i<n;i++){ const px = X - Math.abs(i - n/2)*42*s, py = y + (i - n/2)*20*s + Math.sin(t + i)*7, f = Math.sin(t*8 + i*.9); c.lineWidth = 3*s; c.beginPath(); c.moveTo(px - 17*s, py - 9*s*f); c.quadraticCurveTo(px - 6*s, py - 5*s*f - 2, px, py); c.quadraticCurveTo(px + 6*s, py - 5*s*f - 2, px + 17*s, py - 9*s*f); c.stroke(); } }

const TALL = innerHeight > innerWidth*1.15; // phones held upright have some camera paths of their own (tall)
const go = (k, a, b, x0, x1, step = 26) => { const q = seg(k, a, b), x = lerp(x0, x1, q); return { x, walk: q > 0 && q < 1 ? Math.min(1, q*9, (1 - q)*9) : 0, ph: x/step, dir: q < 1 ? (x1 < x0 ? -1 : 1) : undefined }; };
const run = (t, i = 0) => ({ walk: 1.25, ph: t*9 + i*1.7, lean: .2 });
const poof = (x, y, k, s = 1) => { if(k <= 0 || k >= 1) return; const e = 1 - (1 - k)*(1 - k); c.globalAlpha = (1 - k)*.95; for(let i=0;i<9;i++){ const a = i*TAU/9; oval(x + Math.cos(a)*70*e*s, y + Math.sin(a)*44*e*s, 34*s*(.6 + e*.7), 30*s*(.6 + e*.7), i % 2 ? '#FFFFFF' : '#FFE9C8'); } c.globalAlpha = 1; for(let i=0;i<8;i++){ const a = i*TAU/8 + .3; star(x + Math.cos(a)*130*e*s, y + Math.sin(a)*90*e*s, 10*(1 - k)*s, '#F2C46B', k*4); } };
const hats = (x, y, k, n = 8) => { for(let i=0;i<n;i++){ const R = rng(i + 44), q = clamp(k*1.3 - R()*.3); if(q <= 0 || q >= 1) continue; at(x + (R() - .5)*900 + q*60, y - Math.sin(q*Math.PI)*(260 + R()*240), () => { oval(0, 0, 26, 7, '#3A2A44'); box('#3A2A44', -15, -34, 30, 34, 3); box('#C8506A', -15, -9, 30, 6); }, 1, q*9 + i); } };

/* ---------- the timeline ---------- */
function Cine({ part, S, drop, scenery, front }){
const DROP = new Set(drop); let total = 0; const KEYS = [];
S.forEach((q, i) => { let u = DROP.has(q.n) ? .3 : 0; const last = q.cards.length - 1, tail = S[i + 1] && DROP.has(S[i + 1].n) ? .36 : 0; q.marks = [0]; if(TALL && q.tall) q.cam = q.tall; q.cards.forEach((d, j) => { const n = `${d.voice || ''} ${d.text || ''}`.trim().split(/\s+/).length; d.a = u + .05; u += d.start ? 1.35 : d.end ? 2.6 : Math.max(1.25, .72 + n*.092); d.b = d.end ? 1e9 : u - .03; if(j === last) u += tail; q.marks.push(u); }); q.len = u; q.cards.forEach(d => { d.a /= u; d.b /= u; }); q.a = total; total += u; q.b = total;
  const T2 = k => { const i = clamp(Math.floor(k), 0, q.marks.length - 2); return q.a + lerp(q.marks[i], q.marks[i + 1], k - i); }; const N = q.marks.length - 1, z = q.cam[q.cam.length - 1], p = S[i - 1], y0 = p && p.cam[p.cam.length - 1], off = (v, k) => v && v.ride ? v.ride(k) : 0, jump = y0 && Math.hypot(y0[1] + off(p, p.cards.length) - q.cam[0][1] - off(q, 0), y0[2] - q.cam[0][2]), nx = S[i + 1] && S[i + 1].cam[0], leap = nx && Math.hypot(nx[1] + off(S[i + 1], 0) - z[1] - off(q, N), nx[2] - z[2]);
  q.cut = DROP.has(q.n); const lead = !q.cut && jump > 300 ? .32 : 0, out = S[i + 1] && !DROP.has(S[i + 1].n) && leap > 300 ? .3 : .02; // a flight starts a little before the scene ends and lands a little into the next
  q.cam.forEach(([k, x, y, w]) => KEYS.push([Math.min(q.b - out, Math.max(q.a + (k ? lead + .05 : lead), T2(k))), x, y, w, q])); if(z[0] < N) KEYS.push([q.b - out, ...z.slice(1, 4), q]); });
const beat = (q, u) => { const M = q.marks; let i = M.findIndex(m => m > u); if(i < 0) i = M.length - 1; i = Math.max(1, i); return clamp(i - 1 + (u - M[i - 1])/(M[i] - M[i - 1]), 0, M.length - 1); };
document.getElementById('track').style.height = (total*(innerWidth < 700 ? 90 : 100) + 100) + 'vh';
const ox = (K, u) => K[4].ride ? K[4].ride(beat(K[4], clamp(u - K[4].a, 0, K[4].len))) : 0; // a scene that rides along with something: its camera x is counted from there
function camera(u, t, jolt){ let i = KEYS.findIndex(q => q[0] > u); if(i < 0) i = KEYS.length; const a = KEYS[Math.max(0, i - 1)], b = KEYS[Math.min(KEYS.length - 1, i)], k = a === b || b[0] === a[0] ? 0 : (u - a[0])/(b[0] - a[0]), e = k*k*(3 - 2*k); shakeX = reduce ? 0 : Math.sin(t*61)*jolt*b[3]*.012; shakeY = reduce ? 0 : Math.cos(t*53)*jolt*b[3]*.01; aim(lerp(a[1] + ox(a, u), b[1] + ox(b, u), e), lerp(a[2], b[2], e) + (innerHeight < 480 ? b[3]*.045 : 0), Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), e))); }
const SWEEP = .32; function sweep(u){ for(let i=1;i<S.length;i++) if(DROP.has(S[i].n)){ const d = u - S[i].a; if(Math.abs(d) < SWEEP) return [d/SWEEP, i]; } return null; }

/* ---------- the cards ---------- */
const host = document.getElementById('cards');
S.forEach(q => q.cards.forEach(d => { const el = document.createElement('div'); el.className = 'card ' + (d.title ? 'title' : d.voice ? 'voice' : d.at ? 'speech' : 'tell'); const add = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; e.textContent = txt; el.appendChild(e); return e; };
  if(d.title){ add('p', 'sub', d.title); add('h1', '', d.big); if(d.end){ add('p', 'say', d.text); const b = add('button', 'go', 'Watch again'); b.type = 'button'; b.onclick = () => document.querySelector('#player button').click(); } } else { if(d.who) add('p', 'who', d.who); if(d.voice) add('p', 'shout', d.voice); if(d.text) add('p', 'say', d.text); } host.appendChild(el); d.el = el; d.on = false; }));
function shrink(){ host.querySelectorAll('.say, .title h1').forEach(e => { e.style.width = ''; const r = document.createRange(); r.selectNodeContents(e); const w = r.getBoundingClientRect().width; if(w) e.style.width = Math.ceil(w + 2) + 'px'; }); } // cards hug their balanced lines
addEventListener('resize', shrink);
function placeCards(q, k){ const phone = W < 700;
  S.forEach(p => p.cards.forEach(d => { const a = p === q ? Math.min(clamp((k - d.a)*p.len/.12 + (d.start ? 1 : 0)), clamp((d.b - k)*p.len/.12)) : 0; if(a <= 0){ if(d.on){ d.on = false; d.el.style.visibility = 'hidden'; } return; } if(!d.on){ d.on = true; d.el.style.visibility = 'visible'; } d.el.style.opacity = a.toFixed(3);
    if(d.at){ const at = typeof d.at === 'function' ? d.at(beat(q, k*q.len)) : d.at, w = d.el.offsetWidth, h = d.el.offsetHeight, left = at[0] < cam.x, px = sx(at[0]), x = clamp(phone ? px - w/2 : left ? px - w + 60 : px - 60, 14, W - w - 14), floor = H - (phone ? 96 : 100) - h, y = clamp(sy(at[1]) - h - 10, phone ? 76 : 74, floor); d.el.style.transform = `translate(${x.toFixed(1)}px,${(y + (1 - a)*8).toFixed(1)}px)`; d.el.style.setProperty('--tail', clamp((px - x)/w*100, 12, 88) + '%'); } })); }

/* ---------- the loop ---------- */
const cue = document.getElementById('cue'); let shown = 0, first = true; const skyNow = S[0].sky.slice();
const STARS = Array.from({ length: 90 }, (_, i) => { const R = rng(i + 200); return [R(), R(), .5 + R(), R()*6]; });
function drawSky(q, k, prev, t){ const m = prev && !q.cut ? ease(seg(k, 0, q.skyBy || .35)) : 1, A = prev ? prev.sky : q.sky, B = q.sky; for(let i=0;i<3;i++) skyNow[i] = hex(A[i], B[i], m); skyNow[3] = lerp(A[3], B[3], m); flat(); c.fillStyle = vg(0, H, skyNow[0], skyNow[1], skyNow[2]); c.fillRect(0, 0, W, H);
  if(skyNow[3] > 0){ const u = Math.min(W, H)/800 + .4; STARS.forEach(([x, y, z, o], i) => { c.globalAlpha = skyNow[3]*(.45 + .55*Math.abs(Math.sin(t*1.1 + o))); star((((x*W*1.3 - cam.x*.03*z) % (W*1.3)) + W*1.3) % (W*1.3) - W*.15, (((y*H*1.3 - cam.y*.03*z) % (H*1.3)) + H*1.3) % (H*1.3) - H*.15, (i % 6 ? 3.4 : 8)*z*u, '#FFFFFF', 0, 4, .28); }); c.globalAlpha = 1; } land(); }
function frame(now){
  requestAnimationFrame(frame); const t = T = reduce ? 0 : Player.time(now), m = document.documentElement.scrollHeight - innerHeight, target = m > 0 ? clamp(scrollY/m)*total : 0;
  if(reduce && !first && Math.abs(target - shown) < .0005) return; first = false; shown = reduce || Math.abs(target - shown) > 6 ? target : shown + (target - shown)*.12;
  let i = S.findIndex(q => shown >= q.a && shown < q.b); if(i < 0) i = S.length - 1; const q = S[i], u = shown - q.a, at01 = clamp(u/q.len), k = beat(q, u);
  // while the picture jumps, hold each side still
  let e = shown; if(q.cut && u < .001) e = q.a; camera(q === S[i + 1] ? e : Math.min(e, S[i + 1] && S[i + 1].cut ? q.b - .0201 : 1e9), t, q.jolt ? q.jolt(k) : 0); if(q.cut && shown < q.a + .0001) aim(q.cam[0][1] + (q.ride ? q.ride(0) : 0), q.cam[0][2], q.cam[0][3]);
  c.globalAlpha = 1; drawSky(q, k, S[i - 1], t); scenery(q, k, t); if(q.act) q.act(k, t); if(front) front(q, k, t);
  if(q.over) q.over(k, t); flat(); const wh = q.white ? q.white(k) : 0; if(wh > 0){ c.fillStyle = `rgba(255,252,240,${wh})`; c.fillRect(0, 0, W, H); }
  const s = sweep(shown); if(s) iris(s[0]);
  placeCards(q, at01); Sound.tick({ part, scene: i, k, at: at01, q, t, still: reduce }); cue.style.opacity = !reduce ? 0 : clamp(1 - shown/.4);
}
/* the old silent-film iris: a round hole that closes on one picture and opens on the next. d runs -1 (starts to close) to 0 (shut) to 1 (open) */
function iris(d){ const r = Math.hypot(W, H)*.52*ease(Math.abs(d)); c.fillStyle = '#4A2438'; c.beginPath(); c.rect(0, 0, W, H); c.arc(W/2, H*.5, r, 0, TAU, true); c.fill(); if(r > 2){ c.strokeStyle = '#F2C46B'; c.lineWidth = 5; c.beginPath(); c.arc(W/2, H*.5, r, 0, TAU); c.stroke(); } }
document.querySelectorAll('.card').forEach(e => { e.style.visibility = 'hidden'; });
window.__film = { S, get total(){ return total; }, marks: S.map(q => q.marks.map(m => q.a + m)) };
(document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve()).then(() => { shrink(); requestAnimationFrame(frame); });
}
