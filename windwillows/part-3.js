/* Part 3: Toad Hall (chapter II, The Open Road, the first half). Retold in simple words from Kenneth Grahame's text (1908). The Ducks' Ditty is Grahame's own. */
{
const S = [];
const ducks = (X, t, up = 1) => { for(let i=0;i<5;i++){ const dx = X + 120 + i*70, dip = up*Math.max(0, Math.sin(t*1.2 + i*1.4)); duck(dx, 668 + (i % 2)*10, t, { up: dip, dir: i % 2 ? 1 : -1, drake: i === 2, col: i === 2 ? '#B8A070' : '#F4EEE0' }); } };
const lawn = { light: ['day', 'day'], mood: 'merry' };
const chair = (x, y) => { c.fillStyle = '#C8A870'; c.beginPath(); c.roundRect(x - 50, y - 110, 100, 70, 20); c.fill(); c.beginPath(); c.roundRect(x - 56, y - 50, 112, 40, 12); c.fill(); c.strokeStyle = '#A8885A'; c.lineWidth = 1.4; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(x - 44 + i*12, y - 106); c.lineTo(x - 44 + i*12, y - 14); c.stroke(); } c.fillStyle = '#A8885A'; c.fillRect(x - 46, y - 12, 8, 12); c.fillRect(x + 38, y - 12, 8, 12); };
const map = () => { c.fillStyle = '#F2E8CC'; c.fillRect(-24, -16, 48, 32); c.strokeStyle = '#8A6A4A'; c.lineWidth = 1; c.beginPath(); c.moveTo(-18, 8); c.quadraticCurveTo(-4, -10, 18, 4); c.stroke(); c.fillStyle = '#C8323A'; c.beginPath(); c.arc(12, 2, 2, 0, TAU); c.fill(); };

/* the Ducks' Ditty */
stage(S, { at: RATHOLE + 100, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => ducks(X, t, 1),
  cast: [['mole', -200, { dir: 1, sit: 1 }], ['rat', -40, { dir: -1, sit: .3, kneel: .3 }]],
  cards: [{ wait: 1 }, 'One summer morning the Rat sat on the bank, singing a song he had made up about the ducks.', ...['All along the backwater, Through the rushes tall, Ducks are a-dabbling, Up tails all!', 'Ducks’ tails, drakes’ tails, Yellow feet a-quiver, Yellow bills all out of sight, Busy in the river!', 'Every one for what he likes! We like to be Heads down, tails up, Dabbling free!', 'High in the blue above Swifts whirl and call. We are down a-dabbling, Up tails all!'].map(text => ({ text, lang: 'en', who: 'Ducks’ Ditty' })),
    ['mole', 'I don’t know that I think so very much of that little song, Rat.'], ['rat', 'Nor don’t the ducks neither. They say, “Why can’t fellows let us alone, instead of making poetry about us?”'],
    ['mole', 'Ratty, won’t you take me to call on Mr. Toad?'], ['rat', 'Why, certainly. He’s always glad to see you, and sorry when you go. He’s not clever, and rather boastful, but he’s the best of animals.'] ] });

/* up the river to Toad Hall */
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, RIVER1 - 900, 560, 1500], [2, BOATHOUSE + 200, 540, 1500], [3, BOATHOUSE + 200, 560, 1200]],
  cards: [{ text: 'They rowed upstream until they saw a handsome old house of mellow red brick, with lawns down to the water.' }, { who: 'Rat', text: 'There’s Toad Hall. Toad is rather rich, you know, though we never admit as much to him.', at: [0, 0], id: 'r' }, { text: 'In the boat-house, all the boats hung unused from the beams.' }, { who: 'Rat', text: 'He’s tired of boating, I see. What new fad has he taken up now?', at: [0, 0], id: 'r' }],
  bank(k, t){ const q = seg(k, 0, 3), x = lerp(RIVER1 - 1100, BOATHOUSE - 220, q), y = 692; boat(x, y, t, { row: q < 1 ? 1 : 0, crew: [['ratBoat', 10, { dir: -1, talk: talking(k, [1, 3]) }], ['mole', -80, { dir: 1, joy: 1 }]] }); follow(this, x, y); } });
stage(S, { at: TOADHALL - 200, ...lawn, wide: 1000, near: 760, back: (k, t, X) => chair(X + 120, GY - 4),
  cast: [['mole', -260, { dir: 1, move: [[0, .8, -120]] }], ['rat', -320, { dir: 1, move: [[0, .8, -10]] }], ['toad', 120, { dir: -1, sit: 1, y: GY - 14, carry: map, handN: [30, -60], do: (k) => k > 1 ? { sit: 0, y: GY, carry: null, handN: undefined } : {} }]],
  cards: ['They found the Toad in a wicker garden-chair, a large map spread out on his knees.', ['toad', 'Hooray! This is splendid! I was just going to send for you, Ratty!'],
    ['toad', 'Isn’t it a beautiful house? Finest house on the whole river. Or anywhere else, for that matter.'], 'The Rat nudged the Mole. The Toad saw it and turned very red. Then he burst out laughing.', ['rat', 'Now, is it about your rowing? You splash a good bit, you know.'],
    ['toad', 'O, pooh! Boating! Silly boyish amusement. I’ve found the real thing at last. Come with me!'] ] });

/* the caravan */
const yard = (k, t, X) => caravan(X + 120, GY + 6, t, {});
stage(S, { at: STABLE, ...lawn, wide: 1100, near: 800, back: yard,
  cast: [['toad', -220, { dir: 1, move: [[0, .7, -120]], do: (k, t) => k > .8 ? { handN: [36, -130 + Math.sin(t*3)*8] } : {} }], ['mole', -340, { dir: 1, move: [[0, .7, -260]], joy: 1 }], ['rat', -440, { dir: 1, move: [[0, .7, -380]], sad: .3 }]],
  cards: ['In the stable-yard stood a gipsy caravan, shining new, canary-yellow picked out with green, with red wheels.',
    ['toad', 'There’s real life for you! The open road, the dusty highway, the heath, the common, the rolling downs! Here today, off somewhere else tomorrow! The whole world before you!'],
    'The Mole followed him eagerly up the steps. The Rat only snorted, and kept his paws in his pockets.'] });
const inside = (k, t) => { room(t, INSIDE.loft, { wall: 'panel', floor: 'boards', window: { x: 0, kind: 'plain', w: 120, h: 100, y: 360, curtain: '#C8323A' }, things: [F.bunk(-360), F.bunk(380), F.shelves(-60, 160), (t, X, fl) => { birdcage(X + 170, fl - 330, 1.3, t); c.fillStyle = '#5A5A62'; c.fillRect(X - 200, fl - 130, 80, 130); c.fillStyle = '#2A2A2E'; c.fillRect(X - 196, fl - 120, 72, 50); for(let i=0;i<5;i++){ c.fillStyle = ['#B8B8C0', '#C8A070', '#8A8A92'][i % 3]; c.beginPath(); c.arc(X - 40 + i*34, fl - 470, 14, 0, TAU); c.fill(); } }] }); };
stage(S, { at: INSIDE.loft, inside: true, set: inside, light: ['day', 'day'], mood: 'merry', wide: 900, near: 680,
  cast: [['toad', -100, { dir: 1 }], ['mole', 80, { dir: -1, joy: 1 }]],
  cards: ['Inside were little bunks, a folding table, a stove, bookshelves, a bird-cage with a bird in it, and pots and pans of every size.', ['mole', 'All complete!'],
    ['toad', 'Biscuits, potted lobster, sardines, bacon, jam, cards and dominoes. Nothing has been forgotten, for when we start this afternoon.'] ] });
stage(S, { at: STABLE, ...lawn, wide: 1000, near: 760, back: yard,
  cast: [['rat', -250, { dir: 1, mad: .5 }], ['toad', -40, { dir: -1 }], ['mole', -140, { dir: -1, do: (k) => k > 3 ? { joy: 1 } : { sad: .3 } }]],
  cards: [['rat', 'I beg your pardon, but did I hear you say something about “we”, and “start”, and “this afternoon”?'], ['toad', 'Now, dear old Ratty, don’t be stiff and sniffy. You know you’ve got to come.'],
    ['rat', 'I’m not coming, and that’s flat. I’m sticking to my old river. And Mole is sticking to me, aren’t you, Mole?'],
    ['mole', 'Of course I am, Rat. All the same, it sounds as if it might have been… rather fun, you know!'],
    'The Rat saw the longing in the Mole’s face, and wavered. He was fond of the Mole.', 'At lunch Toad painted the joys of the road so brightly that somehow, soon, the trip was settled.'] });

/* the start */
S.push({ beats: true, light: ['day', 'gold'], mood: 'merry', cam: [[0, STABLE + 100, 520, 1000], [1.2, STABLE + 300, 520, 1100], [2, ROAD + 300, 520, 1300], [4, CAMP - 500, 520, 1400]],
  cards: [{ text: 'The old grey horse had not been asked about the trip, and was very hard to catch. But at last they set off, all talking at once.' }, { text: 'It was a golden afternoon. Birds whistled from the orchards, and travellers wished them good day.' }, { text: 'Rabbits at their doors in the hedgerows held up their paws and said, “O my! O my! O my!”' }, { text: 'Late in the evening, tired and happy, they stopped on a lonely common.' }],
  bank(k, t){ if(k < 1.1){ caravan(STABLE + 120, GY + 6, t, {}); const p = walkTo(k, 0, 1, STABLE + 700, STABLE + 400); horse(p.x, GY, .9, t, { walk: p.walk, dir: -1, harness: true }); act('mole', STABLE + 560 + Math.sin(t*3)*60, GY + 10, { dir: -1, walk: 1, ph: t*8 }); act('toad', STABLE - 60, GY, { dir: 1, joy: 1 }); return; }
    const u = seg(k, 1.1, 4), x = lerp(STABLE + 300, CAMP - 600, u), mv = u > 0 && u < 1; caravan(x, GY + 6, t, { speed: mv ? 1 : 0 }); horse(x + 270, GY, .9, t, { walk: mv ? 1 : 0, harness: true, ph: x/18 });
    act('mole', x + 330, GY + 14, { dir: 1, walk: mv ? 1 : 0, ph: x/12, joy: 1 }); act('toad', x - 190, GY + 12, { dir: 1, walk: mv ? 1 : 0, ph: x/12, joy: 1, talk: true }); act('rat', x - 280, GY + 12, { dir: 1, walk: mv ? 1 : 0, ph: x/12 + 1 });
    if(k > 2.4 && k < 3.5) for(let i=0;i<3;i++) act(i ? 'rabbit2' : 'rabbit', ROAD + 1100 + i*90, 650, { s: .4, dir: -1, joy: 1, handN: [30, -130], handF: [24, -130] }); } });
const camp = (k, t, X) => { caravan(X - 220, GY + 6, t, {}); horse(X + 420, GY - 20, .8, t, { graze: true, dir: -1 }); fire(X + 60, GY + 30, 50, 40, t, 1); };
stage(S, { at: CAMP, light: ['dusk', 'night'], lightBy: 2, mood: 'love', wide: 1000, near: 760, back: camp,
  cast: [['toad', -50, { dir: 1, sit: 1, y: GY + 20 }], ['mole', 150, { dir: -1, sit: 1, y: GY + 24 }], ['rat', 250, { dir: -1, sit: 1, y: GY + 20 }]],
  cards: ['They ate supper on the grass, while Toad talked big about all he would do, and a yellow moon came up to keep them company.', ['toad', 'Well, good night, you fellows! This is the real life for a gentleman! Talk about your old river!'],
    ['rat', 'I don’t talk about my river. You know I don’t, Toad. But I think about it. I think about it… all the time!'] ] });
stage(S, { at: CAMP + 2000, inside: true, light: ['night', 'night'], mood: 'love', wide: 800, near: 640,
  set: (k, t) => room(t, CAMP + 2000, { wall: 'panel', floor: 'boards', window: { x: 0, kind: 'plain', w: 120, h: 100, y: 360, night: true }, things: [F.bunk(-200), F.bunk(220)], glowAt: [[0, 340, 160, .4]] }),
  cast: [['mole', -160, { dir: 1, kneel: .6 }], ['rat', 200, { dir: -1, y: GY - 184, draw: (x, y, t, op) => lyingDown('rat', x - 40, y, { ...op, dir: 1 }) }]],
  cards: ['In the dark, the Mole felt for the Rat’s paw and squeezed it.', ['mole', 'Shall we run away tomorrow, very early, and go back to our dear old hole on the river?'],
    ['rat', 'No, we’ll see it out. It wouldn’t be safe to leave Toad to himself. It won’t take long. His fads never do. Good night!'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Toad Hall', scenes: S });
}
