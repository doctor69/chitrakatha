/* Part 20: Poop-poop! (chapter X, The Further Adventures of Toad, the end). Retold in simple words from Kenneth Grahame's text (1908). The songs are Grahame's own. */
{
const S = [];

S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, HIGHROAD - 1300, 520, 1300], [5, HIGHROAD - 300, 520, 1300]],
  cards: [{ text: 'With dry clothes, money in his pocket, home not far off, and a good meal inside him, Toad swelled with pride. “What a clever Toad I am!” he said, and made up a song in praise of himself.' },
    { who: 'Toad', lang: 'en', text: 'The world has held great Heroes,\nAs history-books have showed;\nBut never a name to go down to fame\nCompared with that of Toad!', at: [0, 0], id: 't' },
    { who: 'Toad', lang: 'en', text: 'The clever men at Oxford\nKnow all that there is to be knowed.\nBut they none of them know one half as much\nAs intelligent Mr. Toad!', at: [0, 0], id: 't' },
    { who: 'Toad', lang: 'en', text: 'The army all saluted\nAs they marched along the road.\nWas it the King? Or Kitchener?\nNo. It was Mr. Toad.', at: [0, 0], id: 't' },
    { who: 'Toad', lang: 'en', text: 'The Queen and her Ladies-in-waiting\nSat at the window and sewed.\nShe cried, “Look! who’s that handsome man?”\nThey answered, “Mr. Toad.”', at: [0, 0], id: 't' }],
  bank(k, t){ const x = lerp(HIGHROAD - 1500, HIGHROAD - 400, clamp(k/5)); act('toadWash', x, GY + 10, { dir: 1, walk: 1, ph: x/10, joy: 1, handN: k > 1 ? [34, -130 + Math.sin(t*3)*8] : undefined }); this.cards.forEach(d => { if(d.id) d.at = [x + 30, GY - 140]; }); } });

/* the motor-car */
stage(S, { at: HIGHROAD, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  back: (k, t, X) => { const cx = lerp(X - 1600, X - 60, seg(k, .2, 1.4)); car(cx, GY + 30, t, { speed: k < 1.4 ? 1 : 0, crew: [['chauffeur', 0, { dir: 1 }], ['motorist', -100, { dir: 1 }], ['motorist2', -170, { dir: 1 }]] }); },
  cast: [['toadWash', 280, { dir: -1, do: (k, t) => k < 1 ? { joy: 1 } : { sad: 1, kneel: 1 } }]],
  cards: [{ voice: 'Poop-poop!', text: 'On the high road a speck grew into something very familiar. “This is real life again!” cried Toad. “I’ll hail my brothers of the wheel!”' },
    'Then he went very pale, and his knees gave way under him. It was the very car he had stolen from the Red Lion, with the very same people in it!'] });
stage(S, { at: HIGHROAD, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  back: (k, t, X) => car(X - 60, GY + 30, t, { speed: 0, crew: [['chauffeur', 0, { dir: 1 }], ['motorist', -100, { dir: 1 }], ...(k > 1.4 ? [['toadWash', 40, { dir: 1, joy: 1, s: .9 }]] : [['motorist2', -170, { dir: 1 }]])] }),
  cast: [['toadWash', 280, { dir: -1, sit: 1, y: GY - 4, eyes: 'shut', out: 1.4 }], ['motorist2', 200, { dir: -1, in: .4, out: 1.4, handN: [40, -60] }]],
  cards: ['He sank in a heap in the road. “It’s all over! Prison again! Dry bread and water again!”', 'But the gentlemen only said, “Poor old thing! A washerwoman who has fainted in the road! Let’s take her to the village.” And they lifted him into the car on soft cushions.',
    'Toad opened one eye, then the other. Not recognised! His courage came back. “I’m much better, sir,” he said feebly. “Might I sit in front, beside the driver, for the fresh air?”'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'tense', sound: { wheels: 1 }, cam: [[0, HIGHROAD + 100, 520, 1200], [2.4, POND - 300, 520, 1200]],
  cards: [{ text: 'Soon the old fever mastered him. “Please, sir, might I try driving a little?” “Bravo, ma’am!” laughed the gentleman. “Let her have a try.”' },
    { text: 'Toad drove slowly at first, then faster, and faster. “Be careful, washerwoman!” they called, and that annoyed him.' },
    { text: '“Washerwoman indeed! I am the Toad, the motor-car snatcher, the prison-breaker, the Toad who always escapes! Sit still, and you shall know what driving really is!”' }],
  bank(k, t){ const x = lerp(HIGHROAD + 100, POND - 300, ease(clamp(k/2.6))); car(x, GY + 30, t, { speed: .4 + k*.5, crew: [['toadWash', 0, { dir: 1, joy: k > 2 ? 1 : 0 }], ['chauffeur', -60, { dir: 1, s: .9 }], ['motorist', -110, { dir: 1, mad: k > 2 ? 1 : 0 }], ['motorist2', -170, { dir: 1 }]] }); if(k > 2) dustCloud(x - 220, GY, t, 1, 1.6); } });
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', cam: [[0, POND - 300, 520, 1200], [1, POND, 520, 1200], [2.4, POND + 400, 520, 1200]],
  cards: [{ text: '“Seize him!” they cried, flinging themselves on him. “It’s the wicked Toad who stole our car!” With a half-turn of the wheel, Toad sent the car crashing through the hedge.' },
    { text: 'One mighty bound, and the car was churning in the mud of a horse-pond, while Toad flew through the air with the delicate curve of a swallow,' },
    { text: 'wondering whether he would turn into a Toad-bird, till he landed on his back with a thump in a soft meadow.' }],
  bank(k, t){ const cx = k < 1 ? lerp(POND - 500, POND, seg(k, .3, 1)) : POND; car(cx, GY + 30 + seg(k, .9, 1.2)*30, t, { speed: k < 1 ? 2 : 0, tilt: seg(k, .9, 1.2)*.3, crew: [['chauffeur', -60, { dir: 1, s: .9, mad: 1 }], ['motorist', -110, { dir: 1, mad: 1 }], ['motorist2', -170, { dir: 1, mad: 1 }], ...(k < 1 ? [['toadWash', 0, { dir: 1 }]] : [])] }); if(k > .9) splashAt(POND + 40, GY + 20, t, seg(k, .9, 1.6));
    if(k > 1){ const u = seg(k, 1, 2.6); act('toadWash', lerp(POND + 40, POND + 700, u), lerp(GY - 120, GY - 300, Math.sin(u*Math.PI)) + u*150, { dir: 1, noShadow: u < 1, joy: 1 }); } } });
stage(S, { at: POND + 900, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadWash', -100, { dir: 1, do: (k, t) => k < 1.4 ? { sit: 1, y: GY - 4, joy: 1 } : { joy: k < 2 ? 1 : 0, sad: k > 2.2 ? 1 : 0, walk: k > 2.4 ? 1.6 : 0, ph: t*12 } , move: [[2.4, 3.2, 700]] }], ['chauffeur', -620, { dir: 1, in: 2, move: [[2, 3.4, -250]] }], ['police', -700, { dir: 1, in: 2, move: [[2, 3.4, -330]] }], ['police2', -780, { dir: 1, in: 2, move: [[2, 3.4, -410]] }]],
  cards: ['He sat up and saw the gentlemen floundering in the pond, in their long coats. Toad laughed till he had to lie down again, and then he sang:',
    { who: 'Toad', lang: 'en', text: 'The motor-car went Poop-poop-poop,\nAs it raced along the road.\nWho was it steered it into a pond?\nIngenious Mr. Toad!', at: [POND + 830, GY - 130] },
    '“O, how clever I am! How very clev…” Then he looked round. O horror! Two fields off, the chauffeur and two large policemen were running towards him!'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'tense', cam: [[0, RATHOLE + 1500, 540, 1200], [2, RATHOLE + 400, 560, 1100], [3, RATHOLE + 120, 580, 900]],
  cards: [{ text: 'Toad pelted away, glancing back. Suddenly the ground failed under his feet, and, splash! he was in deep, rapid water. He had run straight into the river!' },
    { text: 'He rose to the surface and grabbed at the reeds along the bank, but the stream was too strong.' }, { text: 'At last, swept past a big dark hole in the bank, he caught the edge of a big dark hole in the bank, and held on.' },
    { text: 'Something bright twinkled in its depths, coming towards him, and a familiar face grew round it: brown and small, with whiskers. It was the Water Rat!' }],
  bank(k, t){ const x = k < .6 ? lerp(RATHOLE + 1900, RATHOLE + 1300, k/.6) : lerp(RATHOLE + 1300, RATHOLE + 60, seg(k, .6, 2.6)); if(k < .6) act('toadWash', x, GY + 10, { dir: -1, walk: 1.6, ph: x/6, sad: 1 }); else swimmer('toadWash', x, k < 2.6 ? 660 : lerp(660, 630, seg(k, 2.6, 3)), t, { dir: -1 }); if(k > 3.3) act('rat', RATHOLE - 10, 640 + (1 - seg(k, 3.3, 3.8))*20, { dir: 1, s: .6, noShadow: true }); if(k > .5 && k < .9) splashAt(RATHOLE + 1300, 670, t, seg(k, .5, .9)); } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Poop-poop!', scenes: S });
}
