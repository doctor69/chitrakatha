/* Part 6: Mr. Badger (chapter III, the end, and chapter IV, the beginning). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const gloom = a => { flat(); c.fillStyle = `rgba(20,16,30,${a})`; c.fillRect(0, 0, W, H); land(); };
const snowing = (k, t) => { gloom(.26); fallers(t, 'snow', .9); };
/* the dell, with the door-scraper, the mat and the green door dug out of the snow bank */
const dell = (X, k, dig) => { c.fillStyle = '#F2F4F8'; for(const [dx, w, h] of [[-420, 220, 90], [-120, 260, 150], [260, 300, 210], [560, 200, 110]]){ c.beginPath(); c.ellipse(X + dx, GY, w, h, 0, Math.PI, 0); c.fill(); }
  if(dig > 0){ const a = clamp(dig); c.fillStyle = '#2A3A2E'; c.fillRect(X + 210, GY - 200*a, 110, 200*a); c.fillStyle = '#2E5A3E'; c.fillRect(X + 216, GY - 196*a, 98, 196*a); if(a > .9){ c.fillStyle = '#C8A04A'; c.fillRect(X + 236, GY - 150, 56, 18); c.fillStyle = '#2A2A2A'; c.font = '600 9px Lora, serif'; c.textAlign = 'center'; c.fillText('MR. BADGER', X + 264, GY - 137); c.strokeStyle = '#4A4A4E'; c.lineWidth = 3; c.beginPath(); c.moveTo(X + 330, GY - 170); c.lineTo(X + 330, GY - 110); c.stroke(); c.fillStyle = '#4A4A4E'; c.beginPath(); c.arc(X + 330, GY - 106, 6, 0, TAU); c.fill(); } } };
const scraper = (x) => { c.fillStyle = '#3A3A3E'; c.fillRect(x - 24, GY - 22, 48, 6); c.fillRect(x - 24, GY - 22, 6, 22); c.fillRect(x + 18, GY - 22, 6, 22); };
const mat = (x) => { c.fillStyle = '#8A6A3A'; c.fillRect(x - 46, GY - 8, 92, 12); c.strokeStyle = 'rgba(60,40,20,.5)'; c.lineWidth = 1; for(let i=0;i<9;i++){ c.beginPath(); c.moveTo(x - 42 + i*10, GY - 8); c.lineTo(x - 42 + i*10, GY + 4); c.stroke(); } };
const kitchen = (k, t) => room(t, INSIDE.badger, { wall: 'brick', floor: 'tiles', fire: -500, fireKind: 'big', beams: true, things: [F.hams(-260, 10), F.dresser(600), F.table(120, 520, false), F.rug(-300, 500, '#8A4A2A')], glowAt: [[-500, 520, 420, .5]] });
const supperTable = (k, t) => { kitchen(k, t); F.supper(120, 460, ['pie', 'bread', 'cheese', 'jug', 'pie'])(t, INSIDE.badger, 700); };

/* lost in the snow */
stage(S, { at: BEECH + 900, light: ['storm', 'night'], mood: 'tense', season: ['bare', 'bare'], snow: .9, wide: 1100, near: 820, front: snowing,
  cast: [['ratArmed', -200, { dir: 1, move: [[0, 3, 260]], carry: cudgel, handN: [30, -60] }], ['mole', -320, { dir: 1, move: [[0, 3, 140]] }]],
  cards: ['The snow hid every path under a gleaming carpet of faery. Soon they were lost, and every tree looked like every other.', ['mole', 'I’m wet through. I can’t go much further.'], ['ratArmed', 'We can’t stop here, or we’ll freeze. We must find a hole with a dry floor.'] ] });
stage(S, { at: DELL, light: ['night', 'night'], mood: 'calm', season: ['bare', 'bare'], snow: 1, wide: 1100, near: 820, front: snowing, back: (k, t, X) => { dell(X, k, 0); if(k > 1.5) scraper(X + 40); },
  cast: [['mole', -60, { dir: 1, do: (k) => k > .6 && k < 1.5 ? { sit: 1, sad: 1, handN: [20, -30] } : {} }], ['ratArmed', -260, { dir: 1, move: [[1.5, 2.3, 20]], do: (k) => k > 2.3 ? { kneel: 1, handN: [40, -20 + Math.sin(k*20)*10] } : {} }]],
  cards: ['In a little dell full of snowy hummocks, the Mole tripped and fell with a squeal.', ['mole', 'O my poor shin! I’ve cut it on something sharp.'], ['ratArmed', 'That clean cut was made by the edge of something metal.'],
    'The Rat dug in the snow, then danced a jig round what he found.', ['ratArmed', 'Hooray-oo-ray! Hooray-oo-ray-oo-ray!'], ['mole', 'Well, it’s a door-scraper. Why dance jigs round a door-scraper?'] ] });
stage(S, { at: DELL, light: ['night', 'night'], mood: 'merry', season: ['bare', 'bare'], snow: 1, wide: 1100, near: 820, front: snowing, back: (k, t, X) => { dell(X, k, seg(k, 3, 4)); scraper(X + 40); if(k > 1) mat(X + 140); },
  cast: [['mole', -60, { dir: 1, sit: 1 }], ['ratArmed', 140, { dir: 1, do: (k) => k < 3.6 ? { kneel: 1, handN: [40, -20 + Math.sin(k*30)*10] } : { dir: -1 } }]],
  cards: [['ratArmed', 'O, you dull-witted animal! Don’t argue. Dig!'], 'Soon a shabby door-mat lay in the snow.', ['mole', 'Another piece of rubbish. Can we eat a door-mat? Or sleep under one?'], ['ratArmed', 'Doesn’t this door-mat tell you anything? Dig, if you want to sleep warm tonight!'],
    'At last, in the side of the snow bank, stood a solid little door painted dark green, with an iron bell-pull, and a brass plate that read: MR. BADGER.',
    ['mole', 'Rat! You’re a wonder! You argued it all out, step by step, from the moment I cut my shin!'] ] });
stage(S, { at: DELL, light: ['night', 'night'], mood: 'calm', season: ['bare', 'bare'], snow: 1, wide: 1000, near: 760, front: snowing, back: (k, t, X) => { dell(X, k, 1); scraper(X + 40); mat(X + 140); },
  cast: [['ratArmed', 180, { dir: 1, do: (k) => k < 1.2 ? { kneel: 1, handN: [40, -40] } : {} }], ['mole', 300, { dir: 1, do: (k, t) => k > 1 && k < 2.2 ? { y: GY - 60 - Math.abs(Math.sin(t*4))*16, handN: [30, -140] } : {} }]],
  cards: [['ratArmed', 'Hang on to that bell-pull and ring hard, while I hammer!'], { voice: '…ding… dong…', text: 'The Mole swung on the bell-pull, feet off the ground. Far away a deep bell answered.' },
    'At last came slow, shuffling footsteps, like someone in slippers too large for him and down at heel.'] });

/* Mr. Badger */
stage(S, { at: DELL, light: ['night', 'night'], mood: 'love', season: ['bare', 'bare'], snow: 1, wide: 1000, near: 740, front: snowing, back: (k, t, X) => { dell(X, k, 1); c.fillStyle = 'rgba(255,214,140,.9)'; c.fillRect(X + 216, GY - 196, 98, 196); },
  cast: [['badgerGown', 264, { dir: -1, handN: [30, -90], z: 1 }], ['ratArmed', 80, { dir: 1 }], ['mole', -40, { dir: 1 }]],
  cards: ['The door opened a few inches, showing a long snout and a pair of sleepy, blinking eyes.', ['badgerGown', 'Now, the very next time this happens, I shall be exceedingly angry. Who is it, on such a night?'],
    ['ratArmed', 'O, Badger, let us in, please. It’s Rat, and my friend Mole, and we’re lost in the snow.'], ['badgerGown', 'What, Ratty, my dear little man! Come in, both of you, at once. You must be perished!'] ] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: kitchen, light: ['night', 'night'], mood: 'love', wide: 1300, near: 900,
  cast: [['badgerGown', 360, { dir: -1, move: [[0, 1, 200]] }], ['ratArmed', 600, { dir: -1, move: [[0, 1, 20]] }], ['mole', 700, { dir: -1, move: [[0, 1, -120]], do: (k) => ({ joy: seg(k, .8, 1.4) }) }]],
  cards: ['In his long dressing-gown, carrying a candle, the Badger led them down a gloomy passage, and into all the glow and warmth of a big fire-lit kitchen.',
    'A log fire blazed on the wide hearth. A long table stood in the middle, a dresser grinned with spotless plates, and from the rafters hung hams, herbs, onions and baskets of eggs.',
    'It was a place where heroes could feast after victory, and tired harvesters keep their Harvest Home with song.'] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: supperTable, light: ['night', 'night'], mood: 'merry', wide: 1100, near: 800,
  cast: [['badger', 120, { dir: 1, sit: 1, y: 690 }], ['ratGown', -110, { dir: 1, sit: 1, y: 690 }], ['moleGown', 350, { dir: -1, sit: 1, y: 690 }]],
  cards: ['The kind Badger gave them dressing-gowns and slippers, and mended the Mole’s shin with sticking-plaster. Then came supper.', 'For a long time nobody talked. The Badger didn’t mind talk with the mouth full, or elbows on the table.',
    'He nodded gravely as they told their story, and never once said “I told you so”. The Mole began to feel very friendly towards him.'] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: kitchen, light: ['night', 'night'], mood: 'tense', wide: 1100, near: 800,
  cast: [['badger', 120, { dir: 1, sit: 1, y: 690 }], ['ratGown', -110, { dir: 1, sit: 1, y: 690 }], ['moleGown', 350, { dir: -1, sit: 1, y: 690 }]],
  cards: [['badger', 'Now then, tell me the news from your part of the world. How’s old Toad going on?'], ['ratGown', 'O, from bad to worse. Another smash-up only last week. He will drive himself, and he’s hopelessly bad at it.'],
    ['moleGown', 'How many has he had?'], ['ratGown', 'Smashes, or machines? It’s the same thing with Toad. This is the seventh. His coach-house is piled to the roof with bits of motor-cars.'],
    ['ratGown', 'He’s been in hospital three times, and the fines are awful. Sooner or later he’ll be killed, or ruined.'],
    ['badger', 'I can do nothing in winter. But once the year has turned, we’ll take Toad in hand. We’ll make him be a sensible Toad.'] ] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: kitchen, light: ['night', 'night'], mood: 'calm', wide: 1100, near: 800,
  cast: [['badger', 120, { dir: 1, sit: 1, y: 690 }], ['ratGown', -110, { dir: 1, sit: 1, y: 690, eyes: 'shut' }], ['moleGown', 350, { dir: -1, sit: 1, y: 690 }]],
  cards: ['The Rat nodded by the fire. But the Mole, born underground, felt wide awake and at home.', ['badger', 'Time for bed. And take your time tomorrow. Breakfast at any hour you please!'] ] });
stage(S, { at: INSIDE.badger + 1600, inside: true, set: (k, t) => room(t, INSIDE.badger + 1600, { wall: 'earth', floor: 'earth', things: [F.bed(-180, 240), F.bed(180, 240), (t, X, fl) => { const R = rng(4); for(let i=0;i<40;i++){ c.fillStyle = ['#C8402E', '#E8C050', '#A88A5A', '#8A5A3A', '#D8A040'][i % 5]; c.beginPath(); c.arc(X - 700 + R()*260, fl - 10 - R()*120, 12 + R()*8, 0, TAU); c.fill(); c.beginPath(); c.arc(X + 460 + R()*260, fl - 10 - R()*120, 12 + R()*8, 0, TAU); c.fill(); } }], glowAt: [[0, 420, 260, .4]] }), light: ['night', 'night'], mood: 'love', wide: 1000, near: 760,
  cast: [['badgerGown', 420, { dir: -1, out: 1.4 }], ['ratGown', -180, { dir: 1, lie: 1, draw: (x, y, t, o) => lying('ratGown', x - 110, y - 118, {}) }], ['moleGown', 180, { dir: -1, draw: (x, y, t, o) => lying('moleGown', x - 110, y - 118, {}) }]],
  cards: ['Their room was half bedroom and half store, piled with apples, potatoes, nuts and jars of honey.', 'Two little white beds smelt of lavender, and the friends tumbled in between the sheets in great joy and contentment.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Mr. Badger', scenes: S });
}
