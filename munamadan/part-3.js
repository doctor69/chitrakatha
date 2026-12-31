/* Part 3: Far apart. Pages 11-18: Muna alone at home, the rogue and the old go-between, Madan staying on in Lhasa, the dream of the buffalo.
   Includes Devkota's 2016 BS additions (the go-between's shame, Madan's trade and the lama's cure). Retold in simple words from the Nepali. */
{
const S = [];
const darkBuffalo = (x, y, s, t, run) => { c.save(); c.translate(x, y); cow(0, 0, s, t, run ? t*9 : 0, '#3A3436', true); c.restore(); };

/* Muna alone */
stage(S, { poem: [339, 355], at: HOUSE, light: ['day', 'day'], mood: 'sorrow', wide: 1150, near: 900,
  cast: [['muna', -40, { dir: 1, do: (k) => ({ sad: 1, nod: .2, handN: [26, -70] }) }], ['aama', 120, { dir: -1, sit: 1, y: 690, nod: .3, age: 1 }]],
  cards: [1.6, 'At home, Muna was lovely as a blooming lotus, like the moon peeping from the silver edge of a cloud. When she laughed, it rained pearls.',
    'Now she withered like a winter flower and rained tears. Wiping her long eyes, she looked after her mother-in-law.',
    'Long days, long nights. Dark nights and moonlit nights, even the moon looked sad. Her thoughts were with her star in Lhasa.',
    'She could not sleep for worry. Dreams were sweet, and she cried when she woke, because the dream had not taken her breath away with him.'] });

stage(S, { poem: [355, 367], at: ROOM, light: ['dusk', 'night'], mood: 'sorrow', inside: true, set: (k, t) => room(t, { night: k > 1.2 }), wide: 1000, near: 800,
  cast: [['muna', -60, { dir: 1, sit: 1, y: 690, do: () => ({ sad: 1, nod: .3 }) }]],
  cards: ['She hid her sorrow in her heart and never spoke of it, as a wounded bird hides its wound.',
    'A lamp shines brightest just before it goes out. A flower is loveliest as autumn comes. So her face, at parting, glowed with the light of sorrow.',
    'But a flower that blooms in the city is the prey of wicked people. The hand of man muddies clear water, and man scatters thorns on the road of man.'] });

/* the rogue at the window */
S.push({ poem: [367, 373], beats: true, light: ['gold', 'gold'], mood: 'tense', cards: [{ text: 'One day, as lovely Muna sat at the window, a rogue of the city saw her. She looked like a goddess fallen from heaven.' }, { text: 'From that moment he was like a madman. Round and round her house he walked.' }],
  cam: [[0, HOUSE, 470, 1100], [1, HOUSE + 60, 480, 1200], [2, HOUSE + 120, 470, 1300]],
  bank(k, t){ const k8 = .8; fade(1, () => { act('muna', HOUSE - 120*k8, 700 - 215*k8 + 40, { s: .5, dir: 1, sad: .7, noShadow: true }); }); const lap = (t*.2 + k*.3) % 1, gx = HOUSE - 330 + lap*780; act('gunda', k < .9 ? HOUSE + 320 : gx, 712, { dir: k < .9 ? -1 : 1, walk: k < .9 ? 0 : 1, ph: gx/14, t }); } });

/* the poet speaks */
S.push({ poem: [373, 390], beats: true, light: ['day', 'day'], mood: 'calm', cards: [{ text: 'When you see a beautiful rose, brother, do not touch it! A greedy look takes away its charm. Do not be wild.' }, { text: 'Greet the lovely things of creation with your eyes. Let only their scent touch you. Do not kill a flower that has God’s smile on it.' }],
  cam: [[0, PEEPAL - 40, 600, 700], [1, PEEPAL - 40, 600, 640], [2, PEEPAL - 40, 590, 700]],
  set(k, t){ const x = PEEPAL - 40, y = 712; c.strokeStyle = '#3E7A4A'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 10, y - 60, x + Math.sin(t)*3, y - 120); c.stroke(); for(let i=0;i<10;i++){ const a = i*TAU/10 + t*.05; c.fillStyle = i % 2 ? '#E8465A' : '#F0637E'; c.beginPath(); c.ellipse(x + Math.cos(a)*12, y - 128 + Math.sin(a)*9, 10, 7, a, 0, TAU); c.fill(); } c.fillStyle = '#C8203A'; c.beginPath(); c.arc(x, y - 128, 8, 0, TAU); c.fill(); for(let i=0;i<3;i++) bird(x + 90 + i*40, y - 220 - i*20 + Math.sin(t*2 + i)*10, .35, t, '#F2C43A', { fly: true }); } });

/* the go-between */
stage(S, { poem: [390, 412], at: ROOM, light: ['day', 'day'], mood: 'tense', inside: true, set: (k, t) => room(t), wide: 1000, near: 760,
  cast: [['muna', -70, { dir: 1, do: (k) => ({ mad: k > 4 ? .9 : 0, sad: k > 4 ? .3 : .6 }) }], ['naini', 90, { dir: -1, do: (k, t) => ({ nod: k > 6 ? .4 : 0, sad: k > 6 ? 1 : 0, handN: k > 6 ? [30, -110] : [30, -100 + Math.sin(t*3)*4] }) }]],
  cards: ['Then an old go-between came to the house, smiling sweetly, laughing shyly behind her hand.',
    ['naini', 'What tender pretty feet you have, like Lakshmi’s, blooming on a lotus! Pearl teeth! A diamond laugh! Your smile could enchant anyone.'],
    ['naini', 'It is six months since your husband went to Lhasa. Has he forgotten you among the young women there? It hurts me to see you left like this.'],
    ['naini', 'A drop of youth on a lotus leaf does not stay for long. A thousand men would die for one look at your face. What is a wandering bee of a husband worth?'],
    'Muna’s cheeks burned like fire. Lightning flashed in her eyes and was gone. Holding herself back, she answered kindly.',
    ['muna', 'Naini, don’t take me for someone like that! Take these words to ears that want them. You will find plenty of city worms to buy the jewel of youth.'],
    ['muna', 'You could pull down the moon or lift the Himalaya, but don’t spin this net to shake my mind. A heart given once belongs to him alone.'] ] });

stage(S, { poem: [412, 440], at: ROOM + 20, light: ['day', 'gold'], mood: 'heaven', inside: true, set: (k, t) => room(t), wide: 1000, near: 760,
  cast: [['muna', -70, { dir: 1, do: () => ({ sad: .2 }) }], ['naini', 90, { dir: -1, do: (k, t) => ({ nod: .4, sad: 1, handN: k > 4 ? [26, -118] : undefined, handF: k > 4 ? [22, -116] : undefined }) }]],
  cards: [['muna', 'If I am tested, I will walk through the flames of the funeral fire and live again in heaven at his feet.'],
    ['muna', 'God made this golden body for a few short days. How could I smear it with mud before my Father above? A human life, once lost, does not come back.'],
    ['muna', 'Women carry the weight of creation and the future of the world. The moon has a stain, but a faithful wife’s heart has none.'],
    ['muna', 'Your eyes are wet, Naini. I am glad to see those tears. Tears wash the dirt from the heart. Until you change, don’t come near my door.'],
    ['naini', 'Forgive me, my lady. Forgive my fault.'],
    'She folded her hands, her cheeks burning with shame. From that day she sang hymns to Krishna. A faithful woman’s words have the power to wake even a fallen soul.'] });

/* Madan in Lhasa */
S.push({ poem: [440, 451], beats: true, light: ['day', 'day'], mood: 'merry', cards: [{ text: 'In Lhasa, the Singdongkar hill glowed like fire. The flower garden of Tashilingka swung in the wind, and the lake of Lukhang shone below the Potala’s golden roofs.' }, { text: 'A bright new land, gold and musk everywhere. Madan made friends, learned the new ways, and stayed. He forgot his home.' }, { text: 'Using the merchant’s money, he traded. Within three months his savings grew: real musk, shilajit and fine herbs, and goods of gold sold at a good profit.' }],
  cam: [[0, POTALA, 360, 2000], [1, BAZAAR, 450, 1400], [2, BAZAAR - 60, 480, 1100], [3, BAZAAR - 60, 480, 1100]],
  bank(k, t){ passers(BAZAAR - 600, BAZAAR + 600, 690, 6, t, 22, ['lama', 'bhoteni', 'bhote', 'lama', 'sherpa', 'bhoteni'], .6); c.fillStyle = '#8A5A3A'; c.fillRect(BAZAAR - 150, 650, 180, 12); ['#E3B04B', '#C8483A', '#F2EAD8', '#6A4A3A'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.ellipse(BAZAAR - 120 + i*40, 642, 16, 10, 0, 0, TAU); c.fill(); }); act('madanTibet', BAZAAR - 60, 710, { dir: 1, t, handN: [30, -96 + Math.sin(t*3)*4] }); act('bhoteni', BAZAAR + 70, 712, { dir: -1, t }); act('sahu', BAZAAR - 200, 708, { dir: 1, t, crown: 'fur' }); } });

stage(S, { poem: [467, 482], at: POTALA + 600, light: ['day', 'day'], mood: 'calm', wide: 1100, near: 850,
  cast: [['lama', 80, { dir: -1, do: (k, t) => ({ nod: k < 1.2 ? .25 + Math.sin(t*5)*.05 : 0, handN: k < 1.2 ? [16, -110] : [24, -96] }) }], ['madanTibet', -70, { id: 'madan', dir: 1, do: (k) => ({ handN: k > .3 && k < 1.2 ? [40, -100] : undefined }) }]],
  cards: ['A rich lama suffered from asthma. Madan gave him some medicine, and his breathing pain went away.', 'The lama rewarded him. Madan’s fortune was made: a heap of gold more than he had ever dreamed of.'] });

S.push({ poem: [451, 467], beats: true, light: ['gold', 'night'], mood: 'sorrow', lightBy: 3, cards: [{ text: 'Six months passed, then seven. Then one evening his heart gave a jolt: darling Muna, and his poor mother!' }, { text: 'A pigeon flew over the city and the forest, and his heart flew home with it. He saw his mother sick, and Muna’s long eyes swollen from crying.' }, { text: 'The gompa bell rang. The mountain shadows grew long. A cold wind woke him from his dream, and he saw the moon wrapped in sheep’s wool.' }, { text: 'Mother and Muna danced before his eyes. He lay awake all night, and the bed pricked him.' }],
  cam: [[0, POTALA + 300, 420, 1300], [1, POTALA + 300, 380, 1500], [2, POTALA + 200, 400, 1400], [3, POTALA + 300, 460, 1100], [4, POTALA + 300, 470, 1000]],
  over(k, t){ if(k > .8 && k < 2.2){ const q = clamp((k - .8)/1.4); bird(lerp(sx(POTALA + 200), W*1.1, q), lerp(sy(560), H*.15, q), 1, t, '#B8BCCC', { fly: true, dir: -1 }); land(); } },
  bank(k, t){ act('madanTibet', POTALA + 300, 708, { dir: -1, t, sad: 1, nod: .25, sit: k > 3 ? 1 : 0 }); } });

S.push({ poem: [481, 485], beats: true, light: ['dawn', 'day'], mood: 'merry', cards: [{ text: 'Now he wanted only to go home to Nepal. He hid his bags of gold and his bundles of musk, said goodbye, and set out, calling on God.' }],
  cam: [[0, YUTHOK - 300, 460, 1400], [1, YUTHOK + 100, 460, 1500]],
  bank(k, t){ const x = lerp(YUTHOK - 500, YUTHOK + 500, clamp(k)); act('madanTibet', x, 708, { walk: 1, ph: x/14, t, handN: [18, -84] }); } });

/* the dream of the buffalo */
stage(S, { poem: [485, 524], at: ROOM - 60, light: ['night', 'dawn'], mood: 'tense', lightBy: 4, inside: true, set: (k, t) => { room(t, { night: k < 3 }); if(k < 1){ fade(bell(k, 0, 1, .3), () => { c.fillStyle = 'rgba(40,30,50,.35)'; c.fillRect(ROOM - 1700, -600, 3400, 1600); darkBuffalo(ROOM - 220 + k*260, 712, 1.3, t, true); }); } },
  wide: 1000, near: 780,
  cast: [['muna', -80, { dir: 1, do: (k) => ({ sad: 1, mad: k < 2 ? .5 : 0 }) }], ['aama', 80, { dir: -1, do: () => ({ handN: [30, -120] }) }]],
  cards: [['muna', 'What a dream I had tonight! A buffalo chased me and threw me down in the mud. My heart shakes when I think of it, Bajyai!'],
    ['aama', 'My daughter-in-law, a winter dream does no harm. Forget it, don’t tremble. I lay my grey head over everything bad. Don’t shake like that, my child.'],
    ['muna', 'My right eye keeps twitching, and my heart aches. My head spins. My own mother and father are in heaven. You are my mother and my father now.'],
    ['aama', 'We have never wished anyone harm. No shadow of sin has come into our little house. God sees the pain of simple people. If his thunderbolt falls, let it fall on me.'],
    ['muna', 'It has been so long, and no news from Lhasa. We live on the hope of a letter.'],
    ['aama', 'A trader is busy and has no time. He must have meant to write and forgotten. The forest road is long, over hills and thorns, and letters are slow to come.'],
    ['muna', 'Still a cloud covers my heart. Like a dry leaf in winter I shiver in the breath of the Himalaya. My mind looks north to the mountains, and I cannot be still.'],
    ['aama', 'Don’t grieve, my child. That is how it is. We have touched the world gently, like a flower. Neither man nor God will touch us with thorns.'], 2] });

PARTS.push({ title: 'Far apart', scenes: S });
}
