/* Part 8: Home (chapter V, Dulce Domum, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const sleet = (k, t) => fallers(t, 'snow', .5);
/* the fore-court of Mole End: swept and sanded, with a garden seat, plaster statues, a skittle-alley and a goldfish pond */
const COURT = INSIDE.mole + 2200;
const statue = (x, fl, h, col = '#E8E2D6') => { c.fillStyle = shade(col, -.1); c.fillRect(x - 20, fl - 30, 40, 30); c.fillStyle = col; c.beginPath(); c.ellipse(x, fl - 30 - h*.4, 16, h*.4, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(x, fl - 30 - h*.85, 11, 0, TAU); c.fill(); };
const forecourt = (k, t, lit = 1) => room(t, COURT, { wall: 'earth', floor: 'sand', things: [F.door(380, '#3E6A4A'), (t, X, fl) => {
  c.fillStyle = '#E8D8A8'; c.font = 'italic 700 22px Lora, serif'; c.textAlign = 'center'; c.fillText('Mole End', X + 380, fl - 290);
  c.fillStyle = '#6A4A32'; c.fillRect(X - 160, fl - 70, 180, 12); c.fillRect(X - 156, fl - 58, 10, 58); c.fillRect(X + 6, fl - 58, 10, 58); c.fillRect(X - 160, fl - 130, 180, 10); // the garden seat
  statue(X - 520, fl, 120); statue(X - 380, fl, 90, '#E2DCD2'); statue(X + 620, fl, 130, '#EAE4D8');
  c.fillStyle = '#5A8AA8'; c.beginPath(); c.ellipse(X + 160, fl + 60, 120, 26, 0, 0, TAU); c.fill(); c.fillStyle = '#F2E0C8'; for(let i=0;i<18;i++){ const a = i/18*TAU; c.beginPath(); c.arc(X + 160 + Math.cos(a)*124, fl + 60 + Math.sin(a)*28, 7, 0, TAU); c.fill(); } c.fillStyle = '#E86A2A'; for(let i=0;i<3;i++){ c.beginPath(); c.ellipse(X + 120 + i*40 + Math.sin(t + i)*10, fl + 60, 9, 4, 0, 0, TAU); c.fill(); }
  c.strokeStyle = '#8A8A92'; c.lineWidth = 3; c.beginPath(); c.moveTo(X + 160, fl + 60); c.lineTo(X + 160, fl - 30); c.stroke(); c.fillStyle = '#D8E0E8'; c.beginPath(); c.arc(X + 160, fl - 44, 16, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(X + 154, fl - 50, 5, 0, TAU); c.fill(); // the silvered glass ball
  c.fillStyle = '#6A4A32'; c.fillRect(X - 980, fl - 40, 300, 10); for(let i=0;i<5;i++){ c.fillStyle = '#E8E0D0'; c.fillRect(X - 970 + i*14, fl - 62, 8, 22); } // the skittle-alley
  if(lit) glow(X + 380, fl - 260, 120, 'rgba(255,214,140,.8)', .5*lit); }] });
const home = (k, t, o = {}) => room(t, INSIDE.mole, { wall: 'earth', floor: 'earth', fire: o.fire ?? null, fireLit: o.lit ?? 1, things: [F.door(-800, '#3E6A4A'), F.shelves(400, 200), F.picture(80, 400, '#7A5A8A'), F.table(140, 300), F.bunk(640), F.lamp(160, 230), ...(o.dust ? [(t, X, fl) => { c.fillStyle = `rgba(190,180,160,${o.dust})`; c.fillRect(X - 1000, -200, 2000, fl + 300); }] : [])], glowAt: o.glow ? [[160, 250, 300, o.glow]] : [] });

/* coming home through the village */
S.push({ beats: true, light: ['dusk', 'dusk'], mood: 'calm', season: ['bare', 'bare'], snow: .3, cam: [[0, LANE - 300, 520, 1300], [1, VILLAGE - 1100, 520, 1300]],
  cards: [{ text: 'One cold December evening, the Mole and the Rat were hurrying home after a long day out with Otter. Sheep huddled at the hurdles, stamping their delicate feet.' }],
  bank(k, t){ for(let i=0;i<6;i++){ const R = rng(i + 77), x = LANE - 380 + i*60 + R()*20; c.fillStyle = '#F0EAE0'; c.beginPath(); c.ellipse(x, 668, 26, 16, 0, 0, TAU); c.fill(); c.fillStyle = '#3A3236'; c.beginPath(); c.ellipse(x + 24, 660, 8, 10, 0, 0, TAU); c.fill(); } c.strokeStyle = '#8A6A4A'; c.lineWidth = 4; c.beginPath(); c.moveTo(LANE - 440, 690); c.lineTo(LANE - 20, 690); c.moveTo(LANE - 440, 670); c.lineTo(LANE - 20, 670); c.stroke();
    const x = lerp(LANE - 500, VILLAGE - 1000, clamp(k)); act('rat', x + 60, GY + 10, { dir: 1, walk: 1, ph: x/10 }); act('mole', x - 60, GY + 14, { dir: 1, walk: 1, ph: x/10 + 1 }); } });
S.push({ beats: true, light: ['dusk', 'night'], lightBy: 2, mood: 'love', season: ['bare', 'bare'], snow: .5, cam: [[0, VILLAGE - 700, 540, 1000], [1.4, VILLAGE, 560, 900], [2, VILLAGE + 400, 540, 1000]],
  cards: [{ text: 'In a village, the cottage windows glowed orange-red, each like a little stage. Here a cat was stroked, there a sleepy child was carried to bed.' },
    { text: 'In one window hung a bird-cage, the bird a fluffy ball, asleep. Then a sting of sleet woke them as from a dream. Home was still far off.' }],
  bank(k, t){ const x = lerp(VILLAGE - 800, VILLAGE + 500, clamp(k/2)); act('rat', x + 60, GY + 10, { dir: 1, walk: .6, ph: x/12 }); act('mole', x - 60, GY + 14, { dir: 1, walk: .6, ph: x/12 + 1 }); },
  front(k, t){ if(k > 1.4) sleet(k, t); } });

/* the smell of home */
stage(S, { at: FIELDS + 200, light: ['night', 'night'], mood: 'tense', season: ['bare', 'bare'], snow: .5, wide: 1100, near: 800, front: sleet,
  cast: [['mole', -60, { dir: 1, do: (k, t) => ({ handN: [26, -120], joy: k > .3 && k < 1.2 ? .8 : 0, sad: k > 2 ? 1 : 0 }) }], ['rat', 140, { dir: 1, move: [[1.6, 2.6, 900]] }]],
  cards: ['On a dark road beyond, the Mole suddenly stopped dead, his nose searching. A faint call had reached him. It was the smell of his old home, which he had forgotten all summer!', ['mole', 'Ratty! Hold on! Come back! I want you, quick!'],
    ['rat', 'O, come along, Mole! It’s late, and the snow’s coming. And I want your nose, so come on quick!'],
    'Poor Mole stood alone, his heart torn in two. Then he turned his back on his home, and followed the unknowing Rat.'] });
stage(S, { at: FIELDS + 1000, light: ['night', 'night'], mood: 'sorrow', season: ['bare', 'bare'], snow: .5, wide: 1000, near: 760, front: sleet, back: (k, t, X) => { c.fillStyle = '#6A5A4A'; for(const dx of [-40, 40]){ c.beginPath(); c.ellipse(X + dx - 60, GY + 6, 34, 14, 0, 0, TAU); c.fill(); c.fillRect(X + dx - 94, GY - 30, 68, 36); } },
  cast: [['rat', -60, { dir: 1, sit: 1, y: GY - 30, do: (k) => ({ dir: k > .5 ? 1 : 1, sad: k > 3 ? .8 : 0 }) }], ['mole', 80, { dir: -1, sit: 1, y: GY - 26, sad: 1, do: (k, t) => ({ handN: [20, -110 + Math.sin(t*6)*4], eyes: k > 1 && k < 3 ? 'shut' : 'open' }) }]],
  cards: ['At last the Rat sat down on some tree-stumps, and noticed how silent the Mole was. Then the sob that the Mole had fought so long broke out, and another, and another.',
    ['rat', 'What is it, old fellow? Tell us your trouble.'],
    ['mole', 'I know it’s a shabby, dingy little place, not like your cosy quarters. But it was my own little home, and I was fond of it. I smelt it on the road, and I wanted it! And you wouldn’t turn back, Ratty!'],
    ['rat', 'I see it all now! What a pig I have been! Just a pig, a plain pig!'],
    ['rat', 'Come on, old chap. We’re going to find that home of yours. So hang River Bank, and supper too!'] ] });

/* finding Mole End */
S.push({ beats: true, light: ['night', 'night'], mood: 'merry', season: ['bare', 'bare'], snow: .5, cam: [[0, FIELDS + 700, 540, 1000], [2, FIELDS + 100, 560, 900]],
  cards: [{ text: 'Back they went. Suddenly the Mole dived across a ditch, through a hedge, over a field, and down a long, airless tunnel.' },
    { text: 'At last the Rat could stand up, and the Mole struck a match.' }],
  bank(k, t){ const x = k < 1 ? lerp(FIELDS + 1000, FIELDS + 300, k) : lerp(FIELDS + 300, FIELDS - 200, seg(k, 1, 1.8)); act('mole', x, GY + 14 + seg(k, 1.4, 1.8)*30, { dir: -1, walk: 1.2, ph: x/8, joy: 1 }); act('rat', x + 130, GY + 10, { dir: -1, walk: 1, ph: x/9 });
    if(k > 1.4){ flat(); c.fillStyle = `rgba(10,8,12,${seg(k, 1.4, 1.8)})`; c.fillRect(0, 0, W, H); if(k > 1.9){ glow(W/2, H*.6, 60, 'rgba(255,200,110,.9)', seg(k, 1.9, 2)); } land(); } },
  front: sleet });
stage(S, { at: COURT, inside: true, set: (k, t) => forecourt(k, t, .5), light: ['night', 'night'], mood: 'love', wide: 1300, near: 900,
  cast: [['mole', 220, { dir: -1, handN: [30, -100] }], ['rat', 40, { dir: 1, joy: .5, move: [[1, 2.4, -500]] }]],
  cards: ['They stood in a little fore-court, swept and sanded. Facing them was Mole’s front door, with “Mole End” painted over the bell-pull.',
    'There was a garden seat, plaster statues, a skittle-alley, and a round goldfish pond edged with cockle-shells, with a silvered glass ball in the middle.'] });

/* dust, and the Rat's kindness */
stage(S, { at: INSIDE.mole, inside: true, set: (k, t) => home(k, t, { dust: .35*(1 - seg(k, 2.4, 3.4)), glow: seg(k, 1, 2)*.6, fire: -380, lit: seg(k, 3, 4) }), light: ['night', 'night'], mood: 'sorrow', wide: 1100, near: 800,
  cast: [['mole', 0, { dir: 1, do: (k) => k < 2 ? { sit: 1, sad: 1, y: 690 } : { carry: brushes, handN: [30, -80], walk: k > 3 ? .6 : 0, ph: k*20 } }], ['rat', 300, { dir: -1, move: [[.6, 2, 100], [3, 3.8, -260]] }]],
  cards: ['But when the lamp was lit and the Mole saw the dust thick on everything, he sank down on a chair.', ['mole', 'O Ratty! Why did I bring you to this poor, cold little place, when you might be at River Bank, toasting your toes!'],
    ['rat', 'What a capital little house! So compact! So well planned! We’ll make a jolly night of it. Here, take the duster. I’ll see to the fire.'],
    'So the Mole dusted and polished, and the Rat soon had a cheerful blaze roaring up the chimney.'] });
stage(S, { at: INSIDE.mole, inside: true, fire: 1, set: (k, t) => home(k, t, { glow: .6, fire: -380 }), light: ['night', 'night'], mood: 'merry', wide: 1100, near: 800,
  cast: [['mole', 0, { dir: 1, do: (k) => k < 1.2 ? { sit: 1, sad: 1, y: 690 } : {} }], ['rat', 300, { dir: -1, move: [[1.6, 2, 460], [2.2, 2.8, 220]], do: (k) => ({ carry: k > 2.6 ? plate : null, handN: [30, -80] }) }]],
  cards: [['mole', 'But I’ve nothing to give you! Not a crumb!'], ['rat', 'What a fellow you are for giving in! I saw a sardine-opener on the dresser, and that means there are sardines about somewhere.'],
    'They hunted through every cupboard, and found a tin of sardines, a box of captain’s biscuits, and a German sausage in silver paper.',
    ['rat', 'There’s a banquet for you! I know some animals who would give their ears to be sitting down to supper with us tonight!'] ] });
stage(S, { at: INSIDE.mole, inside: true, fire: 1, set: (k, t) => home(k, t, { glow: .6, fire: -380 }), light: ['night', 'night'], mood: 'love', wide: 1100, near: 800,
  cast: [['mole', 0, { dir: 1, joy: .6 }], ['rat', 260, { dir: -1, do: (k) => ({ carry: k < 1.2 ? glass : null, handN: [30, -80] }) }]],
  cards: ['The Rat went down to the cellar, and came back with a bottle of beer in each paw and another under each arm.', ['rat', 'What a self-indulgent beggar you seem to be, Mole! Deny yourself nothing. This is really the jolliest little place I ever was in.'],
    'Quite cheerful again, the Mole told him how he got this from an aunt, and that was a bargain, and this other thing was bought by “going without”.', 'And the Rat, though desperately hungry, nodded and said, “Wonderful!” and “Most remarkable!”'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Home', scenes: S });
}
