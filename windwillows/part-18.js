/* Part 18: The Sea Rat (chapter IX, Wayfarers All, the end). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
/* a dream-picture of the south, as the Sea Rat tells it: sea, a sailing ship, white towns on the hills */
const vision = (k, t, a, kind = 0) => { if(a <= 0) return; flat(); const x = W*.7, y = H*.34, r = Math.min(W, H)*.24; c.save(); c.globalAlpha = a; c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  const sky = c.createLinearGradient(0, y - r, 0, y + r); sky.addColorStop(0, kind === 2 ? '#2A2A5A' : '#8AC8F0'); sky.addColorStop(.55, kind === 2 ? '#E8A060' : '#F8E8C8'); sky.addColorStop(.56, '#2A7AB0'); sky.addColorStop(1, '#1A5A8A'); c.fillStyle = sky; c.fillRect(x - r, y - r, r*2, r*2);
  c.fillStyle = kind === 1 ? '#C8B080' : '#8AA060'; c.beginPath(); c.moveTo(x - r, y + r*.12); c.quadraticCurveTo(x - r*.4, y - r*.3, x, y + r*.1); c.lineTo(x - r, y + r*.2); c.fill(); for(let i=0;i<6;i++){ c.fillStyle = '#F8F4EC'; c.fillRect(x - r*.9 + i*r*.12, y - r*.04 - (i % 3)*r*.06, r*.08, r*.06); c.fillStyle = '#C8603A'; c.fillRect(x - r*.9 + i*r*.12, y - r*.06 - (i % 3)*r*.06, r*.08, r*.02); }
  const sx = x + r*.2 + Math.sin(t*.3)*r*.2, sy = y + r*.18 + Math.sin(t*1.4)*3; c.fillStyle = '#5A3A2A'; c.beginPath(); c.moveTo(sx - r*.22, sy); c.lineTo(sx + r*.22, sy); c.lineTo(sx + r*.16, sy + r*.08); c.lineTo(sx - r*.16, sy + r*.08); c.fill(); c.fillStyle = '#F4EEDE'; c.beginPath(); c.moveTo(sx, sy - r*.42); c.lineTo(sx, sy - r*.02); c.lineTo(sx + r*.18, sy - r*.04); c.fill(); c.beginPath(); c.moveTo(sx - r*.02, sy - r*.36); c.lineTo(sx - r*.02, sy - r*.04); c.lineTo(sx - r*.2, sy - r*.06); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(x - r + ((t*20 + i*90) % (r*2)), y + r*.4 + i*8); c.lineTo(x - r + ((t*20 + i*90) % (r*2)) + 30, y + r*.4 + i*8); c.stroke(); }
  if(kind === 2) for(let i=0;i<14;i++){ const R = rng(i + 3); c.fillStyle = '#FFF4C8'; c.beginPath(); c.arc(x - r + R()*r*2, y - r + R()*r*.8, 1.6, 0, TAU); c.fill(); }
  c.restore(); c.strokeStyle = `rgba(255,250,235,${a})`; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.globalAlpha = 1; land(); };
const lunch = (k, t, X) => { c.fillStyle = '#F2EEE6'; c.fillRect(X - 120, GY - 4, 240, 12); c.fillStyle = '#D8B060'; c.fillRect(X - 100, GY - 12, 120, 10); c.fillStyle = '#C8402E'; c.fillRect(X + 30, GY - 14, 40, 12); c.fillStyle = '#4A6A3A'; c.fillRect(X + 80, GY - 50, 16, 44); c.fillStyle = '#C8A060'; c.fillRect(X + 76, GY - 30, 24, 24); };

stage(S, { at: LANE - 200, light: ['gold', 'gold'], mood: 'love', season: ['autumn', 'autumn'], wide: 1000, near: 760, front: (k, t) => vision(k, t, seg(k, .4, 1)*(1 - seg(k, 3.6, 4))),
  cast: [['rat', -220, { dir: 1, sit: 1, y: GY + 4 }], ['seaRat', 60, { dir: -1, sit: 1, y: GY + 4 }]],
  cards: ['“My ancestor was a Norwegian,” said the Sea Rat, “who came to Constantinople with the great King Sigurd’s ships, sixty of them, and the Emperor and Empress came down to welcome him, and all the streets were hung with purple and gold.”',
    ['seaRat', 'I sailed mostly along the coasts, rarely out of sight of land, for it’s the shore life that holds me. On my last voyage we sailed through the Grecian Islands. Golden days and balmy nights, sleeping in some cool temple in the heat of the day, and feasting and song under great stars at night!'],
    ['seaRat', 'Then up the Adriatic, its shores swimming in amber, rose and aquamarine, to Venice, down a path of gold at sunrise. On summer nights the Grand Canal is so crowded with boats you could walk across it!'],
    ['seaRat', 'At one little town we threw our wine casks overboard, tied in a long line, and the crew rowed ashore singing, towing them behind like a mile of porpoises.'] ] });
stage(S, { at: LANE - 200, light: ['gold', 'gold'], mood: 'merry', season: ['autumn', 'autumn'], wide: 1000, near: 760, back: (k, t, X) => { if(k > 1) lunch(k, t, X - 80); },
  cast: [['rat', -220, { dir: 1, do: (k) => ({ sit: k > 1 ? 1 : 0, y: k > 1 ? GY + 4 : GY, carry: k < 1 ? basket : null, handN: [30, -60] }) }], ['seaRat', 60, { dir: -1, sit: 1, y: GY + 4, do: (k) => ({ carry: k > 2 ? glass : null, handN: [30, -80] }) }]],
  cards: ['The Water Rat ran home for a basket: a yard of French bread, a sausage out of which the garlic sang, some cheese which lay down and cried, and a straw-covered flask of bottled sunshine from far Southern slopes.',
    'When the Sea Rat had eaten, he filled his glass with the red wine and went on.', ['seaRat', 'I came home by Spain and Portugal and the Devon harbours. There I caught the first hints of spring, and tramped inland to the farm.'],
    ['seaRat', 'And now I’ve had enough of the farm, and the call is back. I’m off South again, to the sea.'] ] });
stage(S, { at: LANE - 200, light: ['gold', 'dusk'], lightBy: 4, mood: 'love', season: ['autumn', 'autumn'], wide: 1000, near: 760, back: (k, t, X) => lunch(k, t, X - 80), front: (k, t) => vision(k, t, seg(k, .4, 1)*(1 - seg(k, 3.4, 3.8)), 2),
  cast: [['rat', -220, { dir: 1, sit: 1, y: GY + 4, eyes: 'open', do: (k) => ({ joy: .3 }) }], ['seaRat', 60, { dir: -1, sit: 1, y: GY + 4 }]],
  cards: ['The Sea Rat’s eyes were the changing grey-green of the leaping northern seas, and in the glass shone a hot ruby that seemed the very heart of the South. The Water Rat, fascinated, could not look away.',
    'And his talk became like song: the sailors’ chanty as they weighed the dripping anchor, the fisherman hauling his nets at sundown against an apricot sky, guitars from the boats, treasure islands, and then the homecoming, and the lit and curtained windows of home.'] });
stage(S, { at: LANE - 200, light: ['dusk', 'dusk'], mood: 'love', season: ['autumn', 'autumn'], wide: 1000, near: 760, back: (k, t, X) => lunch(k, t, X - 80),
  cast: [['rat', -220, { dir: 1, sit: 1, y: GY + 4 }], ['seaRat', 60, { dir: -1, do: (k) => k > 3 ? { move: [[3, 4.4, 900]] } : {} }]],
  cards: [['seaRat', 'Now I take to the road again, to a little grey sea town on a steep harbour, with stone steps overhung by pink valerian. There one fine morning the ship of my choice will fill her sails, and we shall be pointing South!'],
    ['seaRat', 'And you will come too, young brother. The days pass, and never return. Take the Adventure, heed the call! It’s but a banging of the door behind you, a happy step forward, and you are into the new life!'],
    ['seaRat', 'Then some day long hence, come home to your quiet river with a store of goodly memories. I will linger, and look back. You will surely come too, for I know it.'],
    'The voice died away. The Water Rat, paralysed and staring, saw at last but a distant speck on the white surface of the road.'] });

S[S.length - 1].bank = (function(b){ return function(k, t){ lunch(k, t, LANE - 280); act('rat', LANE - 420, GY + 4, { dir: 1, sit: 1 }); const x = k < 2 ? LANE - 140 : lerp(LANE - 140, LANE + 800, seg(k, 2, 3.4)); act('seaRat', x, GY, { dir: k < 2 ? -1 : 1, walk: k > 2 ? 1 : 0, ph: x/12, talk: k < 2.6, carry: bundle, handN: [28, -60] }); }; })();

/* the call, and the Mole */
stage(S, { at: RATHOLE, light: ['dusk', 'dusk'], mood: 'tense', season: ['autumn', 'autumn'], wide: 1000, near: 760,
  cast: [['rat', -200, { dir: 1, do: (k) => ({ carry: k < 1.4 ? satchel : stick, handN: [30, -60], eyes: 'open' }), move: [[.4, 1.4, -100]] }], ['mole', 300, { dir: -1, in: 1.4, move: [[1.6, 2.4, 0]], do: (k) => k > 3 ? { handN: [40, -110] } : {} }]],
  cards: ['Like one in a dream, the Rat went home, packed a satchel, took a stout stick, and stepped over the threshold just as the Mole came to the door.',
    ['mole', 'Why, where are you off to, Ratty?'], ['rat', 'Going South, with the rest of them. Seawards first, and then on shipboard, and so to the shores that are calling me!'],
    'The Mole looked into his friend’s eyes, and saw that they were glazed and set and turned a streaked and shifting grey. They were not his friend’s eyes, but the eyes of some other animal!',
    'Grappling with him strongly, the Mole dragged him inside, threw him down, and held him.'] });
stage(S, { at: INSIDE.rat, inside: true, fire: 1, set: (k, t) => room(t, INSIDE.rat, { wall: 'red', floor: 'boards', fire: -220, window: { x: 420, kind: 'round', w: 120, y: 330 }, things: [F.rug(-120, 520), F.armchair(-20, '#8A3A3A'), F.shelves(560, 240), F.door(-660, '#6A4A32')] }), light: ['night', 'night'], mood: 'love', wide: 1000, near: 760,
  cast: [['rat', -20, { dir: 1, sit: 1, y: 700, do: (k) => ({ eyes: k > .8 && k < 1.6 ? 'shut' : 'open', sad: k < 1.6 ? 1 : 0 }) }], ['mole', 200, { dir: -1, do: (k) => k > 3 ? { carry: pencil, handN: [30, -80] } : {} }]],
  cards: ['The Rat struggled a moment, then lay still, trembling, and fell into a troubled doze. When he woke, his eyes were clear and brown again. He could not explain what had happened.',
    'So the Mole, who had locked the satchel in a drawer, talked lightly of the harvest, the towering wagons and the moon over the sheaves; of apples and nuts and jams; and at last of midwinter and its snug home life.',
    ['mole', 'It’s quite a long time since you did any poetry. You might have a try at it this evening, instead of… well, brooding over things so much.'],
    'The Rat pushed the paper away from him wearily. But when the Mole looked in again some time later, the Rat was absorbed and deaf to the world, alternately scribbling and sucking the top of his pencil.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Sea Rat', scenes: S });
}
