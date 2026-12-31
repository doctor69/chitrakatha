/* Part 23: The Return of Ulysses (chapter XII, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const HALL = INSIDE.hall;
const parlour = (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330, night: true }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.door(-660, '#6A4A32')] });
const tunnel = (k, t, lx) => { const X = INSIDE.pantry; room(t, X, { wall: 'stone', floor: 'earth' }); c.fillStyle = '#3A3430'; c.beginPath(); c.moveTo(X - 2400, 360); for(let x=X - 2400; x<X + 2400; x+=200) c.quadraticCurveTo(x + 100, 300, x + 200, 360); c.lineTo(X + 2400, -600); c.lineTo(X - 2400, -600); c.fill();
  flat(); const sx = (lx - VX0)/(VX1 - VX0)*W, g = c.createRadialGradient(sx, H*.62, 30, sx, H*.62, W*.42); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(6,5,8,.86)'); c.fillStyle = g; c.fillRect(0, 0, W, H); land(); };
const hall = (k, t, X) => { room(t, X, { wall: 'panel', floor: 'boards', beams: true, window: [{ x: -520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }, { x: 520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }], things: [F.table(0, 900), F.door(-860, '#4A2E1E')], glowAt: [[0, 300, 600, .4]] });
  F.supper(0, 820, ['pie', 'jug', 'cheese', 'bread', 'pie', 'jug'])(t, X, 700); for(const dx of [-300, 0, 300]){ c.fillStyle = '#E8D8A8'; c.fillRect(X + dx - 3, 570, 6, 24); glow(X + dx, 566, 30, 'rgba(255,220,140,.9)', .8); } };
const WEASELS = (X0, up = 1) => [0, 1, 2, 3, 4, 5].map(i => [i % 2 ? 'weasel2' : 'weasel', X0 + i*110, { id: 'w' + i, dir: i < 3 ? 1 : -1, sit: up, y: up ? 690 : GY, do: (k, t) => ({ joy: 1, handN: [30, -90 + Math.sin(t*4 + i)*10], carry: i % 2 ? glass : null }) }]);

/* arming */
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: parlour, light: ['dusk', 'night'], mood: 'tense', wide: 1100, near: 800,
  cast: [['ratArmed', 120, { dir: -1, carry: pistol, handN: [30, -80] }], ['badgerArmed', -20, { dir: 1, carry: cudgel, handN: [30, -60] }], ['moleArmed', 260, { dir: -1 }], ['toadArmed', 400, { dir: -1, joy: 1 }]],
  cards: ['When it began to grow dark, the Rat summoned them back into the parlour, stood each of them up alongside of his little heap, and proceeded to dress them up for the coming expedition.',
    'Each got a belt, a sword, a cutlass to balance it, a pair of pistols, a policeman’s truncheon, handcuffs, bandages, sticking-plaster, a flask and a sandwich-case.',
    ['badgerArmed', 'All right, Ratty! It amuses you and it doesn’t hurt me. I’m going to do all I’ve got to do with this here stick.'],
    ['badgerArmed', 'Now then, follow me! Mole first, ’cos I’m very pleased with him. Rat next. Toad last. And look here, Toady! Don’t you chatter so much as usual, or you’ll be sent back, as sure as fate!'] ] });
stage(S, { at: RATHOLE + 400, light: ['night', 'night'], mood: 'tense', wide: 1000, near: 760,
  back: (k, t, X) => { c.fillStyle = '#1A1618'; c.beginPath(); c.ellipse(X + 60, 640, 40, 30, 0, Math.PI, 0); c.fill(); if(k > 1.2 && k < 2) splashAt(X + 120, 670, t, seg(k, 1.2, 2)); },
  front: () => { flat(); c.fillStyle = 'rgba(10,10,30,.25)'; c.fillRect(0, 0, W, H); land(); },
  cast: [['badgerArmed', -100, { dir: 1, carry: carryLantern, handN: [32, -84], move: [[0, 1, 60]], out: 1 }], ['moleArmed', -220, { dir: 1, move: [[0, 1.1, 60]], out: 1.1 }], ['ratArmed', -320, { dir: 1, move: [[.2, 1.2, 60]], out: 1.2 }], ['toadArmed', -440, { dir: 1, move: [[.4, 1.2, 120]], do: (k) => k > 1.2 && k < 2 ? { y: 660, sad: 1 } : {}, out: 2.2 }]],
  cards: ['The Badger led them along by the river for a little way, and then suddenly swung himself over the edge into a hole in the river bank, a little above the water. The Mole and the Rat followed silently.',
    'But when it came to Toad’s turn, of course he managed to slip and fall into the water with a loud splash and a squeal of alarm. He was hauled out by his friends, rubbed down and wrung out, and comforted, and set on his legs.',
    'But the Badger was seriously angry, and told him that the very next time he made a fool of himself he would most certainly be left behind.'] });
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'tense', cam: [[0, INSIDE.pantry - 800, 520, 1300], [2.4, INSIDE.pantry + 300, 520, 1300]],
  cards: [{ text: 'The secret passage was cold and dark and damp and narrow, and poor wet Toad shivered and lagged behind. “Come on, Toad!” called the Rat,' },
    { text: 'and Toad came on with such a rush that he knocked the Rat into the Mole and the Mole into the Badger, who thought they were attacked and nearly fired a pistol into Toad.' },
    { text: 'After that, the Rat walked at the back, holding Toad firmly by the shoulder.' }],
  bank(k, t){ const x = lerp(INSIDE.pantry - 1000, INSIDE.pantry + 200, clamp(k/3)), jam = k > 1 && k < 1.5 ? Math.sin(seg(k, 1, 1.5)*Math.PI) : 0; tunnel(k, t, x + 60); act('badgerArmed', x + 80, GY, { dir: jam ? -1 : 1, walk: 1, ph: x/12, carry: k > 1.1 && k < 1.6 ? pistol : carryLantern, handN: [32, -84] }); act('moleArmed', x - 40 + jam*20, GY + 4, { dir: 1, walk: 1, ph: x/11 }); act('ratArmed', x - 150 + jam*30, GY + 6, { dir: 1, walk: 1, ph: x/10, eyes: 'open' });
    act('toadArmed', k < 2 ? x - 300 + seg(k, .6, 1.1)*140 : x - 270, GY + 8, { dir: 1, walk: 1, ph: x/9, sad: k < 1 ? 1 : 0 }); glow(x + 112, GY - 90, 150, 'rgba(255,214,130,.9)', .8); } });

/* under the floor */
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'merry', cam: [[0, INSIDE.pantry + 200, 520, 1100], [2, INSIDE.pantry + 200, 540, 1000]],
  cards: [{ voice: 'Ooo-ray-ooray-oo-ray!', text: 'At last they heard, far away as it might be, and yet apparently nearly over their heads, a confused murmur of sound, as if people were shouting and cheering and stamping on the floor and hammering on tables.' },
    { text: 'The passage sloped upwards, till they stood under the trap-door into the butler’s pantry. The noise above was so great that no one could hear them.' },
    { text: '“Now, boys, all together!” said the Badger. They heaved the trap-door back and climbed into the pantry, with only a door between them and the feasting enemy.' }],
  bank(k, t){ const x = INSIDE.pantry + 200; tunnel(k, t, x + 40); act('badgerArmed', x + 80, GY, { dir: 1, carry: carryLantern, handN: k > 2 ? [30, -170] : [32, -84] }); act('moleArmed', x - 40, GY + 4, { dir: 1, handN: k > 2 ? [30, -170] : undefined }); act('ratArmed', x - 150, GY + 6, { dir: 1, handN: k > 2 ? [30, -170] : undefined }); act('toadArmed', x - 270, GY + 8, { dir: 1, sad: k < 1 ? 1 : 0, handN: k > 2 ? [30, -170] : undefined });
    c.fillStyle = '#5A4A3A'; c.fillRect(x - 200, 290 - seg(k, 2, 2.6)*60, 340, 20); glow(x + 112, GY - 90, 150, 'rgba(255,214,130,.9)', .8); if(k > 2.4){ flat(); c.fillStyle = `rgba(255,230,180,${seg(k, 2.4, 3)*.5})`; c.fillRect(0, 0, W, H*.3); land(); } } });

/* the banquet */
stage(S, { at: HALL + 4800, inside: true, set: (k, t) => hall(k, t, HALL + 4800), light: ['night', 'night'], mood: 'merry', wide: 1300, near: 1000,
  cast: [['weaselChief', 0, { dir: 1, y: 600, do: (k, t) => ({ joy: 1, handN: [34, -130 + Math.sin(t*3)*8], carry: glass }) }], ...WEASELS(-440).slice(0, 3), ...WEASELS(140).slice(3).map(a => { a[1] += 200; return a; })],
  cards: ['The Chief Weasel had risen to his feet, and was about to propose the health of the absent host.', ['weaselChief', 'Well, I do not propose to detain you much longer. But before I resume my seat, I should like to say one word about our kind host, Mr. Toad. We all know Toad! Good Toad, modest Toad, honest Toad!'],
    'Shrieks of merriment. “Only just let me get at him!” muttered Toad, grinding his teeth.', ['weaselChief', 'Let me sing you a little song, which I have composed on the subject of Toad.'],
    { who: 'The Chief Weasel', lang: 'en', text: 'Toad he went a-pleasuring\nGaily down the street…', at: [HALL + 4830, 440] }] });
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'tense', cam: [[0, HALL + 4800, 520, 1300], [1, HALL + 4800, 540, 1200], [3, HALL + 4800, 520, 1300]],
  cards: [{ who: 'Badger', text: 'The hour is come! Follow me!', at: [HALL + 4040, 520] }, { text: 'And, flinging the door open wide, the Badger, the Mole, the Rat and the Toad burst into the banqueting-hall.' },
    { text: 'My! What a squealing and a squeaking and a screeching filled the air! Well might the terrified weasels dive under the tables and spring madly up at the windows! Well might the ferrets rush wildly for the fireplace and get hopelessly jammed in the chimney!' },
    { text: 'Well might tables and chairs be upset, and glass and china be sent crashing on the floor, in the panic of that terrible moment when the four Heroes strode wrathfully into the room!' }],
  bank(k, t){ hall(k, t, HALL + 4800); const X = HALL + 4800, burst = seg(k, .9, 1.4);
    for(let i=0;i<6;i++){ const R = rng(i + 7), sx = X - 440 + i*170; if(k < 1.4) act(i % 2 ? 'weasel2' : 'weasel', sx, 690, { dir: i < 3 ? 1 : -1, sit: 1, joy: 1 }); else { const u = seg(k, 1.4 + R()*.4, 2.6 + R()*.6), tx = i % 3 === 0 ? X + 520 : i % 3 === 1 ? X - 520 : sx; act(i % 2 ? 'weasel2' : 'weasel', lerp(sx, tx, u), lerp(GY, i % 3 === 2 ? GY + 30 : 500, Math.sin(u*Math.PI)*.7 + (i % 3 === 2 ? u*.3 : 0)), { dir: tx > sx ? 1 : -1, sad: 1, walk: 1.6, ph: t*14, noShadow: true }); } }
    act('weaselChief', X, k < 1.4 ? 600 : lerp(600, 640, seg(k, 1.4, 2)), { dir: 1, sad: k > 1.4 ? 1 : 0, joy: k < 1.4 ? 1 : 0 });
    const hx = lerp(X - 900, X - 380, burst); act('badgerArmed', hx + 80, GY, { dir: 1, carry: cudgel, handN: [30, -110 + Math.sin(t*12)*30], mad: 1 }); act('moleArmed', hx - 20, GY + 4, { dir: 1, carry: stick, handN: [30, -110 + Math.sin(t*11 + 1)*30], mad: 1 }); act('ratArmed', hx - 120, GY + 6, { dir: 1, carry: pistol, handN: [30, -90], mad: 1 }); act('toadArmed', hx - 230, GY + 8, { dir: 1, s: 1 + burst*.3, carry: stick, handN: [30, -110 + Math.sin(t*13 + 2)*30], mad: 1 });
    if(k > 2.6) for(let i=0;i<6;i++){ const R = rng(i + 91), u = ((t*.8 + i*.17) % 1); c.fillStyle = ['#F2F0EA', '#C8A04A', '#BFDCEC'][i % 3]; c.save(); c.translate(X - 300 + R()*600, 560 + u*140); c.rotate(t*5 + i); c.fillRect(-8, -3, 16, 6); c.restore(); } } });
stage(S, { at: HALL + 4800, inside: true, set: (k, t) => hall(k, t, HALL + 4800), light: ['night', 'night'], mood: 'merry', wide: 1300, near: 900,
  cast: [['badgerArmed', -200, { dir: 1, carry: cudgel, handN: [30, -60] }], ['moleArmed', -320, { dir: 1, do: (k) => ({ carry: k > 2 ? keys : null, handN: [30, -60], kneel: k > 2 ? 1 : 0 }) }], ['ratArmed', 200, { dir: -1 }], ['toadArmed', 360, { dir: -1, joy: 1 }],
    ['weasel', -500, { id: 'p1', dir: 1, sit: 1, y: 690, sad: 1 }], ['weasel2', -420, { id: 'p2', dir: 1, sit: 1, y: 690, sad: 1 }], ['weaselChief', 520, { dir: -1, sit: 1, y: 690, sad: 1 }]],
  cards: ['The mighty Badger, his whiskers bristling, his great cudgel whistling through the air. The Mole, black and grim, brandishing his stick and shouting his awful war-cry, “A Mole! A Mole!” The Rat, desperate and determined, his belt bulging with weapons.',
    'Toad, frenzied with excitement and injured pride, swollen to twice his ordinary size, leaping into the air and emitting Toad-whoops that chilled them to the marrow! “Toad he went a-pleasuring!” he yelled. “I’ll pleasure ’em!” And he went straight for the Chief Weasel.',
    'They were but four, but to the weasels the hall seemed full of monsters with enormous cudgels. In five minutes the room was cleared, and a dozen of the enemy lay on the floor, while the Mole fitted them with handcuffs.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Return of Ulysses', scenes: S });
}
