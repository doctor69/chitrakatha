/* Part 7: Under the Wild Wood (chapter IV, the end). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const kitchen = (k, t) => room(t, INSIDE.badger, { wall: 'brick', floor: 'tiles', fire: -500, fireKind: 'big', beams: true, things: [F.hams(-260, 10), F.dresser(600), F.table(120, 520, false), F.rug(-300, 500, '#8A4A2A')], glowAt: [[-500, 520, 420, .5]] });
const bowls = (t, X) => { for(const dx of [-40, 60]){ c.fillStyle = '#A07A50'; c.beginPath(); c.ellipse(X + dx, 584, 24, 9, 0, 0, Math.PI); c.fill(); c.fillStyle = '#F2E8D0'; c.beginPath(); c.ellipse(X + dx, 584, 22, 5, 0, 0, TAU); c.fill(); } };
const breakfast = (k, t) => { kitchen(k, t); bowls(t, INSIDE.badger + 120); };
/* the ruins of the old city under the wood: arches, pillars and pavements, dimly lit by a lantern */
const city = (k, t, lx) => { const X = INSIDE.tunnel; room(t, X, { wall: 'earth', floor: 'stone' }); for(let i=-4;i<=4;i++){ const x = X + i*320; c.fillStyle = '#9A9284'; c.fillRect(x - 34, 300, 68, 400); c.fillStyle = '#8A8274'; c.fillRect(x - 46, 280, 92, 26); c.fillRect(x - 46, 690, 92, 14); c.strokeStyle = '#9A9284'; c.lineWidth = 40; c.beginPath(); c.arc(x + 160, 300, 126, Math.PI, 0); c.stroke(); }
  c.strokeStyle = 'rgba(60,50,40,.25)'; c.lineWidth = 1.4; for(let y=712; y<900; y+=26){ c.beginPath(); c.moveTo(X - 1500, y); c.lineTo(X + 1500, y); c.stroke(); }
  for(let i=0;i<12;i++){ const R = rng(i + 5); c.strokeStyle = '#5A6A3A'; c.lineWidth = 6; c.beginPath(); c.moveTo(X - 1400 + R()*2800, 150); c.quadraticCurveTo(X - 1400 + R()*2800, 260, X - 1400 + R()*2800, 340 + R()*120); c.stroke(); }
  flat(); const sx = (lx - VX0)/(VX1 - VX0)*W, g = c.createRadialGradient(sx, H*.6, 40, sx, H*.6, W*.55); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,8,14,.72)'); c.fillStyle = g; c.fillRect(0, 0, W, H); land(); };
const tunnel = (k, t, lx) => { const X = INSIDE.tunnel + 6000; room(t, X, { wall: 'stone', floor: 'earth' }); c.fillStyle = '#4A443E'; c.beginPath(); c.moveTo(X - 2400, 300); for(let x=X - 2400; x<X + 2400; x+=200) c.quadraticCurveTo(x + 100, 220, x + 200, 300); c.lineTo(X + 2400, -600); c.lineTo(X - 2400, -600); c.fill();
  flat(); const sx = (lx - VX0)/(VX1 - VX0)*W, g = c.createRadialGradient(sx, H*.6, 30, sx, H*.6, W*.45); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(8,6,10,.8)'); c.fillStyle = g; c.fillRect(0, 0, W, H); land(); };

/* breakfast, the hedgehogs, and Otter */
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: breakfast, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['hedgehog', 70, { dir: 1, sit: 1, y: 690, s: .8 }], ['hedgehog', 170, { id: 'hh2', dir: -1, sit: 1, y: 690, s: .8 }], ['rat', -560, { dir: 1, move: [[0, 1, -200]] }], ['mole', -660, { dir: 1, move: [[0, 1, -320]] }]],
  cards: ['Late next morning they found two young hedgehogs at the table, eating porridge out of wooden bowls.', ['mole', 'Sit down, sit down. Lost your way in the snow, I suppose?'],
    ['hedgehog', 'Yes, please, sir. Me and little Billy was going to school, and we lost ourselves, and Billy he cried. So we knocked at Mr. Badger’s back door, him being kind-hearted, as everyone knows.'],
    ['rat', 'And where’s Mr. Badger now?'], ['hedgehog', 'The master’s in his study, sir. He said he was going to be particular busy this morning.'],
    'The friends understood. The Badger was asleep in his arm-chair, with a red handkerchief over his face, being “busy” in the usual way in winter.'] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: breakfast, light: ['day', 'day'], mood: 'merry', wide: 1100, near: 800,
  cast: [['hedgehog', 70, { dir: 1, sit: 1, y: 690, s: .8 }], ['hedgehog', 170, { id: 'hh2', dir: -1, sit: 1, y: 690, s: .8 }], ['rat', -200, { dir: 1, carry: plate, handN: [30, -80] }], ['mole', -320, { dir: 1 }], ['otter', 760, { dir: -1, in: 1, move: [[1, 1.8, 420]] }]],
  cards: ['The door-bell clanged, and in came the Otter, who threw himself on the Rat with a shout of greeting.', ['otter', 'I thought I’d find you here! The whole river bank was in alarm. When people are in a fix, they mostly go to Badger.'],
    ['otter', 'It was fine, coming through the snow at sunrise: snow-castles, and branches torn down, and robins on them. Nobody would dare bother me in the Wild Wood. I’d give ’em nerves!'], ['otter', 'I met a silly rabbit and asked why nobody had gone to look for you. “What, us? Do something? Us rabbits?” So I cuffed him.'] ] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: kitchen, light: ['day', 'day'], mood: 'love', wide: 1100, near: 800,
  cast: [['badgerGown', 760, { dir: -1, move: [[0, 1, 240]], do: (k) => ({ eyes: k < 1 ? 'shut' : 'open' }) }], ['otter', -100, { dir: 1, sit: 1, y: 690 }], ['rat', 120, { dir: 1, sit: 1, y: 690 }], ['hedgehog', 420, { dir: -1, s: .8, do: (k) => ({ carry: k > 1.5 ? coins : null, handN: [26, -50] }), move: [[2.2, 3, 1000]] }], ['hedgehog', 500, { id: 'hh2', dir: -1, s: .8, move: [[2.2, 3, 1100]] }], ['mole', -200, { dir: 1 }]],
  cards: ['Presently the Badger came in, yawning, and kept them all to lunch.', 'Then he sent the hedgehogs home with a sixpence each, and off they went, swinging their caps, very full of porridge.'] });
stage(S, { at: INSIDE.badger, inside: true, fire: 1, set: kitchen, light: ['day', 'day'], mood: 'love', wide: 1100, near: 800,
  cast: [['badger', 120, { dir: 1, sit: 1, y: 690 }], ['mole', 350, { dir: -1, sit: 1, y: 690 }], ['otter', -150, { dir: 1, sit: 1, y: 690, eyes: 'shut' }], ['rat', -60, { dir: 1, sit: 1, y: 690, eyes: 'shut' }]],
  cards: ['The Rat and the Otter talked river-gossip, while the Mole told the Badger how home-like it all felt.', ['mole', 'Once underground, you know exactly where you are. Nothing can get at you.'],
    ['badger', 'That’s what I say. No builders, no remarks from fellows over your wall, and above all, no weather.'],
    ['badger', 'A flood, and Rat has to move into lodgings. A fire at Toad Hall, and where’s Toad? Out of doors is good to roam about in, but underground to come back to. That’s my idea of home!'] ] });

/* the old city */
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'calm', cam: [[0, INSIDE.tunnel - 900, 520, 1300], [3, INSIDE.tunnel + 300, 520, 1300]],
  cards: [{ text: 'Then the Badger lit a lantern and showed the Mole his home: tunnels in every direction, and great pillars, arches and pavements of long ago.' }, { who: 'Mole', text: 'Badger, how did you ever find time to do all this?', at: [0, 0], id: 'm' },
    { who: 'Badger', text: 'I didn’t. There was a city here once, Mole, a city of people, long before the Wild Wood grew.', at: [0, 0], id: 'b' }],
  bank(k, t){ const x = lerp(INSIDE.tunnel - 1200, INSIDE.tunnel + 100, clamp(k/2.5)); city(k, t, x + 60); act('badgerGown', x + 60, GY, { dir: 1, walk: k < 3.4 ? 1 : 0, ph: x/12, carry: carryLantern, handN: [32, -84] }); act('mole', x - 110, GY + 6, { dir: 1, walk: k < 3.4 ? 1 : 0, ph: x/10 + 1, joy: .4 }); glow(x + 92, GY - 90, 160, 'rgba(255,214,130,.9)', .8);
    this.cards.forEach(d => { if(d.id) d.at = d.id === 'b' ? [x + 90, GY - 210] : [x - 80, GY - 140]; }); } });
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'love', cam: [[0, INSIDE.tunnel + 200, 520, 1100], [3, INSIDE.tunnel + 260, 540, 1000]],
  cards: [{ who: 'Badger', text: 'They built to last, for they thought their city would last for ever. But people come, and they stay a while, and they build, and they go. It is their way. But we remain.', at: [0, 0], id: 'b' },
    { who: 'Badger', text: 'There were badgers here long before that city, and there are badgers here again. We may move out for a time, but we wait, and are patient, and back we come.', at: [0, 0], id: 'b' },
    { text: 'When the city crumbled, seeds grew to saplings, and saplings to forest trees, and leaf-mould covered it all. And the Wild Wood grew.' },
    { who: 'Badger', text: 'I’ll pass the word around. Any friend of mine walks where he likes in this country, or I’ll know the reason why!', at: [0, 0], id: 'b' }],
  bank(k, t){ const x = INSIDE.tunnel + 100; city(k, t, x + 60); act('badgerGown', x + 60, GY, { dir: -1, carry: carryLantern, handN: [32, -84], talk: k < 2 || k > 3 }); act('mole', x - 110, GY + 6, { dir: 1 }); glow(x + 30, GY - 90, 160, 'rgba(255,214,130,.9)', .8); this.cards.forEach(d => { if(d.id) d.at = [x + 90, GY - 210]; }); } });

/* home through the bolt-hole */
S.push({ beats: true, inside: true, light: ['night', 'night'], mood: 'calm', cam: [[0, INSIDE.tunnel + 5200, 520, 1300], [2, INSIDE.tunnel + 6600, 520, 1300]],
  cards: [{ text: 'But the Rat was restless, and anxious to get home to his river. So the Badger led them down a long, damp tunnel, part hewn through solid rock, for what seemed weary miles.' },
    { text: 'At last daylight showed through the tangled growth over its mouth.' }],
  bank(k, t){ const x = lerp(INSIDE.tunnel + 4800, INSIDE.tunnel + 6900, clamp(k/2)); tunnel(k, t, x); act('badgerGown', x + 80, GY, { dir: 1, walk: 1, ph: x/12, carry: carryLantern, handN: [32, -84] }); act('rat', x - 60, GY + 6, { dir: 1, walk: 1, ph: x/11 }); act('mole', x - 170, GY + 8, { dir: 1, walk: 1, ph: x/10 }); act('otter', x - 290, GY + 8, { dir: 1, walk: 1, ph: x/10 + 2 }); glow(x + 110, GY - 90, 150, 'rgba(255,214,130,.9)', .8); if(k > 1.2){ flat(); c.fillStyle = `rgba(250,250,255,${seg(k, 1.2, 2)*.5})`; c.fillRect(W*.7, 0, W*.3, H); land(); } } });
stage(S, { at: WOODEDGE + 100, light: ['gold', 'dusk'], mood: 'love', season: ['bare', 'bare'], snow: 1, wide: 1300, near: 900,
  cast: [['badgerGown', -300, { dir: 1, out: 1.4, do: (k) => k > 1 ? { dir: -1 } : {} }], ['rat', -120, { dir: 1, move: [[1.2, 3, 600]] }], ['otter', -30, { dir: 1, move: [[1.2, 3, 700]] }], ['mole', 60, { dir: -1, move: [[2, 3, 520]] }]],
  back: (k, t, X) => { c.fillStyle = '#1A1618'; c.beginPath(); c.ellipse(X - 320, GY - 40, 60, 70, 0, Math.PI, 0); c.fill(); c.strokeStyle = '#4A5A3A'; c.lineWidth = 5; for(let i=0;i<8;i++){ c.beginPath(); c.moveTo(X - 380 + i*16, GY - 110); c.quadraticCurveTo(X - 370 + i*16, GY - 70, X - 384 + i*16, GY - 20); c.stroke(); } },
  cards: ['They stood at the very edge of the Wild Wood. The Badger said a hasty goodbye, and hid the opening again with creepers and dead leaves.',
    'Before them lay quiet fields, hedges black on the snow, a glint of the old river, and the red sun low in the sky. Behind them the Wild Wood stood dense and grim.',
    'As he hurried home, the Mole knew that he was an animal of field and hedgerow. The rough wilds were for others. The pleasant places were enough to hold adventure for a lifetime.'] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Under the Wild Wood', scenes: S });
}
