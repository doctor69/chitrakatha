/* Part 14: The Piper at the Gates of Dawn (chapter VII, the end). Retold in simple words from Kenneth Grahame's text (1908). The song is Grahame's own.
   The Friend and Helper is drawn as an original, gentle figure in the dawn light, never as any illustrator's picture. */
{
const S = [];
const glade = (k, t, X) => { c.fillStyle = hex('#7EAA5E', lightNow[5], .2); c.beginPath(); c.ellipse(X, GY + 20, 700, 110, 0, 0, TAU); c.fill(); for(const [dx, col] of [[-420, '#F2C8D0'], [-260, '#FFF2F4'], [300, '#F6D8DC'], [460, '#FFFFFF']]){ c.fillStyle = '#6A4A32'; c.fillRect(X + dx - 6, GY - 160, 12, 160); c.fillStyle = col; c.beginPath(); c.arc(X + dx, GY - 190, 70, 0, TAU); c.fill(); } };
const sunrise = a => { if(a <= 0) return; flat(); const g = c.createRadialGradient(W*.5, H*.55, 20, W*.5, H*.55, W*.7); g.addColorStop(0, `rgba(255,250,220,${a})`); g.addColorStop(.4, `rgba(255,230,160,${a*.6})`); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); land(); };

/* the vision */
stage(S, { at: ISLAND, light: ['dawn', 'dawn'], mood: 'love', wide: 1000, near: 820, back: (k, t, X) => { glade(k, t, X); piper(X + 200, GY - 4, .9, t, seg(k, 1.4, 2.4)); },
  cast: [['mole', -260, { dir: 1, kneel: 1, do: (k) => ({ eyes: k > 1.4 ? 'open' : 'shut' }) }], ['rat', -150, { dir: 1, kneel: 1 }]],
  cards: ['Perhaps he would never have dared to raise his eyes. But though the piping was hushed, the call still held him.',
    'Trembling he obeyed, and raised his humble head. And then, in that utter clearness of the imminent dawn, while Nature, flushed with fulness of incredible colour, seemed to hold her breath for the event,',
    'he looked in the very eyes of the Friend and Helper. He saw the backward sweep of the curved horns, gleaming in the growing daylight; the kindly eyes looking down on them humorously, while the bearded mouth broke into a half-smile;',
    'the rippling muscles of the arm that lay across the broad chest, the long supple hand still holding the pan-pipes. And, last of all, nestling between his very hooves, sleeping soundly in entire peace and contentment, the little, round, podgy, childish form of the baby otter.',
    'All this he saw, for one moment breathless and intense, vivid on the morning sky. And still, as he looked, he lived. And still, as he lived, he wondered.'] });
stage(S, { at: ISLAND, light: ['dawn', 'gold'], lightBy: 3, mood: 'love', wide: 1000, near: 820, back: (k, t, X) => { glade(k, t, X); piper(X + 200, GY - 4, .9, t, 1 - seg(k, 3, 3.8)); }, front: (k, t) => sunrise(seg(k, 2.6, 3.4)*(1 - seg(k, 3.8, 4.4))),
  cast: [['mole', -260, { dir: 1, kneel: 1 }], ['rat', -150, { dir: 1, kneel: 1 }]],
  cards: [['mole', 'Rat! Are you afraid?'], ['rat', 'Afraid? Of Him? O, never, never! And yet… and yet… O, Mole, I am afraid!'],
    'Then the two animals, crouching to the earth, bowed their heads and did worship.', 'Sudden and magnificent, the sun’s broad golden disc showed itself over the horizon facing them. The first rays, shooting across the level water-meadows, took the animals full in the eyes and dazzled them.',
    'When they were able to look once more, the Vision had vanished, and the air was full of the carol of birds that hailed the dawn.'] });
stage(S, { at: ISLAND, light: ['gold', 'day'], mood: 'calm', wide: 1000, near: 820, back: (k, t, X) => glade(k, t, X),
  cast: [['mole', -260, { dir: 1, do: (k) => ({ kneel: k < .8 ? 1 : 0 }) }], ['rat', -150, { dir: 1, do: (k) => ({ kneel: k < .8 ? 1 : 0 }) }]],
  cards: ['As they stared in dumb misery at all they had lost, a little breeze danced up from the water, shook the dewy roses, and blew softly in their faces.',
    'And with its soft touch came instant oblivion. For this is the last best gift that the kindly demi-god is careful to bestow on those to whom he has revealed himself in their helping: the gift of forgetfulness.',
    'So that the great memory should not haunt the lives of little animals he has helped, but leave them happy and light-hearted as before.'] });

/* little Portly */
stage(S, { at: ISLAND, light: ['day', 'day'], mood: 'merry', wide: 1000, near: 800, back: (k, t, X) => glade(k, t, X),
  cast: [['mole', -260, { dir: 1 }], ['rat', -150, { dir: 1, do: (k) => k > 2.8 ? { kneel: 1, handN: [40, -30] } : {} }], ['portly', 220, { dir: -1, s: .5, do: (k, t) => k < 1 ? { sit: 1, eyes: 'shut' } : k < 2.4 ? { dir: Math.sin(t*2) > 0 ? 1 : -1, sad: 1 } : {} }]],
  cards: ['Mole rubbed his eyes and stared at Rat, who was looking about him in a puzzled sort of way.', ['mole', 'I beg your pardon. What did you say, Rat?'], ['rat', 'I think I was only remarking that this was the sort of place, and that here, if anywhere, we should find him. And look! Why, there he is, the little fellow!'],
    'And with a cry of delight he ran towards the slumbering Portly. Portly woke with a joyous squeak, and wriggled with pleasure at the sight of his father’s friends, who had played with him so often in past days.',
    'Then his face grew blank, and he hunted round in circles with a pleading whine, like a child who falls asleep in its nurse’s arms and wakes to find itself alone.',
    'The Rat was looking long and doubtfully at certain hoof-marks deep in the sward.', ['rat', 'Some… great… animal… has been here. Come along, Mole! Think of poor Otter, waiting up there by the ford!'] ] });
S.push({ beats: true, light: ['day', 'day'], mood: 'love', cam: [[0, ISLAND - 500, 560, 1100], [2, RATHOLE + 1400, 560, 1100], [4, RATHOLE + 900, 570, 1000]],
  cards: [{ text: 'Portly had soon been comforted by the promise of a treat, a jaunt on the river in Mr. Rat’s real boat. They rowed him down to the ford, and set him on the tow-path, and pushed off a little way.' },
    { text: 'They watched the little animal as he waddled along the path contentedly and with importance. Then they saw his muzzle suddenly lift, and his waddle break into a clumsy amble as he quickened his pace with shrill whines and wriggles of recognition.' },
    { text: 'Looking up the river, they could see Otter start up, tense and rigid, from out of the shallows where he crouched in dumb patience. And they could hear his amazed and joyous bark as he bounded up through the osiers on to the path.' },
    { text: 'Then the Mole, with a strong pull on one oar, swung the boat round and let the full stream bear them down again whither it would, their quest now happily ended.' }],
  bank(k, t){ const bx = k < 2 ? lerp(ISLAND - 600, RATHOLE + 1200, seg(k, 0, 1.4)) : RATHOLE + 1100 - seg(k, 3, 4)*600; boat(bx, 660, t, { crew: [['mole', 30, { dir: k < 3 ? -1 : 1 }], ['rat', -70, { dir: -1 }], ...(k < 1.2 ? [['portly', -150, { dir: -1, s: .5, joy: 1 }]] : [])], row: k < 1.4 || k > 3 ? 1 : 0 });
    if(k > 1.2){ const px = lerp(RATHOLE + 1100, RATHOLE + 700, seg(k, 1.2, 2.8)); act('portly', px, GY + 6, { dir: -1, s: .5, walk: 1.4, ph: px/5, joy: 1 }); } if(k > 2) act('otter', lerp(RATHOLE + 400, RATHOLE + 640, seg(k, 2, 2.8)), GY + 2, { dir: 1, joy: 1, walk: 1, ph: t*8 }); } });
S.push({ beats: true, light: ['day', 'day'], mood: 'love', cam: [[0, RATHOLE + 600, 560, 1100], [3, RATHOLE + 200, 560, 1000]],
  cards: [{ text: 'They drifted home in the warm sunshine, both strangely tired. The wind in the reeds made a far-away music, and the Rat, half asleep, seemed to catch the words, and said them over softly to the Mole:' },
    { who: 'The Rat', lang: 'en', text: 'Lest the awe should dwell,\nAnd turn your frolic to fret,\nYou shall look on my power at the helping hour,\nBut then you shall forget!' },
    { who: 'The Rat', lang: 'en', text: 'Lest limbs be reddened and rent,\nI spring the trap that is set;\nAs I loose the snare you may glimpse me there,\nFor surely you shall forget!' },
    { who: 'The Rat', lang: 'en', text: 'Helper and healer, I cheer\nSmall waifs in the woodland wet;\nStrays I find in it, wounds I bind in it,\nBidding them all forget!' },
    { text: 'Then the voice in the reeds faded, and the Rat was fast asleep, with a smile on his face, and something of a listening look still lingering there.' }],
  bank(k, t){ const bx = lerp(RATHOLE + 800, RATHOLE + 300, clamp(k/4)); boat(bx, 660, t, { crew: [['mole', 30, { dir: -1 }], ['rat', -70, { dir: -1, eyes: k > 3.4 ? 'shut' : 'open', talk: k > 1 && k < 4 }]], row: .3 }); } });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Piper at the Gates of Dawn', scenes: S });
}
