/* Muna Madan's land, one long road from Kathmandu over the Himalaya to Lhasa and back. Sky, light, trees and birds are copied from the Mahabharata's world (../mahabharata/world.js). */
const WY = 712;                                   // where the bank meets the water
const cv = document.getElementById('stage'), ctx = cv.getContext('2d'); c = ctx;
let DPR = 1, W = 0, H = 0;
const cam = { x: 1000, y: -1500, w: 1600, s: 1, s0: 1 };
function resize(){ DPR = Player.dpr(); W = innerWidth; H = innerHeight; cv.width = Math.round(W*DPR); cv.height = Math.round(H*DPR); }
addEventListener('resize', resize); resize();
const fit = w => Math.max(W/w, Math.min(H/(w*.5625), W/(w*.47)));
function aim(x, y, w){ cam.x = x; cam.w = w; cam.s = fit(w); cam.s0 = fit(1600); cam.y = y + (H/cam.s > 1100 ? 40 : 0); VX0 = x - W/2/cam.s; VX1 = x + W/2/cam.s; VY0 = cam.y - H/2/cam.s; VY1 = cam.y + H/2/cam.s; }
const sx = x => W/2 + (x - cam.x)*cam.s, sy = y => H/2 + (y - cam.y)*cam.s;
const land = () => c.setTransform(DPR*cam.s, 0, 0, DPR*cam.s, DPR*(W/2 - cam.x*cam.s), DPR*(H/2 - cam.y*cam.s));
const flat = () => c.setTransform(DPR, 0, 0, DPR, 0, 0);
/* a far layer: the horizon (y = 600) always lines up with the land, the rest moves less */
let LX0 = 0, LX1 = 0;
function layer(p, fn){ const s = cam.s0*Math.pow(cam.s/cam.s0, p); LX0 = cam.x*p - W/2/s; LX1 = cam.x*p + W/2/s; c.setTransform(DPR*s, 0, 0, DPR*s, DPR*(W/2 - cam.x*p*s), DPR*(sy(600) - 600*s)); fn(); land(); }
const hex = (a, b, k) => k <= 0 ? a : k >= 1 ? b : '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join('');

/* light: top, middle and low sky, hill tints, grass, a wash over everything */
const LIGHT = {
  heaven:  ['#86C9F2', '#CFEBF8', '#FFF3DA', '#B9D3DC', '#9CC5A0', '#A5C96F', 'rgba(255,240,200,0)', .9],
  dawn:    ['#8CC6EC', '#F6D9C6', '#FFEFD2', '#C9B9CF', '#A5BE9C', '#A8C672', 'rgba(255,214,170,.10)', .75],
  day:     ['#69B6EC', '#B9E1F5', '#F4F6E4', '#A7C6D8', '#8FBF92', '#9CCB62', 'rgba(255,250,220,0)', 1],
  spring:  ['#7CC2EE', '#D3EAF4', '#FFEFE6', '#B6C8DC', '#A2C99A', '#AAD26C', 'rgba(255,190,210,.06)', 1],
  rain:    ['#7F9BB4', '#A9C0CC', '#D4E0DC', '#8FA7B4', '#7BA58C', '#74B05E', 'rgba(90,130,160,.14)', .3],
  autumn:  ['#74B5E4', '#E6E2C8', '#FFECC4', '#C2BBB4', '#BDBE86', '#CDBE62', 'rgba(255,196,110,.10)', .95],
  winter:  ['#A6CDE8', '#DCEAF1', '#F8F4EC', '#C3D3DF', '#AFC6BC', '#BECFA0', 'rgba(220,235,255,.14)', .7],
  gold:    ['#7BA9DE', '#F6CDA2', '#FFE6B4', '#BFA8BE', '#A8B482', '#BCBD5E', 'rgba(255,180,90,.12)', .85],
  storm:   ['#5D74A0', '#94A0BC', '#DCCBC4', '#7D8CA6', '#789882', '#86A766', 'rgba(60,60,120,.20)', .15],
  night:   ['#3A5298', '#6E84BE', '#B4B4D6', '#6478A6', '#5E8494', '#6E9A78', 'rgba(40,50,130,.24)', .12, 1],
  ember:   ['#5A5A8E', '#C08A8E', '#F6B47E', '#94809A', '#8E8A78', '#A69A62', 'rgba(220,90,40,.12)', .25],
  dusk:    ['#6C82C6', '#DDA9BC', '#FFD2A4', '#A08CB4', '#8D9E90', '#9AA866', 'rgba(190,110,150,.12)', .5],
};
const lightNow = LIGHT.heaven.slice();
function setLight(a, b, k){ const A = LIGHT[a], B = LIGHT[b]; for(let i=0;i<6;i++) lightNow[i] = hex(A[i], B[i], k); const n = z => z.match(/[\d.]+/g).map(Number), p = n(A[6]), q = n(B[6]); lightNow[6] = `rgba(${p.map((v, i) => i < 3 ? Math.round(lerp(v, q[i], k)) : lerp(v, q[i], k).toFixed(3)).join(',')})`; lightNow[7] = lerp(A[7], B[7], k); lightNow[8] = lerp(A[8] || 0, B[8] || 0, k); }

function drawSky(t){
  flat(); const hy = sy(600), up = clamp((-500 - cam.y)/700), g = c.createLinearGradient(0, Math.min(0, hy - H*1.1)*(1 - up), 0, lerp(Math.max(hy, H*.35), H, up));
  g.addColorStop(0, lightNow[0]); g.addColorStop(.62, lightNow[1]); g.addColorStop(1, lightNow[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const sunx = W*.74 - cam.x*.01, suny = lerp(Math.min(hy - H*.42, H*.34), H*.3, up), R = Math.max(W, H);
  glow(sunx, suny, R*.42, 'rgba(255,246,206,.85)', lightNow[7]); glow(sunx, suny, R*.07, 'rgba(255,255,244,1)', lightNow[7]);
  const n = lightNow[8]; if(n > .01){ for(let i=0;i<70;i++){ const q = rng(i + 500), x = q()*W, y = q()*Math.max(60, hy - 40); c.fillStyle = `rgba(255,255,240,${n*(.35 + .5*Math.sin(t*(1 + q()) + i)**2)})`; c.beginPath(); c.arc(x, y, .7 + q()*1.3, 0, TAU); c.fill(); } const m = Math.min(W, H)*.045; glow(sunx, suny, m*6, 'rgba(230,236,255,.6)', n); c.fillStyle = `rgba(255,253,238,${n})`; c.beginPath(); c.arc(sunx, suny, m, 0, TAU); c.fill(); c.fillStyle = `rgba(214,216,226,${n*.6})`; for(const [a, b, r] of [[-.3, -.2, .2], [.25, .2, .26], [.1, -.45, .13]]){ c.beginPath(); c.arc(sunx + a*m, suny + b*m, r*m, 0, TAU); c.fill(); } }
}
function clouds(t, thick = 1){
  layer(.22, () => { const R = rng(5), n = 13; for(let i=0;i<n;i++){ const w = 260 + R()*420, L = 3400, x = ((R()*L + t*(6 + R()*8) - LX0) % L + L) % L + LX0 - 500; puff(x, 60 + R()*330 - (i % 3)*60, w, i, .85*thick); } });
  if(cam.y < 100) layer(.5, () => { const R = rng(15); for(let i=0;i<12;i++){ const w = 460 + R()*520, L = 3000, x = ((R()*L + t*(9 + R()*8) - LX0) % L + L) % L + LX0 - 500; puff(x, -200 - R()*1000, w, i, .8); } });
}
function mountains(a = 1){ // the Downs: long low chalk hills far off, the Rat's 'Mountains of the Moon'
  layer(.16, () => { const col = hex(lightNow[3], lightNow[2], .25), y = x => 560 - 70*(.55 + .45*Math.sin(x*.0011 + 1.3)*Math.sin(x*.00047 + .4)); const g = c.createLinearGradient(LX0, 470, LX0, 620); g.addColorStop(0, col); g.addColorStop(1, hex(col, lightNow[2], .5)); c.globalAlpha = a*.9; c.fillStyle = g; c.beginPath(); c.moveTo(LX0 - 10, 640); for(let x=Math.floor(LX0/40)*40 - 40;x<LX1 + 80;x+=40) c.lineTo(x, y(x)); c.lineTo(LX1 + 20, 640); c.fill(); c.globalAlpha = 1; }); }
function hills(){
  [[.3, 3, 66, 0], [.46, 8, 44, .55]].forEach(([p, seed, amp, k], j) => layer(p, () => { const col = hex(lightNow[3], lightNow[4], .35 + k), y = x => 566 + j*24 - amp*(.5 + .5*Math.sin(x*.0031 + seed)*Math.sin(x*.0013 + seed*2)) - 8*Math.sin(x*.013 + seed);
    const g = c.createLinearGradient(LX0, 500, LX0, 640); g.addColorStop(0, col); g.addColorStop(1, hex(col, lightNow[2], .4)); c.fillStyle = g; c.beginPath(); c.moveTo(LX0 - 10, 660); for(let x=Math.floor(LX0/24)*24 - 24;x<LX1 + 48;x+=24) c.lineTo(x, y(x)); c.lineTo(LX1 + 20, 660); c.fill();
    if(j){ for(let i=Math.floor(LX0/34);i<LX1/34 + 1;i++){ const R = rng(i*7 + 3), q = R(); if(q < .35) continue; const x = i*34 + q*26, s = 7 + R()*R()*20; c.fillStyle = hex(lightNow[4], '#3E7E62', .22 + R()*.22); c.beginPath(); c.ellipse(x, y(x) - s*.2, s*1.35, s, 0, 0, TAU); c.fill(); } } }));
}

/* trees, painted once per season and swayed as one piece */
const LEAF = { dark: ['#24402E', '#2E5038', '#3E6444', '#557A50'], willow: ['#7EA85A', '#98BC66', '#B4D27A', '#D2E49A'], spring: ['#D9719A', '#EE94B4', '#F9B9CE', '#FFDCE6'], green: ['#3E8A56', '#5BA85A', '#82C563', '#B5DE7C'], autumn: ['#C46A34', '#E0913C', '#F2B94C', '#FBDB82'], winter: ['#6E9A8C', '#8DB3A2', '#B0CDBC', '#DCEAE0'], ash: ['#5A4A48', '#6E5C58', '#85706A', '#A08A80'] };
const TREE = {};
function treeArt(v, season){ const key = v + season; if(TREE[key]) return TREE[key]; const q = document.createElement('canvas'); q.width = 520; q.height = 560; const g = q.getContext('2d'), R = rng(v*19 + 4), pal = LEAF[season];
  g.lineCap = 'round'; const tips = [], wide = v % 3 === 1, br = (x, y, a, l, w, d) => { const x2 = x + Math.cos(a)*l, y2 = y + Math.sin(a)*l; g.strokeStyle = season === 'bare' || season === 'dark' ? (d > 2 ? '#3A2E2C' : '#4A3C38') : d > 2 ? '#7A5240' : '#8E6248'; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2)/2 + (R() - .5)*14, (y + y2)/2, x2, y2); g.stroke(); if(d < 3) tips.push([x2, y2]); if(d) for(let i=0;i<(d > 2 ? 3 : 2);i++) br(x2, y2, a + (i - (d > 2 ? 1 : .5))*(wide ? .62 : .5) + (R() - .5)*.3, l*.74, w*.62, d - 1); };
  br(260, 556, -Math.PI/2 + (R() - .5)*.12, [112, 92, 124][v % 3], [24, 26, 20][v % 3], 4);
  if(!pal) return (TREE[key] = q); // bare: branches only
  const L = []; tips.forEach(([x, y]) => { for(let i=0;i<9;i++) L.push([clamp(x + (R() - .5)*84, 34, 486), Math.max(32, y + (R() - .5)*64), 12 + R()*15, R()]); });
  L.sort((a, b) => (b[1] + a[0]*.15) - (a[1] + b[0]*.15) + (a[3] - b[3])*70);
  L.forEach(([x, y, r, k], i) => { const u = clamp(i/L.length*.8 + (1 - y/420)*.35 + (x - 260)/1300 + (k - .5)*.25); g.fillStyle = pal[Math.min(3, Math.floor(u*4))]; g.globalAlpha = .94; g.beginPath(); for(let j=0;j<5;j++){ const a = j*TAU/5 + k*6; g.moveTo(x + Math.cos(a)*r*.5, y + Math.sin(a)*r*.4); g.ellipse(x + Math.cos(a)*r*.5, y + Math.sin(a)*r*.4, r*.55, r*.42, a, 0, TAU); } g.fill(); });
  return (TREE[key] = q); }
const season = { a: 'green', b: 'green', k: 0, burn: 0 }; // burn: how much of the Khandava forest is ash
function tree(x, y, s, v, t){ if(x + 300*s < VX0 || x - 300*s > VX1) return; contact(x, y, 120*s, .2); c.save(); c.translate(x, y); c.transform(1, 0, Math.sin(t*.8 + x)*.014, 1, 0, 0); const g0 = c.globalAlpha, kh = false, A = kh ? 'green' : season.a, B = kh ? 'ash' : season.b, late = (Math.abs(Math.sin(x*12.9898)*43758.5) % 1)*.72, K = clamp(((kh ? season.burn : season.k) - late)/.28); // trees turn one after another, so few are ever drawn twice
   if(K < 1 || A === B) c.drawImage(treeArt(v, A), -260*s, -552*s, 520*s, 560*s); if(K > 0 && A !== B){ c.globalAlpha = g0*K; c.drawImage(treeArt(v, B), -260*s, -552*s, 520*s, 560*s); } c.restore(); }
function palm(x, y, s, t){ const sw = Math.sin(t*.9 + x)*.05; contact(x, y, 60*s, .2); c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#A47A4E'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, -190, 58 + sw*60, -350); c.stroke(); c.strokeStyle = 'rgba(90,56,34,.3)'; c.lineWidth = 2; for(let i=1;i<14;i++){ const q = i/14, px = 20*q*(1 - q) + (58 + sw*60)*q*q, py = -380*q*(1 - q) - 350*q*q; c.beginPath(); c.moveTo(px - 7, py); c.lineTo(px + 7, py - 3); c.stroke(); } c.translate(58 + sw*60, -350);
  for(let i=0;i<11;i++){ const a = -Math.PI/2 + (i - 5)*.37 + sw*(1 + i*.2), ex = Math.cos(a)*158, ey = Math.sin(a)*100 + 76; c.fillStyle = ['#3E8E58', '#63AE58', '#8CCB62'][i % 3]; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(Math.cos(a)*88, Math.sin(a)*104 - 20, ex, ey); c.quadraticCurveTo(Math.cos(a)*66, Math.sin(a)*70 + 24, 0, 7); c.fill(); }
  c.fillStyle = '#9A6438'; [[-9, 8], [9, 10], [0, 17]].forEach(([dx, dy]) => { c.beginPath(); c.arc(dx, dy, 9, 0, TAU); c.fill(); }); c.restore(); }
function pine(x, y, s, t){ if(x + 90*s < VX0 || x - 90*s > VX1) return; contact(x, y, 60*s, .2); c.save(); c.translate(x, y); c.transform(1, 0, Math.sin(t*.9 + x)*.012, 1, 0, 0); c.scale(s, s); c.fillStyle = '#7A5240'; c.fillRect(-7, -60, 14, 62); for(let i=0;i<5;i++){ const w = 82 - i*14, yy = -40 - i*46; c.fillStyle = i % 2 ? '#4E8E72' : '#3E7E68'; c.beginPath(); c.moveTo(-w, yy); c.quadraticCurveTo(-w*.3, yy - 30, 0, yy - 82); c.quadraticCurveTo(w*.3, yy - 30, w, yy); c.quadraticCurveTo(0, yy + 14, -w, yy); c.fill(); c.fillStyle = 'rgba(200,236,190,.28)'; c.beginPath(); c.moveTo(6, yy - 4); c.quadraticCurveTo(w*.35, yy - 30, 2, yy - 74); c.quadraticCurveTo(w*.4, yy - 24, w*.9, yy - 2); c.fill(); } c.restore(); }
function banner(x, y, h, col, t, s = 1){ c.strokeStyle = '#8A5A3A'; c.lineWidth = 3*s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x, y - h); for(let i=1;i<=8;i++) c.lineTo(x + i*8*s, y - h + 6*s*i/8 + Math.sin(t*4 - i*.7)*3.4*s*i/8); for(let i=8;i>=0;i--) c.lineTo(x + i*8*s, y - h + 26*s - 6*s*i/8 + Math.sin(t*4 - i*.7)*3.4*s*i/8); c.fill(); }
function hut(x, y, s, col){ contact(x, y, 110*s, .22); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.fillRect(-70, -76, 140, 76); c.fillStyle = 'rgba(120,70,50,.18)'; c.fillRect(-70, -76, 34, 76); c.fillStyle = '#8A5242'; c.beginPath(); c.roundRect(-4, -56, 36, 56, [16, 16, 0, 0]); c.fill(); c.strokeStyle = '#FFF4DE'; c.lineWidth = 2; c.beginPath(); for(let i=0;i<5;i++){ c.moveTo(-60 + i*10, -14); c.lineTo(-55 + i*10, -22); c.lineTo(-50 + i*10, -14); } c.stroke();
  c.fillStyle = '#D9A856'; c.beginPath(); c.moveTo(-98, -62); c.quadraticCurveTo(-52, -118, -30, -142); c.lineTo(30, -142); c.quadraticCurveTo(56, -116, 98, -62); c.quadraticCurveTo(0, -78, -98, -62); c.fill(); c.strokeStyle = 'rgba(140,90,40,.4)'; c.lineWidth = 1.8; c.beginPath(); for(let i=0;i<13;i++){ c.moveTo(-28 + i*4.7, -141); c.quadraticCurveTo(-46 + i*7.7, -112, -92 + i*15.3, -64); } c.stroke(); c.fillStyle = '#C08C40'; c.beginPath(); c.roundRect(-38, -148, 76, 10, 5); c.fill(); c.restore(); }
function flock(t, n, x, y, v, s = 1, col = '#5E7390'){ const L = 2600, X = ((x + t*v - VX0) % L + L) % L + VX0 - 400; c.strokeStyle = col; c.lineCap = 'round'; for(let i=0;i<n;i++){ const px = X - Math.abs(i - n/2)*46*s, py = y + (i - n/2)*22*s + Math.sin(t + i)*8, f = Math.sin(t*8 + i*.9); c.lineWidth = 3*s; c.beginPath(); c.moveTo(px - 17*s, py - 9*s*f); c.quadraticCurveTo(px - 6*s, py - 5*s*f - 2, px, py); c.quadraticCurveTo(px + 6*s, py - 5*s*f - 2, px + 17*s, py - 9*s*f); c.stroke(); } }
function egret(x, y, s, t){ c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#5A5A5A'; c.lineWidth = 2; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-2, -26); c.moveTo(5, 0); c.lineTo(3, -26); c.stroke(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(-22, -26); c.quadraticCurveTo(0, -46, 14, -36); c.quadraticCurveTo(6, -20, -22, -26); c.fill(); const d = Math.max(0, Math.sin(t*.7 + x))*10; c.strokeStyle = '#FFFFFF'; c.lineWidth = 4.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(10, -36); c.bezierCurveTo(24, -46, 6, -58, 16 + d*.6, -68 + d); c.stroke(); c.fillStyle = '#F2B03A'; c.beginPath(); c.moveTo(17 + d*.6, -71 + d); c.lineTo(32 + d*.6, -66 + d); c.lineTo(17 + d*.6, -66 + d); c.fill(); c.restore(); }
/* things in the air, in screen space */
function fallers(t, kind, a){ if(a <= .01) return; flat(); const n = kind === 'rain' ? 130 : 46; c.globalAlpha = a; for(let i=0;i<n;i++){ const R = rng(i + (kind.length*50)), z = .5 + R()*.9; if(kind === 'rain'){ const x = (R()*W*1.2 + t*40) % (W*1.2) - W*.1, y = ((R()*H + t*980*z) % (H + 80)) - 40; c.strokeStyle = 'rgba(236,246,255,.55)'; c.lineWidth = 1.3*z; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5*z, y + 24*z); c.stroke(); }
    else { const fall = kind === 'flowers' ? 95 : 42, x = ((R()*W*1.2 + t*22*z + Math.sin(t*1.2 + i)*26) % (W*1.2)) - W*.1, y = ((R()*H*1.1 + t*fall*z) % (H + 60)) - 30; c.save(); c.translate(x, y); c.rotate(t*(1 + R()) + i); c.fillStyle = { petals: ['#F9B9CE', '#FFDCE6', '#EE94B4'], leaves: ['#F2B94C', '#E0913C', '#C46A34'], snow: ['#FFFFFF', '#F4FAFF', '#FFFFFF'], flowers: ['#F7A93A', '#FFF4DE', '#F0637E'] }[kind][i % 3]; const r = (kind === 'flowers' ? 8 : 6)*z; c.beginPath(); if(kind === 'snow') c.arc(0, 0, r*.45, 0, TAU); else if(kind === 'flowers') for(let j=0;j<5;j++){ const b = j*TAU/5; c.moveTo(0, 0); c.arc(Math.cos(b)*r*.6, Math.sin(b)*r*.6, r*.52, 0, TAU); } else c.ellipse(0, 0, r, r*.5, 0, 0, TAU); c.fill(); if(kind === 'flowers'){ c.fillStyle = '#C8643E'; c.beginPath(); c.arc(0, 0, r*.3, 0, TAU); c.fill(); } c.restore(); } }
  c.globalAlpha = 1; land(); }

