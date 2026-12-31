/* The places of the poem along one road, x from west to east. The land meets the sky at y = 600; people stand near y = 704.
   -4200 the roof terrace (kausi) of Madan's house, -2200 a room inside it, 0-2700 Kathmandu (the house and the peepal at 1000-1350,
   Dharahara and Rani Pokhari behind), 3200-6200 the hill road (terraces, a rope bridge at 4600, a Sherpa village at 5600),
   6800-8800 the snow pass and Sagarmatha, 9200-10800 the high plateau, 11200-13600 Lhasa (the Potala at 12000, the market at 12900,
   the Yuthok bridge at 13300), 14400-16800 the forest on the way home (the clearing at 15200, Chyangba's hut at 16300). */
const KAUSI = -4200, ROOM = -2200, HOUSE = 1000, PEEPAL = 1360, RANI = 2250, TERRACE = 3700, BRIDGE = 4600, SHERPA = 5600, PASS = 7400, SAGAR = 8300, PLATEAU = 10000, POTALA = 12000, BAZAAR = 12900, YUTHOK = 13300, CLEARING = 15200, HUT = 16300;
const GY = 704; // where people stand

/* ---------- the ground: green valley, terraced hills, snow, brown plateau, deep forest ---------- */
const ZONE = [[-6000, '#9CCB62'], [2800, '#9CCB62'], [3300, '#A9C46A'], [6200, '#8FBF5E'], [6900, '#E9F0F4'], [8800, '#EEF3F6'], [9300, '#CDB98E'], [13900, '#C9B48A'], [14400, '#6FA858'], [18000, '#5E9A50']];
const zoneCol = x => { let i = ZONE.findIndex(z => z[0] > x); if(i <= 0) return ZONE[Math.max(0, i < 0 ? ZONE.length - 1 : 0)][1]; const a = ZONE[i - 1], b = ZONE[i]; return hex(a[1], b[1], (x - a[0])/(b[0] - a[0])); };
const snowAt = x => clamp((1100 - Math.abs(x - 7800))/400); // 0..1, how wintry it is here
const tibetAt = x => clamp(Math.min((x - 8900)/500, (14100 - x)/400));
function ground(t){
  const hg = c.createLinearGradient(VX0 - 100, 0, VX1 + 100, 0), n = 8; for(let i=0;i<=n;i++){ const x = lerp(VX0 - 100, VX1 + 100, i/n); hg.addColorStop(i/n, hex(zoneCol(x), lightNow[5], .25)); }
  c.fillStyle = hg; c.fillRect(VX0 - 100, 600, VX1 - VX0 + 200, Math.max(1200, VY1 - 600 + 100));
  const vg = c.createLinearGradient(0, 600, 0, 1000); vg.addColorStop(0, 'rgba(255,255,255,.22)'); vg.addColorStop(.25, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(40,60,40,.18)'); c.fillStyle = vg; c.fillRect(VX0 - 100, 600, VX1 - VX0 + 200, Math.max(1200, VY1 - 600 + 100));
  // the road
  c.fillStyle = 'rgba(214,190,140,.55)'; c.beginPath(); c.moveTo(VX0 - 50, 690); for(let x=Math.floor(VX0/80)*80 - 80;x<VX1 + 160;x+=80) c.lineTo(x, 690 + Math.sin(x*.002)*4); for(let x=Math.ceil(VX1/80)*80 + 80;x>VX0 - 160;x-=80) c.lineTo(x, 728 + Math.sin(x*.0017)*5); c.fill();
  // tufts and stones
  for(let i=Math.floor(VX0/46);i<VX1/46 + 1;i++){ const R = rng(i*13 + 1), x = i*46 + R()*30, y = 612 + R()*R()*300; if(Math.abs(y - 708) < 26) continue; const sn = snowAt(x), tb = tibetAt(x);
    if(R() < .35 + tb*.3){ c.fillStyle = hex('#A8A098', '#FFFFFF', sn*.7); c.beginPath(); c.ellipse(x, y, 7 + R()*12, 4 + R()*5, 0, Math.PI, 0); c.fill(); continue; }
    if(sn > .6) continue; const s = .6 + (y - 600)/260; c.strokeStyle = hex(hex('#5E9A4A', '#B49A6A', tb), lightNow[5], .3); c.lineWidth = 1.6*s; c.lineCap = 'round'; c.beginPath(); for(let j=-1;j<2;j++){ c.moveTo(x + j*3*s, y); c.quadraticCurveTo(x + j*5*s, y - 8*s, x + j*8*s + Math.sin(t*1.3 + i)*1.5, y - 14*s); } c.stroke(); }
}
/* far hills that turn white in the snow and brown on the plateau */
function farHills(){
  const sn = snowAt(cam.x), tb = tibetAt(cam.x);
  [[.3, 3, 76, 0], [.46, 8, 50, .55]].forEach(([p, seed, amp, k], j) => layer(p, () => { let col = hex(lightNow[3], lightNow[4], .35 + k); col = hex(col, '#EEF2F6', sn*.8); col = hex(col, '#B8A07A', tb*.75);
    const y = x => 566 + j*24 - amp*(.5 + .5*Math.sin(x*.0031 + seed)*Math.sin(x*.0013 + seed*2)) - 8*Math.sin(x*.013 + seed);
    const g = c.createLinearGradient(0, 480, 0, 640); g.addColorStop(0, col); g.addColorStop(1, hex(col, lightNow[2], .4)); c.fillStyle = g; c.beginPath(); c.moveTo(LX0 - 10, 660); for(let x=Math.floor(LX0/24)*24 - 24;x<LX1 + 48;x+=24) c.lineTo(x, y(x)); c.lineTo(LX1 + 20, 660); c.fill();
    if(j && sn < .5 && tb < .5){ for(let i=Math.floor(LX0/34);i<LX1/34 + 1;i++){ const R = rng(i*7 + 3), q = R(); if(q < .35) continue; const x = i*34 + q*26, s = 7 + R()*R()*20; c.fillStyle = hex(lightNow[4], '#3E7E62', .22 + R()*.22); c.beginPath(); c.ellipse(x, y(x) - s*.2, s*1.35, s, 0, 0, TAU); c.fill(); } } }));
}
/* the great peaks come close on the pass */
const NEAR = new Image(); NEAR.src = '../img/kailash.webp';
function bigPeaks(){ const a = clamp((1500 - Math.abs(cam.x - 7900))/600); if(a <= 0) return; layer(.24, () => { const im = PEAKS; if(!im.complete || !im.naturalWidth) return; const w = 3600, h = w*im.naturalHeight/im.naturalWidth; c.globalAlpha = a; c.drawImage(im, 7900*.24 - w/2, 640 - h*.8, w, h); c.globalAlpha = 1; });
  const b = clamp((900 - Math.abs(cam.x - SAGAR))/400); if(b > 0) layer(.4, () => { const im = NEAR; if(!im.complete || !im.naturalWidth) return; const w = 1500, h = w*im.naturalHeight/im.naturalWidth; c.globalAlpha = b*.95; c.drawImage(im, SAGAR*.4 - w/2, 640 - h*.9, w, h); c.globalAlpha = 1; }); }

/* ---------- Kathmandu ---------- */
const BRICK = '#B85A3E', WOOD = '#5A3424', TILE = '#8E3E2E';
function carvedWindow(g, x, y, w, h, open = 0){ g.fillStyle = WOOD; g.fillRect(x - w/2 - 8, y - h/2 - 10, w + 16, h + 20); g.fillStyle = '#3A2018'; g.fillRect(x - w/2, y - h/2, w, h); g.strokeStyle = '#8A5A34'; g.lineWidth = 2; for(let i=1;i<6;i++){ g.beginPath(); g.moveTo(x - w/2 + i*w/6, y - h/2); g.lineTo(x - w/2 + i*w/6, y + h/2); g.stroke(); } for(let i=1;i<4;i++){ g.beginPath(); g.moveTo(x - w/2, y - h/2 + i*h/4); g.lineTo(x + w/2, y - h/2 + i*h/4); g.stroke(); } g.fillStyle = '#7A4A2E'; g.fillRect(x - w/2 - 14, y - h/2 - 18, w + 28, 9); g.fillRect(x - w/2 - 14, y + h/2 + 9, w + 28, 9); }
function pagoda(g, x, y, s, n = 3, gold = '#E3B04B'){ g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#C8A47A'; for(let i=0;i<3;i++) g.fillRect(-90 + i*14, -18 - i*18, 180 - i*28, 18); let base = -54, w = 70; for(let i=0;i<n;i++){ g.fillStyle = BRICK; g.fillRect(-w*.6, base - 46, w*1.2, 46); g.fillStyle = WOOD; g.fillRect(-w*.6, base - 12, w*1.2, 6); g.fillStyle = TILE; g.beginPath(); g.moveTo(-w*1.25, base - 40); g.quadraticCurveTo(0, base - 72, w*1.25, base - 40); g.lineTo(w*.7, base - 70); g.lineTo(-w*.7, base - 70); g.fill(); base -= 66; w *= .76; } g.fillStyle = gold; g.beginPath(); g.moveTo(-10, base - 4); g.lineTo(10, base - 4); g.lineTo(0, base - 52); g.fill(); g.beginPath(); g.arc(0, base - 8, 9, 0, TAU); g.fill(); g.restore(); }
const skyline = () => sprite('ktm-skyline', 2400, 520, 1, g => { g.translate(0, 500);
  for(let i=0;i<26;i++){ const R = rng(i + 3), x = i*96 + R()*30, h = 60 + R()*90; g.fillStyle = ['#C8785A', '#B86A4E', '#D08A66'][i % 3]; g.fillRect(x, -h, 90, h); g.fillStyle = '#9A4A36'; g.beginPath(); g.moveTo(x - 8, -h); g.lineTo(x + 45, -h - 26); g.lineTo(x + 98, -h); g.fill(); g.fillStyle = 'rgba(60,30,20,.55)'; for(let k=0;k<3;k++) g.fillRect(x + 10 + k*27, -h + 18, 12, 18); }
  pagoda(g, 420, -40, .9, 3); pagoda(g, 1460, -60, 1.05, 5); pagoda(g, 2120, -36, .8, 2);
  // Dharahara, the tall white tower
  const dx = 900; g.fillStyle = '#F6F0E4'; g.beginPath(); g.moveTo(dx - 40, -60); g.lineTo(dx - 22, -380); g.lineTo(dx + 22, -380); g.lineTo(dx + 40, -60); g.fill(); g.fillStyle = '#E8DCC8'; for(let k=0;k<9;k++) g.fillRect(dx - 40 + k*2, -90 - k*32, 80 - k*4, 5); g.beginPath(); g.ellipse(dx, -392, 30, 18, 0, Math.PI, 0); g.fill(); g.fillStyle = '#E3B04B'; g.beginPath(); g.moveTo(dx - 5, -406); g.lineTo(dx + 5, -406); g.lineTo(dx, -460); g.fill();
  g.globalCompositeOperation = 'source-atop'; const f = g.createLinearGradient(0, -500, 0, 0); f.addColorStop(0, 'rgba(200,214,236,.55)'); f.addColorStop(1, 'rgba(200,214,236,.25)'); g.fillStyle = f; g.fillRect(0, -520, 2400, 520); });
function kathmandu(t){ if(VX1 < -200 || VX0 > 3100) return;
  layer(.6, () => { const sp = skyline(); c.drawImage(sp, 1600*.6 - 1200 + 300, 628 - 520, 2400, 520); });
  // Rani Pokhari: a square pond and the white temple in the middle
  if(VX1 > RANI - 500 && VX0 < RANI + 500){ c.fillStyle = '#E6DCC6'; c.fillRect(RANI - 300, 636, 600, 64); c.fillStyle = hex('#7CC4DC', lightNow[1], .3); c.fillRect(RANI - 280, 642, 560, 50); for(let i=0;i<14;i++){ const x = RANI - 270 + ((i*83 + t*10) % 540); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 652 + (i % 4)*9); c.lineTo(x + 22, 652 + (i % 4)*9); c.stroke(); }
    c.fillStyle = '#F8F4EA'; c.fillRect(RANI - 26, 600, 52, 50); c.beginPath(); c.moveTo(RANI - 34, 602); c.lineTo(RANI, 556); c.lineTo(RANI + 34, 602); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(RANI, 552, 6, 0, TAU); c.fill(); c.fillStyle = '#E6DCC6'; c.fillRect(RANI - 220, 664, 196, 8); }
  // Tundikhel's grass and its ring of trees
  [[2600, 640, .34, 0], [2760, 628, .3, 2], [2920, 646, .36, 1], [180, 640, .32, 3], [-60, 650, .4, 1]].forEach(g => tree(...g, t));
  passers(-200, 3000, 652, 7, t, 3); passers(1700, 3000, 676, 3, t, 8);
  if(VX1 > HOUSE - 700 && VX0 < PEEPAL + 500){ peepal(PEEPAL, 700, t); house(HOUSE, 700, t); chautari(PEEPAL + 10, 712); pigeons(PEEPAL - 140, 712, t); }
}
function peepal(x, y, t){ c.save(); c.translate(x, y); contact(0, 0, 200, .2); c.strokeStyle = '#7A5A44'; c.lineCap = 'round'; c.lineWidth = 46; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-10, -120, 0, -230); c.stroke(); c.lineWidth = 18; [[-1, -200, -150, -330], [1, -210, 150, -340], [0, -230, -20, -420], [-1, -150, -200, -250], [1, -160, 190, -260]].forEach(([d, y0, ex, ey]) => { c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(ex*.4, y0 - 60, ex, ey); c.stroke(); });
  const R = rng(9); for(let i=0;i<520;i++){ const a = R()*TAU, r = Math.sqrt(R()), lx = Math.cos(a)*r*270, ly = -330 + Math.sin(a)*r*150; c.save(); c.translate(lx, ly); c.rotate(R()*TAU + Math.sin(t*1.5 + i)*.25); c.scale(.85, .85); c.fillStyle = ['#3E8A56', '#5BA85A', '#82C563', '#4E9A50'][i % 4]; leaf(); c.restore(); }
  c.restore(); }
function chautari(x, y){ c.fillStyle = '#B8A890'; c.beginPath(); c.moveTo(x - 230, y); c.lineTo(x + 230, y); c.lineTo(x + 210, y - 34); c.lineTo(x - 210, y - 34); c.fill(); c.fillStyle = '#CDBEA2'; c.fillRect(x - 214, y - 40, 428, 8); }
const houseArt = () => sprite('house', 620, 640, 1.4, g => { g.translate(310, 620);
  g.fillStyle = BRICK; g.fillRect(-250, -420, 500, 420); g.strokeStyle = 'rgba(90,30,20,.22)'; g.lineWidth = 1; for(let y=-410;y<0;y+=14){ g.beginPath(); g.moveTo(-250, y); g.lineTo(250, y); g.stroke(); }
  g.fillStyle = WOOD; g.fillRect(-256, -150, 512, 12); g.fillRect(-256, -290, 512, 12); g.fillRect(-256, -430, 512, 14);
  // door and windows
  g.fillStyle = '#3A2018'; g.fillRect(-46, -120, 92, 120); g.fillStyle = '#7A4A2E'; g.fillRect(-58, -132, 116, 12); g.fillRect(-58, -132, 12, 132); g.fillRect(46, -132, 12, 132);
  carvedWindow(g, -150, -70, 60, 60); carvedWindow(g, 150, -70, 60, 60); carvedWindow(g, -150, -215, 64, 70); carvedWindow(g, 150, -215, 64, 70); carvedWindow(g, 0, -360, 150, 70);
  // the roof terrace, with its low wall and flower pots
  g.fillStyle = '#C8785A'; g.fillRect(-250, -470, 500, 40); g.fillStyle = '#E8D8C0'; g.fillRect(-256, -476, 512, 8);
  [[-200, '#E8546A'], [-120, '#F2C46B'], [130, '#F06A8A'], [210, '#FFFFFF']].forEach(([x, f]) => { g.fillStyle = '#B85A3E'; g.beginPath(); g.moveTo(x - 14, -476); g.lineTo(x + 14, -476); g.lineTo(x + 10, -500); g.lineTo(x - 10, -500); g.fill(); g.fillStyle = '#4E9A50'; g.beginPath(); g.arc(x, -510, 14, 0, TAU); g.fill(); g.fillStyle = f; for(let k=0;k<4;k++){ g.beginPath(); g.arc(x - 8 + k*5, -516 + (k % 2)*6, 4, 0, TAU); g.fill(); } });
  g.fillStyle = TILE; g.beginPath(); g.moveTo(-60, -476); g.lineTo(60, -476); g.lineTo(40, -600); g.lineTo(-40, -600); g.fill(); g.fillStyle = '#9A4A36'; g.beginPath(); g.moveTo(-90, -560); g.quadraticCurveTo(0, -630, 90, -560); g.lineTo(50, -600); g.lineTo(-50, -600); g.fill();
});
function house(x, y, t){ const k = .8; contact(x, y, 260, .22); const a = houseArt(); c.drawImage(a, x - 310*k, y - 620*k, 620*k, 640*k); }

/* people going about their day, far behind the actors: they walk to and fro between x0 and x1 */
const WHO = ['neighbour', 'neighbour2', 'friend', 'naini', 'didi', 'sahu'];
function passers(x0, x1, y, n, t, seed, kinds = WHO, s = .5){ if(VX1 < x0 - 100 || VX0 > x1 + 100) return; const R = rng(seed); for(let i=0;i<n;i++){ const L = x1 - x0, v = 16 + R()*14, off = R()*L*2, p = ((t*v + off) % (2*L)), dir = p < L ? 1 : -1, x = dir > 0 ? x0 + p : x1 - (p - L); act(kinds[i % kinds.length], x, y + R()*8, { s, dir, walk: 1, ph: x/12, noShadow: false, t }); } }
function pigeons(x, y, t, n = 6){ for(let i=0;i<n;i++){ const R = rng(i + Math.round(x)), px = x + (i - n/2)*22 + Math.sin(t*.7 + i)*6, hop = Math.max(0, Math.sin(t*3 + i*2))*3; c.save(); c.translate(px, y - hop); c.scale(R() < .5 ? 1 : -1, 1); c.fillStyle = ['#8A8E9E', '#9A9EAE', '#7A7E8E'][i % 3]; c.beginPath(); c.ellipse(0, -6, 9, 5.5, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(7, -11, 3.6, 0, TAU); c.fill(); c.fillStyle = '#5E9A8A'; c.beginPath(); c.arc(6, -8, 2.4, 0, TAU); c.fill(); c.fillStyle = '#E8862E'; c.fillRect(10, -11.5, 3, 1.4); c.restore(); } }

/* ---------- the hill road ---------- */
function rhodo(x, y, s, t){ c.save(); c.translate(x, y); c.scale(s, s); contact(0, 0, 70, .2); c.strokeStyle = '#6A4A3A'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-4, -70); c.moveTo(-2, -50); c.lineTo(-40, -96); c.moveTo(-2, -60); c.lineTo(34, -104); c.stroke(); const R = rng(Math.round(x)); for(let i=0;i<34;i++){ const a = R()*TAU, r = Math.sqrt(R()); c.fillStyle = ['#3E7A4E', '#4E8A56', '#5E9A5A'][i % 3]; c.beginPath(); c.ellipse(Math.cos(a)*r*80, -110 + Math.sin(a)*r*46, 16, 11, a, 0, TAU); c.fill(); } for(let i=0;i<24;i++){ const a = R()*TAU, r = Math.sqrt(R()); c.fillStyle = ['#D8303E', '#E8465A', '#C8203A'][i % 3]; c.beginPath(); c.arc(Math.cos(a)*r*74, -112 + Math.sin(a)*r*42 + Math.sin(t + i)*1, 6.5, 0, TAU); c.fill(); } c.restore(); }
function terraces(t){ if(VX1 < 3000 || VX0 > 6400) return;
  layer(.8, () => { for(let r=0;r<6;r++){ const y = 600 - r*22; c.fillStyle = hex(hex('#A8C86A', '#8AB45A', r/6), lightNow[4], .3); c.beginPath(); c.moveTo(TERRACE*.8 - 900 + r*60, 640); for(let x=TERRACE*.8 - 900 + r*60;x<TERRACE*.8 + 900 - r*60;x+=40) c.lineTo(x, y + Math.sin(x*.01 + r)*4); c.lineTo(TERRACE*.8 + 900 - r*60, 640); c.fill(); c.strokeStyle = 'rgba(120,90,50,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(TERRACE*.8 - 880 + r*60, y + 3); c.lineTo(TERRACE*.8 + 880 - r*60, y + 3); c.stroke(); } });
  [[3300, 650, .7], [3520, 636, .55], [4060, 660, .8], [4300, 640, .6], [5100, 650, .75], [5330, 636, .6], [5950, 652, .7], [6150, 640, .6]].forEach(([x, y, s]) => rhodo(x, y, s, t));
  // the gorge and its rope bridge
  if(VX1 > BRIDGE - 500 && VX0 < BRIDGE + 500){ c.fillStyle = '#6A7A8A'; c.beginPath(); c.moveTo(BRIDGE - 260, 600); c.quadraticCurveTo(BRIDGE - 120, 700, BRIDGE - 100, 760); c.lineTo(BRIDGE + 100, 760); c.quadraticCurveTo(BRIDGE + 120, 700, BRIDGE + 260, 600); c.fill(); c.fillStyle = hex('#9AD0E0', lightNow[1], .3); c.fillRect(BRIDGE - 100, 740, 200, 30); for(let i=0;i<8;i++){ const x = BRIDGE - 96 + ((i*29 + t*40) % 190); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 748 + (i % 3)*6); c.lineTo(x + 10, 748 + (i % 3)*6); c.stroke(); }
    c.strokeStyle = '#7A5A3A'; c.lineWidth = 3; [0, 1].forEach(k => { c.beginPath(); c.moveTo(BRIDGE - 260, 620 - k*40); c.quadraticCurveTo(BRIDGE, 690 - k*40 + Math.sin(t)*3, BRIDGE + 260, 620 - k*40); c.stroke(); }); for(let i=0;i<=26;i++){ const q = i/26, x = BRIDGE - 260 + q*520, sag = 4*q*(1 - q)*70; c.beginPath(); c.moveTo(x, 620 + sag - 40 + Math.sin(t)*3*4*q*(1 - q)); c.lineTo(x, 620 + sag + Math.sin(t)*3*4*q*(1 - q)); c.stroke(); }
    [[-1, '#E8546A'], [1, '#3E8AD0']].forEach(([d, col]) => { c.strokeStyle = '#6A4A3A'; c.lineWidth = 6; c.beginPath(); c.moveTo(BRIDGE + d*262, 640); c.lineTo(BRIDGE + d*262, 560); c.stroke(); }); }
  if(VX1 > SHERPA - 700 && VX0 < SHERPA + 700) sherpaVillage(t);
}
function flags(x0, y0, x1, y1, t, n = 14){ c.strokeStyle = 'rgba(90,70,60,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1)/2, Math.max(y0, y1) + 30, x1, y1); c.stroke(); const C = ['#3E7AD0', '#F4F2EC', '#D8303E', '#3E9A5A', '#F2C43A']; for(let i=1;i<n;i++){ const q = i/n, x = lerp(x0, x1, q), y = lerp(y0, y1, q) + 4*q*(1 - q)*30 + (Math.max(y0, y1) - lerp(y0, y1, q))*0; c.save(); c.translate(x, y); c.rotate(Math.sin(t*3 + i)*.2); c.fillStyle = C[i % 5]; c.fillRect(-6, 0, 13, 16); c.restore(); } }
function chorten(x, y, s){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#F4F0E6'; c.fillRect(-50, -30, 100, 30); c.fillRect(-38, -50, 76, 20); c.beginPath(); c.arc(0, -70, 30, Math.PI, 0); c.fill(); c.fillRect(-30, -70, 60, 20); c.fillStyle = GOLD; c.beginPath(); c.moveTo(-10, -98); c.lineTo(10, -98); c.lineTo(3, -150); c.lineTo(-3, -150); c.fill(); for(let i=0;i<6;i++) c.fillRect(-10 + i*.8, -108 - i*7, 20 - i*1.6, 3); c.fillStyle = '#C8403A'; c.beginPath(); c.arc(0, -155, 5, 0, TAU); c.fill(); c.restore(); }
function stoneHouse(x, y, s, roof = '#5A4E4A'){ c.save(); c.translate(x, y); c.scale(s, s); contact(0, 0, 150, .2); c.fillStyle = '#E8E0D2'; c.fillRect(-110, -110, 220, 110); c.fillStyle = 'rgba(120,100,80,.25)'; for(let i=0;i<9;i++) for(let j=0;j<4;j++) c.fillRect(-106 + i*24 + (j % 2)*12, -104 + j*26, 20, 3); c.fillStyle = '#3A2A22'; c.fillRect(-20, -70, 40, 70); c.fillStyle = '#5A3A2A'; [-70, 60].forEach(wx => c.fillRect(wx, -84, 26, 26)); c.fillStyle = roof; c.fillRect(-122, -124, 244, 16); c.fillStyle = '#8A5A3A'; for(let i=0;i<10;i++) c.fillRect(-118 + i*24, -132, 14, 10); c.restore(); }
function sherpaVillage(t){ stoneHouse(SHERPA - 380, 652, .75); stoneHouse(SHERPA + 360, 646, .65); chorten(SHERPA - 40, 640, .9); flags(SHERPA - 40, 500, SHERPA - 380, 560, t); flags(SHERPA - 40, 500, SHERPA + 360, 570, t); }

/* ---------- the snow pass ---------- */
function snowPass(t){ if(VX1 < 6600 || VX0 > 9000) return;
  for(let i=0;i<9;i++){ const R = rng(i + 70), x = 6800 + i*260 + R()*80, y = 640 + R()*30; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(x, y, 110 + R()*80, 26, 0, Math.PI, 0); c.fill(); c.fillStyle = 'rgba(150,170,200,.25)'; c.beginPath(); c.ellipse(x + 20, y, 90, 12, 0, Math.PI, 0); c.fill(); }
  const cx = PASS; c.fillStyle = '#9A9088'; for(let i=0;i<7;i++){ c.beginPath(); c.ellipse(cx + (i - 3)*16, 666 - Math.abs(i - 3)*-0 - (3 - Math.abs(i - 3))*12, 16, 11, 0, 0, TAU); c.fill(); } c.strokeStyle = '#6A4A3A'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx, 640); c.lineTo(cx, 520); c.stroke(); flags(cx, 524, cx - 340, 640, t, 16); flags(cx, 524, cx + 340, 646, t, 16);
  // a stone cairn on the pass and pines below it
  [6650, 6760, 8900, 9000].forEach((x, i) => pine(x, 650 + (i % 2)*8, .5, t)); }

/* ---------- the plateau ---------- */
function yak(x, y, s, t, o = {}){ c.save(); c.translate(x, y); c.scale(s*(o.dir || 1), s); contact(0, 0, 70, .2); const w = o.walk ? Math.sin(t*5) * 8 : 0; c.strokeStyle = '#2E2624'; c.lineWidth = 9; c.lineCap = 'round'; [[-40, 1], [-26, -1], [30, 1], [44, -1]].forEach(([lx, d]) => { c.beginPath(); c.moveTo(lx, -40); c.lineTo(lx + w*d, -2); c.stroke(); });
  c.fillStyle = '#3A302C'; c.beginPath(); c.moveTo(-60, -40); c.quadraticCurveTo(-64, -96, -10, -96); c.quadraticCurveTo(40, -104, 56, -70); c.quadraticCurveTo(70, -40, 50, -30); c.lineTo(-56, -28); c.fill(); c.fillStyle = '#2A2220'; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-56 + i*8, -34); c.lineTo(-54 + i*8 + Math.sin(t + i)*2, -14); c.lineTo(-50 + i*8, -34); c.fill(); }
  c.fillStyle = '#3A302C'; c.beginPath(); c.ellipse(66, -60, 18, 15, .4, 0, TAU); c.fill(); c.strokeStyle = '#E8DCC8'; c.lineWidth = 4; c.beginPath(); c.moveTo(62, -72); c.quadraticCurveTo(58, -92, 72, -96); c.moveTo(72, -70); c.quadraticCurveTo(84, -86, 80, -98); c.stroke(); c.fillStyle = '#FFF'; c.beginPath(); c.arc(74, -62, 2, 0, TAU); c.fill(); if(o.load){ c.fillStyle = o.load; c.fillRect(-30, -116, 60, 26); c.strokeStyle = '#6A4A3A'; c.lineWidth = 2; c.strokeRect(-30, -116, 60, 26); } c.restore(); }
function tent(x, y, s){ c.save(); c.translate(x, y); c.scale(s, s); contact(0, 0, 110, .2); c.fillStyle = '#3A3230'; c.beginPath(); c.moveTo(-100, 0); c.lineTo(-70, -70); c.lineTo(70, -70); c.lineTo(100, 0); c.fill(); c.fillStyle = '#F4F0E6'; c.beginPath(); c.moveTo(-74, -66); c.lineTo(0, -70); c.lineTo(74, -66); c.lineTo(60, -54); c.lineTo(-60, -54); c.fill(); c.fillStyle = '#1E1A18'; c.fillRect(-14, -40, 28, 40); c.restore(); }
function plateau(t){ if(VX1 < 9000 || VX0 > 11200) return; tent(PLATEAU - 420, 650, .8); tent(PLATEAU + 480, 642, .6); yak(PLATEAU - 200, 660, .8, t); yak(PLATEAU + 260, 650, .6, t, { dir: -1 }); flags(PLATEAU - 420, 560, PLATEAU - 140, 600, t, 10); }

/* ---------- Lhasa ---------- */
const potalaArt = () => sprite('potala', 1500, 760, 1.2, g => { g.translate(750, 740);
  // the rock it stands on
  g.fillStyle = '#A89A84'; g.beginPath(); g.moveTo(-750, 0); g.quadraticCurveTo(-520, -150, -300, -170); g.lineTo(300, -180); g.quadraticCurveTo(560, -150, 750, 0); g.fill();
  // the white palace with its sloping walls
  const wing = (x0, x1, y0, h, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + 14, y0 - h); g.lineTo(x1 - 14, y0 - h); g.lineTo(x1, y0); g.fill(); g.fillStyle = '#3A2A2A'; for(let r=0;r<Math.floor(h/36);r++) for(let x=x0 + 30;x<x1 - 30;x+=34) g.fillRect(x, y0 - 30 - r*36, 12, 16); g.fillStyle = '#7A2A2A'; g.fillRect(x0 + 14, y0 - h, x1 - x0 - 28, 10); };
  wing(-620, -160, -150, 220, '#F6F2E8'); wing(160, 640, -150, 210, '#F6F2E8'); wing(-200, 220, -170, 380, '#A8343A'); wing(-120, 140, -550, 90, '#A8343A');
  // gold roofs
  [[-90, -560], [0, -580], [90, -560], [-330, -380], [360, -370]].forEach(([x, y]) => { g.fillStyle = '#E3B04B'; g.beginPath(); g.moveTo(x - 46, y); g.quadraticCurveTo(x, y - 26, x + 46, y); g.lineTo(x + 30, y - 22); g.lineTo(x - 30, y - 22); g.fill(); g.beginPath(); g.moveTo(x - 6, y - 22); g.lineTo(x + 6, y - 22); g.lineTo(x, y - 46); g.fill(); });
  // the stairs that zigzag up the front
  g.strokeStyle = '#E8E0D0'; g.lineWidth = 10; g.beginPath(); g.moveTo(-560, -10); g.lineTo(-300, -150); g.lineTo(-500, -150); g.lineTo(-240, -320); g.stroke(); g.beginPath(); g.moveTo(560, -10); g.lineTo(300, -150); g.lineTo(500, -150); g.lineTo(240, -320); g.stroke();
});
function lhasa(t){ if(VX1 < 11000 || VX0 > 14000) return;
  layer(.85, () => { const a = potalaArt(), X = POTALA*.85; c.drawImage(a, X - 750, 640 - 740, 1500, 760); });
  // the market: low white houses with dark windows, awnings and prayer flags
  for(let i=0;i<7;i++){ const x = BAZAAR - 520 + i*170; c.fillStyle = '#F2EDE2'; c.fillRect(x - 70, 560, 140, 90); c.fillStyle = '#3A2A2A'; c.fillRect(x - 50, 590, 22, 26); c.fillRect(x + 22, 590, 22, 26); c.fillStyle = ['#C8403A', '#3E7AD0', '#E3B04B'][i % 3]; c.beginPath(); c.moveTo(x - 76, 626); c.lineTo(x + 76, 626); c.lineTo(x + 60, 646); c.lineTo(x - 60, 646); c.fill(); c.fillStyle = '#7A2A2A'; c.fillRect(x - 70, 556, 140, 8); }
  flags(BAZAAR - 520, 520, BAZAAR + 520, 520, t, 30);
  // the Yuthok bridge: a little covered bridge with a turquoise roof
  if(VX1 > YUTHOK - 400 && VX0 < YUTHOK + 400){ c.fillStyle = hex('#8ACCE0', lightNow[1], .3); c.fillRect(YUTHOK - 400, 690, 800, 46); c.fillStyle = '#D8CEC0'; c.fillRect(YUTHOK - 150, 640, 300, 40); c.fillStyle = '#B83A3A'; for(let i=0;i<6;i++) c.fillRect(YUTHOK - 140 + i*56, 600, 12, 44); c.fillStyle = '#2EA89A'; c.beginPath(); c.moveTo(YUTHOK - 170, 604); c.quadraticCurveTo(YUTHOK, 570, YUTHOK + 170, 604); c.lineTo(YUTHOK + 150, 586); c.lineTo(YUTHOK - 150, 586); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(YUTHOK, 572, 7, 0, TAU); c.fill(); }
}
function monk(x, y, s, t, dir = 1){ act('lama', x, y, { s, dir, t, handN: [24, -96], walk: 0 }); }

/* ---------- the forest on the way home ---------- */
function forest(t){ if(VX1 < 14200 || VX0 > 17000) return;
  for(let i=0;i<30;i++){ const R = rng(i + 300), x = 14300 + i*90 + R()*60, y = 600 + R()*44; if(Math.abs(x - CLEARING) < 260 || Math.abs(x - HUT) < 330) continue; (R() < .55 ? pine : (a, b, s, tt) => tree(a, b, s*.8, i % 4, tt))(x, y, .5 + R()*.5, t); }
  if(VX1 > HUT - 600 && VX0 < HUT + 600) hut2(HUT, 660, t);
}
function hut2(x, y, t){ contact(x, y, 240, .22); c.fillStyle = '#C8A47A'; c.fillRect(x - 170, y - 130, 340, 130); c.fillStyle = 'rgba(110,70,40,.25)'; for(let i=0;i<6;i++) c.fillRect(x - 170, y - 120 + i*20, 340, 2);
  c.fillStyle = '#F2E6CC'; [[-120, '#E8546A'], [110, '#3E9A5A']].forEach(([dx, col]) => { c.fillStyle = col; c.beginPath(); c.arc(x + dx, y - 70, 10, 0, TAU); c.fill(); c.fillStyle = '#F6C24A'; c.beginPath(); c.arc(x + dx, y - 70, 4, 0, TAU); c.fill(); }); // flower patterns on the dung plaster
  c.fillStyle = '#3A2A22'; c.fillRect(x - 26, y - 90, 52, 90); c.fillStyle = '#6A4A3A'; c.beginPath(); c.moveTo(x - 200, y - 124); c.lineTo(x, y - 210); c.lineTo(x + 200, y - 124); c.fill(); c.fillStyle = '#8A6A4A'; for(let i=0;i<8;i++){ c.fillRect(x - 190 + i*48, y - 136 + Math.abs(i - 3.5)*-8 + 0, 40, 6); }
  c.strokeStyle = 'rgba(200,200,210,.5)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 110, y - 200); c.bezierCurveTo(x + 130, y - 260, x + 90 + Math.sin(t)*14, y - 300, x + 120, y - 360); c.stroke(); // smoke
  flags(x - 200, y - 124, x - 420, y - 40, t, 10);
  yak(x + 330, y + 20, .7, t, { dir: -1 }); yak(x + 440, y + 6, .55, t); }

/* ---------- inside the house ---------- */
function room(t, o = {}){ if(VX1 < ROOM - 1600 || VX0 > ROOM + 1600) return; const x0 = ROOM - 1700, x1 = ROOM + 1700;
  const g = c.createLinearGradient(0, -200, 0, 720); g.addColorStop(0, '#C89070'); g.addColorStop(1, '#E2B48E'); c.fillStyle = g; c.fillRect(x0, -600, x1 - x0, 1320);
  c.fillStyle = '#B87A58'; c.fillRect(x0, 600, x1 - x0, 20); c.fillStyle = '#C88E62'; c.fillRect(x0, 712, x1 - x0, 900); c.fillStyle = 'rgba(120,70,40,.18)'; for(let i=0;i<12;i++) c.fillRect(x0, 730 + i*26, x1 - x0, 2); // mud floor, wiped smooth
  c.fillStyle = WOOD; for(let i=0;i<9;i++) c.fillRect(x0 + i*380, 170, 22, 450); c.fillRect(x0, 160, x1 - x0, 18);
  // the carved window: day or night outside
  const wx = ROOM - 330, wy = 380; c.fillStyle = WOOD; c.fillRect(wx - 130, wy - 120, 260, 240); c.fillStyle = o.night ? '#2E3A6A' : '#BFE4F4'; c.fillRect(wx - 110, wy - 100, 220, 200); if(o.night){ c.fillStyle = '#FFFDE8'; c.beginPath(); c.arc(wx + 50, wy - 40, 18, 0, TAU); c.fill(); for(let i=0;i<10;i++){ const R = rng(i + 4); c.fillRect(wx - 100 + R()*200, wy - 90 + R()*120, 2, 2); } } else { c.fillStyle = '#E8F4F8'; c.beginPath(); c.ellipse(wx - 20, wy + 30, 70, 20, 0, 0, TAU); c.fill(); }
  c.strokeStyle = '#7A4A2E'; c.lineWidth = 5; for(let i=1;i<5;i++){ c.beginPath(); c.moveTo(wx - 110 + i*44, wy - 100); c.lineTo(wx - 110 + i*44, wy + 100); c.stroke(); } for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(wx - 110, wy - 100 + i*50); c.lineTo(wx + 110, wy - 100 + i*50); c.stroke(); }
  // a shelf with a brass water pot, and the oil lamp on its stand
  c.fillStyle = '#7A4A2E'; c.fillRect(ROOM + 260, 420, 240, 12); c.fillStyle = '#D8A040'; c.beginPath(); c.ellipse(ROOM + 320, 396, 28, 26, 0, 0, TAU); c.fill(); c.fillRect(ROOM + 308, 360, 24, 14); c.fillStyle = '#C8C0B0'; c.beginPath(); c.ellipse(ROOM + 420, 400, 22, 20, 0, 0, TAU); c.fill();
  const lx = ROOM + 560, lit = o.lamp ?? 1; c.strokeStyle = '#B88A3A'; c.lineWidth = 7; c.beginPath(); c.moveTo(lx, 712); c.lineTo(lx, 560); c.stroke(); c.fillStyle = '#C8963E'; c.beginPath(); c.ellipse(lx, 712, 34, 8, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(lx, 556, 26, 8, 0, 0, TAU); c.fill();
  if(lit > 0){ const f = lit*(.85 + .15*Math.sin(t*9) + .06*Math.sin(t*23)); glow(lx, 530, 260*lit, 'rgba(255,200,110,.5)', f); c.fillStyle = '#FFB53E'; c.beginPath(); c.moveTo(lx - 6, 552); c.quadraticCurveTo(lx - 7, 536, lx + Math.sin(t*9)*2, 520 - 6*lit); c.quadraticCurveTo(lx + 7, 536, lx + 6, 552); c.fill(); }
  if(o.bed){ const bx = ROOM + 60; c.fillStyle = '#6A4A34'; c.fillRect(bx - 210, 660, 18, 52); c.fillRect(bx + 192, 660, 18, 52); c.fillStyle = '#F4EEE2'; c.beginPath(); c.roundRect(bx - 220, 630, 440, 40, 10); c.fill(); c.fillStyle = '#C8483A'; c.beginPath(); c.roundRect(bx - 220, 646, 440, 16, 6); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(bx - 170, 626, 50, 16, 0, 0, TAU); c.fill(); }
}
/* ---------- the roof terrace at night ---------- */
function kausi(t, o = {}){ if(VX1 < KAUSI - 1600 || VX0 > KAUSI + 1600) return;
  layer(.6, () => { c.save(); c.translate(KAUSI*.6 - 1200 + 0, 0); const sp = skyline(); c.drawImage(sp, 0, 640 - 520 + 20, 2400, 520); c.restore(); });
  // the floor of the terrace and its low wall in front
  c.fillStyle = '#C89A78'; c.fillRect(KAUSI - 1700, 690, 3400, 900); c.fillStyle = 'rgba(120,70,40,.2)'; for(let i=-14;i<15;i++){ c.beginPath(); c.moveTo(KAUSI + i*120, 690); c.lineTo(KAUSI + i*170, 1100); c.lineWidth = 2; c.strokeStyle = 'rgba(120,70,40,.18)'; c.stroke(); }
  c.fillStyle = '#B86A4E'; c.fillRect(KAUSI - 1700, 640, 3400, 54); c.fillStyle = '#E8D8C0'; c.fillRect(KAUSI - 1700, 634, 3400, 10);
  // flower pots: the kewara and the rose
  [[-420, '#FFFFFF', 'kewara'], [-300, '#E8465A', 'rose'], [330, '#F06A8A', 'rose'], [450, '#F2C46B', 'marigold']].forEach(([dx, col, kind], i) => { const x = KAUSI + dx; c.fillStyle = '#A8503A'; c.beginPath(); c.moveTo(x - 26, 640); c.lineTo(x + 26, 640); c.lineTo(x + 20, 590); c.lineTo(x - 20, 590); c.fill(); c.strokeStyle = '#3E7A4A'; c.lineWidth = 4; for(let j=-2;j<3;j++){ c.beginPath(); c.moveTo(x, 590); c.quadraticCurveTo(x + j*14, 560, x + j*18 + Math.sin(t*1.2 + j + i)*3, 520 - Math.abs(j)*10); c.stroke(); } c.fillStyle = col; for(let j=0;j<5;j++){ c.beginPath(); c.arc(x - 20 + j*10 + Math.sin(t + j)*1.5, 522 + (j % 2)*14, kind === 'kewara' ? 5 : 8, 0, TAU); c.fill(); } });
}
/* ---------- the heavens, for the end ---------- */
function heavens(t, a = 1){ if(a <= .01) return; fade(a, () => { for(let i=0;i<10;i++){ const R = rng(i + 900); puff(-600 + R()*3400 + Math.sin(t*.1 + i)*30, -1100 - R()*500, 500 + R()*400, i, .95); } glow(1000, -1500, 600, 'rgba(255,236,190,.8)', .8); }); }

function places(t){ kathmandu(t); terraces(t); snowPass(t); plateau(t); lhasa(t); forest(t); }
