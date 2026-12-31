/* The country of The Wind in the Willows, laid out along one long line, x from west to east. The land meets the sky at y = 600; people stand at y = 704.
   -1600 to 300 the Mole's meadow; 560-7900 the River (the Rat's hole at 1700, the Wild Wood seen across it at 3300, the backwater, weir and mill at 4400, the Piper's island at 5800, the boat-house and the creek bridge at 6600-6700 where the river ends, Toad Hall on its lawns at 7400);
   8400 Toad Hall's stable-yard; 9000-12800 the high road and the common (the camp at 10000, the crash at 11400, the little town and its station at 12600);
   14000-17200 the Wild Wood (the old beech at 15000, the Badger's dell at 16200, the edge of the wood at 17200); 18200-19800 the fields, the lane and the wheatfield;
   20600 the village in the snow; 23000-24600 the town (the Red Lion at 23000, the market at 23700, the castle at 24600); 26000-29400 the railway (the station at 26000, the tunnel at 28400, the wood beyond);
   31000-33200 the canal; 34200 the common with the caravan; 35400-36200 the high road again and the horse-pond.
   Rooms are far to the west: see INSIDE below. */
const MEADOW = -900, RIVER0 = 560, RATHOLE = 1700, BACKWATER = 4400, ISLAND = 5800, TOADHALL = 7400, RIVER1 = 6760, STABLE = 8500, BOATHOUSE = 6600, CREEK = 6680,
  ROAD = 9200, CAMP = 10000, CRASH = 11400, LITTLETOWN = 12600, WOOD0 = 14000, BEECH = 15000, DELL = 16200, WOODEDGE = 17300,
  FIELDS = 18400, LANE = 19000, WHEAT = 19700, VILLAGE = 20700, TOWN = 23000, MARKET = 23700, CASTLE = 24700,
  STATION = 26000, TUNNEL = 28400, NIGHTWOOD = 29400, CANAL0 = 31000, CANAL1 = 33200, GORSE = 34200, HIGHROAD = 35300, POND = 36100;
const GY = 704; // where people stand
let SNOW = 0;   // how much snow lies on the land, set by each scene (film.js)
const WATER = [[RIVER0, RIVER1, 616, 700], [CANAL0, CANAL1, 640, 694]]; // stretches of water: x0, x1, far bank, near bank
const waterAt = x => WATER.find(([a, b]) => x > a - 10 && x < b + 10);
const woodAt = x => clamp(Math.min((x - WOOD0)/500, (WOODEDGE - x)/300)); // 0..1, how deep in the Wild Wood
const ZONE = [[-60000, '#9CCB62'], [13400, '#9CCB62'], [14000, '#6E9A56'], [17300, '#6E9A56'], [17800, '#A6C866'], [19300, '#B8C468'], [20200, '#9CCB62'], [36500, '#9CCB62']];
const zoneCol = x => { let i = ZONE.findIndex(z => z[0] > x); if(i <= 0) return ZONE[Math.max(0, i < 0 ? ZONE.length - 1 : 0)][1]; const a = ZONE[i - 1], b = ZONE[i]; return hex(a[1], b[1], (x - a[0])/(b[0] - a[0])); };
const ROADS = [[8300, 13200], [17200, 17900], [18600, 19300], [20200, 21200], [22400, 26400], [34000, 36600]];
const roadAt = x => ROADS.some(([a, b]) => x > a && x < b);

/* ---------- the ground ---------- */
function ground(t){
  const X0 = VX0 - 100, X1 = VX1 + 100, hg = c.createLinearGradient(X0, 0, X1, 0), n = 8; for(let i=0;i<=n;i++){ const x = lerp(X0, X1, i/n); hg.addColorStop(i/n, hex(hex(zoneCol(x), lightNow[5], .25), '#F4F6F8', SNOW*.85)); }
  c.fillStyle = hg; c.fillRect(X0, 600, X1 - X0, Math.max(1200, VY1 - 600 + 100));
  const vg = c.createLinearGradient(X0, 600, X0, 1000); vg.addColorStop(0, 'rgba(255,255,255,.22)'); vg.addColorStop(.25, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(40,60,40,.18)'); c.fillStyle = vg; c.fillRect(X0, 600, X1 - X0, Math.max(1200, VY1 - 600 + 100));
  // roads: a pale dusty band where people walk
  for(const [a, b] of ROADS){ if(b < X0 || a > X1) continue; const ra = Math.max(a, X0 - 60), rb = Math.min(b, X1 + 60); c.fillStyle = SNOW > .5 ? 'rgba(220,214,206,.55)' : 'rgba(222,200,150,.6)'; c.beginPath(); c.moveTo(ra, 690); for(let x=Math.floor(ra/80)*80;x<rb + 80;x+=80) c.lineTo(Math.min(x, rb), 690 + Math.sin(x*.002)*4); for(let x=Math.ceil(rb/80)*80;x>ra - 80;x-=80) c.lineTo(Math.max(x, ra), 730 + Math.sin(x*.0017)*5); c.fill(); }
  // tufts, stones and flowers
  for(let i=Math.floor(X0/42);i<X1/42 + 1;i++){ const R = rng(i*13 + 1), x = i*42 + R()*30, y = 606 + R()*R()*320; if(Math.abs(y - 708) < 22) continue; const wa = waterAt(x); if(wa && y > wa[2] - 4 && y < wa[3] + 6) continue;
    if(R() < .16){ c.fillStyle = hex('#A8A098', '#FFFFFF', SNOW*.8); c.beginPath(); c.ellipse(x, y, 6 + R()*10, 3 + R()*4, 0, Math.PI, 0); c.fill(); continue; }
    if(SNOW > .6) continue; const s = .6 + (y - 600)/260; c.strokeStyle = hex(hex('#5E9A4A', '#3E6A3A', woodAt(x)), lightNow[5], .3); c.lineWidth = 1.6*s; c.lineCap = 'round'; c.beginPath(); for(let j=-1;j<2;j++){ c.moveTo(x + j*3*s, y); c.quadraticCurveTo(x + j*5*s, y - 8*s, x + j*8*s + Math.sin(t*1.3 + i)*1.5, y - 14*s); } c.stroke();
    if(R() < .25 && woodAt(x) < .3){ c.fillStyle = ['#F6F0E0', '#F2C84A', '#E890B0', '#B8A0E0'][i % 4]; c.beginPath(); c.arc(x + 4*s, y - 14*s, 2.2*s, 0, TAU); c.fill(); } }
  for(const wa of WATER) water(t, ...wa);
}
/* the river: a far bank, the moving water, the near bank's lip, reeds */
function water(t, x0, x1, top0, bot0){ if(x1 < VX0 - 100 || x0 > VX1 + 100) return; const a = Math.max(x0, VX0 - 100), b = Math.min(x1, VX1 + 100), canal = top0 > 630, top = top0, end = x => ease(clamp(Math.min((x - x0)/260, (x1 - x)/260))), botAt = x => top0 + (bot0 - top0)*end(x), bot = bot0;
  const ice = SNOW*.3, g = c.createLinearGradient(a, top, a, bot); g.addColorStop(0, hex(hex('#7AB4C8', lightNow[1], .35), '#DCE8EC', ice)); g.addColorStop(1, hex(hex('#4E92AE', lightNow[0], .25), '#C8D8E0', ice)); c.fillStyle = g;
  c.beginPath(); c.moveTo(a, top + 2*Math.sin(a*.01)); for(let x=Math.floor(a/40)*40;x<=b + 40;x+=40) c.lineTo(x, top + 2*Math.sin(x*.01)); for(let x=Math.ceil(b/40)*40;x>=a - 40;x-=40) c.lineTo(x, botAt(x) + 3*Math.sin(x*.007)*end(x)); c.fill();
  // the sky's light and the far trees' shadows on the water
  c.fillStyle = 'rgba(255,255,255,.18)'; for(let i=Math.floor(a/220);i<b/220 + 1;i++){ const R = rng(i*5 + 2), x = i*220 + R()*120; if(end(x) < .8) continue; c.beginPath(); c.ellipse(x, top + 10 + R()*(bot - top - 20), 40 + R()*70, 2.4, 0, 0, TAU); c.fill(); }
  // ripples that run downstream (the river runs west)
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.6; c.lineCap = 'round'; for(let i=0;i<Math.ceil((b - a)/46);i++){ const R = rng(i*3 + 1), L = b - a + 200, x = a - 100 + ((R()*L - t*(canal ? 6 : 22)*(.6 + R()*.6)) % L + L) % L, y = top + 6 + R()*(bot - top - 12), w = 10 + R()*24, ph = Math.sin(t*1.5 + i); if(y > botAt(x) - 4) continue; c.globalAlpha = .4 + .4*ph*ph; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + w/2, y - 2, x + w, y); c.stroke(); } c.globalAlpha = 1;
  // the banks: a lip of earth, then grass
  c.fillStyle = hex('#8A7A58', '#E8ECEE', SNOW*.7); c.beginPath(); c.moveTo(a, botAt(a)); for(let x=Math.floor(a/40)*40;x<=b + 40;x+=40) c.lineTo(x, botAt(x) + 3*Math.sin(x*.007)*end(x)); for(let x=Math.ceil(b/40)*40;x>=a - 40;x-=40) c.lineTo(x, botAt(x) + 9*end(x)); c.fill();
  c.fillStyle = hex('#6E8A4E', '#E8ECEE', SNOW*.7); c.beginPath(); c.moveTo(a, top - 4); for(let x=Math.floor(a/40)*40;x<=b + 40;x+=40) c.lineTo(x, top + 2*Math.sin(x*.01)); c.lineTo(b + 40, top - 4); c.fill();
  // reeds and rushes at both edges, swaying in the wind
  if(SNOW < .6) for(let i=Math.floor(a/26);i<b/26 + 1;i++){ const R = rng(i*11 + 7); if(R() < .45) continue; const far = R() < .5, x = i*26 + R()*16; if(end(x) < .6) continue; const y = far ? top + 3 : bot + 1, h = (far ? 22 : 40)*(.6 + R()*.6), sw = Math.sin(t*1.4 + x*.02)*h*.12;
    c.strokeStyle = hex(far ? '#5E8A46' : '#4E7E3E', lightNow[5], .25); c.lineWidth = far ? 1.4 : 2.2; c.beginPath(); for(let j=-1;j<2;j++){ c.moveTo(x + j*3, y); c.quadraticCurveTo(x + j*4, y - h*.6, x + j*6 + sw, y - h); } c.stroke();
    if(R() < .3){ c.fillStyle = '#6A4A30'; c.beginPath(); c.ellipse(x + sw, y - h - 4, 2, 6, 0, 0, TAU); c.fill(); } }
  // water-lilies on the still edges
  for(let i=Math.floor(a/300);i<b/300 + 1;i++){ const R = rng(i*17 + 3); if(R() < .5) continue; const x = i*300 + R()*200, y = bot - 10 - R()*14; if(end(x) < .9) continue; c.fillStyle = '#5E9A5A'; c.beginPath(); c.ellipse(x, y, 16, 4.6, 0, .3, TAU - .1); c.fill(); if(R() < .6){ c.fillStyle = '#FFF6F8'; c.beginPath(); c.ellipse(x + 4, y - 3, 5, 3, 0, 0, TAU); c.fill(); c.fillStyle = '#F6D04A'; c.beginPath(); c.arc(x + 4, y - 4, 1.5, 0, TAU); c.fill(); } }
}
/* far fields with hedges, and the wood's dark line behind the Wild Wood */
function farHills(){ const wd = woodAt(cam.x);
  [[.3, 3, 60, 0], [.46, 8, 40, .55]].forEach(([p, seed, amp, k], j) => layer(p, () => { let col = hex(lightNow[3], lightNow[4], .35 + k); col = hex(col, '#2E4A36', wd*.5*(j + 1)); col = hex(col, '#EEF2F6', SNOW*.8);
    const y = x => 568 + j*22 - amp*(.5 + .5*Math.sin(x*.0031 + seed)*Math.sin(x*.0013 + seed*2)) - 6*Math.sin(x*.013 + seed);
    const g = c.createLinearGradient(LX0, 480, LX0, 640); g.addColorStop(0, col); g.addColorStop(1, hex(col, lightNow[2], .4)); c.fillStyle = g; c.beginPath(); c.moveTo(LX0 - 10, 660); for(let x=Math.floor(LX0/24)*24 - 24;x<LX1 + 48;x+=24) c.lineTo(x, y(x)); c.lineTo(LX1 + 20, 660); c.fill();
    if(j){ c.strokeStyle = hex(col, '#2E5A3A', SNOW > .5 ? .3 : .45); c.lineWidth = 3; for(let i=Math.floor(LX0/180);i<LX1/180 + 1;i++){ const x = i*180 + (rng(i)()*60); c.beginPath(); c.moveTo(x, y(x)); c.lineTo(x + 30, 640); c.stroke(); }
      for(let i=Math.floor(LX0/30);i<LX1/30 + 1;i++){ const R = rng(i*7 + 3), q = R(); if(q < .3 + (1 - wd)*.25) continue; const x = i*30 + q*20, s = 7 + R()*R()*(16 + wd*20); c.fillStyle = hex(hex(lightNow[4], '#3E7E62', .22 + R()*.22), '#1E3A2A', wd*.5); c.beginPath(); c.ellipse(x, y(x) - s*.2, s*1.35, s, 0, 0, TAU); c.fill(); } } }));
}
function bigPeaks(){}

/* ---------- trees of the river and the wood ---------- */
const WILLOW = {}; // a weeping willow, painted once and swayed as one piece
function willowArt(v){ if(WILLOW[v]) return WILLOW[v]; const q = document.createElement('canvas'); q.width = 460; q.height = 520; const g = q.getContext('2d'), R = rng(v*31 + 9); g.lineCap = 'round';
  g.strokeStyle = '#7A6248'; g.lineWidth = 26; g.beginPath(); g.moveTo(230, 516); g.quadraticCurveTo(220 + (R() - .5)*30, 380, 232, 240); g.stroke(); g.lineWidth = 12; for(const d of [-1, 1]){ g.beginPath(); g.moveTo(230, 300); g.quadraticCurveTo(230 + d*60, 220, 230 + d*120, 170); g.stroke(); }
  for(let i=0;i<70;i++){ const x = 230 + (R() - .5)*300, y = 120 + R()*90, l = 140 + R()*200; g.strokeStyle = ['#7EA85A', '#98BC66', '#B4D27A', '#6E9A4E'][i % 4]; g.lineWidth = 7 + R()*6; g.globalAlpha = .85; g.beginPath(); g.moveTo(230 + (x - 230)*.5, y - 30); g.quadraticCurveTo(x, y - 20, x + (R() - .5)*20, Math.min(500, y + l)); g.stroke(); }
  g.globalAlpha = 1; return (WILLOW[v] = q); }
function willow(x, y, s, v, t){ if(x + 260*s < VX0 || x - 260*s > VX1) return; contact(x, y, 110*s, .2); c.save(); c.translate(x, y); c.transform(1, 0, Math.sin(t*.9 + x)*.03, 1, 0, 0); if(SNOW > .5){ c.globalAlpha *= 1; } c.drawImage(willowArt(v % 3), -230*s, -516*s, 460*s, 520*s); c.restore(); }
const darkSeason = () => SNOW > .3 || season.a === 'bare' ? 'bare' : 'dark';
function woodTree(x, y, s, v, t){ if(x + 300*s < VX0 || x - 300*s > VX1) return; contact(x, y, 120*s, .3); c.save(); c.translate(x, y); c.transform(1, 0, Math.sin(t*.7 + x)*.01, 1, 0, 0); c.drawImage(treeArt(v, darkSeason()), -260*s, -552*s, 520*s, 560*s);
  if(SNOW > .3){ c.globalAlpha *= SNOW; c.fillStyle = '#F8FAFC'; const R = rng(v*7 + 1); for(let i=0;i<9;i++){ c.beginPath(); c.ellipse((R() - .5)*260*s, (-200 - R()*300)*s, 22*s, 5*s, (R() - .5)*.6, 0, TAU); c.fill(); } } c.restore(); }
function hedge(x0, x1, y, h, t, seed = 1){ if(x1 < VX0 - 60 || x0 > VX1 + 60) return; const R = rng(seed); for(let x=x0; x<x1; x+=26){ const r = 18 + R()*14; c.fillStyle = hex(hex(['#4E8A4A', '#5E9A50', '#3E7A44'][Math.floor(R()*3)], lightNow[5], .2), '#F2F6F8', SNOW*.7); c.beginPath(); c.ellipse(x, y - h + r*.4 + Math.sin(t*.8 + x)*1.2, r*1.3, r, 0, 0, TAU); c.fill(); c.fillRect(x - 18, y - h + r*.4, 36, h - r*.4); } }

/* ---------- houses and buildings ---------- */
const BRICK = '#B8644A', TILE = '#8E4A3A', STONE = '#C8BEAE', TIMBER = '#4A3A30';
function cottage(x, y, s, col = '#F2E6D0', roof = '#9A5A3A', o = {}){ if(x + 200*s < VX0 || x - 200*s > VX1) return; contact(x, y, 130*s, .2); c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col; c.fillRect(-110, -110, 220, 110); c.fillStyle = 'rgba(90,60,40,.12)'; c.fillRect(-110, -110, 40, 110);
  const lit = o.lit || 0; [[-60, -60], [60, -60]].forEach(([wx, wy]) => { c.fillStyle = TIMBER; c.fillRect(wx - 24, wy - 20, 48, 42); c.fillStyle = hex('#3A4A5A', '#FFC864', lit); c.fillRect(wx - 20, wy - 16, 40, 34); if(lit){ glow(wx, wy, 70, 'rgba(255,200,110,.8)', lit*.7); } c.strokeStyle = TIMBER; c.lineWidth = 2; c.beginPath(); c.moveTo(wx, wy - 16); c.lineTo(wx, wy + 18); c.moveTo(wx - 20, wy + 1); c.lineTo(wx + 20, wy + 1); c.stroke(); });
  if(o.scene && lit) o.scene(-60, -60);
  c.fillStyle = '#5A3A2A'; c.fillRect(-14, -66, 28, 66); c.fillStyle = roof; c.beginPath(); c.moveTo(-130, -104); c.lineTo(0, -190); c.lineTo(130, -104); c.fill(); c.fillStyle = hex(roof, '#FFFFFF', SNOW*.85); c.beginPath(); c.moveTo(-130, -104); c.lineTo(0, -190); c.lineTo(130, -104); c.lineTo(100, -104); c.lineTo(0, -170); c.lineTo(-100, -104); c.fill();
  c.fillStyle = '#9A5A44'; c.fillRect(56, -186, 22, 50); c.restore();
  if(o.smoke) smoke(x + 67*s, y - 186*s, o.t || T, s); }
function smoke(x, y, t, s = 1){ for(let i=0;i<6;i++){ const q = ((t*.25 + i/6) % 1); c.fillStyle = `rgba(220,220,226,${.45*(1 - q)})`; c.beginPath(); c.arc(x + Math.sin(t + i)*8*s + q*30*s, y - q*120*s, (8 + q*24)*s, 0, TAU); c.fill(); } }
/* Toad Hall: a handsome old house of mellow red brick, with lawns down to the water */
const hallArt = () => sprite('toadhall', 1300, 760, 1.2, g => { g.translate(650, 740);
  g.fillStyle = BRICK; g.fillRect(-520, -380, 1040, 380); g.strokeStyle = 'rgba(90,40,30,.16)'; g.lineWidth = 1; for(let y=-370;y<0;y+=12){ g.beginPath(); g.moveTo(-520, y); g.lineTo(520, y); g.stroke(); }
  g.fillStyle = '#C8735A'; g.fillRect(-170, -470, 340, 470); // the middle, a little taller
  for(const [x0, x1, top] of [[-520, -170, -380], [170, 520, -380], [-170, 170, -470]]){ g.fillStyle = TILE; g.beginPath(); g.moveTo(x0 - 20, top); g.lineTo((x0 + x1)/2, top - 130); g.lineTo(x1 + 20, top); g.fill(); }
  for(const cx of [-420, -260, 260, 420]){ g.fillStyle = '#9A4A3A'; g.fillRect(cx - 16, -560, 32, 120); g.fillStyle = '#7A3A2E'; g.fillRect(cx - 20, -566, 40, 10); }
  const win = (x, y, w, h) => { g.fillStyle = '#E8DCC0'; g.fillRect(x - w/2 - 6, y - h/2 - 6, w + 12, h + 12); g.fillStyle = '#3A4A5E'; g.fillRect(x - w/2, y - h/2, w, h); g.strokeStyle = '#E8DCC0'; g.lineWidth = 4; g.beginPath(); for(let i=1;i<3;i++){ g.moveTo(x - w/2 + i*w/3, y - h/2); g.lineTo(x - w/2 + i*w/3, y + h/2); } g.moveTo(x - w/2, y - h*.1); g.lineTo(x + w/2, y - h*.1); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); for(let i=-h/2 + 8;i<h/2;i+=9){ g.moveTo(x - w/2, y + i); g.lineTo(x + w/2, y + i - 8); } g.stroke(); };
  for(const x of [-430, -300, 300, 430]){ win(x, -270, 84, 90); win(x, -120, 84, 100); } win(0, -360, 150, 90); win(-90, -200, 60, 80); win(90, -200, 60, 80);
  g.fillStyle = '#5A3A2A'; g.beginPath(); g.moveTo(-44, 0); g.lineTo(-44, -120); g.quadraticCurveTo(0, -170, 44, -120); g.lineTo(44, 0); g.fill(); g.fillStyle = '#E8DCC0'; g.fillRect(-110, -10, 220, 10); g.fillRect(-90, -20, 180, 10);
  g.fillStyle = '#E8DCC0'; g.font = 'italic 28px Georgia'; g.textAlign = 'center'; });
function toadHall(t){ if(VX1 < BOATHOUSE - 400 || VX0 > STABLE + 900) return; const k = .72, x = TOADHALL, y = 616;
  for(const [tx, s, v] of [[x - 560, .42, 0], [x + 560, .46, 2], [x + 760, .4, 1]]) tree(tx, y - 4, s, v, t);
  const a = hallArt(); c.drawImage(a, x - 650*k, y - 740*k + 6, 1300*k, 760*k); if(SNOW > .3){ c.fillStyle = `rgba(250,252,255,${SNOW*.8})`; c.fillRect(x - 380*k, y - 470*k, 760*k, 8); }
  // the boat-house by the creek, the little wooden bridge over the creek, and the notice
  const bx = BOATHOUSE; c.fillStyle = '#8A6A4A'; c.fillRect(bx - 110, y - 100, 220, 100); c.fillStyle = '#6A4A3A'; c.beginPath(); c.moveTo(bx - 130, y - 98); c.lineTo(bx, y - 170); c.lineTo(bx + 130, y - 98); c.fill(); c.fillStyle = '#2A1E16'; c.fillRect(bx - 70, y - 70, 140, 70);
  for(let i=0;i<4;i++){ c.fillStyle = ['#E2B45A', '#3E6EA8', '#C8323A', '#4E8A5A'][i]; c.beginPath(); c.ellipse(bx, y - 60 + i*14, 60, 5, 0, 0, TAU); c.fill(); } // boats slung up, unused
  const kx = CREEK; c.strokeStyle = '#8A6A4A'; c.lineWidth = 7; c.beginPath(); c.moveTo(kx - 70, y + 34); c.quadraticCurveTo(kx, y - 14, kx + 70, y + 34); c.stroke(); c.lineWidth = 2.4; for(let i=0;i<8;i++){ const q = i/7; c.beginPath(); c.moveTo(kx - 66 + q*132, y + 30 - Math.sin(q*Math.PI)*40); c.lineTo(kx - 66 + q*132, y + 12 - Math.sin(q*Math.PI)*42); c.stroke(); } c.beginPath(); c.moveTo(kx - 66, y + 12); c.quadraticCurveTo(kx, y - 36, kx + 66, y + 12); c.stroke();
  c.fillStyle = '#F4EEE0'; c.fillRect(kx + 110, y - 48, 60, 28); c.fillStyle = '#6A4A3A'; c.fillRect(kx + 138, y - 20, 4, 22); c.fillStyle = '#3A2A20'; c.font = '7px Georgia'; c.textAlign = 'center'; c.fillText('PRIVATE.', kx + 140, y - 38); c.fillText('No landing allowed', kx + 140, y - 27);
  // pigeons on the roof line
  for(let i=0;i<6;i++){ const px = x - 300 + i*110 + Math.sin(t*.5 + i)*6; c.fillStyle = '#9A9EAE'; c.beginPath(); c.ellipse(px, y - 400*k + 8, 7, 4.4, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(px + 6, y - 400*k + 4, 3, 0, TAU); c.fill(); }
  // flower beds along the terrace
  for(let i=0;i<14;i++){ const fx = x - 460 + i*68; c.fillStyle = '#4E8A4A'; c.beginPath(); c.ellipse(fx, y + 2, 26, 9, 0, Math.PI, 0); c.fill(); c.fillStyle = ['#E8546A', '#F2C84A', '#F6F0E0', '#C86AB8'][i % 4]; for(let j=0;j<4;j++){ c.beginPath(); c.arc(fx - 14 + j*9, y - 6 - (j % 2)*4, 3, 0, TAU); c.fill(); } }
  // the stable-yard, round the side
  if(VX1 > STABLE - 400){ c.fillStyle = '#B8644A'; c.fillRect(STABLE - 300, 520, 600, 96); c.fillStyle = TILE; c.beginPath(); c.moveTo(STABLE - 320, 524); c.lineTo(STABLE, 450); c.lineTo(STABLE + 320, 524); c.fill(); for(let i=0;i<4;i++){ c.fillStyle = '#4A3A2E'; c.fillRect(STABLE - 250 + i*140, 560, 70, 56); c.fillStyle = '#6A4A3A'; c.fillRect(STABLE - 250 + i*140, 560, 70, 26); } c.fillStyle = '#E8DCC0'; c.beginPath(); c.arc(STABLE, 490, 16, 0, TAU); c.fill(); c.strokeStyle = '#3A2A20'; c.lineWidth = 2; c.beginPath(); c.moveTo(STABLE, 490); c.lineTo(STABLE, 480); c.moveTo(STABLE, 490); c.lineTo(STABLE + 7, 494); c.stroke(); }
}
/* the mill by the backwater: grey gables, a weir and a turning wheel */
function mill(t){ const x = BACKWATER + 260; if(VX1 < x - 700 || VX0 > x + 600) return; const y = 614;
  c.fillStyle = '#BEB8AE'; c.fillRect(x - 120, y - 170, 240, 170); c.fillStyle = '#7E7A78'; c.beginPath(); c.moveTo(x - 140, y - 166); c.lineTo(x - 60, y - 250); c.lineTo(x + 20, y - 166); c.fill(); c.beginPath(); c.moveTo(x - 10, y - 166); c.lineTo(x + 70, y - 240); c.lineTo(x + 140, y - 166); c.fill();
  c.fillStyle = '#4A4A52'; for(const [wx, wy] of [[x - 70, y - 110], [x + 40, y - 110], [x - 70, y - 50], [x + 40, y - 50]]) c.fillRect(wx, wy, 30, 32);
  const wx = x + 150, wy = y - 40; c.save(); c.translate(wx, wy); c.rotate(-t*.6); c.strokeStyle = '#6A4A3A'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.stroke(); c.lineWidth = 4; for(let i=0;i<10;i++){ const a = i*TAU/10; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a)*62, Math.sin(a)*62); c.stroke(); c.fillStyle = '#8A6A4A'; c.fillRect(Math.cos(a)*62 - 7, Math.sin(a)*62 - 7, 14, 14); } c.restore();
  // the weir: a line of white water across the backwater
  c.fillStyle = 'rgba(255,255,255,.85)'; for(let i=0;i<26;i++){ const fx = x - 640 + i*18, fy = 640 + Math.sin(t*6 + i)*2; c.beginPath(); c.ellipse(fx, fy, 12, 5 + Math.sin(t*8 + i*2)*2, 0, 0, TAU); c.fill(); }
}
/* the Rat's front door: a round hole in the far bank, with a little ledge */
function ratHole(x, t){ if(VX1 < x - 300 || VX0 > x + 300) return; c.fillStyle = '#5A4630'; c.beginPath(); c.ellipse(x, 620, 46, 26, 0, Math.PI, 0); c.fill(); c.fillStyle = '#2A1E16'; c.beginPath(); c.ellipse(x, 621, 26, 20, 0, Math.PI, 0); c.fill(); c.fillStyle = '#8A7A5A'; c.fillRect(x - 40, 619, 80, 5); }
/* the little town with its station, at the end of the high road */
function littleTown(t){ if(VX1 < LITTLETOWN - 900 || VX0 > LITTLETOWN + 900) return; for(const [dx, s, col] of [[-600, .5, '#EAD8C0'], [-420, .56, '#F2E2CC'], [380, .52, '#E8D4BE'], [560, .46, '#F0E0C8']]) cottage(LITTLETOWN + dx, 612, s, col, '#8A4A3A', { smoke: true, t });
  station(LITTLETOWN, 616, .8, t); }
function station(x, y, s, t){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#C8A07A'; c.fillRect(-200, -120, 400, 120); c.fillStyle = '#6A4A3A'; c.beginPath(); c.moveTo(-230, -116); c.lineTo(0, -180); c.lineTo(230, -116); c.fill(); c.fillStyle = '#F4EEE0'; c.fillRect(-60, -150, 120, 22); c.fillStyle = '#3A2A20'; c.font = '14px Georgia'; c.textAlign = 'center'; c.fillText('STATION', 0, -134);
  for(const wx of [-140, -60, 60, 140]){ c.fillStyle = '#3A4A5A'; c.fillRect(wx - 20, -90, 40, 50); } c.fillStyle = '#5A3A2A'; c.fillRect(-18, -70, 36, 70); c.restore(); }
/* the town of the Red Lion, its market and its castle */
function town(t){ if(VX1 < TOWN - 900 || VX0 > CASTLE + 900) return;
  for(let i=0;i<9;i++){ const x = TOWN - 700 + i*260; if(Math.abs(x - TOWN) < 160) continue; cottage(x, 612, .55 + (i % 3)*.06, ['#EAD8C0', '#F2E2CC', '#E0CCB4'][i % 3], ['#8A4A3A', '#6A5A52', '#9A5A3A'][i % 3], { smoke: i % 2, t }); }
  if(VX1 > TOWN - 400 && VX0 < TOWN + 400){ // the Red Lion: an inn with an archway to its yard
    c.fillStyle = '#E8DCC4'; c.fillRect(TOWN - 260, 420, 520, 196); c.fillStyle = TIMBER; for(let i=0;i<9;i++) c.fillRect(TOWN - 256 + i*64, 420, 8, 196); c.fillRect(TOWN - 260, 510, 520, 8); c.fillStyle = '#6A4A3A'; c.beginPath(); c.moveTo(TOWN - 290, 424); c.lineTo(TOWN, 340); c.lineTo(TOWN + 290, 424); c.fill();
    c.fillStyle = '#3A2A20'; c.beginPath(); c.moveTo(TOWN - 70, 616); c.lineTo(TOWN - 70, 540); c.quadraticCurveTo(TOWN, 490, TOWN + 70, 540); c.lineTo(TOWN + 70, 616); c.fill();
    for(const wx of [-190, -110, 110, 190]){ c.fillStyle = '#3A4A5A'; c.fillRect(TOWN + wx - 22, 446, 44, 44); c.fillRect(TOWN + wx - 22, 540, 44, 44); }
    c.strokeStyle = '#3A2A20'; c.lineWidth = 4; c.beginPath(); c.moveTo(TOWN + 270, 470); c.lineTo(TOWN + 340, 470); c.stroke(); c.save(); c.translate(TOWN + 330, 474); c.rotate(Math.sin(t*1.2)*.06); c.fillStyle = '#F4EEE0'; c.fillRect(-26, 0, 52, 60); c.fillStyle = '#C8323A'; c.beginPath(); c.ellipse(0, 28, 16, 12, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(12, 18, 8, 0, TAU); c.fill(); c.fillStyle = '#3A2A20'; c.font = '8px Georgia'; c.textAlign = 'center'; c.fillText('RED LION', 0, 55); c.restore(); }
  if(VX1 > CASTLE - 700 && VX0 < CASTLE + 700) castle(CASTLE, 616, t);
}
function castle(x, y, t){ c.fillStyle = '#A8A49C'; c.fillRect(x - 420, y - 300, 840, 300); const crenel = (x0, x1, top) => { for(let cx=x0; cx<x1; cx+=40){ c.fillRect(cx, top - 24, 24, 24); } };
  c.fillStyle = '#A8A49C'; crenel(x - 420, x + 420, y - 300); for(const tx of [-420, 420, -150, 150]){ c.fillStyle = '#9A968E'; c.fillRect(x + tx - 70, y - 430, 140, 430); crenel(x + tx - 70, x + tx + 70, y - 430); c.fillStyle = '#3A3A40'; for(const wy of [-360, -260, -160]) c.fillRect(x + tx - 8, y + wy, 16, 34); }
  c.fillStyle = '#2A2A30'; c.beginPath(); c.moveTo(x - 80, y); c.lineTo(x - 80, y - 150); c.quadraticCurveTo(x, y - 230, x + 80, y - 150); c.lineTo(x + 80, y); c.fill();
  c.strokeStyle = '#4A4A50'; c.lineWidth = 6; c.beginPath(); for(let i=0;i<5;i++){ c.moveTo(x - 64 + i*32, y - 186); c.lineTo(x - 64 + i*32, y - 90); } c.moveTo(x - 80, y - 150); c.lineTo(x + 80, y - 150); c.moveTo(x - 80, y - 110); c.lineTo(x + 80, y - 110); c.stroke(); c.fillStyle = '#4A4A50'; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(x - 70 + i*32, y - 90); c.lineTo(x - 58 + i*32, y - 90); c.lineTo(x - 64 + i*32, y - 76); c.fill(); }
  c.fillStyle = '#7A6248'; c.beginPath(); c.moveTo(x - 90, y); c.lineTo(x + 90, y); c.lineTo(x + 100, y + 40); c.lineTo(x - 100, y + 40); c.fill(); // the drawbridge
  c.strokeStyle = '#5A4A3A'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 90, y - 150); c.lineTo(x - 98, y + 36); c.moveTo(x + 90, y - 150); c.lineTo(x + 98, y + 36); c.stroke();
  banner(x + 420, y - 430, 70, '#C8323A', t, 1.2); banner(x - 420, y - 430, 70, '#2E5A8A', t, 1.2); }
/* the railway: a long line of rails, telegraph poles, a tunnel mouth in a hill */
function railway(t){ if(VX1 < STATION - 900 || VX0 > NIGHTWOOD + 1400) return; const y0 = 662;
  c.fillStyle = 'rgba(120,110,100,.55)'; c.fillRect(Math.max(VX0, STATION - 900), y0 - 6, Math.min(VX1, NIGHTWOOD + 1400) - Math.max(VX0, STATION - 900), 26);
  c.strokeStyle = '#6A5A4A'; c.lineWidth = 5; for(let x=Math.floor(Math.max(VX0, STATION - 900)/30)*30; x<Math.min(VX1, NIGHTWOOD + 1400); x+=30){ c.beginPath(); c.moveTo(x, y0 - 4); c.lineTo(x + 6, y0 + 18); c.stroke(); }
  c.strokeStyle = '#8A8A92'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(VX0, y0); c.lineTo(VX1, y0); c.moveTo(VX0, y0 + 12); c.lineTo(VX1, y0 + 12); c.stroke();
  for(let i=Math.floor(VX0/400); i<VX1/400 + 1; i++){ const x = i*400; if(x < STATION - 900 || x > NIGHTWOOD + 1400) continue; c.strokeStyle = '#7A5A42'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, 640); c.lineTo(x, 520); c.moveTo(x - 20, 530); c.lineTo(x + 20, 530); c.stroke(); c.strokeStyle = 'rgba(60,50,50,.5)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 18, 530); c.quadraticCurveTo(x + 200, 548, x + 382, 530); c.stroke(); }
  if(VX1 > STATION - 500 && VX0 < STATION + 500){ c.fillStyle = '#B8A890'; c.fillRect(STATION - 420, 640, 840, 18); station(STATION, 640, 1, t); c.fillStyle = '#3A3A3A'; for(const lx of [-300, 300]){ c.fillRect(STATION + lx - 2, 560, 4, 80); c.fillStyle = '#F2C84A'; c.beginPath(); c.arc(STATION + lx, 560, 6, 0, TAU); c.fill(); c.fillStyle = '#3A3A3A'; } c.fillStyle = '#C8323A'; c.beginPath(); c.arc(STATION + 440, 560, 5, 0, TAU); c.fill(); c.fillStyle = '#3E9A4A'; c.beginPath(); c.arc(STATION + 440, 574, 5, 0, TAU); c.fill(); }
  if(VX1 > TUNNEL - 600 && VX0 < TUNNEL + 600){ c.fillStyle = hex('#6E9A56', lightNow[5], .3); c.beginPath(); c.moveTo(TUNNEL - 500, 680); c.quadraticCurveTo(TUNNEL - 300, 380, TUNNEL + 100, 400); c.quadraticCurveTo(TUNNEL + 500, 420, TUNNEL + 700, 680); c.fill(); c.fillStyle = '#8A7A6A'; c.beginPath(); c.moveTo(TUNNEL - 110, 680); c.lineTo(TUNNEL - 110, 570); c.quadraticCurveTo(TUNNEL, 480, TUNNEL + 110, 570); c.lineTo(TUNNEL + 110, 680); c.fill(); c.fillStyle = '#16141A'; c.beginPath(); c.moveTo(TUNNEL - 84, 680); c.lineTo(TUNNEL - 84, 580); c.quadraticCurveTo(TUNNEL, 506, TUNNEL + 84, 580); c.lineTo(TUNNEL + 84, 680); c.fill(); }
}
/* the canal, the common, the high road and the horse-pond */
function canal(t){ if(VX1 < CANAL0 - 300 || VX0 > CANAL1 + 300) return; for(let i=0;i<8;i++) willow(CANAL0 + 200 + i*300, 640, .32, i, t); }
function pond(t){ if(VX1 < POND - 500 || VX0 > POND + 500) return; c.fillStyle = hex('#6A8A9A', lightNow[1], .3); c.beginPath(); c.ellipse(POND, 760, 260, 50, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(POND - 60, 752, 80, 6, 0, 0, TAU); c.fill(); c.fillStyle = '#7A6A4A'; c.beginPath(); c.ellipse(POND, 760, 266, 54, 0, 0, Math.PI); c.fill(); c.fillStyle = hex('#6A8A9A', lightNow[1], .3); c.beginPath(); c.ellipse(POND, 758, 258, 48, 0, 0, TAU); c.fill(); }
function gorse(x, y, s){ c.fillStyle = '#4E7A3E'; c.beginPath(); c.ellipse(x, y - 14*s, 34*s, 18*s, 0, 0, TAU); c.fill(); c.fillStyle = '#F2C83A'; const R = rng(Math.round(x)); for(let i=0;i<10;i++){ c.beginPath(); c.arc(x + (R() - .5)*56*s, y - 14*s + (R() - .5)*24*s, 2.6*s, 0, TAU); c.fill(); } }

/* ---------- the places, west to east ---------- */
function places(t){
  // the Mole's meadow, with the hedge where the rabbits keep their toll
  if(VX1 > MEADOW - 1200 && VX0 < RIVER0 + 400){ hedge(MEADOW - 900, MEADOW + 200, 630, 56, t, 3); for(const [x, s, v] of [[MEADOW - 500, .4, 0], [MEADOW + 600, .36, 2], [MEADOW + 1000, .34, 1]]) tree(x, 626, s, v, t); }
  // the river: willows on both banks, the Rat's hole, the mill, the island, the far trees
  if(VX1 > RIVER0 - 300 && VX0 < RIVER1 + 300){
    for(let i=0;i<18;i++){ const R = rng(i + 40), x = RIVER0 + 200 + i*420 + R()*120; if(Math.abs(x - RATHOLE) < 220 || x > RIVER1 - 200 || (x > 2900 && x < 3900)) continue; willow(x, 612, .34 + R()*.12, i, t); }
    ratHole(RATHOLE, t); mill(t);
    if(VX1 > 2900 && VX0 < 3900) for(let i=0;i<22;i++){ const R = rng(i + 400); woodTree(2950 + i*42 + R()*20, 606 + R()*6, .2 + R()*.08, i % 3, t); } // the Wild Wood, dark against the water-meadows
    if(VX1 > ISLAND - 600 && VX0 < ISLAND + 600){ c.fillStyle = hex('#6E9A56', lightNow[5], .25); c.beginPath(); c.ellipse(ISLAND, 652, 420, 26, 0, 0, TAU); c.fill(); for(const [dx, s, v] of [[-300, .3, 0], [-120, .34, 1], [160, .3, 2], [320, .26, 0]]) willow(ISLAND + dx, 650, s, v, t); c.fillStyle = 'rgba(255,255,255,.8)'; for(let i=0;i<30;i++){ const fx = ISLAND + 460 + i*14, fy = 640 + Math.sin(t*6 + i)*2 + (i % 3)*10; c.beginPath(); c.ellipse(fx, fy, 10, 4 + Math.sin(t*9 + i)*1.5, 0, 0, TAU); c.fill(); } }
    toadHall(t); }
  // the high road and the common
  if(VX1 > ROAD - 600 && VX0 < LITTLETOWN + 1000){ hedge(ROAD - 600, CAMP - 400, 640, 40, t, 5); for(let i=0;i<10;i++){ const x = ROAD + i*380; tree(x, 626, .3 + (i % 3)*.05, i % 3, t); } for(let i=0;i<12;i++) gorse(CAMP - 300 + i*120, 650 + (i % 3)*14, .8); littleTown(t); }
  // the Wild Wood
  if(VX1 > WOOD0 - 600 && VX0 < WOODEDGE + 600){ for(let i=0;i<40;i++){ const R = rng(i + 90), x = WOOD0 + i*90 + R()*60; woodTree(x, 616 + R()*10, .36 + R()*.2, i % 3, t); }
    for(let i=0;i<22;i++){ const R = rng(i + 190), x = WOOD0 + 100 + i*150 + R()*60; if(Math.abs(x - DELL) < 200 || Math.abs(x - BEECH) < 160) continue; woodTree(x, 680 + R()*8, .5 + R()*.2, (i + 1) % 3, t); }
    beechTree(BEECH, 700, t); }
  // the fields, the lane and the wheat; the village in the snow
  if(VX1 > FIELDS - 900 && VX0 < WHEAT + 900){ hedge(FIELDS - 700, LANE + 400, 636, 44, t, 9); for(let i=0;i<6;i++) tree(FIELDS - 600 + i*400, 626, .34, i % 3, t); if(VX1 > WHEAT - 700 && season.a !== 'bare') wheat(WHEAT, t); stile(WOODEDGE + 300, 700); }
  if(VX1 > VILLAGE - 900 && VX0 < VILLAGE + 900){ for(let i=0;i<6;i++){ const x = VILLAGE - 650 + i*260; cottage(x, 640, .62, ['#F2E6D0', '#EAD8C0', '#F4EAD8'][i % 3], ['#8A4A3A', '#6A5A52', '#9A5A3A'][i % 3], { lit: clamp(lightNow[8]*1.4 + (1 - lightNow[7])*.5), smoke: true, t, scene: VILLAGE_SCENES[i % VILLAGE_SCENES.length] }); } }
  town(t); railway(t);
  if(VX1 > NIGHTWOOD - 500 && VX0 < NIGHTWOOD + 1600) for(let i=0;i<16;i++){ const R = rng(i + 300), x = NIGHTWOOD + i*110 + R()*50; woodTree(x, 630 + R()*12, .38 + R()*.18, i % 3, t); }
  canal(t);
  if(VX1 > GORSE - 900 && VX0 < POND + 600){ for(let i=0;i<16;i++) gorse(GORSE - 800 + i*110, 644 + (i % 4)*18, .9); hedge(HIGHROAD - 400, POND + 600, 640, 42, t, 12); pond(t); }
}
/* the lit windows of the village at dusk, each its own small picture */
const VILLAGE_SCENES = [
  (x, y) => { c.fillStyle = 'rgba(90,50,30,.55)'; c.beginPath(); c.arc(x - 6, y + 2, 6, 0, TAU); c.fill(); c.fillRect(x - 12, y + 6, 12, 12); c.fillStyle = 'rgba(60,40,30,.55)'; c.beginPath(); c.ellipse(x + 8, y + 12, 7, 4, 0, 0, TAU); c.fill(); }, // a cat being stroked
  (x, y) => { c.strokeStyle = 'rgba(60,40,30,.7)'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y - 4, 7, 0, Math.PI, true); c.moveTo(x - 7, y - 4); c.lineTo(x - 7, y + 10); c.moveTo(x + 7, y - 4); c.lineTo(x + 7, y + 10); c.moveTo(x - 7, y + 10); c.lineTo(x + 7, y + 10); c.stroke(); c.fillStyle = 'rgba(60,40,30,.7)'; c.beginPath(); c.ellipse(x, y + 4, 3, 2.4, 0, 0, TAU); c.fill(); }, // a bird-cage on the blind
  (x, y) => { c.fillStyle = 'rgba(90,50,30,.5)'; c.fillRect(x - 16, y + 8, 32, 4); c.beginPath(); c.arc(x - 8, y, 4, 0, TAU); c.arc(x + 8, y - 1, 4, 0, TAU); c.fill(); }, // a tea table
  (x, y) => { c.fillStyle = 'rgba(90,50,30,.55)'; c.beginPath(); c.arc(x, y - 6, 5, 0, TAU); c.fill(); c.fillRect(x - 5, y - 1, 10, 16); c.beginPath(); c.arc(x + 7, y + 2, 3.4, 0, TAU); c.fill(); }, // a child carried up to bed
];
function beechTree(x, y, t){ if(VX1 < x - 400 || VX0 > x + 400) return; contact(x, y, 170, .35); c.fillStyle = '#6E6C6A'; c.beginPath(); c.moveTo(x - 150, y); c.quadraticCurveTo(x - 70, y - 30, x - 64, y - 160); c.quadraticCurveTo(x - 56, y - 420, x - 90, y - 700); c.lineTo(x + 80, y - 700); c.quadraticCurveTo(x + 50, y - 420, x + 62, y - 160); c.quadraticCurveTo(x + 70, y - 30, x + 160, y); c.fill();
  c.strokeStyle = '#6E6C6A'; c.lineCap = 'round'; for(const [d, y0, l] of [[-1, -480, 220], [1, -540, 240], [-1, -640, 180]]){ c.lineWidth = 34; c.beginPath(); c.moveTo(x + d*20, y + y0); c.quadraticCurveTo(x + d*l*.6, y + y0 - 60, x + d*l, y + y0 - 160); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x - 40, y - 680, 18, 540); c.fillStyle = '#1A1618'; c.beginPath(); c.moveTo(x - 44, y); c.quadraticCurveTo(x - 50, y - 90, x - 6, y - 140); c.quadraticCurveTo(x + 46, y - 90, x + 40, y); c.fill(); // the hollow
  c.strokeStyle = '#5A5856'; c.lineWidth = 3; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(x - 50 + i*14, y - 200 - i*30); c.quadraticCurveTo(x - 46 + i*14, y - 230 - i*30, x - 40 + i*14, y - 250 - i*30); c.stroke(); }
  if(SNOW > .3){ c.fillStyle = `rgba(248,250,252,${SNOW})`; for(const [dx, dy, w] of [[-150, 0, 60], [140, 0, 50], [-200, -630, 60], [200, -690, 50]]){ c.beginPath(); c.ellipse(x + dx, y + dy - 4, w, 8, 0, Math.PI, 0); c.fill(); } } }
function wheat(x, t){ c.fillStyle = hex('#E2C064', lightNow[5], .2); c.beginPath(); c.moveTo(x - 700, 700); c.lineTo(x - 700, 610); for(let i=0;i<=70;i++) c.lineTo(x - 700 + i*20, 604 + Math.sin(t*1.2 + i*.6)*3); c.lineTo(x + 700, 700); c.fill(); c.strokeStyle = '#C8A040'; c.lineWidth = 1.4; for(let i=0;i<120;i++){ const R = rng(i + 7), sx = x - 690 + R()*1380, sy = 640 + R()*60, sw = Math.sin(t*1.4 + sx*.02)*5; c.beginPath(); c.moveTo(sx, sy + 20); c.quadraticCurveTo(sx + sw*.5, sy, sx + sw, sy - 30); c.stroke(); c.fillStyle = '#E8C860'; c.beginPath(); c.ellipse(sx + sw, sy - 34, 2.2, 6, sw*.05, 0, TAU); c.fill(); } }
function stile(x, y){ if(VX1 < x - 100 || VX0 > x + 100) return; c.strokeStyle = '#7A5A3E'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 40, y); c.lineTo(x - 40, y - 80); c.moveTo(x + 40, y); c.lineTo(x + 40, y - 80); c.moveTo(x - 50, y - 40); c.lineTo(x + 50, y - 40); c.moveTo(x - 50, y - 70); c.lineTo(x + 50, y - 70); c.stroke(); c.lineWidth = 8; c.beginPath(); c.moveTo(x - 30, y - 18); c.lineTo(x + 30, y - 18); c.stroke(); }

/* ---------- rooms ---------- */
const INSIDE = { mole: -20000, rat: -24000, badger: -28000, tunnel: -32000, hall: -36000, court: -40000, cell: -44000, pantry: -48000, loft: -52000, cab: -56000, office: -60000 };
/* a room: walls, floor, and what furnishes it. o: wall ('plaster', 'brick', 'stone', 'earth', 'panel'), floor, fire (x), window ({ x, kind }), and a list of things */
function room(t, X, o = {}){ if(VX1 < X - 2400 || VX0 > X + 2400) return; const x0 = X - 2400, x1 = X + 2400, floor = o.floorY || 700, wall = o.wall || 'plaster';
  const WALL = { plaster: ['#F0E2C8', '#E4D2B4'], brick: ['#C8785A', '#B86A4E'], stone: ['#9A968E', '#8A867E'], earth: ['#A88A6A', '#9A7C5E'], panel: ['#8A5A3A', '#7A4E32'], red: ['#E2C0A0', '#D4AE8C'] }[wall];
  const g = c.createLinearGradient(X, -400, X, floor); /* gradients start near what they paint: far from 0 they overflow */ g.addColorStop(0, shade(WALL[0], -.15)); g.addColorStop(1, WALL[0]); c.fillStyle = g; c.fillRect(x0, -1400, x1 - x0, floor + 1400);
  if(wall === 'brick' || wall === 'stone'){ c.strokeStyle = 'rgba(60,40,30,.14)'; c.lineWidth = 1.4; for(let y=floor - 24, r=0; y>-500; y-=24, r++){ c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); for(let x=x0 + (r % 2)*(wall === 'stone' ? 40 : 24); x<x1; x+= wall === 'stone' ? 80 : 48){ c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 24); c.stroke(); } } }
  if(wall === 'earth'){ c.fillStyle = 'rgba(80,60,40,.18)'; for(let i=0;i<80;i++){ const R = rng(i + 1); c.beginPath(); c.ellipse(x0 + R()*(x1 - x0), floor - R()*900, 8 + R()*20, 4 + R()*8, 0, 0, TAU); c.fill(); } c.strokeStyle = '#6A4A32'; c.lineWidth = 18; for(let i=0;i<6;i++){ const R = rng(i + 40), rx = X - 900 + i*360 + R()*60; c.beginPath(); c.moveTo(rx, 60); c.quadraticCurveTo(rx + 30, 160, rx - 20, 300); c.stroke(); } }
  if(wall === 'panel'){ c.strokeStyle = 'rgba(40,20,10,.25)'; c.lineWidth = 3; for(let x=x0; x<x1; x+=120){ c.strokeRect(x + 10, floor - 260, 100, 200); c.strokeRect(x + 10, floor - 520, 100, 220); } }
  if(o.beams){ c.fillStyle = '#5A3E2E'; c.fillRect(x0, 180, x1 - x0, 22); for(let x=X - 1200; x<X + 1300; x+=300) c.fillRect(x, 180, 18, floor - 180); }
  const fl = c.createLinearGradient(X, floor, X, floor + 300); const F = { boards: ['#A87A52', '#7A5636'], tiles: ['#B8604A', '#8A4A3A'], stone: ['#8A867E', '#6A6660'], sand: ['#D8C8A0', '#B8A880'], earth: ['#8A6A4A', '#6A5038'], straw: ['#C8B070', '#9A8A5A'] }[o.floor || 'boards'];
  fl.addColorStop(0, F[0]); fl.addColorStop(1, F[1]); c.fillStyle = fl; c.fillRect(x0, floor, x1 - x0, 1200);
  if(o.floor === 'tiles'){ c.strokeStyle = 'rgba(60,30,20,.2)'; c.lineWidth = 1; for(let y=floor + 14; y<floor + 400; y+=18){ c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke(); } }
  else if(!o.floor || o.floor === 'boards'){ c.strokeStyle = 'rgba(60,30,20,.18)'; c.lineWidth = 1; for(let x=x0; x<x1; x+=60){ c.beginPath(); c.moveTo(x, floor); c.lineTo(x + (x - X)*.4, floor + 400); c.stroke(); } }
  else if(o.floor === 'straw'){ c.strokeStyle = 'rgba(120,100,50,.5)'; c.lineWidth = 1.2; for(let i=0;i<160;i++){ const R = rng(i + 3), sx = X - 1200 + R()*2400, sy = floor + 4 + R()*60; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + (R() - .5)*30, sy + (R() - .5)*6); c.stroke(); } }
  c.fillStyle = 'rgba(40,20,10,.18)'; c.fillRect(x0, floor - 4, x1 - x0, 8);
  if(o.window) for(const w of [].concat(o.window)) roomWindow(X + w.x, floor, w, t);
  if(o.fire != null) fireplace(X + o.fire, floor, t, o.fireLit ?? 1, o.fireKind);
  for(const th of o.things || []) th(t, X, floor);
  if(o.glowAt) for(const [gx, gy, r, a] of o.glowAt) glow(X + gx, gy, r, 'rgba(255,200,120,.7)', a);
}
function roomWindow(x, floor, w, t){ const kind = w.kind || 'plain', y = floor - (w.y || 330), h = w.h || 160, wd = w.w || 130;
  if(kind === 'round'){ c.fillStyle = '#6A4A32'; c.beginPath(); c.arc(x, y, wd/2 + 10, 0, TAU); c.fill(); c.fillStyle = hex(lightNow[1], '#1A2A4A', lightNow[8]); c.beginPath(); c.arc(x, y, wd/2, 0, TAU); c.fill(); return; }
  c.fillStyle = '#E8DCC0'; c.fillRect(x - wd/2 - 12, y - h/2 - 12, wd + 24, h + 24); const sky = c.createLinearGradient(x, y - h/2, x, y + h/2); sky.addColorStop(0, w.night ? '#1E2A4A' : lightNow[0]); sky.addColorStop(1, w.night ? '#3A4A6A' : lightNow[2]); c.fillStyle = sky; c.fillRect(x - wd/2, y - h/2, wd, h);
  if(w.river){ c.fillStyle = '#5E92AA'; c.fillRect(x - wd/2, y + h*.15, wd, h*.35); c.fillStyle = '#6E9A56'; c.fillRect(x - wd/2, y + h*.05, wd, h*.12); c.fillStyle = 'rgba(255,255,255,.6)'; for(let i=0;i<4;i++){ const rx = x - wd/2 + ((i*40 - t*12) % wd + wd) % wd; c.fillRect(rx, y + h*.3 + i*5, 14, 1.4); } }
  if(w.snow){ c.fillStyle = '#F4F6F8'; c.fillRect(x - wd/2, y + h*.2, wd, h*.3); }
  c.strokeStyle = kind === 'barred' ? '#2A2A30' : '#E8DCC0'; c.lineWidth = kind === 'barred' ? 6 : 5; c.beginPath();
  if(kind === 'tudor'){ for(let i=1;i<4;i++){ c.moveTo(x - wd/2 + i*wd/4, y - h/2); c.lineTo(x - wd/2 + i*wd/4, y + h/2); } c.moveTo(x - wd/2, y - h*.15); c.lineTo(x + wd/2, y - h*.15); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1; c.beginPath(); for(let i=-h/2 + 8;i<h/2;i+=10){ c.moveTo(x - wd/2, y + i); c.lineTo(x + wd/2, y + i - 10); } }
  else if(kind === 'barred'){ for(let i=1;i<5;i++){ c.moveTo(x - wd/2 + i*wd/5, y - h/2); c.lineTo(x - wd/2 + i*wd/5, y + h/2); } }
  else { c.moveTo(x, y - h/2); c.lineTo(x, y + h/2); c.moveTo(x - wd/2, y); c.lineTo(x + wd/2, y); }
  c.stroke(); if(w.curtain){ c.fillStyle = w.curtain; for(const d of [-1, 1]){ c.beginPath(); c.moveTo(x + d*(wd/2 + 14), y - h/2 - 16); c.quadraticCurveTo(x + d*(wd/2 - 20), y, x + d*(wd/2 + 6), y + h/2 + 20); c.lineTo(x + d*(wd/2 + 30), y + h/2 + 20); c.lineTo(x + d*(wd/2 + 30), y - h/2 - 16); c.fill(); } } }
function fireplace(x, floor, t, lit = 1, kind){ const big = kind === 'big'; const w = big ? 260 : 190, h = big ? 230 : 170;
  glow(x, floor - 60, big ? 520 : 380, 'rgba(255,170,80,.75)', lit*(.55 + .08*Math.sin(t*5)));
  c.fillStyle = kind === 'stone' || big ? '#8A8278' : '#B8644A'; c.fillRect(x - w/2 - 30, floor - h - 40, w + 60, h + 40); c.fillStyle = '#E8DCC0'; c.fillRect(x - w/2 - 44, floor - h - 52, w + 88, 16);
  c.fillStyle = '#1E1612'; c.fillRect(x - w/2, floor - h, w, h); fire(x, floor - 8, w*.7, h*.6, t, lit); c.fillStyle = '#4A3A2E'; for(const d of [-1, 1]){ c.save(); c.translate(x + d*30, floor - 12); c.rotate(d*.25); c.fillRect(-46, -7, 92, 14); c.restore(); } }
/* furniture, each a function (t, X, floor) for room({ things }) */
const F = {
  table: (dx, w = 340, cloth) => (t, X, fl) => { const x = X + dx; c.fillStyle = '#6A4A32'; c.fillRect(x - w/2 + 16, fl - 110, 14, 110); c.fillRect(x + w/2 - 30, fl - 110, 14, 110); c.fillStyle = cloth || '#8A5A3A'; c.fillRect(x - w/2, fl - 124, w, 18); if(cloth){ c.fillRect(x - w/2, fl - 124, w, 44); } },
  supper: (dx, w = 300, items = ['pie', 'cheese', 'bread', 'jug']) => (t, X, fl) => { const x = X + dx; items.forEach((it, i) => { const ix = x - w/2 + 30 + i*(w - 60)/Math.max(1, items.length - 1), iy = fl - 124; dish(it, ix, iy); }); },
  settle: (dx, d = 1) => (t, X, fl) => { const x = X + dx; c.fillStyle = '#5A3A26'; c.fillRect(x - 90, fl - 260, 180, 24); c.fillRect(x - 90*d - (d < 0 ? 24 : 0) + (d > 0 ? 0 : 0), fl - 260, 24, 260); c.fillRect(x - 90, fl - 80, 180, 20); c.fillRect(x + 76, fl - 80, 14, 80); c.fillRect(x - 90, fl - 80, 14, 80); },
  dresser: (dx) => (t, X, fl) => { const x = X + dx; c.fillStyle = '#6A4A32'; c.fillRect(x - 120, fl - 330, 240, 330); c.fillStyle = '#7A5A3E'; c.fillRect(x - 130, fl - 150, 260, 18); for(let r=0;r<3;r++) for(let i=0;i<5;i++){ c.fillStyle = '#F4F0E6'; c.beginPath(); c.arc(x - 92 + i*46, fl - 300 + r*56, 18, 0, TAU); c.fill(); c.strokeStyle = '#5A7EB0'; c.lineWidth = 2; c.beginPath(); c.arc(x - 92 + i*46, fl - 300 + r*56, 13, 0, TAU); c.stroke(); } },
  hams: (dx, n = 8) => (t, X, fl) => { for(let i=0;i<n;i++){ const x = X + dx + i*70, y = 210; c.strokeStyle = '#8A7A5A'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, 190); c.lineTo(x, y + 6); c.stroke(); const k = i % 4; if(k === 0){ c.fillStyle = '#B87A5A'; c.beginPath(); c.ellipse(x, y + 34, 20, 30, 0, 0, TAU); c.fill(); } else if(k === 1){ c.fillStyle = '#7A8A4A'; for(let j=0;j<5;j++){ c.beginPath(); c.ellipse(x - 8 + j*4, y + 20 + j*6, 6, 14, .4, 0, TAU); c.fill(); } } else if(k === 2){ c.fillStyle = '#C8A070'; for(let j=0;j<4;j++){ c.beginPath(); c.arc(x + (j % 2)*10 - 5, y + 16 + j*12, 9, 0, TAU); c.fill(); } } else { c.fillStyle = '#F4EEE0'; c.strokeStyle = '#C8B890'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 10, y + 8); c.lineTo(x + 10, y + 8); c.lineTo(x + 4, y + 50); c.lineTo(x - 4, y + 50); c.closePath(); c.stroke(); for(let j=0;j<3;j++){ c.beginPath(); c.ellipse(x, y + 18 + j*11, 5, 6.4, 0, 0, TAU); c.fill(); } } } },
  shelves: (dx, w = 220) => (t, X, fl) => { const x = X + dx; c.fillStyle = '#6A4A32'; for(let r=0;r<4;r++) c.fillRect(x - w/2, fl - 120 - r*70, w, 8); for(let r=0;r<4;r++) for(let i=0;i<w/14 - 2;i++){ const R = rng(r*30 + i + dx); c.fillStyle = ['#8A3A3A', '#3A5A8A', '#5A7A3A', '#8A6A3A', '#5A3A6A'][Math.floor(R()*5)]; const h = 40 + R()*18; c.fillRect(x - w/2 + 6 + i*13, fl - 120 - r*70 - h, 11, h); } },
  armchair: (dx, col = '#8A3A3A', d = 1) => (t, X, fl) => { const x = X + dx; c.fillStyle = shade(col, -.15); c.beginPath(); c.roundRect(x - 70*d - (d < 0 ? -40 : 40)*0, fl - 190, 30, 190, 10); c.fill(); c.fillStyle = col; c.beginPath(); c.roundRect(x - 70, fl - 200, 140, 120, 30); c.fill(); c.beginPath(); c.roundRect(x - 80, fl - 100, 160, 70, 18); c.fill(); c.fillStyle = shade(col, -.25); c.fillRect(x - 70, fl - 30, 12, 30); c.fillRect(x + 58, fl - 30, 12, 30); },
  bed: (dx, w = 260, col = '#F4EEE0') => (t, X, fl) => { const x = X + dx; c.fillStyle = '#6A4A32'; c.fillRect(x - w/2, fl - 170, 16, 170); c.fillRect(x + w/2 - 16, fl - 120, 16, 120); c.fillStyle = col; c.beginPath(); c.roundRect(x - w/2 + 8, fl - 110, w - 16, 60, 10); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(x - w/2 + 56, fl - 116, 40, 16, 0, 0, TAU); c.fill(); c.fillStyle = shade(col, -.1); c.fillRect(x - w/2 + 8, fl - 60, w - 16, 10); },
  bunk: (dx) => (t, X, fl) => { const x = X + dx; c.fillStyle = '#3A2A1E'; c.beginPath(); c.roundRect(x - 120, fl - 300, 240, 120, 16); c.fill(); c.fillStyle = '#E8DCC0'; c.fillRect(x - 110, fl - 220, 220, 34); c.fillStyle = '#C86A5A'; c.fillRect(x - 40, fl - 230, 150, 40); },
  lamp: (dx, y = 260) => (t, X, fl) => { const x = X + dx; c.strokeStyle = '#4A3A2E'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, -200); c.lineTo(x, y - 30); c.stroke(); glow(x, y, 200, 'rgba(255,214,130,.8)', .6); c.fillStyle = '#E8A040'; c.beginPath(); c.moveTo(x - 24, y - 20); c.lineTo(x + 24, y - 20); c.lineTo(x + 16, y + 10); c.lineTo(x - 16, y + 10); c.fill(); },
  rug: (dx, w = 420, col = '#A84A3A') => (t, X, fl) => { c.fillStyle = col; c.beginPath(); c.ellipse(X + dx, fl + 34, w/2, 26, 0, 0, TAU); c.fill(); c.strokeStyle = shade(col, .3); c.lineWidth = 3; c.beginPath(); c.ellipse(X + dx, fl + 34, w/2 - 16, 18, 0, 0, TAU); c.stroke(); },
  picture: (dx, y = 360, col = '#5A7A5A') => (t, X, fl) => { const x = X + dx; c.fillStyle = '#C8A04A'; c.fillRect(x - 52, fl - y - 40, 104, 80); c.fillStyle = col; c.fillRect(x - 42, fl - y - 30, 84, 60); c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.arc(x - 12, fl - y - 6, 14, 0, TAU); c.fill(); },
  door: (dx, col = '#5A3A26', round = true) => (t, X, fl) => { const x = X + dx; c.fillStyle = shade(col, -.2); c.beginPath(); c.moveTo(x - 66, fl); c.lineTo(x - 66, fl - 200); if(round) c.quadraticCurveTo(x, fl - 280, x + 66, fl - 200); else c.lineTo(x + 66, fl - 200); c.lineTo(x + 66, fl); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(x - 56, fl); c.lineTo(x - 56, fl - 196); if(round) c.quadraticCurveTo(x, fl - 266, x + 56, fl - 196); else c.lineTo(x + 56, fl - 196); c.lineTo(x + 56, fl); c.fill(); c.fillStyle = '#D8B85A'; c.beginPath(); c.arc(x + 36, fl - 100, 5, 0, TAU); c.fill(); },
  chairs: (dx, n = 4, gap = 90) => (t, X, fl) => { for(let i=0;i<n;i++){ const x = X + dx + i*gap; c.fillStyle = '#6A4A32'; c.fillRect(x - 24, fl - 150, 8, 150); c.fillRect(x - 24, fl - 70, 52, 10); c.fillRect(x + 20, fl - 70, 8, 70); c.fillRect(x - 24, fl - 150, 8, 80); } },
  hatstand: (dx) => (t, X, fl) => { const x = X + dx; c.strokeStyle = '#5A3A26'; c.lineWidth = 8; c.beginPath(); c.moveTo(x, fl); c.lineTo(x, fl - 230); c.moveTo(x - 20, fl - 220); c.lineTo(x + 20, fl - 220); c.stroke(); c.fillStyle = '#C8C0B0'; c.fillRect(x - 40, fl - 300, 80, 60); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - 30, fl - 292, 30, 44); },
};
function dish(kind, x, y){ if(kind === 'pie'){ c.fillStyle = '#C8904A'; c.beginPath(); c.ellipse(x, y - 8, 30, 12, 0, Math.PI, 0); c.fill(); c.fillStyle = '#F4EEE0'; c.fillRect(x - 34, y - 6, 68, 6); }
  else if(kind === 'cheese'){ c.fillStyle = '#F2D068'; c.beginPath(); c.moveTo(x - 20, y); c.lineTo(x + 20, y); c.lineTo(x + 20, y - 16); c.lineTo(x - 6, y - 22); c.fill(); }
  else if(kind === 'bread'){ c.fillStyle = '#D8A060'; c.beginPath(); c.ellipse(x, y - 9, 26, 10, 0, 0, TAU); c.fill(); }
  else if(kind === 'jug'){ c.fillStyle = '#E8E0CC'; c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 10, y); c.lineTo(x + 13, y - 30); c.lineTo(x - 13, y - 30); c.fill(); }
  else if(kind === 'chicken'){ c.fillStyle = '#D8A070'; c.beginPath(); c.ellipse(x, y - 12, 22, 13, 0, 0, TAU); c.fill(); c.fillStyle = '#F4EEE0'; c.fillRect(x - 30, y - 4, 60, 4); }
  else if(kind === 'bowl'){ c.fillStyle = '#B8865A'; c.beginPath(); c.ellipse(x, y - 8, 18, 8, 0, 0, Math.PI); c.fill(); c.fillStyle = '#F2E8D0'; c.beginPath(); c.ellipse(x, y - 9, 16, 4, 0, 0, TAU); c.fill(); }
  else if(kind === 'glass'){ c.fillStyle = 'rgba(200,220,230,.7)'; c.fillRect(x - 5, y - 18, 10, 18); }
  else if(kind === 'candle'){ c.fillStyle = '#F4EEE0'; c.fillRect(x - 4, y - 30, 8, 30); glow(x, y - 36, 50, 'rgba(255,220,140,.9)', .6); c.fillStyle = '#F6C84A'; c.beginPath(); c.ellipse(x, y - 36, 3, 6, 0, 0, TAU); c.fill(); } }
