/* What each scene sounds like, one line a scene, in the order of film.js. k counts in cards. See shared/sound.js for the words used here. */
Sound.score('general', [
  { band: 'reel', music: .9, train: k => k < 2.5 ? .6 : .1, birds: .3, at: [[.9, 'whistle'], [1.7, 'chime', 2], [2.5, 'steam'], [2.7, 'cheer', .5]] }, // 1 the Flyer
  { band: 'waltz', music: .7, birds: .5, crowd: .2, at: [[.3, 'tap', 4], [.6, 'laugh', 260], [1.6, 'chime', 5]] }, // 2 two loves
  { band: 'march', music: .7, birds: .7, at: [[.1, 'tap', 12], [1.2, 'tap', 8], [2.25, 'brush'], [2.5, 'tap', 3], [2.62, 'chime', 7]] }, // 3 Sunday
  { band: 'waltz', music: .6, at: [[1.2, 'tap', 4], [1.75, 'clank', .5], [2.4, 'chime', 4]] }, // 4 the sofa
  { band: 'march', music: .6, at: [[.1, 'tap', 5], [.5, 'drum', .5], [1.5, 'tap', 4], [2.3, 'drum', .6], [3.3, 'chime', 2]] }, // 5 the war is here
  { band: 'waltz', music: .8, birds: .6, at: [[.3, 'chime', 7], [.92, 'splat'], [1.35, 'tap', 9]] }, // 6 a kiss for a hero
  { band: 'march', music: .7, crowd: .4, at: [[.15, 'tap', 10], [1.1, 'tap', 2], [4.3, 'drum', .5]] }, // 7 the first in the line
  { band: 'reel', music: .7, crowd: .4, at: [[.4, 'pop'], [1.5, 'laugh', 140], [2.3, 'brush'], [2.75, 'boom'], [2.95, 'splat']] }, // 8 three tries
  { band: 'lull', music: .6, crowd: .3, birds: .3, at: [[.3, 'laugh', 170], [1.5, 'tap', 6]] }, // 9 come and join us
  { band: 'lull', music: .6, birds: .5, at: [[2.2, 'drum', .5]] }, // 10 a disgrace
  { band: 'lull', music: .7, birds: .4, at: [[.3, 'steam'], [2.7, 'chime', 1]] }, // 11 until you wear a uniform
  { band: 'lull', music: .7, train: k => k > 1 ? .4 : 0, at: [[.3, 'steam'], [1.02, 'chime', 2], [1.1, 'steam'], [1.75, 'pop']] }, // 12 the driving rod
  { band: 'mystery', music: .7, crickets: .7, at: [[.5, 'tap', 2], [2.3, 'drum', .5], [3.5, 'gong']] }, // 13 the plan
  { band: 'mystery', music: .5, birds: .4, crowd: .4, at: [[.3, 'steam'], [1.4, 'tap', 5], [2.3, 'tap', 10]] }, // 14 tickets south
  { band: 'reel', music: .6, crowd: .5, birds: .3, at: [[.2, 'whistle'], [.6, 'steam'], [1.2, 'voices'], [1.7, 'splash', .4], [2.4, 'tap', 5]] }, // 15 Big Shanty
  { band: 'chase', music: .8, train: k => k > 2 ? .6 : 0, at: [[.3, 'clank'], [1.2, 'squeak', 8], [2.1, 'steam'], [2.4, 'whistle'], [3.1, 'voices'], [3.3, 'tap', 12]] }, // 16 my engine
  { band: 'mystery', music: .7, at: [[.25, 'tap', 3], [.7, 'clank'], [1.1, 'squeak', 12], [1.3, 'squeak', 12], [1.6, 'pop']] }, // 17 the telegraph
  { band: 'chase', music: .8, wheels: k => k > 1 ? .5 : 0, at: [[.2, 'tap', 10], [1.1, 'squeak', 5], [1.5, 'squeak', 6], [1.8, 'squeak', 7]] }, // 18 the handcar
  { band: 'chase', music: .7, river: .6, wheels: k => k > 1 && k < 2 ? .6 : 0, at: [[.5, 'clank'], [1.5, 'squeak', 7], [2.05, 'splash'], [2.6, 'splash', .4]] }, // 19 the gap
  { band: 'reel', music: .9, birds: .6, wheels: k => k > 1 ? .4 : 0, at: [[.6, 'laugh', 230], [1.2, 'clank', .5], [1.5, 'clank', .5], [1.8, 'splat']] }, // 20 the bicycle
  { band: 'march', music: .6, train: k => k < 1 ? .6 : .1, at: [[.3, 'whistle'], [1.3, 'tap', 9], [2.4, 'drum', .5]] }, // 21 Kingston
  { band: 'chase', music: .7, train: k => k > 1 ? .7 : .1, at: [[.3, 'tap', 9], [.9, 'whistle'], [1.1, 'steam'], [2.5, 'chime', 1]] }, // 22 an army of one
  { band: 'mystery', music: .6, birds: .4, at: [[.5, 'chime', 3], [1.3, 'steam'], [1.6, 'clank']] }, // 23 the little cannon
  { band: 'mystery', music: .6, river: .3, at: [[.2, 'splash', .5], [.8, 'whistle'], [1.2, 'drum', .5]] }, // 24 a whole army
  { band: 'chase', music: .6, train: .7, at: [[.5, 'buzz'], [.95, 'pop'], [1.3, 'clank'], [1.6, 'tap', 3], [2.12, 'boom']] }, // 25 plop
  { band: 'chase', music: .7, train: .7, at: [[.4, 'buzz'], [1.1, 'clank'], [1.5, 'clank'], [2.3, 'tap', 3], [3.3, 'boom'], [3.5, 'boom']] }, // 26 the whole barrel
  { band: 'chase', music: .7, train: .8, at: [[.9, 'clank'], [1.5, 'clank'], [2.6, 'clank'], [3.3, 'chime', 1]] }, // 27 the loose car
  { band: 'chase', music: .7, train: .8, at: [[.4, 'clank'], [.7, 'boom'], [1.3, 'boom'], [2.3, 'chime', 3], [2.6, 'chime', 1]] }, // 28 no car
  { band: 'reel', music: .7, train: .5, at: [[.4, 'tap', 5], [.9, 'tap', 1], [1.5, 'tap', 1], [1.75, 'boom']] }, // 29 two timbers
  { band: 'chase', music: .7, train: .3, at: [[.5, 'squeak', 3], [1.2, 'steam'], [1.6, 'brush'], [2.2, 'steam'], [2.5, 'tap', 8]] }, // 30 sand
  { band: 'chase', music: .8, train: .6, fire: .8, at: [[.6, 'rise'], [1.3, 'brush'], [2.2, 'whistle']] }, // 31 the wooden bridge
  { band: 'march', music: .5, train: .4, hooves: .5, at: [[.2, 'tap', 3], [.5, 'tap', 3], [.8, 'tap', 3], [1.2, 'tap', 3], [1.5, 'tap', 3], [1.8, 'tap', 3]] }, // 32 chop, chop
  { band: 'mystery', music: .6, train: .5, hooves: .4, at: [[.4, 'gong'], [1.3, 'sink']] }, // 33 blue coats everywhere
  { band: 'chase', music: .7, train: .7, at: [[.4, 'whistle'], [2.3, 'clank'], [2.6, 'clank'], [2.9, 'clank']] }, // 34 one man
  { band: 'chase', music: .6, birds: .4, at: [[.2, 'steam'], [.6, 'tap', 12], [1.6, 'drum', .5]] }, // 35 into the woods
  { band: 'mystery', music: .5, rain: .8, wind: .3, at: [[.5, 'thunder'], [1.5, 'chime', 2]] }, // 36 the storm
  { band: 'mystery', music: .5, rain: .25, fire: .1, at: [[.3, 'squeak', 5], [.8, 'tap', 2], [1.15, 'tap', 6], [1.4, 'brush']] }, // 37 half a biscuit
  { band: 'mystery', music: .5, rain: .2, at: [[.2, 'tap', 3], [1.2, 'drum', .5], [2.3, 'tap', 1], [2.6, 'tap', 1]] }, // 38 under the table
  { band: 'lull', music: .5, rain: .2, at: [[.4, 'buzz'], [1.1, 'chime', 7], [3.3, 'tap', 5], [3.75, 'clank', .5]] }, // 39 the hole
  { band: 'mystery', music: .6, rain: .3, at: [[.2, 'pop'], [.6, 'squeak', 3], [1.17, 'tap', 1], [1.25, 'chime', 6]] }, // 40 the nap
  { band: 'mystery', music: .5, rain: k => k < 1 ? .8 : .3, at: [[.2, 'tap', 8], [1.15, 'squeak', 5], [1.45, 'squeak', 12], [1.72, 'chime', 7]] }, // 41 her window
  { band: 'chase', music: .6, rain: .8, at: [[.7, 'thunder'], [1.1, 'howl'], [1.5, 'thunder'], [1.6, 'tap', 10]] }, // 42 the bear
  { band: 'reel', music: .5, rain: .7, at: [[.35, 'clank'], [1.15, 'clank'], [1.55, 'clank'], [1.8, 'tap', 4]] }, // 43 the trap
  { band: 'lull', music: .7, rain: .5, at: [[1.5, 'chime', 4], [2.3, 'whistle', .4]] }, // 44 so brave of you
  { band: 'lull', music: .7, birds: .9, at: [[.3, 'crow'], [1.2, 'squeak', 4]] }, // 45 a refreshing night
  { band: 'march', music: .5, crowd: .4, hooves: .3, birds: .4, at: [[.5, 'steam'], [1.3, 'chime', 7]] }, // 46 the camp
  { band: 'reel', music: .6, crowd: .2, birds: .3, at: [[.3, 'tap', 6], [.7, 'tap', 6], [1.3, 'laugh', 250], [1.6, 'brush']] }, // 47 the sack
  { band: 'mystery', music: .7, crowd: .4, at: [[.3, 'tap', 9], [1.5, 'clank'], [2.3, 'splat'], [2.6, 'splat'], [2.72, 'splat'], [2.84, 'clank']] }, // 48 one more sack
  { band: 'chase', music: .8, train: k => k > 1.3 ? .7 : 0, at: [[.8, 'tap', 1], [.9, 'chime', 6], [1.15, 'steam'], [1.5, 'whistle'], [1.8, 'voices']] }, // 49 off for home
  { band: 'march', music: .7, crowd: .3, at: [[.3, 'steam'], [1.2, 'tap', 10]] }, // 50 follow me
  { band: 'chase', music: .7, train: k => k > .8 ? .6 : 0, at: [[.3, 'tap', 3], [1, 'squeak', 3], [1.5, 'boom']] }, // 51 the wire
  { band: 'reel', music: .7, train: .7, at: [[.2, 'clank'], [.45, 'clank'], [.7, 'clank'], [1.4, 'rise'], [2.2, 'tap', 6]] }, // 52 she is not pleased
  { band: 'reel', music: .7, birds: .5, train: k => k > 2 ? .5 : 0, at: [[.3, 'clank', .5], [.75, 'clank', .5], [1.2, 'clank', .5], [2.3, 'whistle'], [2.5, 'squeak', 5]] }, // 53 firewood
  { band: 'chase', music: .8, train: k => k < 2 ? .8 : .1, at: [[.66, 'boom'], [1.1, 'clank'], [1.4, 'clank'], [1.7, 'clank'], [2.1, 'steam'], [2.5, 'voices']] }, // 54 boxes and barrels
  { band: 'reel', music: .7, river: .4, at: [[.3, 'squeak', 4], [.55, 'splash'], [.8, 'splash'], [1.5, 'whistle'], [2.35, 'splash'], [2.6, 'splash']] }, // 55 the water tank
  { band: 'waltz', music: .8, train: .5, at: [[.3, 'brush'], [.6, 'brush'], [1.5, 'pop'], [2.4, 'pop'], [3.1, 'tap', 1], [3.6, 'chime', 7]] }, // 56 sweeping
  { band: 'chase', music: .8, train: .8, at: [[.6, 'clank'], [1.4, 'clank'], [1.6, 'laugh', 150], [2.3, 'clank']] }, // 57 good-bye, last car
  { band: 'chase', music: .7, train: k => k > 2 ? .5 : .2, at: [[.3, 'clank', .6], [.85, 'squeak', 2], [1.15, 'boom'], [2.1, 'steam'], [2.3, 'voices']] }, // 58 the spoon
  { band: 'reel', music: .9, train: .6, birds: .3, at: [[.3, 'whistle'], [1.3, 'whistle'], [2.2, 'whistle'], [2.7, 'chime', 1]] }, // 59 over the hill
  { band: 'reel', music: .7, train: k => k < 1.3 ? .6 : 0, at: [[.6, 'steam'], [1.28, 'boom'], [1.4, 'splash'], [2.2, 'clank'], [2.5, 'clank'], [2.8, 'clank']] }, // 60 bump
  { band: 'chase', music: .7, river: .5, fire: k => k > 1.5 ? .8 : 0, at: [[.3, 'clank', .5], [1.1, 'brush'], [1.5, 'rise'], [2.3, 'steam'], [2.5, 'fall'], [2.7, 'splash']] }, // 61 Rock River bridge
  { band: 'march', music: .8, hooves: .7, at: [[.3, 'drum'], [.6, 'horn']] }, // 62 Parker's army
  { band: 'chase', music: .7, train: .8, at: [[.32, 'gun'], [.6, 'gun'], [1.4, 'brush'], [2.2, 'whistle']] }, // 63 the blue coat
  { band: 'march', music: .7, train: k => k < .6 ? .5 : 0, crowd: k => k > 2.5 ? .7 : .1, at: [[.4, 'steam'], [.75, 'tap', 8], [2.7, 'horn'], [3.2, 'drum'], [3.6, 'drum']] }, // 64 headquarters
  { band: 'march', music: .6, hooves: k => k < 1 ? .9 : .2, crowd: .4, at: [[.3, 'horn'], [1.2, 'chime', 7]] }, // 65 her father
  { band: 'lull', music: .7, birds: .5, at: [[1.1, 'clank'], [1.65, 'splat'], [2.4, 'tap', 9]] }, // 66 the empty street
  { band: 'reel', music: .6, crowd: .5, at: [[.2, 'clank'], [.45, 'clank'], [.7, 'clank'], [1.43, 'boom'], [1.6, 'chime', 7]] }, // 67 the blacksmith
  { band: 'mystery', music: .7, river: .5, fire: k => k < 2.8 ? .7 : .2, train: k => k > 2 && k < 2.6 ? .7 : 0, at: [[2.1, 'whistle'], [2.5, 'squeak', 1], [2.6, 'boom'], [2.72, 'splash'], [2.9, 'splash'], [3.6, 'chime', 1]] }, // 68 the bridge's opinion
  { band: 'march', music: .7, river: .5, battle: k => k < 1 ? .5 : .25, at: [[.4, 'boom', .5], [1.3, 'horn'], [2, 'brush'], [2.45, 'clank', .5]] }, // 69 two swords
  { band: 'mystery', music: .6, battle: .25, at: [[.35, 'gun'], [.8, 'gun'], [1.25, 'gun'], [2.05, 'brush'], [2.45, 'tap', 1], [2.65, 'tap', 9]] }, // 70 the cap
  { band: 'reel', music: .6, battle: .2, at: [[.7, 'squeak', 3], [1.15, 'boom'], [1.3, 'rise']] }, // 71 straight up
  { band: 'mystery', music: .4, river: k => k < .8 ? .2 : 1, birds: k => k < .8 ? .6 : 0, at: [[.45, 'fall'], [.8, 'boom'], [1.1, 'splash'], [1.4, 'splash']] }, // 72 the dam
  { band: 'chase', music: .7, river: 1, at: [[.15, 'splash'], [.4, 'splash'], [.7, 'splash'], [1.4, 'cheer', .5]] }, // 73 whoosh
  { band: 'march', music: .8, crowd: .5, at: [[.2, 'cheer'], [.78, 'horn'], [1.15, 'squeak', 3], [1.5, 'splat']] }, // 74 the rock
  { band: 'march', music: 1, crowd: .7, at: [[.2, 'cheer'], [.5, 'flowers'], [.9, 'cheer'], [1.5, 'tap', 5]] }, // 75 heroes
  { band: 'reel', music: .6, birds: .3, at: [[.5, 'pop'], [1.4, 'tap', 3], [2.62, 'gun'], [2.75, 'chime', 1]] }, // 76 the prisoner
  { band: 'lull', music: .7, birds: .3, crowd: .2, at: [[.2, 'tap', 6], [1.3, 'drum', .4], [3.2, 'drum', .5], [3.6, 'tada'], [4.3, 'cheer', .5], [5.5, 'chime', 7]] }, // 77 the lieutenant
  { band: 'waltz', music: 1, birds: .5, at: [[.3, 'chime', 7], [.8, 'tap', 1], [1, 'tap', 1], [1.3, 'tap', 1], [2.4, 'chime', 9], [3.05, 'whistle'], [3.2, 'cheer']] }, // 78 both loves
], true);
