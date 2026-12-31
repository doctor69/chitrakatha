/* What each of the 50 scenes sounds like. k counts in cards, as in film.js. See shared/sound.js for the words used here. */
Sound.score('nosferatu', [
  { band: 'waltz', music: .8, sea: .35, birds: .3, at: [[1.1, 'chime', 5], [2.5, 'chime', 7]] }, // 1
  { band: 'waltz', music: .7, birds: .35, at: [[.35, 'chime', 6], [.75, 'brush']] }, // 2
  { band: 'waltz', music: .7, birds: .2, crowd: .25, at: [[.2, 'tap', 7], [.6, 'tap', 4]] }, // 3
  { band: 'mystery', music: .7, at: [[.2, 'laugh', 190], [1.2, 'brush'], [2.75, 'laugh', 210], [3.1, 'tap', 6], [3.5, 'drum', .5]] }, // 4
  { band: 'lull', music: .8, at: [[.3, 'laugh', 140], [.7, 'brush'], [1.3, 'coins']] }, // 5
  { band: 'march', music: .7, birds: .35, hooves: k => k > 1.2 ? .9 : 0, at: [[.4, 'bark'], [1.3, 'cheer', .3]] }, // 6
  { band: 'mystery', music: .7, hooves: k => k < .9 ? .8 : 0, crowd: k => k > .9 && k < 3 ? .4 : 0, fire: k => k > .9 && k < 3 ? .4 : 0, crickets: k => k > 3 ? .5 : 0, at: [[1.4, 'tap', 3], [2.05, 'gong'], [3.15, 'howl'], [3.6, 'howl']] }, // 7
  { band: 'lull', music: .6, crickets: k => k < 1.9 ? .5 : 0, birds: k => k > 1.9 ? .6 : 0, at: [[.6, 'brush'], [1.6, 'howl'], [2.2, 'laugh', 140], [2.6, 'splat']] }, // 8
  { band: 'chase', music: .7, hooves: k => k < 1.1 ? 1 : 0, wheels: k => k < 1.1 ? .7 : 0, river: k => k > 1.9 ? .5 : 0, wind: .3, at: [[1.25, 'steam'], [2.2, 'tap', 8], [2.8, 'gong']] }, // 9
  { band: 'chase', music: .9, hooves: 1, wheels: .8, wind: .5, at: [[.15, 'whistle'], [1.05, 'thunder'], [1.6, 'howl']] }, // 10
  { band: 'crypt', music: .8, wind: .4, fire: .2, at: [[.3, 'clank'], [.5, 'drum', .7], [1.05, 'gong']] }, // 11
  { band: 'crypt', music: .7, fire: .55, at: [[.4, 'brush'], [1.03, 'gong'], [1.25, 'gong'], [1.5, 'chime', 9], [1.75, 'drum', .6], [2.1, 'rise'], [3.3, 'drum', .4]] }, // 12
  { band: 'lull', music: .7, birds: .5, hooves: k => k > 1.2 && k < 1.6 ? .8 : k > 1.82 ? .8 : 0, at: [[.4, 'chime', 4], [1.15, 'buzz']] }, // 13
  { band: 'crypt', music: .7, fire: .5, at: [[.2, 'brush'], [.5, 'drum', .4], [1.4, 'brush'], [1.75, 'coins']] }, // 14
  { band: 'crypt', music: .9, wind: .4, at: [[.3, 'brush'], [1.08, 'gong'], [1.35, 'clank'], [1.5, 'drum', .7], [2.15, 'drum', .5], [2.45, 'drum', .5], [2.75, 'drum', .5]] }, // 15
  { band: 'lull', music: .6, crickets: .5, wind: .2, at: [[.3, 'chime', 2], [.7, 'chime', 4]] }, // 16
  { band: 'crypt', music: .8, wind: .5, at: [[.1, 'voices'], [.55, 'thunder']] }, // 17
  { band: 'lull', music: .6, at: [[.4, 'tap', 3], [.8, 'chime', 4]] }, // 18
  { band: 'crypt', music: .8, air: .4, at: [[.3, 'tap', 6], [.95, 'clank'], [1.15, 'drum', .9], [1.6, 'gong']] }, // 19
  { band: 'chase', music: .7, crickets: .3, wheels: k => k > 1.4 && k < 2 ? .8 : 0, hooves: k => k > 1.4 && k < 2 ? .9 : 0, at: [[.2, 'tap', 3], [.45, 'tap', 3], [.7, 'tap', 3], [1.2, 'clank'], [2.3, 'brush'], [2.75, 'fall']] }, // 20
  { band: 'mystery', music: .6, river: .9, birds: .2, at: [[.4, 'splash'], [.7, 'squeak', 5]] }, // 21
  { band: 'lull', music: .6, birds: .3, at: [[.4, 'voices']] }, // 22
  { band: 'mystery', music: .7, sea: .5, birds: .2, at: [[.3, 'tap', 4], [1.2, 'clank'], [1.45, 'squeak', 9], [1.7, 'squeak', 7]] }, // 23
  { band: 'mystery', music: .6, at: [[.35, 'buzz'], [.6, 'pop'], [1.4, 'chime', 8], [1.7, 'chime', 5]] }, // 24
  { band: 'mystery', music: .7, at: [[.2, 'buzz'], [.5, 'buzz'], [.8, 'pop'], [1.15, 'laugh', 210], [1.6, 'laugh', 230]] }, // 25
  { band: 'lull', music: .8, sea: .6, wind: .2, at: [[.5, 'chime', 3], [1.3, 'brush']] }, // 26
  { band: 'march', music: .7, birds: .3, hooves: k => k > .4 ? .9 : 0, at: [[.35, 'tap', 5]] }, // 27
  { band: 'mystery', music: .7, sea: .7, wind: .3, at: [[.6, 'drum', .5], [.85, 'rise']] }, // 28
  { band: 'mystery', music: .7, at: [[.3, 'brush'], [.7, 'laugh', 220]] }, // 29
  { band: 'crypt', music: .8, sea: .7, wind: .5, at: [[.5, 'drum', .5], [1.4, 'splash'], [1.8, 'tap', 4], [2.12, 'clank'], [2.2, 'squeak', 10], [2.35, 'gong'], [2.78, 'whistle'], [2.93, 'splash'], [3.4, 'drum', .8]] }, // 30
  { band: 'chase', music: .9, hooves: k => k < .55 ? 1 : 0, sea: k => k > .5 ? .7 : 0, wind: .5, at: [[.6, 'thunder']] }, // 31
  { band: 'crypt', music: .7, wind: .5, crickets: .3, at: [[.3, 'voices']] }, // 32
  { band: 'crypt', music: .8, sea: .6, at: [[.4, 'gong'], [1.2, 'clank'], [1.45, 'squeak', 9], [1.75, 'squeak', 7]] }, // 33
  { band: 'mystery', music: .8, at: [[.3, 'laugh', 220], [.6, 'drum', .8], [.8, 'tap', 8]] }, // 34
  { band: 'crypt', music: .8, crickets: .3, river: k => k > 1 ? .5 : 0, at: [[.2, 'tap', 6], [.5, 'squeak', 6], [.8, 'tap', 5], [1.4, 'splash'], [1.8, 'gong']] }, // 35
  { band: 'waltz', music: .8, at: [[.2, 'clank'], [.45, 'chime', 7], [.7, 'flowers']] }, // 36
  { band: 'mystery', music: .6, sea: .5, at: [[.3, 'tap', 6], [1.3, 'brush'], [1.7, 'drum', .5]] }, // 37
  { band: 'mystery', music: .7, crowd: k => k > .9 ? .6 : .2, at: [[.5, 'brush'], [1.05, 'gong'], [1.3, 'voices'], [1.6, 'tap', 10]] }, // 38
  { band: 'mystery', music: .5, wind: .25, at: [[.15, 'drum', .8], [.25, 'drum', .8], [.35, 'drum', .8], [.5, 'drum', .8], [.6, 'drum', .8], [.7, 'drum', .8], [1.3, 'brush'], [1.5, 'brush']] }, // 39
  { band: 'lull', music: .7, at: [[.3, 'brush'], [1.4, 'drum', .6]] }, // 40
  { band: 'mystery', music: .6, wind: .3, at: [[.3, 'gong'], [.7, 'tap', 10]] }, // 41
  { band: 'chase', music: .8, crowd: k => k < 2.8 ? .7 : .4, birds: .2, at: [[.4, 'laugh', 220], [.7, 'pop'], [1.1, 'cheer', .5], [2.25, 'splat'], [2.5, 'laugh', 150], [2.85, 'cheer', .6]] }, // 42
  { band: 'crypt', music: .7, crickets: .3, at: [[.4, 'drum', .5], [.75, 'clank']] }, // 43
  { band: 'lull', music: .7, at: [[.6, 'tap', 8]] }, // 44
  { band: 'crypt', music: .9, river: k => k < .8 ? .5 : 0, wind: .3, at: [[.3, 'splash'], [1.2, 'drum', .5], [1.45, 'drum', .5], [1.7, 'drum', .6], [2.3, 'drum', .4], [2.6, 'drum', .4]] }, // 45
  { band: 'mystery', music: .8, at: [[.3, 'voices'], [.6, 'clank']] }, // 46
  { band: 'lull', music: k => k < 1 ? .35 : .8, birds: k => k > .9 ? .6 : .1, at: [[.1, 'crow'], [1.35, 'rise'], [1.7, 'chime', 9]] }, // 47
  { band: 'lull', music: .6, birds: .4, at: [[.4, 'chime', 2]] }, // 48
  { band: 'lull', music: .8, birds: .4, at: [[.5, 'chime', 4], [1.4, 'gong']] }, // 49
  { band: 'stars', music: .9, birds: .6, wind: .2, at: [[1.1, 'tada']] }, // 50
], true);
