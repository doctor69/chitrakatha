/* Part 19: The Barge-woman (chapter X, The Further Adventures of Toad, the first part). Retold in simple words from Kenneth Grahame's text (1908).
   Grahame's word for the man with the caravan is not used here: he is called a horse-dealer. */
{
const S = [];
const towline = (hx, bx, t) => { c.strokeStyle = 'rgba(230,230,220,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx - 40, GY - 60); c.quadraticCurveTo((hx + bx)/2, GY - 30 + Math.sin(t*2)*4, bx + 200, 620); c.stroke(); };

/* morning */
stage(S, { at: NIGHTWOOD + 1400, light: ['dawn', 'day'], mood: 'merry', season: ['green', 'green'], wide: 1000, near: 760,
  cast: [['toadWash', -120, { dir: 1, do: (k, t) => ({ sit: k < .8 ? 1 : 0, y: k < .8 ? GY - 4 : GY, eyes: k < .4 ? 'shut' : 'open', joy: k > .8 ? 1 : 0, handN: k > 1 && k < 2 ? [30, -130 + Math.sin(t*4)*8] : undefined }) }]],
  cards: ['Toad woke early, with the sun in his eyes and his toes very cold. He looked for the stone wall and the barred window. Then, with a leap of the heart, he remembered: he was free!',
    'Free! The word alone was worth fifty blankets. He combed the leaves out of his hair and marched forth into the morning sun, cold but confident, hungry but hopeful.'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'calm', cam: [[0, CANAL0 - 300, 520, 1300], [2, CANAL0 + 500, 520, 1300]],
  cards: [{ text: 'His lonely road was joined by a canal. Round a bend came a horse, plodding along the towing-path, pulling a long line that dripped pearly drops.' },
    { text: 'Behind it slid a gaily painted barge, steered by a big, stout woman in a linen sun-bonnet.' }],
  bank(k, t){ act('toadWash', lerp(CANAL0 - 600, CANAL0 + 300, clamp(k/1.8)), GY + 10, { dir: 1, walk: k < 1.8 ? 1 : 0, ph: k*24 }); if(k > .4){ const hx = lerp(CANAL0 + 1400, CANAL0 + 700, seg(k, .4, 2)); horse(hx, GY - 4, .8, t, { dir: -1, walk: 1, ph: hx/16, harness: true }); if(k > 1){ const bx = hx + 700; barge(bx, 672, t, { crew: [['bargeWoman', -260, { dir: -1 }]] }); towline(hx, bx - 900, t); } } } });
stage(S, { at: CANAL0 + 500, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800, back: (k, t, X) => { barge(X + 200, 672, t, { crew: [['bargeWoman', -260, { dir: -1, talk: false }]] }); horse(X - 400, GY - 4, .8, t, { dir: -1, harness: true }); },
  cast: [['toadWash', -120, { dir: 1 }]],
  cards: ['“A nice morning, ma’am!” said she. “Not to them in sore trouble, like me,” said Toad. “My married daughter has sent for me, and I’ve left my washing business to look after itself. She lives near a fine house called Toad Hall.”',
    '“Toad Hall? Why, I’m going that way myself,” said the barge-woman. “This canal joins the river a little above it. Come along in the barge, and I’ll give you a lift.”'] });
stage(S, { at: CANAL0 + 1400, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800, back: (k, t, X) => barge(X, 672, t, { tub: true, crew: [['bargeWoman', -260, { dir: 1, talk: k < 4 && Math.floor(k) % 2 === 0 }], ['toadWash', 30, { dir: 1, joy: 1 }]] }),
  cards: ['Toad stepped aboard with great satisfaction. “Toad’s luck again!” he thought.', '“So you’re in the washing business?” said the barge-woman. “Finest business in the country,” said Toad airily. “I have twenty girls at work. And nothing pleases me more than both arms in the wash-tub.”',
    '“Then you’re just the person I want,” said she. “Here’s a heap of my washing, and a tub, and soap.” “Let me steer instead!” cried Toad, frightened. “No, no,” said she. “It’s a pleasure to see you at your favourite work.”'] });
stage(S, { at: CANAL0 + 1400, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => barge(X, 672, t, { tub: true, crew: [['bargeWoman', -260, { dir: 1, joy: k > 1.4 ? 1 : 0 }], ['toadWash', 90, { dir: 1, mad: k > .6 ? .6 : 0, handN: [40, -30 + Math.sin(t*9)*12] }]] }),
  cards: ['Cornered, Toad dipped a garment in the tub. For half an hour he coaxed the clothes, slapped them and punched them, but they only smiled back at him, unconverted.',
    'His back ached, his paws went crinkly, and he lost the soap for the fiftieth time. Then he heard the barge-woman laughing till the tears ran down her cheeks.', '“I thought you were a humbug all along!” she gasped. “Never washed so much as a dish-cloth in your life, I’ll lay!”'] });
stage(S, { at: CANAL0 + 1400, light: ['day', 'day'], mood: 'tense', wide: 1000, near: 760, back: (k, t, X) => { barge(X, 672, t, { tub: true, crew: [['bargeWoman', -260 + seg(k, 1.6, 2)*300, { dir: 1, mad: k > .8 ? 1 : 0 }], ...(k < 2.2 ? [['toadWash', 90, { dir: -1, mad: 1 }]] : [])] }); if(k > 2.2){ const u = seg(k, 2.2, 2.8); act('toadWash', lerp(X + 90, X + 420, u), lerp(620, 300, Math.sin(u*Math.PI)) + u*80, { dir: 1, noShadow: true }); if(u >= 1) splashAt(X + 420, 680, t, seg(k, 2.8, 3)); } },
  cards: ['Toad’s temper boiled over. “You common, low, fat barge-woman! I would have you know that I am a Toad, a well-known, distinguished Toad!”',
    'She peered under his bonnet. “Why, so you are! A horrid, nasty, crawly Toad! In my nice clean barge! That I will not have.”',
    'One big arm caught Toad by a fore-leg, the other by a hind-leg, the world turned upside down, and Toad flew through the air, spinning, into the cold canal with a loud splash.'] });
stage(S, { at: CANAL0 + 1900, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800, back: (k, t, X) => { barge(X - 300 - seg(k, 1, 2)*200, 672, t, { tilt: k > 2 ? .04 : 0, crew: [['bargeWoman', -260, { dir: 1, mad: k > 2 ? 1 : 0, joy: k < 2 ? 1 : 0 }]] }); },
  cast: [['toadWash', 160, { dir: 1, out: 1.5, do: (k, t) => k < .8 ? { y: GY - 20 + Math.sin(t*4)*4 } : {} }]],
  front: (k, t, X) => { if(k > 1.4){ const hx = lerp(X + 380, X + 1600, seg(k, 1.8, 3)); horse(hx, GY - 4, .8, t, { dir: 1, walk: 1.6, ph: hx/10 }); if(k > 1.6) act('toadWash', hx - 20, GY - 110, { s: .9, dir: 1, joy: 1, noShadow: true }); } },
  cards: ['Toad came up spluttering, with duck-weed in his eyes. “Put yourself through your mangle, washerwoman,” she jeered, “and iron your face!”', 'Toad ran along the path, cast off the towrope, jumped on the horse’s back, and galloped away.',
    '“Stop, stop, stop!” yelled the barge-woman. “I’ve heard that song before,” laughed Toad.'] });

/* the horse-dealer */
stage(S, { at: GORSE, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800, back: (k, t, X) => { caravan(X + 320, GY + 6, t, { dingy: true }); potFire(X + 60, GY + 20, t); horse(X - 260, GY - 4, .8, t, { dir: 1, graze: k > 1 }); },
  cast: [['dealer', 140, { dir: -1, sit: 1, y: GY - 10 }], ['toadWash', -140, { dir: 1, do: (k) => ({ joy: k > 4 ? 1 : 0 }) }]],
  cards: ['On a wide common of gorse stood a dingy caravan. A horse-dealer sat beside it on an upturned bucket, smoking, and over a fire hung an iron pot that sent out bubblings, and warm, rich smells.',
    'Toad knew he had never really been hungry before.', ['dealer', 'Want to sell that there horse of yours?'],
    '“Me sell this beautiful young horse? Out of the question,” said Toad. “Still, how much might you be offering?” “Shillin’ a leg,” said the horse-dealer.',
    'Toad did sums on his fingers. “Four shillings! O, no.” At last they agreed on six shillings and sixpence, and as much breakfast as Toad could eat out of that iron pot.'] });
stage(S, { at: GORSE, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => { caravan(X + 320, GY + 6, t, { dingy: true }); potFire(X + 60, GY + 20, t); },
  cast: [['dealer', 160, { dir: -1, sit: 1, y: GY - 10 }], ['toadWash', -120, { dir: 1, sit: 1, y: GY - 6, joy: 1, carry: plate, handN: [30, -70] }]],
  cards: ['It was the most beautiful stew: partridges, and pheasants, and chickens, and hares, and rabbits, and one or two other things. Toad stuffed and stuffed, and kept asking for more.',
    'Then he said good-bye, took directions to the river, and set off again in the best possible spirits.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Barge-woman', scenes: S });
}
