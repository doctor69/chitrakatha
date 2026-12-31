/* The sounds of the Mahabharata. The first list is written by hand for one part. Every other part, new ones too, is listened to as it is drawn:
   the light, the place, the animals, fires, horses and armies in the picture, and the words on the cards, choose its sounds and its music. See ../shared/sound.js. */
{
const between = (a, b, v = 1, soft = .06) => k => v*Math.min(clamp((k - a)/soft + (a <= 0 ? 1 : 0)), clamp((b - k)/soft)); // on from a to b
const river = { river: .55, birds: .45, wind: .12 };
const son = (n, o = {}) => ({ ...river, mood: 'sorrow', birds: .15, at: [[.4, 'splash'], [.88, 'chime', n]], ...o });

Sound.score('The river and the vow', [
  /* the heavens */            { mood: 'heaven', air: 1, wind: .3, at: [[.67, 'gong']] },
  /* they fall to the river */ { mood: 'heaven', air: k => 1 - seg(k, .3, .6), river: k => .6*seg(k, .3, .5), birds: k => .3*seg(k, .6, .9), at: [[.03, 'fall'], [.5, 'rise']] },
  /* the king sees her */      { ...river, mood: 'love', birds: .8, at: [[.3, 'rise']] },
  /* the bargain */            { ...river, mood: 'love', birds: .6, at: [[.62, 'chime', 0]] },
  /* happy years */            { mood: 'love', birds: 1, wind: .2, river: k => .5 - .25*seg(k, .3, .6) },
  /* the first son */          son(0, { at: [[.42, 'splash'], [.6, 'gong'], [.9, 'chime', 0]] }),
  /* the second */             son(1),
  /* the third, in the rain */ son(2, { birds: 0, rain: between(.05, 1, .8, .2) }),
  /* the fourth, autumn */     son(3, { wind: .5 }),
  /* the fifth, snow */        son(4, { birds: 0, wind: .7, river: .3 }),
  /* the sixth, spring */      son(5, { birds: .4 }),
  /* the seventh */            son(6),
  /* the eighth */             { mood: 'tense', river: .5, wind: .3, at: [[.48, 'gong']] },
  /* who she is */             { mood: 'sorrow', river: k => .5 + .3*seg(k, .78, .95), air: between(.22, .62, .6, .1), crickets: k => .6*seg(k, .6, .9), at: [[.1, 'rise'], [.27, 'chime', 4], [.3, 'chime', 6], [.8, 'sink']] },
  /* the river runs dry */     { mood: 'calm', birds: .6, wind: .3, river: .12, arrows: between(.42, .84, .9, .12) },
  /* she gives him back */     { mood: 'calm', birds: .6, wind: .1, river: k => .2 + .5*seg(k, .62, .8), at: [[.06, 'rise'], [.64, 'splash'], [.78, 'sink']] },
  /* the scent on the Yamuna */{ ...river, mood: 'love', birds: .8, river: .5, oar: k => .8*seg(k, .3, .6) },
  /* the chief's price */      { ...river, mood: 'calm', birds: .4, oar: .4, at: [[.6, 'gong']] },
  /* a silent king */          { mood: 'sorrow', wind: .35, crickets: k => .8*seg(k, .2, .7) },
  /* the vow */                { mood: 'tense', music: k => 1 - .8*bell(k, .5, .72, .2), river: .3, birds: k => .4*(1 - seg(k, .1, .35)) + .7*seg(k, .74, .82), hooves: between(0, .12), wheels: between(0, .13, .8), storm: between(.4, .72, 1, .12), at: [[.38, 'thunder'], [.47, 'drum', .5], [.5, 'drum', .6], [.52, 'thunder'], [.6, 'drum', .7], [.655, 'thunder'], [.695, 'conch'], [.7, 'voices'], [.72, 'flowers'], [.8, 'flowers']] },
  /* home, and the gift */     { mood: 'calm', birds: k => .5*(1 - seg(k, .4, .7)), hooves: between(0, .16, .7), wheels: between(0, .17, .5), wind: .2, crickets: k => .9*seg(k, .4, .8), at: [[.38, 'chime', 3], [.62, 'gong'], [.72, 'chime', 6]] },
]);

/* ---------- every other part ---------- */
const WORDS = {
  sorrow: /\b(wept|weep\w*|cried|crying|tears?|dead|died|dies|dying|death|killed|slain|grief|sad|sorrow\w*|mourn\w*|ashes|funeral|lost|alone|lonely|farewell|goodbye|orphan\w*|widow\w*|buried|poor|sick|old age)\b/gi,
  tense: /\b(war|wars|fight\w*|fought|battle\w*|arrows?|angry|anger|rage|furious|curse[ds]?|afraid|fear\w*|enem\w+|kill|demons?|attack\w*|blood|traps?|burn\w*|poison\w*|hate[ds]?|storm\w*|struck|revenge|threw|club|sword|danger\w*|screamed|roared|terrible)\b/gi,
  love: /\b(love[ds]?|loving|wedding|married|marry|bride\w*|beautiful|happy|happiness|laugh\w*|danc\w+|sang|songs?|kiss\w*|flowers?|joy\w*|feast\w*|play\w*|smil\w+|born|child\w*|friends?|garlands?)\b/gi,
};
const moodOf = q => { const text = q.cards.map(d => `${d.voice || ''} ${d.text || ''}`).join(' '), n = m => (text.match(WORDS[m]) || []).length, L = q.light || [], has = l => L.includes(l);
  const v = { calm: 1.6, love: n('love')*1.1 + (has('spring') ? 1 : 0), sorrow: n('sorrow') + (has('night') || has('dusk') ? .4 : 0), tense: n('tense') + (has('storm') || has('ember') ? 1.2 : 0), heaven: L[0] === 'heaven' ? 3 : 0 };
  return Object.keys(v).reduce((a, m) => v[m] > v[a] ? m : a, 'calm'); };
/* the animals and fires of people.js, stage.js and the rest say that they are there, if they can be seen */
const inView = x => { const m = c.getTransform(), p = (m.a*x + m.c*650 + m.e)/DPR; return p > -40 && p < W + 40; };
const LISTEN = { fire: ['fire', a => a[5] ?? 1], horse: ['hooves', a => a[5] ? 0 : 1], cow: ['cow'], elephant: ['elephant'], snake: ['snake'], cat: ['cat'], egret: ['birds'], bird: ['birds'], garuda: ['wings'], flock: null };
const wire = () => { for(const n in LISTEN){ const fn = window[n], L = LISTEN[n]; if(!L || typeof fn !== 'function' || fn.heard) continue; window[n] = function(...a){ if(c.getTransform && c.canvas === cv){ const v = L[1] ? L[1](a) : 1; if(v > .05 && inView(a[0])) Sound.hear(L[0], v); } return fn.apply(this, a); }; window[n].heard = true; }
  const f0 = window.fallers; if(!f0.heard){ window.fallers = (t, kind, a) => { if(kind === 'rain') Sound.hear('rain', a); if(kind === 'snow') Sound.hear('snow', a); f0(t, kind, a); }; window.fallers.heard = true; } };
let wired = '';
Sound.auto((f, h) => { if(f.part !== wired){ wire(); wired = f.part; } // a book's own files bring more animals
  const q = f.q, k = f.k, near = (x, a, b) => 1 - clamp((Math.abs(cam.x - x) - a)/b), sun = lightNow[7], night = lightNow[8], fighting = h.army && f.book < 10, own = q.mood ||= moodOf(q), mood = fighting && (own === 'love' || own === 'calm') ? 'tense' : own; // from Book 10 on, the field of the armies is only remembered
  const L = q.lightFn ? q.lightFn(k) : [...q.light, ease(clamp(k/(q.lightBy || 1)))], light = n => (L[0] === n ? 1 - L[2] : 0) + (L[1] === n ? L[2] : 0);
  const high = cam.y < -900 ? 1 : 0, hall = q.floor ? q.floor(k) : 0, sea = typeof SEA === 'number' ? near(SEA, 1000, 700) : 0, deep = typeof NAGA === 'number' ? near(NAGA, 500, 600) : 0, out = (1 - high)*(1 - deep);
  const war = fighting && !high ? (night > .5 ? .25 : mood === 'sorrow' ? .4 : .8) : 0, rain = Math.max(h.rain || 0, light('rain')*.7), dark = Math.max(night, light('dusk')*.6), quiet = 1 - war*.9;
  const water = out*(1 - hall)*(1 - sea)*(1 - (q.dry ? q.dry(k) : 0)*.8);
  return { mood, music: .95 - war*.25, air: Math.max(high*.85, deep*.7), sea: sea*.5*out, river: water*.38*quiet + deep*.2,
    birds: out*quiet*(1 - rain)*Math.max(0, sun - .3)*(hall ? .3 : .75)*(light('winter') ? .4 : 1) + (h.birds ? .25 : 0), crickets: out*quiet*dark*(hall ? .4 : .85)*(1 - rain),
    wind: high*.22 + out*(.08 + light('winter')*.4 + light('autumn')*.3 + light('storm')*.35 + (h.snow || 0)*.3), rain: rain*out, storm: light('storm')*.45*out, thunder: light('storm') > .6 && out ? .5 : 0,
    fire: (h.fire || 0)*.45, hooves: (h.hooves || 0)*.6*(high ? .5 : 1), wheels: (h.hooves || 0)*.35, arrows: (h.arrows || 0)*.55, battle: war, cow: h.cow || 0, elephant: h.elephant || 0, snake: h.snake || 0, cat: h.cat || 0 }; });
}
