/* What each of the 14 scenes sounds like. k counts in cards, as in film.js. See shared/sound.js for the words used here. */
Sound.score('train', [
  { band: 'mystery', music: k => k < 1 ? .9 : .6, crickets: .25, train: k => k > 3.1 && k < 4 ? .8*(4.1 - k) : k > 6.4 ? k - 6.2 : 0, at: [[.1, 'tap', 8], [.75, 'tap', 6], [1.3, 'tap', 9], [1.72, 'drum', .6], [2.05, 'clank'], [3.12, 'toot'], [3.85, 'steam'], [6.35, 'toot', .8]] },
  { band: 'mystery', music: .7, crickets: .2, train: k => k < .75 ? .8 - k : k > 2.5 ? (k - 2.4) : 0, river: k => k > .95 && k < 2.15 ? .9 : 0, at: [[.7, 'steam'], [1.02, 'splash'], [2.45, 'toot']] },
  { band: 'mystery', music: k => k > 3 && k < 4.4 ? .3 : .7, train: .55, fire: k => k > 4.15 && k < 4.5 ? .9 : k > 4.6 && k < 5.4 ? .3 : 0, at: [[.72, 'drum', .5], [2.1, 'clank'], [2.56, 'chime', 7], [3.03, 'drum', .8], [3.18, 'gun'], [3.32, 'gun'], [3.42, 'gun'], [3.5, 'gun'], [3.68, 'gun'], [4.5, 'boom'], [5.35, 'brush']] },
  { band: 'chase', music: .8, wind: .3, train: k => k < 3.2 ? .95 : Math.max(0, .95 - (k - 3.2)*1.3), at: [[.3, 'toot', .7], [.95, 'clank'], [1.2, 'clank'], [1.45, 'clank'], [1.7, 'clank'], [1.78, 'drum', .7], [2.3, 'whistle'], [2.75, 'splat'], [3.4, 'steam'], [3.8, 'steam', .7]] },
  { band: 'mystery', music: .7, birds: .15, train: k => k > 1.15 && k < 1.85 ? .3 : 0, at: [[.15, 'clank'], [.35, 'clank'], [.6, 'clank'], [1.1, 'steam'], [1.85, 'steam', .6]] },
  { band: 'mystery', music: .7, crowd: k => k > 3.5 ? .5 : .35, at: [[.05, 'cheer', .4], [1.1, 'coins'], [1.5, 'coins'], [1.85, 'coins'], [2.55, 'gun'], [3.08, 'gun'], [3.13, 'gun'], [3.18, 'gun'], [3.27, 'gun'], [3.6, 'cheer', .35]] },
  { band: 'chase', train: k => k > .55 ? .3 + (k - .55)*1.4 : 0, at: [[.5, 'steam'], [.56, 'toot']] },
  { band: 'chase', music: .7, birds: k => k > .4 ? .4 : .1, train: k => Math.max(0, .8 - k*1.9), at: [[.35, 'steam'], [.44, 'pop']] },
  { band: 'chase', music: .7, birds: .5, river: k => k > .3 && k < 1.5 ? .7 : .2, hooves: k => k > 1.55 ? 1 : 0, at: [[.55, 'splash'], [.75, 'splash'], [.95, 'splash']] },
  { band: 'lull', music: k => k < 3 ? .8 : 0, crickets: .25, at: [[.35, 'tap', 7], [.6, 'tap', 5], [.9, 'drum', .5], [1.1, 'chime', 3], [2.12, 'brush'], [2.5, 'splash'], [2.65, 'chime', 5], [3.05, 'gong']] },
  { band: 'reel', music: k => k < 2.05 ? 1 : 0, crowd: .4, at: [[.15, 'cheer', .6], [.92, 'laugh', 130], [1.05, 'gun', .6], [1.2, 'gun', .6], [1.4, 'gun', .6], [1.6, 'gun', .6], [1.8, 'gun', .6], [1.9, 'laugh', 170], [2.03, 'boom'], [3.3, 'cheer', .7]] },
  { band: 'chase', hooves: k => k < 1.75 ? 1 : .6, wind: .2, at: [[.3, 'gun', .5], [.7, 'gun', .5], [1.1, 'gun'], [1.44, 'gun'], [1.58, 'drum', .7], [1.66, 'gun'], [1.83, 'drum', .6]] },
  { band: 'mystery', music: k => k < 1.95 ? .8 : k > 3 ? 1 : 0, birds: k => k < 1.95 ? .5 : 0, battle: k => k > 2 && k < 2.8 ? .15 : 0, at: [[.4, 'coins'], [.8, 'coins'], [2.02, 'gun'], [2.06, 'gun'], [2.12, 'gun'], [2.18, 'gun'], [2.28, 'gun'], [2.38, 'gun'], [2.47, 'gun'], [2.6, 'gun'], [2.72, 'gun', .7], [3.1, 'cheer'], [3.5, 'horn']] },
  { band: 'march', music: k => k < .5 || k > 1.6 ? 1 : 0, at: [[.55, 'drum', .5], [.75, 'drum', .6], [.95, 'drum', .7], [1.12, 'gun'], [1.13, 'boom'], [2.05, 'tada'], [2.3, 'cheer']] },
], true);
