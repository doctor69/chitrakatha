/* Part 10: Mr. Toad (chapter VI, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const HALL = INSIDE.hall;
const smoking = (k, t) => room(t, HALL, { wall: 'panel', floor: 'boards', fire: -420, window: { x: 300, kind: 'tudor', w: 160, h: 200, y: 360 }, things: [F.rug(-100, 600, '#6A2A3A'), F.armchair(-200, '#3A5A3A'), F.picture(40, 420, '#7A6A3A'), F.door(640, '#4A2E1E')] });
const bedroom = (k, t) => room(t, HALL + 2400, { wall: 'plaster', floor: 'boards', window: { x: 360, kind: 'tudor', w: 170, h: 220, y: 380 }, things: [F.bed(-260, 300, '#E8E0F0'), F.door(-720, '#4A2E1E'), F.picture(60, 420, '#4A6A8A')] });
const chairCar = (X, t) => { c.fillStyle = '#7A4A2A'; for(const [dx, dy] of [[-60, 0], [60, 0], [-60, 70], [60, 70]]){ c.fillRect(X + dx - 26, GY - 70 + dy*.2, 52, 10); c.fillRect(X + dx - 26, GY - 140 + dy*.2, 8, 80); c.fillRect(X + dx + 18, GY - 60 + dy*.2, 6, 60); } };
const sheets = (X, a) => { c.strokeStyle = '#F2F0EA'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, 300); for(let i=1;i<=8;i++) c.lineTo(X + Math.sin(i*1.3)*8, lerp(300, 300 + 390*a, i/8)); c.stroke(); c.fillStyle = '#E8E4DC'; for(let i=1;i<8;i++) { if(i/8 > a) break; c.beginPath(); c.arc(X + Math.sin(i*1.3)*8, 300 + 390*a*i/8, 9, 0, TAU); c.fill(); } };

/* the hour of Toad */
stage(S, { at: RATHOLE - 200, light: ['day', 'day'], mood: 'calm', wide: 1100, near: 800,
  back: (k, t, X) => boat(X + 260, 640, t, { tip: .02 }),
  cast: [['rat', 120, { dir: 1, kneel: 1, handN: [40, -50], carry: brushes }], ['mole', 0, { dir: 1, kneel: 1, handN: [40, -50] }], ['badger', -560, { dir: 1, in: 1, move: [[1, 2, -200]] }]],
  cards: ['One bright morning in early summer, the Mole and the Rat had been up since dawn, painting and varnishing, and mending paddles.', 'They were just finishing breakfast when there came a heavy knock at the door. There stood the Badger, who had never been known to pay a call on anybody.', ['badger', 'The hour has come!'], ['rat', 'What hour?'],
    ['badger', 'Why, Toad’s hour! I said I’d take him in hand when winter was over. A new, very powerful motor-car is arriving at Toad Hall this morning. Come with me, both of you, at once.'],
    ['rat', 'Right you are! We’ll convert him! He’ll be the most converted Toad that ever was!'] ] });
stage(S, { at: TOADHALL + 200, light: ['day', 'day'], mood: 'tense', wide: 1300, near: 900,
  back: (k, t, X) => car(X + 300, GY + 30, t, { crew: [['chauffeur', 0, { dir: -1 }]], dir: -1 }),
  cast: [['badger', -500, { dir: 1, move: [[0, 1, -200]] }], ['rat', -620, { dir: 1, move: [[0, 1, -320]] }], ['mole', -720, { dir: 1, move: [[0, 1, -420]] }], ['toadMotor', 0, { dir: -1, in: 1.2, joy: 1, move: [[1.2, 2, -60]] }]],
  cards: ['They set off up the road, the Badger leading. At Toad Hall, just as he had said, a shiny new motor-car of great size, painted bright red, stood in front of the house.', 'The door was flung open, and out swaggered Mr. Toad, in goggles, cap, gaiters and an enormous overcoat, drawing on his great gloves.', ['toadMotor', 'Hullo! Come on, you fellows! You’re just in time to come with me for a jolly… to come for a jolly… for a… er… jolly…'],
    'His hearty voice faltered and fell away as he saw the stern, unbending looks on the faces of his silent friends.', ['badger', 'Take him inside.'], ['badger', 'You won’t be wanted today. Mr. Toad has changed his mind about the car.'] ] });
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadMotor', 0, { dir: 1, do: (k, t) => k > 2 && k < 4 ? { kneel: 1, mad: 1 } : {} }], ['rat', -140, { dir: 1, do: (k) => k > 2 && k < 4 ? { kneel: 1 } : {} }], ['mole', 160, { dir: -1, do: (k) => k > 2.4 && k < 4 ? { kneel: 1, handN: [40, -40] } : {} }], ['badger', 340, { dir: -1 }]],
  cards: [['badger', 'Now then! First of all, take those ridiculous things off!'], ['toadMotor', 'Shan’t! What is the meaning of this gross outrage? I demand an instant explanation.'], ['badger', 'Take them off him, then, you two.'],
    'The Rat sat on Toad, kicking and calling names, while the Mole got his motor-clothes off him bit by bit. Then, no longer the Terror of the Highway, Toad giggled feebly.',
    ['badger', 'You’ve ignored all our warnings, Toad. You’re squandering your father’s money, and giving us animals a bad name with your smashes and your rows with the police.'], ['badger', 'Independence is all very well, but we animals never let our friends make fools of themselves beyond a certain limit. You’re a good fellow in many ways. Now come into the smoking-room, and hear some facts about yourself.'] ] });

/* the sermon, and the relapse */
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadPlain', -60, { dir: 1, sad: 1, in: 1.6, move: [[1.6, 2.2, 60]] }], ['badger', -200, { dir: 1, in: 1.6, move: [[1.6, 2.2, -80]] }], ['rat', 260, { dir: -1, sit: 1, y: 690 }], ['mole', 380, { dir: -1, sit: 1, y: 690 }]],
  cards: ['Through the door came the long drone of the Badger’s voice, and soon, long-drawn sobs from Toad, who was a soft-hearted fellow.', 'After three-quarters of an hour the Badger came out, leading a limp Toad, his cheeks furrowed with tears.',
    ['badger', 'My friends, Toad has seen the error of his ways. He is truly sorry, and will give up motor-cars for ever.'], ['mole', 'That is very good news.'], ['rat', 'Very good news indeed, if only… if only…'], 'For the Rat thought he saw a twinkle in Toad’s sorrowful eye.'] });
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadPlain', 60, { dir: 1, do: (k) => ({ sad: k < 2 ? .6 : 0, joy: k > 2 ? 1 : 0 }) }], ['badger', -80, { dir: 1, do: (k) => ({ mad: k > 2 ? 1 : 0 }) }], ['rat', 260, { dir: -1, sit: 1, y: 690 }], ['mole', 380, { dir: -1, sit: 1, y: 690 }]],
  cards: [['badger', 'Toad, repeat before your friends what you admitted to me just now. You are sorry, and you see the folly of it all?'],
    'There was a long, long pause. Toad looked desperately this way and that, while the others waited in grave silence.', ['toadPlain', 'No! I’m not sorry. And it wasn’t folly at all! It was simply glorious!'],
    ['badger', 'What? You backsliding animal! Didn’t you tell me just now, in there…'], ['toadPlain', 'O, I’d have said anything in there. You’re so eloquent, dear Badger. But I’m not a bit sorry.'],
    ['badger', 'Then you don’t promise never to touch a motor-car again?'], ['toadPlain', 'Certainly not! On the contrary, I faithfully promise that the very first motor-car I see, poop-poop! off I go in it!'],
    ['badger', 'Very well. Then we’ll try force. Lock him in his bedroom, you two. We’ll stay with you, Toad, till you’re cured.'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Hour of Toad', scenes: S });
}
