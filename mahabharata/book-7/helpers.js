/* Book 7, Drona: people and little helpers used by all its parts. */
Object.assign(CAST, {
  kritav: { skin: '#B47A50', cloth: '#F2E6D0', trim: '#4E7A3E', scarf: '#6E9A4E', hair: '#2A1A1C', crown: 'king', stache: true, armour: '#A8C07A', quiver: true },
  somad: { skin: '#B8825A', cloth: '#F4E8D8', trim: '#6A3A2E', scarf: '#98503E', hair: '#E8E0D8', crown: 'king', beard: '#EEE6DC', stache: true, armour: '#C89A6A' },
  alay: { ...CAST.hidimba, skin: '#A05A4A', cloth: '#3E3A5A', trim: '#E8B04A', scarf: '#5A2A3A', hair: '#1E1420', crown: 'horns' },
  death: { skin: '#C8644E', cloth: '#5A2438', trim: '#F0B04A', scarf: '#8A2E48', hair: '#2A0E1A', crown: 'none', fem: true, long: true, rings: true },
  srin: { skin: '#C08A5C', cloth: '#FFF4DC', trim: '#D8963A', scarf: '#E8B24A', hair: '#3A2418', crown: 'king', stache: true },
  gold: { skin: '#E8B860', cloth: '#FFF0C0', trim: '#E8A83A', scarf: '#F6CF6E', hair: '#8A5A24', crown: 'prince' },
  satyajit: { skin: '#C08A60', cloth: '#F6EEDC', trim: '#C85A3E', scarf: '#E07A4E', hair: '#2A1A1C', crown: 'king', stache: true, armour: '#E0A07A', quiver: true },
  shruta: { skin: '#8AA8B8', cloth: '#E0F4F8', trim: '#2E7A9A', scarf: '#4AA0C0', hair: '#1E2A3A', crown: 'king', stache: true, armour: '#8AC8D8' },
  jala: { skin: '#B07850', cloth: '#F4E4CC', trim: '#8A5A2E', scarf: '#B8783E', hair: '#2E1E18', crown: 'king', beard: '#2E1E18', stache: true, armour: '#E0B05A' },
  lakshk: { skin: '#D8A070', cloth: '#FFF0E0', trim: '#B83A5A', scarf: '#D85A78', hair: '#2E1A1E', crown: 'prince', armour: '#F0C080', quiver: true },
});
Object.assign(NAMES, { kritav: 'Kritavarman', somad: 'Somadatta', alay: 'Alayudha', death: 'Death', srin: 'King Srinjaya', satyajit: 'Satyajit', shruta: 'Shrutayudha', jala: 'Jalasandha', lakshk: 'Lakshmana', jatasura: 'Alambusha', ashwat: 'Ashwatthaman' });
Object.assign(FLAGS, { kritav: ['altar', '#6E9A4E', undefined], somad: ['altar', '#98503E', undefined], satyajit: ['stars', '#E07A4E', undefined], shruta: ['fish', '#4AA0C0', undefined], lakshk: ['moon', '#D85A78', undefined], shakuni: ['snake', '#4E6A8A', undefined], drupada: ['altar', '#C86A3E', undefined], alay: ['snake', '#5A2A3A', ['#4A4A5A', '#5A5A6A']], jayadratha: ['boar', '#8A9AA8', ['#E8E0D0', '#F4ECDC']], satyaki: ['lion', '#D2563E', ['#F4F4F4', '#FFFFFF']] });
const YUD7 = { armour: null, quiver: false };
const BB7 = { handN: [46, -110], grip: BOWH }, CONCH7 = { handN: [24, -146], handF: [20, -140], grip: (x, y) => conch(x + 6, y - 6, .7) }, PRAY7 = { handN: [16, -124], handF: [12, -122] };
const BKING7 = (x = 70, o = {}) => ['dhrita', x, { dir: -1, ...SIT, ...o }], SANJA7 = (x = -60, o = {}) => ['sanjaya', x, { dir: 1, ...o }];
const KROOM7 = { ...BH, back: (k, t, X) => seatOf(X + 76, -1) }; // the blind king's room, where Sanjaya tells him the war
const DAY = (o = {}) => war({ hosts: { gap: 540, ...(o.gap ? { gap: o.gap } : {}) }, ...o }); // a battle picture with the armies well apart
/* a row of small men with lamps, a torch, a lotus throne for a dead hero's bed of flowers */
const torch = (x, y, t, s = 1) => { c.strokeStyle = '#7A4E2E'; c.lineWidth = 5*s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 40*s); c.stroke(); glow(x, y - 52*s, 90*s, 'rgba(255,206,110,1)', .85); fire(x, y - 40*s, 8*s, 22*s, t + x, 1); };
/* one big weapon of light: a bright ball with rays */
const blaze = (x, y, r, t, a = 1, col = '255,200,90') => { if(a <= .01) return; glow(x, y, r*2.4, `rgba(${col},1)`, a); c.save(); c.globalAlpha *= a; c.translate(x, y); c.rotate(t*.8); c.strokeStyle = `rgba(${col},.85)`; c.lineWidth = r*.12; for(let i=0;i<12;i++){ const l = r*(1.1 + .3*Math.sin(t*5 + i)); c.beginPath(); c.moveTo(Math.cos(i*TAU/12)*r*.55, Math.sin(i*TAU/12)*r*.55); c.lineTo(Math.cos(i*TAU/12)*l, Math.sin(i*TAU/12)*l); c.stroke(); } c.fillStyle = '#FFF6D0'; c.beginPath(); c.arc(0, 0, r*.45, 0, TAU); c.fill(); c.restore(); };
/* something thrown from a to b while beat time q runs from 0 to 1 */
const thrown = (q, x0, y0, x1, y1, h, fn) => { if(q <= 0 || q >= 1) return; fn(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q*Math.PI)*h, q); };
const spearFly = (x, y, dir = 1, a = 1) => { glow(x, y, 60*a, 'rgba(255,214,130,1)', .9); arrow(x, y, dir > 0 ? 0 : Math.PI, 2.4); };
/* a rider on an elephant as an actor of the scene. o.live(k, t) may give {dx, o, walk, s, col} */
const EL = (n, x, o = {}) => [n, x, { tall: 290, ...o, draw: (X, Y, t, q, k) => { const u = o.live ? o.live(k, t) : {}; onElephant(n, X + (u.dx || 0), Y + (u.dy || 0), t, { dir: o.dir || 1, s: o.size || 1.05, cloth: o.cloth || '#3E7A8A', walk: 1, ...u, o: { talk: q.talk, ...(u.o || BB7) } }); } }];
/* a man who falls at beat k0 and lies there afterwards */
const FALLS = (n, x, k0, o = {}) => [n, x, { ...o, draw: (X, Y, t, q, k) => k > k0 ? fallen(n, X, Y, o.dir === -1 ? 1 : -1, { crown: q.crown, armour: q.armour }) : act(n, X, Y, q) }];
/* the big darkness over the whole picture */
const dark = (a, col = '20,14,40') => { if(a > .01){ c.fillStyle = `rgba(${col},${a})`; c.fillRect(VX0, -900, VX1 - VX0, 2400); } };
const FIST = { handN: [44, -104], mad: .7 };
const bedMini = t => { act('subhadra', 40, 88, { s: .8, noShadow: true, dir: -1, handN: [40, -60] }); c.fillStyle = '#C8486A'; c.fillRect(-70, 56, 90, 14); c.fillStyle = '#8A5A34'; c.fillRect(-70, 70, 90, 6); c.save(); c.translate(-50, 52); c.rotate(-1.5); c.scale(-1, 1); act('nakula', 0, 0, { s: .46, noShadow: true, kid: 1, armour: null, quiver: false, crown: 'none', eyes: 'shut' }); c.restore(); };
/* the first scene of a part begins with the title, so its cards come one beat later: late() moves everything that happens in the scene along with them */
const late = o => { const w = f => f && ((k, ...a) => f(Math.max(0, k - 1), ...a)); return { ...o, back: w(o.back), front: w(o.front), over: w(o.over), cast: o.cast.map(([n, x, q = {}]) => { const r = { ...q }; if(q.in > .5) r.in = q.in + 1; if(q.out != null) r.out = q.out + 1; if(q.move) r.move = q.move.map(([a, b, ...m]) => [a + 1, b + 1, ...m]); if(q.do) r.do = w(q.do); if(q.draw) r.draw = (X, Y, t, p, k) => q.draw(X, Y, t, p, Math.max(0, k - 1)); return [n, x, r]; }) }; };
