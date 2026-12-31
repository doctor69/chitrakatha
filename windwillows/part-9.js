/* Part 9: The Carol-singers (chapter V, Dulce Domum, the end). Retold in simple words from Kenneth Grahame's text (1908). The carol is Grahame's own. */
{
const S = [];
const COURT = INSIDE.mole + 2200;
const statue = (x, fl, h, col = '#E8E2D6') => { c.fillStyle = shade(col, -.1); c.fillRect(x - 20, fl - 30, 40, 30); c.fillStyle = col; c.beginPath(); c.ellipse(x, fl - 30 - h*.4, 16, h*.4, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(x, fl - 30 - h*.85, 11, 0, TAU); c.fill(); };
const forecourt = (k, t) => room(t, COURT, { wall: 'earth', floor: 'sand', things: [F.door(380, '#3E6A4A'), (t, X, fl) => { c.fillStyle = '#E8D8A8'; c.font = 'italic 700 22px Lora, serif'; c.textAlign = 'center'; c.fillText('Mole End', X + 380, fl - 290); statue(X - 520, fl, 120); statue(X - 380, fl, 90, '#E2DCD2'); statue(X + 620, fl, 130, '#EAE4D8');
  c.fillStyle = '#5A8AA8'; c.beginPath(); c.ellipse(X + 160, fl + 60, 120, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#D8E0E8'; c.beginPath(); c.arc(X + 160, fl - 44, 16, 0, TAU); c.fill(); c.strokeStyle = '#8A8A92'; c.lineWidth = 3; c.beginPath(); c.moveTo(X + 160, fl + 60); c.lineTo(X + 160, fl - 28); c.stroke(); }] });
const home = (k, t) => room(t, INSIDE.mole, { wall: 'earth', floor: 'earth', fire: -380, things: [F.door(-800, '#3E6A4A'), F.shelves(400, 200), F.picture(80, 400, '#7A5A8A'), F.table(140, 300), F.bunk(640), F.lamp(160, 230)], glowAt: [[160, 250, 300, .6], [-380, 560, 300, .4]] });
const MICE = (x0, gap, o = {}) => [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i % 2 ? 'mouse2' : 'mouse', x0 + i*gap, { id: 'm' + i, dir: o.dir ?? 1, scarf: '#C8323A', y: GY + (i % 2)*10 + (o.dy || 0), ...(i === 0 ? { carry: carryLantern, handN: [28, -70] } : {}), ...(o.out ? { out: o.out(i) } : {}), do: o.do ? (k, t) => o.do(k, t, i) : (k, t) => ({ y: GY + (i % 2)*10 - Math.abs(Math.sin(t*5 + i))*4 }) }]);

/* the carol-singers */
stage(S, { at: INSIDE.mole, inside: true, fire: 1, set: home, light: ['night', 'night'], mood: 'merry', wide: 1100, near: 800,
  cast: [['rat', 260, { dir: -1, sit: 1, y: 690 }], ['mole', 20, { dir: 1, sit: 1, y: 690 }]],
  cards: ['Just as they sat down to supper, they heard small feet in the fore-court, and tiny voices: “Now, all in a line. Hold the lantern up, Tommy. Where’s young Bill?”',
    ['mole', 'It must be the field-mice! They go carol-singing at this time of year, and always come to Mole End last of all, and I used to give them hot drinks.'], ['rat', 'Let’s have a look at them!'] ] });
stage(S, { at: COURT, inside: true, set: forecourt, light: ['night', 'night'], mood: 'love', wide: 1300, near: 1300, sound: { bells: 0 },
  cast: [...MICE(-460, 82), ['rat', 400, { dir: -1 }], ['mole', 300, { dir: -1 }]],
  back: (k, t, X) => glow(X - 460, GY - 110, 170, 'rgba(255,214,130,.85)', .7),
  cards: ['By the light of a horn lantern, eight little field-mice stood in a half-circle, red comforters round their throats, paws in their pockets, feet jigging for warmth. Then, one, two, three! Up rose their shrill little voices.',
    { who: 'The field-mice', lang: 'en', text: 'Villagers all, this frosty tide,\nLet your doors swing open wide,\nThough wind may follow, and snow beside,\nYet draw us in by your fire to bide;\nJoy shall be yours in the morning!' },
    { who: 'The field-mice', lang: 'en', text: 'Here we stand in the cold and the sleet,\nBlowing fingers and stamping feet,\nCome from far away you to greet,\nYou by the fire and we in the street,\nBidding you joy in the morning!' },
    { who: 'The field-mice', lang: 'en', text: 'For ere one half of the night was gone,\nSudden a star has led us on,\nRaining bliss and benison,\nBliss tomorrow and more anon,\nJoy for every morning!' },
    { who: 'The field-mice', lang: 'en', text: 'Goodman Joseph toiled through the snow,\nSaw the star o’er a stable low;\nMary she might not further go,\nWelcome thatch, and litter below!\nJoy was hers in the morning!' },
    { who: 'The field-mice', lang: 'en', text: 'And then they heard the angels tell,\n“Who were the first to cry Nowell?\nAnimals all, as it befell,\nIn the stable where they did dwell!\nJoy shall be theirs in the morning!”' },
    { voice: '…ding… dong…', text: 'The voices ceased, and in the silence they heard distant bells ringing a joyful peal.' }] });
stage(S, { at: COURT, inside: true, set: forecourt, light: ['night', 'night'], mood: 'merry', wide: 1200, near: 900,
  cast: [...MICE(-460, 82), ['rat', 400, { dir: -1, joy: 1 }], ['mole', 300, { dir: -1 }]],
  back: (k, t, X) => glow(X - 460, GY - 110, 170, 'rgba(255,214,130,.85)', .7),
  cards: [['rat', 'Very well sung, boys! Come in, all of you, and warm yourselves by the fire!'], ['mole', 'O, Ratty! We’ve nothing to give them!'], ['rat', 'Leave that to me. You with the lantern! Are there any shops open at this hour?'],
    ['m0', 'Why, certainly, sir. At this time of year our shops keep open all hours.'], 'There was some muttering: “Fresh, mind! See you get Buggins’s, for I won’t have any other. Only the best.” Then a chink of coin, and off went the field-mouse with a big basket.'] });

/* the party */
stage(S, { at: INSIDE.mole, inside: true, fire: 1, set: home, light: ['night', 'night'], mood: 'merry', wide: 1200, near: 900,
  cast: [...MICE(-260, 60, { do: (k, t, i) => i === 0 ? { out: 0 } : { sit: 1, y: GY - 6, sad: 0, eyes: k > 2 && k < 3 && i % 3 === 0 ? 'shut' : 'open' } }).slice(1), ['rat', 340, { dir: -1, carry: mug, handN: [30, -80] }], ['mole', 200, { dir: -1 }]],
  back: (k, t, X) => { c.fillStyle = '#8A8A92'; c.fillRect(X - 400, GY - 50, 24, 40); },
  cards: ['The other field-mice sat in a row by the fire, legs swinging, toasting their chilblains till they tingled.',
    'The Rat warmed some old ale in a tin heater in the fire. Soon every field-mouse was sipping and coughing and laughing, and forgetting he had ever been cold.',
    ['mole', 'They act plays too! Last year they did one about a field-mouse captured by a Barbary corsair. Here, you were in it. Recite a bit!'],
    'The field-mouse got up, giggled, and stood quite tongue-tied. They were all still coaxing him when the door opened, and in came the field-mouse with the lantern, staggering under his basket.'] });
stage(S, { at: INSIDE.mole, inside: true, fire: 1, set: (k, t) => { home(k, t); F.supper(140, 260, ['pie', 'bread', 'cheese', 'jug'])(t, INSIDE.mole, 700); }, light: ['night', 'night'], mood: 'love', wide: 1200, near: 900,
  cast: [...MICE(-260, 60, { do: (k, t, i) => ({ sit: 1, y: GY - 6, joy: 1, carry: k > 1.4 && i > 3 ? basket : null }), out: i => 2.2 + i*.08 }), ['rat', 340, { dir: -1 }], ['mole', 200, { dir: -1, joy: .6 }]],
  cards: ['No more was said of play-acting once the basket was tumbled out on the table. Supper was soon ready, and as they ate, the mice gave the Mole all the local gossip.',
    'At last they clattered off, full of thanks and good wishes, their pockets stuffed with treats for the small brothers and sisters at home.'] });
stage(S, { at: INSIDE.mole, inside: true, fire: 1, light: ['night', 'night'], mood: 'love', wide: 1100, near: 800,
  set: (k, t) => room(t, INSIDE.mole, { wall: 'earth', floor: 'earth', fire: -380, things: [F.door(-800, '#3E6A4A'), F.picture(80, 400, '#7A5A8A'), F.bunk(320), F.lamp(160, 230)], glowAt: [[-380, 560, 300, .5]] }),
  cast: [['rat', 320, { dir: -1, draw: (x, y, t) => { c.save(); c.translate(x + 100, y - 196); c.rotate(-1.5); act('ratGown', 0, 0, { noShadow: true, eyes: 'shut', s: .8 }); c.restore(); }, in: .6 }], ['mole', 100, { dir: -1, do: (k) => ({ sit: k > 1 ? 1 : 0, y: k > 1 ? 690 : GY }) }]],
  cards: [['rat', 'Mole, old chap, I’m ready to drop.'], 'Then he climbed into his bunk, and slumber gathered him at once, as a swathe of barley is folded into the arms of the reaping machine.',
    'The Mole looked round his old room, mellow in the firelight. He saw how plain and simple it was, and how much it meant to him.',
    'He would not give up the upper world and its splendid spaces. But it was good to have this place to come back to, all his own, and always glad to see him.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Carol-singers', scenes: S });
}
