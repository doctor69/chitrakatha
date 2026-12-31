/* Part 25: Toad's Great Day (chapter XII, the end). Retold in simple words from Kenneth Grahame's text (1908). Toad's song is Grahame's own. */
{
const S = [];
const HALL = INSIDE.hall;
const hall = (k, t, X, food = true) => { room(t, X, { wall: 'panel', floor: 'boards', beams: true, window: [{ x: -520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }, { x: 520, kind: 'tudor', w: 140, h: 220, y: 440, night: true }], things: [F.table(0, 900), F.door(-860, '#4A2E1E')], glowAt: [[0, 300, 600, .4]] });
  if(food) F.supper(0, 820, ['pie', 'jug', 'cheese', 'bread', 'pie', 'jug'])(t, X, 700); for(const dx of [-300, 0, 300]){ c.fillStyle = '#E8D8A8'; c.fillRect(X + dx - 3, 570, 6, 24); glow(X + dx, 566, 30, 'rgba(255,220,140,.9)', .8); } };
const smoking = (k, t) => room(t, HALL, { wall: 'panel', floor: 'boards', fire: -420, window: { x: 300, kind: 'tudor', w: 160, h: 200, y: 360 }, things: [F.rug(-100, 600, '#6A2A3A'), F.armchair(-200, '#3A5A3A'), F.picture(40, 420, '#7A6A3A'), F.door(640, '#4A2E1E')] });
const bedroom = (k, t) => room(t, HALL + 2400, { wall: 'plaster', floor: 'boards', window: { x: 360, kind: 'tudor', w: 170, h: 220, y: 380, curtain: '#8A2A3A' }, things: [F.bed(-300, 300, '#E8E0F0'), F.picture(60, 420, '#4A6A8A'), (t, X, fl) => { c.fillStyle = '#7A4A2A'; for(let i=0;i<6;i++){ const a = (i - 2.5)*.32, cx = X + 80 + Math.sin(a)*300, cy = fl + 30 - Math.cos(a)*60; c.fillRect(cx - 20, cy - 60, 40, 8); c.fillRect(cx - 20, cy - 110, 6, 110); c.fillRect(cx + 14, cy - 52, 6, 52); } }] });
const DH = HALL + 4800;

/* Toad's last little song */
stage(S, { at: HALL + 2400, inside: true, set: bedroom, light: ['dusk', 'dusk'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadSuit', 80, { dir: 1, do: (k, t) => ({ joy: 1, handN: [34, -130 + Math.sin(t*3)*12], y: GY - Math.abs(Math.sin(t*2))*4 }) }]],
  cards: ['When it was time for the guests to arrive, Toad slipped away to his bedroom, locked the door, and drew the curtains. He collected all the chairs in the room and arranged them in a semicircle, and took up his position in front of them, swelling visibly. Then he bowed, coughed twice, and, letting himself go, sang to the enraptured audience that his imagination so clearly saw.',
    { who: 'TOAD’S LAST LITTLE SONG', lang: 'en', text: 'The Toad… came… home!\nThere was panic in the parlours and howling in the halls,\nThere was crying in the cow-sheds and shrieking in the stalls,\nWhen the Toad… came… home!', at: [HALL + 2510, 460] },
    { who: 'TOAD’S LAST LITTLE SONG', lang: 'en', text: 'When the Toad… came… home!\nThere was smashing in of window and crashing in of door,\nThere was chivvying of weasels that fainted on the floor,\nWhen the Toad… came… home!', at: [HALL + 2510, 460] },
    { who: 'TOAD’S LAST LITTLE SONG', lang: 'en', text: 'Bang! go the drums!\nThe trumpeters are tooting and the soldiers are saluting,\nAnd the cannon they are shooting and the motor-cars are hooting,\nAs the… Hero… comes!', at: [HALL + 2510, 460] },
    { who: 'TOAD’S LAST LITTLE SONG', lang: 'en', text: 'Shout… Hoo-ray!\nAnd let each one of the crowd try and shout it very loud,\nIn honour of an animal of whom you’re justly proud,\nFor it’s Toad’s… great… day!', at: [HALL + 2510, 460] },
    'He sang this very loud, with great unction and expression. Then he heaved a deep sigh, a long, long, long sigh. He dipped his hair-brush in the water-jug, parted his hair in the middle, and plastered it down very straight and sleek on each side of his face. Then he unlocked the door, and went quietly down the stairs to greet his guests.'] });

/* the banquet */
stage(S, { at: DH, inside: true, set: (k, t) => hall(k, t, DH), light: ['night', 'night'], mood: 'love', wide: 1300, near: 1000,
  cast: [['toadSuit', 0, { dir: 1, sit: 1, y: 690 }], ['badger', 200, { dir: -1, sit: 1, y: 690, do: (k) => ({ joy: k > 2 ? .4 : 0 }) }], ['rat', 330, { dir: -1, sit: 1, y: 690 }], ['mole', -180, { dir: 1, sit: 1, y: 690 }], ['otter', -330, { dir: 1, sit: 1, y: 690, joy: 1 }], ['hedgehog', 470, { dir: -1, sit: 1, y: 690, s: .8 }], ['mouse', -460, { dir: 1, sit: 1, y: 690 }], ['rabbit', 600, { dir: -1, sit: 1, y: 690 }]],
  cards: ['All the animals cheered when he entered, and crowded round to congratulate him and say nice things about his courage, and his cleverness, and his fighting qualities. But Toad only smiled faintly, and murmured, “Not at all!” Or, sometimes, for a change, “On the contrary!”',
    'Otter, who was standing on the hearthrug, made to put his arm round Toad’s neck and lead him round the room in triumph. But Toad, in a mild way, was rather snubby to him, remarking gently, “Badger’s was the mastermind. The Mole and the Water Rat bore the brunt of the fighting. I merely served in the ranks, and did little or nothing.”',
    'The Badger had ordered everything of the best, and the banquet was a great success. There was much talking and laughter and chaff among the animals. But through it all Toad, who of course was in the chair, looked down his nose and murmured pleasant nothings to the animals on either side of him.',
    'At intervals he stole a glance at the Badger and the Rat, and always when he looked they were staring at each other with their mouths open. Some of the younger and livelier animals whispered that things were not so amusing as they used to be in the good old days, and called out, “Toad! Speech! Song!”',
    'But Toad only shook his head gently, raised one paw in mild protest, and, by pressing delicacies on his guests, and asking after the members of their families, managed to convey to them that this dinner was being run on strictly conventional lines. He was indeed an altered Toad!'] });

/* after */
stage(S, { at: TOADHALL - 200, light: ['gold', 'gold'], mood: 'love', wide: 1100, near: 800,
  cast: [['toadSuit', 0, { dir: 1, do: (k) => ({ carry: k < 1.4 ? papers : null, handN: [30, -70], mad: k > 1.6 && k < 2.4 ? .6 : 0 }) }], ['badger', 200, { dir: -1 }]],
  cards: ['After this climax, the four animals continued to lead their lives, so rudely broken in upon by civil war, in great joy and contentment, undisturbed by further risings or invasions.',
    'Toad, after due consultation with his friends, selected a handsome gold chain and locket set with pearls, which he dispatched to the gaoler’s daughter with a letter that even the Badger admitted to be modest, grateful and appreciative. And the engine-driver, in his turn, was properly thanked and compensated for all his pains and trouble.',
    'Under severe compulsion from the Badger, even the barge-woman was, with some trouble, sought out, and the value of her horse discreetly made good to her. Though Toad kicked terribly at this, holding himself to be an instrument of Fate, sent to punish fat women with mottled arms who couldn’t tell a real gentleman when they saw one.'] });
S.push({ beats: true, light: ['gold', 'dusk'], mood: 'love', season: ['green', 'green'], cam: [[0, BEECH - 700, 520, 1300], [4, BEECH + 300, 520, 1300]],
  cards: [{ text: 'Sometimes, in the course of long summer evenings, the friends would take a stroll together in the Wild Wood, now successfully tamed so far as they were concerned. It was pleasing to see how respectfully they were greeted by the inhabitants.' },
    { text: 'The mother-weasels would bring their young ones to the mouths of their holes, and say, pointing, “Look, baby! There goes the great Mr. Toad! And that’s the gallant Water Rat, a terrible fighter, walking along of him! And yonder comes the famous Mr. Mole, of whom you so often have heard your father tell!”' },
    { text: 'But when their infants were fractious and quite beyond control, they would quiet them by telling how, if they didn’t hush them and not fret them, the terrible grey Badger would up and get them.' },
    { text: 'This was a base libel on Badger, who, though he cared little about Society, was rather fond of children. But it never failed to have its full effect.' }],
  bank(k, t){ const x = lerp(BEECH - 1100, BEECH + 400, clamp(k/4)); act('toadSuit', x + 120, GY + 8, { dir: 1, walk: 1, ph: x/10, joy: .6 }); act('rat', x, GY + 6, { dir: 1, walk: 1, ph: x/10 + 1 }); act('mole', x - 110, GY + 10, { dir: 1, walk: 1, ph: x/10 + 2 }); act('badger', x - 240, GY + 6, { dir: 1, walk: 1, ph: x/11 });
    for(let i=0;i<3;i++){ const hx = BEECH - 500 + i*500; c.fillStyle = '#2A2224'; c.beginPath(); c.ellipse(hx, GY - 8, 44, 30, 0, Math.PI, 0); c.fill(); act('weasel', hx - 14, GY - 4, { dir: hx > x ? -1 : 1, s: .7, joy: 1, handN: [34, -100] }); act('weasel2', hx + 16, GY + 2, { dir: hx > x ? -1 : 1, s: .4, eyes: k > 2 && k < 3 ? 'shut' : 'open' }); } } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Toad’s Great Day', scenes: S });
}
