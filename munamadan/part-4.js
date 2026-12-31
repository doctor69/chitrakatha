/* Part 4: The man in the forest. Pages 18-27: cholera on the road home, Chyangba the Bhote, his hut (Devkota's 2016 BS addition: Lhawa, Phucha and
   the song of the Buddha's full moon), and Muna's prayer on the moonlit roof. Retold in simple words from Laxmi Prasad Devkota's Nepali. */
{
const S = [];
const lyingDown = (n, x, y, o = {}) => lying(n, x, y, { ...o });
const lamp = (x, y, t, a = 1) => { glow(x, y, 120, 'rgba(255,200,110,.7)', a*(.8 + .2*Math.sin(t*8))); c.fillStyle = '#FFB53E'; c.beginPath(); c.moveTo(x - 4, y + 6); c.quadraticCurveTo(x - 5, y - 6, x + Math.sin(t*9)*2, y - 16); c.quadraticCurveTo(x + 5, y - 6, x + 4, y + 6); c.fill(); c.fillStyle = '#8A5A3A'; c.fillRect(x - 8, y + 6, 16, 6); };

/* cholera */
stage(S, { poem: [524, 543], at: CLEARING, light: ['day', 'gold'], mood: 'sorrow', wide: 1100, near: 860,
  cast: [['madanTibet', 0, { id: 'madan', draw: (x, y, t, o, k) => lyingDown('madanTibet', x - 60, y, { eyes: k % 1 < .5 ? 'shut' : 'open', sad: 1 }) }], ['friend', 150, { id: 'f1', dir: -1, crown: 'fur', noScarf: true, out: 5.8, move: [[5.2, 6, 700]] }], ['sahu', 260, { id: 'f2', dir: -1, crown: 'fur', out: 5.8, move: [[5.2, 6, 800]] }]],
  cards: [1.4, 'On the way home, in the forest, Madan fell ill with cholera.',
    ['madan', 'Don’t leave me in the forest, my friends, my brothers, for the crows and vultures to eat! At home my old mother will die of it. My Muna will be struck down.'],
    ['madan', 'I am not dead yet. I will fight death and get up. My throat is dry and my chest burns. Wipe away these tears. I still have breath, and hope.'],
    ['madan', 'My old mother will bless you. Save me! To wipe away a man’s tears is every man’s duty.'],
    ['f1', 'What can we do, brother? Home is far, and this is the jungle. If we wait here with this sickness, it will be bad for us all. We have no medicine.'],
    ['f2', 'Forgive us. Remember God, keep God in your heart. Everyone must leave home and everything behind one day.'], 1.4] });

S.push({ poem: [543, 555], beats: true, light: ['gold', 'night'], mood: 'sorrow', lightBy: 2, cards: [{ text: 'Leaning on his hands, Madan raised himself. His companions had gone. In the west, the eye of the day sank in blood.' }, { text: 'Pale darkness climbed through the forest. Even the wind fell asleep, and the birds stopped singing. The cold tormented him. Everything was cruel: the jungle, the mountains, the stars.' }, { text: 'He fell back on the grass with a sob, and the picture of home rose strong in his mind.' }, { text: '“O my mother, remember me! O my Muna, remember me! God, only you are with me in this forest. You see from above the stone hearts inside men.”' }],
  cam: [[0, CLEARING, 470, 1100], [1, CLEARING, 460, 1300], [2, CLEARING, 500, 900], [3, CLEARING - 40, 520, 780], [4, CLEARING - 40, 520, 760]],
  bank(k, t){ lyingDown('madanTibet', CLEARING - 60, 704, { eyes: 'shut', sad: 1, ...(k < .9 ? { } : {}) }); } });

/* a light comes through the trees */
stage(S, { poem: [555, 573], at: CLEARING, light: ['night', 'night'], mood: 'heaven', wide: 1100, near: 880,
  cast: [['madanTibet', -40, { id: 'madan', draw: (x, y, t, o, k) => lyingDown('madanTibet', x - 60, y, { eyes: 'open', sad: 1 }) }], ['bhote', 520, { move: [[.4, 1.6, 160]], do: (k, t) => ({ handN: [34, -110] }), draw: (x, y, t, o) => { act('bhote', x, y, o); lamp(x + 34*(o.dir || 1), y - 122, t); } }]],
  cards: ['A flame of fire! Where did it come from? A forest fire? A robber? A ghost? But what has a man hanging by one breath to fear?',
    'A man came near, carrying a lamp. Madan called out to it with all the strength left in his throat.',
    ['bhote', 'Who is crying? Your friends and brothers are worthless! My house is a kos away. You won’t die. I’ll carry you there.'],
    ['madan', 'My God, Bhote brother, what good words! At home my old mother waits, white-haired, and my wife, like a single burning lamp. Save me today. God will see.'],
    ['madan', 'Helping a man earns heaven. I, a Chhetri’s son, touch your feet, and not in disgust.'],
    { text: 'मानिस ठूलो दिलले हुन्छ जातले हुँदैन', lang: 'ne' },
    ['madan', 'A man is great by his heart, not by his caste!'] ] });

/* the hut */
S.push({ poem: [573, 608], beats: true, light: ['dawn', 'day'], mood: 'love', cards: [{ text: 'The Bhote carried him home on his back, laid him on wool, and gave him sips of water. He found herbs in the forest, ground them, and made him drink. He fed him yak’s milk and made him strong.' }, { text: 'The herbs of the Himalaya worked like magic. If that Bhote was not God, who was? Without him, Madan would have gone to the next world.' }, { text: 'The little hut stood in the forest, plastered with dung and painted with flowers, as if some forest god lived there quietly.' }, { text: 'To Madan it was richer and dearer than a palace. Sheep’s wool to sleep on, a feather quilt to cover him. There was no knife hidden in their smiles, no poison in their words.' }],
  cam: [[0, HUT - 200, 440, 1500], [1, HUT, 470, 1200], [2, HUT + 100, 450, 1300], [3, HUT, 470, 1100], [4, HUT, 470, 1050]],
  bank(k, t){ if(k < 1){ const x = lerp(CLEARING + 300, HUT - 140, clamp(k*1.5)); act('bhote', x, 708, { walk: k < .66 ? 1 : 0, ph: x/14, t, lean: .3 }); act('madanTibet', x - 40, 640, { noShadow: true, eyes: 'shut', lean: .9, t, s: .9 }); } else { lyingDown('madanTibet', HUT - 300, 712, { eyes: k > 1.5 ? 'open' : 'shut', crown: 'none' }); act('bhote', HUT - 120, 712, { dir: -1, t, sit: 1, y: 690, handN: [34, -80] }); } } });

stage(S, { poem: [608, 632], at: HUT - 80, light: ['day', 'day'], mood: 'merry', wide: 1200, near: 980,
  cast: [['lhawa', -120, { do: (k, t) => ({ handN: [30, -60 + Math.sin(t*2)*4] }) }], ['phucha', 40, { dir: 1, do: (k, t) => ({ handN: [26, -118], handF: [18, -116] }) }], ['madanTibet', 220, { id: 'madan', dir: -1, crown: 'none' }], ['bhote', -260, { dir: 1 }]],
  cards: ['He was a gentle man who lived with the hidden things of nature. With charms and herbs that could cure sickness, he nursed Madan back to health.',
    'Snow had made his daughter fair, with the red of dawn on her cheeks, like a goddess of the forest. Her name was Lhawa, gentle and clever.',
    'His son Phucha was twelve, quick in mind and hands. He could copy the call of every bird and animal.',
    'Their mother had died. They kept yaks, grew fruit and flowers, and lived simply. They needed so little, and they were so rich.',
    'A month passed for Madan there among the flowers of the Himalaya. Their life was without sin, like the first age of the world. He felt he could stay forever.'] });

/* the full moon of Baisakh */
S.push({ poem: [632, 666], beats: true, light: ['dusk', 'night'], mood: 'heaven', lightBy: 2, cards: [{ text: 'Baisakh came. New leaves like emeralds, flowers everywhere, birds chirping, doves cooing, peacocks dancing, deer leaping. Love turned the whole land green.' }, { text: 'The full moon rose over the Himalaya like a bowl of nectar, and cast its cool magic over every heart. It was the night of the Buddha’s festival.' }, { text: 'The lama took up his flute, the flute of the forest that holds the soul of music. Tiri liri, it sang. Lhawa and Phucha danced to its beat.' }, { text: 'Then the whole family sang a Bhote song together, and Madan’s soul felt free in the Buddha’s world.' }],
  cam: [[0, HUT, 360, 1800], [1, HUT, 300, 2000], [2, HUT - 60, 460, 1200], [3, HUT - 60, 470, 1100], [4, HUT - 60, 470, 1100]],
  over(k, t){ fallers(t, 'petals', .35*clamp(1 - k)); },
  bank(k, t){ act('bhote', HUT - 260, 712, { dir: 1, t, sit: 1, y: 690, handN: [36, -126], handF: [24, -124], grip: (x, y) => { c.strokeStyle = '#C8A060'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 4, y - 2); c.lineTo(x + 44, y - 6); c.stroke(); } });
    const d = k > 2 ? 1 : 0; act('lhawa', HUT - 60, 712, { t, walk: d*.7, ph: t*5, handN: d ? [34, -132 + Math.sin(t*5)*10] : undefined, handF: d ? [22, -128 - Math.sin(t*5)*10] : undefined });
    act('phucha', HUT + 60, 712, { dir: -1, t, walk: d*.7, ph: t*5 + 2, handN: d ? [34, -132 + Math.sin(t*5 + 1)*10] : undefined });
    act('madanTibet', HUT + 220, 712, { dir: -1, t, crown: 'none', sit: 1, y: 690 }); } });

stage(S, { poem: [666, 689], at: HUT, light: ['night', 'night'], mood: 'heaven', wide: 1250, near: 1150,
  cam: [[0, 0, 400, 1500], [1, 0, 380, 1600], [2, 0, 360, 1700], [3, 0, 350, 1800], [4, 0, 340, 1900]],
  cast: [['lhawa', -60, { do: (k, t) => ({ walk: .7, ph: t*5, handN: [34, -132 + Math.sin(t*5)*10], handF: [22, -128 - Math.sin(t*5)*10] }) }], ['phucha', 60, { dir: -1, do: (k, t) => ({ walk: .7, ph: t*5 + 2, handN: [34, -132 + Math.sin(t*5 + 1)*10] }) }]],
  cards: [{ text: 'Look! The full moon of Baisakh, the moon of the Himalaya! Who lights the black night with this plate of nectar?' },
    { text: 'स्याब्बो च्याङ्बा ! स्याब्बो च्याङ्बी !', lang: 'ne' },
    { text: 'Who conquers himself conquers the world. What glory is greater than nirvana? The sky is his chest. Hear the stream of his kindness. The stars are his eyes at night.' },
    { text: 'Who conquers death? Nectar shines over the world. Look, the light! The moon of the Himalaya!' }, 2] });

/* Muna on the roof */
stage(S, { poem: [689, 754], at: KAUSI, light: ['night', 'night'], mood: 'love', wide: 1000, near: 820, set: (k, t) => kausi(t),
  cam: [[0, 0, 300, 1700], [1, 0, 420, 1200], [2, 0, 470, 1000], [3, 0, 480, 900]],
  cast: [['muna', 0, { cloth: '#3E5A9A', trim: '#F4E8C8', scarf: '#6A86C8', do: (k) => ({ sad: 1, nod: k > 6 ? .35 : -.15, handN: k > 6 ? [22, -142] : undefined, handF: k > 6 ? [18, -140] : undefined }) }]],
  cards: ['That night, far away, the sky over Kathmandu was washed blue after the rain. On the roof, the moon shone like the light of heaven. Orange trees were in bloom.',
    'A cuckoo woke and sang in the moonlight. The kewara bloomed in its pot, and the rose seemed to speak. Muna stood in a blue sari bordered with stars.',
    'The moon looked down at her, and she alone was sad. Her eyes saw another land, inside the moon. A cloud hid the moon, and in the dark she let one tear fall.',
    ['muna', 'My Krishna! Did you forget me? How did your heart turn cruel and wander? What sinful fate stole your face from my eyes?'],
    ['muna', 'I have no wings to fly to you like the birds. If my heart could fly, it would fall at your feet and come home with you forever.'],
    ['muna', 'Why did you fall into this whirlpool of money? Money, you trap even the heart of a lion! No. It must not be. My own heart is sinful to think it.'],
    ['muna', 'Such mountains, such jungles! Have you fallen among the rocks? Are you ill? Who is caring for you? Are you alone? My crying does not reach you.'],
    ['muna', 'O Pashupati! O Guhyeshwari! Let no dust settle on my love, no thorn prick him. Keep him safe!'],
    'She joined her hands on her forehead. The moonlight fell on her hands, and her eyes filled, and filled again, with tears.', 2] });

PARTS.push({ title: 'The man in the forest', scenes: S });
}
