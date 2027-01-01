/* What each of the 30 scenes sounds like. k counts in cards, as in film.js. See shared/sound.js for the words used here. */
Sound.score('harishchandra', [
  { mood: 'merry', music: .8, birds: .5, at: [[1.1, 'conch'], [2.1, 'chime', 4]] }, // 1
  { mood: 'merry', music: .8, birds: .4, at: [[.91, 'whistle'], [1.18, 'splat'], [1.3, 'cheer', .3]] }, // 2
  { mood: 'merry', music: .7, birds: .3, crowd: k => k < 1 ? .4 : .2, at: [[1.2, 'chime', 5], [1.65, 'conch'], [1.9, 'drum', .7]] }, // 3
  { mood: 'merry', music: .7, river: .4, birds: .3, crowd: .3, at: [[.1, 'drum', .8], [.25, 'drum', .8], [.4, 'drum', .8], [.55, 'drum', .8], [.7, 'drum', .8], [.85, 'drum', .8]] }, // 4
  { mood: 'tense', music: .6, wind: .4, crowd: k => k < .95 ? .5 : 0, at: [[.15, 'drum', .8], [.35, 'drum', .8], [.55, 'drum', .8], [.75, 'drum', .8], [1.55, 'voices']] }, // 5
  { mood: 'tense', music: .6, birds: .3, wind: .2, at: [[.2, 'voices'], [.7, 'voices']] }, // 6
  { mood: 'tense', music: .7, fire: .7, at: [[.45, 'rise'], [.7, 'voices'], [1.3, 'voices'], [1.6, 'gong']] }, // 7
  { mood: 'tense', music: .7, fire: k => k < 1.02 ? .7 : 0, at: [[.1, 'drum', .7], [1, 'whistle'], [1.03, 'splash'], [1.1, 'steam'], [1.3, 'rise'], [1.6, 'chime', 9]] }, // 8
  { mood: 'sorrow', music: .7, birds: .2, at: [[.1, 'thunder'], [1.1, 'drum', .5], [3.15, 'splash'], [3.6, 'gong']] }, // 9
  { mood: 'calm', music: .7, river: .6, birds: .3, at: [[.2, 'splash'], [.4, 'splash'], [.6, 'splash'], [2.4, 'chime', 4]] }, // 10
  { mood: 'sorrow', music: .6, crowd: .2, at: [[.25, 'chime', 8], [.6, 'gong'], [1.1, 'drum', .7], [1.5, 'coins']] }, // 11
  { mood: 'sorrow', music: .9, at: [[.5, 'chime', 2]] }, // 12
  { mood: 'sorrow', music: .8, crowd: .5, wind: .2, at: [[.3, 'drum', .6], [.8, 'drum', .6], [1.4, 'conch']] }, // 13
  { mood: 'sorrow', music: .7, birds: k => k < .9 ? .3 : 0, rain: k => k > .95 ? .8 : 0, at: [[.95, 'thunder']] }, // 14
  { mood: 'calm', music: .7, river: .6, crowd: .3, birds: .2, at: [[.15, 'chime', 6], [.4, 'chime', 7], [.9, 'gong'], [1.2, 'drum', .6]] }, // 15
  { mood: 'sorrow', music: .8, crowd: .4, at: [[1.2, 'coins'], [1.5, 'drum', .5], [2.1, 'coins']] }, // 16
  { mood: 'sorrow', music: .7, river: .5, at: [[.3, 'bark'], [1.35, 'coins'], [1.6, 'gong']] }, // 17
  { mood: 'sorrow', music: .6, fire: .5, river: .3, crickets: .4, at: [[.5, 'coins'], [1.1, 'chime', 1], [1.25, 'bark'], [1.4, 'chime', 4], [1.55, 'chime', 6], [1.7, 'chime', 8], [1.92, 'gong']] }, // 18
  { mood: 'calm', music: .8, birds: .6, at: [[.2, 'splash'], [1.1, 'chime', 5], [1.6, 'chime', 7]] }, // 19
  { mood: 'tense', music: .5, birds: .4, snake: k => k < 1.2 ? .8 : 0, at: [[.8, 'drum', .6], [1.3, 'chime', 1]] }, // 20
  { mood: 'sorrow', music: .8, rain: .8, river: .4, wind: .4, at: [[.3, 'thunder'], [.72, 'thunder']] }, // 21
  { mood: 'sorrow', music: .7, rain: k => k < 3 ? .7 : .2, fire: .3, at: [[.3, 'tap', 2], [2.02, 'thunder'], [3.3, 'drum', .5]] }, // 22
  { mood: 'sorrow', music: 1, fire: .3, crickets: .5, river: .3, at: [[.4, 'chime', 1]] }, // 23
  { mood: 'tense', music: .6, crickets: .4, at: [[.3, 'drum', .5], [1.3, 'drum', .8], [1.45, 'drum', .8], [1.6, 'clank']] }, // 24
  { mood: 'tense', music: .6, crowd: .6, at: [[.2, 'drum', .6], [1.05, 'gong'], [1.6, 'drum', .7]] }, // 25
  { mood: 'sorrow', music: .9, river: .5, birds: .3, at: [[.2, 'drum', .4], [.5, 'drum', .4], [.8, 'drum', .4]] }, // 26
  { mood: 'sorrow', music: .7, river: .3, wind: .3, at: [[.4, 'clank'], [1.3, 'drum', .5], [2.2, 'chime', 2], [2.7, 'drum', .6]] }, // 27
  { mood: 'heaven', music: k => k < 1 ? 0 : 1, wind: k => k < 1 ? .4 : 0, at: [[.2, 'drum', .5], [.45, 'drum', .6], [.7, 'drum', .8], [1, 'gong'], [1.05, 'thunder'], [1.3, 'conch'], [1.5, 'flowers'], [2.5, 'chime', 9]] }, // 28
  { mood: 'heaven', music: .9, birds: .5, at: [[1.2, 'drum', .5], [1.75, 'chime', 9], [2.45, 'pop'], [2.5, 'flowers']] }, // 29
  { mood: 'merry', music: 1, crowd: .5, birds: .3, at: [[.1, 'conch'], [.3, 'cheer'], [.7, 'cheer'], [1.1, 'conch'], [1.3, 'flowers']] }, // 30
], true);
