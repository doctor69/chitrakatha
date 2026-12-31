/* Book 9, Shalya: people and little helpers used by its parts. */
Object.assign(CAST, {
  shalva9: { ...CAST.bhagad, skin: '#B07A56', cloth: '#F0E4D4', trim: '#7A3E8A', scarf: '#9A5AAA', armour: '#C8A0D8' },
  hunter9: { skin: '#8A5A3C', cloth: '#7A8A4E', trim: '#4E5A2E', scarf: '#A8703E', hair: '#1E1418', crown: 'leaf', stache: true },
});
Object.assign(NAMES, { shalva9: 'King Shalva', hunter9: 'A hunter' });
/* the room of still water in the lake, where the king hides */
const den9 = (x, y, t, a, fn) => { if(a <= .01) return; c.save(); c.globalAlpha *= a; glow(x, y, 210, 'rgba(170,230,250,1)', .7); c.beginPath(); c.ellipse(x, y, 150, 74, 0, 0, TAU); const g = c.createLinearGradient(0, y - 74, 0, y + 74); g.addColorStop(0, '#CDEFF8'); g.addColorStop(1, '#5AA6C8'); c.fillStyle = g; c.fill(); c.save(); c.clip(); if(fn) fn(t); c.restore(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.stroke(); for(let i=0;i<6;i++){ const q = (t*.22 + i*.17) % 1; c.beginPath(); c.arc(x - 110 + i*44, y - 60 - q*60, 4 + i % 3, 0, TAU); c.globalAlpha = a*(1 - q); c.stroke(); } c.restore(); };
/* a chariot whose fighter stands on his own feet beside it */
const lakeScene9 = (o = {}) => ({ at: 96000, light: ['dusk', 'dusk'], ...o });
/* people on small clouds, looking down */
const above9 = (X, t, a, list) => { if(a <= .01) return; c.save(); c.globalAlpha *= a; list.forEach(([n, x, o], i) => { const y = 420 + (i % 2)*18 + Math.sin(t + i*2)*6; puff(X + x, y + 6, 46); act(n, X + x, y, { s: .66, dir: x < 0 ? 1 : -1, noShadow: true, ...o }); }); c.restore(); };
/* ---------- Balarama's walk along the river ---------- */
Object.assign(CAST, {
  saras9: { ...CAST.ganga, skin: '#E8C8A8', cloth: '#FFFFFF', trim: '#8AC8B8', scarf: '#CDEFE2', hair: '#2A3A4A' },
  moon9: { skin: '#F4EEDC', cloth: '#E4ECFF', trim: '#A8B8E8', scarf: '#C8D4F8', hair: '#5A6A9A', crown: 'prince' },
  star9: { ...CAST.menaka, cloth: '#B8C8F4', trim: '#FFE9A8', scarf: '#DCE6FF' },
  rohini9: { ...CAST.menaka, cloth: '#E8607A', trim: '#FFE08A', scarf: '#FFB8A8', crown: 'flowers' },
  trita9: { ...CAST.sage, beard: null, hair: '#3A241C', cloth: '#F6D08A', scarf: '#E8A84E' },
  bak9: { ...CAST.sage, cloth: '#D8B0E0', trim: '#7A4A9A', scarf: '#B07AC8' },
  boy9: { ...CAST.kacha, crown: 'knot' },
  girl9: { ...CAST.savitri, cloth: '#C8E8A8', trim: '#5E9A4A', scarf: '#E8F4C8', crown: 'flowers' },
  old9: { ...CAST.kunti, hair: '#F0ECE4', cloth: '#EADFCB', trim: '#B8A078', scarf: '#F4EBDC', crown: 'none' },
});
Object.assign(NAMES, { saras9: 'Sarasvati, the river', moon9: 'The Moon', star9: 'A star', rohini9: 'Rohini', trita9: 'Trita', bak9: 'The sage Baka', boy9: 'Sarasvata', girl9: 'Shruvavati', old9: 'The old maiden', uma: 'Uma', shiva: 'Shiva' });
/* the moon in the sky: f 0 = gone, 1 = full */
const moon9 = (x, y, r, f, a = 1) => { if(a <= .01) return; c.save(); c.globalAlpha *= a; glow(x, y, r*2.6, 'rgba(235,240,255,1)', .25 + f*.55); c.fillStyle = 'rgba(190,200,230,.35)'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); if(f > .02){ c.fillStyle = '#FFFBEA'; c.beginPath(); c.arc(x, y, r, -Math.PI/2, Math.PI/2); c.ellipse(x, y, r*Math.abs(1 - 2*f), r, 0, Math.PI/2, -Math.PI/2, f < .5); c.fill(); } c.restore(); };
/* the river runs red */
const red9 = a => { if(a <= .01) return; c.fillStyle = `rgba(206,72,84,${a*.5})`; c.fillRect(VX0 - 50, 716, VX1 - VX0 + 100, VY1 - 716 + 200); };
/* the holy river's people, and cows and gifts beside the road */
const gifts9 = (X, t) => { cow(X + 330, 700, .8, t, 0, '#FFF4E4'); cow(X + 420, 706, .85, t + 2, 0, '#E8C8A0'); chest(X + 200, 704, 1); pot(X + 240, 706, 1); pot(X + 266, 704, .8); };
/* people of the river land, holding still for a prayer */
const sages9 = (X, n, t, gap = 60, y = 690, o = {}) => { for(let i=0;i<n;i++) act(['sage', 'vyasa', 'trita9', 'bak9', 'lomasha'][i % 5], X + (i - (n - 1)/2)*gap, y + (i % 2)*10, { s: .92, sit: 1, dir: i < n/2 ? 1 : -1, handN: [14, -122], handF: [10, -120], ...o }); };
/* somebody dancing */
const DANCE9 = (t, p = 0) => ({ handN: [30 + Math.sin(t*5 + p)*16, -140 - Math.cos(t*5 + p)*20], handF: [-30 + Math.sin(t*5 + p + 1)*14, -120 - Math.cos(t*4 + p)*24], lean: Math.sin(t*5 + p)*.12 });
/* a peacock with an open tail */
const peacock9 = (x, y, s, t) => { c.save(); c.translate(x, y); c.scale(s, s); contact(0, 0, 34, .2); for(let i=0;i<11;i++){ const a = -Math.PI/2 + (i - 5)*.24 + Math.sin(t*1.4)*.02; const px = -8 + Math.cos(a)*92, py = -44 + Math.sin(a)*92; c.strokeStyle = i % 2 ? '#3E9A7A' : '#5EB88A'; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(-8, -40); c.lineTo(px, py); c.stroke(); c.fillStyle = '#F0C04A'; c.beginPath(); c.arc(px, py, 9, 0, TAU); c.fill(); c.fillStyle = '#2E5EB8'; c.beginPath(); c.arc(px, py, 5.4, 0, TAU); c.fill(); } c.strokeStyle = '#D89A3A'; c.lineWidth = 3; c.beginPath(); c.moveTo(-4, -24); c.lineTo(-4, 0); c.moveTo(6, -24); c.lineTo(6, 0); c.stroke(); c.fillStyle = '#2E6EC8'; c.beginPath(); c.ellipse(2, -36, 24, 17, -.2, 0, TAU); c.fill(); c.strokeStyle = '#2E6EC8'; c.lineWidth = 11; c.beginPath(); c.moveTo(16, -44); c.quadraticCurveTo(28, -62, 22, -82); c.stroke(); c.beginPath(); c.arc(23, -84, 8, 0, TAU); c.fill(); c.fillStyle = '#F0C04A'; c.beginPath(); c.moveTo(29, -87); c.lineTo(40, -83); c.lineTo(29, -80); c.fill(); c.fillStyle = '#1A1A2A'; c.beginPath(); c.arc(25, -86, 1.8, 0, TAU); c.fill(); for(const d of [-1, 0, 1]){ c.strokeStyle = '#3E9A7A'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(22, -91); c.lineTo(20 + d*6, -104); c.stroke(); } c.restore(); };
