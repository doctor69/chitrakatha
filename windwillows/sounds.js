/* The sounds of The Wind in the Willows, chosen as the film is drawn: the place, the light, and each scene's mood.
   A scene may set mood (calm, love, sorrow, heaven, tense, merry) and sound: { beds } to add or change what is heard. See ../shared/sound.js. */
Sound.auto((f, h) => {
  const q = f.q, k = f.k, x = cam.x, night = lightNow[8], sun = lightNow[7];
  const L = q.lightFn ? q.lightFn(k) : [...q.light, ease(clamp(k/(q.lightBy || 1)))], light = n => (L[0] === n ? 1 - L[2] : 0) + (L[1] === n ? L[2] : 0);
  const inside = q.inside ? 1 : 0, out = 1 - inside, wet = waterAt(x) ? 1 : 0, wood = woodAt(x), rain = light('rain');
  const own = q.sound || {}, beds = {
    birds: out*(1 - rain)*Math.max(0, sun - .3)*(1 - SNOW)*(.5 + wet*.2)*(1 - wood*.7),
    crickets: out*night*(1 - SNOW)*.6,
    wind: out*(.08 + SNOW*.35 + wood*.25 + light('winter')*.3 + light('storm')*.35),
    river: out*wet*.55,
    rain: rain*.8, storm: light('storm')*.45*out, thunder: light('storm') > .6 ? .5 : 0,
    fire: inside*(q.fire ? .22 : 0),
  };
  return { mood: q.mood || 'calm', music: q.music ?? .9, ...beds, ...own };
});
