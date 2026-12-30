/* Book 1, part 1: The river and the vow. Mahabharata, Adi Parva, sections 96-100 (Sambhava Parva).
   Retold in our own words from K. M. Ganguli's translation (1883-1896, public domain). */
{
const S = [], scene = o => S.push(o);
const starAt = i => W < H ? [3216 + i*58, -20 - Math.sin((i + .5)/7*Math.PI)*70] : [2776 + i*62, 236 - Math.sin((i + .5)/7*Math.PI)*70]; // above the palace on phones, beside it on wide screens
const starsUp = (n, t, a = 1) => { for(let i=0;i<n;i++){ const [x, y] = starAt(i); spark(x, y + Math.sin(t + i)*3, 6.5, a, t); } };
const king = who('shantanu'), ganga = (x, y, o) => person('ganga', x, y, .98, { t: T, hairEnd: '#6FC3D6', ...o }), deva = who('devavrata', 1.02), saty = who('satyavati', .95), chief = who('chief', .96);

/* ---------- 1. the heavens ---------- */
scene({ len: 5.4, light: ['heaven', 'heaven'], cam: [[0, 1000, -1620, 1900], [.3, 1000, -1500, 1500], [1, 1040, -1480, 1250]],
  water(k, t){
    const cl = (x, y, w, v) => puff(x + Math.sin(t*.2 + v)*14, y, w, v, 1);
    cl(560, -1330, 700, 1); cl(1500, -1345, 760, 2); cl(1010, -1300, 900, 0);
    const go = seg(k, .24, .8), x0 = lerp(W < H ? 830 : 640, 1010, go), mv = go > 0 && go < 1 ? 1 : .25, curse = bell(k, .66, .98, .25);
    cow(x0 + 170, -1392, .8, t, t*3*mv);
    for(let i=0;i<8;i++){ const x = x0 + 60 - i*62 - (i % 2)*8, y = -1386 + (i % 3)*13; person('vasu', x, y, .66, { t: t + i, ph: t*3.2*mv + i, walk: mv, aura: .55, noShadow: true, scarf: ['#FFE08A', '#BFE4F2', '#F9C6D2', '#CDE8B8'][i % 4], handN: i === 0 ? [30, -112] : null, sad: curse }); }
    cl(1000, -1290, 1000, 3); cl(300, -1270, 700, 2); cl(1700, -1275, 720, 1);
    if(k > .5){ const a = seg(k, .52, .62); c.save(); c.globalAlpha = a; cl(1440, -1375, 460, 2); person('sage', 1440, -1400, .92, { t, dir: -1, sit: 1, noShadow: true, noScarf: true, handN: [34, -92 - curse*44], eyes: k > .62 ? 'open' : 'shut', talk: k > .66 }); cl(1450, -1362, 360, 0); c.restore();
      if(curse > 0) for(let i=0;i<3;i++){ const q = (t*.45 + i/3) % 1; c.strokeStyle = `rgba(240,140,60,${.75*curse*(1 - q)})`; c.lineWidth = 6*(1 - q) + 1; c.beginPath(); c.arc(1405, -1518, 20 + q*560, Math.PI*.55, Math.PI*1.45); c.stroke(); } } },
  cards: [{ text: 'Eight young gods, the Vasus, stole a sage’s magic cow.', a: .29, b: .6 }, { who: 'Vasishtha, the sage', text: 'You will be born on earth, as mortal men.', at: [1400, -1560], a: .66, b: .98 }] });

/* ---------- 2. they fall to the river ---------- */
const lightFall = (i, k) => { const q = ease(seg(k, .02 + i*.018, .5 + i*.03)), a = i*TAU/8; return [lerp(880 + i*34, 1000, q) + Math.sin(q*9 + i)*90*(1 - q) + Math.cos(a + T*.9)*130*q, lerp(-1460, 640, q) + Math.sin(a + T*.9)*40*q]; };
scene({ len: 4.4, light: ['heaven', 'dawn'], cam: [[.02, 1000, -1400, 1300], [.44, 1000, 450, 1600], [1, 1000, 480, 1150]],
  water(k, t){
    const up = ease(seg(k, .5, .66));
    if(up > 0){ veil(1000, 800, t, up*(1 - seg(k, .9, 1)), 170); rise(1000, 800, up, () => ganga(1000, 806, { noShadow: true, aura: .6, handN: [34, -112], handF: [-34, -112], dir: 1, eyes: k < .6 ? 'shut' : 'open', wind: 1.5 })); rings(1000, 800, t, up); }
    for(let i=0;i<8;i++){ const [x, y] = lightFall(i, k), [x2, y2] = lightFall(i, Math.max(0, k - .025)); const g = c.createLinearGradient(x, y, x2, y2 - 1); g.addColorStop(0, 'rgba(255,240,180,.9)'); g.addColorStop(1, 'rgba(255,240,180,0)'); c.strokeStyle = g; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke(); spark(x, y, 9, 1, t); } },
  cards: [{ text: 'They begged the river Ganga to help them.', a: .1, b: .4 }, { who: 'The Vasus', text: 'Be our mother on earth. Set us free as soon as we are born.', at: [820, 560], a: .46, b: .74 }, { who: 'Ganga', text: 'I will. But let one son live.', at: [1090, 560], a: .77, b: .98 }] });

/* ---------- 3. the king sees her ---------- */
scene({ len: 4.2, light: ['dawn', 'day'], cam: [[.12, 800, 450, 1500], [.55, 900, 470, 1300], [1, 960, 500, 900]],
  bank(k, t){ const m = walkTo(k, .02, .5, 420, 830); king(m.x, 704, { ...m, handN: k > .55 ? [22, -108] : null }); egret(560, 700, .8, t); egret(620, 706, .7, t + 3); },
  water(k, t){ const r = ease(seg(k, .3, .56)); if(r > 0){ veil(1060, 770, t, bell(k, .3, .66, .3), 190); rise(1060, 770, r, () => ganga(1060, 776, { noShadow: true, dir: -1, aura: .5, wind: 1.2, eyes: k < .48 ? 'shut' : 'open' })); rings(1060, 770, t, r); spray(1060, 770, t, 1 - seg(k, .6, .8)); } },
  cards: [{ text: 'Years later King Shantanu of Hastinapura walked by the river, and there she was.', a: .1, b: .52 }, { who: 'Shantanu', text: 'Whoever you are, be my wife.', at: [800, 520], a: .62, b: .98 }] });

/* ---------- 4. the bargain ---------- */
scene({ len: 4.8, light: ['day', 'day'], cam: [[.1, 965, 555, 860], [.6, 965, 560, 800], [1, 1000, 480, 1200]],
  bank(k, t){ const m = walkTo(k, .84, 1, 830, 1010); king(m.x, 704, { ...m, handN: k > .5 && k < .82 ? [14, -106] : null, nod: bell(k, .6, .76)*.2 }); egret(560, 700, .8, t); egret(620, 706, .7, t + 3); if(k > .82){ const g = walkTo(k, .84, 1, 1060, 1120); ganga(g.x, lerp(752, 704, seg(k, .82, .9)), { ...g, dir: 1 }); } },
  water(k, t){ if(k <= .82){ rise(1060, 770, 1, () => ganga(1060, 776, { noShadow: true, dir: -1, aura: .4, handN: k > .06 && k < .52 ? [26, -100 + Math.sin(t*2)*4] : null, talk: k > .06 && k < .52 })); rings(1060, 770, t); } },
  cards: [{ who: 'Ganga', text: 'I will. But you must never question what I do. The day you do, I leave.', at: [1100, 540], a: .05, b: .54 }, { who: 'Shantanu', text: 'So be it.', at: [810, 545], a: .6, b: .84 }] });

/* ---------- 5. to Hastinapura; happy years ---------- */
const petalsAll = (t, a) => fallers(t, 'petals', a);
scene({ len: 4, light: ['day', 'gold'], cam: [[.36, 2200, 400, 2500], [.72, 3400, 440, 1500], [1, 3400, 480, 1150]], season: ['green', 'spring'], seasonBy: .3,
  bank(k, t){ if(k < .3){ const m = walkTo(k, 0, .3, 1010, 1330), g = walkTo(k, 0, .3, 1120, 1440); king(m.x, 704, { ...m, walk: 1 }); ganga(g.x, 704, { ...g, walk: 1 }); }
    if(k > .3){ const d = Math.sin(t*1.5); king(3345, 650, { dir: 1, handN: [34, -112 + d*6], handF: [-12, -70], lean: .04*d }); ganga(3425, 650, { dir: -1, handN: [36, -112 + d*6], handF: [-26, -120 - d*9], lean: -.08*d, ph: t*2, walk: .3, wind: 1.6 }); } },
  over(k, t){ petalsAll(t, seg(k, .5, .7)); },
  cards: [{ text: 'They were so happy that the king did not notice the years go by.', a: .42, b: .97 }] });

/* ---------- 6. the first son, then six more ---------- */
function giveToRiver(k, t, i, o = {}){ // k 0..1: she walks down, lets go, a light goes up
  const m = walkTo(k, 0, .34, o.near ? 3300 : 3420, 3250), low = ease(seg(k, .36, .52)), gone = seg(k, .5, .58), go = ease(seg(k, .56, .97)), [ax, ay] = starAt(i), inn = seg(k, .2, .34), y = lerp(700, 762, inn);
  const hx = lerp(24, 36, low), hy = lerp(-104, -30, low);
  const her = () => ganga(m.x, y + 8*inn, { ...m, dir: -1, noShadow: inn > .3, handN: k < .62 ? [hx, hy] : [22, -92], handF: k < .62 ? [hx - 9, hy + 2] : null, lean: low*.42*(1 - seg(k, .58, .7)), eyes: k > .34 && k < .6 ? 'shut' : 'open', nod: k > .6 ? -.24 : .1, carry: gone < 1 ? () => { c.globalAlpha *= 1 - gone; baby(t); } : null });
  if(inn > .3){ rise(m.x, y, 1, her); rings(m.x, y, t, inn); } else her();
  if(go > 0 && go < 1){ const x = lerp(3206, ax, go) + Math.sin(go*7)*34*(1 - go), yy = lerp(748, ay, go); for(let j=1;j<9;j++){ const q = Math.max(0, go - j*.022); glow(lerp(3206, ax, q) + Math.sin(q*7)*34*(1 - q), lerp(748, ay, q), 16 - j, 'rgba(255,236,170,.8)', 1 - j/9); } spark(x, yy, 9, 1, t); }
  if(go >= 1) spark(ax, ay + Math.sin(t + i)*3, 6.5, 1, t);
}
scene({ len: 4.8, light: ['gold', 'spring'], cam: [[.16, 3380, 500, 1050], [.62, 3340, 490, 1000], [1, 3380, 430, 1350]], season: ['spring', 'spring'],
  bank(k, t){ king(3520, 664, { dir: -1, sad: seg(k, .4, .6), handN: k > .46 ? [16, -112] : null }); },
  water(k, t){ giveToRiver(k, t, 0); }, over(k, t){ petalsAll(t, 1 - seg(k, .7, 1)*.5); },
  cards: [{ text: 'Their first son was born. She carried him down to the river.', a: .03, b: .4 }, { who: 'Ganga', text: 'This is for your good.', at: [3120, 560], a: .47, b: .72 }, { text: 'The king saw a child drowned. He did not see the god set free.', a: .76, b: .99 }] });
const YEARS = [['spring', 'green', 'day', null], ['green', 'green', 'rain', 'rain'], ['green', 'autumn', 'autumn', 'leaves'], ['autumn', 'winter', 'winter', 'snow'], ['winter', 'spring', 'spring', 'petals'], ['spring', 'green', 'gold', null]];
YEARS.forEach((Y, n) => scene({ len: 1.45, light: [n ? YEARS[n - 1][2] : 'spring', Y[2]], lightBy: .45, seasonBy: .5, cam: [[.5, 3380 - n*6, 440 + n*4, 1330 - n*20], [1, 3380 - n*6, 442 + n*4, 1320 - n*20]], season: [Y[0], Y[1]],
  bank(k, t){ king(3520 - n*8, 664, { dir: -1, sad: .5 + n*.1, handN: [14 - n, -110 + n*2], nod: n*.03, eyes: k > .45 && k < .8 ? 'shut' : 'open' }); },
  water(k, t){ starsUp(n + 1, t); giveToRiver(clamp(k*1.06), t, n + 1, { near: true }); }, over(k, t){ if(Y[3]) fallers(t, Y[3], bell(k, 0, 1, .22)); },
  cards: n === 0 ? [{ count: 'The second son', a: .08, b: .95 }] : n === 5 ? [{ count: 'The seventh', a: .08, b: .95 }] : [{ count: ['The third', 'The fourth', 'The fifth', 'The sixth'][n - 1], a: .08, b: .95 }] }));

/* ---------- 7. the eighth ---------- */
scene({ len: 4.6, light: ['gold', 'gold'], lightBy: .2, cam: [[.3, 3370, 490, 1080], [.6, 3330, 520, 760], [1, 3310, 520, 740]], season: ['green', 'green'],
  bank(k, t){ const m = walkTo(k, .4, .54, 3472, 3372); king(m.x, lerp(664, 702, seg(k, .4, .54)), { ...m, dir: -1, sad: 1, lean: m.walk*.2, handN: k > .42 ? [40, -118] : [6, -104], handF: k > .54 ? [30, -96] : null, talk: k > .45 }); },
  water(k, t){ starsUp(7, t); const m = walkTo(k, .04, .34, 3420, 3262), turn = k > .5, inn = seg(k, .22, .34), y = lerp(700, 758, inn), f = () => ganga(m.x, y + 8*inn, { ...m, dir: turn ? 1 : -1, noShadow: inn > .3, handN: [22, -100], handF: [14, -97], sad: turn ? .6 : 0, carry: () => baby(t) }); if(inn > .3){ rise(m.x, y, 1, f); rings(m.x, y, t, inn); } else f(); },
  cards: [{ text: 'Seven sons. Seven times he said nothing, afraid that she would leave him.', a: .02, b: .4 }, { who: 'Shantanu', text: 'Stop! Who are you? Why do you kill your own children?', at: [3420, 545], a: .48, b: .98 }] });

/* ---------- 8. who she is ---------- */
scene({ len: 8.2, light: ['gold', 'dusk'], cam: [[.12, 3305, 520, 760], [.3, 3380, 380, 1450], [.55, 3340, 440, 1200], [.8, 3300, 490, 900], [1, 3320, 460, 1200]], season: ['green', 'green'],
  bank(k, t){ const kn = ease(seg(k, .8, .9)); king(3372, 702, { dir: -1, sad: 1, kneel: kn, handN: k > .72 ? [38, -100 + kn*30] : null, nod: k > .24 && k < .5 ? -.3 : 0 }); },
  water(k, t){
    const out = ease(seg(k, .78, .95)), show = bell(k, .26, .62, .16), a = seg(k, .1, .2);
    starsUp(7, t, 1 - show); if(show > 0) for(let i=0;i<7;i++){ const [x, y] = starAt(i); c.save(); c.globalAlpha = show; person('vasu', x, y + 66 + Math.sin(t*1.3 + i)*5, .6, { t: t + i, noShadow: true, aura: 1, handN: [12, -108], handF: [8, -106], wind: 1.6, dir: i < 4 ? 1 : -1, scarf: ['#FFE08A', '#BFE4F2', '#F9C6D2', '#CDE8B8'][i % 4] }); c.restore(); }
    veil(3262, 760, t, a*(1 - seg(k, .93, 1)), 150 + 90*out);
    c.save(); c.globalAlpha = 1 - seg(k, .84, .95); rise(3262, 758, 1 - out*.55, () => ganga(3262, 766, { dir: 1, noShadow: true, aura: a, auraCol: 'rgba(200,240,255,.95)', wind: 1 + a, handN: [22, -100], handF: [14, -97], carry: () => baby(t), talk: k > .06 && k < .74 && Math.sin(t*.9) > -.6, sad: out*.8 })); c.restore();
    rings(3262, 758, t, 1); spray(3262, 760, t, bell(k, .78, 1, .3), 420, 80); },
  cards: [{ who: 'Ganga', text: 'I am the river Ganga.', at: [3110, 560], a: .03, b: .2 }, { who: 'Ganga', text: 'Our sons were gods under a curse. I promised to set them free the moment they were born.', at: [3110, 560], a: .24, b: .52 }, { who: 'Ganga', text: 'This one will live a long life on earth, and have no children. But you broke your word, and I must go.', at: [3110, 560], a: .55, b: .8 }, { text: 'She took the boy with her into the river.', a: .85, b: .99 }] });

/* ---------- 9. the river runs dry ---------- */
const boy = (x, y, o) => person('devavrata', x, y, .84, { t: T, kid: .4, ...o });
scene({ len: 5.2, light: ['dawn', 'day'], lightBy: .3, cam: [[.3, 1980, 440, 1800], [.62, 1700, 490, 1200], [1, 1660, 510, 960]], season: ['green', 'green'], dam: k => .25 + .75*seg(k, .3, .84), dry: () => 1,
  bank(k, t){ const m = walkTo(k, .02, .7, 2420, 1840); king(m.x, 704, { ...m, dir: -1, age: .45, handN: k > .72 ? [18, -110] : null }); const beat = (t*1.5) % 1, pull = k < .84 ? clamp(beat*1.7) : 0;
    boy(1622, 700, { dir: -1, lean: -.05, handN: [36, -116], handF: pull ? [lerp(26, -4, pull), -116] : [8, -80], wind: 1.2, grip: (x, y, fx, fy) => bowInHand(x, y, pull, fx, fy, .8) }); },
  water(k, t){ if(k < .84){ const q = ((t*1.5) % 1); if(q < .4){ const u = q/.4; c.save(); c.translate(lerp(1580, 1490, u), lerp(610, 800, u) - Math.sin(u*Math.PI)*70); c.rotate(Math.PI - .5 - u*1.1); c.strokeStyle = '#8A5A34'; c.lineWidth = 3; c.beginPath(); c.moveTo(-26, 0); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#E2604A'; c.fillRect(-28, -4, 10, 8); c.restore(); } } },
  cards: [{ text: 'Years later the king found the Ganga running almost dry.', a: .04, b: .42 }, { text: 'A boy had stopped the river with a wall of arrows.', a: .5, b: .97 }] });

/* ---------- 10. she gives him back ---------- */
scene({ len: 5.8, light: ['day', 'gold'], cam: [[.3, 1560, 510, 1000], [.7, 1600, 520, 840], [1, 1760, 450, 1500]], season: ['green', 'green'], dam: k => 1 - seg(k, .62, .72), dry: k => 1 - seg(k, .64, .8),
  bank(k, t){ const m = walkTo(k, .8, 1, 1840, 1960), b = walkTo(k, .4, .52, 1622, 1762), b2 = walkTo(k, .8, 1, 1762, 1890); king(m.x, 704, { ...m, dir: k > .79 ? 1 : -1, age: .45, handN: k > .52 && k < .8 ? [36, -98] : null, nod: k > .5 && k < .8 ? .15 : 0 });
    const x = k < .6 ? b.x : b2.x, mm = k < .6 ? b : b2; boy(x, 702, { ...mm, x: 0, dir: k < .3 ? -1 : 1, handN: k < .4 ? [26, -84] : null, nod: k > .5 && k < .8 ? -.2 : 0 }); },
  water(k, t){ const r = ease(seg(k, .06, .24))*(1 - ease(seg(k, .78, .94))); if(r > 0){ veil(1410, 772, t, bell(k, .05, .34, .3) + bell(k, .74, .96, .3), 200); rise(1410, 772, r, () => ganga(1410, 778, { dir: 1, noShadow: true, aura: .7, auraCol: 'rgba(210,244,255,.95)', handN: k > .2 && k < .7 ? [36, -98] : [20, -104], talk: k > .22 && k < .64, sad: seg(k, .7, .8)*.5 })); rings(1410, 772, t, r); } },
  cards: [{ who: 'Ganga', text: 'This is our eighth son, Devavrata. He knows the holy books, and no one can match his bow.', at: [1330, 560], a: .2, b: .54 }, { who: 'Ganga', text: 'Take him home.', at: [1330, 560], a: .58, b: .76 }, { text: 'Shantanu made him crown prince, and the whole city loved him.', a: .8, b: .99 }] });

/* ---------- 11. the scent on the Yamuna ---------- */
const scent = (x0, y0, x1, y1, t, a) => { for(let j=0;j<4;j++) for(let i=0;i<20;i++){ const q = (i/20 + t*.07 + j*.03) % 1, x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.sin(q*Math.PI)*60 + Math.sin(q*11 + j*1.6 - t*1.6)*(10 + j*7); c.fillStyle = ['rgba(255,214,120,', 'rgba(255,176,190,', 'rgba(255,240,206,'][j % 3] + a*Math.sin(q*Math.PI)*.75 + ')'; c.beginPath(); c.arc(x, y, 3 + 3*Math.sin(q*Math.PI) + (i % 3), 0, TAU); c.fill(); } };
const rowing = (x, y, t, o = {}) => boat(x, y, t, yy => { const p = Math.sin(t*1.5); saty(x - 6, yy + 12, { noShadow: true, dir: -1, lean: -.05 + p*.05, handN: [24, -96 + p*9], handF: [18, -120 + p*9], grip: (hx, hy) => { c.strokeStyle = '#9A6A40'; c.lineWidth = 4.6; c.beginPath(); c.moveTo(hx - 12, hy - 70); c.lineTo(hx + 26, hy + 142); c.stroke(); }, ...o }); });
scene({ len: 5.6, light: ['spring', 'day'], cam: [[.3, 5000, 420, 2300], [.62, 5660, 490, 1350], [1, 5700, 575, 1000]], season: ['green', 'green'],
  bank(k, t){ const m = walkTo(k, .22, .76, 5180, 5570); king(m.x, 704, { ...m, age: .45, eyes: k < .6 ? 'shut' : 'open', nod: k < .6 ? -.12 : 0, handN: k > .8 ? [24, -104] : null }); egret(5380, 706, .8, t); },
  water(k, t){ const x = lerp(6050, 5790, ease(seg(k, .1, .8))); scent(x - 20, 690, lerp(5240, 5600, seg(k, .22, .76)), 560, t, seg(k, .2, .36)); rowing(x, 806, t); },
  cards: [{ text: 'Four years on, beside the river Yamuna, a sweet scent drew the king through the trees.', a: .16, b: .54 }, { who: 'Satyavati', text: 'I am the fisher chief’s daughter. I row travellers across.', at: [5830, 560], a: .62, b: .98 }] });

/* ---------- 12. the fisher chief's price ---------- */
scene({ len: 5.4, light: ['day', 'gold'], cam: [[.2, 6010, 560, 1050], [.7, 6030, 580, 940], [1, 5940, 520, 1250]], season: ['green', 'green'],
  bank(k, t){ const m = walkTo(k, 0, .16, 5700, 5920), o = walkTo(k, .84, 1, 5920, 5780); king(k < .5 ? m.x : o.x, 704, { ...(k < .5 ? m : o), dir: k > .8 ? -1 : 1, age: .45, sad: seg(k, .56, .66), nod: seg(k, .6, .7)*.2, handN: k > .16 && k < .36 ? [32, -98] : null, talk: k > .16 && k < .32 }); chief(6060, 704, { dir: -1, handN: k > .36 && k < .7 ? [30, -106 + Math.sin(t*3)*5] : null, talk: k > .38 && k < .66 }); },
  water(k, t){ rowing(6240, 800, t, { sad: seg(k, .7, .8), handN: [20, -98], dir: -1 }); },
  cards: [{ who: 'Shantanu', text: 'Let me marry your daughter.', at: [5880, 545], a: .16, b: .35 }, { who: 'The fisher chief', text: 'Promise that her son will be king after you, and no one else.', at: [6100, 545], a: .39, b: .72 }, { text: 'He already had an heir. He went home without an answer.', a: .76, b: .99 }] });

/* ---------- 13. a silent king ---------- */
scene({ len: 4.4, light: ['gold', 'dusk'], cam: [[.34, 3430, 470, 1250], [1, 3430, 520, 760]], season: ['green', 'autumn'],
  bank(k, t){ throne(3360, 660); king(3364, 660, { sit: 1, age: .5, sad: 1, nod: .34, handN: [30, -92], eyes: Math.sin(t*.6) > .4 ? 'shut' : 'open', noShadow: true }); const m = walkTo(k, .1, .42, 3640, 3480); deva(m.x, 664, { ...m, dir: -1, sad: .6, handN: k > .44 ? [28, -100] : null, talk: k > .46 && k < .64 }); },
  over(k, t){ fallers(t, 'leaves', .5*seg(k, .1, .4)); },
  cards: [{ who: 'Devavrata', text: 'Father, everything is well with you. Why are you so sad?', at: [3520, 540], a: .4, b: .67 }, { text: 'The king would not say. An old minister told Devavrata the reason.', a: .71, b: .99 }] });

/* ---------- 14. the vow ---------- */
const elders = (x, t, awe) => [['#D9772E', '#EDE6DA'], ['#4E8E6E', '#D8D0C8'], ['#8A5AA0', '#F4EFE6']].forEach(([col, h], i) => person('shantanu', x - i*62, 700 + (i % 2)*5, .94, { t: t + i*2, scarf: col, hair: h, crown: 'turban', beard: h, handN: awe ? [16, -128 - i*4] : null, handF: awe ? [10, -124] : null, nod: awe ? -.2 : 0 }));
const vowSky = k => k < .36 ? 0 : k < .62 ? ease(seg(k, .4, .6)) : 1;
scene({ len: 11, light: ['gold', 'storm'], lightFn: k => k < .66 ? ['gold', 'storm', ease(seg(k, .34, .58))] : ['storm', 'gold', ease(seg(k, .68, .78))], cam: [[.12, 5700, 450, 1600], [.24, 5950, 490, 1020], [.46, 5960, 500, 900], [.6, 5900, 520, 640], [.69, 5900, 520, 600], [.8, 5940, 440, 1500], [1, 5960, 470, 1250]], season: ['green', 'green'],
  bank(k, t){ const storm = bell(k, .42, .74, .3), cx = lerp(4800, 5320, ease(seg(k, 0, .13))), awe = k > .69;
    if(k < .13) chariotOf(cx, 706, t, true, (x, y) => deva(x - 10, y, { noShadow: true, handN: [30, -84], handF: [26, -80], wind: 2 })); else chariotOf(5320, 706, t, false);
    if(k > .1){ c.save(); c.globalAlpha = seg(k, .1, .16); elders(5790, t, awe); c.restore(); }
    if(k >= .13){ const m = walkTo(k, .13, .22, 5340, 5900), arm = ease(seg(k, .53, .59))*(1 - seg(k, .84, .9)); deva(m.x, 704, { ...m, wind: 1 + storm*2.4, aura: storm*.9 + (awe ? .35 : 0), auraCol: 'rgba(255,236,170,.95)', handN: arm > 0 ? [lerp(20, 12, arm), lerp(-90, -186, arm)] : k > .22 && k < .5 ? [28, -98] : null, handF: arm > .4 ? [4, -104] : null, talk: (k > .22 && k < .33) || (k > .5 && k < .66), nod: -arm*.14 }); }
    chief(6060, 704, { dir: -1, wind: 1 + storm*2, handN: k > .35 && k < .5 ? [28, -106] : awe ? [14, -122] : null, handF: awe ? [8, -118] : null, talk: k > .36 && k < .46, nod: k > .8 ? .2 : 0 }); saty(6160, 702, { dir: -1, wind: 1 + storm*2, sad: storm*.7, handN: k > .58 ? [12, -112] : null }); },
  over(k, t){ const st = bell(k, .46, .72, .25), f = Math.max(0, Math.sin(t*7.3)*Math.sin(t*2.9) - .72)*3*st; if(f > 0){ flat(); c.fillStyle = `rgba(255,250,230,${Math.min(.3, f*.3)})`; c.fillRect(0, 0, W, H); land(); } const burst = bell(k, .66, .74, .35); if(burst > 0){ glow(5900, 560, 900, 'rgba(255,238,180,.95)', burst*.9); } fallers(t, 'leaves', st*.7); fallers(t, 'flowers', seg(k, .69, .74)); },
  cards: [{ text: 'So Devavrata went to the fisher chief himself.', a: .03, b: .17 }, { who: 'Devavrata', text: 'I give up the throne. Your daughter’s son will be king.', at: [5860, 550], a: .21, b: .35 }, { who: 'The fisher chief', text: 'I believe you. But what about your children? They may want it back.', at: [6090, 550], a: .37, b: .5 }, { who: 'Devavrata', text: 'Then I will have none. From this day I will never marry.', at: [5820, 505], a: .53, b: .67 }, { voice: 'Bhishma!', text: 'Flowers fell from the sky, and voices called him Bhishma, the one of the terrible vow.', a: .71, b: .97 }] });

/* ---------- 15. home, the gift, and what came of it ---------- */
scene({ len: 7.4, light: ['gold', 'dusk'], cam: [[.16, 4600, 380, 2600], [.34, 3420, 480, 1150], [.58, 3420, 500, 860], [.84, 3400, 330, 1900], [1, 3400, 300, 2000]], season: ['green', 'green'],
  bank(k, t){ if(k < .18){ const x = lerp(5320, 4700, k/.18); c.save(); c.translate(x, 0); c.scale(-1, 1); chariotOf(0, 706, t, true, (a, b) => { saty(a + 14, b, { noShadow: true, wind: 2 }); deva(a - 34, b, { noShadow: true, handN: [30, -84], handF: [26, -80], wind: 2 }); }); c.restore(); } const kn = ease(seg(k, .28, .36))*(1 - ease(seg(k, .62, .68)));
    const m = walkTo(k, .7, .82, 3500, 3640); king(3390, 662, { age: .5, handN: k > .34 && k < .62 ? [40, -96] : null, talk: k > .38 && k < .56 }); saty(3270, 662, {}); deva(m.x, 664, { ...m, dir: k > .69 ? 1 : -1, kneel: kn, nod: kn*.24, handN: kn > .5 ? [16, -74] : null, handF: kn > .5 ? [12, -72] : null }); },
  water(k, t){ starsUp(7, t, seg(k, .7, .82)); },
  over(k, t){ fallers(t, 'flowers', 1 - seg(k, .1, .25)); },
  cards: [{ who: 'Shantanu', text: 'My son, death will never touch you until you call it yourself.', at: [3395, 488], a: .36, b: .63 }, { text: 'Bhishma kept his vow all his life. The fight over who should be king began with it.', a: .67, b: .8 }] });

PARTS.push({ title: 'The river and the vow', scenes: S });
}
