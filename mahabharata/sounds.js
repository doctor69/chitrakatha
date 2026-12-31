/* The sounds of each part, one entry per scene, in order. A part with no list here shows no sound buttons. See ../shared/sound.js. */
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
}
