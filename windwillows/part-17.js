/* Part 17: Wayfarers All (chapter IX, the first part). Retold in simple words from Kenneth Grahame's text (1908). */
{
const S = [];
const swallow = (x, y, s, t, o = {}) => { c.save(); c.translate(x, y); c.scale(s*(o.dir || 1), s); c.fillStyle = '#2A3A6A'; c.beginPath(); c.ellipse(0, 0, 14, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-10, 0); c.lineTo(-30, -6); c.lineTo(-24, 2); c.lineTo(-30, 8); c.fill(); c.fillStyle = '#F2E8D8'; c.beginPath(); c.ellipse(4, 3, 8, 4, 0, 0, TAU); c.fill(); c.fillStyle = '#C8402A'; c.beginPath(); c.arc(12, -2, 4, 0, TAU); c.fill(); if(o.fly){ const f = Math.sin(t*14 + x); c.fillStyle = '#2A3A6A'; c.beginPath(); c.moveTo(-2, -2); c.lineTo(-14, -26*f); c.lineTo(8, -2); c.fill(); } c.restore(); };
const reeds = (X) => { c.strokeStyle = '#8A7A4A'; c.lineWidth = 3; for(let i=0;i<6;i++){ c.beginPath(); c.moveTo(X - 60 + i*24, GY); c.quadraticCurveTo(X - 50 + i*24, GY - 120, X - 70 + i*28, GY - 220); c.stroke(); } };

/* the year turns */
S.push({ beats: true, light: ['autumn', 'autumn'], mood: 'calm', season: ['green', 'autumn'], seasonBy: 2, cam: [[0, RATHOLE - 800, 520, 1300], [2, RATHOLE + 200, 520, 1300]],
  cards: [{ text: 'The Water Rat was restless, and did not know why. Summer still seemed at its height, but in the fields green had turned to gold, and the rowan was reddening.' },
    { text: 'Every day more birds were missing from the bank. It was like the end of the season at a grand hotel, with guests packing and departing, and the Rat, who stayed, felt it a little.' }],
  bank(k, t){ for(let i=0;i<6;i++){ const u = ((t*.05 + i*.17) % 1); bird(lerp(RATHOLE - 1400, RATHOLE + 800, u), 300 + i*30 + Math.sin(t + i)*20, .6, t, '#5A6A9A', { fly: true }); } act('rat', RATHOLE - 400 + k*120, GY + 6, { dir: 1, walk: .6, ph: k*20 }); } });
stage(S, { at: WHEAT, light: ['autumn', 'autumn'], mood: 'merry', season: ['autumn', 'autumn'], wide: 1100, near: 800,
  back: (k, t, X) => { for(let i=0;i<5;i++){ c.fillStyle = ['#8A6A4A', '#6A5A4A', '#A8885A'][i % 3]; c.fillRect(X - 200 + i*70, GY - 30 - (i % 2)*20, 50, 30 + (i % 2)*20); } c.fillStyle = '#C8A050'; c.beginPath(); c.ellipse(X + 260, GY - 10, 60, 24, 0, Math.PI, 0); c.fill(); },
  cast: [['rat', -340, { dir: 1, do: (k) => k > .6 && k < 1.2 ? { sad: .5, y: GY - 10 } : {} }], ['mouse', -40, { dir: 1, carry: bundle, handN: [30, -60] }], ['mouse2', 80, { dir: -1, id: 'm2' }], ['mouse', 200, { id: 'm3', dir: -1, carry: basket, handN: [30, -60] }]],
  cards: ['In the wheat-field, whose golden stalks rose over his head like a forest, the field-mice were busy packing, with trunks and baskets everywhere, to move before the reaping machines came.', ['rat', 'You’re not moving already? It’s not time yet.'],
    ['mouse', 'We must get everything out before those horrid machines begin clicking round the fields.'],
    ['rat', 'O, bother machines! It’s a fine day. Come for a row, or a picnic!'],
    ['m2', 'Well, I think not today, thank you. We’re so busy. Perhaps some other day, when we’ve more time.'], 'The Rat, with a snort of contempt, swung round to go, tripped over the hat-box, and fell, with undignified remarks.'] });

/* the swallows */
stage(S, { at: RIVER0 + 300, light: ['autumn', 'gold'], mood: 'love', season: ['autumn', 'autumn'], wide: 1000, near: 760,
  back: (k, t, X) => { reeds(X + 220); for(const [dx, dy] of [[160, -170], [220, -196], [280, -160]]) swallow(X + dx, GY + dy + Math.sin(t*2 + dx)*3, 1.4, t, { dir: -1 }); },
  cast: [['rat', -160, { dir: 1, sit: 1, y: GY + 4 }]],
  cards: ['Back at the river, three swallows sat on the osiers, planning which way they would fly south this year.', ['rat', 'Why do you go? You’ll be sorry the moment you reach that sunny south.'],
    '“You don’t understand,” said one. “First we feel it stirring within us, a sweet unrest. Then the memories come back one by one, like homing pigeons, and flutter through our dreams.”',
    '“Couldn’t you stop on, just for this year?” asked the Water Rat wistfully.',
    '“I tried stopping on one year,” said another. “O, the weary nights! The shivering, sunless days, and not an insect in an acre! So one stormy night I fled, through snowy mountain passes, down to the blue lakes and the hot sun, and my first fat insect!”'] });
stage(S, { at: RIVER0 + 300, light: ['gold', 'gold'], mood: 'love', season: ['autumn', 'autumn'], wide: 1000, near: 760,
  back: (k, t, X) => { reeds(X + 220); for(const [i, dx, dy] of [[0, 160, -170], [1, 220, -196], [2, 280, -160]]){ const u = seg(k, 1.8 + i*.2, 2.8); swallow(X + dx + u*900, GY + dy - u*300 + Math.sin(t*2 + dx)*3, 1.4, t, { dir: u > 0 ? 1 : -1, fly: u > 0 }); } },
  cast: [['rat', -160, { dir: 1, sit: 1, y: GY + 4 }]],
  cards: ['“Ah, the call of the South!” twittered the others dreamily, and talked on, while the Rat listened, his heart burning within him.',
    ['rat', 'Then why do you ever come back at all, to this poor drab little country?'], '“Do you think the other call is not for us too, in its season?” said the first. “The call of lush meadows, wet orchards, and haymaking?”',
    'Then off they flew, and the Rat was left alone, and restless.'] });

/* the Rat on the hill, and the stranger */
S.push({ beats: true, light: ['gold', 'gold'], mood: 'love', season: ['autumn', 'autumn'], cam: [[0, LANE - 900, 500, 1500], [3, LANE - 600, 500, 1600]],
  cards: [{ text: 'Restless, the Rat climbed the slope and looked out at the ring of Downs to the south, the edge of his world, beyond which he had never cared to go.' },
    { text: 'Today the sky above them seemed full of promise. What seas lay beyond! What sunny coasts, with white villas against the olive woods! What harbours, full of ships bound for purple islands of wine and spice!' },
    { text: 'At last he came down and lay in the cool grass beside the dusty lane.' }],
  bank(k, t){ act('rat', LANE - 700 + (k > 2 ? seg(k, 2, 3)*200 : 0), GY - 10, { dir: 1, sit: k < 2 ? 1 : 0, walk: k > 2 && k < 3 ? 1 : 0, ph: t*6 }); } });
stage(S, { at: LANE - 200, light: ['gold', 'gold'], mood: 'calm', season: ['autumn', 'autumn'], wide: 1000, near: 760,
  cast: [['rat', -220, { dir: 1, sit: 1, y: GY + 4 }], ['seaRat', 420, { dir: -1, move: [[0, 1.6, 40]], carry: bundle, handN: [28, -60], do: (k) => k > 1.6 ? { sit: 1, y: GY + 4 } : {} }]],
  cards: ['Presently a very dusty Rat came trudging along the lane: lean and keen-featured, a little bowed, with wrinkled eyes and small gold ear-rings. His jersey was a faded blue, his breeches patched, and his things tied up in a blue cotton handkerchief.', 'He halted, sniffed the air, and looked about him.',
    ['seaRat', 'That was clover, that warm whiff on the breeze. And those are cows we hear cropping the grass behind us. And that is the sound of distant reapers. You seem a fortunate sort of fellow to live in such a place.'],
    ['rat', 'I live by the river, the only life worth living. And you? Are you one of us?'], ['seaRat', 'I’m a seafaring rat, I am, and the port I originally hail from is Constantinople, though I’m a sort of foreigner there too, in a manner of speaking. I’ve been six months on a farm up-along. Now I’m tramping south, following the old call.'] ] });
S[S.length - 1] = ending(S[S.length - 1]);
PARTS.push({ title: 'Wayfarers All', scenes: S });
}
