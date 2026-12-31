/* Part 6: Beyond the curtain. Pages 33-40: Madan comes home, his mother dies, his sister tells him of Muna, and Madan dies; the poet's last words.
   Retold in simple words from Laxmi Prasad Devkota's Nepali. */
{
const S = [];

stage(S, { poem: [923, 966], at: ROOM, light: ['day', 'day'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { bed: true, lamp: .4 }), wide: 1000, near: 780,
  cam: [[0, 0, 520, 1100], [1, 40, 540, 880], [2, 40, 540, 860], [3, 40, 540, 860], [4, 40, 540, 860], [5, 40, 540, 860], [6, 40, 540, 860], [7, 0, 540, 920], [8, 0, 540, 940]],
  cast: [['aama', 60, { id: 'aama', draw: (x, y, t, o, k) => lying('aama', x - 190, 650, { eyes: k > 7.2 ? 'shut' : 'open', handN: k > 6 && k < 7.2 ? [44, -170] : undefined }) }],
    ['madanTravel', -460, { id: 'madan', move: [[.5, 1.2, -160]], do: (k) => ({ sad: 1, kneel: k > 1.3 ? 1 : 0, handN: k > 1.3 ? [46, -60] : undefined }) }]],
  cards: [1.6, ['madan', 'What have I come home to see? O my mother! Look at this sinner’s face! I have come, Mother! Look at me!'],
    ['madan', 'Why do you look so far away? I have come! Turn your eyes this way. I fall at your feet. Don’t leave me, Mother! Come back! Your orphan is dying!'],
    ['madan', 'I left you in your old age, a knife in your heart. Do you know me, your sinful son, Madan? You didn’t say, “You’ve come, my son.”'],
    ['madan', 'Your mouth is silent, but your eyes speak. I never even got to care for you. I meant to, but I didn’t come in time!'],
    ['madan', 'What peace is on your face! Speak once, Mother. I brought bags of gold. I lay them at your feet. The rest house and the water spout will be built where you wanted them.'],
    ['madan', 'Hope withered in the bud, burned by frost. You are looking up, Mother. You lift your finger to the sky. What are you telling me?'],
    '“Take her! Take her!” cried Madan, and fell fainting at her feet. Looking at her son’s face, with a last breath, the old woman was gone.', 1.4] });

stage(S, { poem: [966, 999], at: ROOM + 40, light: ['day', 'gold'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { lamp: 0 }), wide: 1000, near: 760,
  cast: [['madanTravel', -60, { id: 'madan', dir: 1, do: (k) => ({ sad: 1, mad: k > 8 ? .4 : 0 }) }], ['didi', 80, { dir: -1, do: () => ({ sad: 1, nod: .2 }) }]],
  cards: [['madan', 'Tell me, sister, where is Muna? At such a parting from Mother, I don’t see her here.'],
    ['didi', 'My brother, Muna is not in your house. When the parting came, she took leave to go to her mother’s home.'],
    ['madan', 'How could she leave poor Mother alone at the end?'],
    ['didi', 'The diamond among daughters-in-law fell very ill. She said goodbye to everyone, and went, very ill.'],
    ['madan', 'How is my Muna now? Who is looking after her? She must have asked for water. Who gave it to her?'],
    ['didi', 'My dear brother, Muna needs no water now. She is well and free of all sickness. She needs no medicine.'],
    ['madan', 'Then why doesn’t she come? Where is her mother’s home?'],
    ['didi', 'Beyond the clouds, in a land of great light. On this side of the earth and beyond it, Muna still is. She laughs in the flowers, dances in the water, shines in the stars.'],
    ['didi', 'My brother, Muna is not on this side of the earth. She is in a land past imagining, where there is no trace of sorrow, picking flowers in the garden of heaven.'] ] });

stage(S, { poem: [999, 1062], at: ROOM + 60, light: ['gold', 'dusk'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { lamp: .6 }), wide: 1000, near: 760,
  cast: [['madanTravel', -60, { id: 'madan', dir: 1, do: (k) => ({ sad: 1, nod: k > 3 ? .3 : 0, sit: k > 5 ? 1 : 0, y: k > 5 ? 690 : 704 }) }], ['didi', 80, { dir: -1, do: (k) => ({ sad: 1, handN: k > 3 && k < 5 ? [26, -120] : undefined }) }]],
  cards: [['madan', 'Cruel sister! You let the flower of hope bloom in my eyes, then poured poison in my ears in one gulp! O my Muna, you have left me! You were the temple I worshipped, the chain of my life.'],
    ['madan', 'Her words strike me like a bullet now. How sweetly she told me, “What will you do with wealth? Better greens and nettles, eaten with a happy heart.”'],
    ['madan', 'God, you made her and then broke her. Muna, don’t look down at the earth. I am coming too. Where can I find her, to hold her to my chest? Give me her ashes!'],
    ['madan', 'O my mother! O my Muna! I won’t stay here now. I won’t stay here!'],
    ['didi', 'My brother, don’t, be patient. In the end everyone must go. This body of a few days becomes a handful of ash in the wind. The flower of flesh withers, but other flowers bloom forever in heaven.'],
    ['didi', 'We were born to bear things, child, and to be made pure in sorrow. Bathing in a river of tears, we go to heaven. Your Muna is not dead. She went in the shape of light.'],
    ['madan', 'A curtain covers her and keeps me from her, sister. I won’t cry. Tomorrow I will go and meet her. O fate, lift the curtain soon! Thank you.'] ] });

stage(S, { poem: [1062, 1090], at: ROOM + 80, light: ['dusk', 'night'], mood: 'heaven', lightBy: 4, inside: true, set: (k, t) => room(t, { bed: true, night: k > 3, lamp: k < 5.5 ? .7 : .7*(1 - clamp((k - 5.5)*2)) }), wide: 1000, near: 760,
  cam: [[0, 0, 520, 1100], [1, 20, 540, 900], [2, 20, 540, 880], [3, 20, 540, 880], [4, 20, 540, 880], [5, 0, 520, 1000], [6, -100, 460, 1200]],
  cast: [['madanTravel', 60, { id: 'madan', draw: (x, y, t, o, k) => lying('madanTravel', x - 190, 650, { eyes: k > 5.6 ? 'shut' : 'open', sad: .6 }) }], ['vaidya', -180, { dir: 1, out: 2.2, do: () => ({ handN: [40, -76] }) }], ['didi', 330, { dir: -1, in: 2.2, do: () => ({ sad: 1, nod: .3 }) }]],
  cards: ['Madan fell where he stood, withered with grief. A doctor came and felt his pulse, and said his humours were out of balance.',
    ['madan', 'Read your Charaka, turn the pages of Sushruta. Tell me where the pain of the heart lives. What is the medicine for the sickness of the heart?'],
    'The doctor looked, and understood, and did not come again. Day by day Madan grew weaker, but his mind stayed clear and his words were plain.',
    ['madan', 'Sister, you look after the house now. Fulfil Mother’s wish, the rest house and the water spout. Muna is up there caring for Mother all alone.'],
    ['madan', 'Give me a sip of Ganga water. There is no medicine, sister, for a broken heart.'],
    'The clouds parted. The moon laughed in heaven, with the stars beside her, and peeped in at the window. The clouds closed again, and Madan slept forever.',
    'The next morning, the sun rose again, shining.', 1.4] });

/* the poet's last words */
S.push({ poem: [1090, 1100], beats: true, light: ['dawn', 'heaven'], mood: 'heaven', cards: [{ text: 'Wash the dust from your eyes, my brothers and sisters! We must understand the world, and not become cowards.' }, { text: 'Look the world in the face, tie your belt tight, and with your feet on the earth, spread your wings toward the sky.' }, { text: 'If eating and drinking is all of life, what is living? Without hope beyond this life, what is a human being?' }, { text: 'The lamp of the mind and the strength of the body: heaven is their gift. Worship your work as God, says Laxmi Prasad.' }, { text: 'कर्ममै पुज ईश्वर भन्छ यो लक्ष्मीप्रसाद', lang: 'ne' }, { wait: 2.4 }],
  heaven: k => clamp(k - 1), cam: [[0, HOUSE + 200, 420, 1700], [1, HOUSE + 200, 300, 2000], [2, 1000, -300, 2400], [3, 1000, -900, 2400], [4, 1000, -1300, 2200], [5, 1000, -1400, 2200], [6, 1000, -1400, 2200]],
  bank(k, t){ if(k < 2) for(let i=0;i<5;i++) bird(HOUSE - 200 + i*120 + t*20, 420 - i*16 + Math.sin(t*2 + i)*10, .5, t, '#FFFFFF', { fly: true }); },
  sky: true });

PARTS.push({ title: 'Beyond the curtain', scenes: S });
}
