/* Part 11: Toad Escapes (chapter VI, the middle part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const HALL = INSIDE.hall;
const smoking = (k, t) => room(t, HALL, { wall: 'panel', floor: 'boards', fire: -420, window: { x: 300, kind: 'tudor', w: 160, h: 200, y: 360 }, things: [F.rug(-100, 600, '#6A2A3A'), F.armchair(-200, '#3A5A3A'), F.picture(40, 420, '#7A6A3A'), F.door(640, '#4A2E1E')] });
const bedroom = (k, t) => room(t, HALL + 2400, { wall: 'plaster', floor: 'boards', window: { x: 360, kind: 'tudor', w: 170, h: 220, y: 380 }, things: [F.bed(-260, 300, '#E8E0F0'), F.door(-720, '#4A2E1E'), F.picture(60, 420, '#4A6A8A')] });
const chairCar = (X, t) => { c.fillStyle = '#7A4A2A'; for(const [dx, dy] of [[-60, 0], [60, 0], [-60, 70], [60, 70]]){ c.fillRect(X + dx - 26, GY - 70 + dy*.2, 52, 10); c.fillRect(X + dx - 26, GY - 140 + dy*.2, 8, 80); c.fillRect(X + dx + 18, GY - 60 + dy*.2, 6, 60); } };
const sheets = (X, a) => { c.strokeStyle = '#F2F0EA'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, 300); for(let i=1;i<=8;i++) c.lineTo(X + Math.sin(i*1.3)*8, lerp(300, 300 + 390*a, i/8)); c.stroke(); c.fillStyle = '#E8E4DC'; for(let i=1;i<8;i++) { if(i/8 > a) break; c.beginPath(); c.arc(X + Math.sin(i*1.3)*8, 300 + 390*a*i/8, 9, 0, TAU); c.fill(); } };

/* locked in his room */
stage(S, { at: HALL + 2400, inside: true, set: (k, t) => { bedroom(k, t); chairCar(HALL + 2400 + 140, t); }, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadPlain', 140, { dir: 1, do: (k, t) => k < 2.2 ? { kneel: 1, joy: 1, y: GY - 30, handN: [40, -110 + Math.sin(t*9)*8], talk: true } : k < 3 ? { y: GY - 60 - Math.abs(Math.sin(t*5))*60 } : { sit: 1, sad: .6, eyes: 'shut' } }]],
  cards: ['Toad shouted abuse through the keyhole. But the friends took turns to watch him, day and night.',
    { voice: 'Poop-poop!', text: 'In his fits, Toad would set the bedroom chairs out like a motor-car, crouch on the front one making ghastly noises, then turn a somersault and lie among the ruins, quite satisfied.' },
    'In time the fits grew rarer, and Toad grew languid and depressed.'] });

/* the escape */
stage(S, { at: HALL + 2400, inside: true, set: bedroom, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  cast: [['badger', 200, { dir: -1 }], ['rat', 40, { dir: 1 }]],
  cards: ['One fine morning the Rat came to take his turn.', ['badger', 'Toad’s still in bed. Now look here, Rat! When Toad’s quiet and submissive, he’s at his artfullest. There’s sure to be something up.'] ] });
stage(S, { at: HALL + 2400, inside: true, set: bedroom, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  cast: [['toadPlain', -260, { dir: 1, draw: (x, y, t, o, k) => lying('toadPlain', x + 20, y - 112, { eyes: k > .5 && k < 4 ? 'shut' : 'open' }) }], ['rat', 100, { dir: -1, out: 3, move: [[2.4, 3, -620]] }]],
  cards: [['rat', 'How are you today, old chap?'], ['toadPlain', 'Dear Ratty! I must beg you, for the last time, probably, to fetch the doctor. And would you ask the lawyer to step up too? There are moments when one must face disagreeable tasks.'],
    ['rat', 'A lawyer! O, he must be really bad!'], 'So the Rat ran off to the village, though he did not forget to lock the door behind him.'] });
stage(S, { at: HALL + 2400, inside: true, set: bedroom, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadSuit', -160, { dir: 1, joy: 1, move: [[1, 1.6, 120], [2, 2.8, 360]], do: (k, t) => ({ carry: k > 1 && k < 2.6 ? coins : null, handN: [30, -80] }), out: 2.8 }]],
  front: (k, t) => { if(k > 1.8) sheets(HALL + 2400 + 360, seg(k, 1.8, 2.6)); },
  cards: ['The moment the key turned, Toad hopped out of bed, laughing.', 'He put on his smartest suit, filled his pockets with cash from the dressing-table,', 'tied his sheets into a rope, fastened it to the Tudor window, slid lightly to the ground,'] });
stage(S, { at: TOADHALL, light: ['day', 'day'], mood: 'merry', wide: 1200, near: 900, back: (k, t, X) => sheets(X + 230, 1),
  cast: [['toadSuit', 230, { dir: 1, y: 340, move: [[0, .6, 230, 704], [.6, 2, 900]], joy: 1 }]],
  cards: ['and, taking the opposite direction to the Rat, marched off light-heartedly, whistling a merry tune.'] });

/* the friends find out */
stage(S, { at: HALL, inside: true, set: (k, t) => { room(t, HALL, { wall: 'panel', floor: 'boards', window: { x: 300, kind: 'tudor', w: 160, h: 200, y: 360 }, things: [F.table(0, 460), F.picture(-300, 420, '#7A6A3A')] }); F.supper(0, 380, ['bread', 'cheese', 'jug'])(t, HALL, 700); }, light: ['day', 'day'], mood: 'sorrow', wide: 1100, near: 800,
  cast: [['badger', -160, { dir: 1, sit: 1, y: 690, mad: .6 }], ['rat', 60, { dir: -1, sit: 1, y: 690, sad: 1 }], ['mole', 220, { dir: -1, sit: 1, y: 690 }]],
  cards: ['It was a gloomy luncheon for the Rat, when he had to tell the others his story. The Badger’s remarks may be imagined. Even the Mole could not help saying:',
    ['mole', 'You’ve been a bit of a duffer this time, Ratty! Toad, too, of all animals!'], ['rat', 'He did it awfully well.'], ['badger', 'He did you awfully well! We’d better stay on at Toad Hall. Toad may be brought back at any moment, on a stretcher, or between two policemen.'] ] });

/* Toad on the high road */
stage(S, { at: HIGHROAD - 600, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadSuit', -400, { dir: 1, joy: 1, move: [[0, 2, 400]], do: (k, t) => ({ walk: 1, ph: t*6, handN: k > 1 ? [34, -130] : undefined }) }]],
  cards: ['Meanwhile Toad, miles away, almost danced along the high road, while his heart sang a song of self-praise.',
    ['toadSuit', 'Smart piece of work that! Brain against brute force, and brain came out on the top, as it’s bound to do. Poor old Ratty! My! won’t he catch it when the Badger gets back!'],
    ['toadSuit', 'A worthy fellow, Ratty, but very little intelligence. I must take him in hand some day.'] ] });
stage(S, { at: TOWN + 200, light: ['day', 'day'], mood: 'merry', wide: 1200, near: 860,
  cast: [['toadSuit', -500, { dir: 1, move: [[0, .8, -60]], out: .9 }]],
  cards: ['In a little town, the sign of “The Red Lion” reminded him that he had not breakfasted. He marched in, and ordered the best luncheon to be had.'] });
stage(S, { at: TOWN, light: ['day', 'day'], mood: 'tense', wide: 1200, near: 860,
  back: (k, t, X) => car(lerp(X + 1300, X + 260, seg(k, 0, 1)), GY + 30, t, { crew: k < 1.4 ? [['motorist', 0, { dir: -1 }], ['motorist2', -100, { dir: -1 }]] : [], dir: -1, speed: k < 1 ? 1 : 0 }),
  cast: [['motorist', 260, { dir: -1, in: 1.2, out: 2, move: [[1.4, 2, -60]] }], ['motorist2', 360, { dir: -1, in: 1.2, out: 2, move: [[1.4, 2, 0]] }]],
  cards: [{ voice: 'Poop-poop!', text: 'Half-way through his meal, a familiar sound made him tremble all over. A car turned into the inn-yard, and Toad had to hold on to the table leg.' },
    'In came the motoring party, hungry and gay, full of their ride.'] });
stage(S, { at: TOWN + 260, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  back: (k, t, X) => car(X, GY + 30, t, { crew: [], dir: -1, speed: 0 }),
  cast: [['toadSuit', -360, { dir: 1, move: [[.5, 1.5, -150]], do: (k, t) => ({ handN: k > 2 ? [40, -90 + Math.sin(t*10)*20] : undefined, joy: k > 1.6 ? 1 : 0 }) }]],
  cards: ['At last Toad could stand it no longer. He paid his bill, and sauntered round to the inn-yard.', ['toadSuit', 'There cannot be any harm, in my only just looking at it!'],
    'The car stood quite alone, everyone being at dinner. Toad walked slowly round it, musing deeply.', ['toadSuit', 'I wonder if this sort of car starts easily?'],
    'Next moment, hardly knowing how, he was turning the handle. As the engine roared, the old passion seized Toad, body and soul.'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'merry', sound: { wheels: 1 }, cam: [[0, TOWN + 300, 520, 1300], [1, TOWN + 1200, 520, 1300], [2, CASTLE + 2400, 520, 1400]],
  cards: [{ text: 'As if in a dream, he was in the driver’s seat, and out through the archway, all sense of right and wrong forgotten.' },
    { text: 'As the car leapt forth on the open road, he was Toad once more, Toad at his best and highest,' },
    { voice: 'Poop-poop!', text: 'Toad the terror, the traffic-queller, the Lord of the lone trail, before whom all must give way or be smitten into nothingness and everlasting night!' }],
  bank(k, t){ const x = k < 1 ? lerp(TOWN + 260, TOWN + 1100, ease(k)) : lerp(TOWN + 1100, CASTLE + 2900, seg(k, 1, 2.4)); car(x, GY + 30, t, { crew: [['toadMotor', 0, { dir: 1, joy: 1 }]], dir: 1, speed: k < 1 ? 1 : 2.2 }); dustCloud(x - 220, GY, t, clamp(k*2), 1.6); } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Toad Escapes', scenes: S });
}
