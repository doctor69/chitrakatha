/* Part 12: Twenty Years (chapter VI, the end). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const COURT = INSIDE.court, CELL = INSIDE.cell;
const bench = (t, X, fl) => { c.fillStyle = '#5A3A26'; c.fillRect(X - 260, fl - 300, 520, 150); c.fillStyle = '#6A4A32'; c.fillRect(X - 280, fl - 310, 560, 16); c.fillStyle = '#C8A04A'; c.beginPath(); c.arc(X, fl - 420, 50, 0, TAU); c.fill(); c.fillStyle = '#8A2A2A'; c.fillRect(X - 30, fl - 440, 60, 40);
  c.fillStyle = '#6A4A32'; c.fillRect(X + 420, fl - 150, 220, 18); c.fillRect(X + 420, fl - 150, 14, 150); c.fillRect(X - 560, fl - 120, 260, 120); c.strokeStyle = '#6A4A32'; c.lineWidth = 6; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(X - 560 + i*52, fl - 120); c.lineTo(X - 560 + i*52, fl - 220); c.stroke(); } c.fillRect(X - 564, fl - 226, 268, 10); };
const court = (k, t) => room(t, COURT, { wall: 'panel', floor: 'boards', window: [{ x: -300, kind: 'tudor', w: 120, h: 220, y: 420 }, { x: 300, kind: 'tudor', w: 120, h: 220, y: 420 }], things: [bench] });
const dungeon = (k, t) => room(t, CELL, { wall: 'stone', floor: 'straw', window: { x: 200, kind: 'barred', w: 90, h: 90, y: 440 }, things: [F.door(-420, '#3A3A3E', false)] });

/* the court */
stage(S, { at: COURT, inside: true, set: court, light: ['day', 'day'], mood: 'tense', wide: 1300, near: 900,
  cast: [['magistrate', 0, { dir: 1, y: 420, s: .9 }], ['clerk', 500, { dir: -1, y: 556, carry: pencil, handN: [30, -70] }], ['toadSuit', -430, { dir: 1, y: 600, sad: 1 }], ['police', -260, { dir: 1, y: 690 }], ['police2', -600, { dir: 1, y: 690 }]],
  cards: ['“To my mind,” observed the Chairman of the Bench of Magistrates cheerfully, “the only difficulty in this otherwise very clear case is, how we can possibly make it sufficiently hot for the incorrigible rogue and hardened ruffian whom we see cowering in the dock before us.”',
    '“Let me see. He has been found guilty, on the clearest evidence, first, of stealing a valuable motor-car; secondly, of driving to the public danger; and, thirdly, of gross impertinence to the rural police.”',
    '“Mr. Clerk, will you tell us, please, what is the very stiffest penalty we can impose for each of these offences? Without, of course, giving the prisoner the benefit of any doubt, because there isn’t any.”',
    'The Clerk scratched his nose with his pen.', ['clerk', 'Some people would consider that stealing the motor-car was the worst offence. And so it is. But cheeking the police undoubtedly carries the severest penalty. And so it ought.'],
    ['clerk', 'Supposing you were to say twelve months for the theft, which is mild; and three years for the furious driving, which is lenient; and fifteen years for the cheek, which was pretty bad sort of cheek, judging by what we’ve heard from the witness-box.'],
    ['clerk', 'Those figures, if added together correctly, tot up to nineteen years…'], '“First-rate!” said the Chairman. “Prisoner! Pull yourself together and try and stand up straight. It’s going to be twenty years for you this time.”'] });

/* through the town to the castle */
S.push({ beats: true, light: ['day', 'day'], mood: 'sorrow', cam: [[0, MARKET - 500, 520, 1300], [3, CASTLE - 300, 520, 1300]],
  cards: [{ text: 'Then the brutal minions of the law fell upon the hapless Toad, loaded him with chains, and dragged him from the Court House, shrieking, praying, protesting,' },
    { text: 'across the market-place, where the playful populace, always as severe upon detected crime as they are sympathetic and helpful when one is merely “wanted”, assailed him with jeers, carrots and popular catch-words;' },
    { text: 'past hooting school children, their innocent faces lit up with the pleasure they ever derive from the sight of a gentleman in difficulties;' }],
  bank(k, t){ const x = lerp(MARKET - 900, CASTLE - 500, clamp(k/3)); for(let i=0;i<7;i++){ const R = rng(i + 9), px = MARKET - 800 + i*260 + R()*80; act(i % 2 ? 'villager' : 'villager2', px, GY - 20 + (i % 3)*8, { dir: px < x ? 1 : -1, s: .9, handN: [36, -130 + Math.sin(t*4 + i)*10], talk: true }); }
    act('police', x + 120, GY + 10, { dir: 1, walk: 1, ph: x/12, carry: truncheon, handN: [30, -60] }); act('toadSuit', x, GY + 14, { dir: 1, walk: 1, ph: x/12 + 1, sad: 1, handN: [24, -50] }); act('police2', x - 120, GY + 10, { dir: 1, walk: 1, ph: x/12 + 2 });
    c.strokeStyle = '#6A6A70'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 24, GY - 56); c.quadraticCurveTo(x + 70, GY - 20, x + 120, GY - 60); c.stroke();
    for(let i=0;i<4;i++){ const u = ((t*.6 + i*.25) % 1); c.fillStyle = '#E8782A'; c.save(); c.translate(lerp(x - 400 + i*200, x, u), GY - 100 - Math.sin(u*Math.PI)*120); c.rotate(t*6 + i); c.fillRect(-14, -3, 28, 6); c.restore(); } } });
S.push({ beats: true, light: ['day', 'dusk'], lightBy: 3, mood: 'sorrow', cam: [[0, CASTLE - 200, 500, 1300], [2, CASTLE, 470, 1100], [3, CASTLE + 50, 450, 1000]],
  cards: [{ text: 'across the hollow-sounding drawbridge, below the spiky portcullis, under the frowning archway of the grim old castle, whose ancient towers soared high overhead;' },
    { text: 'past guardrooms full of grinning soldiery off duty, past sentries who coughed in a horrid, sarcastic way, because that is as much as a sentry on his post dare do to show his contempt and abhorrence of crime;' },
    { text: 'up time-worn winding stairs, past men-at-arms in casquet and corselet of steel, darting threatening looks through their vizards; across courtyards, where mastiffs strained at their leash and pawed the air to get at him;' }],
  bank(k, t){ const x = lerp(CASTLE - 600, CASTLE + 60, seg(k, 0, 2.6)); act('soldier', CASTLE - 260, GY - 6, { dir: 1, carry: halberd, handN: [30, -90] }); act('soldier', CASTLE + 300, GY - 6, { dir: -1, carry: halberd, handN: [30, -90], talk: k > 1 && k < 2 }); if(k > 2) dog(CASTLE + 200, GY + 10, 1.2, t, { dir: -1, bark: true });
    fade(1 - seg(k, 2.4, 2.9), () => { act('police', x + 120, GY + 10, { dir: 1, walk: 1, ph: x/12 }); act('toadSuit', x, GY + 14, { dir: 1, walk: 1, ph: x/12 + 1, sad: 1 }); act('police2', x - 120, GY + 10, { dir: 1, walk: 1, ph: x/12 + 2 }); }); } });

/* the dungeon */
stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'sorrow', wide: 1100, near: 800,
  back: (k, t, X) => glow(X - 200, 500, 200, 'rgba(255,200,120,.6)', .5),
  cast: [['sergeant', -160, { dir: 1 }], ['gaoler', 120, { dir: -1, carry: keys, handN: [30, -70], do: (k) => ({ eyes: k < 1.2 ? 'shut' : 'open' }) }], ['toadSuit', -300, { dir: 1, sad: 1, out: 3.2 }]],
  cards: ['past ancient warders, their halberds leant against the wall, dozing over a pasty and a flagon of brown ale; on and on, past the rack-chamber and the thumbscrew-room, past the turning that led to the private scaffold,',
    'till they reached the door of the grimmest dungeon that lay in the heart of the innermost keep. There at last they paused, where an ancient gaoler sat fingering a bunch of mighty keys.',
    ['sergeant', 'Oddsbodikins! Rouse thee, old loon, and take over from us this vile Toad, a criminal of deepest guilt and matchless artfulness and resource. Watch and ward him with all thy skill; and mark thee well, greybeard, should aught untoward befall, thy old head shall answer for his!'],
    'The gaoler nodded grimly, laying his withered hand on the shoulder of the miserable Toad. The rusty key creaked in the lock, the great door clanged behind them,',
    'and Toad was a helpless prisoner in the remotest dungeon of the best-guarded keep of the stoutest castle in all the length and breadth of Merry England.'] });
stage(S, { at: CELL, inside: true, set: dungeon, light: ['night', 'night'], mood: 'sorrow', wide: 900, near: 700,
  cast: [['toadSuit', 0, { dir: 1, sit: 1, y: 690, sad: 1, eyes: 'shut', do: (k, t) => ({ handN: [20, -100 + Math.sin(t*3)*4] }) }]],
  cards: ['When Toad found himself immured in a dank and noisome dungeon, and knew that all the grim darkness of a medieval fortress lay between him and the outer world of sunshine and well-metalled high roads,',
    'where he had lately been so happy, disporting himself as if he had bought up every road in England, he flung himself at full length on the floor, and shed bitter tears, and abandoned himself to dark despair.',
    { who: 'Toad', text: 'This is the end of everything. At least it is the end of the career of Toad, which is the same thing. The popular and handsome Toad, the rich and hospitable Toad, the Toad so free and careless and debonair!', at: [CELL + 30, GY - 140] },
    { who: 'Toad', text: 'O unhappy and forsaken Toad! O wise old Badger! O clever, intelligent Rat and sensible Mole! What sound judgements, what a knowledge of men and matters you possess! O unhappy and forsaken Toad!', at: [CELL + 30, GY - 140] },
    'With lamentations such as these he passed his days and nights for several weeks, refusing his meals or intermediate light refreshments.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Twenty Years', scenes: S });
}
