/* Shared drawing kit for the map: painting helpers and the people and places from the four films,
   so the map shows the same characters as the stories. Draws on the global canvas context `c`. */
// plain script: names below are shared with world.js
let c = null, VX0 = 0, VX1 = 1600, VY0 = 0, VY1 = 900;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
const seg = (k, a, b) => clamp((k - a) / (b - a));
const bell = (k, a, b, f = .15) => Math.min(seg(k, a, a + (b - a) * f), 1 - seg(k, b - (b - a) * f, b)); // 0→1→0 window
function rng(seed){ let a = Math.imul(seed + 1, 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let q = Math.imul(a ^ (a >>> 15), 1 | a); q = (q + Math.imul(q ^ (q >>> 7), 61 | q)) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; }; }
const TAU = Math.PI * 2;
function vgrad(stops, y0 = VY0, y1 = VY1){ const g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
const clear = col => col[0] === '#' ? col.slice(0, 7) + '00' : col.replace(/,[^,]*\)$/, ',0)'); // light must fade to itself, not to black
function glow(x, y, r, col, a = 1){ if(r <= 0 || a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, clear(col)); c.save(); c.globalAlpha *= a; c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.restore(); }
function mix(a, b, k){ const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], k))).join(',')})`; }
function contact(x, y, w, a = .26){ c.save(); c.translate(x, y); c.scale(1, .16); const g = c.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(40,24,30,${a})`); g.addColorStop(1, 'rgba(40,24,30,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, w, 0, TAU); c.fill(); c.restore(); } // where feet meet ground
function leaf(){ c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-12, -4, -14, -20, -2, -24); c.lineTo(0, -34); c.lineTo(2, -24); c.bezierCurveTo(14, -20, 12, -4, 0, 0); c.fill(); } // peepal: heart with a drip tip
const SKIN = '#C98B5E', KRISHNA = '#3B5FB4', GOLD = '#E3B04B', MAROON = '#7C2333', PITAMBAR = '#F2B632';
const PUFF = []; function puffArt(v){ if(PUFF[v]) return PUFF[v]; const q = document.createElement('canvas'); q.width = 520; q.height = 240; const g = q.getContext('2d'), R = rng(97 + v*31);
  const blob = (x, y, r, col, a) => { const k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, `rgba(${col},${a})`); k.addColorStop(.55, `rgba(${col},${a*.55})`); k.addColorStop(1, `rgba(${col},0)`); g.fillStyle = k; g.fillRect(x - r, y - r, r*2, r*2); };
  const P = Array.from({ length: 46 }, () => { const u = R()*2 - 1, up = R(); return [260 + u*185, 158 - up*(1 - u*u)*88, 22 + (1 - Math.abs(u))*30*R() + 10]; });
  P.forEach(([x, y, r]) => blob(x, y + 13, r*1.25, '190,196,224', .34)); P.forEach(([x, y, r]) => blob(x + 5, y - 7, r, '255,255,255', .6));
  g.globalCompositeOperation = 'destination-out'; const f = g.createLinearGradient(0, 150, 0, 208); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(1, '#000'); g.fillStyle = f; g.fillRect(0, 150, 520, 90); return (PUFF[v] = q); }
function puff(x, y, w, v = 0, a = .9){ const g0 = c.globalAlpha; c.globalAlpha = g0*a; c.drawImage(puffArt(v % 4), x - w/2, y - w*.26, w, w*.46); c.globalAlpha = g0; }
function makeTree(seed, x, y, dir, len, w, depth, spread, leafEvery){
  const r = rng(seed), segs = [], leaves = [];
  const grow = (x, y, a, len, w, d) => { const x2 = x + Math.cos(a)*len, y2 = y + Math.sin(a)*len; segs.push([x, y, x2, y2, w]);
    if(leafEvery && d <= (leafEvery > 3 ? 3 : 2)) for(let i=0;i<leafEvery;i++) leaves.push([x2 + (r() - .5)*40, y2 + (r() - .5)*40, r()*TAU, .7 + r()*.6, r()]);
    if(d === 0) return; const n = 2 + (r() < .35 ? 1 : 0);
    for(let i=0;i<n;i++) grow(x2, y2, a + (i - (n - 1)/2)*spread + (r() - .5)*.4, len*(.7 + r()*.12), Math.max(1, w*.68), d - 1); };
  grow(x, y, dir, len, w, depth); return { segs, leaves };
}
function drawTree(T, col, leafCols, t){ c.strokeStyle = col; c.lineCap = 'round'; for(const [x1, y1, x2, y2, w] of T.segs){ c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  if(leafCols) for(const [x, y, a, s, r] of T.leaves){ c.save(); c.translate(x, y); c.rotate(a + Math.sin(t*1.6 + r*20)*.22); c.scale(s*.8, s*.8); c.fillStyle = leafCols[(r*leafCols.length)|0]; leaf(); c.restore(); } }
function crown(x, y, s, feather){
  c.fillStyle = GOLD; c.beginPath(); c.moveTo(x - 11*s, y); c.lineTo(x - 9*s, y - 16*s); c.lineTo(x - 4*s, y - 10*s); c.lineTo(x, y - 24*s); c.lineTo(x + 4*s, y - 10*s); c.lineTo(x + 9*s, y - 16*s); c.lineTo(x + 11*s, y); c.closePath(); c.fill();
  if(feather){ // peacock feather
    c.save(); c.translate(x + 6*s, y - 18*s); c.rotate(.5);
    c.fillStyle = '#2E8B6E'; c.beginPath(); c.ellipse(0, -14*s, 6*s, 15*s, 0, 0, TAU); c.fill();
    c.fillStyle = '#1F4FA8'; c.beginPath(); c.ellipse(0, -18*s, 3.4*s, 5*s, 0, 0, TAU); c.fill();
    c.fillStyle = '#E8C547'; c.beginPath(); c.arc(0, -18*s, 1.6*s, 0, TAU); c.fill();
    c.restore();
  }
}
function krishna(x, y, s, o = {}){
  const t = o.t || 0;
  if(o.halo) glow(x, y - 80*s, 120*s*o.halo, 'rgba(255,214,120,.55)', 1);
  c.fillStyle = PITAMBAR; c.beginPath(); c.moveTo(x - 15*s, y - 58*s); c.lineTo(x + 15*s, y - 58*s); c.lineTo(x + 19*s, y); c.lineTo(x - 19*s, y); c.closePath(); c.fill();
  c.fillStyle = KRISHNA; c.beginPath(); c.moveTo(x - 13*s, y - 90*s); c.lineTo(x + 13*s, y - 90*s); c.lineTo(x + 15*s, y - 56*s); c.lineTo(x - 15*s, y - 56*s); c.closePath(); c.fill();
  c.fillStyle = '#E8862E'; for(let i=0;i<7;i++){ c.beginPath(); c.arc(x - 9*s + i*3*s, y - 84*s + Math.sin(i/6*Math.PI)*12*s, 2.2*s, 0, TAU); c.fill(); } // garland
  c.strokeStyle = KRISHNA; c.lineCap = 'round'; c.lineWidth = 7*s;
  const reach = o.reins === false ? 0 : 1;
  c.beginPath(); c.moveTo(x + 8*s, y - 84*s); c.lineTo(x + 26*s, y - 66*s); c.lineTo(x + (34 + 8*reach)*s, y - 70*s); c.stroke(); // rein arm
  c.beginPath(); c.moveTo(x - 6*s, y - 84*s); c.lineTo(x - 2*s, y - 62*s + Math.sin(t*2)*2*s); c.stroke();
  c.fillStyle = KRISHNA; c.beginPath(); c.arc(x + 2*s, y - 103*s, 13*s, 0, TAU); c.fill();
  c.fillStyle = '#1A1630'; c.beginPath(); c.arc(x - 6*s, y - 101*s, 9*s, Math.PI*.6, Math.PI*1.5); c.fill(); // hair
  c.fillStyle = '#F4F1EA'; c.beginPath(); c.ellipse(x + 9*s, y - 105*s, 2.6*s, 1.8*s, 0, 0, TAU); c.fill(); c.fillStyle = '#1A1218'; c.beginPath(); c.arc(x + 10*s, y - 105*s, 1.2*s, 0, TAU); c.fill(); // eye
  c.strokeStyle = '#F4F1EA'; c.lineWidth = 1.2*s; c.beginPath(); c.moveTo(x + 13*s, y - 115*s); c.lineTo(x + 13*s, y - 109*s); c.stroke(); // tilak
  c.fillStyle = GOLD; c.beginPath(); c.arc(x - 3*s, y - 95*s, 2.4*s, 0, TAU); c.fill(); // earring
  crown(x + 1*s, y - 113*s, s, true);
}
function arjuna(x, y, s, o = {}){
  const t = o.t || 0, pose = o.pose || 'stand';
  const jit = pose === 'tremble' ? Math.sin(t*40)*1.2*s : 0;
  x += jit;
  let hy = 0, lean = 0;
  if(pose === 'slump'){ hy = 38*s; lean = .45; }
  if(pose === 'kneel'){ hy = 30*s; lean = .25; }
  const ky = o.kneelK ?? 1; // blend for rising
  if(pose === 'rise'){ hy = 30*s*(1 - ky); lean = .25*(1 - ky); }
  c.save(); c.translate(x, y);
  // legs / lower cloth
  c.fillStyle = '#E9DCC2'; c.beginPath();
  if(pose === 'slump' || pose === 'kneel'){ c.moveTo(-16*s, -30*s); c.lineTo(20*s, -24*s); c.lineTo(24*s, 0); c.lineTo(-18*s, 0); }
  else { c.moveTo(-14*s, -58*s + hy); c.lineTo(14*s, -58*s + hy); c.lineTo(16*s, 0); c.lineTo(-16*s, 0); }
  c.closePath(); c.fill();
  c.translate(0, -58*s + hy); c.rotate(lean);
  // armour torso
  c.fillStyle = MAROON; c.beginPath(); c.moveTo(-15*s, -36*s); c.lineTo(15*s, -36*s); c.lineTo(13*s, 2*s); c.lineTo(-13*s, 2*s); c.closePath(); c.fill();
  c.fillStyle = GOLD; c.fillRect(-15*s, -36*s, 30*s, 4*s); c.fillRect(-13*s, -6*s, 26*s, 3*s);
  // arms
  c.strokeStyle = SKIN; c.lineCap = 'round'; c.lineWidth = 7*s;
  if(pose === 'kneel'){ c.beginPath(); c.moveTo(6*s, -30*s); c.lineTo(22*s, -22*s); c.lineTo(30*s, -34*s); c.stroke(); c.beginPath(); c.moveTo(-4*s, -30*s); c.lineTo(16*s, -18*s); c.lineTo(28*s, -32*s); c.stroke(); }
  else if(pose === 'slump'){ c.beginPath(); c.moveTo(6*s, -30*s); c.lineTo(18*s, -10*s); c.lineTo(26*s, 4*s); c.stroke(); c.beginPath(); c.moveTo(-6*s, -30*s); c.lineTo(4*s, -8*s); c.stroke(); }
  else { const up = o.bow === 'up' ? 1 : 0; c.beginPath(); c.moveTo(8*s, -30*s); c.lineTo(22*s, -18*s - up*30*s); c.lineTo(30*s, -26*s - up*46*s); c.stroke(); c.beginPath(); c.moveTo(-6*s, -30*s); c.lineTo(-10*s, -8*s); c.stroke(); }
  // head
  const bowHead = pose === 'slump' ? .35 : pose === 'kneel' ? .2 : 0;
  c.save(); c.translate(2*s, -44*s); c.rotate(bowHead);
  c.fillStyle = SKIN; c.beginPath(); c.arc(0, -8*s, 12*s, 0, TAU); c.fill();
  c.fillStyle = '#1A1218'; c.beginPath(); c.arc(-5*s, -7*s, 9*s, Math.PI*.55, Math.PI*1.5); c.fill();
  c.fillStyle = '#1A1218'; c.beginPath(); c.arc(6*s, -9*s, 1.4*s, 0, TAU); c.fill();
  crown(0, -18*s, .9*s, false);
  c.restore();
  // the Gandiva in hand
  if(o.bow === 'hand' || o.bow === 'up'){
    const bx = 32*s, by = o.bow === 'up' ? -74*s : -26*s;
    c.save(); c.translate(bx, by); c.rotate(o.bowRot || 0);
    c.strokeStyle = '#6B3B1E'; c.lineWidth = 5*s; c.beginPath(); c.moveTo(0, -70*s); c.quadraticCurveTo(26*s, 0, 0, 70*s); c.stroke();
    c.strokeStyle = GOLD; c.lineWidth = 2*s; c.beginPath(); c.moveTo(0, -70*s); c.quadraticCurveTo(26*s, 0, 0, 70*s); c.stroke();
    c.strokeStyle = 'rgba(255,244,222,.8)'; c.lineWidth = 1*s; c.beginPath(); c.moveTo(0, -70*s); c.lineTo(0, 70*s); c.stroke();
    c.restore();
  }
  c.restore();
}
function horse(x, y, s, ph, shade = '#F4F1EA', still = false){
  const b = still ? 0 : Math.sin(ph*2)*3*s;
  c.save(); c.translate(x, y - b);
  const leg = (lx, a1, a2, front) => { c.save(); c.translate(lx*s, -62*s); c.rotate(a1); c.strokeStyle = shade; c.lineWidth = 7*s; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 30*s); c.stroke(); c.translate(0, 30*s); c.rotate(a2); c.lineWidth = 5*s; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 30*s); c.stroke(); c.fillStyle = '#3A2E2A'; c.fillRect(-3*s, 28*s, 6*s, 4*s); c.restore(); };
  const sw = still ? 0 : 1;
  leg(-38, Math.sin(ph)*.6*sw, Math.max(0, Math.sin(ph + 1))*.9*sw);
  leg(-28, Math.sin(ph + .6)*.6*sw, Math.max(0, Math.sin(ph + 1.6))*.9*sw);
  leg(30, Math.sin(ph + Math.PI)*.7*sw, -Math.max(0, Math.sin(ph + Math.PI + 1))*.9*sw);
  leg(40, Math.sin(ph + Math.PI + .6)*.7*sw, -Math.max(0, Math.sin(ph + Math.PI + 1.6))*.9*sw);
  c.fillStyle = shade;
  c.beginPath(); c.ellipse(0, -74*s, 52*s, 22*s, 0, 0, TAU); c.fill(); // body
  c.beginPath(); c.moveTo(30*s, -88*s); c.lineTo(58*s, -132*s); c.lineTo(74*s, -126*s); c.lineTo(52*s, -72*s); c.closePath(); c.fill(); // neck
  c.save(); c.translate(70*s, -128*s); c.rotate(.55); c.beginPath(); c.ellipse(10*s, 0, 22*s, 9*s, 0, 0, TAU); c.fill(); c.restore(); // head
  c.beginPath(); c.moveTo(60*s, -140*s); c.lineTo(62*s, -152*s); c.lineTo(67*s, -140*s); c.fill(); // ear
  c.strokeStyle = '#D9CFC0'; c.lineWidth = 3*s; c.beginPath(); for(let i=0;i<6;i++){ c.moveTo(34*s + i*5*s, -92*s - i*8*s); c.lineTo(28*s + i*5*s + Math.sin(ph + i)*3*s, -86*s - i*8*s); } c.stroke(); // mane
  c.strokeStyle = shade; c.lineWidth = 6*s; c.beginPath(); c.moveTo(-50*s, -78*s); c.quadraticCurveTo(-74*s, -70*s + Math.sin(ph)*6*s, -70*s, -46*s); c.stroke(); // tail
  c.fillStyle = 'rgba(60,40,30,.13)'; c.beginPath(); c.ellipse(-2*s, -62*s, 46*s, 9*s, 0, 0, TAU); c.fill(); // belly shade
  c.fillStyle = 'rgba(60,40,30,.18)'; c.save(); c.translate(70*s, -128*s); c.rotate(.55); c.beginPath(); c.ellipse(26*s, 0, 7*s, 7.5*s, 0, 0, TAU); c.fill(); c.restore(); // muzzle
  c.strokeStyle = shade; c.lineWidth = 4*s; c.beginPath(); c.moveTo(-50*s, -80*s); c.quadraticCurveTo(-80*s, -64*s + Math.sin(ph + .5)*7*s, -78*s, -40*s); c.stroke();
  c.fillStyle = '#9E2A2B'; c.beginPath(); c.moveTo(-26*s, -96*s); c.lineTo(10*s, -96*s); c.lineTo(14*s, -64*s); c.lineTo(-30*s, -64*s); c.closePath(); c.fill(); // saddle cloth
  c.fillStyle = GOLD; c.fillRect(-30*s, -67*s, 44*s, 3*s); c.fillRect(-26*s, -96*s, 36*s, 2.5*s);
  c.strokeStyle = '#7C2333'; c.lineWidth = 2*s; c.beginPath(); c.moveTo(62*s, -134*s); c.lineTo(88*s, -118*s); c.moveTo(62*s, -134*s); c.lineTo(66*s, -112*s); c.stroke(); // bridle
  c.save(); c.translate(63*s, -150*s); c.rotate(-.35 + Math.sin(ph*2)*.12*(still ? 0 : 1)); c.fillStyle = '#C0392B'; c.beginPath(); c.ellipse(0, -10*s, 4*s, 12*s, 0, 0, TAU); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(0, 1*s, 2.6*s, 0, TAU); c.fill(); c.restore(); // plume
  c.fillStyle = '#2A1E1A'; c.beginPath(); c.arc(80*s, -126*s, 2*s, 0, TAU); c.fill(); // eye
  c.restore();
}
function chariot(x, y, s, o = {}){
  const t = o.t || 0, ph = o.gallop ?? t*9, wa = o.wheel ?? 0, still = !!o.still;
  // horses (behind first)
  const hs = [['#E7E2D8', 300, -6], ['#F4F1EA', 330, 4], ['#DCD6CA', 360, -10], ['#FBF8F2', 390, 6]];
  if(o.horses !== false) hs.forEach(([col, hx, dy], i) => horse(x + hx*s, y + dy*s, .95*s, ph + i*.7, col, still));
  // pole + yoke
  c.strokeStyle = '#6B3B1E'; c.lineWidth = 6*s; c.beginPath(); c.moveTo(x + 40*s, y - 78*s); c.lineTo(x + 330*s, y - 120*s); c.stroke();
  // reins
  c.strokeStyle = 'rgba(70,40,20,.9)'; c.lineWidth = 1.5*s; c.beginPath(); for(let i=0;i<4;i++){ c.moveTo(x + 60*s, y - 172*s); c.quadraticCurveTo(x + 200*s, y - 150*s + Math.sin(t*3 + i)*3*s, x + (370 + i*30)*s, y - 132*s); } c.stroke();
  // flag of Hanuman
  c.strokeStyle = '#4A2A14'; c.lineWidth = 4*s; c.beginPath(); c.moveTo(x - 150*s, y - 96*s); c.lineTo(x - 150*s, y - 390*s); c.stroke();
  c.save(); c.translate(x - 150*s, y - 388*s);
  c.fillStyle = '#E8862E'; c.beginPath(); c.moveTo(0, 0);
  const fl = o.flagStill ? 0 : 1;
  for(let i=0;i<=10;i++){ const fx = i*9*s; c.lineTo(fx, Math.sin(t*5 - i*.7)*4*s*fl*(i/10)); }
  for(let i=10;i>=0;i--){ const fx = i*9*s; c.lineTo(fx, 54*s + Math.sin(t*5 - i*.7)*4*s*fl*(i/10)); }
  c.closePath(); c.fill();
  c.fillStyle = '#7C2333'; c.beginPath(); c.arc(44*s, 22*s, 8*s, 0, TAU); c.fill(); c.beginPath(); c.ellipse(44*s, 36*s, 10*s, 7*s, 0, 0, TAU); c.fill();
  c.strokeStyle = '#7C2333'; c.lineWidth = 3*s; c.beginPath(); c.moveTo(34*s, 36*s); c.quadraticCurveTo(20*s, 30*s, 26*s, 14*s); c.stroke(); // Hanuman: head, body, tail
  c.restore();
  // riders stand on the floor
  krishna(x + 22*s, y - 96*s, s, { t, halo: o.halo || 0 });
  arjuna(x - 92*s, y - 96*s, s, { t, pose: o.pose || 'stand', bow: o.bow ?? 'hand', kneelK: o.kneelK, bowRot: o.bowRot });
  // body
  c.fillStyle = '#B9832F'; c.beginPath(); c.moveTo(x - 170*s, y - 96*s); c.lineTo(x + 46*s, y - 96*s); c.quadraticCurveTo(x + 66*s, y - 120*s, x + 54*s, y - 158*s); c.lineTo(x + 40*s, y - 150*s); c.quadraticCurveTo(x + 44*s, y - 126*s, x + 30*s, y - 116*s); c.lineTo(x - 166*s, y - 120*s); c.closePath(); c.fill();
  c.fillStyle = GOLD; c.fillRect(x - 170*s, y - 104*s, 216*s, 6*s);
  c.fillStyle = '#8E2B2B'; for(let i=0;i<8;i++) c.fillRect(x - 160*s + i*26*s, y - 116*s, 12*s, 8*s);
  c.strokeStyle = 'rgba(90,52,24,.35)'; c.lineWidth = 1*s; c.beginPath(); for(let i=0;i<3;i++){ c.moveTo(x - 166*s, y - 100*s + i*3*s); c.lineTo(x + 40*s, y - 100*s + i*3*s); } c.stroke(); // grain
  c.fillStyle = GOLD; [-120, -20].forEach(dx => { c.beginPath(); for(let j=0;j<8;j++){ const a = j*TAU/8; c.ellipse(x + dx*s + Math.cos(a)*4*s, y - 112*s + Math.sin(a)*2*s, 3*s, 1.6*s, a, 0, TAU); } c.fill(); }); // lotus medallions
  c.beginPath(); c.arc(x + 54*s, y - 158*s, 5*s, 0, TAU); c.fill(); // prow finial
  if(o.bow === 'floor'){ c.save(); c.translate(x - 60*s, y - 104*s); c.rotate(Math.PI/2 + .04); c.strokeStyle = '#6B3B1E'; c.lineWidth = 5*s; c.beginPath(); c.moveTo(0, -70*s); c.quadraticCurveTo(20*s, 0, 0, 70*s); c.stroke(); c.restore(); }
  // wheel
  const wx = x - 70*s, wy = y - 56*s, R = 56*s;
  c.strokeStyle = '#5A3418'; c.lineWidth = 7*s; c.beginPath(); c.arc(wx, wy, R, 0, TAU); c.stroke();
  c.strokeStyle = GOLD; c.lineWidth = 2.5*s; c.beginPath(); c.arc(wx, wy, R - 5*s, 0, TAU); c.stroke();
  c.strokeStyle = '#6B3B1E'; c.lineWidth = 3*s; c.beginPath(); for(let i=0;i<12;i++){ const a = wa + i*TAU/12; c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a)*(R - 6*s), wy + Math.sin(a)*(R - 6*s)); } c.stroke();
  c.strokeStyle = '#3E2410'; c.lineWidth = 2*s; c.beginPath(); c.arc(wx, wy, R + 3*s, 0, TAU); c.stroke();
  c.fillStyle = GOLD; c.beginPath(); c.arc(wx, wy, 9*s, 0, TAU); c.fill(); c.fillStyle = '#8E2B2B'; c.beginPath(); c.arc(wx, wy, 4*s, 0, TAU); c.fill();
}
function army(side, t, o = {}){
  // side: -1 = left (Pandavas), 1 = right (Kauravas). Rows from far (small) to near (large).
  const r = rng(side > 0 ? 91 : 37), frozen = !!o.frozen, tt = frozen ? (o.freezeT || 0) : t;
  const x0 = side < 0 ? VX0 - 40 : (o.gap ? 800 + o.gap : 980), x1 = side < 0 ? (o.gap ? 800 - o.gap : 620) : VX1 + 40;
  const col = o.col || (side < 0 ? '#2B1C25' : '#251923'), rows = o.rows || 5;
  for(let row=0; row<rows; row++){
    const k = row/(rows - 1), y = lerp(o.top || 540, o.bottom || 690, k), s = lerp(.35, .95, k)*(o.scale || 1), step = 26*s, rc = mix(o.haze || '#7A4E56', col, .25 + .75*k);
    for(let x = x0 + r()*step; x < x1; x += step*(0.7 + r()*0.6)){
      const kind = r(), bob = frozen ? 0 : Math.sin(tt*2 + x*.05)*1.2*s;
      c.fillStyle = rc;
      if(kind < .08){ // elephant with howdah
        c.beginPath(); c.ellipse(x, y - 30*s, 34*s, 22*s, 0, 0, TAU); c.fill(); c.fillRect(x - 26*s, y - 18*s, 10*s, 18*s); c.fillRect(x + 16*s, y - 18*s, 10*s, 18*s);
        c.beginPath(); c.ellipse(x + side*-30*s, y - 32*s, 12*s, 14*s, 0, 0, TAU); c.fill(); c.fillRect(x - 14*s, y - 66*s, 28*s, 16*s);
        x += 30*s;
      } else if(kind < .16){ // chariot
        c.fillRect(x - 18*s, y - 34*s, 30*s, 16*s); c.beginPath(); c.arc(x - 6*s, y - 14*s, 14*s, 0, TAU); c.fill(); c.fillRect(x - 10*s, y - 58*s, 8*s, 26*s);
      } else { // foot soldier with spear and shield
        c.fillRect(x - 4*s, y - 34*s + bob, 8*s, 34*s); c.beginPath(); c.arc(x, y - 40*s + bob, 6*s, 0, TAU); c.fill();
        c.fillRect(x + 6*s, y - 70*s + bob, 2*s, 66*s); if(kind > .7){ c.beginPath(); c.arc(x - 6*s, y - 20*s + bob, 8*s, 0, TAU); c.fill(); }
      }
      if(kind > .93){ // banner
        const fc = ['#C0392B','#E8862E','#E3B04B','#2E6DA4','#ECE6D8'][Math.floor(r()*5)];
        c.fillStyle = '#3A2A20'; c.fillRect(x, y - 110*s, 2.5*s, 80*s);
        c.fillStyle = fc; c.beginPath(); c.moveTo(x + 2*s, y - 110*s);
        for(let i=0;i<=6;i++) c.lineTo(x + 2*s + side*-i*6*s, y - 110*s + Math.sin(tt*4 - i)*3*s*(frozen ? 0 : 1)*(i/6));
        c.lineTo(x + 2*s + side*-36*s, y - 96*s); c.lineTo(x + 2*s, y - 92*s); c.closePath(); c.fill();
      }
    }
  }
}
function beast(kind, t){
  c.lineCap = 'round'; c.lineJoin = 'round';
  if(kind === 'goat'){
    c.strokeStyle = '#5A3E28'; c.lineWidth = 5; c.beginPath(); c.moveTo(20, 4); c.lineTo(18, 24); c.moveTo(26, 4); c.lineTo(24, 24); c.moveTo(-20, 4); c.lineTo(-6, 22); c.moveTo(-26, 4); c.lineTo(-10, 24); c.stroke(); // legs, held
    c.fillStyle = '#7A5A3C'; c.beginPath(); c.ellipse(0, 0, 34, 15, 0, 0, TAU); c.fill(); c.fillStyle = '#F2ECE0'; c.beginPath(); c.ellipse(-8, -4, 12, 8, .3, 0, TAU); c.fill();
    c.fillStyle = '#7A5A3C'; c.beginPath(); c.moveTo(-32, -6); c.lineTo(-40, -16 + Math.sin(t*6)*3); c.lineTo(-34, -2); c.fill(); // tail
    c.save(); c.translate(36, -6); c.rotate(.5 + Math.sin(t*2)*.08); c.fillStyle = '#6A4A30'; c.beginPath(); c.ellipse(8, 0, 13, 8, 0, 0, TAU); c.fill();
    c.strokeStyle = '#3A2A1A'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(-8, -18, -16, -12); c.stroke(); // horn
    c.fillStyle = '#5A3E28'; c.beginPath(); c.ellipse(0, 4, 4, 9, .4, 0, TAU); c.fill(); // ear
    c.fillStyle = '#E8E0D0'; c.beginPath(); c.moveTo(16, 6); c.lineTo(14, 16); c.lineTo(20, 6); c.fill(); // beard
    c.fillStyle = '#1A1210'; c.beginPath(); c.arc(8, -3, 1.6, 0, TAU); c.fill(); c.restore();
    c.fillStyle = '#C0392B'; c.beginPath(); c.arc(30, 2, 3, 0, TAU); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(30, 8, 3.2, 0, TAU); c.fill(); // red tika string and the little bell
  }
  if(kind === 'dog'){
    c.strokeStyle = '#8A6A3A'; c.lineWidth = 5; c.beginPath(); c.moveTo(20, 4); c.lineTo(18, 24); c.moveTo(26, 4); c.lineTo(24, 24); c.moveTo(-20, 4); c.lineTo(-6, 22); c.moveTo(-26, 4); c.lineTo(-10, 24); c.stroke();
    c.fillStyle = '#B08850'; c.beginPath(); c.ellipse(0, 0, 32, 13, 0, 0, TAU); c.fill();
    c.strokeStyle = '#B08850'; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, -4); c.quadraticCurveTo(-46, -26, -30, -28 + Math.sin(t*14)*4); c.stroke(); // curled tail, wagging
    c.save(); c.translate(34, -8); c.rotate(.2); c.fillStyle = '#B08850'; c.beginPath(); c.ellipse(6, 0, 12, 10, 0, 0, TAU); c.ellipse(18, 4, 9, 6, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(-2, -6); c.lineTo(2, -20); c.lineTo(8, -8); c.fill(); // pricked ear
    c.fillStyle = '#1A1210'; c.beginPath(); c.arc(26, 3, 2.4, 0, TAU); c.fill(); c.beginPath(); c.arc(8, -2, 1.8, 0, TAU); c.fill();
    c.fillStyle = '#E86A7A'; c.beginPath(); c.ellipse(20, 12 + Math.sin(t*10)*1.5, 3, 6, 0, 0, TAU); c.fill(); c.restore(); // tongue
  }
  if(kind === 'calf'){
    c.strokeStyle = '#B8A890'; c.lineWidth = 6; c.beginPath(); c.moveTo(20, 4); c.lineTo(22, 28); c.moveTo(26, 4); c.lineTo(28, 28); c.moveTo(-20, 4); c.lineTo(-8, 26); c.moveTo(-26, 4); c.lineTo(-12, 28); c.stroke();
    c.fillStyle = '#D8C8B0'; c.beginPath(); c.ellipse(0, 0, 36, 17, 0, 0, TAU); c.fill(); c.fillStyle = '#8A6A4A'; c.beginPath(); c.ellipse(10, -4, 10, 7, 0, 0, TAU); c.ellipse(-16, 2, 8, 6, 0, 0, TAU); c.fill();
    c.save(); c.translate(38, 0); c.rotate(1.2); c.fillStyle = '#D8C8B0'; c.beginPath(); c.ellipse(10, 0, 15, 10, 0, 0, TAU); c.fill(); c.fillStyle = '#E8B0A0'; c.beginPath(); c.ellipse(22, 0, 6, 7, 0, 0, TAU); c.fill();
    c.strokeStyle = '#1A1210'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(6, -7); c.lineTo(11, -2); c.moveTo(11, -7); c.lineTo(6, -2); c.stroke(); // x for an eye: dead
    c.fillStyle = '#E86A7A'; c.beginPath(); c.ellipse(24, 8, 3, 6, 0, 0, TAU); c.fill(); c.restore();
    c.strokeStyle = 'rgba(60,80,40,.7)'; c.lineWidth = 1.2; for(let i=0;i<3;i++){ const a = t*8 + i*2; c.beginPath(); c.arc(Math.cos(a)*30, -26 + Math.sin(a*1.3)*8, 1.6, 0, TAU); c.stroke(); } // flies
  }
  if(kind === 'donkey'){
    c.strokeStyle = '#6A6A70'; c.lineWidth = 6; c.beginPath(); c.moveTo(20, 4); c.lineTo(18, 28); c.moveTo(26, 4); c.lineTo(24, 28); c.moveTo(-20, 4); c.lineTo(-6, 26); c.moveTo(-26, 4); c.lineTo(-10, 28); c.stroke();
    c.fillStyle = '#8A8A92'; c.beginPath(); c.ellipse(0, 0, 40, 18, 0, 0, TAU); c.fill(); c.fillStyle = '#D8D8DC'; c.beginPath(); c.ellipse(4, 8, 26, 7, 0, 0, TAU); c.fill();
    c.strokeStyle = '#4A4A52'; c.lineWidth = 3; c.beginPath(); c.moveTo(-38, -2); c.quadraticCurveTo(-50, 6, -48, 20); c.stroke();
    c.save(); c.translate(40, -10); c.rotate(-.1); c.fillStyle = '#8A8A92'; c.beginPath(); c.ellipse(14, 0, 20, 11, .3, 0, TAU); c.fill(); c.fillStyle = '#D8D8DC'; c.beginPath(); c.ellipse(30, 7, 8, 7, 0, 0, TAU); c.fill();
    const flap = Math.sin(t*5)*.15; c.fillStyle = '#8A8A92'; [[-.5, 0], [-.2, 6]].forEach(([a, dx]) => { c.save(); c.translate(dx, -6); c.rotate(a + flap); c.beginPath(); c.ellipse(0, -22, 6, 24, 0, 0, TAU); c.fill(); c.fillStyle = '#C8A8A8'; c.beginPath(); c.ellipse(0, -22, 3, 18, 0, 0, TAU); c.fill(); c.fillStyle = '#8A8A92'; c.restore(); }); // the ears
    c.fillStyle = '#1A1210'; c.beginPath(); c.arc(16, -4, 2, 0, TAU); c.fill(); c.fillStyle = '#F4F1EA'; c.fillRect(28, 12, 6, 4); c.restore(); // eye, teeth
    c.fillStyle = '#3A3A42'; for(let i=0;i<5;i++){ c.beginPath(); c.ellipse(30 - i*6, -22 + i*2, 3, 6, .4, 0, TAU); c.fill(); } // mane
  }
}
function carried(kind, m, t){
  const fl = m > 0 && m < 1 ? (Math.sin(t*40) > 0 ? 1 : 0) : 0, g0 = c.globalAlpha;
  const mm = m > .02 && m < .5 ? (fl ? m*1.6 : m*.4) : m;
  if(mm < 1){ c.globalAlpha = g0*(1 - mm); beast('goat', t); }
  if(mm > 0){ c.globalAlpha = g0*mm; beast(kind, t); if(m > 0 && m < 1){ glow(0, 0, 70, 'rgba(255,240,200,.4)'); } }
  c.globalAlpha = g0;
}
function bahun(x, y, s, o = {}){ if(y < 860) contact(x, y + 2, 34*s);
  const t = o.t || 0, ph = o.ph || 0, mood = o.mood || 'proud', jump = o.jump || 0, inspect = o.inspect || 0;
  const skin = '#C89068', cloth = '#F2ECDC', shade = '#D8D0BC';
  c.save(); c.translate(x, y - jump*90); c.scale(s*(o.flip ? -1 : 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  const leg = (p, back) => { const lift = Math.max(0, Math.cos(p))*8, fx = Math.sin(p)*22 + (jump ? (back ? -14 : 18) : 0), kx = Math.sin(p)*12 + 6*Math.max(0, Math.cos(p)), ky = -42 - jump*10;
    c.strokeStyle = back ? shade : cloth; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -82); c.lineTo(kx, ky); c.lineTo(fx, -lift); c.stroke();
    c.strokeStyle = '#3A2A1A'; c.lineWidth = 6; c.beginPath(); c.moveTo(fx - 2, -lift); c.lineTo(fx + 10, -lift); c.stroke(); };
  leg(ph + Math.PI, true); leg(ph, false);
  c.save(); c.translate(0, -100); c.rotate((o.lean || 0) + (mood === 'worried' ? .08 : 0) + inspect*.12);
  // daura: the long shirt, tied at the side, to the knee
  c.fillStyle = cloth; c.beginPath(); c.moveTo(-12, -46); c.lineTo(12, -46); c.lineTo(17, 34); c.lineTo(-15, 36); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -44); c.lineTo(10, 32); c.moveTo(-4, -30); c.lineTo(6, -24); c.moveTo(-4, -18); c.lineTo(6, -12); c.stroke();
  c.fillStyle = '#3A3A44'; c.beginPath(); c.moveTo(-12, -44); c.lineTo(11, -44); c.lineTo(10, -8); c.lineTo(-12, -6); c.closePath(); c.fill(); // waistcoat
  // the carried animal, across his shoulders (or lifted to his nose)
  if(o.carry){ c.save(); c.translate(lerp(0, 30, inspect), lerp(-56, -60, inspect)); c.rotate(-inspect*.2); carried(o.carry[0], o.carry[1], t); c.restore(); }
  // arms
  c.strokeStyle = cloth; c.lineWidth = 8;
  if(o.carry){ c.beginPath(); c.moveTo(4, -40); c.lineTo(16, -26); c.lineTo(lerp(18, 50, inspect), lerp(-32, -40, inspect)); c.stroke(); c.strokeStyle = shade; c.beginPath(); c.moveTo(-4, -40); c.lineTo(2, -24); c.lineTo(lerp(4, 20, inspect), lerp(-34, -42, inspect)); c.stroke(); }
  else if(o.bath){ const sc = Math.sin(t*16)*8; c.beginPath(); c.moveTo(4, -40); c.lineTo(18, -54); c.lineTo(8 + sc, -66); c.stroke(); c.strokeStyle = shade; c.beginPath(); c.moveTo(-4, -40); c.lineTo(-14, -26); c.lineTo(-2 - sc, -16); c.stroke(); }
  else if(jump > 0 || mood === 'shock'){ c.beginPath(); c.moveTo(4, -40); c.lineTo(20, -60); c.lineTo(26, -82); c.stroke(); c.strokeStyle = shade; c.beginPath(); c.moveTo(-4, -40); c.lineTo(-18, -60); c.lineTo(-16, -84); c.stroke(); }
  else { c.beginPath(); c.moveTo(4, -40); c.lineTo(6 + Math.sin(ph + Math.PI)*8, -16); c.lineTo(8 + Math.sin(ph + Math.PI)*12, 2); c.stroke(); c.strokeStyle = shade; c.beginPath(); c.moveTo(-4, -40); c.lineTo(-4 + Math.sin(ph)*8, -16); c.lineTo(-2 + Math.sin(ph)*12, 2); c.stroke(); }
  c.fillStyle = skin; c.fillRect(-4, -52, 9, 8);
  // head
  c.save(); c.translate(2, -62); c.rotate(o.sniff ? Math.sin(t*12)*.08 : 0);
  c.fillStyle = skin; c.beginPath(); c.arc(0, 0, 12, 0, TAU); c.fill(); c.beginPath(); c.moveTo(11, -3); c.lineTo(17, 3); c.lineTo(11, 5); c.fill(); // nose
  c.fillStyle = '#1A1210'; c.beginPath(); c.arc(-6, -9, 3, 0, TAU); c.fill(); // shikha
  c.fillStyle = '#3A2A1A'; c.beginPath(); c.moveTo(4, 7); c.quadraticCurveTo(10, 9, 13, 6); c.lineTo(12, 9); c.quadraticCurveTo(8, 11, 4, 9); c.fill(); // moustache
  // topi: the Dhaka cap, its pattern
  c.save(); c.rotate(-.12); c.fillStyle = '#7C2333'; c.beginPath(); c.moveTo(-12, -6); c.lineTo(10, -8); c.lineTo(8, -20); c.lineTo(-11, -17); c.closePath(); c.fill();
  c.fillStyle = '#E3B04B'; for(let i=0;i<4;i++) c.fillRect(-9 + i*5, -15, 2, 2); c.fillStyle = '#3A6A8A'; for(let i=0;i<4;i++) c.fillRect(-7 + i*5, -11, 2, 2); c.restore();
  c.fillStyle = '#C0392B'; c.fillRect(8, -6, 2.5, 6); // tika
  // eyes, by mood
  c.fillStyle = '#1A1210'; c.strokeStyle = '#1A1210'; c.lineWidth = 1.4;
  if(mood === 'shock'){ c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(7, -2, 4, 0, TAU); c.fill(); c.fillStyle = '#1A1210'; c.beginPath(); c.arc(8, -2, 1.6, 0, TAU); c.fill(); c.beginPath(); c.ellipse(9, 9, 2.6, 3.4, 0, 0, TAU); c.fill(); }
  else if(mood === 'bath'){ c.beginPath(); c.moveTo(5, -2); c.lineTo(10, -2); c.stroke(); }
  else { c.beginPath(); c.arc(8, -2, 1.6, 0, TAU); c.fill(); c.beginPath(); c.moveTo(4, mood === 'proud' ? -6 : -7); c.lineTo(11, mood === 'proud' ? -7 : -4); c.stroke(); }
  if(mood === 'worried' || mood === 'shock'){ c.fillStyle = 'rgba(160,210,240,.9)'; const d = (t*1.2) % 1; c.beginPath(); c.moveTo(-10, -10 + d*14); c.quadraticCurveTo(-14, -4 + d*14, -10, -2 + d*14); c.quadraticCurveTo(-6, -4 + d*14, -10, -10 + d*14); c.fill(); }
  c.restore();
  c.restore();
  c.restore();
}
const THUGS = [
  { skin: '#A87048', shirt: '#4A6A3A', pants: '#2E2E34', hat: '#1E1E24', tall: 1.08, belly: 0, stache: true },
  { skin: '#B07850', shirt: '#8A3A2A', pants: '#3A3028', hat: null, tall: .92, belly: 1, stache: false },
  { skin: '#9A6440', shirt: '#2E4A6A', pants: '#2A2A30', hat: '#6A4A2A', tall: 1, belly: 0, stache: true, beard: true },
  { skin: '#B88860', shirt: '#E8E0C8', pants: '#8A7A5A', hat: '#3A6A8A', tall: .96, belly: .6, stache: true }, // the goat seller, an honest man
];
function thug(x, y, s, who, o = {}){ contact(x, y + 2, 34*s);
  const T = THUGS[who], t = o.t || 0, pose = o.pose || 'walk', ph = o.ph || 0, laugh = pose === 'laugh' ? Math.abs(Math.sin(t*14))*4 : 0;
  c.save(); c.translate(x, y); c.scale(-s*(o.flip ? -1 : 1), s*T.tall); c.lineCap = 'round'; c.lineJoin = 'round';
  const leg = (p, back) => { const lift = pose === 'walk' ? Math.max(0, Math.cos(p))*8 : 0, a = pose === 'walk' ? Math.sin(p) : 0;
    c.strokeStyle = back ? mix(T.pants, '#000000', .3) : T.pants; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -82); c.lineTo(a*12 + 4, -42); c.lineTo(a*22, -lift); c.stroke(); c.strokeStyle = '#1A1410'; c.lineWidth = 6; c.beginPath(); c.moveTo(a*22 - 2, -lift); c.lineTo(a*22 + 10, -lift); c.stroke(); };
  leg(ph + Math.PI, true); leg(ph, false);
  c.save(); c.translate(0, -100 - laugh); c.rotate(pose === 'laugh' ? -.18 : pose === 'huddle' ? .4 : 0);
  c.fillStyle = T.shirt; c.beginPath(); c.moveTo(-12, -46); c.lineTo(12, -46); c.lineTo(14 + T.belly*10, -10); c.lineTo(12, 18); c.lineTo(-13, 18); c.closePath(); c.fill();
  c.strokeStyle = T.skin; c.lineWidth = 7;
  const arm = (near) => { c.strokeStyle = near ? T.skin : mix(T.skin, '#000000', .25); c.beginPath(); c.moveTo(near ? 4 : -4, -40);
    if(pose === 'point' && near){ c.lineTo(22, -44); c.lineTo(44, -50); }
    else if(pose === 'namaste'){ c.lineTo(14, -26); c.lineTo(16, -42); }
    else if(pose === 'laugh'){ near ? (c.lineTo(16, -20), c.lineTo(10, -8)) : (c.lineTo(-10, -60), c.lineTo(0, -72)); }
    else if(pose === 'nose'){ near ? (c.lineTo(16, -50), c.lineTo(15, -64)) : (c.lineTo(-6, -18), c.lineTo(0, 0)); }
    else if(pose === 'ears'){ near ? (c.lineTo(14, -62), c.lineTo(6, -84)) : (c.lineTo(-12, -62), c.lineTo(-8, -86)); }
    else if(pose === 'eat'){ near ? (c.lineTo(18, -30), c.lineTo(16, -60)) : (c.lineTo(-4, -18), c.lineTo(4, -4)); }
    else if(pose === 'huddle'){ c.lineTo(18, -30); c.lineTo(32, -36); }
    else { const a = Math.sin(ph + (near ? Math.PI : 0)); c.lineTo(a*8, -16); c.lineTo(a*12, 2); }
    c.stroke(); };
  arm(false);
  // head
  c.fillStyle = T.skin; c.beginPath(); c.arc(2, -60, 12, 0, TAU); c.fill(); c.beginPath(); c.moveTo(12, -63); c.lineTo(17, -57); c.lineTo(12, -55); c.fill();
  if(T.hat){ c.fillStyle = T.hat; c.beginPath(); c.moveTo(-11, -66); c.lineTo(11, -68); c.lineTo(9, -78); c.lineTo(-10, -76); c.closePath(); c.fill(); }
  else { c.fillStyle = '#1A1210'; c.beginPath(); c.arc(0, -63, 12, Math.PI*.9, Math.PI*1.9); c.fill(); }
  if(T.stache){ c.fillStyle = '#1A1210'; c.beginPath(); c.moveTo(6, -54); c.quadraticCurveTo(12, -52, 16, -56); c.lineTo(14, -52); c.quadraticCurveTo(10, -50, 6, -51); c.fill(); }
  if(T.beard){ c.fillStyle = '#2A1A10'; c.beginPath(); c.moveTo(0, -52); c.quadraticCurveTo(8, -40, 14, -52); c.fill(); }
  c.fillStyle = '#1A1210';
  if(pose === 'laugh'){ c.strokeStyle = '#1A1210'; c.lineWidth = 1.4; c.beginPath(); c.arc(8, -62, 2.4, Math.PI*1.1, Math.PI*1.9); c.stroke(); c.beginPath(); c.ellipse(11, -51, 3, 2 + laugh*.4, 0, 0, TAU); c.fill(); }
  else { c.beginPath(); c.arc(8, -62, 1.6, 0, TAU); c.fill(); if(o.sly){ c.strokeStyle = '#1A1210'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(4, -66); c.lineTo(11, -64); c.stroke(); c.beginPath(); c.arc(11, -52, 3, .1, 1.2); c.stroke(); } }
  arm(true);
  c.restore();
  c.restore();
}
const CHAUTARI_TREE = [makeTree(701, 1080, 640, -Math.PI/2, 120, 24, 6, .5, 2), makeTree(702, 1240, 640, -Math.PI/2, 110, 22, 6, .55, 2)];
function chautari(t){ // the stone resting platform under peepal and banyan
  CHAUTARI_TREE.forEach(T => drawTree(T, '#4A3420', ['#3E6E34', '#4E7A3A', '#2E5A2A', '#6E9A4A'], t));
  c.fillStyle = '#8A8478'; c.fillRect(980, 640, 360, 70); c.fillStyle = '#A09A8C'; c.fillRect(970, 630, 380, 14); c.fillRect(1000, 706, 320, 36);
  c.strokeStyle = 'rgba(0,0,0,.2)'; c.lineWidth = 2; c.beginPath(); for(let i=0;i<8;i++){ c.moveTo(980 + i*45, 644); c.lineTo(980 + i*45, 710); } c.moveTo(980, 676); c.lineTo(1340, 676); c.stroke();
}
function walker(x, y, s, o = {}){ contact(x, y + 2, 34*s);
  const ph = o.ph || 0, crouch = o.crouch || 0, feel = o.feel || 0, skin = o.skin || '#B07850', dhoti = o.cloth || '#E6DCC4';
  c.save(); c.translate(x, y); c.scale(s*(o.flip ? -1 : 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  const hipY = -82 + crouch*34;
  const leg = (p, shade) => { const lift = Math.max(0, Math.cos(p))*8*(1 - crouch), fx = Math.sin(p)*22*(1 - crouch) + crouch*(shade ? -10 : 20), kx = Math.sin(p)*12*(1 - crouch) + 6*Math.max(0, Math.cos(p))*(1 - crouch) + crouch*(shade ? 18 : 34), ky = hipY + 40 - crouch*20;
    c.strokeStyle = shade ? mix(skin, '#000000', .25) : skin; c.lineWidth = 7; c.beginPath(); c.moveTo(0, hipY); c.lineTo(kx, ky); c.lineTo(fx, -lift); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(fx, -lift); c.lineTo(fx + 9, -lift); c.stroke(); };
  leg(ph + Math.PI, true);
  if(o.stick){ const sx = o.tap ? 30 + Math.sin(ph*2)*6 : 22; c.strokeStyle = '#6A4A2A'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(14, hipY - 46); c.lineTo(sx + (o.tap ? 26 : 4), o.tap ? -Math.max(0, Math.sin(ph*2))*6 : 0); c.stroke(); }
  leg(ph, false);
  c.fillStyle = dhoti; c.beginPath(); c.moveTo(-13, hipY - 22); c.lineTo(13, hipY - 22); c.lineTo(16 + crouch*14, hipY + 22); c.lineTo(-12, hipY + 26); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(2, hipY - 20); c.lineTo(6, hipY + 22); c.stroke();
  if(o.patch){ c.fillStyle = 'rgba(140,110,70,.6)'; c.fillRect(-8, hipY - 6, 8, 8); }
  c.save(); c.translate(0, hipY - 22); c.rotate(crouch*.9 + (o.lean || 0));
  c.fillStyle = skin; c.beginPath(); c.moveTo(-11, 0); c.lineTo(11, 0); c.lineTo(9, -42); c.lineTo(-9, -42); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,248,225,.8)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(7, -40); c.lineTo(-8, -6); c.stroke(); // sacred thread
  if(o.shawl){ c.fillStyle = o.shawl; c.beginPath(); c.moveTo(-10, -42); c.lineTo(4, -42); c.lineTo(-6, -10); c.lineTo(-12, -14); c.closePath(); c.fill(); }
  // arms
  c.strokeStyle = skin; c.lineWidth = 6;
  const reach = Math.max(feel, crouch);
  const hx = lerp(o.stick ? 16 : 6 + Math.sin(ph + Math.PI)*8, lerp(32, 26, crouch), reach), hy = lerp(-2, lerp(-34, 20, crouch), reach);
  c.beginPath(); c.moveTo(4, -38); c.lineTo(lerp(8, 18, reach), lerp(-20, -36 + crouch*30, reach)); c.lineTo(hx, hy); c.stroke();
  if(o.load){ c.beginPath(); c.moveTo(-2, -38); c.lineTo(-8, -54); c.lineTo(-2, -62); c.stroke(); }
  else { c.strokeStyle = mix(skin, '#000000', .25); c.beginPath(); c.moveTo(-4, -38); c.lineTo(lerp(-6 + Math.sin(ph)*8, 14, reach), lerp(-18, -30 + crouch*30, reach)); c.lineTo(lerp(-4 + Math.sin(ph)*10, 34, reach), lerp(-2, -28 + crouch*46, reach)); c.stroke(); }
  // head
  c.fillStyle = skin; c.beginPath(); c.arc(2, -54, 11, 0, TAU); c.fill(); c.beginPath(); c.moveTo(12, -57); c.lineTo(16, -52); c.lineTo(12, -50); c.fill();
  c.fillStyle = '#1A1210'; c.beginPath(); c.arc(-1, -57, 11, Math.PI*.95, Math.PI*1.75); c.fill(); c.beginPath(); c.arc(-6, -64, 3, 0, TAU); c.fill(); // hair and shikha
  if(o.beard){ c.fillStyle = o.beard; c.beginPath(); c.moveTo(0, -48); c.quadraticCurveTo(8, -36, 13, -48); c.fill(); }
  if(o.eyes === 'band'){ c.fillStyle = '#4A3A2A'; c.fillRect(-9, -59, 22, 5); }
  else if(o.eyes === 'shut'){ c.strokeStyle = '#1A1210'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(5, -56); c.lineTo(10, -55); c.stroke(); }
  else { c.fillStyle = '#1A1210'; c.beginPath(); c.arc(8, -56, 1.5, 0, TAU); c.fill(); }
  if(o.load){ c.fillStyle = '#6A4A2A'; for(let i=0;i<5;i++){ c.save(); c.translate(-4, -70 - i*3); c.rotate(.05*(i - 2)); c.fillRect(-26, -2, 52, 4); c.restore(); } c.strokeStyle = '#3A2A1A'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-14, -66); c.lineTo(-14, -86); c.moveTo(8, -66); c.lineTo(8, -86); c.stroke(); }
  c.restore();
  c.restore();
}
function woman(x, y, s, o = {}){ contact(x, y + 2, 36*s);
  const t = o.t || 0, ph = o.ph || 0, bob = Math.abs(Math.sin(ph))*2, sari = o.sari || '#5A7A4A', skin = o.skin || '#B07850', sprinkle = o.sprinkle || 0;
  c.save(); c.translate(x, y - bob); c.scale(s, s);
  c.fillStyle = mix(sari, '#FFFFFF', .15); c.beginPath(); c.moveTo(-6, -100); c.quadraticCurveTo(-34, -70 + Math.sin(t*1.5)*3, -40, -24); c.lineTo(-26, -20); c.quadraticCurveTo(-22, -60, -2, -86); c.closePath(); c.fill();
  c.fillStyle = sari; c.beginPath(); c.moveTo(-14, -62); c.lineTo(14, -62); c.lineTo(26 + Math.sin(ph)*3, 0); c.lineTo(-26 - Math.sin(ph)*3, 0); c.closePath(); c.fill();
  c.fillStyle = '#C0392B'; c.fillRect(-26, -5, 52, 4);
  c.fillStyle = skin; c.beginPath(); c.moveTo(-10, -98); c.lineTo(10, -98); c.lineTo(12, -62); c.lineTo(-12, -62); c.closePath(); c.fill();
  c.fillStyle = sari; c.beginPath(); c.moveTo(-8, -100); c.lineTo(-2, -100); c.lineTo(14, -64); c.lineTo(4, -62); c.closePath(); c.fill(); c.beginPath(); c.arc(-3, -110, 14, Math.PI*.9, Math.PI*2.05); c.fill(); // sari over the head
  c.strokeStyle = skin; c.lineWidth = 5; c.lineCap = 'round';
  const ux = lerp(10, 22, sprinkle), uy = lerp(-74, -96, sprinkle), hx = lerp(8 + Math.sin(ph)*6, 36, sprinkle), hy = lerp(-58, -82, sprinkle);
  c.beginPath(); c.moveTo(4, -94); c.lineTo(ux, uy); c.lineTo(hx, hy); c.stroke();
  c.fillStyle = skin; c.beginPath(); c.arc(0, -110, 10, 0, TAU); c.fill(); c.beginPath(); c.moveTo(9, -112); c.lineTo(13, -107); c.lineTo(9, -105); c.fill();
  c.fillStyle = '#1A1210'; c.beginPath(); c.arc(6, -112, 1.4, 0, TAU); c.fill(); c.fillStyle = '#C0392B'; c.beginPath(); c.arc(9, -117, 1.3, 0, TAU); c.fill();
  if(o.smile){ c.strokeStyle = '#5A2A1A'; c.lineWidth = 1; c.beginPath(); c.arc(8, -106, 3, .2, 1.4); c.stroke(); }
  if(o.load){ c.fillStyle = '#6A4A2A'; for(let i=0;i<4;i++){ c.save(); c.translate(-2, -124 - i*3); c.rotate(.06*(i - 1.5)); c.fillRect(-22, -2, 44, 4); c.restore(); } }
  c.restore();
  return [x + hx*s, y - bob + hy*s];
}
function gold(x, y, s, a, t, kind = 'pouch'){
  glow(x, y - 8*s, 90*s*a, 'rgba(255,214,120,.55)');
  c.save(); c.translate(x, y); c.scale(s, s);
  if(kind === 'pouch'){ c.fillStyle = '#8E2B2B'; c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(-24, -24, -6, -30); c.lineTo(6, -30); c.quadraticCurveTo(24, -24, 18, 0); c.closePath(); c.fill(); c.fillStyle = GOLD; c.fillRect(-7, -32, 14, 3);
    [[22, -3], [30, -2], [26, -8], [36, -3]].forEach(([cx, cy], i) => { c.fillStyle = '#C8913A'; c.beginPath(); c.ellipse(cx, cy, 6, 2.6, 0, 0, TAU); c.fill(); c.fillStyle = '#F2C46B'; c.beginPath(); c.ellipse(cx, cy - .6, 5, 2, 0, 0, TAU); c.fill(); }); }
  else { c.strokeStyle = '#C8913A'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, -4, 18, 6, 0, 0, TAU); c.stroke(); c.strokeStyle = '#F2C46B'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(0, -5, 18, 6, 0, Math.PI, TAU); c.stroke(); c.fillStyle = '#C0392B'; c.beginPath(); c.arc(0, -10, 2.5, 0, TAU); c.fill(); }
  const tw = Math.max(0, Math.sin(t*2.4)); c.fillStyle = `rgba(255,250,220,${tw*a})`; c.beginPath(); c.moveTo(8, -20 - 8*tw); c.lineTo(10, -20); c.lineTo(8, -20 + 8*tw); c.lineTo(6, -20); c.fill(); c.beginPath(); c.moveTo(8 - 8*tw, -20); c.lineTo(8, -22); c.lineTo(8 + 8*tw, -20); c.lineTo(8, -18); c.fill();
  c.restore();
}
function note(x, y, s, col){ c.fillStyle = col; c.strokeStyle = col; c.lineWidth = 2.5*s; c.beginPath(); c.ellipse(x, y, 7*s, 5*s, -.4, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x + 6*s, y - 2*s); c.lineTo(x + 6*s, y - 30*s); c.quadraticCurveTo(x + 18*s, y - 22*s, x + 16*s, y - 12*s); c.stroke(); }
function coin(x, y, r, spin){ const w = Math.max(.15, Math.abs(Math.cos(spin))); c.fillStyle = '#C8913A'; c.beginPath(); c.ellipse(x, y, r*w, r, 0, 0, TAU); c.fill(); c.fillStyle = '#F2C46B'; c.beginPath(); c.ellipse(x - r*.08*w, y - r*.08, r*.78*w, r*.78, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,250,220,.8)'; c.beginPath(); c.ellipse(x - r*.3*w, y - r*.35, r*.18*w, r*.22, 0, 0, TAU); c.fill(); }
function swan(x, y, s, t){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#FBFBF6'; c.beginPath(); c.ellipse(0, 0, 46, 18, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(30, -6); c.quadraticCurveTo(60, -14, 34, -40); c.quadraticCurveTo(10, -66, 26, -78); c.lineTo(32, -72); c.quadraticCurveTo(22, -60, 44, -40); c.quadraticCurveTo(70, -10, 34, 6); c.fill(); c.fillStyle = '#E8862E'; c.beginPath(); c.moveTo(24, -78); c.lineTo(12, -74); c.lineTo(26, -72); c.fill(); c.beginPath(); c.moveTo(-40, -4); c.quadraticCurveTo(-10, -30 + Math.sin(t*2)*4, 20, -8); c.fillStyle = '#ECECE4'; c.fill(); c.restore(); }
function swanL(x, y, s, t){ c.save(); c.translate(x, y); c.scale(-1, 1); swan(0, 0, s, t); c.restore(); }
