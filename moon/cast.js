/* A Trip to the Moon: the people, the Moon's people and the shell. Uses the shared kit (../shared/kit.js).
   A figure stands with its feet at (x, y), faces right and is about 165 units tall without its hat. */
const INK = '#4A2438', shade = (col, k) => mix(col, k < 0 ? '#3A1E3C' : '#FFFFFF', Math.abs(k));
const oval = (x, y, a, b, col, r = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, TAU); c.fill(); };
const poly = (col, ...p) => { c.fillStyle = col; c.beginPath(); p.forEach(q => c.lineTo(q[0], q[1])); c.closePath(); c.fill(); };
const line = (col, w, ...p) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach(q => c.lineTo(q[0], q[1])); c.stroke(); };
const box = (col, x, y, w, h, r = 0) => { c.fillStyle = col; if(r){ c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); } else c.fillRect(x, y, w, h); };
const shape = (col, fn) => { c.fillStyle = col; c.beginPath(); fn(); c.closePath(); c.fill(); };
const at = (x, y, fn, s = 1, r = 0) => { c.save(); c.translate(x, y); if(r) c.rotate(r); if(s !== 1) c.scale(s, Math.abs(s)); fn(); c.restore(); };
function star(x, y, r, col, turn = 0, n = 5, inner = .45){ c.fillStyle = col; c.beginPath(); for(let i=0;i<n*2;i++){ const a = turn - Math.PI/2 + i*Math.PI/n, m = i % 2 ? r*inner : r; c.lineTo(x + Math.cos(a)*m, y + Math.sin(a)*m); } c.closePath(); c.fill(); }
function bone(ax, ay, bx, by, l1, l2, bend){ const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - .01), a = Math.atan2(dy, dx), q = Math.acos(clamp((l1*l1 + d*d - l2*l2)/(2*l1*d), -1, 1))*bend; return [ax + Math.cos(a + q)*l1, ay + Math.sin(a + q)*l1, ax + Math.cos(a)*d, ay + Math.sin(a)*d]; }

/* the six travelers; a and b are the two colors of the robe, coat and vest the travelling clothes */
const CAST = {
  barb:  { name: 'Barbenfouillis', skin: '#F2C4A0', hair: '#FFFFFF', beard: 34, robe: '#4E62B8', trim: '#F2C46B', coat: '#7A4A86', vest: '#F2C46B', pants: '#5A4A6E', nose: 1.25, brow: true, hat: 'top' },
  nost:  { name: 'Nostradamus', skin: '#EBBB94', hair: '#C9CBDA', beard: 44, robe: '#C8506A', trim: '#FFE3B0', coat: '#3E7C8C', vest: '#F6D9C0', pants: '#46586E', nose: 1.1, tall: 1.06, hat: 'top' },
  alco:  { name: 'Alcofrisbas', skin: '#E8B08A', hair: '#B5562E', beard: 18, robe: '#2F8F86', trim: '#FFD98A', coat: '#B0603A', vest: '#8CC0A8', pants: '#6A4A40', nose: 1, belly: 9, hat: 'bowler' },
  omega: { name: 'Omega', skin: '#C98E66', hair: '#3E2A34', beard: 0, stache: true, robe: '#E08A3E', trim: '#FFF1C8', coat: '#4C6EA8', vest: '#E8A0A0', pants: '#3E4A66', nose: .9, glass: true, hat: 'bowler' },
  micro: { name: 'Micromegas', skin: '#F4CDB0', hair: '#8A6A4A', beard: 8, robe: '#8A5AA8', trim: '#CDE8D8', coat: '#5E9A5A', vest: '#F4E2A8', pants: '#5A5A48', nose: 1.35, tall: .88, belly: 5, hat: 'top' },
  para:  { name: 'Parafaragaramus', skin: '#DCA27A', hair: '#E9E4DA', beard: 26, robe: '#5E9A5A', trim: '#F9C9B0', coat: '#C04A5C', vest: '#FBE9C8', pants: '#5E3E56', nose: 1.05, tall: 1.03, glass: true, hat: 'bowler' },
  grump: { name: 'A member', skin: '#EDBB9A', hair: '#6A5A6A', beard: 14, robe: '#6E7486', trim: '#D8DCE8', coat: '#6E7486', vest: '#D8DCE8', pants: '#4A4A5E', hat: 'bowler', nose: 1.5, brow: true },
  sailor:  { skin: '#F2C09C', hair: '#A85E34', body: 'sailor', hat: 'sailor', nose: .7, coat: '#FFFFFF', vest: '#3E6DB4', pants: '#3E6DB4' },
  sailor2: { skin: '#B57A54', hair: '#2E2028', body: 'sailor', hat: 'sailor', nose: .75, coat: '#FFFFFF', vest: '#C8506A', pants: '#FFFFFF' },
  officer: { skin: '#EDB894', hair: '#5A3A2A', stache: true, body: 'coat', hat: 'kepi', nose: 1, coat: '#2E4E92', vest: '#2E4E92', pants: '#D2504E', braid: true },
  smith:   { skin: '#D59A72', hair: '#4A3028', stache: true, body: 'worker', hat: 'cap', nose: 1.1, coat: '#F4E6CC', vest: '#A8623A', pants: '#4E5E7E' },
  smith2:  { skin: '#A86E4A', hair: '#2E2028', beard: 9, body: 'worker', nose: 1, coat: '#CFE0E4', vest: '#8A5230', pants: '#6A5A56' },
  mayor:   { skin: '#F4C6A4', hair: '#EDEAE4', stache: true, body: 'coat', hat: 'top', nose: 1.1, coat: '#33415E', vest: '#FFF6E0', pants: '#4A4A5E', belly: 13, sash: true },
  fireman: { skin: '#E8B08C', hair: '#5A3A2A', stache: true, body: 'coat', hat: 'helmet', nose: 1, coat: '#35507E', vest: '#C8413E', pants: '#35507E', braid: true },
  piper:   { skin: '#E2AA84', hair: '#4A342E', stache: true, body: 'coat', hat: 'kepi', nose: 1, coat: '#C8413E', vest: '#FFFFFF', pants: '#FFFFFF', braid: true },
  man:     { skin: '#EBB896', hair: '#5A3E34', stache: true, body: 'coat', hat: 'bowler', nose: 1, coat: '#6E8AA8', vest: '#FFF1D6', pants: '#5A5468' },
  lady:    { skin: '#F6CDB2', hair: '#9A5A34', body: 'gown', hat: 'bonnet', nose: .65, coat: '#E87E92', vest: '#FFE6D8', trim: '#FFFFFF' },
};
function person(who, x, y, o = {}){
  const P = { ...CAST[who], ...o }, t = P.t ?? T, s = (P.s || 1)*(P.tall || 1), dir = P.dir || 1, w = P.walk || 0, ph = P.ph || 0, sit = P.sit || 0, body = P.body || (P.travel ? 'coat' : 'robe'), id = x*.013 + who.length;
  const bob = Math.abs(Math.sin(ph))*4*w, breathe = Math.sin(t*1.8 + id*5), hip = -62 + sit*24, robe = body === 'robe', gown = body === 'gown', belly = P.belly || 0, scared = P.scared || 0;
  if(!P.noShadow && !P.lie) contact(x, y + 2, 40*s, .24);
  c.save(); c.translate(x + (scared ? Math.sin(t*46 + id)*1.6*scared : 0), y - bob*s); if(P.lie) c.rotate(-Math.PI/2*P.lie*dir); if(P.spin) c.rotate(P.spin); c.scale(s*dir, s); c.lineCap = 'round'; c.lineJoin = 'round';
  const lean = (P.lean || 0) + w*.05, sx = Math.sin(lean)*52, top = hip - 46 + breathe*.5; // the shoulders
  const sleeve = robe ? P.robe : P.coat;
  const arm = (hand, near) => { const ax = sx + (near ? 7 : -7), ay = top + 8, h = hand || [ax + 4 + Math.sin(ph + (near ? Math.PI : 0))*20*w, hip + 8 - Math.abs(Math.sin(ph))*5*w], j = bone(ax, ay, h[0], h[1], 29, 29, h[0] >= ax - 8 ? 1 : -1), col = near ? sleeve : shade(sleeve, -.22), bare = body === 'worker';
    c.strokeStyle = col; c.lineWidth = robe ? 15 : 13; c.beginPath(); c.moveTo(ax, ay); c.lineTo(j[0], j[1]); c.stroke(); c.strokeStyle = bare ? shade(P.skin, near ? 0 : -.15) : col; c.lineWidth = bare ? 9 : 11; c.beginPath(); c.moveTo(j[0], j[1]); c.lineTo(lerp(j[0], j[2], .85), lerp(j[1], j[3], .85)); c.stroke();
    const a = Math.atan2(j[3] - j[1], j[2] - j[0]);
    if(robe){ c.save(); c.translate(j[2], j[3]); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(-28, -6); c.lineTo(-3, -9); c.quadraticCurveTo(1, 8, -7, 21 + Math.sin(t*2 + id)*1.5); c.quadraticCurveTo(-20, 13, -28, 6); c.fill(); c.strokeStyle = P.trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-3, -9); c.quadraticCurveTo(1, 8, -7, 21 + Math.sin(t*2 + id)*1.5); c.stroke(); c.restore(); }
    else if(!bare){ c.strokeStyle = body === 'sailor' ? P.vest : '#FFFDF4'; c.lineWidth = 11; const e = .84; c.beginPath(); c.moveTo(lerp(j[0], j[2], e), lerp(j[1], j[3], e)); c.lineTo(lerp(j[0], j[2], e + .04), lerp(j[1], j[3], e + .04)); c.stroke(); }
    oval(j[2] + Math.cos(a)*4, j[3] + Math.sin(a)*4, 6.6, 6, near ? P.skin : shade(P.skin, -.12), a); return [j[2] + Math.cos(a)*4, j[3] + Math.sin(a)*4]; };
  const farHand = arm(P.handF, false); if(P.itemF) at(farHand[0], farHand[1], P.itemF);
  // legs
  const leg = far => { const p = ph + (far ? Math.PI : 0), f = Math.sin(p)*24*w + (far ? -8 : 8)*(1 - w*.6) + sit*30, up = Math.max(0, Math.cos(p))*13*w, kx = f*.5 + Math.max(0, Math.cos(p))*9*w + sit*20, ky = lerp(-32, -40, sit) - up*.4, col = P.pants || shade(P.robe || '#666666', -.3), C = far ? shade(col, -.2) : col;
    c.strokeStyle = C; c.lineWidth = 15; c.beginPath(); c.moveTo(far ? -5 : 5, hip); c.lineTo(kx, ky); c.lineTo(f, -9 - up); c.stroke();
    c.fillStyle = far ? '#2E2030' : '#40283A'; c.beginPath(); c.roundRect(f - 8, -12 - up, 23, 12, [6, 8, 2, 3]); c.fill(); if(body === 'sailor') box('#FFFFFF', f - 8, -16 - up, 15, 5, 2); };
  if(robe || gown){
    if(gown){ oval(-4 + Math.sin(ph)*12*w, -4, 9, 5, '#5A3A4A'); oval(10 - Math.sin(ph)*12*w, -4, 9, 5, '#5A3A4A'); } else { oval(-6 + Math.sin(ph)*16*w, -5, 13, 6, '#6A3A4A'); oval(12 - Math.sin(ph)*16*w, -5, 13, 6, '#7A4656'); }
    const col = robe ? P.robe : P.coat, sw = Math.sin(ph)*7*w, wide = (gown ? 40 : 31) + belly*.6, g = c.createLinearGradient(-wide, 0, wide, 0); g.addColorStop(0, shade(col, -.25)); g.addColorStop(.5, col); g.addColorStop(1, shade(col, .1)); c.fillStyle = g;
    c.beginPath(); c.moveTo(sx - 13, top - 1); c.bezierCurveTo(sx - 21, top + 18, -17 - (gown ? -5 : belly), hip, -wide - w*4, -7); c.quadraticCurveTo(0, 2, wide + sw + sit*18, -7); c.bezierCurveTo(19 + belly*1.7 + sit*22, hip + 4, sx + 19 + (gown ? -4 : belly), top + 20, sx + 13, top - 1); c.quadraticCurveTo(sx, top - 8, sx - 13, top - 1); c.fill();
    c.strokeStyle = P.trim; c.lineWidth = gown ? 6 : 4.5; c.beginPath(); c.moveTo(-wide - w*4 + 1, -9); c.quadraticCurveTo(0, 0, wide + sw + sit*18 - 1, -9); c.stroke();
    if(robe){ c.lineWidth = 3; c.beginPath(); c.moveTo(sx + 9, top + 2); c.quadraticCurveTo(15 + belly*1.6 + sit*14, hip, 14 + sw + sit*18, -7); c.stroke(); [[-10, -78, 5.5, 5], [-18, -34, 6.5, 5], [-2, -52, 4, 4], [4, -20, 5, 5], [-4, -100, 4, 4]].forEach(([a, b, r, n], i) => star(a + sx*.4, b + sit*16, r, P.trim, i + id, n, n === 4 ? .3 : .45)); }
    else { shape(P.vest, () => { c.moveTo(sx + 2, top); c.lineTo(sx + 12, top + 2); c.quadraticCurveTo(sx + 15, top + 20, 9, hip - 2); }); line(P.vest, 5, [-9, hip - 2], [11, hip - 2]); }
  } else {
    leg(true); leg(false); const coat = P.coat, flap = Math.sin(t*3 + id)*2 + w*8;
    if(body === 'coat') shape(shade(coat, -.16), () => { c.moveTo(-14, hip - 12); c.quadraticCurveTo(-20 - flap, hip + 10, -24 - flap, hip + 36); c.lineTo(-7 - flap*.5, hip + 38); c.lineTo(6, hip + 2); });
    const g = c.createLinearGradient(-18, 0, 20, 0); g.addColorStop(0, shade(coat, -.22)); g.addColorStop(.55, coat); g.addColorStop(1, shade(coat, .08)); c.fillStyle = g; const bw = 15, ww = 13 + belly;
    c.beginPath(); c.moveTo(sx - bw + 3, top - 1); c.quadraticCurveTo(sx - bw - 5, top + 12, -ww - 1, hip + 4); c.lineTo(ww + 2, hip + 4); c.quadraticCurveTo(sx + bw + 5 + belly*1.3, top + 18, sx + bw - 2, top - 1); c.quadraticCurveTo(sx, top - 8, sx - bw + 3, top - 1); c.fill();
    if(body === 'coat'){ shape(P.vest, () => { c.moveTo(sx + 1, top - 2); c.quadraticCurveTo(sx + 1, top + 24, 3, hip + 3); c.lineTo(ww + 1, hip + 3); c.quadraticCurveTo(sx + bw + 4 + belly*1.3, top + 18, sx + bw - 3, top); }); if(!P.braid){ shape('#FFFDF4', () => { c.moveTo(sx + 3, top - 3); c.lineTo(sx + 14, top - 1); c.lineTo(sx + 12, top + 13); }); at(sx + 10, top + 3, () => { poly(P.tie || '#C8413E', [0, 0], [-8, -5], [-8, 5]); poly(P.tie || '#C8413E', [0, 0], [8, -5], [8, 5]); }); [18, 28, 38].forEach(d => oval(sx*.6 + 11 + belly*1.2, top + d, 1.7, 1.7, '#5A3A4A')); }
      else { for(let i=0;i<4;i++) line(GOLD, 2.6, [sx*.6 + 1, top + 8 + i*9], [sx*.6 + 13, top + 8 + i*9]); line('#FFFFFF', 4, [sx - 11, top + 4], [14, hip - 2]); oval(sx - 11, top + 2, 8, 4, GOLD); } if(P.sash){ c.lineWidth = 5; ['#3E6DB4', '#FFFFFF', '#D2504E'].forEach((q, i) => line(q, 5, [sx - 12 + i*5, top + 3], [10 + i*5, hip + 1])); } }
    if(body === 'sailor'){ for(let i=0;i<3;i++) line(P.vest, 3, [sx*.6 - 14 + i, top + 20 + i*10], [sx*.6 + 15 - i, top + 20 + i*10]); shape(P.vest, () => { c.moveTo(sx - 15, top); c.lineTo(sx - 13, top + 15); c.lineTo(sx + 2, top + 12); c.lineTo(sx + 11, top + 19); c.lineTo(sx + 14, top); }); line('#FFFFFF', 1.5, [sx - 11, top + 12], [sx + 2, top + 9], [sx + 10, top + 15]); }
    if(body === 'worker'){ shape(P.vest, () => { c.moveTo(sx, top + 12); c.lineTo(sx + 13, top + 13); c.lineTo(18, hip + 26); c.lineTo(-6, hip + 28); }); line(P.vest, 3, [sx, top + 12], [sx - 6, top]); line(P.vest, 3, [-14, hip - 4], [14, hip - 4]); }
    else if(body !== 'coat') line('#40283A', 4, [-13, hip + 2], [14, hip + 2]);
    if(P.medal){ line('#D2504E', 4, [sx + 2, top + 8], [sx + 5, top + 17]); star(sx + 5, top + 23, 9*P.medal, '#F2B632', 0, 8, .7); oval(sx + 5, top + 23, 4, 4, '#FFF6D8'); }
  }
  head(P, sx, top, lean, t, id, travelHat(P, body));
  const hand = arm(P.handN, true); if(P.item) at(hand[0], hand[1], P.item);
  c.restore();
}
const travelHat = (P, body) => P.noHat ? '' : body === 'robe' ? 'cone' : P.hat;
function head(P, sx, top, lean, t, id, hatKind){
  c.save(); c.translate(sx + 2, top - 2); line(shade(P.skin, -.14), 11, [0, 2], [1, -7]); c.translate(2, -23); c.rotate((P.nod || 0) + lean*.5); const N = P.nose || 1;
  if(P.body === 'gown'){ oval(-7, 1, 17, 18, P.hair); oval(-15, -13, 9, 9, P.hair); } else shape(P.hair, () => { c.moveTo(4, -18); c.bezierCurveTo(-24, -20, -24, 8, -15, 17); c.quadraticCurveTo(-6, 20, -2, 8); });
  shape(P.skin, () => { c.moveTo(3, -19); c.bezierCurveTo(14, -18, 18, -8, 17, 1); c.bezierCurveTo(18, 14, 9, 19, 1, 18); c.bezierCurveTo(-12, 17, -16, 6, -15, -3); c.bezierCurveTo(-14, -14, -6, -19, 3, -19); });
  oval(9, 7, 5.4, 3.8, 'rgba(228,96,86,.28)'); oval(-9, 2, 4.4, 5.6, shade(P.skin, -.1)); // cheek, ear
  const blink = (t*.29 + id) % 1 > .965, eyes = blink ? 'shut' : P.eyes || 'open', sad = P.sad || 0, wow = P.wow || 0;
  if(eyes === 'open'){ [[5, 1], [13.4, .86]].forEach(([ex, q]) => { oval(ex, -4, 3.6*q*(1 + wow*.3), 4.5*q*(1 + wow*.35), '#FFFFFF'); oval(ex + 1.1 + (P.look || 0), -3.6 - (P.nod < -.15 ? 1 : 0), 2, 2.5, '#2E1A2E'); }); } else [[5, 1], [13, .8]].forEach(([ex, q]) => { c.strokeStyle = '#4A2438'; c.lineWidth = 1.9; c.beginPath(); c.arc(ex, -5, 3.6*q, .3, Math.PI - .3); c.stroke(); });
  c.strokeStyle = shade(P.hair, P.hair === '#FFFFFF' ? 0 : -.12); c.lineWidth = P.brow ? 4.4 : 2.8; const cross = P.cross || 0; c.beginPath(); c.moveTo(0, -12 + cross*-1 + sad*2 - wow*3); c.lineTo(8, -12.5 + cross*4 - sad*2 - wow*3); c.moveTo(11.5, -12.5 + cross*4 - sad*2 - wow*3); c.lineTo(17, -11 + sad*2 - wow*3); c.stroke();
  const open = P.talk ? Math.max(0, Math.sin(t*13 + id*9)*.8 + Math.sin(t*7.7)*.5)*5 : wow*5.5;
  if(P.beard){ const L = P.beard, sway = Math.sin(t*1.9 + id)*1.6; shape(P.hair, () => { c.moveTo(-13, 3); c.quadraticCurveTo(-6, 9, 3, 7); c.quadraticCurveTo(12, 5, 17.5, 4); c.bezierCurveTo(21, 14, 15 + sway, 16 + L*.6, 7 + sway*1.6, 19 + L); c.bezierCurveTo(-3 + sway, 16 + L*.7, -13, 15, -13, 3); }); c.strokeStyle = shade(P.hair, -.14); c.lineWidth = 1.4; c.beginPath(); for(let i=0;i<3;i++){ c.moveTo(-3 + i*6, 13); c.quadraticCurveTo(-1 + i*5 + sway*.5, 15 + L*.4, 3 + i*3 + sway, 16 + L*.7); } c.stroke(); }
  if(open > .4) oval(11, 10.5, 4.4, open, '#7A2A3A'); else { c.strokeStyle = '#8A3A40'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, 10 + sad); c.quadraticCurveTo(11, 13.5 - sad*5, 15.5, 9.5 + sad); c.stroke(); }
  if(P.stache || P.beard > 12){ shape(P.stache ? P.hair : shade(P.hair, -.05), () => { c.moveTo(12, 4.6); c.quadraticCurveTo(3, 3, -2, 9); c.quadraticCurveTo(6, 10.5, 12.4, 7.4); c.quadraticCurveTo(18, 10, 22, 6); c.quadraticCurveTo(18, 3, 12, 4.6); }); }
  shape(shade(P.skin, -.05), () => { c.moveTo(9, -4); c.quadraticCurveTo(14 + 8*N, -1, 14 + 7*N, 3.6); c.quadraticCurveTo(12 + 4*N, 6.4, 9, 4.8); }); oval(13 + 5.4*N, 2.4, 2.8*N, 2.6*N, 'rgba(232,110,96,.3)');
  if(P.glass){ c.strokeStyle = '#6A4A3A'; c.lineWidth = 1.7; [[5, 6], [14.6, 5.2]].forEach(([a, r]) => { c.beginPath(); c.arc(a, -3.6, r, 0, TAU); c.stroke(); }); }
  hat(hatKind, P, t, id); c.restore();
}
function hat(kind, P, t, id){
  if(kind === 'cone'){ const col = P.robe, g = c.createLinearGradient(-18, 0, 18, 0); g.addColorStop(0, shade(col, -.25)); g.addColorStop(.6, col); g.addColorStop(1, shade(col, .12)); const tip = [-15 + Math.sin(t*1.6 + id)*2.5, -88]; shape(g, () => { c.moveTo(-18, -9); c.quadraticCurveTo(-11, -48, tip[0], tip[1]); c.quadraticCurveTo(7, -50, 18, -13); c.quadraticCurveTo(0, -20, -18, -9); }); c.strokeStyle = P.trim; c.lineWidth = 6; c.beginPath(); c.moveTo(-18.5, -10); c.quadraticCurveTo(0, -20, 18.5, -13); c.stroke(); star(0, -34, 7, P.trim, .2); star(-7, -56, 4.4, P.trim, .8, 4, .3); oval(tip[0], tip[1], 5, 5, P.trim); }
  if(kind === 'top'){ shape('#3A2A44', () => { c.moveTo(-14, -13); c.lineTo(-16, -48); c.quadraticCurveTo(0, -53, 17, -49); c.lineTo(15, -15); }); shape('rgba(255,255,255,.14)', () => { c.moveTo(3, -16); c.lineTo(5, -49); c.lineTo(11, -49); c.lineTo(10, -16); }); line(P.vest || '#C8506A', 6, [-13.5, -19], [14.5, -20]); line('#3A2A44', 6, [-24, -12], [25, -15]); }
  if(kind === 'bowler'){ const col = P.hatCol || shade(P.coat, -.35); shape(col, () => { c.moveTo(-16, -11); c.bezierCurveTo(-18, -38, 17, -40, 17, -14); }); line(P.vest, 4.5, [-15.5, -15], [16.5, -17]); line(col, 5.5, [-23, -10], [23, -14]); }
  if(kind === 'sailor'){ shape('#FFFFFF', () => { c.moveTo(-18, -10); c.bezierCurveTo(-26, -27, 18, -34, 20, -15); }); line(P.vest, 6, [-17, -10], [18, -14]); oval(-1, -28, 6, 5.5, '#D2504E'); poly(P.vest, [-17, -10], [-31 + Math.sin(t*3 + id)*3, 1], [-25, 5]); }
  if(kind === 'kepi'){ shape(P.coat, () => { c.moveTo(-16, -11); c.lineTo(-13, -33); c.lineTo(13, -35); c.lineTo(17, -14); }); line(GOLD, 4, [-15.5, -15], [16.5, -18]); shape('#2E2030', () => { c.moveTo(6, -15); c.quadraticCurveTo(22, -16, 29, -8); c.quadraticCurveTo(18, -11, 7, -10); }); oval(2, -27, 3.6, 3.6, GOLD); }
  if(kind === 'helmet'){ shape('#E8B23E', () => { c.moveTo(-19, -7); c.bezierCurveTo(-22, -40, 20, -42, 19, -13); }); shape('#C98F2A', () => { c.moveTo(-14, -26); c.quadraticCurveTo(0, -50, 16, -28); c.quadraticCurveTo(0, -36, -14, -26); }); line('#F8D880', 4, [-21, -6], [25, -13]); oval(9, -23, 4.5, 5.5, '#FFF0C0'); }
  if(kind === 'cap'){ shape('#6E5A6A', () => { c.moveTo(-18, -9); c.bezierCurveTo(-24, -31, 13, -34, 18, -15); }); line('#54424F', 5, [4, -14], [26, -11]); }
  if(kind === 'bonnet'){ const col = P.hatCol || '#FFF1D0'; oval(-1, -15, 27, 7, col, -.12); shape(col, () => { c.moveTo(-15, -15); c.bezierCurveTo(-15, -34, 12, -36, 14, -19); }); line(P.coat, 4.5, [-14, -17], [14, -21]); [[-9, -24, '#F2A23A'], [-2, -28, '#E8607A'], [6, -26, '#FFFFFF']].forEach(q => oval(q[0], q[1], 5, 5, q[2])); }
  if(kind === 'crown'){ shape('#5EA84A', () => { c.moveTo(-18, -8); c.quadraticCurveTo(0, -20, 19, -11); c.lineTo(18, -16); c.quadraticCurveTo(0, -26, -18, -14); }); for(let i=0;i<8;i++) oval(-17 + i*5, -13 - Math.sin(i/7*Math.PI)*6 - (i % 2)*4, 5.4, 3, i % 2 ? '#7CC25E' : '#4A9448', i % 2 ? -.8 : .5); star(1, -23, 6, '#F2C46B'); }
}

/* things to hold */
function umbrella(open = 0, col = '#C04A5C'){ c.save(); c.rotate(open ? 0 : 0); line('#6A4030', 3.6, [0, 14], [0, -66]); c.strokeStyle = '#6A4030'; c.lineWidth = 3.6; c.beginPath(); c.arc(-5, 14, 5, 0, Math.PI); c.stroke(); if(open < .15) shape(col, () => { c.moveTo(-3, -8); c.quadraticCurveTo(-9, -30, 0, -66); c.quadraticCurveTo(9, -30, 3, -8); }); else { const r = 56*open, y = -42; shape(col, () => { c.moveTo(-r, y); c.bezierCurveTo(-r*.8, y - 42*open - 14, r*.8, y - 42*open - 14, r, y); for(let i=3;i>=0;i--) c.quadraticCurveTo(-r + (i + .5)*r/2, y - 9*open, -r + i*r/2, y); }); c.strokeStyle = shade(col, .35); c.lineWidth = 2; c.beginPath(); [-.5, 0, .5].forEach(q => { c.moveTo(0, y - 24 - 14*open); c.quadraticCurveTo(q*r*1.1, y - 22*open, q*r, y - 2); }); c.stroke(); } c.restore(); }
const scope = (col = '#D9A23E') => { c.save(); c.rotate(-.5); box(shade(col, -.2), -34, -7, 34, 14, 3); box(col, -2, -9, 36, 18, 3); box('#FFF0C0', 32, -11, 6, 22, 2); box('#8A5230', -14, -8, 5, 16, 1); c.restore(); };
const stool = (x, y, s = 1) => at(x, y, () => { line('#8A5230', 6, [-17, 0], [11, -33]); line('#A8683A', 6, [17, 0], [-11, -33]); box('#C8506A', -21, -42, 42, 10, 5); box('#E87E92', -21, -42, 42, 4, 3); }, s);
const hammer = () => { c.save(); c.rotate(.5); line('#A8683A', 5, [0, 8], [0, -34]); box('#7A7488', -13, -44, 26, 13, 3); c.restore(); };
const sword = () => { c.save(); c.rotate(.25); line('#F4F8FF', 5, [0, -4], [6, -78]); line(GOLD, 5, [-8, -3], [8, -5]); c.restore(); };
const flagOf = (cols, h = 96, w = 78) => () => { line('#8A5A3A', 4.5, [0, 30], [0, -h]); for(let n=0;n<cols.length;n++) shape(cols[n], () => { const x0 = n*w/cols.length, x1 = (n + 1)*w/cols.length, yy = q => -h + 3 + Math.sin(T*5 - q*.06)*5*q/w; for(let q=0;q<=4;q++) c.lineTo(lerp(x0, x1, q/4), yy(lerp(x0, x1, q/4))); for(let q=4;q>=0;q--) c.lineTo(lerp(x0, x1, q/4), yy(lerp(x0, x1, q/4)) + 46); }); };
const horn = () => { line('#F2B632', 6, [-6, 2], [34, -10]); poly('#F2B632', [30, -14], [56, -30], [60, -2], [33, -6]); oval(58, -16, 5, 14, '#C98F2A', -.1); };
const drum = () => { box('#D2504E', -16, 0, 32, 26, 3); line('#FFF6E0', 3, [-16, 2], [16, 2]); line('#FFF6E0', 3, [-16, 24], [16, 24]); line(GOLD, 2, [-16, 4], [-6, 22], [4, 4], [14, 22]); };

/* the Moon's people: half insect, half acrobat */
function selenite(x, y, o = {}){
  const t = o.t ?? T, s = o.s || 1, dir = o.dir || 1, id = x*.01 + (o.id || 0), col = o.col || '#4FB3A0', col2 = o.col2 || '#F2A07A', hop = o.hop || 0, ph = o.ph || 0, w = o.walk || 0, up = Math.abs(Math.sin(ph))*26*w + hop;
  if(!o.noShadow) contact(x, y + 2, 34*s, .2*(1 - Math.min(.7, hop/200)));
  c.save(); c.translate(x, y - up*s); if(o.spin){ c.translate(0, -70*s); c.rotate(o.spin); c.translate(0, 70*s); } c.scale(s*dir, s); c.lineCap = 'round'; c.lineJoin = 'round'; const wig = Math.sin(t*4 + id*7), crouch = o.crouch ?? .5, hip = -56 + crouch*14, sx = 10 + crouch*8, top = hip - 40;
  const leg = f => { const a = Math.sin(ph + (f ? Math.PI : 0))*22*w, X = (f ? -14 : 12) + a, k = shade(col, f ? -.3 : -.08); c.strokeStyle = k; c.lineWidth = 7.5; c.beginPath(); c.moveTo(f ? -4 : 4, hip); c.lineTo(X + 17 + crouch*6, hip*.52); c.lineTo(X - 5, -17); c.lineTo(X + 2, -3); c.stroke(); shape(k, () => { c.moveTo(X - 4, -7); c.lineTo(X + 21, 0); c.lineTo(X - 6, 1); }); };
  const arm = (f, hand) => { const h = hand || [sx + 30 + wig*5, hip - 4 - (f ? 14 : 0) + wig*6], j = bone(sx, top + 8, h[0], h[1], 27, 27, 1), k = shade(col, f ? -.3 : -.08); c.strokeStyle = k; c.lineWidth = 7; c.beginPath(); c.moveTo(sx, top + 8); c.lineTo(j[0], j[1]); c.lineTo(j[2], j[3]); c.stroke(); const a = Math.atan2(j[3] - j[1], j[2] - j[0]); c.save(); c.translate(j[2], j[3]); c.rotate(a); const g = .25 + .2*Math.abs(wig); [1, -1].forEach(d => shape(f ? shade(col2, -.15) : col2, () => { c.moveTo(0, 0); c.quadraticCurveTo(10, d*(14 + g*10), 25, d*(4 + g*14)); c.quadraticCurveTo(12, d*(3 + g*5), 0, 0); })); c.restore(); return j; };
  arm(true, o.handF); leg(true);
  for(let i=0;i<4;i++) shape(shade(col2, -.08), () => { const a = lerp(hip + 2, top - 2, i/3), b = lerp(-13, sx - 14, i/3); c.moveTo(b + 4, a + 8); c.lineTo(b - 18, a - 8); c.lineTo(b + 6, a - 8); }); // spines
  const g = c.createLinearGradient(-20, 0, 26, 0); g.addColorStop(0, shade(col, -.25)); g.addColorStop(1, shade(col, .16)); shape(g, () => { c.moveTo(-11, hip + 8); c.bezierCurveTo(-24, hip - 16, sx - 22, top + 2, sx - 4, top - 4); c.bezierCurveTo(sx + 20, top, sx + 16, hip - 12, 11, hip + 9); }); c.strokeStyle = shade(col, .5); c.lineWidth = 2.4; c.beginPath(); for(let i=0;i<4;i++){ const a = lerp(top + 9, hip + 2, i/3), b = lerp(sx + 9, 9, i/3); c.moveTo(b - 12, a + 3); c.quadraticCurveTo(b - 3, a + 6, b + 1, a); } c.stroke();
  leg(false);
  c.save(); c.translate(sx + 9, top - 16); c.rotate(wig*.06 + (o.nod || 0)); // head: a round shell, a beak, two big eyes
  [[-1, -.5], [1, .05]].forEach(([d, a]) => { c.strokeStyle = shade(col, -.2); c.lineWidth = 3; c.beginPath(); c.moveTo(-4 + d*5, -15); c.quadraticCurveTo(-10 + d*12, -34, -8 + d*17 + wig*3, -44); c.stroke(); oval(-8 + d*17 + wig*3, -46, 5, 5, '#FFE08A'); });
  shape(col, () => { c.moveTo(-18, 2); c.bezierCurveTo(-20, -24, 14, -26, 18, -7); c.quadraticCurveTo(38, -2, 41, 9); c.quadraticCurveTo(26, 8, 17, 13); c.bezierCurveTo(4, 19, -14, 16, -18, 2); }); shape(shade(col, -.24), () => { c.moveTo(17, 6); c.quadraticCurveTo(28, 6, 34, 13 + Math.max(0, wig)*4); c.quadraticCurveTo(22, 15, 15, 11); });
  if(o.crest) o.crest(); oval(1, -6, 9, 10, '#FFF8D8'); oval(14, -6, 6.6, 8, '#FFF8D8'); oval(3.4, -5, 4, 5.4, '#4A1E3A'); oval(16, -5, 3, 4.6, '#4A1E3A'); oval(2.2, -8, 1.5, 1.8, '#FFFFFF'); oval(15, -8, 1.2, 1.5, '#FFFFFF'); c.restore();
  const j = arm(false, o.handN); if(o.spear) at(j[2] + 4, j[3], () => { line('#B07A4A', 4.5, [0, 62], [0, -78]); poly('#FFE9A8', [0, -104], [-9, -76], [9, -76]); line('#D2504E', 5, [-6, -74], [6, -74]); }); if(o.item) at(j[2], j[3], o.item);
  c.restore();
}
/* struck with an umbrella they go off like a puffball: k 0..1 */
function burst(x, y, k, s = 1, cols = ['#8FE0CC', '#F2A07A', '#FFE08A', '#FFFFFF']){ if(k <= 0 || k >= 1) return; const e = 1 - Math.pow(1 - k, 3), R = rng(Math.round(x) + 5); c.save(); c.globalAlpha *= Math.min(1, (1 - k)*1.7);
  for(let i=0;i<15;i++){ const a = i/15*TAU + R(), d = (24 + R()*96)*e*s, r = (17 + R()*25)*s*(.45 + e*.75); oval(x + Math.cos(a)*d, y - 66*s + Math.sin(a)*d*.8 - e*28*s, r, r, i % 4 === 3 ? '#FFFFFF' : shade(cols[i % cols.length], .3)); }
  for(let i=0;i<16;i++){ const a = R()*TAU, d = (70 + R()*150)*e*s; star(x + Math.cos(a)*d, y - 66*s + Math.sin(a)*d + k*k*80*s, (5 + R()*7)*s, cols[i % cols.length], k*6 + i); } if(k < .25) star(x, y - 66*s, 130*s*(1 - k*3), '#FFFBE4', .2, 11, .5); c.restore(); }

/* the shell: a riveted bullet, nose to the right, lying along its own middle line; 460 long, 216 across */
function shell(x, y, s = 1, rot = 0, o = {}){
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const L = 230, R = 108, body = () => { c.moveTo(-L, -R + 10); c.quadraticCurveTo(-L, -R, -L + 12, -R); c.lineTo(40, -R); c.bezierCurveTo(150, -R + 4, 214, -46, L, 0); c.bezierCurveTo(214, 46, 150, R - 4, 40, R); c.lineTo(-L + 12, R); c.quadraticCurveTo(-L, R, -L, R - 10); };
  const g = c.createLinearGradient(0, -R, 0, R); g.addColorStop(0, '#DFE9EC'); g.addColorStop(.22, '#FFFFFF'); g.addColorStop(.6, '#A9BEC9'); g.addColorStop(1, '#6E8296'); shape(g, body);
  c.save(); c.beginPath(); body(); c.clip(); if(o.half){ } [-L + 24, -84, 44].forEach((a, i) => { box('#D9A23E', a - 9, -R, 18, R*2); box('rgba(255,244,200,.7)', a - 9, -R + 34, 18, 22); for(let k=-4;k<=4;k++) oval(a, k*24, 3.4, 3.4, '#8A5A24'); }); const n = c.createLinearGradient(0, -90, 0, 90); n.addColorStop(0, '#F0A08A'); n.addColorStop(.3, '#FBCDB8'); n.addColorStop(1, '#B8504E'); shape(n, () => { c.moveTo(150, -R); c.quadraticCurveTo(136, 0, 150, R); c.lineTo(260, R); c.lineTo(260, -R); }); box('#D9A23E', 143, -R, 8, R*2);
  for(let i=0;i<4;i++) for(const y2 of [-R + 14, R - 14]) oval(-170 + i*24 + (i > 1 ? 50 : 0), y2, 2.6, 2.6, '#7A8C9C'); c.restore();
  const port = (px, r) => { oval(px, -20, r + 8, r + 8, '#C98F2A'); oval(px, -20, r + 4, r + 4, '#F6D88A'); if(o.faces){ c.save(); c.beginPath(); c.arc(px, -20, r, 0, TAU); c.clip(); box('#FFE9B0', px - r, -20 - r, r*2, r*2); o.faces(px, r); c.restore(); } else { oval(px, -20, r, r, '#8CCBE0'); shape('rgba(255,255,255,.6)', () => { c.arc(px - r*.25, -20 - r*.25, r*.5, 2.4, 4.6); c.arc(px, -20, r*.86, 4.4, 2.6, true); }); } }; port(-20, 34); port(100, 25);
  if(o.door !== undefined){ const d = o.door; box('#5A4A6E', -178, -52, 76, 130, 10); if(d > 0) glow(-140, 10, 70, 'rgba(255,226,150,.9)', d); c.save(); c.translate(-178, 0); c.scale(1 - d*.86, 1); box('#9DB2BE', 0, -52, 76, 130, 10); box('#D9A23E', 60, 8, 8, 16, 3); c.strokeStyle = '#7A8C9C'; c.lineWidth = 3; c.strokeRect(9, -42, 58, 110); c.restore(); }
  if(o.flags){ [-150, 60].forEach((a, i) => at(a, -R, () => { line('#8A5A3A', 4, [0, 0], [0, -80]); shape(['#D2504E', '#3E6DB4'][i], () => { c.moveTo(0, -80); c.quadraticCurveTo(24, -88 + Math.sin(T*5 + i)*5, 52, -66 + Math.sin(T*5 + i)*6); c.lineTo(0, -48); }); })); c.strokeStyle = '#5EA84A'; c.lineWidth = 9; c.beginPath(); for(let i=0;i<4;i++){ c.moveTo(-200 + i*82, -84); c.quadraticCurveTo(-159 + i*82, -40, -118 + i*82, -84); } c.stroke(); for(let i=0;i<13;i++) oval(-200 + i*27, -84 + Math.abs(Math.sin((i/3)*Math.PI))*24, 8, 8, ['#F2A23A', '#FFFFFF', '#E8607A'][i % 3]); }
  c.restore();
}
