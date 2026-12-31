/* The sounds of the Gita, one entry per scene. See ../shared/sound.js. */
{
const up = (a, b, v = 1) => k => v*Math.max(0, Math.min(1, (k - a)/(b - a))); // grows from a to b
Sound.score('gita', [
  /* the palace at night */   { mood: 'calm', crickets: .7, fire: .15, at: [[.55, 'chime', 2]] },
  /* conches at dawn */       { mood: 'tense', music: .5, battle: .5, wind: .2, at: [[.08, 'conch'], [.45, 'conch'], [.75, 'drum', .6]] },
  /* the chariot */           { mood: 'tense', music: .5, battle: .4, hooves: .8, wheels: .6 },
  /* Arjuna sees them */      { mood: 'sorrow', battle: k => .4*(1 - k), wind: .25, at: [[.5, 'gong']] },
  /* he kneels and asks */    { mood: 'sorrow', wind: .3 },
  /* the self */              { mood: 'heaven', air: .7, fire: k => k > .5 && k < .7 ? .5 : 0, rain: k => k > .68 && k < .82 ? .5 : 0, wind: k => k > .8 ? .7 : .1 },
  /* the archer */            { mood: 'calm', wind: .3, at: [[.5, 'chime', 1]] },
  /* the wheel */             { mood: 'calm', air: .4, wheels: .4 },
  /* age after age */         { mood: 'heaven', air: .6, storm: k => k < .45 ? .4 : 0, at: [[.2, 'gong'], [.55, 'conch'], [.6, 'flowers']] },
  /* the lotus leaf */        { mood: 'calm', river: .5, birds: .5, at: [[.3, 'splash'], [.6, 'splash']] },
  /* the still lamp */        { mood: 'heaven', music: .7, wind: k => .6 - .4*k, fire: .15, crickets: .3 },
  /* pearls on a thread */    { mood: 'heaven', air: .9, at: [[.15, 'chime', 0], [.3, 'chime', 1], [.45, 'chime', 2], [.6, 'chime', 3]] },
  /* om */                    { mood: 'heaven', air: 1, at: [[.35, 'voices']] },
  /* leaf, flower, water */   { mood: 'love', birds: .5, river: .3, at: [[.4, 'chime', 3], [.6, 'splash']] },
  /* ocean, mountain, tree */ { mood: 'heaven', sea: k => .7 - .5*k, wind: .3, birds: up(.6, .9, .6) },
  /* the universal form */    { mood: 'tense', air: .8, storm: up(.35, .7, .5), battle: up(.5, .8, .4), at: [[.1, 'gong'], [.3, 'voices'], [.5, 'thunder'], [.6, 'conch'], [.72, 'voices'], [.86, 'thunder']] },
  /* devotion */              { mood: 'love', river: .4, birds: .4, at: [[.5, 'chime', 4], [.7, 'flowers']] },
  /* the field */             { mood: 'calm', birds: .4, wind: .3 },
  /* three strands */         { mood: 'heaven', air: .7, at: [[.7, 'fall']] },
  /* the tree of the world */ { mood: 'heaven', wind: .4, air: .4 },
  /* two paths */             { mood: 'tense', wind: .5, music: .8 },
  /* three flames */          { mood: 'heaven', fire: .4, crickets: .3, at: [[.62, 'voices']] },
  /* surrender; he rises */   { mood: 'heaven', wind: .2, battle: up(.75, .95, .6), at: [[.35, 'flowers'], [.72, 'conch'], [.85, 'drum', .7]] },
  /* the palace again */      { mood: 'calm', crickets: .7, fire: .15, at: [[.85, 'gong']] },
], true);
}
