/* Book 8, Karna: people and little helpers used by its parts. */
Object.assign(CAST, {
  pandya: { skin: '#7A4E36', cloth: '#F6F0E4', trim: '#3E9AA0', scarf: '#57B8B4', hair: '#1E1418', crown: 'king', stache: true, armour: '#A8E0DC', quiver: true, rings: true },
  yuyu: { skin: '#C48E64', cloth: '#F2ECDC', trim: '#6A7AC0', scarf: '#8A9AD8', hair: '#2A1A1E', crown: 'prince', stache: true, armour: '#C0CCF0', quiver: true },
  uluka: { skin: '#D8A47A', cloth: '#EADFC8', trim: '#4E6A8A', scarf: '#6E8AA8', hair: '#3A2620', crown: 'turban', stache: true, armour: '#A8B8C8', quiver: true },
  sutas: { skin: '#B87E58', cloth: '#FFF2DC', trim: '#C8503E', scarf: '#E0745A', hair: '#2A181C', crown: 'prince', armour: '#F0B08A', quiver: true },
  chitra: { skin: '#C89468', cloth: '#F8EAD8', trim: '#A0508A', scarf: '#C070A8', hair: '#2E1A24', crown: 'king', stache: true, armour: '#E0B0D0', quiver: true },
  vrisha: { skin: '#C48A60', cloth: '#FFF0D0', trim: '#D8963A', scarf: '#F0B050', hair: '#2E1A1C', crown: 'prince', armour: '#F6CC78', quiver: true },
  vishoka: { skin: '#A86E4C', cloth: '#F2E0D0', trim: '#B8483A', scarf: '#D2695A', hair: '#2A1A1A', crown: 'turban', stache: true },
});
Object.assign(NAMES, { pandya: 'King Pandya', yuyu: 'Yuyutsu', uluka: 'Uluka', sutas: 'Sutasoma', chitra: 'King Chitra', vrisha: 'Vrishasena', vishoka: 'Vishoka' });
Object.assign(FLAGS, { pandya: ['altar', '#57B8B4', ['#F0F6FF', '#FFFFFF']], yuyu: ['stars', '#8A9AD8', undefined], uluka: ['snake', '#6E8AA8', undefined], sutas: ['moon', '#E0745A', undefined], chitra: ['fish', '#C070A8', undefined], vrisha: ['bird', '#F0B050', undefined], karna: ['rope', '#F6E8C8', ['#FFFFFF', '#F6F2FF']] });
if(!EMBLEMS.bird) EMBLEMS.bird = EMBLEMS.garuda;
/* Karna's chariot, driven by Shalya: two actors on one chariot, like duo() for Arjuna and Krishna */
const DUOK = (x, f = () => ({}), more = {}) => { let a = 0; const dir = more.dir || -1; return [['karna', x - 26*dir, { tall: 212, ...more, draw: (X, Y, t, q) => { a = q.talk; } }], ['shalya', x + 32*dir, { tall: 196, ...more, draw: (X, Y, t, q, k) => { const u = f(k, t) || {}; c.save(); if(u.rot){ c.translate(X - 32*dir, Y); c.rotate(u.rot); c.translate(-X + 32*dir, -Y); } warCar(X - 32*dir, Y + (u.dy || 0), t, { dir, s: u.s || 1, go: q.walk > 0 || u.go, n: u.empty ? null : 'karna', flag: u.flag || 'rope', col: '#F6E8C8', horses: ['#FFFFFF', '#F6F2FF'], driver: u.noDriver ? null : 'shalya', dopt: { talk: q.talk, crown: 'king', ...(u.turn ? { dir: -1, handN: [26, -112], handF: [14, -92] } : {}), ...(u.d || {}) }, o: { talk: a, ...(u.o || {}) } }); c.restore(); } }]]; };
/* small figures of the fallen, who come up like lights: list of [name, options] */
const ghosts = (X, y, list, k, t, gap = 78, s = .62) => list.forEach((n, i) => { const a = seg(k, i*.12, i*.12 + .3); if(a <= .01) return; const x = X + (i - (list.length - 1)/2)*gap, yy = y - (1 - a)*-26 + Math.sin(t*1.1 + i)*5; c.save(); c.globalAlpha *= a*.95; glow(x, yy - 50, 62, 'rgba(255,244,206,1)', .75); act(n, x, yy, { s, dir: i % 2 ? -1 : 1, noShadow: true, eyes: 'shut', noScarf: true }); c.restore(); });
