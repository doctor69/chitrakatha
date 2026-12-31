/* Part 16: The Engine-driver (chapter VIII, Toad's Adventures, the end). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const fox = (x, y, s, t, o = {}) => { c.save(); c.translate(x, y); c.scale(s*(o.dir || 1), s); c.fillStyle = '#C8642A'; c.beginPath(); c.ellipse(0, -26, 34, 14, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-30, -26); c.quadraticCurveTo(-70, -30 + Math.sin(t*2)*6, -64, -6); c.lineTo(-40, -20); c.fill(); c.fillStyle = '#F6EEE0'; c.beginPath(); c.arc(-62, -8, 6, 0, TAU); c.fill();
  c.fillStyle = '#C8642A'; c.beginPath(); c.moveTo(26, -36); c.lineTo(58, -30); c.lineTo(30, -16); c.fill(); for(const d of [0, 10]){ c.beginPath(); c.moveTo(28 + d, -38); c.lineTo(32 + d, -54); c.lineTo(38 + d, -38); c.fill(); } c.strokeStyle = '#3A2A22'; c.lineWidth = 4; for(const lx of [-20, -8, 14, 24]){ c.beginPath(); c.moveTo(lx, -16); c.lineTo(lx, 0); c.stroke(); } c.fillStyle = '#1A1418'; c.beginPath(); c.arc(40, -32, 2, 0, TAU); c.arc(58, -30, 2.4, 0, TAU); c.fill(); c.restore(); };

/* at the station */
stage(S, { at: STATION, light: ['dusk', 'night'], lightBy: 3, mood: 'sorrow', wide: 1100, near: 800,
  cast: [['toadWash', -300, { dir: 1, move: [[0, 1, -60]], do: (k, t) => ({ sad: k > 1.6 ? 1 : 0, handN: k > 1.2 && k < 2.6 ? [24, -40 + Math.sin(t*6)*6] : undefined }) }], ['clerkRail', 120, { dir: -1, y: GY - 10, do: (k) => ({ joy: k > 2.4 ? .8 : 0 }) }], ['oldGent', 260, { dir: -1, in: 2.8 }]],
  cards: ['Dizzy with success, Toad made for the red and green lights of a railway station, and asked at the booking-office for a ticket to the station nearest Toad Hall.',
    'Then he felt for his waistcoat pocket, and found only the cotton gown. To his horror he remembered that he had left his coat and waistcoat in the cell, with his money, keys, watch: all that makes life worth living.',
    ['toadWash', 'Look here! I find I’ve left my purse behind. Just give me that ticket, will you, and I’ll send the money on tomorrow. I’m well known in these parts.'],
    'The clerk stared at the rusty black bonnet and laughed. “I should think you were well known, if you’ve tried this game before. Stand away from the window, madam!” And an old gentleman pushed him aside, and, what was worse, called him his good woman.'] });
stage(S, { at: STATION + 700, light: ['night', 'night'], mood: 'love', wide: 1100, near: 800,
  back: (k, t, X) => engine(X + 140, 662, t, { speed: 0, dir: 1, smoke: true }),
  cast: [['toadWash', -360, { dir: 1, sad: 1, move: [[0, .6, -180]] }], ['driver', -20, { dir: -1, handN: [34, -60] }]],
  cards: ['With tears trickling down his nose, he wandered along the platform to the engine, where a burly driver was oiling and wiping it.', ['driver', 'Hullo, mother! What’s the trouble?'],
    ['toadWash', 'O, sir! I am a poor washerwoman, and I’ve lost my money, and I must get home tonight to my children, who’ll be hungry, and playing with matches, the little innocents! O dear, O dear!'],
    ['driver', 'Well, I’ll tell you what. Engine-driving is dirty work, and uses up a power of shirts. Wash a few for me when you get home, and I’ll give you a ride on my engine. It’s against the rules, but we’re not so particular out here.'] ] });
S.push({ beats: true, light: ['night', 'night'], mood: 'merry', sound: { wheels: .8 }, cam: [[0, STATION + 900, 520, 1300], [2, TUNNEL - 1500, 520, 1300]],
  cards: [{ text: 'Toad scrambled up into the cab in rapture. He had never washed a shirt in his life, but he would send the driver enough money for plenty of washing.' },
    { text: 'The train moved off. As fields and hedges flew past, and every minute brought him nearer Toad Hall, Toad skipped about, and sang snatches of song.' }],
  bank(k, t){ const x = lerp(STATION + 800, TUNNEL - 1500, ease(clamp(k/2))); engine(x, 662, t, { speed: .4 + k*.4, cab: [['driver', -140, { dir: 1, s: .6 }], ['toadWash', -110, { dir: 1, s: .6, joy: 1, y: -60 - Math.abs(Math.sin(t*6))*10 }]] }); } });

/* the chase */
S.push({ beats: true, light: ['night', 'night'], mood: 'tense', sound: { wheels: 1 }, cam: [[0, TUNNEL - 1600, 520, 1600], [1.4, TUNNEL - 1300, 520, 1700], [3, TUNNEL - 900, 520, 1700]],
  cards: [{ text: 'Many miles later, the driver leaned out and listened hard.' },
    { who: 'The engine-driver', text: 'It’s very strange. We’re the last train tonight, yet I could swear another is following us! It’s an engine, on our rails, coming at a great pace!', at: [0, 0], id: 'd' },
    { voice: 'Stop, stop, stop!', text: 'It was crammed with warders waving halberds, policemen waving truncheons, and men in pot-hats waving revolvers, all shouting the same thing.' }],
  bank(k, t){ const x = lerp(TUNNEL - 1500, TUNNEL - 800, clamp(k/3)); engine(x, 662, t, { speed: 1.6, cab: [['driver', -140, { dir: k > .6 && k < 2 ? -1 : 1, s: .6 }], ['toadWash', -110, { dir: 1, s: .6, sad: k > 2 ? 1 : 0 }]] }); if(k > 1.4) engine(x - 1100 + seg(k, 1.4, 3)*200, 662, t, { speed: 1.8, crowd: true, col: '#5A3A3A' }); this.cards[1].at = [x - 120, 470]; } });
stage(S, { at: TUNNEL - 900, light: ['night', 'night'], mood: 'tense', sound: { wheels: 1 }, wide: 1000, near: 800,
  back: (k, t, X) => engine(X, 662, t, { speed: 1.8, sparks: true, cab: [['driver', -140, { dir: -1, s: .6, mad: k > 2 ? 1 : 0 }], ['toadWash', -110, { dir: 1, s: .6, kneel: 1, sad: 1 }]] }),
  cards: [{ who: 'Toad', text: 'Save me, dear kind Mr. Engine-driver, and I will confess everything! I am not a washerwoman! I am the well-known Mr. Toad, and I have just escaped from a loathsome dungeon!', at: [TUNNEL - 1000, 480] },
    { who: 'The engine-driver', text: 'Now tell the truth. What were you put in prison for?', at: [TUNNEL - 1040, 470] },
    { who: 'Toad', text: 'It was nothing very much. I only borrowed a motor-car while the owners were at lunch. They had no need of it at the time.', at: [TUNNEL - 1000, 480] },
    { who: 'The engine-driver', text: 'I fear you’ve been a wicked toad. But you’re in sore trouble, so I won’t desert you. I don’t hold with motor-cars, and I don’t hold with being ordered about by policemen on my own engine. Cheer up, Toad! We may beat them yet!', at: [TUNNEL - 1040, 470] }] });
stage(S, { at: TUNNEL - 900, light: ['night', 'night'], mood: 'tense', sound: { wheels: 1 }, wide: 1000, near: 800,
  back: (k, t, X) => engine(X, 662, t, { speed: 2, sparks: true, cab: [['driver', -140, { dir: 1, s: .6 }], ['toadWash', -110, { dir: 1, s: .6 }]] }),
  cards: ['They shovelled on coal furiously, and the sparks flew, but still the pursuers gained.', { who: 'The engine-driver', text: 'They’ve the better engine. Listen carefully. Ahead is a long tunnel, then a thick wood. Past the tunnel I’ll brake, and you must jump and hide in the wood before they see you.', at: [TUNNEL - 1040, 470] }] });
S.push({ beats: true, light: ['night', 'night'], mood: 'tense', sound: { wheels: 1 }, cam: [[0, TUNNEL - 500, 520, 1400], [1.4, TUNNEL + 700, 520, 1300], [3, TUNNEL + 1100, 530, 1200]],
  cards: [{ text: 'They roared through the tunnel, and out into the peaceful moonlight, with the wood dark and helpful on either side.' },
    { who: 'The engine-driver', text: 'Now, jump!', at: [TUNNEL + 1000, 470] }, { text: 'Toad jumped, rolled down the bank unhurt, and hid in the wood.' },
    { text: 'Out of the tunnel burst the other engine, its crew shouting “Stop! stop! stop!” after the empty train. When they had gone, Toad had his first hearty laugh since prison.' }],
  bank(k, t){ const ex = k < 1 ? lerp(TUNNEL - 400, TUNNEL + 1000, k) : k < 2 ? TUNNEL + 1000 : lerp(TUNNEL + 1000, TUNNEL + 3000, seg(k, 2, 3)); fade(k < .3 || k > .7 ? 1 : 0, () => engine(ex, 662, t, { speed: k > 1 && k < 2 ? .2 : 1.6, cab: [['driver', -140, { dir: 1, s: .6 }], ...(k < 1.4 ? [['toadWash', -110, { dir: 1, s: .6 }]] : [])] }));
    if(k > 1.4){ const u = seg(k, 1.4, 2), tx = lerp(TUNNEL + 890, TUNNEL + 860, u), ty = lerp(600, GY + 30, u); act('toadWash', tx, ty, { dir: -1, sad: .6, noShadow: u < 1 }); }
    if(k > 3) engine(lerp(TUNNEL - 200, TUNNEL + 2600, seg(k, 3, 4)), 662, t, { speed: 2, crowd: true, col: '#5A3A3A' }); } });

/* the night wood */
stage(S, { at: NIGHTWOOD + 600, light: ['night', 'night'], mood: 'tense', season: ['dark', 'dark'], wide: 1000, near: 760,
  back: (k, t, X) => { if(k > 1 && k < 2){ const u = seg(k, 1, 2); bird(lerp(X + 600, X - 400, u), lerp(420, 560, Math.sin(u*Math.PI)), 1.4, t, '#6A5A4A', { fly: true, dir: -1 }); } if(k > 2 && k < 3) fox(X + 260, GY + 10, 1.4, t, { dir: -1 }); },
  front: () => { flat(); c.fillStyle = 'rgba(10,10,30,.3)'; c.fillRect(0, 0, W, H); land(); },
  cast: [['toadWash', -120, { dir: 1, sad: .6, do: (k) => k > 3 ? { sit: 1, y: GY - 4, eyes: 'shut' } : {} }]],
  cards: ['But it was late and cold, and he was in a strange wood with no money and no supper.',
    'Night-jars rattled like searching warders. An owl brushed his shoulder and flew off laughing, “Ho! ho! ho!”, which Toad thought in very poor taste.',
    'A fox looked him up and down and said, “Hullo, washerwoman! Half a pair of socks and a pillow-case short this week! Mind it doesn’t happen again!” Toad could not find a stone to throw at him, which vexed him most of all.',
    'At last, tired out, he made a bed of leaves in a hollow tree, and slept soundly till morning.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'The Engine-driver', scenes: S });
}
