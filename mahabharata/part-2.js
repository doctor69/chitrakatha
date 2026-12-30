/* Book 1, part 2: The blind prince and the pale prince. Mahabharata, Adi Parva, sections 101-127 (Sambhava Parva).
   Retold in our own words from K. M. Ganguli's translation (1883-1896, public domain). */
{
const S = [], scene = o => S.push({ beats: true, ...o }), G = ['green', 'green'];

/* ---------- 1. an empty throne ---------- */
scene({ light: ['gold', 'day'], lightBy: 2, cam: [[0, 3400, 330, 2100], [1, 3400, 430, 1400], [2, 3400, 490, 1000], [3.6, 3400, 500, 920]], season: ['autumn', 'green'], seasonBy: 2,
  bank(k, t){ act('queen', 3300, 662, { sad: .3 }); act('bhishma', 3505, 662, { dir: -1, ...holdBow(.8) });
    fade(1 - seg(k, 2.45, 2.75), () => act('nakula', 3385, 662, { s: .74, kid: .35, crown: 'king', scarf: '#C23B4E', handN: [20, -110], nod: -.1 }));
    const sit = k > 2.8; if(sit) fade(seg(k, 2.8, 3), () => throne(3400, 662)); act('sahadeva', sit ? 3404 : 3440, 662, { s: .68, kid: .45, dir: sit ? 1 : -1, sit: sit ? 1 : 0, crown: sit ? 'king' : 'prince', scarf: '#5E9A4A', noShadow: sit }); },
  over(k, t){ fallers(t, 'leaves', 1 - seg(k, 1, 2)); },
  cards: [{ wait: 1.5 }, { text: 'King Shantanu died. Bhishma raised his two young sons and looked after the kingdom.' }, { text: 'The elder became king, and fell in battle against a king of the sky people.' }, { text: 'The younger, Vichitravirya, came to the throne while he was still a boy.' }] });

/* ---------- 2. the race from Kashi ---------- */
scene({ light: ['day', 'day'], cam: [[.7, 900, 450, 1350], [1.6, 1500, 460, 1300], [2.9, 2350, 470, 1250], [3, 2450, 470, 1250]], season: G,
  bank(k, t){ const x = 640 + k*640, back = k > 1; chariotOf(x, 704, t, true, (cx, cy) => { ['ambalika', 'ambika', 'amba'].forEach((n, i) => act(n, cx - 54 + i*30, cy - 6, { s: .72, noShadow: true, wind: 1.8, dir: back && i < 2 ? -1 : 1, handN: i === 2 ? [14, -100] : null })); act('bhishma', cx + 52, cy, { s: .86, noShadow: true, wind: 2, dir: back ? -1 : 1, ...(back ? aiming(.5 + .5*Math.sin(t*3), .8) : { handN: [40, -96] }) }); });
    for(let i=0;i<5;i++){ const px = x - 640 - i*90 + (k > 2 ? (k - 2)*-420 : 0); horse(px, 702 + (i % 2)*7, .62, t*8 + i, ['#B07A4E', '#8A5A3E', '#E4D8C8'][i % 3]); act(['duryo', 'drupada', 'pandu', 'dhrita', 'drupada'][i], px - 6, 668, { s: .7, eyes: 'open', noShadow: true, sit: .6, skin: SKINS[i % SKINS.length], scarf: FOLK[i], beard: null, mad: 1, wind: 2, ...aiming(.6, .7) }); }
    if(back) for(let i=0;i<9;i++){ const q = (t*.8 + i/9) % 1, w = i % 3; if(w){ arrow(x - 520 + q*430, 470 + i*14 - Math.sin(q*Math.PI)*70, .25*(q - .5)*3, .8); } else arrow(x - 60 - q*520, 540 + i*7 - Math.sin(q*Math.PI)*60, Math.PI - (q - .5)*.6, .9); } },
  cards: [{ text: 'In Kashi, three princesses were about to choose husbands. Bhishma wanted them for his brother.' }, { text: 'He put all three in his chariot and dared the other kings to stop him.' }, { text: 'They tried. He cut their arrows out of the air and drove on.' }] });

/* ---------- 3. Amba, Ambika, Ambalika ---------- */
scene({ light: ['gold', 'dusk'], lightFn: k => k < 3 ? ['day', 'gold', seg(k, 0, 1)] : ['gold', 'dusk', ease(seg(k, 3, 4))], cam: [[.5, 3400, 450, 1300], [1, 3380, 505, 860], [2, 3400, 490, 960], [3, 3410, 490, 960], [4, 3400, 470, 1100]], season: ['green', 'autumn'], seasonBy: 4,
  bank(k, t){ const go = seg(k, 2.1, 3.1); if(go < 1) act('amba', 3370 - go*560, 704, { dir: go > 0 ? -1 : 1, walk: go > 0 ? 1 : 0, ph: go*36, sad: go > 0 ? .4 : .2, handN: says(k, 1) ? [30, -104] : null, talk: says(k, 1) });
    act('bhishma', 3595, 704, { dir: -1, nod: k > 1.2 && k < 2.4 ? .18 : 0, handN: says(k, 2) ? [34, -92] : null });
    const m = seg(k, 2.4, 3), ill = seg(k, 3.2, 3.7), a = 1 - seg(k, 3.6, 3.95); throne(3440, 662); fade(a, () => act('sahadeva', 3444, 662, { crown: 'king', scarf: '#5E9A4A', sit: 1, noShadow: true, lean: ill*.3, nod: ill*.4, eyes: ill > .5 ? 'shut' : 'open' }));
    act('ambika', lerp(3270, 3360, m), 662, { walk: m > 0 && m < 1 ? 1 : 0, ph: m*6, sad: ill, nod: ill*.25 }); act('ambalika', lerp(3560, 3530, m), 662, { dir: -1, walk: m > 0 && m < 1 ? 1 : 0, ph: m*4, sad: ill, nod: ill*.25 }); },
  over(k, t){ fallers(t, 'petals', bell(k, 2.4, 3.2, .3)); fallers(t, 'leaves', seg(k, 3.3, 3.7)); },
  cards: [{ text: 'The eldest, Amba, spoke up before the wedding.' }, { who: 'Amba', text: 'I had already given my heart to another king.', at: [3340, 478] }, { text: 'Bhishma let her go. Her sisters Ambika and Ambalika married the boy, now a young man.' }, { text: 'After seven years he fell ill and died. He left two widows, and no child.' }] });

/* ---------- 4. the queen asks ---------- */
scene({ light: ['dusk', 'gold'], cam: [[.4, 3400, 500, 860], [2.6, 3400, 510, 760], [3.4, 3400, 440, 1200], [4, 3400, 400, 1400]], season: ['autumn', 'autumn'],
  bank(k, t){ throne(3400, 640); act('queen', 3310, 672, { sad: .6, handN: says(k, 0) || says(k, 2) ? [32, -100] : [18, -86], talk: says(k, 0) || says(k, 2), nod: k > 2 ? .12 : 0 }); act('bhishma', 3490, 672, { dir: -1, handN: says(k, 1) ? [12, -108] : null, talk: says(k, 1), sad: .3 }); },
  over(k, t){ fallers(t, 'leaves', .8); },
  cards: [{ who: 'Satyavati', text: 'There is no one left, Bhishma. Take the throne. Have sons of your own.', at: [3290, 510] }, { who: 'Bhishma', text: 'I gave my word. I would give up the whole world before I broke it.', at: [3510, 505] }, { who: 'Satyavati', text: 'Then I must tell you something. Before I was a queen, I had another son.', at: [3290, 510] }] });

/* ---------- 5. Vyasa ---------- */
scene({ light: ['gold', 'rain'], lightBy: 1, cam: [[.4, 6000, 440, 1500], [1.6, 6020, 520, 860], [2.4, 6020, 520, 820]], season: G,
  water(k, t){ const a = seg(k, .1, .8); for(let i=0;i<5;i++) puff(5700 + i*170 + Math.sin(t*.2 + i)*30, 750, 460, i, .55); fade(a, () => rise(6020, 770, .4 + .6*a, () => act('vyasa', 6020, 776, { aura: .5, auraCol: 'rgba(255,210,140,.85)', wind: 1.3, handN: [30, -96], noShadow: true }))); rings(6020, 766, t, a); },
  cards: [{ text: 'He was Vyasa, a sage born on an island in the Yamuna. One day he would tell this whole story.' }, { text: 'He had promised his mother to come whenever she thought of him. He came: matted hair, dark skin, blazing eyes.' }] });
const lamp = (x, y, t) => { c.fillStyle = '#C8864A'; c.fillRect(x - 3, y - 70, 6, 70); c.beginPath(); c.ellipse(x, y - 70, 18, 6, 0, 0, TAU); c.fill(); fire(x, y - 72, 14, 24, t, 1); };
scene({ light: ['rain', 'night'], lightBy: .7, cam: [[.5, 3400, 480, 1100], [1.2, 3400, 510, 760], [3.8, 3400, 510, 740]], season: ['autumn', 'autumn'],
  bank(k, t){ lamp(3300, 664, t); lamp(3500, 664, t + 2); const m = walkTo(k, 0, .8, 3560, 3452); act('vyasa', m.x, 672, { ...m, dir: -1, aura: .45, auraCol: 'rgba(255,200,120,.8)', handN: k > 1 ? [26, -108] : null });
    const w = (n, i, o) => { const a = Math.min(seg(k, i, i + .15), 1 - seg(k, i + .9, i + 1)); fade(i === 0 ? 1 - seg(k, .9, 1) : a, () => act(n, 3345, 672, o)); };
    w('queen', 0, { handN: [30, -96] }); w('ambika', 1, { eyes: 'shut', handN: [16, -122], handF: [10, -120], lean: -.14, sad: 1 }); w('ambalika', 2, { skin: hex('#D79C6E', '#FBF3EA', seg(k, 2.1, 2.5)), lean: -.12, sad: 1, handN: [12, -112] }); w('maid', 3, { nod: .2, handN: [26, -100], handF: [22, -98] }); },
  cards: [{ text: 'Satyavati asked him to give the widows children, so that the family would not end.' }, { text: 'Ambika was so afraid of him that she shut her eyes. Her son would be born blind.' }, { text: 'Ambalika turned pale with fright. Her son would be born pale.' }, { text: 'Then a maid met him kindly, without fear. Her son would be the wisest of men.' }] });

/* ---------- 6. three princes ---------- */
scene({ light: ['dawn', 'day'], lightBy: 1, cam: [[.5, 3400, 480, 1200], [1, 3400, 510, 860], [3, 3400, 505, 880], [3.6, 3400, 450, 1250]], season: ['spring', 'green'], seasonBy: 3,
  bank(k, t){ const g = ease(seg(k, .1, 2.8)), s = lerp(.62, 1, g), kid = lerp(.55, 0, g), crown = seg(k, 3.1, 3.5), hold = k > .9 && k < 2; const cr = k > 3.4 ? 'king' : 'prince';
    act('dhrita', 3290, 704, { s: s*1.04, kid, crown: 'prince', eyes: 'shut', handN: [22, -100 + Math.sin(t*2)*4], nod: -.06, wide: 1.1, sad: crown*.5 });
    act('pandu', 3400, 704, { s, kid, crown: cr, aura: crown*.6, ...(k > 1.2 && k < 3 ? aiming(.5 + .5*Math.sin(t*1.6), .8) : holdBow(.8)) });
    act('vidura', 3510, 704, { s: s*.97, kid, dir: -1, handN: k > 2 && k < 3 ? [24, -118] : null });
    if(k > 3) fade(seg(k, 3, 3.3), () => act('bhishma', 3620, 704, { dir: -1, handN: [36, -104] })); },
  over(k, t){ fallers(t, 'petals', 1 - seg(k, 2, 3)); fallers(t, 'flowers', seg(k, 3.2, 3.6)); },
  cards: [{ text: 'Dhritarashtra, the eldest, was the strongest of the three. He never saw the light.' }, { text: 'Pandu, the pale one, was the finest archer.' }, { text: 'Vidura, the maid’s son, always told the truth, even when no one wanted it.' }, { text: 'A blind man could not be king in those days. So the younger brother, Pandu, was crowned.' }] });

/* ---------- 7. Gandhari ---------- */
scene({ light: ['day', 'gold'], cam: [[.5, 3400, 470, 1150], [1.3, 3380, 520, 700], [2.8, 3395, 510, 760]], season: G,
  bank(k, t){ const m = walkTo(k, 0, .7, 3130, 3350), tie = seg(k, 1.15, 1.6), up = bell(k, 1.05, 1.8, .2); act('gandhari', m.x, 704, { ...m, eyes: tie > .5 ? 'band' : k > 1 ? 'shut' : 'open', handN: up > .1 ? [lerp(22, 10, up), lerp(-88, -146, up)] : k > 2 ? [38, -96] : null, handF: up > .1 ? [lerp(8, -6, up), lerp(-84, -144, up)] : null, talk: says(k, 2) });
    act('dhrita', 3450, 704, { dir: -1, handN: k > 2.1 ? [36, -94] : null, nod: k > 2.2 ? .12 : 0 }); },
  over(k, t){ fallers(t, 'flowers', seg(k, 2, 2.4)); },
  cards: [{ text: 'Gandhari, a princess from the mountains, was promised to the blind prince.' }, { text: 'When she heard, she folded a cloth and tied it over her own eyes. She wore it all her life.' }, { who: 'Gandhari', text: 'I will not have more of the world than my husband has.', at: [3325, 545] }] });

/* ---------- 8. Kunti's secret ---------- */
scene({ light: ['gold', 'dawn'], lightBy: .8, cam: [[0, 3000, 400, 1700], [.9, 1020, 480, 1200], [1.6, 1000, 520, 860], [3, 1000, 480, 1080], [4, 1000, 510, 900]], season: ['green', 'spring'], seasonBy: .8,
  bank(k, t){ const x = 940, come = ease(seg(k, 2.15, 2.75)), off = seg(k, 3.7, 4), has = k > 3.2; if(k > .3){ const said = k < 2.1; if(k < 2) fade(1 - seg(k, 1.7, 2), () => act('sage', 1080, 704, { dir: -1, mad: 1, handN: [30, -118], talk: k > 1 && k < 1.7 })); 
      beam(1100, 704, come*(1 - off)); act('kunti', x, 704, { s: .92, kid: .12, nod: k < 1.8 ? .1 : -.16, handN: k > 2 && k < 2.6 ? [16, -128] : has ? [22, -100] : [18, -92], handF: k > 2 && k < 2.6 ? [12, -126] : has ? [14, -97] : null, eyes: k > 2 && k < 2.25 ? 'shut' : 'open', carry: has ? () => { fade(seg(k, 3.2, 3.4), () => baby(t)); } : null });
      if(come > 0) fade(1 - off, () => act('surya', 1100, lerp(180, 690, come), { dir: -1, s: 1.12, aura: 1.2, auraCol: 'rgba(255,220,110,.95)', noShadow: come < .9, handN: k > 3 ? [34, -104] : [26, -100], wind: 1.6 })); } },
  cards: [{ text: 'Pandu married two wives, Kunti and Madri. Kunti had a secret.' }, { text: 'As a girl she had cared for a bad-tempered sage. In thanks he taught her words that could call down any god.' }, { text: 'She wondered if they worked. One morning she said them to the Sun.' }, { text: 'He came. He gave her a son, born wearing golden armour and golden earrings.' }] });
scene({ light: ['dawn', 'day'], cam: [[.3, 960, 540, 820], [.9, 1090, 580, 900], [1.6, 1800, 520, 1200], [2.2, 2250, 540, 950], [3, 2270, 540, 860]], season: ['spring', 'green'],
  bank(k, t){ if(k < 1.8) act('kunti', 940, 704, { s: .92, kid: .12, kneel: bell(k, .3, .8, .2), sad: 1, handN: k > .75 ? [14, -112] : [38, -56], nod: .15 }); 
    const got = seg(k, 1.75, 2.1), m = walkTo(k, 1.3, 1.8, 2520, 2350); act('adhiratha', m.x, 704, { ...m, dir: -1, handN: [34, -88] }); act('radha', m.x - 90, 704, { ...m, dir: -1, kneel: bell(k, 1.72, 2.12, .15), handN: got > .7 ? [22, -98] : [34, -60], handF: got > .7 ? [14, -96] : null, carry: got > .7 ? () => baby(t) : null }); },
  water(k, t){ const q = seg(k, .5, 1.85), x = lerp(1010, 2235, q); fade(1 - seg(k, 1.88, 1.98), () => { rings(x, 772, t, .5, 2); basket(x, 768 - seg(k, 1.7, 1.9)*50, t); }); },
  cards: [{ text: 'She was not married, and she was afraid. She put him in a basket and let the river take him.' }, { text: 'Far downstream, a charioteer named Adhiratha and his wife Radha saw something shining.' }, { text: 'They had no children. They raised him as their own. The world would call him Karna.' }] });

/* ---------- 9. the deer ---------- */
scene({ light: ['day', 'gold'], cam: [[.3, 8450, 420, 1600], [.9, 8450, 510, 1000], [1.4, 8480, 530, 860], [2.6, 8520, 530, 800], [4, 8440, 520, 860]], season: G,
  bank(k, t){ const sh = seg(k, 1.1, 1.3), hit = seg(k, 1.28, 1.6), sage = seg(k, 1.75, 2.1); act('pandu', 8330, 704, { sad: seg(k, 1.6, 2), kneel: seg(k, 2.4, 2.8), nod: k > 2 ? .15 : 0, talk: says(k, 3), ...(k < 1.35 ? aiming(1 - sh, .85) : holdBow(.8)) });
    const run = seg(k, 1.3, 2); if(run < 1) deer(8690 + run*520, 700, .85, t, { run: run > 0 ? 1 : 0 }); fade(1 - sage, () => deer(8600, 704, 1, t, { stag: true, dir: -1, fall: hit }));
    fade(sage*(1 - seg(k, 3, 3.5)), () => act('sage', 8600, 704, { dir: -1, sit: .5, kneel: .7, aura: .5, mad: .6, handN: [34, -104], talk: says(k, 2) }));
    if(sh > 0 && sh < 1) arrow(lerp(8380, 8570, sh), lerp(588, 640, sh), .24); },
  cards: [{ text: 'Pandu loved to hunt. In the hills he saw two deer, playing like lovers.' }, { text: 'He shot. The stag fell, and spoke with a man’s voice.' }, { who: 'The stag', text: 'I am a sage in the shape of a deer. You struck me at a moment of love. When you reach for a wife in love, you will die.', at: [8620, 560] }, { who: 'Pandu', text: 'Then I am finished with crowns.', at: [8310, 560] }] });

/* ---------- 10. the sons of the gods ---------- */
scene({ light: ['gold', 'day'], lightBy: 1, cam: [[.4, 8500, 400, 1900], [1.2, 8700, 470, 1250], [2.6, 8700, 510, 900], [3, 8700, 510, 900]], season: ['green', 'autumn'], seasonBy: 2,
  bank(k, t){ const m = walkTo(k, 0, .9, 8200, 8600), hs = { ...m }; act('pandu', m.x + 40, 704, { ...hs, crown: 'none', scarf: '#E9DCC0', trim: '#C8A878', noScarf: false, quiver: false, dir: m.walk ? 1 : 1, sad: .3 }); act('kunti', m.x + 150, 704, { ...hs, dir: m.walk ? 1 : -1, handN: says(k, 2) ? [30, -104] : null, talk: says(k, 2) }); act('madri', m.x - 60, 704, { ...hs, crown: 'none' }); },
  cards: [{ text: 'He gave away everything and went to live in the high forest. Both his wives went with him.' }, { text: 'Blind Dhritarashtra ruled in his place. But Pandu longed for children, and because of the curse he could have none.' }, { who: 'Kunti', text: 'I know some words. They bring down the gods.', at: [8780, 545] }] });
const KIDS = [['yudhi', 0], ['bhima', 1], ['arjuna', 2], ['nakula', 3], ['sahadeva', 3.4]];
scene({ light: ['dawn', 'day'], lightFn: k => k < 1 ? ['dawn', 'day', k] : k < 2 ? ['day', 'rain', bell(k, 1, 2, .3)*.6] : k < 3 ? ['day', 'spring', k - 2] : ['spring', 'gold', k - 3], cam: [[.3, 8700, 480, 1050], [1.2, 8700, 480, 1000], [2.4, 8700, 470, 1050], [4, 8700, 520, 860], [5, 8700, 500, 980]], season: ['spring', 'spring'],
  bank(k, t){ const god = (n, i, x, col) => { const a = Math.min(seg(k, i + .02, i + .25), 1 - seg(k, i + .78, i + .98)); if(a > 0){ beam(x, 690, a, col); fade(a, () => act(n, x, 684 - (1 - a)*60, { dir: -1, s: 1.08, aura: .9, wind: 1.7, noShadow: true, handN: [30, -106] })); } };
    god('dharma', 0, 8850, '255,240,190'); god('vayu', 1, 8850, '190,230,245'); god('indra', 2, 8850, '220,200,255'); god('ashvin', 3, 8820, '255,215,170'); god('ashvin', 3, 8900, '255,215,170');
    const back = seg(k, 3, 3.3); act('kunti', lerp(8560, 8520, back), 690, { handN: k < 3 ? [16, -126] : null, handF: k < 3 ? [12, -124] : null, eyes: k < 3 && k % 1 < .3 ? 'shut' : 'open' }); if(k > 2.9) fade(seg(k, 2.9, 3.1), () => act('madri', 8880 + 0*t, 690, { dir: -1, crown: 'none', handN: [18, -120] }));
    const crack = seg(k, 1.62, 1.7); c.fillStyle = '#9A8E8C'; for(const d of [-1, 1]){ c.save(); c.translate(8690 + d*crack*13, 704); c.rotate(d*crack*.24); c.beginPath(); c.moveTo(0, 0); c.lineTo(d*44, 0); c.lineTo(d*34, -26); c.lineTo(d*4, -36); c.closePath(); c.fill(); c.restore(); }
    KIDS.forEach(([n, i], j) => { const b = i + .45, a = seg(k, b, b + .2), g = ease(clamp((k - b)/(4.6 - b))); if(a <= 0) return; let y = 704, x = 8600 + j*50; if(j === 1 && k < 1.72){ const q = seg(k, 1.42, 1.66); x = lerp(8650, 8690, q); y = 670 - (1 - q*q)*70; } fade(a, () => act(n, x, y, { s: (j === 1 ? .56 : .52) + g*.14, kid: .72 - g*.2, crown: 'knot', quiver: false, handN: Math.sin(t*2 + j*2) > .3 ? [18, -118] : null, dir: j > 2 ? -1 : 1, scarf: CAST[n].scarf })); }); },
  over(k, t){ fallers(t, 'petals', seg(k, 0, .3)*.6); fallers(t, 'flowers', bell(k, 2.3, 3, .2)); },
  cards: [{ text: 'She called Dharma, god of what is right. He gave them Yudhishthira, who would not lie.' }, { text: 'She called the Wind, and Bhima was born. As a baby he rolled off a lap, and the rock below him broke.' }, { text: 'She called Indra, king of the gods. When Arjuna was born, flowers fell and the sky sang.' }, { text: 'She shared the words with Madri, who called the twin gods of the dawn: Nakula and Sahadeva.' }, { text: 'These five were the Pandavas, the sons of Pandu.' }] });

/* ---------- 11. a hundred jars ---------- */
const jar = (x, y, s, a, t) => { glow(x, y - 20*s, 52*s, 'rgba(255,214,120,.9)', a*(.6 + .25*Math.sin(t*2 + x))); c.fillStyle = '#C87A4A'; c.beginPath(); c.ellipse(x, y - 17*s, 19*s, 18*s, 0, 0, TAU); c.fill(); c.fillRect(x - 10*s, y - 40*s, 20*s, 10*s); c.fillStyle = '#F6CF6E'; c.fillRect(x - 12*s, y - 43*s, 24*s, 5*s); c.fillStyle = 'rgba(255,240,210,.55)'; c.fillRect(x - 15*s, y - 21*s, 30*s, 3*s); };
const jackal = (x, y, t) => { c.save(); c.globalAlpha *= .8; c.fillStyle = '#4A3E5E'; c.translate(x, y); c.beginPath(); c.ellipse(0, -20, 24, 9, 0, 0, TAU); c.fill(); for(const l of [-18, -10, 12, 18]) c.fillRect(l, -18, 4, 18); c.beginPath(); c.moveTo(14, -24); c.lineTo(26, -52 - Math.sin(t*2 + x)*3); c.lineTo(31, -40); c.lineTo(28, -20); c.fill(); c.beginPath(); c.moveTo(-22, -22); c.quadraticCurveTo(-42, -18, -40, -2); c.lineTo(-33, -4); c.quadraticCurveTo(-32, -14, -20, -16); c.fill(); c.restore(); };
scene({ light: ['gold', 'night'], lightFn: k => k < 2 ? ['gold', 'dusk', seg(k, 0, 1.6)] : ['dusk', 'night', seg(k, 2, 2.6)], cam: [[.1, 3600, 420, 1700], [.7, 3400, 490, 950], [1.6, 3400, 490, 1000], [2.3, 3400, 505, 860], [4.4, 3400, 510, 840], [5, 3400, 480, 1000]], season: G,
  bank(k, t){ const J = seg(k, .75, 1.3), born = seg(k, 2, 2.3); for(let r=0;r<3;r++) for(let i=0;i<13;i++){ const n = r*13 + i, a = clamp(J*39 - n); if(a > 0) fade(a, () => jar(3130 + i*45 + (r % 2)*20, 640 + r*14 - (1 - a)*16, .8 + r*.07, 1 - born*.7, t)); }
    if(k < 2.1) fade(1 - seg(k, 1.8, 2.1), () => act('vyasa', 3520, 704, { dir: -1, handN: [30, -110], aura: .4, auraCol: 'rgba(255,210,140,.8)' }));
    act('gandhari', 3300, 704, { sad: k < 1 ? .8 : 0, handN: k > 2.1 ? [22, -98] : [18, -92], handF: k > 2.1 ? [14, -96] : null, carry: k > 2.1 ? () => baby(t, .4) : null });
    if(k > 1.9){ const a = seg(k, 1.9, 2.2); fade(a, () => { act('dhrita', 3400, 704, { dir: k > 3 && k < 4 ? 1 : -1, nod: k > 3 ? .2 : 0, sad: seg(k, 3, 3.4), handN: k > 4 ? [32, -92] : null }); act('vidura', 3530, 704, { dir: -1, handN: says(k, 3) ? [36, -112] : null, talk: says(k, 3), sad: k > 4 ? .8 : .2 }); }); }
    if(k > 2.2) fade(seg(k, 2.2, 2.5), () => { jackal(3160, 702, t); jackal(3640, 704, t + 2); }); },
  cards: [{ text: 'In Hastinapura, Gandhari had carried her own child for two years.' }, { text: 'What came was as hard as iron. Vyasa split it into a hundred and one parts and set them in jars of butter.' }, { text: 'The first to wake was Duryodhana, on the very day Bhima was born. Jackals howled.' }, { who: 'Vidura', text: 'Give this child up, brother. He will be the end of us all.', at: [3550, 545] }, { text: 'The king could not do it. In a month he had a hundred sons, and one daughter.' }] });

/* ---------- 12. one spring day ---------- */
scene({ light: ['spring', 'spring'], lightFn: k => ['spring', 'dusk', ease(seg(k, 1.4, 2.2))], cam: [[.5, 8500, 440, 1400], [1, 8450, 520, 800], [1.8, 8450, 500, 860], [2.8, 8450, 400, 1300]], season: ['spring', 'spring'],
  bank(k, t){ const near = seg(k, .4, 1), fall = ease(seg(k, 1.4, 1.75)), gone = seg(k, 2, 2.7); const lights = seg(k, 2.2, 2.6);
    fade(1 - gone, () => { act('pandu', lerp(8360, 8415, near), 704, { crown: 'none', scarf: '#E9DCC0', quiver: false, kneel: fall, lean: fall*.45, nod: fall*.5, eyes: fall > .3 ? 'shut' : 'open', handN: near > .5 ? [lerp(38, 26, fall), lerp(-98, -40, fall)] : null }); act('madri', 8500, 704, { dir: -1, sad: fall, kneel: fall, handN: near > .5 ? [38, -96 + fall*30] : null, nod: fall*.2 }); });
    if(lights > 0) for(const [i, x] of [[0, 8425], [1, 8495]]){ const q = seg(k, 2.1 + i*.15, 3); spark(x + Math.sin(q*6 + i)*20, 640 - q*420, 9, Math.min(1, lights*2), t); } },
  over(k, t){ fallers(t, 'petals', 1); },
  cards: [{ text: 'Years later, on the loveliest day of spring, Pandu walked in the woods with Madri.' }, { text: 'He forgot the curse and took her in his arms. His heart stopped.' }, { text: 'Madri gave her twins into Kunti’s care and followed him into death.' }] });

/* ---------- 13. home ---------- */
scene({ light: ['dusk', 'gold'], lightBy: 1, cam: [[.2, 4900, 420, 1900], [.8, 4160, 480, 1250], [1.6, 3680, 480, 1200], [2.4, 3440, 480, 1150], [3, 3400, 500, 1000], [5, 3400, 330, 1900]], season: G,
  bank(k, t){ const m = walkTo(k, 0, 2, 4700, 3560); act('kunti', m.x + 20, 704, { ...m, dir: -1, sad: .4, veil: '#5A8ED0' }); KIDS.forEach(([n], j) => act(n, m.x - 60 - j*36, 706 + (j % 2)*4, { ...m, s: j === 1 ? .74 : .68 - j*.015, kid: .45, dir: -1, ph: m.ph*1.6 + j, crown: 'knot', quiver: false })); for(let i=0;i<3;i++) act('sage', m.x + 110 + i*70, 704, { ...m, dir: -1, ph: m.ph + i, scarf: ['#F2A34E', '#E9C08A', '#D9905A'][i] });
    cousins(3230, 700, t); act('bhishma', 3370, 664, { handN: k > 2 ? [38, -96] : null }); act('dhrita', 3290, 662, {}); act('gandhari', 3215, 662, {}); if(k > .5) act('duryo', 3345, 706, { s: .74, kid: .4, crown: 'prince', stache: false, mad: k > 2.5 ? 1 : .3, handN: k > 2.5 ? [12, -76] : null }); },
  cards: [{ text: 'The forest sages took Kunti and the five boys home to Hastinapura.' }, { text: 'Bhishma met them at the gate, with the blind king and a hundred cousins.' }, { text: 'Five brothers, a hundred cousins, one palace. And only one of them could be king.' }, { wait: 2.2 }] });

PARTS.push({ title: 'The blind prince and the pale prince', scenes: S });
}
