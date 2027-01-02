/* The home page and the camera. Home is one painted land with a place for every kind of story; each place opens a world of
   its own (lands.js), and the Mahabharata and the Ramayana each open one more, with a place for every book (epic.js,
   ramayana-map.js). They all use the same
   camera, labels and cards, and nothing loads a new page.
   A place is { id, x, y: where the camera looks, w, h: how much it takes in, pin: where its label stands }.
   `inside` names the land it opens; `film: true` opens <id>/index.html; with neither, its card reads "Not made yet".
   World size is 4200 wide; sky runs up from y = 850 and grass runs down past y = 1500. */
{
let WORLD = { x0: 0, x1: 4200, y0: -520, y1: 1560 };
let STORIES = [
  { id: 'epics', x: 2850, y: 960, w: 1000, pin: 690, k: 1.1, name: 'Epics' },
  { id: 'books', x: 2010, y: 900, w: 900, pin: 640, k: 1.2, name: 'Books' },
  { id: 'movies', x: 3700, y: 1190, w: 1000, pin: 1046, k: 1, name: 'Movies' },
  { id: 'comedy', x: 660, y: 1010, w: 1050, pin: 770, k: 1.4, name: 'Comedy' },
  { id: 'wisdom', x: 1560, y: 1230, w: 980, pin: 1024, k: 1, name: 'Wisdom' },
  { id: 'other', x: 640, y: 1330, w: 900, pin: 1196, k: .8, name: 'Other' },
].map(p => ({ ...p, inside: p.id }));
const $ = id => document.getElementById(id), cv = $('map'), ctx = cv.getContext('2d');
c = ctx;

/* ---------- things drawn once and reused ---------- */
const himal = new Image(); himal.src = 'img/himalaya-day.webp'; himal.onload = () => { dirty = true; stills(); };
function sprite(w, h, scale, paint){ const q = document.createElement('canvas'); q.width = w*scale; q.height = h*scale; const keep = c; c = q.getContext('2d'); c.scale(scale, scale); paint(); c = keep; return { q, w, h }; }
const LEAF = [['#3E6E34', '#4E7A3A', '#5E8E3E', '#7EA850'], ['#5A8A3A', '#78A648', '#96BE58', '#4A7A34'], ['#E58FA8', '#F2B2C2', '#F8CCD6', '#DB7896']];
const TREES = LEAF.map((cols, i) => sprite(420, 440, 1.5, () => drawTree(makeTree(820 + i*7, 210, 436, -Math.PI/2, 104, 18, 5, .52, 3), '#5A4028', cols, 0)));
function tree(x, y, s, k, t){ const T = TREES[k]; contact(x, y, 90*s, .22); c.save(); c.translate(x, y); c.transform(1, 0, Math.sin(t*.9 + x)*.018, 1, 0, 0); c.drawImage(T.q, -T.w/2*s, -T.h*s + 6, T.w*s, T.h*s); c.restore(); }
const TUFTS = sprite(4300, 720, .75, () => { // grass and flowers over the whole land
  const R = rng(5); c.lineCap = 'round';
  for(let i=0;i<2300;i++){ const x = R()*4300, q = R(), y = 24 + q*690, s = .5 + q*1.1; c.strokeStyle = R() < .5 ? 'rgba(66,104,42,.5)' : 'rgba(220,234,140,.6)'; c.lineWidth = 1.7*s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5*s, y - 12*s); c.moveTo(x, y); c.lineTo(x + 1*s, y - 15*s); c.moveTo(x, y); c.lineTo(x + 6*s, y - 10*s); c.stroke(); }
  for(let i=0;i<520;i++){ const x = R()*4300, q = R(), y = 40 + q*670; c.fillStyle = ['#F4F1EA', '#F2B2C2', '#F6D05A', '#E86A5A'][(R()*4)|0]; c.beginPath(); c.arc(x, y, 2 + q*3, 0, TAU); c.fill(); } });

/* ---------- the river: a centre line with a width, sampled once ---------- */
const BED = [[1170, 838, 9], [1190, 880, 16], [1130, 930, 28], [1210, 1000, 46], [1440, 1072, 66], [1760, 1136, 84], [2180, 1180, 98], [2620, 1176, 104], [2960, 1140, 118], [3240, 1120, 150], [3420, 1100, 210]];
const RIVER = []; for(let i=0;i<BED.length - 1;i++){ const p = [BED[Math.max(0, i - 1)], BED[i], BED[i + 1], BED[Math.min(BED.length - 1, i + 2)]]; for(let j=0;j<14;j++){ const u = j/14; RIVER.push([0, 1, 2].map(d => .5*(2*p[1][d] + (p[2][d] - p[0][d])*u + (2*p[0][d] - 5*p[1][d] + 4*p[2][d] - p[3][d])*u*u + (3*p[1][d] - p[0][d] - 3*p[2][d] + p[3][d])*u*u*u))); } }
const EDGE = RIVER.map((p, i) => { const a = RIVER[Math.max(0, i - 1)], b = RIVER[Math.min(RIVER.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy/l, dx/l*.62 + (Math.abs(dy) > Math.abs(dx) ? .0 : .0)]; });
const onRiver = (u, side) => { const f = clamp(u)*(RIVER.length - 1.001), i = f|0, k = f - i, w = lerp(RIVER[i][2], RIVER[i + 1][2], k)*side; return [lerp(RIVER[i][0], RIVER[i + 1][0], k) + EDGE[i][0]*w, lerp(RIVER[i][1], RIVER[i + 1][1], k) + EDGE[i][1]*w]; };
function bank(grow){ c.beginPath(); RIVER.forEach((p, i) => c.lineTo(p[0] + EDGE[i][0]*(p[2]/1.6 + grow), p[1] + EDGE[i][1]*(p[2]/1.6 + grow))); for(let i=RIVER.length - 1;i>=0;i--){ const p = RIVER[i]; c.lineTo(p[0] - EDGE[i][0]*(p[2]/1.6 + grow), p[1] - EDGE[i][1]*(p[2]/1.6 + grow)); } c.closePath(); }
const STREAKS = Array.from({ length: 170 }, (_, i) => { const r = rng(i + 300); return { u: r(), side: (r()*2 - 1)*.52, v: .7 + r()*.6, l: .006 + r()*.012, a: .35 + r()*.5 }; });
function river(t){
  const out = rgb => { const g = c.createLinearGradient(3120, 0, 3330, 0); g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(1, `rgba(${rgb},0)`); return g; }; // the mouth melts into the sea
  c.fillStyle = out('220,200,150'); bank(9); c.fill();
  c.fillStyle = out('124,196,216'); bank(0); c.fill();
  c.save(); bank(0); c.clip(); c.globalAlpha = .35; c.fillStyle = out('60,150,186'); c.translate(0, 12); bank(-14); c.fill(); c.restore();
  c.lineCap = 'round';
  for(const s of STREAKS){ const u = (s.u + t*.016*s.v) % 1, a = Math.min(1, u*12, (1 - u)*10)*s.a; c.strokeStyle = `rgba(255,255,255,${a.toFixed(2)})`; c.lineWidth = 1.2 + u*2.4; c.beginPath(); for(let j=0;j<5;j++){ const q = u + s.l*j/4, [x, y] = onRiver(q, s.side + Math.sin(q*70 + t)*.02); c.lineTo(x, y + Math.sin(t*3 + j + s.u*50)*1.5); } c.stroke(); }
  // the fall at its spring
  c.fillStyle = vgrad([[0, 'rgba(255,255,255,0)'], [.4, 'rgba(236,248,255,.8)'], [1, '#FFFFFF']], 740, 846); c.beginPath(); c.moveTo(1164, 740); c.lineTo(1172, 740); c.quadraticCurveTo(1176, 800, 1188, 846); c.lineTo(1156, 846); c.quadraticCurveTo(1162, 800, 1164, 740); c.fill();
  c.strokeStyle = 'rgba(150,206,232,.7)'; c.lineWidth = 2; for(let i=0;i<5;i++){ const y = (t*60 + i*17) % 84; c.beginPath(); c.moveTo(1162 + i*4, 760 + y); c.lineTo(1163 + i*4, 776 + y); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.55)'; for(let i=0;i<6;i++){ const q = (t*.6 + i/6) % 1; c.globalAlpha = 1 - q; c.beginPath(); c.arc(1170 + Math.sin(i*2.4)*22*q, 846 - q*16, 5 + q*10, 0, TAU); c.fill(); } c.globalAlpha = 1;
}

/* ---------- moving about: there and back, turning at the ends ---------- */
function stroll(t, x0, x1, speed, off = 0){ const L = (x1 - x0)/speed, p = ((t + off) % (2*L + 2) + 2*L + 2) % (2*L + 2); // one second to turn at each end
  if(p < L) return { x: x0 + p*speed, dir: 1, go: 1 }; if(p < L + 1) return { x: x1, dir: p < L + .5 ? 1 : -1, go: 0 };
  if(p < 2*L + 1) return { x: x1 - (p - L - 1)*speed, dir: -1, go: 1 }; return { x: x0, dir: p < 2*L + 1.5 ? -1 : 1, go: 0 }; }
function facing(x, y, dir, fn){ c.save(); c.translate(x, y); c.scale(dir, 1); fn(); c.restore(); }
function bird(x, y, s, f, col){ c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 3.2*s; c.lineCap = 'round'; const w = Math.sin(f); c.beginPath(); c.moveTo(x - 17*s, y - w*11*s); c.quadraticCurveTo(x - 7*s, y - 7*s - w*3*s, x, y); c.quadraticCurveTo(x + 7*s, y - 7*s - w*3*s, x + 17*s, y - w*11*s); c.stroke(); c.beginPath(); c.ellipse(x, y + 1*s, 3*s, 5*s, 0, 0, TAU); c.fill(); }
function flock(t, n, y, speed, s, col, off){ const lead = ((t*speed + off) % 5400) - 600; for(let i=0;i<n;i++){ const row = Math.ceil(i/2), side = i % 2 ? 1 : -1; bird(lead - row*46*s, y + side*row*24*s + Math.sin(t*.7 + i + off)*16, s, t*8 + i*.9, col); } }
function bunting(x0, y0, x1, y1, sag, n, t, size = 14){ const cols = ['#2E6ACC', '#F4F1EA', '#C0392B', '#3A8A4A', '#E8B830']; c.strokeStyle = 'rgba(80,60,40,.6)'; c.lineWidth = 1.4; c.beginPath(); for(let i=0;i<=20;i++){ const q = i/20; c.lineTo(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q*Math.PI)*sag); } c.stroke();
  for(let i=1;i<n;i++){ const q = i/n; c.fillStyle = cols[i % 5]; c.save(); c.translate(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q*Math.PI)*sag); c.rotate(Math.sin(t*3 + i)*.22); c.fillRect(-size/2, 0, size, size*1.15); c.restore(); } }
function pennant(x, y, h, col, t, s = 1){ c.fillStyle = '#6B4A2A'; c.fillRect(x - 2*s, y - h, 4*s, h); c.fillStyle = col; c.beginPath(); c.moveTo(x + 2*s, y - h); for(let i=0;i<=6;i++) c.lineTo(x + 2*s + i*8*s, y - h + i*1.6*s + Math.sin(t*5 - i*.8 + x)*i*.8*s); for(let i=6;i>=0;i--) c.lineTo(x + 2*s + i*8*s, y - h + 26*s - i*1.8*s + Math.sin(t*5 - i*.8 + x)*i*.8*s); c.fill(); }

/* ---------- the land ---------- */
const ridge = (y, amp, seed, col, col2) => { c.fillStyle = vgrad([[0, col], [1, col2]], y - amp, y + 170); c.beginPath(); c.moveTo(-900, 1700); for(let x=-900;x<=5100;x+=50) c.lineTo(x, y - Math.sin(x*.0023 + seed)*amp - Math.sin(x*.0071 + seed*2)*amp*.35); c.lineTo(5100, 1700); c.fill(); };
function land(t){
  c.fillStyle = vgrad([[0, '#6FB2E6'], [.55, '#BFE0F4'], [.85, '#FBEFDD'], [1, '#FCE8D0']], -700, 850); c.fillRect(-900, -2400, 6000, 3300);
  glow(3350, 120, 620, 'rgba(255,246,214,.95)'); c.fillStyle = '#FFF8E2'; c.beginPath(); c.arc(3350, 120, 74, 0, TAU); c.fill();
  const R = rng(21); for(let i=0;i<13;i++){ const w = 420 + R()*560, L = 6000, x = -900 + ((R()*L + t*(7 + R()*9)) % L); puff(x, -420 + R()*760, w, i, .92); }
  if(himal.complete && himal.naturalWidth){ c.drawImage(himal, -300, 66, 2300, 796); c.save(); c.translate(4300, 0); c.scale(-1, 1); c.drawImage(himal, 0, 66, 2300, 796); c.restore(); }
  c.fillStyle = vgrad([[0, 'rgba(240,246,250,0)'], [1, 'rgba(236,244,240,.85)']], 620, 850); c.fillRect(-900, 620, 6000, 240);
  ridge(812, 26, 2, '#A9CF9A', '#94BE78'); ridge(852, 16, 5, '#B4D67E', '#8DBC58');
  c.fillStyle = vgrad([[0, 'rgba(160,204,96,0)'], [.25, '#9CC862'], [1, '#6FA444']], 860, 1560); c.fillRect(-900, 860, 6000, 2400);
  c.drawImage(TUFTS.q, 0, 880, TUFTS.w, TUFTS.h);
}
function sea(t){
  const shore = grow => { c.beginPath(); c.moveTo(3130 - grow, 842); c.quadraticCurveTo(3060 - grow, 960, 3150 - grow, 1060); c.quadraticCurveTo(3190 - grow, 1190 + grow, 3420, 1196 + grow); c.quadraticCurveTo(3760, 1186 + grow, 3960, 1230 + grow); c.quadraticCurveTo(4250, 1290 + grow, 5100, 1270 + grow); c.lineTo(5100, 842); c.closePath(); };
  c.fillStyle = '#F2DFAE'; shore(34 + Math.sin(t*.8)*3); c.fill();
  c.fillStyle = 'rgba(255,255,255,.85)'; shore(8 + Math.sin(t*.8)*7); c.fill();
  c.fillStyle = vgrad([[0, '#8ECBE4'], [.4, '#5DB9D2'], [1, '#8FDAD6']], 842, 1270); shore(Math.sin(t*.8)*7); c.fill();
  c.save(); shore(0); c.clip(); const R = rng(44); c.lineCap = 'round';
  for(let i=0;i<120;i++){ const q = R(), y = 852 + q*q*400, x = 3040 + ((R()*2000 + t*(4 + q*16)) % 2000), w = 14 + q*60; c.strokeStyle = `rgba(255,255,255,${(.25 + .45*Math.abs(Math.sin(t*.9 + i))).toFixed(2)})`; c.lineWidth = 1.4 + q*2.4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w/2, y - 4 - q*6, x + w, y); c.stroke(); }
  for(let i=0;i<34;i++){ const y = 850 + i*7, a = Math.max(0, Math.sin(t*2.6 + i*1.7)); c.fillStyle = `rgba(255,250,220,${(a*.8).toFixed(2)})`; c.fillRect(3350 - 14 + Math.sin(i*2.1 + t*.4)*(10 + i), y, 26 + i, 2.6); } // the sun on the water
  c.restore();
  const s1 = stroll(t, 3500, 4300, 16, 20); facing(s1.x, 940, s1.dir, () => sail(t, .8)); const s2 = stroll(t, 3300, 3900, 11, 70); facing(s2.x, 884, s2.dir, () => sail(t + 2, .42));
}
function sail(t, s){ c.save(); c.scale(s, s); c.translate(0, Math.sin(t*1.3)*4); c.rotate(Math.sin(t*1.1)*.04); c.fillStyle = '#FFFDF6'; c.beginPath(); c.moveTo(0, -130); c.quadraticCurveTo(74, -66, 62, -16); c.lineTo(0, -16); c.fill(); c.fillStyle = '#F2B25A'; c.beginPath(); c.moveTo(-6, -116); c.quadraticCurveTo(-40, -60, -48, -16); c.lineTo(-6, -16); c.fill(); c.fillStyle = '#8A4A2E'; c.fillRect(-4, -134, 5, 130); c.beginPath(); c.moveTo(-64, -10); c.lineTo(76, -10); c.quadraticCurveTo(58, 18, 30, 20); c.lineTo(-40, 20); c.closePath(); c.fill(); c.restore(); }

/* ---------- the places ---------- */
function trail(points, w, col){ c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(points[0][0], points[0][1]); for(let i=1;i<points.length - 1;i++){ const [x, y] = points[i], [x2, y2] = points[i + 1]; c.quadraticCurveTo(x, y, (x + x2)/2, (y + y2)/2); } c.lineTo(...points[points.length - 1]); c.stroke(); }
function goatHill(t){
  [[1000, '#9CC860', 0], [1060, '#88B84E', 2]].forEach(([y, col, sd]) => { c.fillStyle = vgrad([[0, col], [1, 'rgba(136,184,78,0)']], y - 110, y + 90); c.beginPath(); c.moveTo(-900, 1180); for(let x=-900;x<=1080;x+=40) c.lineTo(x, y - Math.sin(clamp((1080 - x)/1080)*Math.PI*.5)*(110 - sd*20) - Math.sin(x*.01 + sd)*8); c.lineTo(1080, 1180); c.fill();
    c.strokeStyle = 'rgba(70,104,36,.28)'; c.lineWidth = 2.5; for(let j=1;j<4;j++){ c.beginPath(); for(let x=-900;x<=1000;x+=40) c.lineTo(x, y + j*20 - Math.sin(clamp((1080 - x)/1080)*Math.PI*.5)*(110 - sd*20)*(1 - j*.18) - Math.sin(x*.01 + sd)*8); c.stroke(); } });
  // two houses, smoke rising
  [[190, 960, 1], [360, 985, .8]].forEach(([x, y, s], i) => { c.fillStyle = '#C8643C'; c.fillRect(x - 60*s, y - 62*s, 120*s, 62*s); c.fillStyle = '#F6EEDD'; c.fillRect(x - 60*s, y - 88*s, 120*s, 34*s); c.fillStyle = '#7A6A58'; c.beginPath(); c.moveTo(x - 80*s, y - 84*s); c.lineTo(x, y - 136*s); c.lineTo(x + 80*s, y - 84*s); c.fill(); c.fillStyle = '#4A3020'; c.fillRect(x - 10*s, y - 40*s, 22*s, 40*s); c.fillRect(x + 28*s, y - 48*s, 16*s, 16*s); c.fillRect(x - 44*s, y - 48*s, 16*s, 16*s);
    for(let k=0;k<5;k++){ const q = (t*.12 + k/5 + i*.3) % 1; puff(x + 26*s + Math.sin(q*5 + k)*12 + q*40, y - 128*s - q*130, 40 + q*110, k, .75*Math.min(1, q*6)*(1 - q)); } });
  trail([[-900, 1150], [200, 1140], [600, 1132], [980, 1150], [1200, 1240], [1290, 1350], [1420, 1424]], 46, '#E6CB94');
  c.save(); c.translate(-446, 420); c.scale(.96, .96); chautari(t); c.restore();
  bunting(330, 850, 610, 800, 44, 12, t); bunting(850, 800, 1060, 900, 40, 10, t + 1);
  c.fillStyle = '#7A6A58'; c.fillRect(327, 850, 5, 150); c.fillRect(1057, 900, 5, 220);
  const laugh = Math.sin(t*.5) > .1; thug(900, 1138, 1, 0, { t, pose: laugh ? 'laugh' : 'point', sly: true }); thug(972, 1146, 1, 1, { t: t + 3, pose: laugh ? 'point' : 'laugh' });
  const b = stroll(t, 180, 780, 46, 9); facing(b.x, 1142, b.dir, () => bahun(0, 0, 1.12, { t, ph: b.go ? t*5 : 0, mood: 'proud', carry: ['goat', 0], lean: -.05 }));
  [[90, 1206], [170, 1230], [470, 1216]].forEach(([x, y], i) => { const g = stroll(t, x - 30, x + 60, 7, i*9); contact(g.x, y + 24, 30, .2); facing(g.x, y, g.dir, () => { c.rotate(g.go ? 0 : .12); beast('goat', t + i); }); });
}
function field(t){ // Kurukshetra
  const x = 2080, y = 1030;
  c.save(); c.translate(x, y - 20); c.scale(1, .13); glow(0, 0, 800, 'rgba(240,206,130,.95)'); c.restore();
  for(let i=0;i<8;i++){ const tx = x - 640 + i*180, s = .8 + (i % 3)*.15; c.fillStyle = i % 2 ? '#F7E3C0' : '#F2B8A0'; c.beginPath(); c.moveTo(tx, 836 - 60*s); c.lineTo(tx + 56*s, 868); c.lineTo(tx - 56*s, 868); c.fill(); c.fillStyle = 'rgba(120,60,50,.35)'; c.beginPath(); c.moveTo(tx, 836 - 60*s); c.lineTo(tx + 14*s, 868); c.lineTo(tx - 14*s, 868); c.fill(); pennant(tx, 836 - 58*s, 34, ['#C0392B', '#E8862E', '#2E6DA4', '#E3B04B'][i % 4], t, .55); }
  c.save(); c.translate(x - 800, 0); const k0 = VX0, k1 = VX1; VX0 = 210; VX1 = 1390; const o = { top: 880, bottom: 962, rows: 4, scale: .9, gap: 230, haze: '#C89A86' }; army(-1, t, { ...o, col: '#7A3A40' }); army(1, t, { ...o, col: '#3E4A78' }); VX0 = k0; VX1 = k1; c.restore();
  const r = stroll(t, x - 260, x + 150, 34, 6), g = r.go;
  c.fillStyle = 'rgba(236,206,150,.6)'; if(g) for(let i=0;i<9;i++){ const q = (t*1.3 + i/9) % 1; c.globalAlpha = .55*(1 - q); c.beginPath(); c.arc(r.x - r.dir*(40 + q*150), y - 4 - q*30, 7 + q*22, 0, TAU); c.fill(); } c.globalAlpha = 1;
  contact(r.x + r.dir*120, y, 330, .22);
  facing(r.x, y, r.dir, () => chariot(0, 0, .74, { t, gallop: t*5, wheel: r.x*r.dir/42, still: !g, halo: .8 }));
}
function road(t){ // the road to Pandharpur
  trail([[-900, 1530], [300, 1520], [1000, 1470], [1300, 1424], [1700, 1412], [2200, 1440], [2760, 1410], [3200, 1440], [5000, 1500]], 74, '#EBD09A');
  temple(1560, 1366, t); wagon(640, 1452, t); folk(t);
}
function temple(x, y, t){ const dawn = '#E2A982';
  c.fillStyle = '#D89A74'; c.fillRect(x - 128, y - 70, 256, 70); c.fillStyle = dawn; c.fillRect(x - 142, y - 82, 284, 16); c.fillRect(x - 142, y - 8, 284, 12);
  c.fillStyle = dawn; c.beginPath(); c.moveTo(x - 62, y - 80); c.lineTo(x - 62, y - 170); c.quadraticCurveTo(x - 60, y - 250, x, y - 310); c.quadraticCurveTo(x + 60, y - 250, x + 62, y - 170); c.lineTo(x + 62, y - 80); c.fill();
  c.strokeStyle = 'rgba(140,70,50,.4)'; c.lineWidth = 2.5; c.beginPath(); for(let i=0;i<7;i++){ const w = 62*Math.min(1, Math.pow(1 - Math.max(0, i - 3)/5.4, .8)); c.moveTo(x - w, y - 100 - i*27); c.lineTo(x + w, y - 100 - i*27); } for(let i=-1;i<2;i++){ c.moveTo(x + i*30, y - 82); c.lineTo(x + i*16, y - 264); } c.stroke();
  c.fillStyle = '#7A3428'; for(let i=-1;i<2;i++){ c.beginPath(); c.moveTo(x + i*78 - 20, y - 8); c.lineTo(x + i*78 - 20, y - 40); c.arc(x + i*78, y - 40, 20, Math.PI, 0); c.lineTo(x + i*78 + 20, y - 8); c.fill(); glow(x + i*78, y - 18, 34, 'rgba(255,190,90,.8)', .8 + .2*Math.sin(t*7 + i)); }
  c.fillStyle = GOLD; c.beginPath(); c.arc(x, y - 314, 9, 0, TAU); c.fill(); pennant(x, y - 316, 46, '#E8862E', t, 1);
  for(let i=0;i<5;i++) bird(x + Math.cos(t*.5 + i*1.25)*170, y - 280 + Math.sin(t*.5 + i*1.25)*46, .55, t*9 + i, '#6A5A6A');
}
function folk(t){
  gold(1880, 1424, 1.05, .9, t, 'pouch');
  const r = stroll(t, 2560, 3240, 44, 6); if(r.go) for(let i=0;i<8;i++){ const q = (t*1.3 + i/8) % 1; c.fillStyle = `rgba(236,206,150,${(.6*(1 - q)).toFixed(2)})`; c.beginPath(); c.arc(r.x - r.dir*(40 + q*130), 1410 - q*26, 7 + q*20, 0, TAU); c.fill(); } contact(r.x + r.dir*110, 1414, 300, .22); facing(r.x, 1414, r.dir, () => chariot(0, 0, .62, { t, gallop: t*5, wheel: r.x*r.dir/36, still: !r.go, halo: .5 }));
  const a = stroll(t, 1330, 2120, 40, 12); facing(a.x, 1420, a.dir, () => walker(0, 0, .98, { skin: '#9A6440', cloth: '#F0E2C0', ph: a.go ? t*5 : 0, load: true, eyes: 'open' }));
  const w = stroll(t, 1260, 2050, 40, 12); facing(w.x, 1432, w.dir, () => woman(0, 0, .95, { t, ph: w.go ? t*5 : 0, sari: '#3E8E6A', load: true }));
  const p = stroll(t, 2150, 2500, 30, 40); facing(p.x, 1436, p.dir, () => woman(0, 0, .95, { t, ph: p.go ? t*5 : 0, sari: '#C8486A' }));
  const q = stroll(t, 2180, 2520, 34, 3); facing(q.x, 1424, q.dir, () => walker(0, 0, .98, { skin: '#B07850', cloth: '#F6F0E0', ph: q.go ? t*5 : 0, shawl: '#E8862E', stick: true }));
}
function city(t){ // Hastinapur, on the bank of the Ganga
  const y = 1064, dome = (x, b, r, h, col) => { c.fillStyle = col; c.fillRect(x - r, b - h, r*2, h); c.fillStyle = '#F2C46B'; c.beginPath(); c.moveTo(x - r*1.08, b - h); c.bezierCurveTo(x - r*1.4, b - h - r*1.1, x - r*.3, b - h - r*1.3, x, b - h - r*1.9); c.bezierCurveTo(x + r*.3, b - h - r*1.3, x + r*1.4, b - h - r*1.1, x + r*1.08, b - h); c.fill(); c.fillStyle = 'rgba(255,250,220,.5)'; c.beginPath(); c.ellipse(x - r*.45, b - h - r*.6, r*.14, r*.4, .3, 0, TAU); c.fill(); c.fillStyle = '#8A4A44'; const n = Math.max(1, Math.round(r/22)); for(let i=0;i<n;i++){ const wx = x + (i - (n - 1)/2)*34; c.beginPath(); c.moveTo(wx - 9, b - h*.3); c.lineTo(wx - 9, b - h*.62); c.arc(wx, b - h*.62, 9, Math.PI, 0); c.lineTo(wx + 9, b - h*.3); c.fill(); } };
  dome(2640, y, 34, 130, '#F0C6A8'); dome(3040, y, 34, 120, '#F0C6A8'); dome(2730, y, 48, 170, '#F6D6BA'); dome(2950, y, 48, 160, '#F6D6BA'); dome(2840, y, 74, 210, '#FBE4CC');
  pennant(2840, y - 346, 44, '#C0392B', t, 1); pennant(2730, y - 258, 34, '#E8862E', t, .8); pennant(2950, y - 248, 34, '#E8862E', t + 1, .8);
  c.fillStyle = '#E4B492'; c.fillRect(2590, y - 46, 500, 50); c.fillStyle = '#F6D6BA'; for(let x=2590;x<3090;x+=25){ c.fillRect(x, y - 58, 15, 14); }
  c.fillStyle = '#8A4A44'; c.beginPath(); c.moveTo(2812, y + 4); c.lineTo(2812, y - 24); c.arc(2840, y - 24, 28, Math.PI, 0); c.lineTo(2868, y + 4); c.fill();
  for(let i=0;i<5;i++){ c.fillStyle = i % 2 ? '#F4DCC0' : '#E2BC9C'; c.fillRect(2680 - i*16, y + 4 + i*11, 320 + i*32, 12); } // the ghat
  const w1 = stroll(t, 2700, 2960, 22, 2); facing(w1.x, y + 26, w1.dir, () => woman(0, 0, .5, { t, ph: w1.go ? t*5 : 0, sari: '#E3683E' })); const w2 = stroll(t, 2690, 2900, 18, 14); facing(w2.x, y + 40, w2.dir, () => walker(0, 0, .5, { skin: '#A87048', cloth: '#FFFFFF', ph: w2.go ? t*4 : 0 }));
}
function rowboat(t){ const b = stroll(t, 2050, 2920, 26, 8), y = 1172 + Math.sin(b.x*.006)*8 + Math.sin(t*1.4)*3; facing(b.x, y, b.dir, () => {
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-96, 20); c.quadraticCurveTo(-150, 14, -210, 22 + Math.sin(t*4)*3); c.stroke();
  c.save(); c.translate(-20, 8); c.beginPath(); c.rect(-60, -200, 160, 192); c.clip(); walker(0, 34, .72, { skin: '#A87048', cloth: '#F6F0E0', shawl: '#2E6DA4', feel: .7 + .3*Math.sin(t*2) }); c.restore();
  c.strokeStyle = '#7A5230'; c.lineWidth = 5; c.beginPath(); c.moveTo(10, -46); c.lineTo(44 + Math.cos(t*2)*26, 26 + Math.sin(t*2)*6); c.stroke();
  c.fillStyle = '#A85A34'; c.beginPath(); c.moveTo(-104, -20); c.quadraticCurveTo(0, 12, 112, -26); c.quadraticCurveTo(80, 26, 44, 28); c.lineTo(-50, 28); c.quadraticCurveTo(-84, 22, -104, -20); c.fill(); c.strokeStyle = '#F2C46B'; c.lineWidth = 4; c.beginPath(); c.moveTo(-104, -20); c.quadraticCurveTo(0, 12, 112, -26); c.stroke(); }); }
function palm(x, y, s, t){ const sw = Math.sin(t*.9 + x)*.05; contact(x, y, 60*s, .2); c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#9A6E42'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -170, -70 + sw*60, -300); c.stroke(); c.translate(-70 + sw*60, -300);
  for(let i=0;i<9;i++){ const a = -Math.PI/2 + (i - 4)*.44 + sw*(1 + i*.2), ex = Math.cos(a)*150, ey = Math.sin(a)*96 + 74; c.fillStyle = i % 2 ? '#4E9A4A' : '#76B84E'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(a)*84, Math.sin(a)*96 - 18, ex, ey); c.quadraticCurveTo(Math.cos(a)*66, Math.sin(a)*70 + 22, 0, 6); c.fill(); }
  c.fillStyle = '#8A5A34'; [[-8, 8], [8, 10], [0, 16]].forEach(([dx, dy]) => { c.beginPath(); c.arc(dx, dy, 9, 0, TAU); c.fill(); }); c.restore(); }
function picture(L, T, w, h, t){ // an old film on a screen: a steam train crosses
  const k = w/360, H = h/k, q = (t % 14)/14; c.save(); c.translate(L, T); c.scale(k, k); c.beginPath(); c.rect(0, 0, 360, H); c.clip(); c.fillStyle = vgrad([[0, '#F6ECD6'], [1, '#D9C8A6']], 0, H); c.fillRect(0, 0, 360, H); const g = H - 46;
  c.fillStyle = '#FFF8E6'; c.beginPath(); c.arc(288, 38, 17, 0, TAU); c.fill(); c.fillStyle = '#CBBB98'; c.beginPath(); c.moveTo(0, g); for(let i=0;i<=12;i++) c.lineTo(i*30, g - 52 - Math.abs(Math.sin(i*1.9 + 1))*50); c.lineTo(360, g); c.fill(); c.fillStyle = '#B7A583'; c.beginPath(); c.moveTo(0, g); for(let i=0;i<=12;i++) c.lineTo(i*30, g - 22 - Math.abs(Math.sin(i*1.3))*40); c.lineTo(360, g); c.fill(); c.fillStyle = '#8C7A5C'; c.fillRect(0, g, 360, 60); c.fillStyle = '#5A4A36'; c.fillRect(0, g + 6, 360, 4); for(let i=0;i<24;i++) c.fillRect(i*16 + 3, g + 10, 7, 4);
  const tx = -230 + q*(360 + 420), y0 = g - 140, ink = '#40342A', rect = (a, b, d, e) => c.fillRect(tx + a, y0 + b, d, e); c.fillStyle = ink; rect(0, 112, 62, 26); rect(68, 112, 62, 26); rect(138, 104, 34, 34); rect(134, 100, 42, 5); rect(172, 114, 46, 22); rect(200, 94, 9, 22); rect(62, 128, 76, 4); c.beginPath(); c.moveTo(tx + 216, y0 + 124); c.lineTo(tx + 234, y0 + 141); c.lineTo(tx + 214, y0 + 141); c.fill();
  [12, 48, 80, 116, 150, 182, 206].forEach(a => { c.beginPath(); c.arc(tx + a, g, 8, 0, TAU); c.fill(); }); c.fillStyle = '#F6ECD6'; [8, 24, 40, 76, 92, 108, 146].forEach(a => rect(a, 117, 10, 9)); [12, 48, 80, 116, 150, 182, 206].forEach((a, i) => { c.save(); c.translate(tx + a, g); c.rotate(tx/8); c.fillRect(-6, -1, 12, 2); c.restore(); });
  for(let i=0;i<8;i++){ const e = (t*.5 + i/8) % 1; c.fillStyle = `rgba(110,98,82,${(.6*(1 - e)).toFixed(2)})`; c.beginPath(); c.arc(tx + 204 - e*150, y0 + 88 - e*44, 7 + e*20, 0, TAU); c.fill(); }
  c.fillStyle = `rgba(60,44,24,${(.05 + .05*Math.sin(t*23)).toFixed(3)})`; c.fillRect(0, 0, 360, H); c.strokeStyle = 'rgba(80,64,40,.3)'; c.lineWidth = 1; const sx = (t*3 | 0)*97 % 360; c.beginPath(); c.moveTo(sx, 0); c.lineTo(sx, H); c.stroke(); const v = c.createRadialGradient(180, H/2, H*.45, 180, H/2, 230); v.addColorStop(0, 'rgba(70,46,24,0)'); v.addColorStop(1, 'rgba(70,46,24,.38)'); c.fillStyle = v; c.fillRect(0, 0, 360, H); c.restore();
}
function cinema(x, y, t){ // an open-air screen on the sand, and people watching it
  contact(x, y + 2, 230, .18); c.fillStyle = '#6A4630'; c.fillRect(x - 196, y - 236, 14, 240); c.fillRect(x + 182, y - 236, 14, 240); c.fillStyle = '#7A5238'; c.fillRect(x - 206, y - 246, 412, 16); picture(x - 180, y - 226, 360, 186, t);
  bunting(x - 200, y - 246, x + 200, y - 246, 22, 14, t, 12);
  const R = rng(17); for(let row=0;row<2;row++) for(let i=0;i<8;i++){ const px = x - 176 + i*48 + row*22 + R()*8, py = y + 26 + row*30, col = ['#C8486A', '#2E6DA4', '#E8862E', '#3E8E6A', '#F2C46B', '#8A5AA8'][(R()*6) | 0], sk = ['#9A6440', '#7A4E32', '#B07850', '#C99A72'][(R()*4) | 0], bob = Math.sin(t*1.4 + i*2 + row)*1.4; // seen from behind, sitting on the sand
    c.fillStyle = 'rgba(120,90,50,.2)'; c.beginPath(); c.ellipse(px, py + 2, 22, 5, 0, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(px - 19, py); c.quadraticCurveTo(px - 17, py - 32, px, py - 33); c.quadraticCurveTo(px + 17, py - 32, px + 19, py); c.fill(); c.fillStyle = sk; c.beginPath(); c.arc(px + bob, py - 41, 10, 0, TAU); c.fill(); c.fillStyle = '#2A1C18'; c.beginPath(); c.arc(px + bob, py - 43, 10.5, Math.PI*.96, Math.PI*2.04); c.fill(); if(i % 3 === row){ c.beginPath(); c.arc(px + bob, py - 54, 5, 0, TAU); c.fill(); } }
}
const GATE = sprite(760, 460, 1.6, () => { // the library of Babylon: glazed blue brick, gold lions and stepped towers
  const B = '#2F6DB0', D = '#24568F', box = (col, x, y, w, h) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, steps = (x, y, w, n, u) => { for(let i=0;i<n;i++){ box(B, x + i*w/n + 2, y - u, w/n*.66, u); box(B, x + i*w/n + 2 + w/n*.17, y - u*1.7, w/n*.33, u); } }, rose = (x, y, r) => { for(let i=0;i<8;i++){ const a = i*TAU/8; c.fillStyle = '#FFF3D0'; c.beginPath(); c.ellipse(x + Math.cos(a)*r*.6, y + Math.sin(a)*r*.6, r*.36, r*.2, a, 0, TAU); c.fill(); } c.fillStyle = GOLD; c.beginPath(); c.arc(x, y, r*.28, 0, TAU); c.fill(); };
  box('#E9CB92', 0, 236, 760, 218); box('#DDB878', 0, 236, 760, 8); for(let i=0;i<19;i++){ box('#F2DBAA', 4 + i*40, 214, 26, 24); } [[230, 208, 300, 46], [262, 160, 236, 48], [296, 116, 168, 44], [330, 78, 100, 38]].forEach(([x, y, w, h], i) => { box(i === 3 ? B : ['#E2B981', '#D9AC70', '#E6C08A'][i], x, y, w, h); box('rgba(120,70,30,.2)', x + w*.68, y, w*.32, h); for(let k=0;k<w/22;k++){ c.fillStyle = k % 2 ? '#5E9A44' : '#7DB450'; c.beginPath(); c.ellipse(x + 10 + k*22, y - 2, 14, 8, 0, 0, TAU); c.fill(); } }); // the ziggurat behind
  [40, 610].forEach(x => { for(let k=0;k<2;k++){ const a = x + k*62 - (x > 400 ? 14 : 0); c.fillStyle = '#A8683A'; c.beginPath(); c.moveTo(a, 400); c.lineTo(a, 316); c.arc(a + 21, 316, 21, Math.PI, 0); c.lineTo(a + 42, 400); c.fill(); [336, 358, 380, 400].forEach((y, j) => { box('#6A4024', a, y - 3, 42, 4); for(let q=0;q<4;q++) box(['#EBC492', '#D39A60', '#F2DDB0'][(q + j + k) % 3], a + 3 + q*10, y - 17 + (q % 2)*3, 7, 14 - (q % 2)*3); }); } });
  box(B, 0, 408, 760, 40); box(GOLD, 0, 406, 760, 4); for(let i=0;i<19;i++) rose(20 + i*40, 429, 12);
  [170, 480].forEach(x => { c.fillStyle = vgrad([[0, B], [1, D]], 130, 454); c.fillRect(x, 130, 110, 324); steps(x, 132, 110, 3, 17); box(GOLD, x - 4, 134, 118, 6); box(GOLD, x, 440, 110, 6); [180, 262, 344].forEach((y, i) => { [24, 55, 86].forEach(k => rose(x + k, y - 16, 9)); c.save(); c.translate(x + 55, y + 48); c.scale(x < 300 ? .42 : -.42, .42); c.fillStyle = '#F0C46A'; c.beginPath(); c.ellipse(0, -58, 66, 21, 0, 0, TAU); c.fill(); c.strokeStyle = '#F0C46A'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); [-50, -28, 34, 54].forEach((a, i) => { c.moveTo(a, -46); c.lineTo(a + (i % 2 ? 10 : -4), -2); }); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(-62, -62); c.quadraticCurveTo(-98, -74, -90, -106); c.stroke(); c.fillStyle = '#C98A3A'; c.beginPath(); c.arc(62, -76, 31, 0, TAU); c.fill(); c.fillStyle = '#F0C46A'; c.beginPath(); c.arc(76, -82, 19, 0, TAU); c.fill(); c.restore(); }); });
  box(B, 280, 196, 200, 258); steps(280, 198, 200, 5, 17); box(GOLD, 280, 200, 200, 6); for(let i=0;i<9;i++){ const a = Math.PI + (i + .5)*Math.PI/9; rose(380 + Math.cos(a)*84, 310 + Math.sin(a)*84, 11); } c.fillStyle = GOLD; c.beginPath(); c.moveTo(308, 454); c.lineTo(308, 310); c.arc(380, 310, 72, Math.PI, 0); c.lineTo(452, 454); c.fill(); c.fillStyle = vgrad([[0, '#8A5630'], [1, '#C98A4E']], 240, 454); c.beginPath(); c.moveTo(315, 454); c.lineTo(315, 310); c.arc(380, 310, 65, Math.PI, 0); c.lineTo(445, 454); c.fill(); [340, 380, 420, 454].forEach((y, j) => [322, 408].forEach(x => { box('#5A341C', x - 2, y - 4, 32, 4); for(let q=0;q<3;q++) box(['#EBC492', '#D39A60', '#F2DDB0'][(q + j) % 3], x + 1 + q*9, y - 24, 7, 20); })); });
function babylon(x, y, t){ contact(x, y + 2, 420, .24); c.drawImage(GATE.q, x - 380, y - 454, 760, 460); glow(x, y - 90, 110, 'rgba(255,210,120,.7)', .8 + .15*Math.sin(t*2)); palm(x - 430, y + 14, .62, t); palm(x + 440, y + 16, .66, t + 2);
  for(let i=0;i<7;i++){ const q = (t*.06 + i/7) % 1, px = x + Math.sin(q*8 + i*2)*46 + (i % 2 ? 1 : -1)*q*250, py = y - 150 - q*330, f = Math.sin(t*8 + i*1.7)*.8; c.save(); c.globalAlpha = Math.min(1, q*7)*Math.min(1, (1 - q)*4); c.translate(px, py); c.rotate(i % 2 ? -.25 : .25); c.fillStyle = '#FFFDF4'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-19, -9 - f*13); c.lineTo(-17, 6 - f*11); c.lineTo(0, 13); c.lineTo(17, 6 - f*11); c.lineTo(19, -9 - f*13); c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,100,70,.55)'; c.lineWidth = 1.3; c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 13); c.stroke(); c.restore(); } // pages that fly like birds
  const a = stroll(t, x - 250, x + 60, 26, 3); facing(a.x, y + 34, a.dir, () => walker(0, 0, .66, { skin: '#9A6440', cloth: '#F4EBD8', ph: a.go ? t*5 : 0, load: true })); const b = stroll(t, x - 20, x + 290, 22, 11); facing(b.x, y + 42, b.dir, () => woman(0, 0, .66, { t, ph: b.go ? t*5 : 0, sari: '#C8486A' })); }
function wagon(x, y, t){ // the puppet cart
  contact(x, y + 2, 210, .2); const wheel = wx => { c.strokeStyle = '#6A3E24'; c.lineWidth = 8; c.beginPath(); c.arc(wx, y - 34, 32, 0, TAU); c.stroke(); c.lineWidth = 4; c.beginPath(); for(let i=0;i<4;i++){ const a = i*Math.PI/4 + .3; c.moveTo(wx - Math.cos(a)*30, y - 34 - Math.sin(a)*30); c.lineTo(wx + Math.cos(a)*30, y - 34 + Math.sin(a)*30); } c.stroke(); c.fillStyle = '#F2C46B'; c.beginPath(); c.arc(wx, y - 34, 8, 0, TAU); c.fill(); };
  c.fillStyle = '#2E5A7A'; c.fillRect(x - 118, y - 178, 236, 112); c.fillStyle = vgrad([[0, '#23486A'], [1, '#3E7A9A']], y - 178, y - 70); c.fillRect(x - 100, y - 172, 200, 100);
  c.fillStyle = '#FFE9A8'; for(let i=0;i<9;i++){ c.globalAlpha = .4 + .6*Math.abs(Math.sin(t*1.5 + i)); c.fillRect(x - 88 + i*22, y - 160 + (i*37 % 44), 3, 3); } c.globalAlpha = 1;
  const puppet = (px, col, turban, ph) => { const hop = Math.abs(Math.sin(t*3 + ph))*10, sw = Math.sin(t*3 + ph)*.16, py = y - 78 - hop; c.strokeStyle = 'rgba(255,245,220,.75)'; c.lineWidth = 1; c.beginPath(); [-12, 0, 12].forEach(d => { c.moveTo(px + d*1.4, y - 176); c.lineTo(px + d, py - 40); }); c.stroke(); c.save(); c.translate(px, py); c.rotate(sw); c.fillStyle = col; c.beginPath(); c.moveTo(-7, -36); c.lineTo(7, -36); c.lineTo(22, 0); c.lineTo(-22, 0); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.beginPath(); c.moveTo(-20, -3); c.lineTo(20, -3); c.stroke(); c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-6, -32); c.lineTo(-22, -34 - Math.sin(t*3 + ph)*12); c.moveTo(6, -32); c.lineTo(22, -34 + Math.sin(t*3 + ph)*12); c.stroke(); c.fillStyle = '#C98A5A'; c.beginPath(); c.arc(0, -45, 9, 0, TAU); c.fill(); c.fillStyle = turban; c.beginPath(); c.ellipse(0, -52, 12, 7, 0, 0, TAU); c.fill(); c.restore(); }; puppet(x - 42, '#D8484A', '#F2C46B', 0); puppet(x + 40, '#F2A23A', '#C8486A', 1.5);
  c.fillStyle = '#C0392B'; [[-104, 1], [104, -1]].forEach(([d, k]) => { c.beginPath(); c.moveTo(x + d, y - 176); c.quadraticCurveTo(x + d + 46*k, y - 146, x + d + 8*k, y - 104); c.lineTo(x + d + 14*k, y - 70); c.lineTo(x + d - 8*k, y - 70); c.lineTo(x + d - 8*k, y - 176); c.fill(); });
  for(let i=0;i<10;i++){ c.fillStyle = i % 2 ? '#FFF6E0' : '#E8862E'; c.beginPath(); c.moveTo(x - 110 + i*22, y - 226); c.lineTo(x - 88 + i*22, y - 226); c.lineTo(x - 112 + (i + 1)*26 - 18, y - 176); c.arc(x - 143 + (i + 1)*26, y - 176, 13, 0, Math.PI); c.closePath(); c.fill(); }
  c.fillStyle = '#A85A34'; c.fillRect(x - 134, y - 74, 268, 26); c.fillStyle = '#F2C46B'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(x - 116 + i*29, y - 61, 5, 0, TAU); c.fill(); } wheel(x - 78); wheel(x + 78); pennant(x - 104, y - 224, 40, '#2E8A7A', t, .9); pennant(x + 104, y - 224, 40, '#C8486A', t + 1, .9);
  const kid = (dx, s, dir, o) => facing(x + dx, y + 8, dir, () => walker(0, 0, s, { eyes: 'open', ...o })); kid(-214, .62, 1, { skin: '#9A6440', cloth: '#F2C46B', feel: .6 + .4*Math.sin(t*3) }); kid(-262, .5, 1, { skin: '#B07850', cloth: '#5AA0E0' }); kid(206, .56, -1, { skin: '#7A4E32', cloth: '#E86A9A', feel: .6 + .4*Math.sin(t*3 + 1) }); facing(x + 256, y + 8, -1, () => woman(0, 0, .72, { t, sari: '#3E8E6A' }));
}
function beachHouse(x, y, t){ // the house with music in it
  contact(x, y + 2, 180, .2);
  c.fillStyle = '#F6C85A'; c.fillRect(x - 120, y - 120, 240, 120); c.fillStyle = '#E2604A'; c.beginPath(); c.moveTo(x - 154, y - 112); c.lineTo(x - 92, y - 186); c.lineTo(x + 92, y - 186); c.lineTo(x + 154, y - 112); c.fill();
  c.fillStyle = 'rgba(255,255,255,.25)'; for(let i=0;i<7;i++) c.fillRect(x - 90 + i*28, y - 184, 6, 70);
  c.fillStyle = '#2E8A7A'; c.fillRect(x + 36, y - 84, 50, 84); c.fillStyle = '#7A3428'; c.fillRect(x - 84, y - 88, 84, 50); glow(x - 42, y - 62, 80, 'rgba(255,240,180,.75)', .85 + .15*Math.sin(t*3)); c.fillStyle = '#FFF4DE'; c.fillRect(x - 90, y - 92, 96, 6); c.fillRect(x - 90, y - 38, 96, 7); c.fillRect(x - 45, y - 88, 5, 50);
  for(let i=0;i<7;i++){ const q = (t*.09 + i/7) % 1; c.globalAlpha = Math.min(1, q*6)*(1 - q); note(x - 40 + Math.sin(q*7 + i)*34 + q*120, y - 80 - q*300, 1 + q*.7, ['#C0392B', '#2E8A5A', '#C8913A'][i % 3]); } c.globalAlpha = 1;
}
function sand(t){
  c.fillStyle = vgrad([[0, '#F6E6BA'], [1, '#EBD4A0']], 1210, 1440); c.beginPath(); c.moveTo(3290, 1204); c.quadraticCurveTo(3480, 1192, 3760, 1210); c.quadraticCurveTo(4100, 1290, 5100, 1280); c.lineTo(5100, 1460); c.lineTo(3560, 1446); c.quadraticCurveTo(3300, 1430, 3250, 1340); c.quadraticCurveTo(3222, 1258, 3290, 1204); c.fill();
}
const palms = t => { palm(3420, 1300, .9, t); palm(3990, 1330, 1.05, t + 2); };
function kites(t){
  const k = stroll(t, 3320, 4080, 62, 5); facing(k.x, 1392, k.dir, () => walker(0, 0, .72, { skin: '#7A4E32', cloth: '#E8503E', ph: k.go ? t*9 : 0 })); const k2 = stroll(t, 3270, 4030, 62, 5.4); facing(k2.x, 1400, k2.dir, () => walker(0, 0, .68, { skin: '#8A5A3A', cloth: '#3E9AC8', ph: k2.go ? t*9 + 1 : 0 }));
  const kx = k.x + k.dir*30 + Math.sin(t*.8)*50, ky = 1010 + Math.sin(t*1.1)*26; c.strokeStyle = 'rgba(90,70,60,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(k.x + k.dir*20, 1330); c.quadraticCurveTo(k.x, 1160, kx, ky); c.stroke(); c.save(); c.translate(kx, ky); c.rotate(.3 + Math.sin(t*1.7)*.16); c.fillStyle = '#E8503E'; c.beginPath(); c.moveTo(0, -44); c.lineTo(30, 0); c.lineTo(0, 0); c.fill(); c.fillStyle = '#F2C46B'; c.beginPath(); c.moveTo(0, -44); c.lineTo(-30, 0); c.lineTo(0, 0); c.fill(); c.fillStyle = '#2E8A7A'; c.beginPath(); c.moveTo(-30, 0); c.lineTo(30, 0); c.lineTo(0, 46); c.fill(); c.restore(); // a kite
}
function swans(t){
  const s = stroll(t, 3300, 3560, 12, 0); c.save(); c.translate(0, Math.sin(t*1.2)*2); (s.dir > 0 ? swan : swanL)(s.x, 1172, .62, t); c.restore();
}
const GROVE = [[20, 1400, .85, 0], [1120, 1010, .5, 1], [1300, 960, .42, 0], [1390, 930, .36, 1], [1060, 1410, .8, 1], [2380, 1430, .55, 1], [2340, 1300, .42, 2], [2010, 1320, .5, 0], [3340, 1470, .6, 0], [3130, 1310, .62, 2], [3170, 1000, .36, 1], [220, 1430, .66, 2], [1650, 930, .34, 0], [2060, 1500, .6, 2], [1240, 1220, .5, 0]];
function near(t){ // what passes close to us
  for(let i=0;i<14;i++){ const r = rng(i + 70), x = 200 + r()*3700 + Math.sin(t*.5 + i)*70, y = 1230 + r()*260 + Math.sin(t*1.3 + i*2)*26, f = Math.abs(Math.sin(t*9 + i)); c.fillStyle = ['#F2A23A', '#FFFFFF', '#E86A9A', '#5AA0E0'][i % 4]; c.beginPath(); c.ellipse(x - 5*f - 1, y, 6*f + 1, 8, -.4, 0, TAU); c.ellipse(x + 5*f + 1, y, 6*f + 1, 8, .4, 0, TAU); c.fill(); }
  const j = (t % 7)/1.1; if(j < 1){ const n = Math.floor(t/7) % 4, x = 1750 + n*290 + j*70, y = 1170 - Math.sin(j*Math.PI)*66; c.save(); c.translate(x, y); c.rotate(-.9 + j*1.8); c.fillStyle = '#F08A4A'; c.beginPath(); c.ellipse(0, 0, 17, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-14, 0); c.lineTo(-26, -8); c.lineTo(-26, 8); c.fill(); c.restore(); } // a fish leaps
}
function world(t){
  land(t); flock(t, 9, 330, 62, 1, '#5A6A8A', 900); flock(t, 5, 40, 44, .8, '#7A86A6', 3400);
  sea(t); goatHill(t); river(t); babylon(2010, 1042, t); city(t);
  GROVE.filter(g => g[1] < 1150).forEach(g => tree(...g, t)); rowboat(t); sand(t); palms(t); cinema(3700, 1330, t); kites(t); swans(t);
  GROVE.filter(g => g[1] >= 1150 && g[1] < 1360).forEach(g => tree(...g, t)); road(t); GROVE.filter(g => g[1] >= 1360).forEach(g => tree(g[0], g[1] + 90, g[2], g[3], t));
  near(t); flock(t, 7, 640, 92, 1.5, '#FFFFFF', 2300);
}

/* ---------- camera ---------- */
let W = 0, H = 0, D = 1, quality = 1, dirty = true, still = false;
const cam = { x: 2100, y: 520, s: .4 }; let flight = null, here = -1, look = -1, mouse = { x: 0, y: 0 }, mx = 0, my = 0;
function size(){ W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, W < 700 ? 1.75 : 2, Math.sqrt(3.4e6/(W*H)))*quality; cv.width = Math.round(W*D); cv.height = Math.round(H*D); dirty = true; }
const wide = () => Math.max(W/(WORLD.x1 + (area.pad || 0)), H/(WORLD.y1 - WORLD.y0));
function aim(i, close){ // where the camera should be: the whole land, or one place beside its card
  if(i < 0){ const s = wide(); return { x: WORLD.x1/2, y: WORLD.y1 - H/2/s, s }; }
  const p = STORIES[i], card = $('card').getBoundingClientRect(), side = W >= 760, fw = side ? W - 400 : W, fh = side ? H : H - (card.height || 250) - 10, s = Math.max(wide()*1.15, Math.min(fw/p.w, fh/(p.h || 560), 2.2/(p.k || 1)))*(close ? 2.4 : 1);
  const y = p.y + (close ? 60*(p.k || 1) : 0); return { x: p.x - (side && !close ? 195/s : 0), y: close ? y : Math.min(y - (side ? 40/s : 0) + (side ? 0 : (H - fh)/2/s), WORLD.y1 + (side ? 240 : books() ? 760 : 620) - H/2/s), s };
}
function peek(i){ const a = aim(-1), half = W/2/a.s, p = STORIES[i]; return { x: Math.min(Math.max(p.x, half), WORLD.x1 - half), y: a.y, s: a.s }; }
function fly(to, ms){ if(roam) letGo(); if(reduce) ms = 1; flight = { from: { ...cam }, to, t0: performance.now(), ms }; dirty = true; }
function step(now){
  if(roam) roaming(now);
  else if(flight){ const q = clamp((now - flight.t0)/flight.ms), e = q < .5 ? 4*q*q*q : 1 - Math.pow(-2*q + 2, 3)/2, a = flight.from, b = flight.to(), far = Math.abs(b.x - a.x);
    const lift = Math.sin(q*Math.PI)*Math.min(.45, far/4200)*(flight.flat ? 0 : 1); // pull back a little on long flights
    cam.s = Math.exp(lerp(Math.log(a.s), Math.log(b.s), e) - lift); cam.s = Math.max(cam.s, wide()); cam.x = lerp(a.x, b.x, e); cam.y = lerp(a.y, b.y, e); if(q >= 1) flight = null; dirty = true; }
  else if(!still){ const b = here < 0 && look >= 0 ? peek(look) : aim(here), half = W/2/b.s, room = Math.max(0, WORLD.x1/2 - half), sway = here < 0 && look < 0 ? Math.sin((clock - arrived)*.07)*room : 0; cam.x += (b.x + sway - cam.x)*.03; cam.y += (b.y - cam.y)*.05; cam.s += (b.s - cam.s)*.05; }
  else if(here < 0 && look >= 0){ const b = peek(look), dx = (b.x - cam.x)*.08; if(Math.abs(dx) > .05){ cam.x += dx; dirty = true; } }
}
/* ---------- moving the map by hand ----------
   One finger, the mouse button, or two fingers on a trackpad move the land; a pinch, or ctrl and the wheel, bring it closer
   or further. While `roam` is set the camera belongs to the viewer and stays where it was left, until they pick a place, a
   tile or "Whole map" (all of which call fly).
   roam: g, the spot of the land that is held; p, where on the screen it is held; s, the scale the camera is going to;
   v, how fast the hand let go (pixels per ms); w, wheel movement still to come; over, how far outside the land we started */
let roam = null, moved = false, caught = false, drawn = { x: 0, y: 0 }; const hands = new Map();
const within = (v, a, b) => Math.min(Math.max(v, a), b);
function edges(s){ // how far the camera may go, so that the screen never leaves the painted land; the last strip can come up from behind the row of tiles
  const hx = W/2/s, hy = H/2/s, reel = $('reel').offsetHeight || 0, foot = Math.min(area.foot || 400, reel/s), X = WORLD.x1/2, top = WORLD.y0 + hy, low = WORLD.y1 + foot - hy;
  return { x0: Math.min(hx, X), x1: Math.max(WORLD.x1 - hx, X), y0: Math.min(top, low), y1: low }; }
const held = (x, y) => ({ x: cam.x + (x - W/2)/cam.s, y: cam.y + (y - H/2)/cam.s });
function grip(x, y){ roam.p = { x, y }; roam.g = held(x, y); }
const closest = () => Math.max(1.6, wide()*2.5, roam ? roam.s0 : 0); // a place may be looked at from nearer still
function take(x, y){ // the map is now in the viewer's hands, exactly as it stands on the screen
  if(roam) return; if(here >= 0) show(-1); turned = false; flight = null; cam.x = drawn.x; cam.y = drawn.y;
  const e = edges(cam.s); roam = { s: cam.s, s0: cam.s, v: { x: 0, y: 0 }, w: { x: 0, y: 0 }, over: { x: cam.x - within(cam.x, e.x0, e.x1), y: cam.y - within(cam.y, e.y0, e.y1) }, t: 0 }; grip(x, y); dirty = true; }
function letGo(){ roam = null; document.body.classList.remove('roam'); }
function room(dx, dy){ // when the land barely reaches past the screen in the direction asked for, come closer, so there is somewhere to go
  const side = Math.abs(dx) > Math.abs(dy), view = side ? W : H, land = side ? WORLD.x1 : WORLD.y1 - WORLD.y0; if(land*roam.s < view*1.35) roam.s = Math.min(closest(), Math.max(roam.s, view*1.6/land)); }
function roaming(now){
  const r = roam, dt = r.t ? Math.min(now - r.t, 60) : 16, was = [cam.x, cam.y, cam.s]; r.t = now; r.s = within(r.s, wide(), closest());
  cam.s = reduce || Math.abs(r.s/cam.s - 1) < .002 ? r.s : cam.s*Math.pow(r.s/cam.s, 1 - Math.exp(-dt/110));
  if(!hands.size || !moved){ const k = reduce ? 1 : 1 - Math.exp(-dt/45); for(const a of ['x', 'y']){ const d = r.w[a]*k; r.w[a] = Math.abs(r.w[a]) < .3 ? 0 : r.w[a] - d; r.p[a] += r.v[a]*dt - d; r.v[a] *= Math.exp(-dt/330); if(Math.abs(r.v[a]) < .01) r.v[a] = 0; } }
  cam.x = r.g.x - (r.p.x - W/2)/cam.s; cam.y = r.g.y - (r.p.y - H/2)/cam.s;
  const e = edges(cam.s), fade = hands.size ? 1 : reduce ? 0 : Math.exp(-dt/90);
  for(const a of ['x', 'y']){ const o = r.over[a]*fade, q = within(cam[a], e[a + '0'] + Math.min(0, o), e[a + '1'] + Math.max(0, o)), out = q - within(q, e[a + '0'], e[a + '1']); if(q !== cam[a]) r.v[a] = r.w[a] = 0; cam[a] = q; r.over[a] = Math.abs(out) < .5 ? 0 : out; }
  grip(r.p.x, r.p.y); document.body.classList.toggle('roam', r.s > wide()*1.12); if(cam.x !== was[0] || cam.y !== was[1] || cam.s !== was[2]) dirty = true;
}
const onMap = e => !open && !document.body.classList.contains('travel') && (e.target === cv || !!e.target.closest?.('#pins'));
const middle = () => { const q = [...hands.values()], n = q.length; return { x: q.reduce((a, h) => a + h.x, 0)/n, y: q.reduce((a, h) => a + h.y, 0)/n, d: n > 1 ? Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y) : 0 }; };
let pinch = null; // the scale and the distance between the fingers when the second one came down
function regrip(){ if(!roam || !hands.size) return; const m = middle(); roam.v = { x: 0, y: 0 }; roam.w = { x: 0, y: 0 }; grip(m.x, m.y); pinch = m.d ? { s: cam.s, d: Math.max(24, m.d) } : null; if(pinch) roam.s = cam.s; }
addEventListener('pointerdown', e => {
  if(!onMap(e) || e.button > 0 || hands.size > 1) return; if(!hands.size){ moved = false; caught = !!roam && Math.hypot(roam.v.x, roam.v.y) > .15; if(roam) roam.v = { x: 0, y: 0 }; }
  hands.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp });
  if(hands.size > 1){ const m = middle(); take(m.x, m.y); moved = true; } if(moved) regrip(); });
addEventListener('pointermove', e => {
  const h = hands.get(e.pointerId); if(!h) return; if(e.pointerType === 'mouse' && !e.buttons) return lift(e); // the button came up outside the window
  const dx = e.clientX - h.x0, dy = e.clientY - h.y0, px = e.clientX - h.x, py = e.clientY - h.y, ms = Math.max(1, e.timeStamp - h.t);
  if(!moved){ if(Math.hypot(dx, dy) < (e.pointerType === 'mouse' ? 4 : 8)) return; moved = true; h.x = e.clientX; h.y = e.clientY; h.t = e.timeStamp; take(h.x, h.y); regrip(); room(dx, dy); document.body.classList.add('drag'); if(e.pointerType === 'mouse') try { cv.setPointerCapture(e.pointerId); } catch {} return; }
  h.x = e.clientX; h.y = e.clientY; h.t = e.timeStamp; if(!roam) return; // a place was picked meanwhile
  const m = middle(); roam.p = { x: m.x, y: m.y }; if(pinch && m.d) roam.s = cam.s = within(pinch.s*m.d/pinch.d, wide(), closest());
  const k = Math.min(1, ms/40); roam.v.x = lerp(roam.v.x, px/ms, k); roam.v.y = lerp(roam.v.y, py/ms, k); dirty = true; });
function lift(e){ const h = hands.get(e.pointerId); if(!h) return; hands.delete(e.pointerId); if(hands.size) return regrip(); pinch = null; document.body.classList.remove('drag'); if(roam && moved && (reduce || e.type !== 'pointerup' || e.timeStamp - h.t > 70)) roam.v = { x: 0, y: 0 }; }
addEventListener('pointerup', lift); addEventListener('pointercancel', lift); addEventListener('blur', () => { hands.clear(); pinch = null; document.body.classList.remove('drag'); });
addEventListener('click', e => { if((moved || caught) && e.detail && onMap(e)){ e.preventDefault(); e.stopPropagation(); } }, true); // the end of a drag, or a finger that stops a gliding map, is not a tap on the label under it
for(const q of [cv, $('pins')]) q.addEventListener('touchmove', e => { if(e.cancelable) e.preventDefault(); }, { passive: false }); // the page itself stays put
addEventListener('wheel', e => {
  if(!onMap(e)) return; e.preventDefault(); if(hands.size) return; const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? H*.8 : 1; let dx = e.deltaX*unit, dy = e.deltaY*unit; if(e.shiftKey && !dx){ dx = dy; dy = 0; }
  take(e.clientX, e.clientY); grip(e.clientX, e.clientY); roam.v = { x: 0, y: 0 };
  if(e.ctrlKey || e.metaKey) roam.s = within(roam.s*Math.exp(-within(dy, -60, 60)*.01), wide(), closest()); else { room(dx, dy); roam.w.x += dx; roam.w.y += dy; } dirty = true; }, { passive: false });
let spread = 1; // a trackpad pinch in Safari comes as its own kind of event
addEventListener('gesturestart', e => { if(!onMap(e)) return; e.preventDefault(); if(hands.size) return; take(e.clientX, e.clientY); grip(e.clientX, e.clientY); spread = roam.s; }, { passive: false });
addEventListener('gesturechange', e => { if(!onMap(e)) return; e.preventDefault(); if(hands.size || !roam) return; roam.s = within(spread*e.scale, wide(), closest()); dirty = true; }, { passive: false });

const near0 = () => here >= 0 || !!flight; // beside a place at the edge the camera may look a little past it
const BG = '#6FB2E6';
let clock = 24, arrived = 24, last = 0, slow = 0, open = null;
function frame(now){
  requestAnimationFrame(frame); const raw = last ? now - last : 16; last = now; if(open && open.shown) return;
  const dt = Math.min(raw, 100)/1000; if(!still) clock += dt; step(now); if(still && !dirty) return; dirty = false;
  if(raw < 400){ slow = raw > 30 ? slow + 1 : Math.max(0, slow - .5); if(slow > 45 && quality > .65){ quality *= .82; slow = 0; size(); } }
  mx += (mouse.x - mx)*.05; my += (mouse.y - my)*.05;
  const s = cam.s, par = flight || roam || W < 760 ? 0 : 14; let x = cam.x + mx*par/s, y = cam.y + my*par*.5/s; const hx = W/2/s; const M = near0() ? area.margin || 0 : 0; if(!roam) x = hx*2 >= WORLD.x1 + 2*M ? WORLD.x1/2 : Math.min(Math.max(x, hx - M), WORLD.x1 + M - hx);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height); ctx.setTransform(D*s, 0, 0, D*s, D*(W/2 - x*s), D*(H/2 - y*s)); drawn.x = x; drawn.y = y;
  c = ctx; area.draw(clock, { x0: x - hx, x1: x + hx, y0: y - H/2/s, y1: y + H/2/s }); labels(x, y, s);
}
function labels(x, y, s){ document.querySelectorAll('#pins button').forEach((b, i) => { const p = STORIES[i], half = b.offsetWidth/2, at = ((p.pinx || p.x) - x)*s + W/2, px = books() ? at : Math.min(Math.max(at, Math.min(half + 10, at + half)), Math.max(W - half - 10, at - half)), py = (p.pin - y)*s + H/2; b.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-100%)`; }); }

/* ---------- the two lands ---------- */
const HOME = { id: '', WORLD, PLACES: STORIES, draw: world, title: $('title').textContent, sub: $('sub').textContent };
const KIT = { sprite, tree, stroll, facing, flock, trail, pennant, bird, tufts: TUFTS, himal }, EPIC = makeEpic(KIT), RAMAYANA = makeRamayana({ ...KIT, ...EPIC.BRUSH }), BIBLE = makeBible(KIT), BOOKMAPS = [EPIC, RAMAYANA, BIBLE]; // lands whose places are the books of one story
BOOKMAPS.forEach(l => { l.pad = 1500; l.PLACES.forEach(p => { p.film = !!p.src; }); });
EPIC.of = 18; EPIC.about = 'An animated land where each of the eighteen books of the Mahabharata has its place along a road, from the river to heaven, with the Harivamsa on a hill beside it';
RAMAYANA.of = 7; RAMAYANA.follow = true; RAMAYANA.about = 'An animated land where each of the seven books of the Ramayana has its place along a road, from the palace of Ayodhya through the forests to the island of Lanka, and home again';
const LANDS = { ...makeLands({ sprite, tree, stroll, facing, flock, trail, pennant, bird, bunting, land, sea, river, field, city, rowboat, palm, sail, goatHill, wagon, temple, beachHouse, sand, kites, picture, GROVE }), mahabharata: EPIC, ramayana: RAMAYANA, bible: BIBLE };
Object.values(LANDS).forEach(l => { l.up = HOME; }); BOOKMAPS.forEach(l => { l.up = LANDS.epics; }); BIBLE.foot = 150; /* its ground ends sooner */ let area = HOME; const books = () => BOOKMAPS.includes(area);

/* the small pictures on the second map's cards are cut from one painting of the whole land */
let paintings = {}, painting = null;
function stills(){ const tiles = document.querySelectorAll('canvas.soon'); if(!tiles.length || !himal.complete) return; const k = .62, w = WORLD.x1*k, h = (WORLD.y1 - WORLD.y0)*k;
  painting = paintings[area.id]; if(!painting){ painting = paintings[area.id] = document.createElement('canvas'); painting.width = w; painting.height = h; c = painting.getContext('2d'); c.setTransform(k, 0, 0, k, 0, -WORLD.y0*k); area.draw(24, { x0: 0, x1: WORLD.x1, y0: WORLD.y0, y1: WORLD.y1 }); c = ctx; }
  tiles.forEach(q => { const p = STORIES[+q.closest('[data-i]').dataset.i], g = q.getContext('2d'), v = 430*(p.k || 1); g.drawImage(painting, (p.x - v/2)*k, (p.y - v*.56 - WORLD.y0)*k, v*k, v*k, 0, 0, q.width, q.height); }); }

/* ---------- the floating cards ---------- */
/* the words on the cards; a land can bring its own (the Bible, in two languages) */
const WORDS = { book: n => `Book ${n}`, of: p => p.bonus ? `Book ${p.n}, a bonus` : `Book ${p.n} of ${area.of}`, later: 'Not made yet', watch: 'Watch' }, words = () => area.words || WORDS;
const nameTag = p => `<span class="name"${p.lang ? ` lang="${p.lang}"` : ''}>${p.name}</span>${p.en ? `<span class="en">${p.en}</span>` : ''}`;
const art = p => p.film && !p.inside && !p.n ? `<img src="posters/${p.id}.webp" alt="" width="600" height="900">` : '<canvas class="soon" width="144" height="144" aria-hidden="true"></canvas>';
const tally = p => { const n = LANDS[p.inside].PLACES.filter(made).length; return n ? `${n} ${n > 1 ? 'stories' : 'story'}` : 'No stories yet'; };
const made = p => p.film || p.inside;
function furnish(){ // labels and cards for the land we are in
  const bk = books(), b = document.body.classList; b.toggle('epic', bk); b.toggle('many', !!area.many); b.toggle('home', area === HOME); b.toggle('inside', area !== HOME); $('title').textContent = area.title; $('sub').textContent = area.sub; $('up').hidden = area === HOME; $('up').lastChild.textContent = !area.up || area.up === HOME ? 'All stories' : area.up.title; $('reel').setAttribute('aria-label', area.title); $('reel').scrollLeft = 0;
  $('pins').innerHTML = STORIES.map((p, i) => bk ? `<button type="button" data-i="${i}" class="${p.film ? 'made' : ''}" aria-label="${words().book(p.n)}, ${p.name}${p.film ? '' : ', ' + words().later}"><b>${p.n}</b><span${p.lang ? ` lang="${p.lang}"` : ''}>${p.name}</span></button>` : `<button type="button" data-i="${i}" class="${made(p) ? '' : 'later'}">${p.en || p.name}${made(p) ? '' : '<small>Not made yet</small>'}</button>`).join('');
  $('reel').innerHTML = STORIES.map((p, i) => `<button type="button" class="tile" data-i="${i}">${art(p)}<span class="words">${p.n ? `<span class="book">${words().book(p.n)}</span>` : ''}${p.n ? `<span class="name"${p.lang ? ` lang="${p.lang}"` : ''}>${p.name}</span>` : nameTag(p)}${area === HOME ? `<span class="en">${tally(p)}</span>` : made(p) ? '' : `<span class="next">${words().later}</span>`}</span></button>`).join('');
  $('tongue').hidden = !area.turn; if(area.turn){ $('tongue').textContent = area.words.other; $('tongue').lang = area.words.olang; } stills();
}
$('tongue').onclick = () => { const at = here; area.turn(); furnish(); if(at >= 0) show(at, false); dirty = true; };
BIBLE.ready = () => { delete paintings.bible; if(area === BIBLE) stills(); dirty = true; };
function settle(to){ area = to; if(to.speak) to.speak(tongue()); WORLD = to.WORLD; STORIES = to.PLACES; here = look = -1; flight = null; letGo(); arrived = clock; document.body.classList.remove('near'); furnish(); if(W < 760 && STORIES.length) look = 0; }
let moving = 0;
function travel(to, from, then){ // fly into the clouds, change the land, fly out over the new one
  if(area === to) return then(); const id = ++moving; document.body.classList.add('travel'); if(from) fly(from, 1100);
  setTimeout(() => { if(id !== moving) return; settle(to); then(); requestAnimationFrame(() => document.body.classList.remove('travel')); }, reduce ? 0 : from ? 1000 : 480);
}
const enter = (i, push = true) => { const to = LANDS[STORIES[i].inside]; here = -1; document.body.classList.remove('near'); travel(to, () => aim(i, true), () => { const a = aim(-1); Object.assign(cam, STORIES.length ? aim(0, true) : { x: a.x, y: a.y, s: a.s*1.5 }); show(-1, push); fly(() => look >= 0 ? peek(look) : aim(-1), 2400); }); };
const leave = (push = true) => { const was = area, to = area.up; travel(to, null, () => { const i = Math.max(0, STORIES.findIndex(p => p.inside === was.id)); Object.assign(cam, aim(i, true)); show(-1, push); if(W < 760) look = i; fly(() => look >= 0 ? peek(look) : aim(-1), 2200); }); };
$('up').onclick = () => leave();
const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.2 13 8l-9 5.8z" fill="currentColor"/></svg>';
function show(i, push = true){
  const near = here; here = i; if(i < 0 && near >= 0 && W < 760) $('reel').children[near].scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' }); document.body.classList.toggle('near', i >= 0);
  if(i >= 0){ const p = STORIES[i]; $('card').innerHTML = `${p.n ? `<span class="book">${words().of(p, p.n)}</span>` : ''}<h2>${nameTag(p)}</h2><p>${p.about}</p>${made(p) ? `<button type="button" id="watch">${PLAY}${p.inside ? 'Start' : words().watch}</button>` : `<p class="note">${words().later}</p>`}`; if(made(p)) $('watch').onclick = () => p.inside ? enter(i) : watch(i); $('prev').hidden = $('nextp').hidden = STORIES.length < 2; }
  $('map').setAttribute('aria-label', i >= 0 ? `${STORIES[i].name}, its place on the map` : books() ? area.about : 'An animated land with a river, mountains and the sea, where each kind of story has its place'.slice(0, area === HOME ? 999 : 0) || `An animated world: ${area.title}. ${area.sub}`);
  look = i < 0 && W < 760 && STORIES.length ? Math.max(0, near) : -1; fly(() => i < 0 && look >= 0 ? peek(look) : aim(i), 1700); if(push) route(books() ? area.id + '/' + (i >= 0 ? STORIES[i].id : 'map') : i >= 0 ? STORIES[i].id : area.id);
}
function route(h){ if(location.hash.slice(1) !== h) try { history.pushState(null, '', h ? '#' + h : location.pathname + location.search); } catch { location.hash = h; } }
function watch(i, push = true){
  if(open) return; const p = STORIES[i]; here = i; document.body.classList.add('near', 'film'); fly(() => aim(i, true), 1500); if(push) route((books() ? area.id + '/' : '') + p.id + '-film');
  const f = document.createElement('iframe'); f.title = p.en || p.name; f.allow = 'fullscreen'; f.src = p.src || p.id + '/index.html'; $('theatre').replaceChildren(f);
  open = { i, t: performance.now(), shown: false };
}
function reveal(){ const o = open; if(!o) return; setTimeout(() => { if(open !== o) return; $('theatre').classList.add('on'); $('theatre').firstChild.focus(); setTimeout(() => { if(open === o) o.shown = true; }, 900); }, Math.max(0, 1150 - (performance.now() - o.t))); }
const tongue = () => { try { return localStorage.getItem('bible-lang') || 'en'; } catch { return 'en'; } };
function close(push = true){ if(!open) return; let i = open.i; if(area.speak && area.lang !== tongue()){ area.speak(tongue()); furnish(); } if(area.follow) try { const at = $('theatre').firstChild.contentWindow.location, b = +new URLSearchParams(at.search).get('book') || 1; if(!at.pathname.endsWith('kavita.html') && STORIES[b - 1]) i = b - 1; } catch {} /* the viewer may have gone on to another book */ open = null; last = 0; Object.assign(cam, aim(i, true)); document.body.classList.remove('film'); $('theatre').classList.remove('on'); setTimeout(() => { if(!open) $('theatre').replaceChildren(); }, 800); show(i, push); setTimeout(() => $('watch')?.focus({ preventScroll: true }), 60); }
addEventListener('message', e => { const f = $('theatre').firstChild; if(!f || e.source !== f.contentWindow) return; if(e.data?.film === 'ready') reveal(); if(e.data?.film === 'close') close(); });

const choose = i => area === HOME ? enter(i) : show(i); // at home a place opens its world at once
const pick = e => e.target.closest('[data-i]');
$('reel').onclick = $('pins').onclick = e => { const b = pick(e); if(b) choose(+b.dataset.i); };
$('reel').onpointerover = e => { const b = pick(e); if(b && e.pointerType === 'mouse' && !roam) look = +b.dataset.i; }; $('reel').onpointerleave = () => { look = -1; };
$('reel').addEventListener('focusin', e => { const b = pick(e); if(b && b.matches(':focus-visible')){ look = +b.dataset.i; lead(); } });
let swipe = 0, turned = false; const lead = () => { if(roam) fly(() => here < 0 && look >= 0 ? peek(look) : aim(here), 1000); }; ['pointerdown', 'wheel'].forEach(k => $('reel').addEventListener(k, () => { turned = true; }, { passive: true })); // the row leads the map again once it is moved by hand
 $('reel').addEventListener('scroll', () => { clearTimeout(swipe); swipe = setTimeout(() => { const r = $('reel').getBoundingClientRect(), mid = r.left + r.width/2; let best = 0, d = 1e9; [...$('reel').children].forEach((b, i) => { const q = b.getBoundingClientRect(), e = Math.abs(q.left + q.width/2 - mid); if(e < d){ d = e; best = i; } }); look = STORIES.length ? best : -1; if(turned) lead(); turned = false; }, 90); }, { passive: true });
const turn = d => STORIES.length && area !== HOME && show((here + d + STORIES.length) % STORIES.length);
$('prev').onclick = () => turn(-1); $('nextp').onclick = () => turn(1); $('back').onclick = () => show(-1); $('whole').onclick = () => fly(() => look >= 0 ? peek(look) : aim(-1), 1200);
function motion(on){ still = !on; dirty = true; $('pause').querySelector('path').setAttribute('d', on ? 'M4 2.5h3v11H4zM9 2.5h3v11H9z' : 'M4 2.2 13 8l-9 5.8z'); $('pause').querySelector('span').textContent = on ? 'Pause' : 'Play'; }
$('pause').onclick = () => motion(still);
addEventListener('keydown', e => { if(open || area === HOME) return; if(e.key === 'ArrowRight') here < 0 ? STORIES.length && show(0) : turn(1); else if(e.key === 'ArrowLeft') here < 0 ? STORIES.length && show(STORIES.length - 1) : turn(-1); else if(e.key === 'Escape'){ if(here >= 0) show(-1); else if(area !== HOME) leave(); } });
addEventListener('pointermove', e => { if(e.pointerType === 'mouse') mouse = { x: e.clientX/W*2 - 1, y: e.clientY/H*2 - 1 }; });
addEventListener('resize', () => { size(); if(roam && !hands.size){ roam.s = Math.max(cam.s, wide()); grip(W/2, H/2); } });
/* where the viewer last was in a story that is now a map of books: counted from 0, or -1 */
const lastBook = id => { try { return JSON.parse(localStorage.getItem('chitrakatha-place:' + id)).last[0] ?? -1; } catch { return -1; } };
function follow(){ // an address names a land, or a story inside one
  if(location.hash === '#ramayana-film') try { history.replaceState(null, '', `#ramayana/${Math.max(0, lastBook('ramayana')) + 1}-film`); } catch {} // the address from before the Ramayana had a map
  const [a, b] = location.hash.slice(1).split('/'), h = b || a, film = h.endsWith('-film'), id = h.replace('-film', ''), to = b ? LANDS[a] || HOME : Object.values(LANDS).find(l => !BOOKMAPS.includes(l) && (l.id === id || l.PLACES.some(p => p.id === id))) || HOME;
  const go = () => { const i = to === HOME ? -1 : STORIES.findIndex(p => p.id === id); if(film && i >= 0 && STORIES[i].film && !STORIES[i].inside){ if(!open) watch(i, false); } else if(open) close(false); else if(i !== here) show(i, false); };
  if(area === to) return go(); if(open) close(false); travel(to, null, () => { Object.assign(cam, aim(-1)); go(); }); }
addEventListener('popstate', follow); addEventListener('hashchange', follow);

furnish(); size(); Object.assign(cam, aim(-1)); motion(!reduce); if(W < 760) look = 0; if(location.hash) follow(); requestAnimationFrame(frame);
window.mapState = () => ({ area: area.id, here, look, still, roam: !!roam, wide: wide(), edges: edges(cam.s), open: !!open, cam: { ...cam }, clock });
}
