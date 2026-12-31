/* Part 1: The farewell. "मदन भोट जाने बेलामा", pages 1-5 of the 1992 BS text, with the line Devkota added later about the caged bird.
   Retold in simple words from Laxmi Prasad Devkota's Nepali. */
{
const S = [];
const sad = (a = .7) => () => ({ sad: a });
const doko = (x, y, s = 1) => { c.save(); c.translate(x - 18*s, y - 128*s); c.scale(s, s); c.fillStyle = '#B88A4E'; c.beginPath(); c.moveTo(-22, -40); c.lineTo(22, -40); c.lineTo(12, 30); c.lineTo(-12, 30); c.fill(); c.strokeStyle = 'rgba(90,60,30,.5)'; c.lineWidth = 1.4; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(-20 + i*2, -32 + i*10); c.lineTo(20 - i*2, -32 + i*10); c.stroke(); } c.fillStyle = '#E8DCC4'; c.beginPath(); c.ellipse(0, -42, 24, 9, 0, 0, TAU); c.fill(); c.restore(); };
const porter = (n, ox, o = {}) => [n, ox, { draw: (x, y, t, op) => { doko(x - (op.dir || 1)*10, y, .9); act(n, x, y, op); }, ...o }];

/* the city in the morning */
S.push({ poem: [71, 73], beats: true, light: ['dawn', 'day'], mood: 'calm', cam: [[0, 1500, 380, 2600], [1, 1500, 380, 2600], [2, 1250, 420, 1700], [3, HOUSE + 120, 470, 1250]],
  cards: [{ wait: 1.6 }, ...['In Kathmandu, in a little brick house beside a big peepal tree, lived a young trader named Madan, his old mother, and his wife, Muna.', 'Madan had made up his mind to go to Lhasa, far to the north, beyond the Himalaya, to trade and bring home gold.', 'On the morning he was to leave, Muna held on to him at the door.'].map(text => ({ text }))],
  bank(k, t){ act('aama', HOUSE + 210, 704, { dir: -1, nod: .2, handN: [20, -60] }); act('muna', HOUSE - 40, 706, { dir: 1, sad: .6 }); act('madanTravel', HOUSE + 40, 706, { dir: -1 }); } });

stage(S, { poem: [73, 92], at: HOUSE, light: ['day', 'day'], mood: 'sorrow', wide: 1000, near: 760,
  cast: [['muna', -50, { dir: 1, do: (k) => ({ sad: .8, handN: k < 3 ? [30, -100] : undefined }) }], ['madanTravel', 60, { id: 'madan', dir: -1 }]],
  cards: [['muna', 'Don’t go and leave me alone, my life! Your going lights a fire in the forest of my heart that will never go out.'],
    ['muna', 'What can I say? You might as well give me poison. The words stick in my throat, and my heart beats fifty times a moment.'],
    ['muna', 'Tear open my chest and look, and you will see your own picture inside. But tears cannot speak, my love. The heart keeps its words.'],
    ['madan', 'Don’t say that, Muna, my flower that blooms in moonlight. Have you forgotten? I will come back soon.'],
    ['madan', 'Twenty days in Lhasa, twenty days on the road. Like the chakhewa bird, I will come flying home one morning. That will be a great day.'] ] });

stage(S, { poem: [92, 104], at: ROOM, light: ['day', 'day'], mood: 'sorrow', wide: 1000, near: 760, inside: true, set: (k, t) => room(t),
  cast: [['muna', -60, { dir: 1, do: sad(.9) }], ['madanTravel', 50, { id: 'madan', dir: -1 }]],
  cards: [['madan', 'A man must either die trying or do what he set out to do. Don’t lay your tears across my road. Smile for me!'],
    ['madan', 'Show me those pomegranate-seed teeth. If you smile, I could drive the chariot of Indra himself. Don’t cry at our parting.'],
    ['muna', 'My Rama! My Krishna! Jungles and mountains, cliffs, wild animals, a strange land where people eat the cow. How can I smile?'],
    ['muna', 'If you must go, then don’t leave me behind. Take me with you, and let me stay at your feet.'] ] });

stage(S, { poem: [104, 120], at: PEEPAL - 20, light: ['day', 'gold'], mood: 'love', wide: 1050, near: 780,
  cast: [['muna', -70, { dir: 1, do: sad(.7) }], ['madanTravel', 40, { id: 'madan', dir: -1 }], ['aama', 220, { dir: -1, nod: .25, sit: 1, y: 676, in: 1 }]],
  cards: [['madan', 'No, Muna. Your feet are as soft as buds. How could I take you over thorns and steep hills? Stay away from the mountains, my princess.'],
    ['madan', 'Keep the lamp of our house burning. Look after my mother. She has seen sixty winters. Don’t let her cry.'],
    ['muna', 'Then let your mother’s grey hair and tired body hold you here. What will you find in that wild land, dressed as a trader, suffering?'],
    ['muna', 'Bags of gold are only the dirt on our hands. What would we do with riches?'],
    { text: 'साग र सिस्नु खाएको बेस आनन्दी मनले', lang: 'ne' },
    ['muna', 'Better to eat greens and nettles with a happy heart, my love. That is what being rich means.'] ] });

stage(S, { poem: [120, 132], at: RANI - 40, light: ['gold', 'gold'], mood: 'love', wide: 1000, near: 760,
  cast: [['muna', -50, { dir: 1, do: sad(.6) }], ['madanTravel', 60, { id: 'madan', dir: -1 }]],
  cards: [['madan', 'Your words fill my heart, Muna. But my breath is caught in that sinful money. I want to wet Mother’s throat with a sip of milk,'],
    ['madan', 'build the rest house and the water spout she has always wished for, put gold bangles on your arms, make our weak house strong, and pay our debts.'],
    ['madan', 'Hope rose in my heart, and I have lifted my foot. God is above, my heart is with me, and I will swim the rivers.'],
    ['madan', 'And if something stops me and I die on the road, then, my darling, we will meet again, in heaven beyond this earth.'] ] });

stage(S, { poem: [132, 159], at: KAUSI, light: ['gold', 'dusk'], mood: 'sorrow', wide: 1000, near: 760, set: (k, t) => kausi(t),
  cast: [['muna', -50, { dir: 1, do: (k) => ({ sad: 1, nod: k > 3 ? .3 : 0 }) }], ['madanTravel', 60, { id: 'madan', dir: -1 }]],
  cards: [['muna', 'My Krishna, don’t speak of that. I am drawing your face in my mind so I keep it. Don’t turn away to hide your tears.'],
    ['muna', 'The girls of Lhasa have bright eyes, voices like the bulbul, and roses in their cheeks. You will dance with them on the hills and forget me.'],
    ['muna', 'Go well through the dark, then. Crying won’t stop you. In the dark, memory flashes like lightning, and tears fall like rain.'],
    ['muna', 'A bird in a cage burns and cries without a sound. A withered flower falls without a word, and who hears it?'],
    ['muna', 'When the bee flies away, the lotus closes its heart and dies. Mist covers everything. My body shivers with cold, and my heart with fear.'] ] });

stage(S, { poem: [159, 185], at: KAUSI + 60, light: ['dusk', 'night'], lightBy: 3, mood: 'heaven', wide: 1000, near: 760, set: (k, t) => kausi(t),
  cast: [['muna', -50, { dir: 1, do: sad(.8) }], ['madanTravel', 60, { id: 'madan', dir: -1, do: (k) => ({ handN: k > 4 ? [30, -120] : undefined }) }]],
  cards: [['madan', 'Darling, the world is a battlefield, and winning is the point of it. A man without courage is a sword without an edge.'],
    ['madan', 'Lightning shines because clouds struggle, and a lamp because it burns. I am going far away so that I can come near you.'],
    ['madan', 'You are the light of my life, the lamp on my road. Mountains, valleys and seas cannot part a true pair.'],
    ['madan', 'Beyond time, one thing never dies: the love of two hearts, the string that ties two souls together. It is God’s gift.'],
    ['madan', 'Hold your heart, my moon. This is only a small cloud. After the rains, the clear sky opens again.'],
    ['madan', 'A bird that flies beyond the hill does not forget its nest. The kite comes home on the string of love.'],
    ['madan', 'Don’t be afraid. God is our hope. Darkness does not last forever, darling. The day will come back.'] ] });

/* he leaves with the merchant's caravan */
stage(S, { poem: [185, 187], at: PEEPAL + 300, light: ['dawn', 'day'], mood: 'sorrow', wide: 1300, near: 1100,
  cam: [[0, -260, 470, 1250], [1, 0, 470, 1350], [2, 250, 460, 1500]],
  cast: [['muna', -560, { dir: 1, do: sad(1) }], ['aama', -660, { dir: 1, nod: .3 }],
    ['madanTravel', -380, { id: 'madan', move: [[.6, 2.6, 700]] }], ['sahu', -240, { move: [[.5, 2.6, 860]] }], porter('friend', -120, { move: [[.4, 2.6, 980]] }), porter('neighbour2', 0, { id: 'p2', move: [[.4, 2.6, 1100]] })],
  cards: ['The next morning Madan set off with a merchant’s caravan, porters carrying loads on their backs, on the long road north to Bhot, the land of Tibet.',
    'Muna stood under the peepal and watched until the road took him. Then she went inside, to look after his mother.', 2.2] });

PARTS.push({ title: 'The farewell', scenes: S });
}
