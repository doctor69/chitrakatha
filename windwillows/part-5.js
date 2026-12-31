/* Part 5: The Wild Wood (chapter III, first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const parlour = (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330, snow: true }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.picture(160, 380, '#4E7AA0'), F.lamp(280, 220), F.door(-660, '#6A4A32'), F.hatstand ? F.hatstand(-520) : () => {}] });
/* little evil wedge-shaped faces, watching from holes in the dark */
const faces = (X, k, t, a, seed = 3) => { if(a <= 0) return; for(let i=0;i<14;i++){ const R = rng(i + seed), x = X + (R() - .5)*1300, y = 430 + R()*250, on = a*clamp((Math.sin(t*.7 + i*2.3) + .2)*2); if(on <= .05) continue; c.save(); c.globalAlpha *= on; c.fillStyle = '#1C1416'; c.beginPath(); c.ellipse(x, y, 22, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#6A5A4E'; c.beginPath(); c.moveTo(x - 14, y - 10); c.lineTo(x + 14, y - 10); c.lineTo(x, y + 16); c.fill(); c.fillStyle = '#F2D46A'; for(const d of [-6, 6]){ c.beginPath(); c.arc(x + d, y - 4, 2.4, 0, TAU); c.fill(); } c.restore(); } };
const gloom = (a) => { flat(); c.fillStyle = `rgba(20,16,30,${a})`; c.fillRect(0, 0, W, H); land(); };

/* winter by the fire */
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: parlour, light: ['night', 'night'], mood: 'calm', wide: 1000, near: 760,
  cast: [['mole', 260, { dir: -1 }], ['rat', -20, { dir: -1, sit: 1, y: 700, do: (k) => ({ eyes: k > 3.4 ? 'shut' : 'open' }) }]],
  cards: ['The Mole had long wanted to meet the Badger.', ['mole', 'Couldn’t we go and call on him, Ratty?'], ['rat', 'O, he wouldn’t like that. He’s so shy, and he lives in the very middle of the Wild Wood.'], ['rat', 'Be patient. He’ll come along some day. You must take him as you find him. But when you find him!'],
    'But the Badger never came. Winter set in, and the Rat slept a great deal, and scribbled poetry by the fire.'] });
S.push({ beats: true, light: ['gold', 'gold'], mood: 'love', season: ['green', 'green'], cam: [[0, RATHOLE - 900, 520, 1300], [2, RATHOLE - 600, 520, 1200]],
  cards: [{ text: 'Friends dropped in, and they talked of the summer that was gone: the purple loosestrife by the water, the willow-herb, the dog-rose and the sweet meadow-sweet.' }, { text: 'The misty mornings, the swims, and the cool siesta under the hedges in the hot noon.' }],
  bank(k, t){ for(let i=0;i<30;i++){ const R = rng(i + 33), x = RATHOLE - 1500 + R()*1600; c.fillStyle = ['#A85AB8', '#E07AB0', '#F4E8F0', '#F2A0B0', '#FFF4D6'][i % 5]; c.beginPath(); c.ellipse(x, 690 + R()*30, 5, 14, 0, 0, TAU); c.fill(); } act('rat', RATHOLE - 700, GY, { dir: 1, sit: 1, eyes: 'shut' }); act('mole', RATHOLE - 540, GY + 8, { dir: -1, sit: 1 }); } });

/* the Mole goes alone */
S.push({ beats: true, light: ['winter', 'winter'], mood: 'calm', season: ['bare', 'bare'], snow: .2, cam: [[0, WOOD0 - 800, 520, 1300], [3, WOOD0 - 300, 520, 1300]],
  cards: [{ text: 'So one cold, still afternoon, while the Rat dozed by the fire, the Mole slipped out alone to explore the Wild Wood, and perhaps meet Mr. Badger.' },
    { text: 'The country lay bare and leafless, as if Nature, deep in her winter sleep, had kicked the clothes off.' },
    { text: 'Ahead the Wild Wood lay low and threatening, like a black reef in a still sea.' }],
  bank(k, t){ const x = lerp(WOOD0 - 1100, WOOD0 - 200, clamp(k/3)); act('mole', x, GY + 10, { dir: -1, walk: 1, ph: x/10 }); } });
S.push({ beats: true, light: ['winter', 'storm'], lightBy: 4, mood: 'tense', season: ['bare', 'bare'], cam: [[0, BEECH - 900, 520, 1200], [3, BEECH - 700, 530, 1100], [6, BEECH - 450, 540, 1050]],
  cards: [{ text: 'At first it was fun. Twigs crackled underfoot, and funguses on the stumps looked like funny faces.' },
    { text: 'Then the light began to drain away, and the trees crouched nearer, and holes made ugly mouths at him.' },
    { text: 'Then the faces began: a little, evil, wedge-shaped face looking out from a hole. When he turned, it had vanished.' },
    { text: 'Soon every hole seemed to have a face, coming and going, all fixed on him with sharp looks of hatred.' },
    { text: 'Then the whistling began, faint and shrill, far behind him, then far ahead. They were all awake and ready, and he was alone.' },
    { text: 'Then the pattering began, like sudden hail on the dry leaves. The whole wood seemed to be running, hunting, closing in on somebody.' }],
  bank(k, t){ const x = lerp(BEECH - 1300, BEECH - 600, clamp(k/6)); act('mole', x, GY + 10, { dir: 1, walk: k > 3 ? 1.6 : 1, ph: x/(k > 3 ? 7 : 10), sad: seg(k, 2, 4), eyes: 'open' }); faces(BEECH - 800, k, t, seg(k, 2.2, 3.4)); if(k > 4) for(let i=0;i<5;i++) bird(x + 300 + i*90, 380 + Math.sin(t*3 + i)*30, .5, t, '#3A3440', { fly: true, dir: -1 }); },
  front(k, t){ gloom(.12 + seg(k, 1, 6)*.3); } });
S.push({ beats: true, light: ['storm', 'storm'], mood: 'tense', season: ['bare', 'bare'], cam: [[0, BEECH - 300, 540, 1100], [2, BEECH - 100, 560, 900], [3, BEECH, 590, 700]],
  cards: [{ who: 'A rabbit', text: 'Get out of this, you fool, get out!', at: [0, 0], id: 'rb' }, { text: 'A rabbit ran past and was gone. The Mole ran too, blindly, falling over things and darting under things.' },
    { text: 'At last he hid in the dark hollow of an old beech tree, and snuggled down into the dry leaves, panting and trembling.' },
    { text: 'He knew at last the dread thing that other small creatures had met here: the Terror of the Wild Wood!' }],
  bank(k, t){ const rx = lerp(BEECH + 300, BEECH - 900, seg(k, 0, 1.2)); small('rabbit', rx, GY + 14, 2.4, t, { walk: true, dir: -1 }); this.cards[0].at = [rx - 30, GY - 80];
    const mx = lerp(BEECH - 500, BEECH, seg(k, 1, 1.9)); if(k < 1.9) act('mole', mx, GY + 10, { dir: 1, walk: k > 1 ? 1.8 : 0, ph: mx/6, sad: 1 }); else act('mole', BEECH, GY - 4, { dir: 1, sit: 1, s: .5, sad: 1, eyes: k > 2.6 ? 'shut' : 'open' }); faces(BEECH, k, t, .8, 9); },
  front(k, t){ gloom(.42); } });

/* the Rat wakes */
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: parlour, light: ['night', 'night'], mood: 'tense', wide: 1000, near: 760,
  cast: [['rat', -20, { dir: -1, sit: 1, y: 700, do: (k) => ({ eyes: k < .6 ? 'shut' : 'open', sit: k < 2.2 ? 1 : 0 }), move: [[2.2, 3, -560]] }]],
  cards: ['Meanwhile a coal slipped in the Rat’s fire, and he woke with a start. The Mole was not there.', 'His cap was gone from its peg, and his goloshes from the hall.', 'Outside, the Rat found the Mole’s tracks in the mud. They led straight towards the Wild Wood.'] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: parlour, light: ['night', 'night'], mood: 'tense', wide: 900, near: 700,
  cast: [['ratArmed', 0, { dir: 1, do: (k) => ({ carry: k > 1 ? cudgel : null, handN: k > 1 ? [30, -60] : [26, -80] }) }]],
  cards: ['The Rat looked very grave. He strapped on a belt, shoved a brace of pistols into it, took up a stout cudgel, and set off for the Wild Wood.'] });

/* the Rat in the wood */
S.push({ beats: true, light: ['storm', 'storm'], mood: 'tense', season: ['bare', 'bare'], cam: [[0, BEECH - 1000, 530, 1200], [2, BEECH - 300, 540, 1100]],
  cards: [{ text: 'It was nearly dusk when he plunged into the wood. Wicked little faces popped out of holes, but vanished at the sight of his pistols and his great ugly cudgel.' },
    { voice: 'Moly, Moly, Moly!', text: 'He called out cheerfully, all the time: “Moly, Moly, Moly! Where are you? It’s me, it’s old Rat!”' }],
  bank(k, t){ const x = lerp(BEECH - 1400, BEECH - 300, clamp(k/2)); act('ratArmed', x, GY + 10, { dir: 1, walk: 1, ph: x/10, carry: cudgel, handN: [30, -60], talk: k > 1 }); faces(BEECH - 800, k, t, 1 - seg(k, .3, 1), 21); },
  front(k, t){ gloom(.34); } });
stage(S, { at: BEECH, light: ['storm', 'storm'], mood: 'love', season: ['bare', 'bare'], wide: 1000, near: 720,
  cast: [['mole', 0, { dir: 1, sit: 1, s: .5, y: GY - 4, do: (k) => ({ sad: k < 1 ? 1 : .3 }) }], ['ratArmed', -300, { dir: 1, move: [[0, .8, -110]], carry: cudgel, handN: [30, -60] }]],
  front: () => gloom(.3),
  cards: ['After an hour he heard a little answering cry, and found the old beech tree.', ['mole', 'O Rat! I’ve been so frightened, you can’t think!'], ['ratArmed', 'I quite understand. We river-bankers hardly ever come here alone. There are a hundred things one has to know: passwords, and signs, and plants you carry in your pocket.'],
    ['mole', 'Surely the brave Mr. Toad wouldn’t mind coming here by himself?'],
    ['ratArmed', 'Old Toad? He wouldn’t show his face here alone, not for a whole hatful of golden guineas, Toad wouldn’t.'] ] });
stage(S, { at: BEECH, light: ['storm', 'storm'], mood: 'calm', season: ['bare', 'bare'], wide: 1000, near: 760, snowFn: k => seg(k, 1, 3)*.7,
  cast: [['mole', 0, { dir: 1, sit: 1, s: .5, y: GY - 4, eyes: 'shut' }], ['ratArmed', -150, { dir: 1, carry: pistol, handN: [30, -80], move: [[1.5, 2, -30]] }]],
  front(k, t){ gloom(.3); fallers(t, 'snow', seg(k, .8, 1.6)); },
  cards: ['The Mole laughed, and felt bolder. Then, tired out, he slept, while the Rat kept watch with a pistol in his paw.', 'When the Mole woke, the Rat was peering out of the hole.', ['ratArmed', 'Hullo! Hullo! Here… is… a… go!'], ['mole', 'What’s up, Ratty?'], ['ratArmed', 'Snow is up. Or rather, down. It’s snowing hard.'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Wild Wood', scenes: S });
}
