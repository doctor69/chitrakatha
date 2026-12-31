/* Part 22: The Secret Passage (chapter XI, the end). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const parlour = (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330 }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.picture(160, 380, '#4E7AA0'), F.door(-660, '#6A4A32')] });
const supper = (k, t) => { parlour(k, t); F.table(200, 300)(t, INSIDE.rat, 700); F.supper(200, 240, ['pie', 'cheese', 'jug'])(t, INSIDE.rat, 700); };
const heaps = (k, t, n) => { const X = INSIDE.rat; for(let h=0; h<4; h++){ const x = X - 40 + h*110; for(let i=0;i<Math.min(n, 4);i++){ c.save(); c.translate(x + i*4, GY + 10 - i*6); c.rotate(-.2 + i*.1); c.strokeStyle = '#B8B8C0'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, 0); c.lineTo(30, 0); c.stroke(); c.fillStyle = '#6A4A32'; c.fillRect(-48, -4, 12, 8); c.restore(); } c.fillStyle = '#4A4A50'; c.fillRect(x - 20, GY - 30, 22, 8); } };

stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: supper, light: ['night', 'night'], mood: 'merry', wide: 1100, near: 800,
  cast: [['badger', 190, { dir: 1, sit: 1, y: 690, do: (k) => ({ mad: k > 1 && k < 2 ? 1 : 0 }) }], ['rat', 60, { dir: 1, sit: 1, y: 690 }], ['mole', -40, { dir: 1 }], ['toadRat', 340, { dir: -1, do: (k) => ({ sad: k > 3 ? 1 : 0 }) }]],
  cards: ['They all began to talk at once about the sentries, the guns and the stones, and what ought to be done.',
    ['badger', 'Be quiet at once, all of you!'], 'The Badger finished his cheese, wiped his mouth, and turned to Toad.', ['badger', 'Toad! You bad, troublesome little animal! What would your father, my old friend, have said to all your goings on?'],
    'Toad rolled over on the sofa, shaken by sobs.', ['badger', 'There, there! We’ll say no more. There are more ways of getting back a place than taking it by storm. I’m going to tell you a great secret.'] ] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: supper, light: ['night', 'night'], mood: 'tense', wide: 1100, near: 800,
  cast: [['badger', 190, { dir: 1, sit: 1, y: 690 }], ['rat', 60, { dir: 1, sit: 1, y: 690 }], ['mole', -40, { dir: 1 }], ['toadRat', 340, { dir: -1, do: (k, t) => k > 4.2 ? { joy: 1, y: GY - Math.abs(Math.sin(t*6))*30 } : {} }]],
  cards: [['badger', 'There is an underground passage that leads from the river-bank, quite near here, right up into the middle of Toad Hall.'], ['toadRat', 'O, nonsense, Badger! I know every inch of Toad Hall.'],
    ['badger', 'Your father found it and showed it to me. “Don’t let my son know,” he said. “He’s a good boy, but he simply cannot hold his tongue. Tell him only if he’s ever in a real fix.”'],
    ['badger', 'Now, the Otter, dressed as a sweep, has found out that tomorrow night is the Chief Weasel’s birthday banquet. All the weasels will be in the dining-hall, with no guns, no swords, no sticks!'],
    ['badger', 'The passage comes up under the butler’s pantry, next to the dining-hall. We shall creep in, and rush upon them.'], ['toadRat', 'And whack ’em, and whack ’em, and whack ’em!'] ] });
stage(S, { at: INSIDE.rat + 1400, inside: true, set: (k, t) => room(t, INSIDE.rat + 1400, { wall: 'red', floor: 'boards', window: { x: 200, kind: 'plain', w: 150, h: 170, y: 300, night: true, river: true, curtain: '#C8A0A0' }, things: [F.bed(-40, 300)] }), light: ['night', 'night'], mood: 'calm', wide: 900, near: 760,
  cast: [['toadRat', -40, { dir: 1, draw: (x, y, t, o, k) => lying('toadRat', x - 110, y - 118, { eyes: 'shut' }) }]],
  front: (k, t) => { const a = seg(k, .4, 1); if(a <= 0) return; flat(); c.globalAlpha = a*.6; c.fillStyle = '#F8F2FF'; c.beginPath(); c.ellipse(W*.68, H*.32, W*.18, H*.12, 0, 0, TAU); c.fill(); c.globalAlpha = a; c.fillStyle = '#5A8AB0'; c.fillRect(W*.55, H*.34, W*.26, 6); c.fillStyle = '#C8323A'; c.fillRect(W*.6 + Math.sin(t)*20, H*.29, 60, 14); c.globalAlpha = 1; land(); },
  cards: ['When they went to bed, Toad lay awake for a long time, tossing about. But his dreams, when at last he slept, were a muddle.', 'Roads that ran away from him just when he thought he had got them, and canals that chased him and caught him, and a barge that sailed into the banqueting-hall with his week’s washing, just as he was giving a dinner-party.'] });

/* the next morning */
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: (k, t) => { parlour(k, t); heaps(k, t, Math.floor(1 + k*1.2)); }, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['rat', 120, { dir: 1, kneel: 1, handN: [40, -40] }], ['badger', 330, { dir: -1, sit: 1, y: 700, carry: paper, handN: [30, -90] }], ['toadRat', 520, { dir: -1, in: 2.6 }]],
  cards: ['Next morning Toad found the Rat sorting weapons into four little heaps on the floor.',
    { who: 'Rat', text: 'Here’s-a-sword-for-the-Rat, here’s-a-sword-for-the-Mole, here’s-a-sword-for-the-Toad, here’s-a-sword-for-the-Badger! Here’s-a-pistol-for-the-Rat, here’s-a-pistol-for-the-Mole, here’s-a-pistol-for-the-Toad…', at: [INSIDE.rat + 140, 520] },
    ['badger', 'That’s all very well, Rat. But once inside the dining-hall, we four with our sticks shall clear the floor in five minutes.'],
    ['toadRat', 'I’ll learn ’em to steal my house! I’ll learn ’em, I’ll learn ’em!'], ['rat', 'Don’t say “learn ’em,” Toad. It’s not good English.'], ['badger', 'What are you always nagging at Toad for? What’s the matter with his English? It’s the same what I use myself, and if it’s good enough for me, it ought to be good enough for you!'] ] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: (k, t) => { parlour(k, t); heaps(k, t, 4); }, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['moleWash', -560, { id: 'mole', name: 'Mole', dir: 1, move: [[0, 1, -100]], joy: 1 }], ['rat', 140, { dir: -1 }], ['badger', 520, { dir: -1, sit: 1, y: 700 }], ['toadRat', 380, { dir: -1, do: (k) => ({ mad: k > 4 && k < 5 ? 1 : 0 }) }]],
  cards: ['In came the Mole, very pleased with himself, wearing the washerwoman’s gown, shawl and rusty black bonnet.',
    ['mole', 'I went to Toad Hall and asked the sentries, “Want any washing done?” “Go away, washerwoman! We don’t do washing on duty.”'],
    ['mole', 'Then I told the sergeant, very quiet, that a hundred bloodthirsty badgers would attack tonight by the paddock, six boat-loads of Rats with pistols would come up the river, and the Death-or-Glory Toads would storm the orchard!'],
    ['mole', 'And now the stoats are all sent out to the far parts of the grounds, grumbling that the weasels stay warm at the banquet!'],
    ['toadRat', 'O, you silly ass, Mole! You’ve been and spoilt everything!'], ['badger', 'Mole, I perceive you have more sense in your little finger than some other animals have in the whole of their fat bodies. You have managed excellently. Good Mole! Clever Mole!'] ] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: supper, light: ['day', 'gold'], mood: 'calm', wide: 1100, near: 800,
  cast: [['badger', -20, { dir: 1, sit: 1, y: 700, eyes: 'shut' }], ['mole', 120, { dir: 1, sit: 1, y: 690 }], ['toadRat', 300, { dir: -1, sit: 1, y: 690, joy: 1, do: (k, t) => ({ handN: [34, -110 + Math.sin(t*3)*10] }) }], ['rat', 460, { dir: -1, carry: rope, handN: [30, -60] }]],
  front: (k, t) => { c.fillStyle = '#C8323A'; c.save(); c.translate(INSIDE.rat - 20, GY - 140); c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(18, 24); c.lineTo(-18, 24); c.fill(); c.restore(); },
  cards: ['After a lunch of bacon and broad beans, the Badger took forty winks with a handkerchief over his face, while the Rat went on muttering over his heaps, “Here’s-a-belt-for-the-Rat…”',
    'So the Mole drew his arm through Toad’s, led him out into the open air, shoved him into a wicker chair, and made him tell him all his adventures from beginning to end. Which Toad was only too willing to do.',
    'The Mole was a good listener, and Toad rather let himself go. Indeed, much of it was really what might have happened, had he only thought of it in time instead of ten minutes afterwards.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Secret Passage', scenes: S });
}
