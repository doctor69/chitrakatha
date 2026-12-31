/* Part 24: No Speeches and No Songs (chapter XII, the middle part). Retold in simple words from Kenneth Grahame's text (1908). Toad's song is Grahame's own. */
{
const S = [];
const HALL = INSIDE.hall;
const hall = (k, t, X, food = true) => { room(t, X, { wall: 'panel', floor: 'boards', beams: true, window: [{ x: -520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }, { x: 520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }], things: [F.table(0, 900), F.door(-860, '#4A2E1E')], glowAt: [[0, 300, 600, .4]] });
  if(food) F.supper(0, 820, ['pie', 'jug', 'cheese', 'bread', 'pie', 'jug'])(t, X, 700); for(const dx of [-300, 0, 300]){ c.fillStyle = '#E8D8A8'; c.fillRect(X + dx - 3, 570, 6, 24); glow(X + dx, 566, 30, 'rgba(255,220,140,.9)', .8); } };
const smoking = (k, t) => room(t, HALL, { wall: 'panel', floor: 'boards', fire: -420, window: { x: 300, kind: 'tudor', w: 160, h: 200, y: 360 }, things: [F.rug(-100, 600, '#6A2A3A'), F.armchair(-200, '#3A5A3A'), F.picture(40, 420, '#7A6A3A'), F.door(640, '#4A2E1E')] });
const bedroom = (k, t) => room(t, HALL + 2400, { wall: 'plaster', floor: 'boards', window: { x: 360, kind: 'tudor', w: 170, h: 220, y: 380, curtain: '#8A2A3A' }, things: [F.bed(-300, 300, '#E8E0F0'), F.picture(60, 420, '#4A6A8A'), (t, X, fl) => { c.fillStyle = '#7A4A2A'; for(let i=0;i<6;i++){ const a = (i - 2.5)*.32, cx = X + 80 + Math.sin(a)*300, cy = fl + 30 - Math.cos(a)*60; c.fillRect(cx - 20, cy - 60, 40, 8); c.fillRect(cx - 20, cy - 110, 6, 110); c.fillRect(cx + 14, cy - 52, 6, 52); } }] });
const DH = HALL + 4800;

/* after the battle */
stage(S, { at: DH, inside: true, set: (k, t) => hall(k, t, DH), light: ['night', 'night'], mood: 'merry', wide: 1200, near: 900,
  cast: [['badgerArmed', 0, { dir: 1, sit: 1, y: 690 }], ['ratArmed', 160, { dir: -1, sit: 1, y: 690 }], ['toadArmed', -160, { dir: 1, sit: 1, y: 690, joy: 1 }], ['moleArmed', 700, { dir: -1, in: 1.2, move: [[1.2, 2, 300]], do: (k) => ({ carry: k < 2.6 ? gun : null, handN: [30, -80] }) }]],
  cards: ['The Badger, resting from his labours, leant on his stick and wiped his honest brow. “Mole,” he said, “you’re the best of fellows! Just cut along outside and look after those stoat-sentries of yours. I’ve an idea that, thanks to you, we shan’t have much trouble from them tonight!”',
    'Then the others found supper: guava jelly, cold chicken, a tongue, some trifle, lobster salad, French rolls, cheese, butter and celery.',
    'They were just about to sit down when the Mole clambered in through the window, chuckling, with an armful of rifles.', ['moleArmed', 'It’s all over. The stoats heard the uproar and some fled. When the weasels came rushing out, the stoats thought they were betrayed, and they wrestled, and most of them rolled over into the river!'],
    ['badgerArmed', 'Excellent and deserving animal! Now, there’s just one more thing I want you to do. I’d send Rat, if he wasn’t a poet. Take those fellows on the floor upstairs with you, and have some bedrooms cleaned out and tidied up and made really comfortable. See that they sweep under the beds, and put clean sheets and pillow-cases on.'] ] });
stage(S, { at: DH, inside: true, set: (k, t) => hall(k, t, DH), light: ['night', 'night'], mood: 'love', wide: 1200, near: 900,
  cast: [['badgerArmed', 0, { dir: 1, sit: 1, y: 690 }], ['ratArmed', 160, { dir: -1, sit: 1, y: 690 }], ['toadArmed', -160, { dir: 1, do: (k) => ({ joy: 1, handN: k > 1 ? [34, -100] : undefined }) }], ['moleArmed', 300, { dir: -1, sit: 1, y: 690, joy: .6 }]],
  cards: ['By and by the Mole came back, smiling. The weasels had been very penitent, and said they were extremely sorry for what they had done, and it was all the fault of the Chief Weasel and the stoats. So he had given them a roll apiece, and let them out by the back door.',
    'Then the Mole pulled his chair up to the table, and pitched into the cold tongue. And Toad, like the gentleman he was, put all his jealousy from him, and said heartily, “Thank you kindly, dear Mole, for all your pains and trouble tonight, and especially for your cleverness this morning!”',
    'The Badger was pleased at that, and said, “There spoke my brave Toad!” So they finished their supper in great joy and contentment, and presently retired to rest between clean sheets, safe in Toad’s ancestral home, won back by matchless valour, consummate strategy, and a proper handling of sticks.'] });

/* the invitations */
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['badger', -200, { dir: 1, sit: 1, y: 700, carry: paper, handN: [30, -90] }], ['toadPlain', 140, { dir: -1, sit: 1, y: 690, do: (k, t) => ({ carry: pencil, handN: [30, -70 + Math.sin(t*8)*3], joy: k > 2 ? 1 : 0 }) }]],
  cards: ['The following morning Toad came down to breakfast disgracefully late, and found a certain quantity of egg-shells, some fragments of cold and leathery toast, and very little else.', ['badger', 'Sorry to interrupt, but this very morning we ought to have a Banquet, to celebrate this affair. It’s expected of you. In fact, it’s the rule. You must write the invitations, at once.'],
    ['toadPlain', 'What! Stop indoors and write a lot of rotten letters on a jolly morning like this? Certainly not! I’ll be… I’ll see you… Stop a minute, though! Why, of course, dear Badger! I will do it.'],
    'For a fine idea had come to him. In the invitations he would mention his leading part in the fight, and add a programme for the evening:',
    { text: 'SPEECH. . . . BY TOAD.  ADDRESS. . . . BY TOAD: Our Prison System; the Waterways of Old England; Horse-dealing, and how to deal.  SONG. . . . BY TOAD (composed by himself).  OTHER COMPOSITIONS. . . . BY TOAD will be sung in the course of the evening by the. . . . COMPOSER.', at: [HALL + 170, 470] }] });
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadPlain', 140, { dir: -1, carry: bundle, handN: [30, -60], do: (k) => k > 1.6 ? { carry: null } : {} }], ['weasel', 500, { dir: -1, s: .9, sad: .6, move: [[.4, 1, 300], [1.8, 2.4, 760]], do: (k) => ({ carry: k > 1.6 ? bundle : null, handN: [30, -60] }) }]],
  cards: ['He worked very hard, and got all the letters finished by noon. Just then a small and rather bedraggled weasel came timidly to the door, inquiring whether he could be of any service to the gentlemen.',
    'He was one of the prisoners of the previous evening, very respectful and anxious to please. Toad patted him on the head, shoved the bundle of invitations into his paw, and told him to cut along quick and deliver them as fast as he could. If he liked to come back in the evening, perhaps there might be a shilling for him.'] });
stage(S, { at: HALL, inside: true, fire: 1, set: smoking, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  cast: [['toadPlain', 0, { dir: 1, sit: 1, y: 700, do: (k) => ({ sad: k > 2 ? 1 : 0 }) }], ['rat', -260, { dir: 1 }], ['badger', 260, { dir: -1 }]],
  cards: ['After luncheon, the Rat and the Badger took Toad firmly by both arms, conducted him into the little smoking-room, shut the door, and put him into a chair.', ['rat', 'Now, look here, Toad. It’s about this Banquet. We want you to understand clearly, once and for all, that there are going to be no speeches and no songs.'],
    'Toad saw that he was trapped. They understood him, they saw through him, they had got ahead of him. His pleasant dream was shattered.', ['toadPlain', 'Mayn’t I sing them just one little song?'],
    ['rat', 'No, not one little song. It’s no good, Toady. You know well that your songs are all conceit and boasting and vanity. And your speeches are all self-praise and… and… well, and gross exaggeration and…'], ['badger', 'And gas.'],
    ['rat', 'It’s for your own good, Toady. You know you must turn over a new leaf sooner or later, and now seems a splendid time to begin. It’s a sort of turning-point in your career.'],
    ['toadPlain', 'My friends, you are right, I know, and I am wrong. Henceforth I will be a very different Toad. But, O dear, O dear, this is a hard world!'] ] });

S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'No Speeches and No Songs', scenes: S });
}
