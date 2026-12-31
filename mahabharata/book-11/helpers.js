/* Book 11, The Women: people and little helpers used by its parts. */
const WHITE11 = { fem: true, crown: 'none', long: 1.3, trim: '#D8CCB8', hair: '#241A20' };
Object.assign(CAST, {
  wa11: { ...WHITE11, skin: '#C88E62', cloth: '#F4EEE2', scarf: '#E4DCCB' }, wb11: { ...WHITE11, skin: '#DDAE86', cloth: '#EEF0F4', scarf: '#D4DAE4' }, wc11: { ...WHITE11, skin: '#A8714A', cloth: '#F8F2DC', scarf: '#E8DDB8' }, wd11: { ...WHITE11, skin: '#E0B890', cloth: '#F4E8E8', scarf: '#E2CFCF' },
  bhanu11: { ...WHITE11, skin: '#E2B48A', cloth: '#FBF6EA', scarf: '#E8C46A' }, vrishali11: { ...WHITE11, skin: '#C08A5E', cloth: '#FBF0DC', scarf: '#F0B060' }, duhshala11: { ...WHITE11, skin: '#DDAE86', cloth: '#F0ECF6', scarf: '#C4B4DC' },
  traveller11: { skin: '#C88E62', cloth: '#F4E6C0', trim: '#E8A83A', scarf: '#E8A83A', hair: '#2A1A1C', crown: 'knot' }, old11: { fem: true, skin: '#A89AA8', cloth: '#7A6A8A', trim: '#B8A8C8', scarf: '#5A4A6A', hair: '#E4E0E8', crown: 'none', long: 1.4 },
  iron11: { ...CAST.bhima, skin: '#8E99A6', cloth: '#6E7A88', trim: '#B8C4D0', scarf: '#5A6674', hair: '#4A5460' },
});
Object.assign(NAMES, { bhanu11: 'Duryodhana’s wife', vrishali11: 'Karna’s wife', duhshala11: 'Duhshala' });
const W11 = ['wa11', 'wb11', 'wc11', 'wd11'];
/* n women in white, close together; o.k = share that kneels */
const women11 = (x, n, t, gap = 62, y = 700, o = {}) => { for(let i=0;i<n;i++) act(W11[(i*3 + (o.seed || 0)) % 4], x + (i - (n - 1)/2)*gap, y + (i % 3)*4, { s: o.s || .92, dir: o.dir || (i % 2 ? -1 : 1), sad: 1, kneel: i % 3 === 1 && o.k ? 1 : 0, wind: .8, handN: i % 4 === 2 ? [34, -140] : i % 4 === 1 ? [18, -118] : undefined, lean: Math.sin(t*1.1 + i)*.04, ...(o.p || {}) }); };
/* a fallen hero with flowers strewn around him */
const rest11 = (n, x, y, dir = 1, o = {}) => { fallen(n, x, y, dir, o); for(let i=0;i<5;i++) flowerBig(x - dir*(150 - i*32), y + 3 + (i % 2)*5, .42, ['#F2A0B4', '#FFF0C8', '#F6CF6E'][i % 3]); };
/* a funeral fire */
const pyre11 = (x, y, s, t, a = 1) => { c.save(); c.translate(x, y); c.scale(s, s); for(let r=0;r<3;r++) for(let i=0;i<5-r;i++){ c.fillStyle = r % 2 ? '#8A5A34' : '#A87044'; c.beginPath(); c.roundRect(-70 + i*28 + r*14, -16 - r*14, 26, 14, 5); c.fill(); } c.restore(); if(a > .01){ glow(x, y - 60*s, 130*s, 'rgba(255,190,90,1)', a*.55); fire(x, y - 40*s, 60*s, 110*s, t, a); } };
/* a little lamp in a leaf, floating on the river */
const leaflamp11 = (x, y, t, s = 1) => { const yy = y + Math.sin(t*1.3 + x)*3; c.fillStyle = '#6AA84E'; c.beginPath(); c.ellipse(x, yy, 17*s, 5*s, 0, 0, TAU); c.fill(); flowerBig(x - 6*s, yy - 2, .22*s, '#F2A0B4'); glow(x + 5*s, yy - 12*s, 22*s, 'rgba(255,214,120,1)', .9); fire(x + 5*s, yy - 3*s, 6*s, 13*s, t + x, 1); };
/* the story of the man in the well: a slice through the earth, with everything in it */
const well11 = (X, t, p = {}) => {
  c.fillStyle = '#8A6248'; c.beginPath(); c.moveTo(X - 620, 716); c.lineTo(X - 620, 420); c.quadraticCurveTo(X - 300, 396, X - 120, 410); c.lineTo(X - 100, 690); c.quadraticCurveTo(X, 712, X + 100, 690); c.lineTo(X + 120, 410); c.quadraticCurveTo(X + 320, 392, X + 620, 420); c.lineTo(X + 620, 716); c.fill();
  c.fillStyle = '#5A4048'; c.beginPath(); c.moveTo(X - 120, 410); c.lineTo(X - 100, 690); c.quadraticCurveTo(X, 712, X + 100, 690); c.lineTo(X + 120, 410); c.fill();
  c.fillStyle = '#7ABA5A'; for(const d of [-1, 1]){ c.beginPath(); c.moveTo(X + d*620, 426); c.quadraticCurveTo(X + d*320, 392, X + d*118, 408); c.lineTo(X + d*114, 426); c.quadraticCurveTo(X + d*320, 416, X + d*620, 448); c.fill(); }
  c.strokeStyle = '#5E9A44'; c.lineWidth = 5; for(let i=0;i<7;i++){ c.beginPath(); c.moveTo(X - 118 + i*39, 408); c.quadraticCurveTo(X - 60 + i*18, 440 + Math.sin(t + i)*4, X - 8 + i*3, 462); c.stroke(); }
  for(let i=0;i<26;i++){ const d = i % 2 ? 1 : -1; c.fillStyle = ['#9C7356', '#7A543C', '#A8805E'][i % 3]; c.beginPath(); c.ellipse(X + d*(150 + (i*61 % 440)), 460 + (i*47 % 220), 9 + i % 5*3, 6 + i % 3*2, i, 0, TAU); c.fill(); } c.save(); c.translate(X + 150, 408); c.fillStyle = '#8A5A3A'; c.beginPath(); c.moveTo(-10, 0); c.lineTo(-7, -110); c.lineTo(7, -110); c.lineTo(12, 0); c.fill(); c.fillRect(-60, -98, 60, 6); for(const [a, b, q, h] of [[-30, -150, 44, '#5E9A44'], [34, -140, 46, '#6CAE4E'], [0, -178, 50, '#7ABA5A'], [-62, -122, 30, '#6CAE4E']]){ c.fillStyle = h; c.beginPath(); c.arc(a + Math.sin(t + a)*2, b, q, 0, TAU); c.fill(); } c.restore();
  if(p.snake) fade(p.snake, () => snake(X + 10, 698, .6, t, {}));
  if(p.eleph) fade(p.eleph, () => { for(let i=2;i>=0;i--) elephant(X - 250 - i*26, 412 - i*5, .62, t*.6 + i, { dir: 1 }); });
  if(p.rats) fade(p.rats, () => { for(let i=0;i<4;i++){ const x = X + 112 + i*26, y = 404 + Math.sin(t*9 + i)*1.5; c.fillStyle = i % 2 ? '#F4F0E8' : '#3E3A48'; c.beginPath(); c.ellipse(x, y - 6, 12, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(x + (i < 2 ? 11 : -11), y - 8, 5, 0, TAU); c.fill(); c.strokeStyle = c.fillStyle; c.lineWidth = 2; c.beginPath(); c.moveTo(x + (i < 2 ? -11 : 11), y - 6); c.quadraticCurveTo(x + (i < 2 ? -26 : 26), y - 14, x + (i < 2 ? -30 : 30), y - 2); c.stroke(); } });
  c.save(); c.translate(X, 462); c.scale(1, -1); act('traveller11', 0, -10, { s: .92, noShadow: true, handN: [34, -150], handF: [-30, -150], lean: Math.sin(t*.9)*.05, sad: p.honey ? 0 : .6 }); c.restore();
  if(p.honey) fade(p.honey, () => { c.fillStyle = '#E8A83A'; c.beginPath(); c.ellipse(X + 62, 340, 24, 32, 0, 0, TAU); c.fill(); c.strokeStyle = '#C8842A'; c.lineWidth = 2; for(let i=-2;i<3;i++){ c.beginPath(); c.moveTo(X + 42, 340 + i*11); c.lineTo(X + 82, 340 + i*11); c.stroke(); } for(let i=0;i<5;i++) bee(X + 62 + Math.cos(t*2 + i*1.3)*52, 340 + Math.sin(t*2.6 + i*1.7)*36, t + i, 1.1); for(let i=0;i<3;i++){ const q = (t*.45 + i/3) % 1; c.fillStyle = `rgba(246,184,70,${1 - q*.4})`; c.beginPath(); c.ellipse(X + 58 - q*40, 376 + q*q*220, 4, 7, 0, 0, TAU); c.fill(); } });
};
