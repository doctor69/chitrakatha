/* Small helpers shared by the parts. */
const hide = { draw: () => {} }; // a place to speak from, when the body is drawn by something else (a boat, a cart)
const talking = (k, list) => list.some(i => k > i + .05 && k < i + .8); // is someone speaking during one of these beats?
const follow = (q, x, y, dr = 30, dm = -50) => q.cards.forEach(d => { if(d.id) d.at = [x + (d.id === 'r' ? dr : dm), y - 140]; }); // speech cards that ride along with a moving boat
/* someone swimming: the body sunk so the head shows above the water line wl, with rings on the water */
function swimmer(n, x, wl, t, o = {}){ c.save(); c.beginPath(); c.rect(x - 200, wl - 400, 400, 402); c.clip(); act(n, x, wl + (o.deep ?? 104)*(CAST[n]?.s || 1), { noShadow: true, handN: [30, -70 + Math.sin(t*6)*10], handF: [36, -66 - Math.sin(t*6)*10], ...o }); c.restore(); for(let i=0;i<2;i++){ const q = (t*.7 + i/2) % 1; c.strokeStyle = `rgba(255,255,255,${.7*(1 - q)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(x + 8, wl + 2, 24 + q*40, 4 + q*5, 0, 0, TAU); c.stroke(); } }
function splashAt(x, y, t, a){ if(a <= .01) return; c.save(); c.globalAlpha *= a; c.fillStyle = 'rgba(255,255,255,.9)'; for(let i=0;i<14;i++){ const R = rng(i + 5), ang = -Math.PI*(.15 + R()*.7), r = (1 - a)*120*(.5 + R()); c.beginPath(); c.arc(x + Math.cos(ang)*r, y + Math.sin(ang)*r*.8, 4 + R()*7, 0, TAU); c.fill(); } c.restore(); }
function dustCloud(x, y, t, a, s = 1){ if(a <= .01) return; for(let i=0;i<8;i++){ const R = rng(i + 11), q = (t*.6 + R()) % 1; c.fillStyle = `rgba(226,210,170,${a*.5*(1 - q)})`; c.beginPath(); c.arc(x + (R() - .5)*120*s + q*60*s, y - q*60*s, (20 + q*40)*s, 0, TAU); c.fill(); } }
const lyingDown = (n, x, y, o = {}) => { c.save(); c.translate(x + 50*(CAST[n]?.s || 1), y - 8); c.rotate(-1.5); act(n, 0, 0, { noShadow: true, ...o }); c.restore(); };
/* the speech card of a cart, a car or a boat's passenger: a card whose `at` follows a moving point */
const riding = (who, text, id) => ({ who, text, at: [0, 0], id });
