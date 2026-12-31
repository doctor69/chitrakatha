/* The sounds of Dust, one entry per scene. See ../shared/sound.js. */
Sound.score('dust', [
  { mood: 'heaven', wind: .7, air: .4, at: [[.3, 'chime', 2]] },
  { mood: 'calm', wind: .3, birds: .6 },
  { mood: 'heaven', wind: .7, air: .4, at: [[.55, 'coins']] },
  { mood: 'calm', wind: .3, birds: .7, at: [[.12, 'coins']] },
  { mood: 'heaven', wind: .5, birds: .2, air: k => .4*Math.max(0, k*2 - 1) },
  { mood: 'love', river: .45, birds: .5 },
  { mood: 'calm', birds: .8, wind: .15, at: [[.1, 'coins']] },
  { mood: 'love', birds: .8, wind: .15 },
  { mood: 'love', birds: .8, wind: .15 },
  { mood: 'heaven', birds: .5, river: .4, at: [[.6, 'chime', 4], [.75, 'chime', 6]] },
], true);
