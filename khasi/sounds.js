/* The sounds of the Bahun's goat, one entry per scene. See ../shared/sound.js. */
Sound.score('khasi', [
  /* the market */      { mood: 'merry', birds: .5, wind: .12, at: [[.06, 'goat'], [.2, 'coins'], [.36, 'goat'], [.72, 'goat']] },
  /* the three thugs */ { mood: 'merry', birds: .5, wind: .25, at: [[.3, 'laugh', 150], [.5, 'laugh', 190], [.8, 'goat']] },
  /* a dog? */          { mood: 'merry', birds: .5, wind: .15, at: [[.12, 'goat'], [.48, 'bark'], [.72, 'laugh', 150]] },
  /* a dead calf? */    { mood: 'merry', river: .7, wind: .35, at: [[.46, 'calf'], [.6, 'laugh', 190]] },
  /* a donkey! */       { mood: 'merry', birds: .4, wind: .15, at: [[.42, 'donkey'], [.7, 'goat'], [.76, 'laugh', 140]] },
  /* the feast */       { mood: 'merry', music: k => 1 - .4*k, river: .6, crickets: k => .8*k, fire: .35, at: [[.1, 'splash'], [.2, 'splash'], [.3, 'splash'], [.42, 'splash'], [.55, 'laugh', 150], [.66, 'laugh', 190], [.8, 'laugh', 140]] },
], true);
