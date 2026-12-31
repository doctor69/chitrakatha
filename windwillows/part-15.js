/* Part 15: The Gaoler's Daughter (chapter VIII, Toad's Adventures, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const CELL = INSIDE.cell;
const dungeon = (k, t) => room(t, CELL, { wall: 'stone', floor: 'straw', window: { x: 200, kind: 'barred', w: 90, h: 90, y: 440 }, things: [F.door(-420, '#3A3A3E', false)] });
const sunCell = (k, t) => { dungeon(k, t); glow(CELL + 200, 300, 220, 'rgba(255,240,200,.5)', .5); };

stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'sorrow', wide: 1000, near: 760,
  cast: [['toadSuit', 60, { dir: -1, sit: 1, y: 690, sad: 1 }], ['daughter', -300, { dir: 1, in: 1, move: [[1, 1.8, -100]], do: (k) => ({ carry: k > 2 ? plate : null, handN: [30, -80] }) }]],
  cards: ['Now the gaoler had a daughter, a good-hearted girl who was particularly fond of animals. She kept a canary, some piebald mice and a restless squirrel.',
    '“Father,” she said one day, “I can’t bear to see that poor beast so unhappy and thin! Let me have the managing of him.” Her father, quite tired of Toad’s sulks, said she could do as she liked.', ['daughter', 'Now, cheer up, Toad, and dry your eyes. Do try to eat a bit of dinner. I’ve brought you some of mine, hot from the oven!'] ] });
stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'love', wide: 1000, near: 760,
  cast: [['toadSuit', 60, { dir: -1, sit: 1, y: 690, do: (k) => ({ sad: k < 1 ? 1 : 0, eyes: k < .8 ? 'shut' : 'open' }) }], ['daughter', -200, { dir: 1, out: .6, move: [[.2, .6, -500]] }]],
  back: (k, t, X) => { c.fillStyle = '#E8E0D0'; c.beginPath(); c.ellipse(X - 40, GY + 6, 34, 9, 0, 0, TAU); c.fill(); if(k > .6) for(let i=0;i<3;i++){ c.strokeStyle = `rgba(255,255,255,${.3 + Math.sin(t*2 + i)*.2})`; c.lineWidth = 3; c.beginPath(); c.moveTo(X - 50 + i*12, GY - 4); c.quadraticCurveTo(X - 40 + i*12 + Math.sin(t*2 + i)*8, GY - 40, X - 50 + i*12, GY - 80); c.stroke(); } },
  cards: ['It was bubble-and-squeak, and Toad still wailed and refused to be comforted. So the wise girl left it and went away.',
    'But the smell of hot cabbage stayed behind. Between his sobs, Toad sniffed, and began to think of broad meadows, of kitchen-gardens and snap-dragon beset by bees, and the comforting clink of dishes at Toad Hall.',
    'The cell took on a rosy tinge. He thought of his friends, and of lawyers, and of his own great cleverness.'] });
stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'merry', wide: 1000, near: 760,
  cast: [['toadSuit', 60, { dir: -1, sit: 1, y: 690, joy: 1, do: (k) => ({ carry: k > .6 ? mug : null, handN: [30, -80] }) }], ['daughter', -160, { dir: 1, sit: 1, y: 690 }]],
  back: (k, t, X) => { c.fillStyle = '#8A6A4A'; c.fillRect(X - 70, GY - 20, 90, 8); c.fillStyle = '#E8B860'; for(let i=0;i<4;i++) c.fillRect(X - 64 + i*20, GY - 34, 16, 14); },
  cards: ['Later she came back with a cup of fragrant tea, and hot buttered toast cut thick, the butter running through the holes in golden drops. The smell of it talked of warm kitchens and cosy firesides.',
    'Toad sat up, dried his eyes, munched his toast, and soon was talking freely about himself and how important he was.', ['daughter', 'Tell me about Toad Hall. It sounds beautiful.'],
    ['toadSuit', 'Toad Hall is an eligible gentleman’s residence, dating in part from the fourteenth century, with every modern convenience. Five minutes from church, post-office and golf-links…'],
    ['daughter', 'Bless the animal! I don’t want to take it. Tell me something real about it.'] ] });
stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'love', wide: 1000, near: 760,
  cast: [['toadSuit', 60, { dir: -1, sit: 1, y: 690, joy: 1 }], ['daughter', -160, { dir: 1, sit: 1, y: 690, do: (k) => k > 2 ? { sit: 0 } : {} }]],
  cards: ['So he told her about the boat-house and the fish-pond, the stables and the hen-house, the linen-presses (she liked that bit), and the banqueting-hall, where Toad was at his best, singing songs and telling stories.',
    'That night Toad was his old self-satisfied self. He sang a little song, curled up in the straw, and had the pleasantest of dreams.'] });

/* the plan */
stage(S, { at: CELL, inside: true, set: sunCell, light: ['day', 'day'], mood: 'calm', wide: 1000, near: 760,
  cast: [['toadSuit', 60, { dir: -1, do: (k) => ({ mad: k > 3 && k < 4.4 ? .8 : 0, joy: k > 4.4 ? .6 : 0 }) }], ['daughter', -160, { dir: 1 }]],
  cards: ['As the dreary days went on, the girl thought it a great shame that a poor little animal should be locked up for so small an offence. Toad, in his vanity, thought she was growing fond of him.', ['daughter', 'Toad, just listen, please. I have an aunt who is a washerwoman.'],
    ['toadSuit', 'There, there, never mind. Think no more about it. I have several aunts who ought to be washerwomen.'],
    ['daughter', 'Do be quiet, Toad. You talk too much. She does the prisoners’ washing. You’re rich, and she’s poor. For a few pounds she might lend you her dress and bonnet, and you could walk out as the washerwoman. You’re very alike, particularly about the figure.'],
    ['toadSuit', 'We’re not! I have a very elegant figure, for what I am.'], ['daughter', 'So has my aunt, for what she is. You horrid, proud, ungrateful animal, when I’m trying to help you!'],
    'Honest Toad was always ready to admit he was wrong. “You are a good, kind, clever girl,” he said, “and I am a proud and stupid toad. Introduce me to your worthy aunt.”'] });
stage(S, { at: CELL, inside: true, set: sunCell, light: ['dusk', 'dusk'], mood: 'merry', wide: 1000, near: 760,
  back: (k, t, X) => { if(k > .6 && k < 2.4){ c.fillStyle = '#E8C04A'; for(let i=0;i<6;i++){ c.beginPath(); c.ellipse(X - 20 + i*14, GY - 2, 7, 3, 0, 0, TAU); c.fill(); } } },
  cast: [['aunt', -220, { dir: 1, carry: bundle, handN: [30, -60], do: (k) => k > 2.6 ? { sit: 1, y: 690, dir: 1, handN: [10, -40], carry: null } : {} }], ['daughter', -360, { dir: 1 }], ['toadSuit', 100, { dir: -1 }]],
  cards: ['Next evening the aunt came, with Toad’s washing in a towel. Some gold sovereigns on the table settled the matter, and Toad got a cotton print gown, an apron, a shawl and a rusty black bonnet.', 'The old lady asked only to be tied up and left in a corner, so that she might keep her job. Toad was delighted. It would keep his name as a desperate and dangerous fellow.'] });
stage(S, { at: CELL, inside: true, set: sunCell, light: ['dusk', 'dusk'], mood: 'merry', wide: 1000, near: 760,
  cast: [['aunt', -220, { dir: 1, sit: 1, y: 690, handN: [10, -40] }], ['daughter', 160, { dir: -1, joy: 1, do: (k, t) => k < 1.4 ? { handN: [36, -90 + Math.sin(t*8)*6] } : {} }], ['toadWash', 0, { dir: 1 }]],
  cards: ['“Take off that coat and waistcoat,” laughed the girl. “You’re fat enough as it is.” She hooked him into the gown and tied the bonnet under his chin.',
    ['daughter', 'You’re the very image of her, only never so respectable. Good-bye, Toad, and good luck.'],
    ['daughter', 'And if anyone says anything to you, as they probably will, being but men, you can chaff back a bit, of course. But remember you’re a widow woman, quite alone in the world, with a character to lose.'] ] });

/* out of the castle */
S.push({ beats: true, light: ['dusk', 'dusk'], mood: 'merry', cam: [[0, CASTLE - 100, 520, 1100], [2, CASTLE - 900, 520, 1300]],
  cards: [{ text: 'With a quaking heart Toad set forth. But the washerwoman’s squat figure was a passport for every barred door. Warders hurried him through, and soldiers joked with him.' },
    { text: 'At last he dodged the outspread arms of the last warder, begging for one farewell embrace.' },
    { text: 'But at last he heard the wicket-gate in the great outer door click behind him, felt the fresh air of the outer world upon his anxious brow, and knew that he was free!' }],
  bank(k, t){ const x = lerp(CASTLE + 20, CASTLE - 1000, seg(k, .3, 2.8)); act('soldier', CASTLE - 260, GY - 6, { dir: 1, carry: halberd, handN: [30, -90], talk: k < 2 }); act('warder', CASTLE + 200, GY - 6, { dir: -1, handN: k > 1.6 && k < 2.6 ? [40, -110] : undefined }); fade(seg(k, .2, .5), () => act('toadWash', x, GY + 10, { dir: -1, walk: 1, ph: x/10 })); } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Gaoler’s Daughter', scenes: S });
}
