/* Part 4: The Motor-car (chapter II, The Open Road, the second half). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const camp = (k, t, X) => { caravan(X - 220, GY + 6, t, {}); horse(X + 420, GY - 20, .8, t, { graze: true, dir: -1 }); };
const milk = () => { c.fillStyle = '#E8E0CC'; c.fillRect(-7, -4, 14, 22); c.fillStyle = '#C8C0B0'; c.fillRect(-8, -6, 16, 4); };

/* the morning after */
stage(S, { at: CAMP, light: ['dawn', 'day'], mood: 'calm', wide: 1000, near: 760, back: (k, t, X) => { camp(k, t, X); fire(X + 60, GY + 30, 50, 40, t, 1); },
  cast: [['rat', 140, { dir: -1, kneel: .6, handN: [34, -40] }], ['mole', 300, { dir: -1, move: [[1, 2.2, 700]], carry: carryBasket(false), handN: [20, -70] }], ['toad', -40, { dir: 1, in: 2.6, do: (k, t) => ({ eyes: k < 3 ? 'shut' : 'open', nod: Math.sin(t)*.1, joy: 1 }) }]],
  cards: [{ wait: 1 }, 'Next morning no shaking could rouse the Toad. So the Rat saw to the horse, lit the fire and washed the plates,', 'while the Mole trudged to a far-off village for milk and eggs and the things Toad had forgotten.', 'When all the work was done, Toad appeared, fresh and cheerful, saying what a pleasant, easy life it was.'] });
stage(S, { at: CAMP + 1800, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => camp(k, t, X),
  cast: [['toad', -60, { dir: 1, sad: .6, move: [[1, 1.6, -200], [1.6, 2.2, -60]], do: (k) => k > 1 && k < 1.6 ? { dir: -1 } : {} }], ['rat', 160, { dir: -1, mad: .4 }], ['mole', 260, { dir: -1 }]],
  cards: ['The next morning the Rat and the Mole made Toad do his share of the work.', 'After that, Toad was not so delighted with the simple life. He even tried to sneak back into his bunk, but was hauled out by force.'] });

/* the high road, and the motor-car */
S.push({ beats: true, light: ['day', 'day'], mood: 'calm', cam: [[0, CRASH - 700, 520, 1300], [2, CRASH - 300, 520, 1300], [3, CRASH - 150, 520, 1500]],
  cards: [{ text: 'They were strolling along the high road, the Mole chatting to the horse, who felt left out of things.' }, { text: 'Toad and the Rat walked behind, talking. At least, Toad was talking.' }, { text: 'Far behind they heard a faint hum, like a distant bee, and saw a small cloud of dust coming towards them at incredible speed.' }],
  bank(k, t){ const u = seg(k, 0, 3), x = lerp(CRASH - 800, CRASH - 300, u); caravan(x, GY + 6, t, { speed: 1 }); horse(x + 270, GY, .9, t, { walk: 1, harness: true, ph: x/18 }); act('mole', x + 360, GY + 14, { dir: -1, walk: 1, ph: x/12, talk: true }); act('toad', x - 190, GY + 12, { dir: 1, walk: 1, ph: x/12, talk: true }); act('rat', x - 280, GY + 12, { dir: 1, walk: 1, ph: x/12 + 1 });
    if(k > 2) dustCloud(lerp(CRASH - 2600, CRASH - 1500, seg(k, 2, 3)), GY - 20, t, seg(k, 2, 2.5), 1.4); } });
S.push({ beats: true, light: ['day', 'day'], mood: 'tense', sound: { wheels: .7 }, cam: [[0, CRASH - 200, 520, 1500], [1.6, CRASH - 100, 540, 1300], [3, CRASH - 100, 560, 1200]],
  cards: [{ voice: 'Poop-poop!', text: 'From out the dust came a faint cry, like an uneasy animal in pain.' }, { text: 'In an instant, with a blast of wind and a whirl of sound, a magnificent motor-car flung itself past them, all plate glass and rich leather.' }, { text: 'Then it dwindled to a speck, and became a droning bee once more.' }],
  bank(k, t){ const x = CRASH - 300, cx = lerp(CRASH - 1300, CRASH + 1400, seg(k, .3, 2.6)), wr = seg(k, 1.2, 1.8); caravan(x - wr*40, GY + 6 + wr*30, t, { wreck: wr }); horse(x + 270 - wr*60, GY, .9, t, { rear: Math.sin(seg(k, 1.1, 2.2)*Math.PI), harness: true, walk: k < 1 ? 1 : 0 });
    act('mole', x + 380, GY + 14, { dir: -1, mad: .3, handN: [30, -120] }); act('toad', x - 190, GY + 12, { dir: -1 }); act('rat', x - 290, GY + 12, { dir: -1, mad: .4 });
    car(cx, GY + 30, t, { speed: 2, crew: [['chauffeur', 0, { dir: 1 }], ['motorist', -100, { dir: 1 }]] }); dustCloud(cx - 200, GY, t, k > .6 ? 1 - seg(k, 2, 3) : 0, 2); } });
const wreck = (k, t, X) => { c.fillStyle = 'rgba(90,70,40,.35)'; c.beginPath(); c.ellipse(X - 430, GY + 40, 240, 26, 0, 0, TAU); c.fill(); caravan(X - 440, GY + 30, t, { wreck: 1, s: .8 }); }; // in the ditch
stage(S, { at: CRASH - 200, light: ['day', 'day'], mood: 'sorrow', wide: 1000, near: 760, back: (k, t, X) => { wreck(k, t, X); birdcage(X - 230, GY + 50, 1, t); horse(X + 420, GY, .85, t, { dir: -1, harness: true }); },
  cast: [['rat', -100, { dir: 1, mad: 1, do: (k, t) => k > .9 && k < 2 ? { handN: [30, -150 + Math.sin(t*8)*14], walk: .4, ph: t*6 } : {} }], ['toad', 120, { dir: 1, sit: 1, y: GY + 20 }], ['mole', 300, { dir: -1, handN: [36, -110] }]],
  cards: ['The old grey horse had reared and backed, and the cart went over into the ditch with a heart-rending crash.',
    'There it lay, their pride and joy, a wreck: windows smashed, axles bent, a wheel off, sardine-tins everywhere, and the bird sobbing to be let out.',
    ['rat', 'You villains! You scoundrels, you highwaymen, you… you… road-hogs! I’ll have the law on you! I’ll take you through all the Courts!'],
    'And the Toad? He sat in the middle of the road, staring after the motor-car with a happy, faraway look.', { voice: 'Poop-poop!', text: 'murmured the Toad, now and then.' }] });
stage(S, { at: CRASH - 200, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => { wreck(k, t, X); horse(X + 420, GY, .85, t, { dir: -1, harness: true }); },
  cast: [['rat', -100, { dir: 1, sad: .4 }], ['toad', 120, { dir: 1, sit: 1, y: GY + 20, joy: 1, do: (k, t) => ({ handN: [40, -110 + Math.sin(t*2)*10], eyes: k > 1.5 && k < 2 ? 'shut' : 'open' }) }], ['mole', 300, { dir: -1, mad: .4 }]],
  cards: [['toad', 'Glorious, stirring sight! The poetry of motion! The real way to travel! The only way to travel! Here today, in next week tomorrow! Villages skipped, towns and cities jumped! O bliss! O poop-poop! O my! O my!'],
    ['mole', 'O stop being an ass, Toad!'], ['toad', 'And to think I never knew! All those wasted years! What dust-clouds shall spring up behind me as I speed on my reckless way! Horrid little carts. Common carts. Canary-coloured carts!'],
    ['mole', 'What are we to do with him?'], ['rat', 'Nothing at all. I know him of old. He is possessed. He’s got a new craze, and he’ll be useless for days. Let’s see about the cart.'] ] });

/* the long walk to the town */
S.push({ beats: true, light: ['day', 'gold'], mood: 'calm', cam: [[0, CRASH + 300, 520, 1200], [4, LITTLETOWN - 400, 520, 1200]],
  cards: [{ text: 'The cart could not be mended. The Rat led the horse, carrying the bird-cage in his other hand.' }, { who: 'Rat', text: 'It’s six miles to the town. Toad! When we get there, you must complain at the police-station about that motor-car, and find someone to mend the cart.', at: [0, 0], id: 'r' },
    { who: 'Toad', text: 'Police-station! Complaint! Me complain of that beautiful, that heavenly vision! Mend the cart! I’ve done with carts for ever.', at: [0, 0], id: 't' }, { who: 'Toad', text: 'O, Ratty! You can’t think how grateful I am. If you hadn’t come, I might never have seen that swan, that sunbeam, that thunderbolt!', at: [0, 0], id: 't' }],
  bank(k, t){ const x = lerp(CRASH + 100, LITTLETOWN - 500, clamp(k/4)); horse(x + 140, GY, .85, t, { walk: 1, ph: x/18 }); act('rat', x + 40, GY + 12, { dir: 1, walk: 1, ph: x/12, carry: carryCage, handN: [28, -86], talk: talking(k, [1]) }); act('mole', x - 70, GY + 12, { dir: 1, walk: 1, ph: x/12 + 1, sad: .3 });
    act('toad', x - 260, GY + 12, { dir: 1, walk: .6, ph: x/14, joy: 1, eyes: k < 1.5 ? 'shut' : 'open', talk: talking(k, [2, 3]) }); this.cards.forEach(d => { if(d.id) d.at = d.id === 'r' ? [x + 70, GY - 120] : [x - 230, GY - 130]; }); } });
stage(S, { at: LITTLETOWN, light: ['gold', 'gold'], mood: 'calm', wide: 1100, near: 800,
  cast: [['rat', 120, { dir: -1, carry: coins, handN: [30, -70] }], ['porter', 220, { dir: -1 }], ['toad', -120, { dir: 1, sit: 1, y: GY - 10, joy: 1, eyes: 'shut' }], ['mole', 20, { dir: 1 }]],
  back: (k, t, X) => { c.fillStyle = '#8A6A4A'; c.fillRect(X - 200, GY - 60, 160, 12); c.fillRect(X - 196, GY - 48, 8, 48); c.fillRect(X - 52, GY - 48, 8, 48); },
  cards: ['At the town they left Toad in the station waiting-room, and paid a porter twopence to watch him.', 'They left the horse at an inn, arranged for the cart to be mended, and took a slow train home.'] });
S.push({ beats: true, light: ['dusk', 'dusk'], mood: 'calm', sound: { wheels: .5 }, cam: [[0, STATION + 900, 520, 1500], [2, STATION + 300, 520, 1500]],
  cards: [{ text: 'All the way, Toad sat in the carriage like a sleep-walker, murmuring to himself.' }, { voice: 'Poop-poop!', text: '' }],
  bank(k, t){ engine(lerp(STATION + 1800, STATION - 200, seg(k, 0, 2)), 662, t, { speed: .6, dir: -1 }); const tx = lerp(STATION + 1800, STATION - 200, seg(k, 0, 2)) + 470; c.fillStyle = '#6A3A3A'; c.fillRect(tx - 120, 520, 240, 130); c.fillStyle = '#F6E4A8'; for(const wx of [-80, 0, 80]) c.fillRect(tx + wx - 26, 540, 52, 40); act('toad', tx, 600, { s: .5, dir: -1, joy: 1, eyes: 'shut' }); c.fillStyle = '#2A2A2E'; for(const d of [-80, 80]){ c.beginPath(); c.arc(tx + d, 652, 14, 0, TAU); c.fill(); } } });
stage(S, { at: TOADHALL, light: ['night', 'night'], mood: 'calm', wide: 1200, near: 900,
  back: (k, t, X) => { glow(X, 560, 120, 'rgba(255,214,130,.8)', .7); },
  cast: [['housekeeper', 0, { dir: -1, handN: [30, -90] }], ['toad', -110, { dir: 1, joy: 1, eyes: 'shut', move: [[1, 2, -10]], out: 2 }], ['rat', -260, { dir: 1 }], ['mole', -360, { dir: 1 }]],
  cards: ['They led the dreaming Toad to his door, and told his housekeeper to feed him and put him to bed.', 'Then they sculled home, and late at night sat down to supper in their own cosy parlour, to the Rat’s great joy.'] });

/* the news */
stage(S, { at: RATHOLE - 300, light: ['gold', 'dusk'], mood: 'merry', wide: 1000, near: 760,
  cast: [['mole', -120, { dir: 1, sit: 1 }], ['rat', 160, { dir: -1, move: [[0, 1, 60]], joy: .6 }]],
  cards: ['The next evening the Mole was sitting on the bank when the Rat came strolling along.', ['rat', 'Heard the news? There’s nothing else being talked about, all along the river bank.'],
    ['rat', 'Toad went up to Town by an early train this morning. And he has ordered a large and very expensive motor-car.'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Motor-car', scenes: S });
}
