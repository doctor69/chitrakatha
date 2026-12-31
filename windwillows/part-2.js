/* Part 2: A Day on the River (chapter I, the second half). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const hide = { draw: () => {} }; // a place to speak from, when the body is drawn by something else (a boat)
/* someone swimming: the body sunk so the head shows above the water line wl, with rings on the water */
function swim(n, x, wl, t, o = {}){ c.save(); c.beginPath(); c.rect(x - 200, wl - 400, 400, 402); c.clip(); act(n, x, wl + (o.deep ?? 104)*(CAST[n]?.s || 1), { noShadow: true, handN: [30, -70 + Math.sin(t*6)*10], handF: [36, -66 - Math.sin(t*6)*10], ...o }); c.restore(); for(let i=0;i<2;i++){ const q = (t*.7 + i/2) % 1; c.strokeStyle = `rgba(255,255,255,${.7*(1 - q)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(x + 8, wl + 2, 24 + q*40, 4 + q*5, 0, 0, TAU); c.stroke(); } }
function splash(x, y, t, a){ if(a <= .01) return; c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(255,255,255,.9)'; for(let i=0;i<14;i++){ const R = rng(i + 5), ang = -Math.PI*(.15 + R()*.7), r = (1 - a)*120*(.5 + R()); c.beginPath(); c.arc(x + Math.cos(ang)*r, y + Math.sin(ang)*r*.8, 4 + R()*7, 0, TAU); c.fill(); } c.restore(); }
function molehill(x, y, h = 1){ c.fillStyle = '#7A5A3E'; c.beginPath(); c.ellipse(x, y, 46*h + 10, 18*h + 4, 0, Math.PI, 0); c.fill(); c.fillStyle = '#5A4230'; for(let i=0;i<7;i++){ const R = rng(i + 3); c.beginPath(); c.arc(x - 40 + R()*80, y - R()*16*h, 4 + R()*4, 0, TAU); c.fill(); } }
const brush = () => { c.save(); c.rotate(-.6); c.strokeStyle = '#8A6A4A'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 10); c.lineTo(0, -40); c.stroke(); c.fillStyle = '#F8F8F4'; c.fillRect(-9, -58, 18, 20); c.restore(); };
const mayfly = (x, y, t) => { const fx = x + Math.sin(t*2.3)*60, fy = y - 30 + Math.sin(t*3.1)*20; c.strokeStyle = 'rgba(240,240,220,.9)'; c.lineWidth = 1; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx - 10, fy + 4); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(fx, fy - 4, 6, 3, -.6 + Math.sin(t*30)*.3, 0, TAU); c.fill(); };
const moleRoom = (k, t) => room(t, INSIDE.mole, { wall: 'earth', floor: 'earth', things: [F.door(-520, '#3E6A4A'), F.shelves(420, 200), F.picture(80, 380, '#7A5A8A'), (t, X, fl) => { c.fillStyle = '#F8F8F4'; c.globalAlpha = .7; for(let i=0;i<24;i++){ const R = rng(i + 70); c.beginPath(); c.ellipse(X - 260 + R()*520, fl - 60 - R()*260, 3 + R()*6, 2 + R()*3, R()*3, 0, TAU); c.fill(); } c.globalAlpha = 1; c.strokeStyle = '#8A6A4A'; c.lineWidth = 6; c.beginPath(); c.moveTo(X + 120, fl); c.lineTo(X + 160, fl - 320); c.moveTo(X + 200, fl); c.lineTo(X + 240, fl - 320); for(let i=1;i<6;i++){ c.moveTo(X + 120 + i*7, fl - i*54); c.lineTo(X + 200 + i*7, fl - i*54); } c.stroke(); }] });
const dust = (k, t) => { flat(); for(let i=0;i<40;i++){ const R = rng(i + 3), x = (R()*W + t*12*(R() - .5)*4 + W*4) % W, y = (R()*H - t*6*R() + H*4) % H; c.fillStyle = `rgba(240,230,210,${.25 + .25*Math.sin(t + i)})`; c.beginPath(); c.arc(x, y, 1.4 + R()*2.4, 0, TAU); c.fill(); } land(); };
const hull = (x, y) => { c.fillStyle = '#2E5A8E'; c.beginPath(); c.moveTo(x - 140, y); c.quadraticCurveTo(x, y - 46, x + 140, y); c.closePath(); c.fill(); c.strokeStyle = '#F6F2E8'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 140, y); c.lineTo(x + 140, y); c.stroke(); }; // the boat, upside down
const talking = (k, list) => list.some(i => k > i + .05 && k < i + .8);
const follow = (q, x, y, dr = 30, dm = -50) => q.cards.forEach(d => { if(d.id) d.at = [x + (d.id === 'r' ? dr : dm), y - 140]; });

/* the backwater: lunch, Otter, Badger, and Toad */
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, BACKWATER - 200, 540, 1300], [1, BACKWATER + 100, 560, 1000]],
  cards: [{ text: 'They turned into a quiet backwater, like a little lake, with a foaming weir, a turning mill-wheel and a grey-gabled mill-house.' }, { who: 'Mole', text: 'O my! O my! O my!', at: [BACKWATER + 40, 560] }],
  bank(k, t){ const q = seg(k, 0, 1), x = lerp(BACKWATER - 500, BACKWATER + 60, q); boat(x, 692, t, { row: q < 1 ? 1 : 0, crew: [['ratBoat', 10, { dir: -1 }], ['mole', -80, { dir: 1, joy: 1, talk: k > 1 && k < 1.8, handN: k > 1 ? [30, -120] : undefined }]] }); } });
const lunch = (k, t, X) => picnic(X + 20, GY + 26, t);
stage(S, { at: BACKWATER + 100, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, front: lunch,
  back: (k, t, X) => { const b = seg(k, 3.3, 3.6)*(1 - seg(k, 5, 5.3)); if(b > 0) act('badger', X - 380, GY + 30 - b*70, { dir: 1, noShadow: true }); hedge(X - 540, X - 230, GY - 16, 116, t, 31); },
  cast: [['mole', -110, { dir: 1, sit: 1 }], ['rat', 140, { dir: -1, sit: 1 }], ['otter', 40, { dir: -1, in: 1, draw: (x, y, t, op, k) => k < 1.4 ? swim('otter', x, 700, t, { dir: -1 }) : act('otter', x, y, op) }], ['badger', -380, { ...hide, y: GY - 30 }]],
  cards: ['The Mole begged to unpack the basket himself, and gasped at every surprise.', 'Then a glistening muzzle rose above the bank, and the Otter hauled himself out, dripping.',
    ['otter', 'Greedy beggars! Why didn’t you invite me, Ratty?'], 'A stripy head peered out of the hedge behind them.', ['badger', 'H’m! Company.'],
    'And he turned his back and disappeared.', ['rat', 'That’s just like Badger! Simply hates Society!'] ] });
stage(S, { at: BACKWATER + 100, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800, front: lunch,
  back: (k, t, X) => { const q = seg(k, 1.6, 4.5); if(q > 0 && q < 1) wager(lerp(X + 700, X - 700, q), 668, t, 'toadSuit', { dir: -1 }); },
  cast: [['mole', -110, { dir: 1, sit: 1 }], ['rat', 140, { dir: -1, sit: 1 }], ['otter', 40, { dir: -1, sit: .4 }]],
  cards: [['otter', 'Toad’s out today, in a brand-new racing boat. New clothes, new everything!'],
    ['rat', 'Once it was sailing, then punting, then house-boating. Whatever Toad takes up, he soon tires of it and starts on something fresh.'],
    'A racing boat flashed past, with a short, stout figure in it, splashing badly and rolling about. It was the Toad.', ['rat', 'Toad! Toad!'],
    ['otter', 'He’ll be out of the boat in a minute if he rolls like that.'] ] });
stage(S, { at: BACKWATER + 100, light: ['day', 'gold'], mood: 'calm', wide: 1000, near: 760, front: lunch,
  back: (k, t, X) => { if(k < 1.6) mayfly(X + 60, 640, t); splash(X + 60, 700, t, k > 1.5 ? 1 - seg(k, 1.5, 2.6) : 0); },
  cast: [['mole', -110, { dir: 1, sit: 1 }], ['rat', 140, { dir: -1, sit: 1 }], ['otter', 40, { dir: -1, sit: .4, out: 1.4 }]],
  cards: [['otter', 'There was that story about Toad and the lock-keeper. Toad…'], 'A May-fly swerved over the water. A swirl, a “cloop!”, and the May-fly was gone. So was the Otter.', 'Only a streak of bubbles was left. The Mole remembered that good animal manners never comment on a friend’s sudden disappearance.'] });
stage(S, { at: BACKWATER + 100, light: ['gold', 'gold'], mood: 'merry', wide: 900, near: 680,
  front: (k, t, X) => { basket(X - 40, GY + 20, .8, { open: k < 1 }); if(k >= 1 && k < 2.5){ c.fillStyle = '#F4EEE0'; c.beginPath(); c.ellipse(X + 40, GY + 26, 20, 6, 0, 0, TAU); c.fill(); } if(k >= 2.5 && k < 3.5){ c.strokeStyle = '#B8B8C0'; c.lineWidth = 3; c.beginPath(); c.moveTo(X + 30, GY + 26); c.lineTo(X + 60, GY + 22); c.stroke(); } },
  cast: [['mole', -100, { dir: 1, kneel: .8, handN: [40, -50] }], ['rat', 140, { dir: -1, sit: .2, joy: 1 }]],
  cards: [['rat', 'Well, we ought to be moving. Which of us will pack the basket?'], 'The Mole packed it, slowly. When it was strapped up tight, he saw a plate staring up at him from the grass.', 'Then a fork. And last of all, the mustard-pot, which he had been sitting on. Still, it got done at last.'] });

/* rowing home, and over goes the boat */
S.push({ beats: true, light: ['gold', 'dusk'], mood: 'love', cam: [[0, RATHOLE + 1000, 590, 1000], [2, RATHOLE + 700, 590, 900]],
  cards: [{ text: 'The sun was low as the Rat sculled homewards, dreamily murmuring poetry.' }, { who: 'Mole', text: 'Ratty! Please, I want to row, now!', at: [0, 0], id: 'm' }, { who: 'Rat', text: 'Not yet, my young friend. It’s not so easy as it looks.', at: [0, 0], id: 'r' }],
  bank(k, t){ const x = lerp(RATHOLE + 1000, RATHOLE + 700, clamp(k/3)), y = 692; boat(x, y, t, { row: .6, crew: [['ratBoat', 10, { dir: -1, eyes: k < 1 ? 'shut' : 'open', talk: talking(k, [2]) }], ['mole', -80, { dir: 1, talk: talking(k, [1]), sad: .2 }]] }); follow(this, x, y); } });
S.push({ beats: true, light: ['dusk', 'dusk'], mood: 'tense', cam: [[0, RATHOLE + 700, 590, 900], [2, RATHOLE + 690, 600, 820], [3.4, RATHOLE + 690, 620, 900]],
  cards: [{ text: 'But the Mole jumped up and seized the sculls, and the Rat fell backwards off his seat.' }, { who: 'Rat', text: 'Stop it, you silly ass! You’ll have us over!', at: [RATHOLE + 720, 560] }, { text: 'The Mole made a great dig at the water, missed it altogether, and landed on top of the Rat.' }, { text: 'He grabbed at the side of the boat, and… Sploosh! Over went the boat.' }],
  bank(k, t){ const x = RATHOLE + 700, y = 692, tip = seg(k, 3.2, 3.6); if(tip < 1) boat(x, y, t, { tip: tip*.8, row: k > 2 && k < 3 ? 2 : 0, oarX: 10, crew: [['ratBoat', 10, { dir: -1, ...(k > .3 ? { lean: -1.4, y: -34, handN: [30, -120], handF: [20, -130] } : {}), talk: talking(k, [1]) }], ['mole', k > .3 ? 0 : -80, { dir: k > .3 ? -1 : 1, sit: k > .3 && k < 2.4 ? 0 : 1, handN: [34, -100], ...(k > 2.2 ? { lean: -1, y: -60 } : {}) }]] });
    else hull(x, y); splash(x, y - 10, t, k > 3.3 ? 1 - seg(k, 3.3, 4) : 0); } });
S.push({ beats: true, light: ['dusk', 'dusk'], mood: 'tense', cam: [[0, RATHOLE + 690, 620, 860], [2, RATHOLE + 600, 610, 900]],
  cards: [{ text: 'O, how cold the water was! The Mole went down, down, and came up spluttering.' }, { text: 'Then a firm paw gripped him by the neck. It was the Rat, and he was laughing. The Mole could feel him laughing, right down his arm.' }, { text: 'The Rat pushed a scull under each of the Mole’s arms, and swam him to the shore.' }],
  bank(k, t){ const x0 = RATHOLE + 700; hull(x0 + 30, 694); const q = seg(k, 2, 3), mx = lerp(x0 - 20, x0 - 110, q), sink = k < 1 ? Math.sin(k*Math.PI)*.6 : 0;
    swim('mole', mx, 690 - q*6, t, { dir: -1, deep: 104 + sink*40, sad: .8 }); if(k > .9) swim('ratBoat', mx + 60, 692, t, { dir: -1, joy: 1, talk: true }); if(k > 1.8){ c.strokeStyle = '#C8A070'; c.lineWidth = 5; for(const d of [-1, 1]){ c.beginPath(); c.moveTo(mx - 50, 688 + d*3); c.lineTo(mx + 50, 690 + d*3); c.stroke(); } } } });
stage(S, { at: RATHOLE + 560, light: ['dusk', 'dusk'], mood: 'calm', wide: 1000, near: 760,
  back: (k, t, X) => { if(k > 1.2 && k < 3.2){ const q = (k - 1.2)/2; swim('ratBoat', X + 80 + Math.sin(q*6)*30, 680, t, { dir: -1, deep: q < .5 ? 104 : 150 }); } if(k >= 3) boat(X + 150, 692, t, { oars: false, crew: [] }); },
  cast: [['mole', -60, { dir: 1, sad: .9, move: [[1, 2.4, -320], [2.4, 3.4, -60]], do: (k) => k < 1 ? { sit: .8 } : {} }], ['rat', 80, { ...hide, y: 700 }]],
  cards: [['rat', 'Now, old fellow! Trot up and down the path till you’re dry, while I dive for the luncheon-basket.'], 'So the Mole, wet outside and ashamed inside, trotted up and down, while the Rat righted the boat and fetched everything back.', 'Last of all, he dived for the basket, and brought it up.'] });
stage(S, { at: RATHOLE + 200, y: 694, light: ['dusk', 'night'], mood: 'love', wide: 900, near: 660,
  cast: [['ratBoat', 10, { dir: -1, tall: 150, draw: (x, y, t, op) => boat(x, y, t, { row: .6, crew: [['ratBoat', 10, { dir: -1, talk: op.talk, joy: .8 }], ['mole', -80, { dir: 1, sad: .7 }]] }) }], ['mole', -80, { ...hide, tall: 150 }]],
  back: (k, t, X) => { for(let i=0;i<2;i++){ const mx = X + 260 + i*50 + Math.sin(t*.5 + i)*10; c.fillStyle = '#2A2A2E'; c.beginPath(); c.ellipse(mx, 672, 12, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(mx + 10, 664, 5, 0, TAU); c.fill(); c.fillStyle = '#C8323A'; c.beginPath(); c.arc(mx + 15, 664, 2, 0, TAU); c.fill(); } },
  cards: [['mole', 'Ratty, my generous friend! I am very sorry for my foolish behaviour. I might have lost that beautiful basket! Will you forgive me?'],
    ['ratBoat', 'That’s all right, bless you! What’s a little wet to a Water Rat? Don’t think any more about it.'],
    ['ratBoat', 'Look here! Come and stay with me for a while. It’s plain and rough, not like Toad’s house. But I’ll teach you to row and to swim.'],
    'The Mole was so touched he could not speak, and brushed away a tear. Soon his spirits came back, and he even gave some back-talk to the moorhens sniggering on the bank.'] });

/* at home with the Rat */
const ratRoom = (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330 }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.picture(160, 380, '#4E7AA0'), F.lamp(280, 220), F.door(-660, '#6A4A32')] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: ratRoom, light: ['night', 'night'], mood: 'love', wide: 1000, near: 760,
  cast: [['moleGown', -10, { dir: 1, sit: 1, y: GY - 20 }], ['rat', 220, { dir: -1 }]],
  cards: ['At home the Rat lit a bright fire, and put the Mole in an arm-chair in a dressing-gown and slippers.', 'Then he told river stories till supper-time: about floods and leaping pike, proud herons, adventures down drains, and night-fishing with Otter.'] });
stage(S, { at: INSIDE.rat + 1400, inside: true, set: (k, t) => room(t, INSIDE.rat + 1400, { wall: 'red', floor: 'boards', window: { x: 200, kind: 'plain', w: 150, h: 170, y: 300, night: true, river: true, curtain: '#C8A0A0' }, things: [F.bed(-40, 300)] }), light: ['night', 'night'], mood: 'calm', wide: 900, near: 760,
  cast: [['moleGown', -110, { y: GY - 104, dir: 1, eyes: 'shut', draw: (x, y, t, op) => { c.save(); c.translate(x + 40, y - 6); c.rotate(-1.5); act('moleGown', 0, 0, { ...op, noShadow: true }); c.restore(); c.fillStyle = '#E8DCC8'; c.beginPath(); c.roundRect(x - 40, y - 30, 200, 44, 10); c.fill(); } }]],
  cards: ['After supper, a very sleepy Mole was taken up to the best bedroom.', 'He laid his head on the pillow in great peace, knowing that his new friend, the River, was lapping at his window-sill.'] });

/* the summer */
S.push({ beats: true, light: ['day', 'gold'], mood: 'love', cam: [[0, RATHOLE - 400, 600, 1000], [2, RATHOLE - 700, 610, 860], [3.5, RATHOLE - 760, 600, 820]],
  cards: [{ text: 'That was the first of many such days, as the summer ripened.' }, { text: 'The Mole learnt to swim and to row, and the joy of running water.' }, { text: 'And with his ear to the reeds, he sometimes caught a little of what the wind was whispering among them.' }],
  bank(k, t){ if(k < 1.2) boat(RATHOLE - 300 - k*200, 692, t, { row: 1, crew: [['mole', 10, { dir: -1, joy: 1 }], ['ratBoat', -80, { dir: 1, joy: 1 }]] }); else if(k < 2.2) swim('mole', RATHOLE - 500 - (k - 1.2)*200, 690, t, { dir: -1, joy: 1 }); else act('mole', RATHOLE - 760, GY, { dir: -1, kneel: .7, nod: .2, eyes: 'shut', joy: .6 });
    if(k > 2){ c.fillStyle = 'rgba(255,255,255,.6)'; for(let i=0;i<5;i++){ const q = (t*.3 + i/5) % 1; c.beginPath(); c.arc(RATHOLE - 900 + q*300, 560 + Math.sin(q*9 + i)*20, 2, 0, TAU); c.fill(); } } } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'A Day on the River', scenes: S });
}
