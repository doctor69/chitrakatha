/* Part 1: The River Bank (chapter I, the first half). Retold in simple words from Kenneth Grahame's text (1908). */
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
const talking = (k, list) => list.some(i => k > i + .05 && k < i + .8);
const follow = (q, x, y, dr = 30, dm = -50) => q.cards.forEach(d => { if(d.id) d.at = [x + (d.id === 'r' ? dr : dm), y - 140]; });

/* spring cleaning */
stage(S, { at: INSIDE.mole, inside: true, set: moleRoom, over: dust, light: ['day', 'day'], mood: 'calm', wide: 760, near: 560,
  cast: [['mole', -60, { dir: 1, carry: brush, do: (k, t) => ({ handN: [30 + Math.sin(t*5)*8, -100 + Math.cos(t*5)*10], sad: k > 3 ? .6 : 0 }) }]],
  cards: [{ wait: 1 }, 'All morning the Mole had been spring-cleaning his little home, with brooms, dusters, and a pail of whitewash.', 'Now he had dust in his eyes, whitewash all over his black fur, and an aching back. And spring was stirring in the air above, calling to him.', ['mole', 'Bother!'], ['mole', 'O blow!'], ['mole', 'Hang spring-cleaning!'], 'He flung down the brush and bolted out of the house, without even his coat.'] });

/* up through the earth, into the meadow */
S.push({ beats: true, light: ['spring', 'day'], mood: 'merry', cam: [[0, MEADOW - 80, 560, 900], [2, MEADOW - 40, 520, 1100], [3, MEADOW, 500, 1300]],
  cards: [{ text: 'He scraped and scratched and scrabbled and scrooged up his little tunnel.' }, { who: 'Mole', text: 'Up we go! Up we go!', at: [MEADOW - 40, 560] }, { text: 'Pop! His snout came out into the sunlight, and he rolled in the warm grass of a great meadow.' }],
  bank(k, t){ molehill(MEADOW - 80, GY + 4, 1 + seg(k, 1.6, 2.2)*.3); const up = seg(k, .2, 2.1), roll = seg(k, 2.1, 3); if(up < 1) fade(Math.min(1, up*3), () => { c.save(); c.beginPath(); c.rect(MEADOW - 260, 0, 400, GY - 4); c.clip(); act('mole', MEADOW - 90, GY + (1 - up)*130, { dir: 1, handN: [30, -150], handF: [20, -150] }); c.restore(); });
    else act('mole', MEADOW - 70 + roll*80, GY, { dir: 1, joy: 1, nod: Math.sin(t*3)*.12 }); for(let i=0;i<10*up;i++){ const R = rng(i + 3), q = (t*.9 + R()) % 1; c.fillStyle = '#6A4A30'; c.beginPath(); c.arc(MEADOW - 80 + (R() - .5)*80*q, GY - 10 - q*60 + q*q*80, 3, 0, TAU); c.fill(); } } });
stage(S, { at: MEADOW + 260, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 720,
  cast: [['mole', -150, { move: [[0, 1, -60]], dir: 1 }], ['rabbitOld', 60, { dir: -1, do: (k) => k >= 2 && k < 4 ? { lean: -.6, sit: .6 } : {} }], ['rabbit', 170, { dir: -1, in: 3.5 }], ['rabbit2', 260, { dir: -1, in: 3.5 }]],
  back: (k, t, X) => hedge(X + 10, X + 400, GY - 30, 70, t, 21),
  cards: ['He ran across the meadow until he reached a hedge on the far side.', ['rabbitOld', 'Hold up! Sixpence for the privilege of passing by the private road!'], 'The Mole bowled him over and trotted on, laughing at the rabbits peeping out.', ['mole', 'Onion-sauce! Onion-sauce!'],
    ['rabbit', 'How stupid you are! Why didn’t you tell him…'], ['rabbit2', 'Well, why didn’t you say…'], 'But it was too late, as it always is.'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, MEADOW + 500, 520, 1200], [2, RIVER0 - 120, 520, 1100]],
  cards: [{ text: 'Birds were building and buds were bursting. How jolly it was to be the one idle dog among all these busy folk!' }],
  bank(k, t){ const p = walkTo(k, 0, 2, MEADOW + 380, RIVER0 - 120); act('mole', p.x, GY, { dir: 1, walk: p.walk, ph: p.ph, joy: 1 }); for(let i=0;i<3;i++){ const bx = MEADOW + 520 + i*160 + Math.sin(t + i)*30; bird(bx, 520 - i*24 + Math.sin(t*2 + i)*20, .5, t, ['#C86A4A', '#8A9AD0', '#D8B04A'][i], { fly: true, dir: 1 }); } } });

/* the river, for the first time */
S.push({ beats: true, light: ['day', 'day'], mood: 'love', cam: [[0, RIVER0 + 160, 560, 1500], [1, RIVER0 + 500, 560, 1300], [2.5, RATHOLE - 200, 590, 1000]],
  cards: [{ text: 'Then he came to a river. He had never seen one before.' }, { text: 'It was like a sleek animal, chasing and chuckling, and the Mole was bewitched. He trotted beside it, then sat on the bank and listened to it chatter.' }],
  bank(k, t){ const p = walkTo(k, .2, 2.4, RIVER0 + 100, RATHOLE - 200); act('mole', p.x, GY, { dir: 1, walk: p.walk, ph: p.ph, joy: .8, sit: seg(k, 2.4, 2.8) }); } });
stage(S, { at: RATHOLE - 140, light: ['day', 'day'], mood: 'love', wide: 1000, near: 820,
  cast: [['mole', -60, { dir: 1, sit: 1 }], ['rat', 140, { y: 630, s: .5, dir: -1, in: 1 }]],
  back: (k, t, X) => { const a = seg(k, 0, 1); if(a > 0 && a < 1){ c.fillStyle = `rgba(255,240,160,${Math.sin(a*Math.PI)})`; c.beginPath(); c.arc(RATHOLE + 6, 610, 4, 0, TAU); c.fill(); } },
  cards: ['Across the water was a dark hole, and something twinkled in it. An eye! Then a face grew around it: brown, with whiskers and neat little ears. It was the Water Rat!', ['rat', 'Hullo, Mole!'], ['mole', 'Hullo, Rat!'], ['rat', 'Would you like to come over?'], ['mole', 'Oh, it’s all very well to talk.'] ] });
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, RATHOLE - 120, 590, 980], [3, RATHOLE - 120, 600, 900]],
  cards: [{ text: 'The Rat stepped into a little boat, blue outside and white within, and sculled across. The Mole stepped gingerly in.' }, { who: 'Mole', text: 'This has been a wonderful day! Do you know, I’ve never been in a boat before in all my life.', at: [RATHOLE - 140, 520] }],
  bank(k, t){ const q = seg(k, .3, 1.6), bx = lerp(RATHOLE + 80, RATHOLE - 40, q), by = lerp(642, 694, q), sc = lerp(.6, 1, q), inn = k > 2.2;
    boat(bx, by, t, { s: sc, row: q > 0 && q < 1 ? 1 : 0, crew: [['rat', 10, { dir: -1 }], ...(inn ? [['mole', -80, { dir: 1, joy: 1 }]] : [])] }); if(!inn){ const p = walkTo(k, 1.6, 2.2, RATHOLE - 160, RATHOLE - 120); act('mole', p.x, GY, { dir: 1, walk: p.walk, ph: p.ph, sit: k < 1.6 ? 1 - seg(k, 1.2, 1.6) : 0 }); } } });
stage(S, { at: RATHOLE - 40, y: 694, light: ['day', 'day'], mood: 'merry', wide: 900, near: 640,
  cast: [['ratBoat', 10, { dir: -1, tall: 150, draw: (x, y, t, op, k) => boat(x, y, t, { crew: [['ratBoat', 10, { dir: -1, talk: op.talk, ...(k >= 3 && k < 4.2 ? { lean: -1.3, y: -40 } : {}) }], ['mole', -80, { dir: 1, joy: 1 }]], tip: k >= 3 && k < 3.3 ? .06 : 0 }) }], ['mole', -80, { ...hide, tall: 150 }]],
  cards: [['ratBoat', 'Never been in a… you never… well, I… what have you been doing, then?'], ['mole', 'Is it so nice as all that?'],
    ['ratBoat', 'Nice? It’s the only thing. Believe me, my young friend, there is nothing, absolutely nothing, half so much worth doing as simply messing about in boats.'], 'Bump! The boat struck the bank, and the Rat lay on his back with his heels in the air.',
    ['ratBoat', '…about in boats. Look here! Supposing we drop down the river together, and have a long day of it?'],
    ['mole', 'What a day I’m having! Let us start at once!'] ] });
stage(S, { at: RATHOLE + 40, y: 694, light: ['day', 'day'], mood: 'merry', wide: 900, near: 640,
  cast: [['ratBoat', 10, { dir: -1, tall: 150, draw: (x, y, t, op, k) => boat(x, y, t, { crew: [['ratBoat', 10, { dir: -1, talk: op.talk, handN: k < 1 ? [24, -50] : undefined, carry: k < 1 ? carryBasket(false) : null }], ['mole', -80, { dir: 1, joy: 1 }]] }) }], ['mole', -80, { ...hide, tall: 150 }]],
  cards: ['The Rat fetched a fat luncheon-basket from his hole.', ['mole', 'What’s inside it?'],
    ['ratBoat', 'There’s cold chicken inside it, cold tongue, cold ham, cold beef, pickled gherkins, salad, French rolls, cress sandwiches, potted meat, ginger beer, lemonade, soda water…'], ['mole', 'O stop, stop! This is too much!'],
    ['ratBoat', 'Do you really think so? It’s only what I always take. The others say I’m a mean beast!'] ] });

/* down the river, talking */
S.push({ beats: true, light: ['day', 'day'], mood: 'love', cam: [[0, RATHOLE + 300, 590, 950], [3, RATHOLE + 800, 590, 900], [5, RATHOLE + 1200, 590, 900]],
  cards: [{ text: 'The Mole trailed a paw in the water and dreamed, while the Rat sculled steadily on.' }, { who: 'Mole', text: 'So… this… is a River!', at: [0, 0], id: 'm' }, { who: 'Rat', text: 'The River.', at: [0, 0], id: 'r' },
    { who: 'Rat', text: 'By it and with it and on it and in it. It’s brother and sister to me, and food and drink, and washing. It’s my world, and I don’t want any other.', at: [0, 0], id: 'r' },
    { who: 'Mole', text: 'But isn’t it a bit dull at times, with no one to talk to?', at: [0, 0], id: 'm' }],
  bank(k, t){ const x = lerp(RATHOLE + 300, RATHOLE + 1200, clamp(k/5)), y = 692; boat(x, y, t, { row: 1, crew: [['ratBoat', 10, { dir: -1, talk: talking(k, [2, 3]) }], ['mole', -80, { dir: 1, talk: talking(k, [1, 4]), handN: k < 1 ? [40, -10] : undefined }]] }); follow(this, x, y); } });
S.push({ beats: true, light: ['day', 'day'], mood: 'calm', cam: [[0, 3000, 560, 1300], [2, 3200, 520, 1500], [5, 3400, 560, 1200]],
  cards: [{ who: 'Rat', text: 'Dull? Why, the bank is so crowded that people are moving away!', at: [0, 0], id: 'r' },
    { who: 'Mole', text: 'What lies over there, where the wood looks so dark?', at: [0, 0], id: 'm' },
    { who: 'Rat', text: 'That’s the Wild Wood. We river-bankers don’t go there much. The squirrels are all right, and some of the rabbits. And Badger lives right in the heart of it. Dear old Badger! Nobody interferes with him.', at: [0, 0], id: 'r' },
    { who: 'Rat', text: 'But there are weasels, and stoats, and foxes. You can’t really trust them, and that’s the fact.', at: [0, 0], id: 'r' },
    { who: 'Mole', text: 'And beyond the Wild Wood again?', at: [0, 0], id: 'm' },
    { who: 'Rat', text: 'Beyond that comes the Wide World, and it doesn’t matter to you or me. I’ve never been there, and I’m never going. Don’t ever mention it again, please.', at: [0, 0], id: 'r' }],
  bank(k, t){ const x = lerp(3000, 3400, clamp(k/6)), y = 692; boat(x, y, t, { row: 1, crew: [['ratBoat', 10, { dir: -1, talk: talking(k, [0, 2, 3, 5]) }], ['mole', -80, { dir: 1, talk: talking(k, [1, 4]) }]] }); follow(this, x, y); } });

S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The River Bank', scenes: S });
}
