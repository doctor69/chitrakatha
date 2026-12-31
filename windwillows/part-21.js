/* Part 21: Toad Hall Is Taken (chapter XI, "Like Summer Tempests Came His Tears", the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const parlour = (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330 }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.picture(160, 380, '#4E7AA0'), F.door(-660, '#6A4A32')] });
const lunchTable = (k, t) => { parlour(k, t); F.table(200, 300)(t, INSIDE.rat, 700); F.supper(200, 240, ['pie', 'bread', 'jug'])(t, INSIDE.rat, 700); };

stage(S, { at: RATHOLE, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 760, back: (k, t, X) => { if(k < 1.2) swimmer('toadWash', X + 60, 640, t, { dir: -1 }); },
  cast: [['rat', -20, { dir: 1, s: .9 }], ['toadWash', 100, { dir: -1, in: 1.2, joy: 1, do: (k) => ({ y: GY - 4 }) }]],
  cards: ['The Rat gripped Toad by the scruff of the neck and hauled him up, streaming with water and weed.',
    ['toadWash', 'O, Ratty! Such times I’ve had! Been in prison, got out of it, of course! Been thrown into a canal, swam ashore! Stole a horse, sold him! Humbugged everybody! O, I am a smart Toad!'],
    ['rat', 'Toad, go upstairs at once, take off that old cotton rag, wash, put on some of my clothes, and try to come down looking like a gentleman.'] ] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: lunchTable, light: ['day', 'day'], mood: 'calm', wide: 1100, near: 800,
  cast: [['toadRat', 260, { dir: -1, sit: 1, y: 690, do: (k) => ({ joy: k < 1 ? 1 : 0, sad: k > 2 && k < 3.4 ? 1 : 0 }) }], ['rat', 80, { dir: 1, sit: 1, y: 690 }]],
  cards: ['Over lunch Toad told all his adventures, dwelling chiefly on his own cleverness.',
    ['rat', 'Toady, don’t you see what an ass you’ve been? Handcuffed, starved, chased, jeered at, and flung into the water by a woman! Where’s the fun in that? And all to steal a motor-car. Do you think I like hearing that I keep company with gaol-birds?'],
    'Toad was a good-hearted animal, who never minded being scolded by his real friends.',
    ['toadRat', 'Quite right, Ratty! I’ve been a conceited old ass. Now I’ll be a good Toad. Though I did have a brilliant idea about motor-boats… There, there! Don’t stamp. It was only an idea.'],
    ['toadRat', 'Now I’ll stroll gently down to Toad Hall, and get into clothes of my own, and set things going again on the old lines.'] ] });

/* the news */
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: lunchTable, light: ['day', 'day'], mood: 'sorrow', wide: 1100, near: 800,
  cast: [['toadRat', 260, { dir: -1, sit: 1, y: 690, do: (k) => ({ sad: k > .6 ? 1 : 0 }) }], ['rat', 80, { dir: 1, sit: 1, y: 690 }]],
  cards: [['rat', 'Down to Toad Hall? Do you mean to say you haven’t heard? The Stoats and Weasels have taken Toad Hall!'], 'Toad leaned his chin on his paws. A large tear welled up in each eye, and splashed on the table, plop! plop!',
    ['rat', 'Mole and Badger moved in to keep it ready for you. But one dark, windy night, weasels crept up the drive, ferrets came through the kitchen-garden, and stoats took the conservatory.'],
    ['rat', 'They burst in on Mole and Badger by the smoking-room fire, beat them with sticks, and turned them out into the cold. And the Wild Wooders live there now, lying in bed half the day, eating your food, and singing rude songs about prisons and policemen.'] ] });

/* Toad tries */
stage(S, { at: STABLE + 500, light: ['day', 'day'], mood: 'tense', wide: 1100, near: 800,
  back: (k, t, X) => { c.fillStyle = '#4A4A50'; c.fillRect(X + 160, GY - 160, 10, 160); c.fillRect(X + 320, GY - 160, 10, 160); c.strokeStyle = '#4A4A50'; c.lineWidth = 4; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(X + 175 + i*18, GY); c.lineTo(X + 175 + i*18, GY - 140); c.stroke(); } if(k > 2.2 && k < 2.8){ glow(X + 210, GY - 110, 60, 'rgba(255,240,180,.9)', 1 - seg(k, 2.2, 2.8)); } },
  cast: [['toadRat', -260, { dir: 1, carry: stick, handN: [30, -60], move: [[0, .8, 60]], do: (k) => k > 2.4 ? { sad: 1, kneel: 1 } : { mad: 1 } }], ['ferret', 240, { dir: -1, carry: gun, handN: [30, -80] }]],
  cards: ['Toad seized a stick. “I’ll learn ’em to steal my house!” he cried, and marched off to Toad Hall. A long yellow ferret with a gun popped up from behind the gate.', ['ferret', 'Who comes there?'],
    { voice: 'Bang!', text: '“Stuff and nonsense! Come out of that, or I’ll…” The ferret raised his gun. Toad dropped flat, and the bullet whistled over his head.' },
    'Toad scampered off, while the ferret and other horrid thin little voices laughed behind him.'] });
S.push({ beats: true, light: ['day', 'day'], mood: 'tense', cam: [[0, RIVER1 - 1100, 540, 1300], [2, CREEK - 200, 540, 1200], [3.4, CREEK - 100, 540, 1100]],
  cards: [{ text: 'Next Toad took the Rat’s boat and rowed up the river to the garden front of Toad Hall, peaceful in the afternoon sun.' },
    { text: 'He came to the mouth of the creek, and was just passing under the bridge, when… Crash!' },
    { text: 'A great stone, dropped from above, smashed through the bottom of the boat. It filled and sank, and Toad found himself struggling in deep water.' },
    { text: '“It will be your head next time, Toady!” called two stoats on the bridge, and laughed till they nearly had two fits, that is, one fit each.' }],
  bank(k, t){ const bx = k < 1.6 ? lerp(RIVER1 - 1300, CREEK - 120, seg(k, 0, 1.6)) : CREEK - 120; if(k < 2.1) boat(bx, 660 + seg(k, 1.8, 2.1)*40, t, { crew: [['toadRat', 0, { dir: 1 }]], row: k < 1.6 ? 1 : 0, tip: seg(k, 1.8, 2.1)*.3 }); else swimmer('toadRat', bx, 660, t, { dir: -1 });
    act('stoat', CREEK - 60, 560, { dir: -1, s: .8, joy: k > 2.6 ? 1 : 0 }); act('stoat', CREEK + 20, 560, { id: 's2', dir: -1, s: .8, joy: k > 2.6 ? 1 : 0, handN: k > 1.6 && k < 1.9 ? [30, -40] : undefined });
    if(k > 1.6 && k < 1.9){ const u = seg(k, 1.6, 1.9); c.fillStyle = '#8A8A84'; c.beginPath(); c.arc(CREEK - 20 - u*90, 560 + u*100, 16, 0, TAU); c.fill(); } if(k > 1.9) splashAt(bx, 670, t, seg(k, 1.9, 2.5)); } });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: parlour, light: ['dusk', 'dusk'], mood: 'calm', wide: 1100, near: 800,
  cast: [['toadRat', 180, { dir: -1, sad: 1 }], ['rat', -60, { dir: 1, mad: 1 }]],
  cards: [['rat', 'Well, what did I tell you? You’ve lost me my boat, and ruined my nice suit! Really, Toad, I wonder you keep any friends at all!'],
    ['toadRat', 'Ratty, I have been a headstrong, wilful Toad. I’m truly sorry. From now on I will take no action without your kind advice!'] ] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: lunchTable, light: ['night', 'night'], mood: 'love', wide: 1100, near: 800,
  cast: [['toadRat', 340, { dir: -1, sit: 1, y: 690, do: (k) => ({ sad: k > 1 && k < 2.4 ? 1 : 0 }) }], ['rat', 80, { dir: 1, sit: 1, y: 690 }], ['badger', -560, { dir: 1, in: 1.2, move: [[1.2, 2.6, 190]], do: (k) => k > 3 ? { sit: 1, y: 690 } : {} }]],
  cards: ['“Then my advice to you is,” said the Rat, “sit down and have your supper. And be patient, for we can do nothing until we have seen the Mole and the Badger. They have been camping out on the edge of the Wild Wood, in all weathers, watching over your house, and planning how to get it back for you.”',
    ['toadRat', 'O, poor dears! I had no idea. Ungrateful beast that I am!'], 'Just then there came a heavy knock at the door, and in walked Mr. Badger. His shoes were covered with mud, and he was looking very rough and touzled. But then he had never been a very smart man, the Badger, at the best of times.',
    ['badger', 'Welcome home, Toad! Alas! what am I saying? Home, indeed! This is a poor home-coming. Unhappy Toad!'], 'Then he turned his back on him, sat down at the table, drew his chair up, and helped himself to a large slice of cold pie.'] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: lunchTable, light: ['night', 'night'], mood: 'merry', wide: 1100, near: 800,
  cast: [['toadRat', 340, { dir: -1, do: (k, t) => ({ joy: k > .6 ? 1 : 0, handN: k > 1.6 ? [34, -110 + Math.sin(t*4)*6] : undefined, carry: k > 1.6 ? coins : null }) }], ['rat', 80, { dir: 1, sit: 1, y: 690 }], ['badger', 190, { dir: 1, sit: 1, y: 690 }], ['mole', -560, { dir: 1, move: [[0, .8, -40]], do: (k, t) => k > .8 && k < 1.6 ? { joy: 1, y: GY - Math.abs(Math.sin(t*8))*20 } : {} }]],
  cards: ['Presently there came another knock, and in came the Mole, very shabby and unwashed, with bits of hay and straw sticking in his fur.', ['mole', 'Hooray! Here’s old Toad! Fancy having you back again! We never dreamt you would turn up so soon! Why, you must have managed to escape, you clever, ingenious, intelligent Toad!'],
    ['toadRat', 'Clever? O, no! I’m not really clever, according to my friends. I’ve only broken out of the strongest prison in England, that’s all! And captured a railway train and escaped on it, that’s all! And humbugged everybody. O, no! Look here!'], ['toadRat', 'Just look at that! Not so bad, is it, for a few hours’ work? And how do you think I done it, Mole? Horse-dealing! That’s how I done it!'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Toad Hall Is Taken', scenes: S });
}
