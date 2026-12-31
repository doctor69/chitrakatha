/* Part 5: The road home. Pages 27-33: Madan remembers Kathmandu, Chyangba refuses the gold, the mother's last words, the crow at Kuti,
   and the night Muna died. Retold in simple words from Laxmi Prasad Devkota's Nepali. */
{
const S = [];
const gold = (x, y, s = 1) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#8A6A4A'; c.beginPath(); c.moveTo(-16, 0); c.quadraticCurveTo(-20, -30, -6, -34); c.lineTo(6, -34); c.quadraticCurveTo(20, -30, 16, 0); c.fill(); c.strokeStyle = '#5A3A2A'; c.lineWidth = 2; c.beginPath(); c.moveTo(-7, -32); c.lineTo(7, -32); c.stroke(); glow(0, -36, 20, 'rgba(255,220,120,.8)', .6); c.restore(); };
const crow = (x, y, s, t, o = {}) => bird(x, y, s, t, '#2A2A34', o);

/* a cloud from the south */
S.push({ poem: [754, 758], beats: true, light: ['day', 'day'], mood: 'love', cards: [{ wait: 1.6 }, { text: 'Red, blue and yellow flowers bloomed in the forest. A cloud fluttered at the southern edge of the sky, and in the Bhote’s house, Nepal shone before Madan’s eyes.' }],
  cam: [[0, HUT, 380, 1800], [1, HUT, 380, 1800], [2, HUT + 100, 440, 1300]],
  bank(k, t){ act('madanTibet', HUT + 160, 712, { dir: -1, t, crown: 'none', nod: -.15 }); puff(HUT + 300 + Math.sin(t*.2)*40, 360, 420, 2, .9); } });

/* what he sees: Kathmandu at dusk */
S.push({ poem: [758, 777], beats: true, light: ['gold', 'dusk'], mood: 'love', lightBy: 4, cards: [{ text: 'He saw the rooster crowing up the light in Nepal, and the Himalaya opening at dawn. Hills like a necklace of streams around the city.' }, { text: 'The grass of Tundikhel, ringed with trees. Dharahara rising over the city. Rani Pokhari holding the sky in its heart. Kantipur, the bright city.' }, { text: 'Women walking in the evening with water jars on their hips, smiling, shy. Wonderful carvings on windows and doors. The big peepal rustling in the wind.' }, { text: 'And the little house by the peepal, little Muna at the window, his old mother, his darling Muna, his whole world. The moon on the roof, the flowers in their pots.' }],
  cam: [[0, 1600, 300, 3200], [1, 2400, 420, 1900], [2, 1900, 470, 1500], [3, HOUSE + 100, 450, 1300], [4, HOUSE + 40, 440, 1100]],
  bank(k, t){ for(let i=0;i<3;i++){ const x = 1500 + ((t*18 + i*260) % 900); act(['neighbour', 'didi', 'naini'][i], x, 712 + i*4, { walk: 1, ph: x/12, t, handN: [18, -84], grip: (hx, hy) => { c.fillStyle = '#C89A3A'; c.beginPath(); c.ellipse(hx + 4, hy - 4, 16, 15, 0, 0, TAU); c.fill(); c.fillRect(hx - 2, hy - 24, 12, 8); } }); }
    act('muna', HOUSE - 96, 700 - 172 + 32, { s: .45, dir: 1, sad: .5, noShadow: true }); act('aama', HOUSE + 130, 704, { dir: -1, t, sit: 1, y: 688 }); } });

stage(S, { poem: [777, 810], at: HUT - 40, light: ['day', 'day'], mood: 'love', wide: 1050, near: 800,
  cast: [['madanTibet', -60, { id: 'madan', crown: 'none', dir: 1 }], ['bhote', 70, { dir: -1 }], ['phucha', 210, { dir: -1, s: .9 }]],
  cards: [['madan', 'The hills have turned green and the forest is in flower, brother, and my faraway home flashed into my mind.'],
    ['madan', 'New leaves must be out in Nepal. The plum tree must be laughing, now spring has come. The cuckoo must be calling, “Spring is here! Spring is here!”'],
    ['madan', 'Nepal, land of the brave, with Pashupati in its heart to guard it. In that land my little house is calling, and I sit at the edge of the forest, making it cry.'],
    ['madan', 'You gave me a kindness for my whole life. You gave me my life. I can never repay it.'],
    ['madan', 'I buried two bags of gold in the forest. One is yours and one is mine. Take it, and let me go home, remembering your kindness always.'] ] });

stage(S, { poem: [810, 830], at: HUT - 40, light: ['day', 'gold'], mood: 'heaven', wide: 1050, near: 800,
  set: (k, t) => { gold(HUT - 140, 718, .9); gold(HUT - 100, 722, .9); },
  cast: [['madanTibet', -60, { id: 'madan', crown: 'none', dir: 1, do: (k) => ({ handN: k > 2 ? [30, -84] : undefined }), draw: (x, y, t, o, k) => { act('madanTibet', x, y, o); if(k > 2) act('phucha', x + 28, y - 40, { s: .55, noShadow: true, dir: -1, sit: 1, t }); } }], ['bhote', 70, { dir: -1 }], ['lhawa', 230, { dir: -1 }]],
  cards: [['bhote', 'What would I do with yellow gold? Does gold grow if you plant it? Bury it, and it will only eat you up.'],
    ['bhote', 'These children of mine lost their mother. What use is gold, what use is wealth, to people pecked by fate? Children don’t eat gold or wear jewels.'],
    ['bhote', 'The clouds in the sky are my family’s jewels.'],
    'Madan took the Bhote’s little one on his lap, stroked his head, and tucked a flower bud in his hair. Wiping his eyes, he spoke.',
    ['madan', 'At parting, my eyes fill with tears. It is hard to leave the yard of such kindness. I can never repay it, but still, ask me for something, brother!'],
    ['bhote', 'By luck I had the chance to be kind. We take nothing in return for kindness. What you earn, you eat. We don’t touch what comes free.'],
    ['bhote', 'Just remember the name of Chyangba, and tell it at home. And send these children an old woman’s blessing.'] ] });

S.push({ poem: [830, 834], beats: true, light: ['gold', 'gold'], mood: 'sorrow', cards: [{ text: 'Weeping, Madan walked away from the edge of the forest. In that simple, unlettered Bhote he had found such a spring of heart. Weeping, he walked home.' }],
  cam: [[0, HUT, 450, 1300], [1, HUT - 500, 440, 1500]],
  bank(k, t){ act('bhote', HUT - 60, 712, { dir: -1, t, handN: [30, -140] }); act('lhawa', HUT + 40, 712, { dir: -1, t }); act('phucha', HUT + 120, 712, { dir: -1, t, handN: [30, -140] }); const x = lerp(HUT - 240, HUT - 900, clamp(k)); act('madanTibet', x, 708, { dir: -1, walk: 1, ph: x/14, t, sad: 1 }); } });

/* the mother's last words */
stage(S, { poem: [834, 876], at: ROOM, light: ['dusk', 'dusk'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { bed: true, lamp: .7 }), wide: 1000, near: 760,
  cam: [[0, 60, 520, 1100], [1, 40, 540, 880], [2, 40, 540, 860], [3, 40, 540, 860], [4, 40, 540, 860], [5, 40, 540, 860], [6, 0, 540, 900], [7, 0, 540, 900]],
  cast: [['aama', 60, { id: 'aama', draw: (x, y, t, o, k) => lying('aama', x - 190, 650, { eyes: k > 7 ? 'shut' : 'open', nod: 0, handN: k > 5 && k < 7.4 ? [40, -150] : undefined }) }], ['muna', -200, { dir: 1, sit: 1, y: 690, do: () => ({ sad: 1, nod: .25, handN: [44, -90] }) }]],
  cards: ['Madan’s mother lay in bed, her hair all white, like the moon on a hilltop on its last day, worn out with sorrow. The oil of the house’s lamp had run dry.',
    'She saw her son’s face flash before her and called to God. The wind from the window stroked her grey hair, and carried her heart toward Lhasa.',
    ['aama', 'My daughter-in-law, the time is near. I must cross over. What good is crying? Don’t cry, my child.'],
    ['aama', 'This is everyone’s road, rich or poor. Clay goes back to clay. Bear it, and don’t be caught in the web of sorrow. On the last road, faith is the light.'],
    ['aama', 'I saw the world’s garden bloom and wither. Only in sorrow did I come to know God. What we give on earth, we receive above. I take only what I have done.'],
    ['aama', 'I say goodbye to everyone. Madan did not come. I could not close my eyes looking at his face. When I am gone, tell him: “Don’t cry too much.” That is what the old woman said at the end.'],
    ['muna', 'O my Bajyai! O my mother! I will keep your wish. Nothing has happened yet. You will get well. The meeting you long for will surely come.'],
    'The poor old woman began to tremble, and her voice stopped. Now and then she touched Muna’s hand and said, “Here he is,” and in her fever she asked, “Where is Madan?”'] });

/* the crow at Kuti */
stage(S, { poem: [876, 896], at: 5000, light: ['day', 'gold'], mood: 'love', wide: 1100, near: 820,
  set: (k, t) => peepal(5000 + 180, 712, t),
  cast: [['madanTravel', -60, { id: 'madan', sit: 1, y: 690, dir: 1, do: () => ({ nod: .1, handN: [16, -112] }) }], ['crow', 240, { draw: (x, y, t, o, k) => { const down = clamp(k - .6); crow(lerp(5000 + 330, 5000 + 40, down), lerp(470, 640, down), .8, t, { fly: down > 0 && down < 1, dir: -1 }); } }]],
  cards: ['At Kuti, on the way, a big peepal shook in the wind. A crow came to a branch and cawed. Madan sat in the shade with his chin in his hand, looking at the far peaks.',
    'The crow flew down close and cried again. Madan wiped the sweat from his face and spoke to it.',
    ['madan', 'Say something, say good news! Sit still, wanderer of the sky! Have you come looking for my city? In the valley of Nepal, in Kantipur, is my house, that good home.'],
    ['madan', 'My mother is there, with her white hair, and Muna, my light. Fly there and tell them I am well. Tell them not to worry. Then come back and eat a persimmon from my garden!'],
    'The crow flew off, as if it understood. “It understood! It will be there by morning,” he said. “Alas, they don’t understand the language of birds, those two poor women!”',
    'He looked after it with full eyes, and got up. Poor Madan, with his eyes full.'] });

/* the night Muna died */
S.push({ poem: [896, 908], beats: true, light: ['storm', 'night'], mood: 'sorrow', lightBy: 2, cards: [{ text: 'In the city, whose parting is this crying? A flickering lamp, wet eyes, weeping and wailing.' }, { text: 'Lightning cracked and was gone, the tail of a storm. The wind howled. A dog cried on the step. It was the dark night of the new moon, a black sky over the house.' }, { text: 'A drop of tears fell from a tree the storm had broken. The tender young tree had snapped.' }],
  cam: [[0, HOUSE + 100, 420, 1600], [1, HOUSE + 100, 440, 1400], [2, HOUSE, 470, 1200], [3, PEEPAL - 100, 480, 1000]],
  over(k, t){ fallers(t, 'rain', clamp(1.4 - k)); if(k > .9 && k < 1.6 && Math.sin(t*3) > .96){ flat(); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(0, 0, W, H); land(); } },
  bank(k, t){ dog(HOUSE + 60, 712, .8, t, { dir: -1 }); glow(HOUSE + 120*.8, 700 - 215*.8, 60, 'rgba(255,200,110,.6)', .5 + .3*Math.sin(t*9)); if(k > 2){ c.save(); c.translate(PEEPAL + 300, 712); c.strokeStyle = '#7A5A44'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); c.save(); c.translate(0, -70); c.rotate(1.2); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -70); c.stroke(); c.fillStyle = '#5BA85A'; c.beginPath(); c.arc(0, -80, 26, 0, TAU); c.fill(); c.restore(); c.restore(); } } });

stage(S, { poem: [908, 923], at: ROOM, light: ['night', 'night'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { bed: true, night: true, lamp: .45 }), wide: 1000, near: 820,
  cam: [[0, 0, 520, 1100], [1, 0, 530, 1000], [2, -60, 540, 950], [3, -60, 540, 950], [4, 0, 520, 1100]],
  cast: [['aama', 60, { draw: (x, y, t) => lying('aama', x - 190, 650, { eyes: 'shut' }) }], ['muna', -260, { draw: (x, y, t, o, k) => lying('muna', x - 60, 708, { eyes: 'shut', sad: .3 }) }], ['neighbour', -420, { dir: 1, do: () => ({ sad: 1, nod: .3, handN: [20, -120] }) }], ['neighbour2', -560, { dir: 1, do: () => ({ sad: 1, nod: .3 }) }], ['didi', 300, { dir: -1, do: () => ({ sad: 1, nod: .35, handN: [18, -130] }) }]],
  cards: ['Wet eyelids, faces dark as the new moon. In the old mother’s throat her breath rattled. On the floor, her daughter-in-law lay cold and still.',
    'Muna, alas, had turned blue in a moment.',
    'Brothers and neighbours wept, hands on their chests. Such misfortune! Does fate not see? How could it see this? The pen cannot write it.',
    'How did that black snake make his heart so hard? How did the rogue send the letter saying Madan was dead?',
    'There is a bag of poison in a snake’s tooth, and the poison plant bears a bitter fruit. But inside some men there is a blacker poison still.', 2.2] });

PARTS.push({ title: 'The road home', scenes: S });
}
