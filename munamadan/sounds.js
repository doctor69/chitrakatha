/* The sounds of Muna Madan, chosen as the film is drawn: the place on the road, the light, and each scene's mood.
   A scene may set mood (calm, love, sorrow, heaven, tense, merry) and sound: { beds } to add or change what is heard. See ../shared/sound.js. */
Sound.auto((f, h) => {
  const q = f.q, k = f.k, x = cam.x, night = lightNow[8], sun = lightNow[7], sn = snowAt(x), tb = tibetAt(x);
  const L = q.lightFn ? q.lightFn(k) : [...q.light, ease(clamp(k/(q.lightBy || 1)))], light = n => (L[0] === n ? 1 - L[2] : 0) + (L[1] === n ? L[2] : 0);
  const city = x < 3000 && !q.inside ? 1 : 0, forest = x > 14200 ? 1 : 0, rain = light('rain'), inside = q.inside ? 1 : 0, out = 1 - inside;
  const own = q.sound || {}, beds = {
    birds: out*(1 - rain)*Math.max(0, sun - .3)*(1 - sn)*(1 - tb*.6)*(forest ? .9 : .6),
    crickets: out*night*(1 - sn)*.7,
    wind: out*(.08 + sn*.55 + tb*.35 + light('winter')*.3 + light('storm')*.35),
    river: Math.abs(x - BRIDGE) < 500 ? .5 : Math.abs(x - YUTHOK) < 500 ? .35 : Math.abs(x - RANI) < 400 ? .15 : 0,
    rain: rain*.8, storm: light('storm')*.45*out, thunder: light('storm') > .6 ? .5 : 0, fire: inside*(q.lamp ? .12 : 0),
  };
  return { mood: q.mood || 'calm', music: q.music ?? .9, ...beds, ...own };
});
