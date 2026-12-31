/* Part 13: The Night Search (chapter VII, The Piper at the Gates of Dawn, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
/* the moon, low and huge, rising free of its moorings */
const moon = (k, a, rise) => { if(a <= 0) return; flat(); const x = W*.72, y = lerp(H*.62, H*.18, rise); c.globalAlpha = a; glow(x, y, 160, 'rgba(240,240,255,.6)', .6); c.fillStyle = '#F4F2E6'; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.fill(); c.fillStyle = 'rgba(200,196,180,.5)'; c.beginPath(); c.arc(x - 12, y - 8, 9, 0, TAU); c.arc(x + 14, y + 10, 6, 0, TAU); c.fill(); c.globalAlpha = 1; land(); };
const silver = a => { flat(); c.fillStyle = `rgba(30,40,90,${a})`; c.fillRect(0, 0, W, H); land(); };

stage(S, { at: RATHOLE - 300, light: ['dusk', 'night'], lightBy: 2, mood: 'calm', wide: 1100, near: 800,
  cast: [['mole', -60, { dir: 1, sit: 1, y: GY + 4 }], ['rat', 360, { dir: -1, in: 1.4, move: [[1.4, 2.4, 140]], do: (k) => ({ sad: k > 3 ? .6 : 0 }) }]],
  cards: ['It was a hot midsummer night, past ten o’clock, and the willow-wren was twittering his thin little song. The Mole lay on the bank, waiting for the Rat to come back from the Otters’.',
    ['mole', 'Well, did they ask you to stay to supper?'], ['rat', 'They did, but I couldn’t stay. Little Portly is missing again, for some days now. He can’t swim very well yet, and Otter keeps thinking of the weir, and of traps.'],
    ['rat', 'Otter’s not going to bed tonight. Every night he goes and sits at the old ford, where he taught Portly to swim and to catch his first fish. Just on the chance, you know.'] ] });
stage(S, { at: RATHOLE - 300, light: ['night', 'night'], mood: 'love', wide: 1100, near: 800,
  back: (k, t, X) => boat(X + 300, 650, t, { tip: .02 }),
  cast: [['mole', -60, { dir: 1, sit: 1, y: GY + 4, do: (k) => k > 1 ? { sit: 0 } : {} }], ['rat', 140, { dir: -1, sit: 1, y: GY + 4 }]],
  cards: ['They were silent, both thinking of the lonely, heart-sore animal watching by the ford the long night through.',
    ['mole', 'Rat, I simply can’t go to bed and do nothing. Let’s get the boat out and paddle upstream. The moon will be up soon, and we’ll search as well as we can.'],
    ['rat', 'Just what I was thinking. It’s not the sort of night for bed anyhow.'] ] });
S.push({ beats: true, light: ['night', 'night'], mood: 'calm', cam: [[0, RATHOLE + 400, 560, 1200], [2, BACKWATER - 1200, 560, 1200]],
  cards: [{ text: 'The Rat paddled with caution. Midstream a narrow track faintly reflected the sky, but the shadows of the banks looked as solid as the banks themselves.' },
    { text: 'Dark as it was, the night was full of small noises, song and chatter and rustling, from the busy little folk who work by night.' }],
  bank(k, t){ const x = lerp(RATHOLE + 200, BACKWATER - 1300, clamp(k/2)); boat(x, 660, t, { crew: [['rat', 0, { dir: 1 }], ['mole', -90, { dir: 1 }]], row: 1 }); for(let i=0;i<8;i++){ const R = rng(i + 61); c.fillStyle = `rgba(255,240,180,${.4 + Math.sin(t*3 + i)*.3})`; c.beginPath(); c.arc(x - 600 + R()*1300, 560 + R()*100, 2, 0, TAU); c.fill(); } } });
S.push({ beats: true, light: ['night', 'night'], mood: 'love', cam: [[0, BACKWATER - 1200, 560, 1200], [2, BACKWATER - 400, 560, 1200]],
  cards: [{ text: 'Then the moon rose slowly and majestically from behind the low hills, till it swung clear and rode off, free of moorings.' },
    { text: 'Meadows, gardens and the river itself shone again as by day, but with a tremendous difference. They landed in this silent silver kingdom, and searched the hedges, hollow trees and ditches.' }],
  bank(k, t){ const x = lerp(BACKWATER - 1300, BACKWATER - 500, clamp(k/2)); boat(x, 660, t, { crew: [['rat', 0, { dir: 1 }], ['mole', -90, { dir: 1 }]], row: 1 }); },
  front(k, t){ moon(k, 1, seg(k, 0, 1.4)); } });
S.push({ beats: true, light: ['night', 'dawn'], lightBy: 3, mood: 'love', cam: [[0, BACKWATER + 300, 560, 1200], [3, ISLAND - 900, 560, 1200]],
  cards: [{ text: 'Then the moon sank, and mystery held field and river once more.' },
    { text: 'The sky turned a new colour. A bird piped suddenly, and was still, and a light breeze set the reeds rustling.' },
    { text: 'In the stern, while Mole sculled, the Rat suddenly sat up and listened with a passionate intentness.' }],
  bank(k, t){ const x = lerp(BACKWATER + 200, ISLAND - 1000, clamp(k/3)); boat(x, 660, t, { crew: [['mole', 0, { dir: 1 }], ['rat', -90, { dir: 1, eyes: k > 2 ? 'shut' : 'open' }]], row: k < 2.6 ? 1 : .3 }); },
  front(k, t){ moon(k, 1 - seg(k, 0, 1.2), 1 - seg(k, 0, 1.2)*.5); } });

/* the piping */
stage(S, { at: ISLAND - 900, light: ['dawn', 'dawn'], mood: 'love', wide: 1000, near: 800,
  back: (k, t, X) => boat(X, 660, t, { crew: [['mole', 30, { dir: 1 }], ['rat', -70, { dir: 1, eyes: k < 3 ? 'shut' : 'open', joy: 1 }]], row: .3 }),
  cast: [],
  cards: [{ who: 'Rat', text: 'It’s gone! So beautiful and strange and new! Since it was to end so soon, I almost wish I had never heard it. For it has roused a longing in me that is pain.', at: [ISLAND - 960, 520] },
    { who: 'Rat', text: 'Now it passes on and I begin to lose it. O, Mole! The beauty of it! The merry bubble and joy, the thin, clear, happy call of the distant piping! Such music I never dreamed of.', at: [ISLAND - 960, 520] },
    { who: 'Rat', text: 'Row on, Mole, row! For the music and the call must be for us.', at: [ISLAND - 960, 520] },
    'The Mole, greatly wondering, obeyed. “I hear nothing,” he said, “but the wind playing in the reeds.”', 'The Rat never answered. Rapt and trembling, he was held by this new divine thing, like a happy infant in a strong, safe grasp.'] });
S.push({ beats: true, light: ['dawn', 'dawn'], mood: 'love', cam: [[0, ISLAND - 800, 560, 1100], [2, ISLAND - 300, 580, 1000]],
  cards: [{ text: 'With a nod, the Rat sent the boat up a long backwater. The light grew, and they could see the colours of the flowers at the water’s edge.' },
    { text: 'Then the music reached the Mole too, and he understood. He breathed hard and fast, and the tears stood in his eyes.' },
    { text: 'They drew near a great weir, closing the backwater from bank to bank. And in midmost of the stream, embraced in the weir’s shimmering arm-spread, lay a small island, fringed close with willow and silver birch and alder.' }],
  bank(k, t){ const x = lerp(ISLAND - 900, ISLAND - 500, clamp(k/3)); for(let i=0;i<40;i++){ const R = rng(i + 8), fx = x - 700 + R()*1400; c.fillStyle = ['#A85AB8', '#E07AB0', '#FFF4D6'][i % 3]; c.beginPath(); c.ellipse(fx, 702 + R()*14, 5, 12, 0, 0, TAU); c.fill(); } boat(x, 660, t, { crew: [['mole', 30, { dir: 1, sad: k > 2 ? .4 : 0 }], ['rat', -70, { dir: 1, eyes: 'shut', joy: 1 }]], row: .5 }); } });
stage(S, { at: ISLAND, light: ['dawn', 'dawn'], mood: 'love', wide: 1100, near: 900,
  back: (k, t, X) => { c.fillStyle = hex('#7EAA5E', lightNow[5], .2); c.beginPath(); c.ellipse(X, GY + 20, 700, 110, 0, 0, TAU); c.fill(); for(const [dx, col] of [[-420, '#F2C8D0'], [-260, '#FFF2F4'], [300, '#F6D8DC'], [460, '#FFFFFF']]){ c.fillStyle = '#6A4A32'; c.fillRect(X + dx - 6, GY - 160, 12, 160); c.fillStyle = col; c.beginPath(); c.arc(X + dx, GY - 190, 70, 0, TAU); c.fill(); } },
  cast: [['mole', -160, { dir: 1, in: .4, do: (k) => ({ kneel: k > 2 ? 1 : 0 }) }], ['rat', -60, { dir: 1, in: .4, do: (k) => ({ eyes: 'open', kneel: k > 2 ? 1 : 0 }) }]],
  cards: ['In solemn expectancy they moored at the flowery edge of the island, and pushed through the blossom to a little lawn of marvellous green, set round with crab-apple, wild cherry and sloe.',
    ['rat', 'This is the place of my song-dream, the place the music played to me. Here, in this holy place, here if anywhere, surely we shall find Him!'],
    'Then a great Awe fell upon the Mole, and bowed his head, and rooted his feet to the ground. It was no panic terror. He felt wonderfully at peace and happy. But the awe held him.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Night Search', scenes: S });
}
