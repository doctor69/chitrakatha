/* What each scene sounds like, one line a scene, in the order of film.js. k counts in cards. See shared/sound.js for the words used here. */
Sound.score('phantom', [
  { band: 'waltz', music: .8, hooves: .5, crowd: .25, at: [[.5, 'whistle'], [.9, 'gong']] }, // 1 the Opera
  { band: 'mystery', music: .6, air: .6, at: [[.2, 'tap', 6], [.65, 'drum', .5]] }, // 2 the cellars
  { band: 'waltz', music: .8, crowd: .6, at: [[.3, 'laugh', 230], [1.2, 'laugh', 170], [1.5, 'brush']] }, // 3 the great stairs
  { band: 'waltz', music: k => k < .8 ? .4 : .9, crowd: k => k < .8 ? .6 : .1, at: [[.3, 'chime', 7], [.75, 'brush'], [1.5, 'tap', 9]] }, // 4 the ballet
  { band: 'lull', music: .7, at: [[.3, 'tap', 4], [1.3, 'chime', 4], [2.6, 'tap', 3]] }, // 5 when can we be married
  { band: 'reel', music: .6, at: [[.2, 'coins'], [1.3, 'pop'], [2.3, 'laugh', 130], [2.8, 'tap', 5]] }, // 6 the house is sold
  { band: 'mystery', music: .6, air: .4, at: [[.3, 'clank', .6], [.6, 'clank', .6], [1.1, 'drum', .6], [1.4, 'brush'], [2.02, 'gong'], [2.25, 'laugh', 260]] }, // 7 the shadow
  { band: 'chase', music: .6, at: [[.1, 'tap', 5], [.4, 'squeak', 9], [1.05, 'brush'], [2.15, 'laugh', 150], [2.4, 'laugh', 180], [2.7, 'splat']] }, // 8 Carlotta
  { band: 'mystery', music: .6, air: .4, at: [[.3, 'squeak', 11], [1.2, 'laugh', 250], [2.1, 'tap', 9], [3.2, 'drum', .5], [4.4, 'drum', .4]] }, // 9 what does he look like
  { band: 'lull', music: .6, at: [[.6, 'voices'], [1.4, 'rise'], [2.4, 'chime', 2], [3.3, 'flowers']] }, // 10 the voice in the wall
  { band: 'chase', music: .7, air: .4, at: [[.55, 'tap', 10], [1.05, 'clank'], [1.12, 'boom'], [1.5, 'laugh', 130], [1.7, 'laugh', 170], [1.85, 'laugh', 150]] }, // 11 the trapdoor
  { band: 'lull', music: .8, birds: .7, wind: .15, at: [[.5, 'chime', 2], [2.4, 'chime', 7], [4.6, 'tap', 5]] }, // 12 the garden
  { band: 'waltz', music: .7, crowd: .2, at: [[.3, 'chime', 9], [1.3, 'laugh', 130]] }, // 13 Christine sings
  { band: 'mystery', music: .6, at: [[.4, 'tap', 3], [1.85, 'squeak', 4], [2.15, 'drum', .7], [2.74, 'boom'], [3.1, 'tap', 3], [3.4, 'tap', 3], [3.82, 'squeak', 4], [4.2, 'gong']] }, // 14 Box Five
  { band: 'stars', music: 1, crowd: k => k > 1.9 ? .8 : 0, at: [[.5, 'rise'], [.95, 'voices'], [2, 'cheer'], [2.2, 'flowers'], [2.5, 'cheer', .8], [2.72, 'brush']] }, // 15 her voice has wings
  { band: 'lull', music: .7, at: [[.6, 'tap', 5], [1.1, 'chime', 1], [2.2, 'chime', 5]] }, // 16 who are you
  { band: 'mystery', music: .7, at: [[.2, 'tap', 6], [1, 'voices'], [3.05, 'tap', 8], [3.5, 'tap', 9], [3.75, 'gong']] }, // 17 a voice in the room
  { band: 'crypt', music: .7, air: .5, at: [[.2, 'squeak', 3], [.7, 'tap', 9], [1.2, 'tap', 9], [1.6, 'gong'], [3.2, 'drum', .7]] }, // 18 poor Joseph
  { band: 'chase', music: .6, at: [[.2, 'brush'], [1.2, 'squeak', 10], [2.05, 'pop'], [2.4, 'brush']] }, // 19 another letter
  { band: 'mystery', music: .6, at: [[.3, 'tap', 4], [1.3, 'drum', .5], [2.4, 'gong']] }, // 20 the police
  { band: 'waltz', music: .8, crowd: .3, at: [[.3, 'chime', 9], [1.5, 'laugh', 130]] }, // 21 Carlotta sings
  { band: 'lull', music: .7, at: [[.3, 'brush'], [.55, 'tap', 5], [1.4, 'chime', 0]] }, // 22 the card
  { band: 'crypt', music: k => k < 2 ? .9 : .5, crowd: k => k > 2 ? .9 : .3, wind: k => k > 1 && k < 2 ? .3 : 0, at: [[.15, 'buzz'], [.5, 'buzz'], [.9, 'gong'], [1.1, 'laugh', 120], [1.5, 'squeak', 8], [1.8, 'squeak', 10], [2.05, 'clank'], [2.1, 'whistle'], [2.4, 'boom'], [2.42, 'clang'], [2.46, 'chime', 7], [2.5, 'chime', 11], [2.55, 'cheer', .7]] }, // 23 the chandelier
  { band: 'chase', music: .9, crowd: .9, at: [[.2, 'tap', 10], [.5, 'cheer', .5], [.7, 'tap', 10]] }, // 24 everybody runs
  { band: 'chase', music: .6, crowd: k => k < .5 ? .5 : .1, at: [[.3, 'tap', 9], [.75, 'brush']] }, // 25 behind the curtain
  { band: 'mystery', music: .7, at: [[1, 'voices'], [2.1, 'squeak', 4], [2.3, 'rise'], [2.78, 'clank'], [2.9, 'tap', 9]] }, // 26 through the mirror
  { band: 'crypt', music: .7, air: .5, fire: .3, at: [[.6, 'drum', .6], [.85, 'gong'], [1.3, 'laugh', 290], [2.4, 'chime', 1]] }, // 27 my master
  { band: 'crypt', music: .7, air: .5, hooves: k => k > .9 ? .5 : 0, at: [[.2, 'tap', 8], [.8, 'steam'], [1.6, 'drum', .4], [2.5, 'drum', .4]] }, // 28 down and down
  { band: 'crypt', music: .6, river: .5, sea: .25, air: .4, at: [[.4, 'splash'], [.8, 'squeak', 5], [1.3, 'splash'], [1.85, 'clank']] }, // 29 the black lake
  { band: 'lull', music: .6, fire: .4, at: [[1.3, 'drum', .4], [2.4, 'chime', 2]] }, // 30 because I love you
  { band: 'crypt', music: .8, fire: .3, at: [[.2, 'tap', 7], [.45, 'gong'], [2.3, 'drum', .6], [3.3, 'voices'], [3.8, 'brush']] }, // 31 once I was called Erik
  { band: 'lull', music: .6, fire: .3, at: [[.5, 'brush'], [.75, 'tap', 5]] }, // 32 the boat bed
  { band: 'chase', music: .6, crowd: k => k < .6 ? .7 : 0, birds: k => k < .6 ? .4 : 0, hooves: k => k < .6 ? .3 : 0, at: [[.1, 'whistle'], [.3, 'voices'], [1.5, 'boom'], [2.7, 'tap', 7]] }, // 33 the newspapers
  { band: 'lull', music: .7, fire: .2, at: [[.3, 'chime', 3], [1.3, 'chime', 8], [2.1, 'brush']] }, // 34 she wakes
  { band: 'organ', music: .9, fire: .2, at: [[.3, 'tap', 5], [2.3, 'tap', 2], [2.7, 'rise']] }, // 35 the music
  { band: 'crypt', music: k => k < .8 ? .2 : .8, fire: .3, at: [[.01, 'clang'], [.05, 'gong'], [.2, 'thunder'], [.45, 'tap', 3], [1.2, 'drum', .8], [3.2, 'drum', .4], [4.3, 'thunder'], [4.5, 'gong']] }, // 36 the mask
  { band: 'lull', music: .7, at: [[.3, 'gong'], [1.05, 'brush']] }, // 37 a letter
  { band: 'waltz', music: 1, crowd: .8, at: [[.1, 'tada'], [.3, 'laugh', 230], [.5, 'pop'], [.8, 'laugh', 160], [1.2, 'pop'], [1.6, 'chime', 4]] }, // 38 the masked ball
  { band: 'organ', music: .8, crowd: k => k < .3 ? .6 : .1, at: [[.05, 'gong'], [.35, 'drum', .9], [.6, 'drum', .9], [.85, 'drum', .9], [1.05, 'drum', .9], [1.5, 'laugh', 110], [2.3, 'drum', .5]] }, // 39 the red figure
  { band: 'chase', music: .7, at: [[.15, 'tap', 10], [.45, 'tap', 10], [.7, 'tap', 10]] }, // 40 up the stairs
  { band: 'lull', music: .7, wind: .5, at: [[.5, 'brush'], [1.3, 'chime', 1], [3.2, 'chime', 6], [4.05, 'gong'], [4.15, 'thunder']] }, // 41 the roof
  { band: 'chase', music: .6, at: [[.1, 'tap', 9], [.7, 'tap', 9]] }, // 42 not this way
  { band: 'chase', music: .9, crowd: .7, at: [[.1, 'drum', .9], [.3, 'laugh', 110], [.5, 'pop'], [.6, 'whistle'], [.75, 'splat']] }, // 43 down again
  { band: 'mystery', music: .6, at: [[.3, 'brush'], [1.2, 'gong']] }, // 44 old papers
  { band: 'march', music: .5, hooves: k => k < .45 ? .9 : 0, wheels: k => k < .45 ? .7 : 0, crickets: .2, at: [[.02, 'gong'], [.45, 'steam']] }, // 45 the carriage
  { band: 'waltz', music: .8, crowd: .1, at: [[.4, 'tap', 10], [.8, 'chime', 7]] }, // 46 the dancers
  { band: 'mystery', music: .7, fire: .4, at: [[.28, 'thunder'], [.34, 'pop'], [.6, 'laugh', 110]] }, // 47 old Faust
  { band: 'lull', music: .6, at: [[.3, 'drum', .4], [1.4, 'chime', 3]] }, // 48 he knows everything
  { band: 'mystery', music: .6, at: [[.45, 'tap', 5], [1, 'squeak', 5], [1.15, 'splash'], [1.25, 'pop'], [1.5, 'fall'], [1.75, 'buzz']] }, // 49 the lamp room
  { band: 'lull', music: k => k > 1 && k < 1.7 ? 0 : .8, crowd: k => k > 1.1 ? .8 : .1, wind: k => k > 1 && k < 1.7 ? .5 : 0, at: [[.3, 'chime', 9], [1, 'clank'], [1.06, 'gong'], [1.3, 'laugh', 290], [1.75, 'cheer', .6]] }, // 50 darkness
  { band: 'mystery', music: .7, crowd: k => k < .5 ? .5 : .1, at: [[.1, 'tap', 9], [.5, 'tap', 8], [2.2, 'drum', .5], [3.15, 'clank'], [3.3, 'squeak', 4], [3.6, 'tap', 6]] }, // 51 the man in the cap
  { band: 'mystery', music: .6, air: .5, fire: .3, at: [[.2, 'tap', 6], [.6, 'whistle']] }, // 52 one hand up
  { band: 'crypt', music: .7, air: .5, at: [[.2, 'tap', 8], [.55, 'drum', .5], [.8, 'drum', .5], [1.15, 'squeak', 3], [1.65, 'whistle'], [1.9, 'boom']] }, // 53 the third cellar
  { band: 'mystery', music: .6, air: .5, fire: .4, at: [[.2, 'squeak', 10], [.4, 'squeak', 12], [.6, 'squeak', 9], [1.1, 'gong'], [1.4, 'squeak', 11], [1.7, 'squeak', 10]] }, // 54 the burning face
  { band: 'crypt', music: .8, fire: .3, at: [[.1, 'thunder'], [.6, 'drum', .7], [1.1, 'gong'], [1.6, 'drum', .8]] }, // 55 you lied to me
  { band: 'mystery', music: .6, air: .5, at: [[.08, 'whistle'], [.27, 'boom'], [.39, 'boom'], [1.3, 'chime', 11]] }, // 56 the room of mirrors
  { band: 'crypt', music: .6, river: .5, air: .4, at: [[.3, 'howl'], [1.1, 'buzz'], [1.3, 'buzz'], [1.9, 'splash'], [2.3, 'sink'], [3.2, 'squeak', 5], [3.3, 'splash'], [3.4, 'splash'], [3.7, 'gong']] }, // 57 Philippe
  { band: 'chase', music: .5, air: .4, at: [[.2, 'tap', 5], [1.2, 'tap', 8], [2.3, 'tap', 6], [3.05, 'splash'], [3.3, 'gong']] }, // 58 through the wall
  { band: 'march', music: .6, crowd: .9, fire: .6, at: [[.3, 'cheer'], [1.2, 'cheer'], [1.6, 'cheer'], [1.8, 'tap', 10]] }, // 59 Simon's people
  { band: 'organ', music: k => k < .85 ? .9 : 0, fire: .3, at: [[.35, 'tap', 3], [.55, 'chime', 11], [.86, 'clank'], [1.1, 'gong']] }, // 60 the keys
  { band: 'crypt', music: .7, fire: k => lerp(.1, .8, Math.min(1, k)), wind: .2, at: [[.3, 'clank'], [.5, 'rise'], [2.1, 'laugh', 120], [3.3, 'brush'], [3.6, 'clang', .6]] }, // 61 the false sun
  { band: 'organ', music: k => k > 1.8 ? .8 : .2, air: .5, at: [[.1, 'boom'], [.6, 'tap', 3], [1.05, 'gong'], [1.2, 'thunder'], [2.3, 'laugh', 110]] }, // 62 gunpowder
  { band: 'crypt', music: .8, fire: .3, crowd: k => k > 3 ? .4 : 0, at: [[.2, 'drum', .7], [1.2, 'squeak', 8], [2.2, 'buzz'], [2.5, 'thunder'], [3.4, 'drum', .9], [3.8, 'clank']] }, // 63 the scorpion and the grasshopper
  { band: 'chase', music: .8, river: 1, sea: .6, at: [[.15, 'splash'], [.4, 'splash'], [.7, 'splash'], [1.3, 'splash']] }, // 64 the flood
  { band: 'lull', music: .7, river: .4, at: [[.1, 'clank'], [.35, 'splash'], [.6, 'splash'], [1.2, 'buzz'], [1.5, 'buzz']] }, // 65 he keeps his word
  { band: 'chase', music: .9, crowd: .9, fire: .6, river: k => k < 1 ? .7 : 0, at: [[.2, 'splash'], [.5, 'cheer'], [.75, 'splash'], [1.2, 'tap', 10], [1.6, 'cheer', .8]] }, // 66 the crowd
  { band: 'chase', music: 1, hooves: k => k > .5 ? 1 : .2, wheels: k => k > .5 ? .9 : 0, crowd: k => k > .9 ? .6 : 0, at: [[.38, 'laugh', 290], [.5, 'splat'], [.58, 'whistle'], [1.3, 'cheer', .6]] }, // 67 the wild carriage
  { band: 'chase', music: 1, hooves: .9, wheels: k => k < 1.1 ? .9 : 0, crowd: .5, at: [[.55, 'splat'], [1.1, 'boom'], [1.15, 'clang'], [1.5, 'gong']] }, // 68 the corner
  { band: 'organ', music: k => k < 2 ? .6 : k < 3 ? .8 : .3, river: k => k > 2.8 ? .7 : .3, crowd: k => k < 3.1 ? .6 : 0, fire: k => k < 3.1 ? .4 : 0, at: [[1.05, 'drum', .9], [1.2, 'cheer', .5], [2.2, 'laugh', 110], [2.5, 'laugh', 100], [3.1, 'cheer', .6], [3.33, 'splash'], [3.5, 'sink'], [3.9, 'gong']] }, // 69 the river
  { band: 'stars', music: .9, birds: .7, river: .2, at: [[.3, 'chime', 4], [1.1, 'tada']] }, // 70 among the roses
], true);
