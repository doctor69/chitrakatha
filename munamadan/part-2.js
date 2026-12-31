/* Part 2: The road to Lhasa. "मदन भोट जान्छन्", pages 6-11, with the long passage on the journey that Devkota added in 2016 BS (printed as footnotes in this edition).
   Retold in simple words from Laxmi Prasad Devkota's Nepali. */
{
const S = [];
const doko = (x, y, s = 1) => { c.save(); c.translate(x - 18*s, y - 128*s); c.scale(s, s); c.fillStyle = '#B88A4E'; c.beginPath(); c.moveTo(-22, -40); c.lineTo(22, -40); c.lineTo(12, 30); c.lineTo(-12, 30); c.fill(); c.strokeStyle = 'rgba(90,60,30,.5)'; c.lineWidth = 1.4; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(-20 + i*2, -32 + i*10); c.lineTo(20 - i*2, -32 + i*10); c.stroke(); } c.fillStyle = '#E8DCC4'; c.beginPath(); c.ellipse(0, -42, 24, 9, 0, 0, TAU); c.fill(); c.restore(); };
/* the caravan walks east along the road: a line of travellers, porters and yaks, its middle at mid(k) */
const caravan = (k, t, x, y, n = 5, o = {}) => { const kinds = o.kinds || ['madanTravel', 'sahu', 'friend', 'neighbour2', 'friend']; for(let i=0;i<n;i++){ const px = x - i*120, kind = kinds[i % kinds.length]; if(i > 1 && !o.noLoads) doko(px - 10, y, .9); act(kind, px, y + (i % 2)*6, { walk: o.still ? 0 : 1, ph: px/14, t, s: 1, ...(o.cold && i ? { crown: 'fur', noScarf: true } : {}), ...(i === 0 ? o.lead || {} : {}) }); } };
const along = (k, a, b, x0, x1) => lerp(x0, x1, clamp((k - a)/(b - a)));

/* hills and thorns */
S.push({ poem: [187, 200], beats: true, light: ['day', 'day'], mood: 'calm', cards: [{ wait: 1.6 }, { text: 'Hills and thorns, steep climbs and steep drops, a thousand streams to cross: the road to Bhot was stone and earth, bare and lonely.' }, { text: 'Madan walked with the merchant and the porters, past red rhododendron woods and terraced fields, deeper into the mountains every day.' }],
  cam: [[0, 3500, 420, 1700], [1, 3600, 450, 1500], [2, 4100, 460, 1400], [3, 4400, 470, 1400]],
  bank(k, t){ caravan(k, t, along(k, .5, 3.4, 3300, 4520), 704); } });
S.push({ poem: [232, 242], beats: true, light: ['day', 'day'], mood: 'tense', cards: [{ text: 'They crossed roaring rivers on bridges of rope that swung under every step.' }, { text: 'Now and then, between the hard places, there were treasures on the way: forests that bloomed like the gardens of the gods, and wild flowers like wonders.' }],
  cam: [[0, BRIDGE, 470, 1300], [1, BRIDGE + 80, 480, 1200], [2, BRIDGE + 200, 470, 1500]],
  bank(k, t){ const x = along(k, 0, 1.6, BRIDGE - 200, BRIDGE + 300); for(let i=0;i<4;i++){ const px = x - i*110, q = clamp((px - (BRIDGE - 260))/520), sag = 4*q*(1 - q)*70; if(px > BRIDGE - 260 && px < BRIDGE + 260){ act(['madanTravel', 'sahu', 'friend', 'neighbour2'][i], px, 616 + sag, { walk: 1, ph: px/14, t, noShadow: true }); } else act(['madanTravel', 'sahu', 'friend', 'neighbour2'][i], px, 620, { walk: 1, ph: px/14, t }); } } });

/* the Sherpa village */
stage(S, { poem: [242, 254], at: SHERPA, light: ['day', 'gold'], mood: 'merry', wide: 1300, near: 1050,
  cast: [['sherpa', -160, { id: 's1', walk: 1, do: (k, t) => ({ ph: t*6, handN: [30, -120 + Math.sin(t*6)*8] }) }], ['bhoteni', -80, { id: 's2', do: (k, t) => ({ ph: t*6, walk: .6, handN: [30, -118 + Math.sin(t*6 + 1)*8] }) }], ['sherpa', 0, { id: 's3', hatCol: '#3E7AD0', do: (k, t) => ({ ph: t*6 + 2, walk: .6 }) }], ['bhoteni', 80, { id: 's4', cloth: '#8A3A4E', do: (k, t) => ({ ph: t*6 + 3, walk: .6 }) }], ['madanTravel', 270, { id: 'madan', dir: -1 }]],
  cards: ['High up, in a Sherpa village among the clouds, the thunder was below them, the rainbow was below them, and the sun shone above.',
    'People danced the syabru with their arms around each other’s waists, feet stepping to the flute, so lightly that they would shame the dancers of heaven.',
    ['madan', 'What life there is here! Among all the peoples of the world, what do we Nepalis lack?'],
    ['madan', 'A brave people who live with the Himalaya, simple and hard-working. One day the whole world will know Nepal for its courage.'] ] });

/* the forest of wonders */
S.push({ poem: [254, 278], beats: true, light: ['gold', 'gold'], mood: 'love', cards: [{ text: 'Waterfalls fell in nine streams, and their cool spray hung in the air. No water in the world tasted sweeter. No words could sing how rich this land was.' }, { text: 'In the twilight woods there were strange animals. A tiger, the mount of Kali, huffed nearby while deer grazed. Birds sang brighter than any song of the city.' }, { text: 'A young deer leapt, soft and shining, full of the joy of being young. Madan’s heart was moved.' }],
  cam: [[0, 6200, 450, 1300], [1, 6250, 460, 1200], [2, 6150, 470, 1100], [3, 6150, 470, 1100]],
  set(k, t){ const fx = 6420; c.fillStyle = '#8E8A8E'; c.beginPath(); c.moveTo(fx - 160, 700); c.lineTo(fx - 120, 470); c.lineTo(fx - 60, 440); c.lineTo(fx + 90, 450); c.lineTo(fx + 150, 520); c.lineTo(fx + 190, 700); c.fill(); c.fillStyle = '#6E6A72'; c.beginPath(); c.moveTo(fx + 80, 450); c.lineTo(fx + 150, 520); c.lineTo(fx + 190, 700); c.lineTo(fx + 90, 700); c.fill(); c.fillStyle = '#5E9A5A'; for(let i=0;i<8;i++){ c.beginPath(); c.ellipse(fx - 130 + i*40, 450 + (i % 3)*8, 26, 14, 0, 0, TAU); c.fill(); } c.fillStyle = 'rgba(255,255,255,.8)'; for(let i=0;i<9;i++){ const y0 = 470 + (i % 3)*6; c.fillRect(fx - 60 + i*14, y0, 8, 220 - (i % 3)*10); } for(let i=0;i<30;i++){ const R = rng(i + 40), q = (t*.6 + R()) % 1; c.fillStyle = `rgba(230,245,255,${(1 - q)*.7})`; c.beginPath(); c.arc(fx - 40 + R()*120, 690 - q*50, 2 + R()*3, 0, TAU); c.fill(); } },
  bank(k, t){ deer(6060 + Math.sin(t)*6, 712, .9, t, { dir: 1 }); deer(5920 + clamp(k - 2)*200, 716 - Math.abs(Math.sin(t*3))*30*clamp(k - 2), .6, t, { dir: 1, run: clamp(k - 2) }); act('madanTravel', 6300, 706, { dir: -1, t, nod: -.1 }); if(k > 1) cat(5760, 700, .8, t, { tiger: true, dir: 1 }); for(let i=0;i<5;i++) bird(5900 + i*90 + Math.sin(t + i)*20, 520 + Math.sin(t*2 + i)*12, .5, t, ['#E8546A', '#3E8AD0', '#F2C43A', '#3E9A5A', '#E8862E'][i], { fly: true }); } });

/* the Himalaya */
S.push({ poem: [278, 317], beats: true, light: ['dawn', 'day'], mood: 'heaven', peaks: 1, cards: [{ text: 'Then Madan climbed toward the Himalaya, the king of mountains, the crown of the earth, which carries heaven on its shoulders.' }, { text: 'At dawn, Sagarmatha caught the first light of day and burned like a hundred thousand golden lamps.' }, { text: 'It rules alone over its white empire, quiet and still. People say Shiva and Uma live on its top.' }, { text: 'From its snows run the Ganga and many streams, like tears of kindness falling from the eyes of a hermit.' }],
  cam: [[0, SAGAR - 500, 250, 2400], [1, SAGAR, 200, 2600], [2, SAGAR, 260, 2200], [3, SAGAR - 200, 380, 1700], [4, SAGAR - 600, 460, 1400]],
  bank(k, t){ caravan(k, t, along(k, 2.5, 4.4, SAGAR - 900, SAGAR - 350), 704, 4, { cold: true }); } });

stage(S, { poem: [317, 327], at: PASS, light: ['winter', 'winter'], mood: 'sorrow', wide: 1300, near: 1100, over: (k, t) => fallers(t, 'snow', .8),
  cast: [['madanTravel', 40, { id: 'madan', crown: 'fur', noScarf: true, vest: '#6A3E2E', walk: 0, do: (k, t) => ({ handN: [16, -120], handF: [10, -118], nod: .15 }) }], ['sahu', -140, { crown: 'fur', noScarf: true }], ['friend', 200, { crown: 'fur', noScarf: true, dir: -1 }]],
  cards: ['On the pass the earth was bare and thin. For six months a year it lies under a quilt of snow. Thick fog, piled snow, and the poison flower blooming in it.',
    'The wind was sharp as teeth and gnawed at them in the evening. The thin air made their chests heave. Cold burned the soles of their feet.',
    'They pulled their hands and feet to the fire. Their teeth chattered. The pots would not boil up here, and the rice stayed hard.',
    'A Bhote coat and a fur cap saved Madan. Dried meat, butter tea and yak’s milk kept him going. There was no wood to burn, and little to eat or drink.'] });

/* the plateau, and Lhasa at last */
S.push({ poem: [327, 339], beats: true, light: ['day', 'gold'], mood: 'calm', cards: [{ text: 'Carefully the Nepali merchant’s caravan crossed the high plateau. Madan walked on, step by hard step.' }, { text: 'After a month on the road, they came near Lhasa.' }],
  cam: [[0, PLATEAU - 300, 470, 1600], [1, PLATEAU + 200, 470, 1500], [2, PLATEAU + 500, 460, 1600]],
  bank(k, t){ const x = along(k, 0, 2, PLATEAU - 500, PLATEAU + 700); yak(x + 140, 704, .7, t, { walk: true, load: '#C8483A' }); caravan(k, t, x, 708, 4, { cold: true, noLoads: true }); yak(x - 520, 706, .7, t, { walk: true, load: '#3E7AD0' }); } });

S.push({ poem: [200, 218], beats: true, light: ['gold', 'dusk'], mood: 'heaven', lightBy: 4, cards: [{ text: 'At last, in the evening, a great golden roof shone. Below the Potala, beside the plain, Lhasa smiled.' }, { text: 'The palace of the Dalai Lama stood like a mountain touching the sky, with golden roofs. Inside were curtains of yak hair and a Buddha cast in gold.' }, { text: 'There was the Kyichu river, the circle road of Lingkhor, the Amban’s palace, and Yuthok Sampa, that fine bridge. Lhasa sparkled.' }, { text: 'Shaven lamas turned their prayer beads and walked slowly, saying “Om mani padme!” People bowed their heads for blessings, and the purses of the temples grew fat.' }, { text: 'A new town, a new place, new streets: how lovely Lhasa looked in its golden light!' }],
  cam: [[0, POTALA - 600, 380, 2200], [1, POTALA, 330, 1900], [2, YUTHOK - 200, 450, 1500], [3, BAZAAR, 470, 1300], [4, BAZAAR - 300, 440, 1700], [5, POTALA, 380, 2100]],
  bank(k, t){ passers(BAZAAR - 600, BAZAAR + 600, 690, 6, t, 21, ['lama', 'bhoteni', 'bhote', 'lama', 'sherpa', 'bhoteni'], .6); monk(BAZAAR - 120, 708, .9, t); monk(BAZAAR + 60, 712, .9, t, -1); act('madanTravel', along(k, 0, 2.5, POTALA - 700, BAZAAR - 300), 708, { crown: 'fur', noScarf: true, walk: k < 2.5 ? 1 : 0, ph: k*20, t }); } });

/* ending: in Lhasa, at night, Madan dreams of what he will find */
S.push({ poem: [218, 232], beats: true, light: ['dusk', 'night'], mood: 'love', cards: [{ text: 'On the road he had dreamed of it: a city of gold clouds, a Tibetan queen who bathed in milk, with a necklace of jewels worth a kingdom. Dreams are sweeter than waking.' }, { text: 'Now he was here, far from home, in Lhasa.' }, { wait: 2.2 }],
  cam: [[0, POTALA, 360, 2000], [1, POTALA, 340, 2300], [2, POTALA, 320, 2500], [3, POTALA, 320, 2500]],
  bank(k, t){ act('madanTravel', POTALA + 300, 708, { crown: 'fur', noScarf: true, dir: -1, t }); } });

PARTS.push({ title: 'The road to Lhasa', scenes: S });
}
