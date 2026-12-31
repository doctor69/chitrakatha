/* The sounds of Richness, one entry per scene: a warm room by the sea with a guitar, and the court of heaven. See ../shared/sound.js. */
Sound.score('richness', [
  { music: 0, sea: .3 },
  { music: 0, sea: .35, birds: .2, guitar: .8 },
  { music: 0, sea: k => .35 + .35*k, birds: .3, guitar: k => .8 - .5*k },
  { mood: 'heaven', wind: .4, air: .9 },
  { mood: 'heaven', air: .8, at: [[.4, 'chime', 2], [.6, 'coins']] },
  { mood: 'love', wind: .25, at: [[.1, 'coins'], [.3, 'coins'], [.5, 'chime', 4]] },
  { mood: 'tense', wind: .45, at: [[.3, 'gong'], [.65, 'gong']] },
  { mood: 'heaven', air: .8, at: [[.3, 'chime', 3], [.5, 'flowers']] },
  { mood: 'calm', birds: .7, wind: .2, at: [[.4, 'chime', 5]] },
  { mood: 'sorrow', wind: .3, crickets: .4, fire: k => k > .1 && k < .6 ? .7 : 0 },
  { music: 0, sea: .55, birds: .2, guitar: .7 },
  { music: 0, sea: k => .4 + .4*k, birds: .4, guitar: k => .7 - .3*k },
], true);
