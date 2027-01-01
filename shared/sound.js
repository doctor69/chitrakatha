/* Sound: shared by every film. Everything starts silent. Two buttons in the player bar:
   Music (scene sounds and soft music) and Narrator (the voice built into the device).
   All sounds are made here in the browser, so there are no recordings and nothing to license.

   A film calls Sound.tick(...) every frame. Its sounds come from Sound.score(part, [one entry per scene]), or, for a part without
   a list, from Sound.auto, a function that looks at the scene and answers with an entry.
   A scene's entry: { mood, music, at: [[k, 'chime', 2], ...], river: .6, birds: k => ..., ... }
     mood   calm, love, sorrow, heaven, tense, merry: the scale and phrases of the flute
     music  how loud the flute and drone are (1 if left out)
     at     single sounds, each at one moment of the scene
     band   the old cinema piano instead of flute and drone: waltz, march, stars, lull, mystery, chase, palace, reel, crypt; organ: a church organ
     part   for a film's own musicians: which part of the film this is. Sound.player(name, make) brings them, and band names them
     beds   river, wind, rain, storm, air, wheels, birds, crickets, hooves, oar, arrows, fire, sea, battle, guitar, crowd, forge, train: 0..1, or a function of k
     now and then: cow, elephant, snake, cat, thunder: how much of it is in the picture; it calls every so often */
const Sound = (() => {
const BEDS = ['river', 'wind', 'rain', 'storm', 'air', 'wheels', 'birds', 'crickets', 'hooves', 'oar', 'arrows', 'fire', 'sea', 'battle', 'guitar', 'crowd', 'forge', 'train', 'cow', 'elephant', 'snake', 'cat', 'thunder'];
let key = 0; // each part has its own key
const SA = 293.66, hz = n => SA*2**((n + key)/12);
const PHRASES = { // [steps above Sa, beats]
  calm: [[[7,1],[9,1],[12,3],[9,1],[7,1],[4,3]], [[4,1],[7,1],[9,2],[7,1],[4,1],[2,1],[0,3]], [[0,1],[2,1],[4,2],[7,3],[9,.5],[7,.5],[4,1],[2,3]]],
  love: [[[2,1],[5,1],[7,2],[11,1],[12,3]], [[12,1],[10,1],[9,1],[7,2],[5,1],[4,1],[2,2],[0,3]], [[7,1],[9,.5],[7,.5],[5,1],[4,1],[2,3]]],
  sorrow: [[[7,2],[3,1],[2,1],[0,4]], [[0,1],[2,1],[3,3],[2,1],[-3,1],[0,4]], [[12,2],[9,1],[7,3],[3,1],[2,3]]],
  heaven: [[[-1,1],[2,1],[4,2],[6,1],[7,3]], [[7,1],[6,1],[4,2],[2,1],[-1,1],[0,4]], [[7,1],[11,1],[12,4],[11,1],[7,3]]],
  tense: [[[0,3],[1,3],[0,4]], [[5,2],[4,1],[1,4],[0,4]], [[7,2],[8,3],[7,1],[5,1],[4,4]]],
  merry: [[[0,1],[2,1],[4,1],[7,1],[9,1],[7,1],[4,2]], [[12,1],[9,1],[7,1],[9,.5],[7,.5],[4,1],[2,1],[0,2]]],
};
/* the cinema piano: [seconds a beat, beats a bar, chords (one a bar: steps above middle C, kind), tune (one list a bar: [steps, beats], null rests)] */
const CHORDS = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], o: [0, 3, 6, 9] };
const BAND = {
  waltz: { beat: .3, meter: 3, bars: [['0M', [7,1],[12,1],[16,1]], ['0M', [19,2],[16,1]], ['77', [17,1],[14,1],[11,1]], ['77', [14,3]], ['77', [7,1],[11,1],[14,1]], ['77', [17,2],[14,1]], ['0M', [16,1],[12,1],[7,1]], ['0M', [12,3]], ['5M', [21,1],[17,1],[21,1]], ['5M', [24,2],[21,1]], ['0M', [19,1],[16,1],[19,1]], ['9m', [21,2],[16,1]], ['27', [18,1],[14,1],[18,1]], ['77', [17,1],[14,1],[11,1]], ['0M', [12,1],[16,1],[14,1]], ['0M', [12,3]]] },
  march: { beat: .27, meter: 4, bars: [['5M', [12,1.5],[12,.5],[17,1],[12,1]], ['5M', [21,2],[17,2]], ['07', [19,1.5],[21,.5],[22,1],[19,1]], ['07', [16,4]], ['07', [12,1.5],[12,.5],[16,1],[19,1]], ['07', [22,2],[19,2]], ['5M', [21,1],[24,1],[21,1],[17,1]], ['5M', [17,3],[null,1]], ['10M', [22,1.5],[21,.5],[22,1],[26,1]], ['5M', [24,2],[21,2]], ['77', [23,1],[19,1],[21,1],[23,1]], ['07', [24,2],[22,2]], ['5M', [21,1.5],[19,.5],[17,1],[21,1]], ['07', [19,1],[16,1],[12,1],[16,1]], ['5M', [17,1],[21,1],[24,1],[21,1]], ['5M', [17,3],[null,1]]] },
  stars: { beat: .44, meter: 3, run: true, bars: [['0M', [19,3]], ['4m', [23,2],[19,1]], ['5M', [21,3]], ['0M', [16,2],[19,1]], ['9m', [24,2],[23,1]], ['4m', [19,3]], ['5M', [17,1],[21,1],[24,1]], ['77', [23,3]], ['0M', [28,3]], ['4m', [26,1],[23,1],[19,1]], ['5M', [24,2],[21,1]], ['5m', [20,3]], ['0M', [19,1],[24,1],[28,1]], ['77', [26,2],[23,1]], ['0M', [24,3]], ['0M', [null,3]]] },
  lull: { beat: .62, meter: 3, run: true, up: 12, soft: .7, bars: [['5M', [9,2],[5,1]], ['5M', [12,3]], ['10M', [14,2],[10,1]], ['5M', [9,3]], ['7m', [10,1],[9,1],[7,1]], ['07', [4,2],[7,1]], ['5M', [5,2],[9,1]], ['07', [7,3]], ['5M', [9,2],[5,1]], ['2m', [14,3]], ['10m', [13,2],[10,1]], ['5M', [9,3]], ['07', [10,1],[7,1],[4,1]], ['5M', [5,3]]] },
  mystery: { beat: .36, meter: 4, bars: [['9m', [9,1],[null,1],[12,1],[null,1]], ['9m', [11,.5],[12,.5],[11,.5],[9,.5],[8,2]], ['11o', [11,1],[null,1],[14,1],[null,1]], ['47', [12,.5],[11,.5],[8,1],[4,2]], ['9m', [9,1],[null,1],[16,1],[null,1]], ['2m', [17,.5],[16,.5],[14,.5],[12,.5],[14,2]], ['47', [11,.5],[12,.5],[14,1],[8,2]], ['9m', [9,3],[null,1]], ['5M', [12,1],[null,1],[17,1],[null,1]], ['8o', [16,.5],[17,.5],[16,.5],[14,.5],[13,2]], ['9m', [12,1],[16,1],[21,1],[16,1]], ['47', [20,2],[16,2]]] },
  chase: { beat: .19, meter: 4, bars: [['9m', [21,.5],[20,.5],[21,.5],[23,.5],[24,1],[21,1]], ['9m', [16,.5],[17,.5],[16,.5],[15,.5],[16,2]], ['2m', [17,.5],[16,.5],[17,.5],[19,.5],[21,1],[17,1]], ['47', [20,1],[23,1],[16,2]], ['9m', [21,.5],[20,.5],[21,.5],[23,.5],[24,1],[28,1]], ['2m', [26,.5],[24,.5],[23,.5],[21,.5],[26,2]], ['47', [23,.5],[21,.5],[20,.5],[18,.5],[16,1],[20,1]], ['9m', [21,2],[9,2]], ['0M', [24,1],[19,.5],[16,.5],[24,1],[19,1]], ['77', [23,1],[19,.5],[14,.5],[23,2]], ['11o', [20,.5],[21,.5],[22,.5],[23,.5],[24,.5],[25,.5],[26,.5],[27,.5]], ['47', [28,1],[23,1],[20,1],[16,1]]] },
  reel: { beat: .23, meter: 4, bars: [['7M', [19,.5],[21,.5],[23,1],[19,1],[14,1]], ['7M', [19,.5],[21,.5],[23,.5],[26,.5],[23,2]], ['0M', [24,.5],[23,.5],[21,.5],[19,.5],[16,1],[19,1]], ['27', [21,.5],[23,.5],[21,.5],[18,.5],[14,2]], ['7M', [19,.5],[21,.5],[23,1],[26,1],[23,1]], ['0M', [28,.5],[26,.5],[24,.5],[21,.5],[24,1],[21,1]], ['27', [18,.5],[21,.5],[24,.5],[21,.5],[18,1],[21,1]], ['7M', [19,3],[14,1]], ['7M', [26,1],[26,.5],[28,.5],[26,1],[23,1]], ['0M', [24,1],[24,.5],[26,.5],[24,1],[19,1]], ['7M', [23,.5],[24,.5],[23,.5],[21,.5],[19,1],[23,1]], ['27', [21,.5],[23,.5],[24,.5],[23,.5],[21,2]], ['7M', [26,1],[26,.5],[28,.5],[31,1],[26,1]], ['0M', [28,1],[24,1],[21,1],[24,1]], ['27', [23,.5],[21,.5],[18,.5],[21,.5],[14,1],[18,1]], ['7M', [19,2],[19,1],[null,1]]] },
  crypt: { beat: .5, meter: 3, soft: .8, bars: [['2m', [14,2],[13,1]], ['2m', [14,1],[17,1],[21,1]], ['7m', [22,2],[19,1]], ['97', [16,3]], ['2m', [14,1],[16,1],[17,1]], ['10M', [22,2],[17,1]], ['8o', [20,1],[17,1],[14,1]], ['97', [13,3]], ['2m', [21,2],[20,1]], ['7m', [19,1],[22,1],[26,1]], ['4o', [22,1],[19,1],[16,1]], ['2m', [14,3]]] },
  organ: { beat: .52, meter: 4, pipe: true, bars: [['2m', [14,1.5],[16,.5],[17,1],[21,1]], ['8o', [20,3],[17,1]], ['7m', [19,1],[22,1],[26,2]], ['97', [25,3],[21,1]], ['2m', [26,1.5],[24,.5],[22,1],[21,1]], ['10M', [22,2],[17,2]], ['4o', [19,1],[16,1],[22,1],[19,1]], ['97', [21,4]], ['10M', [22,1.5],[21,.5],[22,1],[26,1]], ['5M', [24,3],[21,1]], ['7m', [22,1],[19,1],[14,2]], ['2m', [17,1],[21,1],[26,2]], ['4o', [25,1],[22,1],[19,1],[16,1]], ['97', [13,2],[21,2]], ['2m', [26,1],[21,1],[17,1],[21,1]], ['2m', [14,4]]] },
  palace: { beat: .4, meter: 4, bars: [['2m', [14,1.5],[14,.5],[14,1],[9,1]], ['2m', [17,2],[14,2]], ['97', [16,1.5],[13,.5],[16,1],[19,1]], ['2m', [17,3],[null,1]], ['10M', [17,1.5],[17,.5],[17,1],[14,1]], ['5M', [21,2],[17,2]], ['8o', [20,1],[17,1],[14,1],[11,1]], ['97', [13,2],[9,2]]] },
};
/* every part also has a tune of its own: one short shape in one scale, turned and moved about */
const SCALES = { calm: [[0,2,4,7,9], [0,2,4,7,11], [0,2,5,7,9]], love: [[0,2,5,7,9,11], [0,2,4,5,7,9,10], [0,4,5,7,11]], sorrow: [[0,2,3,7,9], [0,1,3,5,7,8,10], [0,3,5,7,10]], heaven: [[0,2,4,6,7,9,11], [0,2,4,7,11]], tense: [[0,1,4,5,7,8,11], [0,1,3,6,7,8,11]], merry: [[0,2,4,7,9], [0,2,4,5,7,9,10]] };
const RHYTHMS = [[1,1,2,1,3], [2,1,1,2,3], [1,.5,.5,2,1,1,3], [1,1,1,1,2,3], [3,1,2,1,3], [.5,.5,1,2,1,3]];
function theme(seed){ let a = seed >>> 0; const R = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; };
  const raga = Math.floor(R()*6), beat = RHYTHMS[Math.floor(R()*RHYTHMS.length)], steps = beat.slice(1).map(() => R() < .18 ? (R() < .5 ? 2 : -2) : R() < .55 ? 1 : -1);
  return mood => { const S = SCALES[mood][raga % SCALES[mood].length], n = S.length, note = d => S[((d % n) + n) % n] + 12*Math.floor(d/n), five = S.indexOf(7), rest = [0, five, n, n + (mood === 'heaven' ? five : 0)];
    const turn = Math.random() < .35 ? -1 : 1; let d = [0, five, Math.min(2, n - 1), n][Math.floor(Math.random()*4)]; const D = [d]; for(const q of steps){ d += q*turn; if(d > n + 3) d -= 3; if(d < -2) d += 3; D.push(d); }
    D[D.length - 1] = rest.reduce((p, q) => Math.abs(q - d) < Math.abs(p - d) ? q : p); if(D[D.length - 1] === D[D.length - 2]) D[D.length - 2] += 1; return D.map((x, i) => [note(x), beat[i]]); }; }

/* ---------- the instruments: every call names its own time, so the same code can play live or be rendered to a file ---------- */
function engine(ctx, dest){
  const rate = ctx.sampleRate, rnd = (a, b) => a + Math.random()*(b - a);
  const gain = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if(to) g.connect(to); return g; };
  const filt = (type, f, q, to) => { const n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; if(to) n.connect(to); return n; };
  const pan = (p, to) => { if(!ctx.createStereoPanner) return to; const n = ctx.createStereoPanner(); n.pan.value = p; n.connect(to); return n; };
  function noise(secs, soft){ // two channels, joined end to start so the loop cannot be heard
    const n = Math.floor(secs*rate), x = Math.floor(.4*rate), buf = ctx.createBuffer(2, n, rate);
    for(let ch=0;ch<2;ch++){ const d = new Float32Array(n + x); let a = 0, b = 0, e = 0; for(let i=0;i<n + x;i++){ const w = Math.random()*2 - 1; if(soft){ a = .997*a + .0296*w; b = .963*b + .0963*w; e = .57*e + .3*w; d[i] = (a + b + e + w*.05)*.8; } else d[i] = w*.6; }
      for(let i=0;i<x;i++){ const q = i/x; d[i] = d[i]*Math.sqrt(q) + d[n + i]*Math.sqrt(1 - q); } buf.getChannelData(ch).set(d.subarray(0, n)); }
    return buf; }
  const pink = noise(9, true), white = noise(5, false);
  const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -12; limit.ratio.value = 8; limit.attack.value = .004; limit.release.value = .25; limit.connect(dest);
  const master = gain(0, limit), duck = gain(1, master), dry = gain(1, duck), tune = gain(.75, duck);
  const hall = ctx.createConvolver(); { const n = Math.floor(2.6*rate), b = ctx.createBuffer(2, n, rate); for(let ch=0;ch<2;ch++){ const d = b.getChannelData(ch); let l = 0; for(let i=0;i<n;i++){ const q = i/n; l += (Math.random()*2 - 1 - l)*(.65 - .5*q); d[i] = l*(1 - q)**2.6; } } hall.buffer = b; }
  hall.connect(gain(.8, duck));
  const send = v => gain(v, hall);

  /* beds that never stop: only their loudness moves */
  const chord = [], level = {}, bed = (name, make) => { const g = gain(0, dry); level[name] = g; make(g); };
  const loop = (buf, speed, to) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = speed; s.connect(to); s.start(0, Math.random()*3); };
  const sway = (param, speed, depth) => { const o = ctx.createOscillator(), g = gain(depth); o.frequency.value = speed; o.connect(g); g.connect(param); o.start(); };
  bed('river', g => { loop(pink, 1, filt('highpass', 140, .5, filt('lowpass', 800, .4, gain(.42, g)))); const lap = gain(.3, g); sway(lap.gain, .19, .13); sway(lap.gain, .43, .08); loop(pink, .83, filt('bandpass', 1500, .7, lap)); loop(white, .9, filt('bandpass', 3800, .8, gain(.018, g))); });
  bed('wind', g => { const swell = gain(.6, g), f = filt('bandpass', 430, 1.3, swell); sway(f.frequency, .071, 190); sway(swell.gain, .11, .3); loop(pink, .7, f); });
  bed('rain', g => { loop(white, 1, filt('highpass', 2200, .4, filt('lowpass', 8500, .4, gain(.085, g)))); loop(pink, 1.2, filt('bandpass', 900, .5, gain(.3, g))); });
  bed('storm', g => { const howl = gain(.5, g), f = filt('bandpass', 520, 2.6, howl); sway(f.frequency, .17, 230); sway(howl.gain, .23, .22); loop(pink, .9, f); loop(pink, .4, filt('lowpass', 95, .7, gain(.5, g))); });
  bed('air', g => { const f = filt('lowpass', 850, .4, gain(.055, g)); g.connect(send(.5)); sway(f.frequency, .06, 260); [-12, -5, 0, 4, 7].forEach((n, i) => [-4, 4].forEach(cents => { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(n); o.detune.value = cents + i; o.connect(f); o.start(); chord.push([o, n]); })); });
  bed('fire', g => { loop(pink, .5, filt('lowpass', 260, .6, gain(.5, g))); const lick = gain(.12, g); sway(lick.gain, 2.7, .05); sway(lick.gain, 1.1, .04); loop(pink, 1.1, filt('bandpass', 900, .8, lick)); });
  bed('sea', g => { const swell = gain(.4, g), hiss = gain(.05, g); sway(swell.gain, .11, .28); sway(hiss.gain, .11, .045); loop(pink, .7, filt('lowpass', 620, .4, swell)); loop(white, .8, filt('bandpass', 3200, .5, hiss)); });
  bed('battle', g => { const far = gain(.4, g), f = filt('bandpass', 380, .9, far); sway(far.gain, .31, .14); sway(f.frequency, .13, 90); loop(pink, .62, f); loop(pink, .45, filt('lowpass', 130, .7, gain(.4, g))); });
  bed('crowd', g => { const f = filt('bandpass', 700, .8, g), a = gain(.34, f), b = gain(.2, filt('bandpass', 1250, 1.4, g)); sway(a.gain, .7, .09); sway(a.gain, 1.9, .06); sway(b.gain, 1.3, .1); loop(pink, .8, a); loop(pink, 1.1, b); });
  bed('train', g => { loop(pink, .7, filt('lowpass', 150, .7, gain(.4, g))); });
  bed('wheels', g => { const shake = gain(.4, g); sway(shake.gain, 7.4, .22); loop(pink, .6, filt('bandpass', 260, .9, shake)); });

  /* small sounds */
  const puffOf = (at, len, type, f0, f1, q, vol, to, buf = pink) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; const g = gain(0, to), f = filt(type, f0, q, g); f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + len); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + len*.22); g.gain.exponentialRampToValueAtTime(.0001, at + len); s.connect(f); s.start(at, Math.random()*4); s.stop(at + len + .02); };
  const tone = (at, len, f0, f1, vol, to, type = 'sine', attack = .012) => { const o = ctx.createOscillator(), g = gain(0, to); o.type = type; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + Math.min(attack, len/2)); g.gain.exponentialRampToValueAtTime(.0001, at + len); o.connect(g); o.start(at); o.stop(at + len + .02); };
  const far = (p, v) => { const g = gain(1); const out = pan(p, dry); g.connect(out); g.connect(send(v)); return g; };
  const BIRDS = [
    (at, v, to) => { let q = at; for(let i=0;i<2 + Math.random()*3;i++){ const f = rnd(2700, 3500); tone(q, .11, f, f*1.22, v, to); tone(q + .13, .16, f*1.2, f*.88, v*.8, to); q += rnd(.34, .5); } },
    (at, v, to) => { const f = rnd(3900, 4700), n = 6 + Math.random()*7; for(let i=0;i<n;i++) tone(at + i*.066, .05, f*(1 - i*.012), f*.86, v*.55*Math.sin((i + 1)/(n + 1)*Math.PI), to); },
    (at, v, to) => { for(let i=0;i<4;i++){ const f = 760*(1 + i*.07); tone(at + i*.98, .2, f, f*1.08, v*.7, to, 'sine', .05); tone(at + i*.98 + .2, .42, f*1.22, f*1.62, v*(.6 + i*.12), to, 'sine', .08); } }, // the koel, each call higher than the last
    (at, v, to) => { const f = rnd(2100, 2500); tone(at, .32, f*1.3, f, v*.8, to, 'sine', .06); tone(at + .4, .5, f, f*.82, v*.7, to, 'sine', .08); },
  ];
  const hoof = (at, v) => { const to = far(rnd(-.3, .3), .06); puffOf(at, .07, 'bandpass', 900, 420, 1.6, v*1.3, to); tone(at, .1, 150, 62, v*.7, to); };
  const skin = (at, f, v, len = .7) => { const to = far(0, .3); tone(at, len, f*1.6, f, v, to, 'sine', .004); puffOf(at, .06, 'lowpass', 1400, 300, .5, v*.5, to); };
  const bell = (at, f, v, len = 3.4) => { const to = far(rnd(-.35, .35), .7); [[1, 1], [2.01, .5], [2.99, .22], [4.18, .12], [5.43, .06]].forEach(([m, a], i) => tone(at, len/(1 + i*.55), f*m, f*m, v*a, to, 'sine', .006)); };
  /* a throat: one buzzing note that slides along f, through a mouth that opens at m */
  const throat = (at, len, f, m, q, vol, to, shake = 0, type = 'sawtooth') => { const o = ctx.createOscillator(), g = gain(0, to), b = filt('bandpass', m, q, g); o.type = type; o.frequency.setValueAtTime(f[0], at); f.slice(1).forEach((x, i) => o.frequency.linearRampToValueAtTime(x, at + len*(i + 1)/(f.length - 1))); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + len*.18); g.gain.setValueAtTime(vol, at + len*.6); g.gain.linearRampToValueAtTime(0, at + len); let to2 = b; if(shake){ const am = gain(.6, b), l = ctx.createOscillator(), d = gain(.4, am.gain); l.frequency.value = shake; l.connect(d); l.start(at); l.stop(at + len); to2 = am; } o.connect(to2); o.start(at); o.stop(at + len + .02); };
  const HITS = { // single moments
    cow: at => throat(at, 1.7, [118, 150, 142, 112], 480, 1.4, .13, far(rnd(-.6, .6), .3)),
    elephant: at => { const to = far(rnd(-.6, .6), .6); throat(at, 1.1, [380, 640, 700, 520], 1300, 1.6, .12, to, 31); throat(at + .02, 1.1, [384, 646, 706, 524], 2100, 2, .04, to); },
    snake: at => puffOf(at, 1.3, 'bandpass', 5200, 6400, 1.4, .2, far(rnd(-.5, .5), .1), white),
    cat: at => { const to = far(rnd(-.4, .4), .4); throat(at, 1.6, [70, 104, 92, 58], 420, 1, .3, to, 24); puffOf(at, 1.6, 'bandpass', 500, 260, 1, .3, to); },
    goat: at => throat(at, .8, [430, 470, 440, 400], 1500, 2, .36, far(rnd(-.2, .3), .15), 10),
    bark: at => { const to = far(.1, .15); [0, .3].forEach(d => { throat(at + d, .15, [300, 520, 210], 900, 1.2, .3, to); puffOf(at + d, .12, 'bandpass', 1500, 600, 1, .15, to); }); },
    calf: at => throat(at, 1.1, [230, 260, 190], 700, 1.4, .16, far(0, .3)),
    donkey: at => { const to = far(0, .25); [0, .75, 1.5].forEach(d => { throat(at + d, .34, [560, 720, 640], 1500, 1.6, .16, to, 27); throat(at + d + .36, .34, [270, 230, 190], 700, 1.2, .22, to, 23); }); },
    laugh: (at, f = 170) => { const to = far(rnd(-.2, .4), .2); for(let i=0;i<6;i++) throat(at + i*.17, .12, [f*(1.25 - i*.05), f*(1 - i*.03)], 900, 1.8, .42 - i*.04, to); },
    coins: at => { const to = far(0, .3); for(let i=0;i<7;i++){ const f = rnd(3100, 5200); tone(at + i*rnd(.05, .11), .3, f, f, .028, to, 'sine', .002); tone(at + i*.08, .2, f*1.51, f*1.51, .014, to, 'sine', .002); } },
    clang: (at, v = 1) => { const to = far(rnd(-.9, .9), .5), f = rnd(900, 1700); [1, 1.63, 2.41, 3.2].forEach((m, i) => tone(at, .5/(1 + i*.5), f*m, f*m*.995, .035*v/(1 + i*.6), to, 'sine', .002)); },
    chime: (at, n = 0) => { const N = [0, 2, 4, 7, 9, 12, 14, 16]; bell(at, hz(12 + N[n % 8]), .085); bell(at + .13, hz(19 + N[n % 8]), .035); },
    rise: at => { const to = far(0, .4); puffOf(at, 2.4, 'bandpass', 380, 2300, .8, .5, to); for(let i=0;i<9;i++) tone(at + rnd(.3, 2.2), .07, rnd(420, 900), rnd(1000, 1700), .035, to); },
    sink: at => { const to = far(0, .4); puffOf(at, 2.6, 'bandpass', 1900, 260, .8, .5, to); for(let i=0;i<12;i++) tone(at + rnd(.4, 2.4), .08, rnd(300, 700), rnd(700, 1200), .035, to); },
    splash: at => { const to = far(-.2, .3); puffOf(at, .9, 'bandpass', 1700, 600, .7, .32, to); for(let i=0;i<5;i++) tone(at + rnd(.1, .7), .06, rnd(500, 900), rnd(900, 1500), .03, to); },
    fall: at => { const to = far(0, .7); [16, 14, 12, 9, 7, 4, 2, 0].forEach((n, i) => bell(at + i*.22, hz(n + 12), .035, 2.2)); puffOf(at, 3.6, 'bandpass', 2600, 400, 1.2, .16, to); },
    crow: at => { const to = far(.35, .4); [[0, .16, [520, 700, 660]], [.24, .14, [560, 760, 700]], [.44, .18, [600, 860, 820]], [.68, .85, [640, 980, 900, 420]]].forEach(([d, len, f]) => throat(at + d, len, f, 1700, 1.3, .3, to, 28)); },
    howl: at => { const to = far(rnd(-.5, .5), .8); throat(at, 3.2, [230, 420, 470, 450, 260], 620, 1.4, .3, to, 5, 'triangle'); throat(at + .9, 2.8, [260, 520, 560, 520, 300], 700, 1.6, .16, to, 5, 'triangle'); },
    squeak: (at, n = 6) => { for(let i=0;i<n;i++){ const f = rnd(2300, 3400); tone(at + i*rnd(.09, .2), rnd(.05, .11), f, f*rnd(1.1, 1.35), .075, far(rnd(-.5, .5), .15), 'triangle', .004); } },
    buzz: (at, len = 1.6) => throat(at, len, [150, 190, 160, 210, 140], 900, 1.2, .12, far(rnd(-.4, .4), .1), 13),
    gong: at => { const to = far(0, .6); [[1, .22], [1.48, .1], [2.09, .09], [2.9, .04]].forEach(([m, a]) => tone(at, 4.6/m, 73.4*m, 72.6*m, a, to, 'sine', .02)); },
    thunder: at => { const to = far(rnd(-.4, .4), .5); puffOf(at, .5, 'lowpass', 1500, 200, .4, .2, to, white); puffOf(at + .08, 4.2, 'lowpass', 240, 45, .6, .6, to); puffOf(at + .8, 3.2, 'lowpass', 160, 50, .6, .4, to); },
    drum: (at, v = .5) => skin(at, 68, v, 1.1),
    conch: at => { const to = far(.1, 1), f = filt('lowpass', 500, .8, to), g = gain(0, f), o = ctx.createOscillator(), o2 = ctx.createOscillator(); f.frequency.setValueAtTime(350, at); f.frequency.linearRampToValueAtTime(1300, at + 1.2); f.frequency.linearRampToValueAtTime(420, at + 4); o.type = o2.type = 'sawtooth'; for(const [x, m] of [[o, 1], [o2, 1.004]]){ x.frequency.setValueAtTime(205*m, at); x.frequency.exponentialRampToValueAtTime(220*m, at + .5); x.frequency.setValueAtTime(220*m, at + 3.2); x.frequency.exponentialRampToValueAtTime(208*m, at + 4.1); x.connect(g); x.start(at); x.stop(at + 4.2); } g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.14, at + .6); g.gain.setValueAtTime(.14, at + 3); g.gain.linearRampToValueAtTime(0, at + 4.1); },
    boom: at => { const to = far(0, .8); tone(at, 2.2, 120, 28, .8, to, 'sine', .004); puffOf(at, .5, 'lowpass', 3800, 200, .4, .6, to, white); puffOf(at + .04, 3, 'lowpass', 420, 50, .6, .8, to); },
    gun: (at, v = 1) => { const to = far(rnd(-.5, .5), .45); puffOf(at, .09, 'highpass', 1200, 500, .5, .5*v, to, white); puffOf(at, .4, 'lowpass', 2400, 160, .5, .7*v, to); tone(at, .16, 190, 50, .5*v, to, 'sine', .002); puffOf(at + .16, 1.1, 'lowpass', 600, 120, .5, .14*v, to); },
    toot: (at, v = 1) => { const to = far(.1, .7); [[0, .35], [.5, 1.3]].forEach(([d, len]) => { [523, 622, 784].forEach(f => { tone(at + d, len, f*.985, f, .055*v, to, 'triangle', .05); }); puffOf(at + d, len, 'bandpass', 2600, 2300, 1.2, .1*v, to); }); },
    steam: (at, v = 1) => puffOf(at, 1.9, 'bandpass', 4200, 1500, .6, .26*v, far(-.1, .3), white),
    tap: (at, n = 6) => { let q = at; for(let i=0;i<n;i++){ const long = (i*7 + n) % 3 === 0; [0, long ? .15 : .06].forEach((d, j) => { tone(q + d, .02, j ? 1500 : 2100, 1200, .1, dry, 'square', .001); puffOf(q + d, .02, 'highpass', 2600, 1800, .7, .12, dry, white); }); q += long ? .27 : .17; } },
    clank: (at, v = 1) => { const to = far(rnd(-.2, .2), .3); [[620, .16], [1390, .1], [2270, .07], [3480, .04]].forEach(([f, a]) => tone(at, .5*620/f + .1, f, f*.995, a*v, to, 'sine', .001)); puffOf(at, .05, 'bandpass', 2600, 1800, 1, .35*v, to, white); },
    pop: at => { const to = far(rnd(-.3, .3), .3); tone(at, .12, 260, 900, .3, to, 'sine', .004); puffOf(at + .05, .5, 'bandpass', 2600, 700, .7, .4, to, white); [12, 16, 19, 24].forEach((n, i) => bell(at + .1 + i*.05, hz(n + 12), .02, 1.2)); },
    splat: at => { const to = far(0, .3); puffOf(at, .35, 'lowpass', 1600, 180, 2, .9, to); tone(at, .3, 200, 70, .4, to, 'sine', .004); tone(at + .22, .5, 300, 620, .1, to, 'triangle', .05); },
    whistle: at => { const o = far(.2, .4); tone(at, 2.4, 1900, 300, .07, o, 'sine', .1); },
    cheer: (at, v = 1) => { const to = far(rnd(-.2, .2), .4), a = filt('bandpass', 900, 1.2, to); puffOf(at, 2.6, 'bandpass', 800, 1300, .7, .4*v, to); for(let i=0;i<7;i++){ const f = rnd(210, 420); throat(at + rnd(0, .5), rnd(.8, 1.7), [f, f*1.35, f*1.2, f*.9], rnd(800, 1300), 1.6, .06*v, a); } },
    horn: at => { const to = far(.2, .7); [0, .95].forEach((d, i) => [174, 220].forEach(f => throat(at + d, i ? 1.5 : .7, [f*.97, f, f], 500, .9, .14, to))); },
    brush: at => { const to = far(0, .3); puffOf(at, .7, 'bandpass', 3000, 900, .8, .3, to, white); },
    tada: at => { [[0, 0], [4, 0], [7, 0], [12, 0], [0, .22], [4, .22], [7, .22], [12, .22], [16, .22]].forEach(([n, d]) => key1(at + d, n, .34, d ? 2.2 : .2, dry)); },
    flowers: at => { [0, 4, 7, 12, 16, 19, 24, 19, 16, 12, 16, 19, 24, 28].forEach((n, i) => bell(at + i*.17 + rnd(0, .04), hz(n + 12), .026, 2.2)); },
    voices: at => { const to = far(0, .9), a = filt('bandpass', 620, 3, to), b = filt('bandpass', 1050, 5, to), g = gain(0); g.connect(a); g.connect(b); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12, at + 1.4); g.gain.setValueAtTime(.12, at + 3.2); g.gain.linearRampToValueAtTime(0, at + 6); [-12, -5, 0, 4, 7].forEach(n => [-9, 7].forEach(cents => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = cents + rnd(-3, 3); o.connect(g); o.start(at); o.stop(at + 6.1); })); },
  };

  /* the piano: one hammered string at five pitches, each stretched a little up and down, a touch out of tune with itself */
  const keys = gain(0, duck); keys.connect(send(.16)); let HAMMER = null;
  const strings = () => HAMMER ||= [-24, -12, 0, 12, 24].map(n => { const r = 22050, f = 261.63*2**(n/12), N = Math.floor(r*(2.6 - n*.03)), b = ctx.createBuffer(1, N, r), d = b.getChannelData(0); for(const [cents, a] of [[-3.5, .55], [4, .45]]) for(let h=1;h<=14;h++){ const w = 2*Math.PI*f*2**(cents/1200)*h*Math.sqrt(1 + h*h*.0005)/r; if(w > 2.6) break; const k = 2*Math.cos(w), amp = a*.3*Math.exp(-h*.33)*(h % 7 ? 1 : .2), fade = Math.exp(-(1.5 + n*.03 + h*.55)/r); let y1 = 0, y2 = Math.sin(-w), e = amp; for(let i=0;i<N;i++){ const y = k*y1 - y2; y2 = y1; y1 = y; e *= fade; d[i] += y*e*Math.min(1, i/40); } } for(let i=0;i<r*.012;i++) d[i] += (Math.random()*2 - 1)*.05*(1 - i/(r*.012)); for(let i=0;i<2000;i++) d[N - 1 - i] *= i/2000; return b; });
  function key1(at, n, v, len, to = keys){ const i = clampN(Math.round(n/12) + 2, 0, 4), s = ctx.createBufferSource(), g = gain(v, to); s.buffer = strings()[i]; s.playbackRate.value = 2**((n - (i - 2)*12)/12); s.connect(g); g.gain.setValueAtTime(v, at + len); g.gain.setTargetAtTime(0, at + len, .07); s.start(at); s.stop(at + len + .5); }
  const clampN = (x, a, b) => Math.max(a, Math.min(b, x));
  /* the organ: pipes that start at once, hold, and stop at once */
  const PIPES = ctx.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .55, .3, .34, .08, .16, .03, .12]));
  function pipe(at, n, v, len){ const o = ctx.createOscillator(), g = gain(0, keys); o.setPeriodicWave(PIPES); o.frequency.value = 261.63*2**(n/12); o.detune.value = rnd(-4, 4); o.connect(g); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .05); g.gain.setValueAtTime(v, at + len); g.gain.linearRampToValueAtTime(0, at + len + .14); o.start(at); o.stop(at + len + .16); }
  let band = '', barNo = 0;
  function playBar(at, B){ const round = Math.floor(barNo/B.bars.length), [ch, ...tuneBar] = B.bars[barNo++ % B.bars.length], root = +ch.slice(0, -1), C = CHORDS[ch.slice(-1)], b = B.beat, v = B.soft || 1, low = root > 6 ? root - 24 : root - 12, up = (B.up || 0) + (round % 3 === 2 ? 12 : 0), h = () => rnd(0, .012);
    if(B.pipe){ const bar = b*B.meter; pipe(at, low - (low > -14 ? 12 : 0), .075, bar*.97); pipe(at, low, .035, bar*.97); C.forEach(n => pipe(at, low + 12 + n, .024, bar*.95)); let q = at; tuneBar.forEach(([n, len]) => { pipe(q, n, .066, len*b*.93); if(round % 2) pipe(q, n - 12, .03, len*b*.93); q += len*b; }); return bar; }
    if(B.run) [0, 1, 2, 1, 2, 1].forEach((q, i) => { const L = [low, low + C[2], low + 12, low + 12 + C[1]]; key1(at + i*b/2 + h(), L[i ? 1 + q : 0], (i ? .2 : .3)*v, b*1.6); });
    else for(let i=0;i<B.meter;i++){ if(B.meter === 3 ? i === 0 : i % 2 === 0) key1(at + i*b, i ? low + C[2] - 12 : low - (low > -14 ? 12 : 0), .42*v, b*.9); else C.forEach(n => key1(at + i*b + h(), low + 12 + n, .16*v, b*.45)); }
    let q = at; tuneBar.forEach(([n, len]) => { if(n != null){ key1(q + h(), n + up, .44*v*(q === at ? 1.1 : .95), len*b*.92); if(round % 2 && !B.run && len >= 1) key1(q + h(), n + up - 12, .22*v, len*b*.9); if(len >= 3 && !B.run) [0, 1, 2, 3].forEach(i => key1(q + b*(1 + i*.5), n + up + (i % 2 ? 0 : C[1]), .16*v, b*.4)); } q += len*b; }); return b*B.meter; }

  /* the drone: one long pluck for each string, its overtones waking one after another */
  const pluck = f => { const r = 22050, n = Math.floor(r*4.5), b = ctx.createBuffer(1, n, r), d = b.getChannelData(0); for(let h=1;h<=16;h++){ const w = 2*Math.PI*f*h*(1 + h*h*.00002)/r, k = 2*Math.cos(w), amp = .2/h**.75; let y1 = Math.sin(-w), y2 = Math.sin(-2*w); for(let i=0;i<n;i++){ const y = k*y1 - y2, s = i/r; y2 = y1; y1 = y; const wake = Math.min(1, s/(.01 + h*.045)); d[i] += y*amp*wake*Math.exp(-s*(.55 + h*.09)); } } for(let i=0;i<r*.3;i++) d[n - 1 - i] *= i/(r*.3); return b; };
  const STRINGS = [hz(-17), hz(-12), hz(-12)*1.0015, hz(-24)].map(pluck);
  const drone = gain(0, tune), flute = gain(0, tune); drone.connect(send(.25)); flute.connect(send(.55));
  const reed = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, .3, .16, .05, .03]));
  function phrase(at, notes, beat){ // one breath: the notes slide into each other
    const o = ctx.createOscillator(), lp = filt('lowpass', 2600, .3, flute), g = gain(0, lp), shake = ctx.createOscillator(), depth = gain(0), air = ctx.createBufferSource(), af = filt('bandpass', 1200, 2.5), ag = gain(0, flute);
    o.setPeriodicWave(reed); o.connect(g); shake.frequency.value = 5.1; shake.connect(depth); depth.connect(o.detune); air.buffer = pink; air.loop = true; air.connect(af); af.connect(ag);
    let q = at; g.gain.setValueAtTime(0, at); o.frequency.setValueAtTime(hz(notes[0][0])*.97, at);
    notes.forEach(([n, len], i) => { const d = len*beat, f = hz(n), last = i === notes.length - 1, v = .15 - Math.max(0, n - 7)*.004; o.frequency.setTargetAtTime(f, q, i ? .045 : .03); af.frequency.setTargetAtTime(f*2, q, .05);
      g.gain.setTargetAtTime(v*.72, q, .03); g.gain.setTargetAtTime(v, q + .09, .1); ag.gain.setTargetAtTime(.05, q, .02); ag.gain.setTargetAtTime(.02, q + .1, .08); depth.gain.setTargetAtTime(0, q, .04); if(len >= 2) depth.gain.setTargetAtTime(17, q + d*.35, .35);
      if(last){ g.gain.setTargetAtTime(0, q + d*.7, d*.12); ag.gain.setTargetAtTime(0, q + d*.7, d*.1); } q += d; });
    for(const x of [o, shake, air]){ x.start(at); x.stop(q + .6); }
    return q - at;
  }

  const next = { sparks: 0, clash: 0, beat: 0, strum: 0, birds: 0, crickets: 0, bubbles: 0, drops: 0, hooves: 0, string: 0, flute: 0, drum: 0, band: 0, forge: 0, train: 0 }; const calls = { cow: [12, 30], elephant: [10, 24], snake: [7, 16], cat: [8, 18], thunder: [11, 26] }; const lerpN = (a, b, k) => a + (b - a)*k; let chuff = 0, own = null, step16 = 0, bar = 0, turn = 0, str = 0, mood = '', lines = 0;
  const every = (name, now, end, gap, fn) => { if(next[name] < now) next[name] = now + gap()*Math.random(); while(next[name] < end){ fn(next[name]); next[name] += gap(); } };
  const crosses = (t, dt, speed, off) => { const a = t*speed + off, n = Math.ceil(a); return n < a + dt*speed ? (n - a)/speed : -1; };
  /* s: { on, talk, mood, music, t (the film's clock), beds }: plan the sound from now until now + dt */
  function step(now, dt, s){
    const to = (p, v, slow) => p.setTargetAtTime(v, now, slow), L = s.beds || {}, end = now + dt;
    to(master.gain, s.on ? .9 : 0, s.on ? .5 : .16); to(duck.gain, s.talk ? .42 : 1, s.talk ? .12 : .5);
    Object.keys(level).forEach(n => to(level[n].gain, L[n] || 0, .7));
    const mine = PLAYERS[s.band] ? s.band : '', B = BAND[s.band], pm = B ? s.music ?? 1 : 0; if(hired && hired !== mine) own1(hired).stop(now); hired = mine; to(keys.gain, 1.05*pm, .25);
    const m = B || mine ? 0 : s.music ?? 1; to(drone.gain, .5*m, 1); to(flute.gain, m, .6);
    if(!s.on) return;
    if(mine) own1(mine).step(now, dt, s);
    if(L.birds > .02) every('birds', now, end, () => rnd(.7, 3.2)/Math.max(.25, L.birds), at => { const i = Math.random() < .1 ? 2 : [0, 1, 3][Math.floor(Math.random()*3)]; BIRDS[i](at, rnd(.03, .08)*(.5 + L.birds*.5), far(rnd(-.9, .9), rnd(.2, .5))); });
    if(L.crickets > .02) every('crickets', now, end, () => rnd(.55, .75), at => { const to = pan(rnd(-.8, .8), dry), f = rnd(4100, 4500); for(let i=0;i<4;i++) tone(at + i*.045, .035, f, f, .03*L.crickets, to); });
    if(L.river > .02) every('bubbles', now, end, () => rnd(.12, .7), at => tone(at, rnd(.04, .09), rnd(320, 800), rnd(700, 1400), rnd(.008, .028)*L.river, pan(rnd(-.7, .7), dry)));
    if(L.rain > .02) every('drops', now, end, () => rnd(.04, .16), at => tone(at, .035, rnd(1400, 2600), rnd(1000, 1700), rnd(.006, .02)*L.rain, pan(rnd(-.9, .9), dry)));
    if(L.hooves > .02) every('hooves', now, end, () => .46, at => [0, .1, .21].forEach((d, i) => hoof(at + d + rnd(0, .012), [.16, .13, .2][i]*L.hooves)));
    if(L.oar > .02){ const q = crosses(s.t, dt, 1.5/(2*Math.PI), 0); if(q >= 0) puffOf(now + q, 1.5, 'bandpass', 500, 1300, .9, .28*L.oar, far(.35, .2)); }
    if(L.arrows > .02){ const q = crosses(s.t, dt, 1.5, 0); if(q >= 0){ const o = far(-.25, .2); tone(now + q, .22, 230, 150, .18*L.arrows, o, 'triangle', .003); puffOf(now + q, .22, 'bandpass', 3200, 1300, 2, .38*L.arrows, o); puffOf(now + q + .27, .3, 'bandpass', 1500, 700, .8, .16*L.arrows, o); } }
    if(L.fire > .02) every('sparks', now, end, () => rnd(.03, .22), at => puffOf(at, rnd(.012, .04), 'bandpass', rnd(1500, 4200), rnd(900, 1500), 1.5, rnd(.1, .5)*L.fire, pan(rnd(-.5, .5), dry), white));
    if(L.battle > .02){ every('clash', now, end, () => rnd(.25, 1.6)/Math.max(.3, L.battle), at => HITS.clang(at, L.battle)); every('beat', now, end, () => .42, at => { const v = [1, 0, .4, .55, 0, .75, .4, 0][step16++ % 8]; if(v) skin(at, v > .7 ? 58 : 92, .26*v*L.battle, .6); }); }
    if(L.guitar > .02) every('strum', now, end, () => .44, at => { const C = [[-12, -5, 0, 4], [-7, 0, 5, 9], [-12, -5, 0, 4], [-5, 2, 7, 11]][Math.floor(bar/8) % 4], up = bar++ % 2; (up ? C.slice(1) : [C[0] - 12]).forEach((n, i) => { const b = ctx.createBufferSource(), g = gain(0, dry); g.connect(send(.2)); b.buffer = STRINGS[1]; b.playbackRate.value = 2**((n + 12 + key)/12); g.gain.setValueAtTime((up ? .28 : .5)*L.guitar, at + i*.012); g.gain.setTargetAtTime(0, at + (up ? .12 : .4), .07); b.connect(g); b.start(at + i*.012); b.stop(at + 1.2); }); });
    if(L.train > .02) every('train', now, end, () => lerpN(.42, .17, L.train), at => { const n = chuff++ % 4, o = pan(-.1, dry); puffOf(at, .13, 'bandpass', n ? 700 : 950, 380, .8, (n ? .3 : .5)*L.train, o); if(!n) [0, .09].forEach(d => { puffOf(at + d, .04, 'bandpass', 2300, 1500, 3, .22*L.train, o, white); tone(at + d, .05, 150, 80, .16*L.train, o, 'sine', .002); }); });
    if(L.forge > .02) every('forge', now, end, () => rnd(.38, .62), at => { const v = rnd(.6, 1.5)*L.forge; HITS.clang(at, v); tone(at, .12, 190, 90, .1*v, dry, 'sine', .003); });
    if(B && pm > .02){ if(band !== s.band){ band = s.band; barNo = 0; next.band = Math.max(next.band, now + .1); } if(next.band < now) next.band = now + .05; while(next.band < end) next.band += playBar(next.band, B); } else if(!B) band = '';
    for(const n in calls){ if(!(L[n] > .1)){ calls[n].at = 0; continue; } if(!calls[n].at) calls[n].at = now + rnd(.5, 4); if(calls[n].at < end){ HITS[n](Math.max(now, calls[n].at)); calls[n].at = end + rnd(...calls[n]); } }
    if(m > .02){
      every('string', now, end, () => str % 4 === 0 ? 1.5 : .95, at => { const b = ctx.createBufferSource(), g = gain(str % 4 === 3 ? .8 : .6, drone); b.buffer = STRINGS[str++ % 4]; b.playbackRate.value = 2**(key/12); b.connect(g); b.start(at); });
      if(s.mood !== mood){ mood = s.mood; turn = 0; next.flute = Math.max(next.flute, now + 1.2); }
      if(next.flute < now) next.flute = now + .4;
      const P = PHRASES[mood]; if(P && next.flute < end){ const slow = { sorrow: .78, tense: .78, merry: .3 }[mood] || .62; next.flute += phrase(next.flute, own ? own(mood) : P[turn++ % P.length], slow) + (mood === 'merry' ? rnd(.6, 1.6) : rnd(2.2, 4.8)); }
      if(mood === 'merry') every('drum', now, end, () => .3, at => { const v = [1, 0, .5, .6, 0, .5, .8, 0][lines++ % 8]; if(v) skin(at, v > .7 ? 105 : 190, .13*v*m, .28); });
      if(mood === 'tense') every('drum', now, end, () => [1.2, .4, 1.6][lines++ % 3], at => skin(at, 62, .3*m, .9));
    }
  }
  /* a film's own musicians (Sound.player): while a scene names them, they play instead of the flute, the drone and the piano */
  const crew = {}; let hired = '';
  const own1 = name => crew[name] ||= PLAYERS[name]({ ctx, gain, filt, out: gain(1, duck), hall: send(1) });
  /* a part's own key and tune; no seed: the phrases written out above, in D */
  function part(seed){ key = seed == null ? 0 : [-3, -2, 0, 2, 3][seed % 5]; own = seed == null ? null : theme(seed); chord.forEach(([o, n]) => { o.frequency.value = hz(n); }); }
  return { step, part, hit: (name, at, ...o) => HITS[name](at, ...o) };
}

/* ---------- what the film tells us, and the two buttons ---------- */
const SCORES = {}, score = (part, scenes, own) => { SCORES[part] = scenes; scenes.own = own; }; // own: use the part's own tune
let auto = null; const setAuto = fn => { const old = auto; auto = fn; return old; }; // answers with the one before, so that a film can add to it
const PLAYERS = {}, player = (name, make) => { PLAYERS[name] = make; };
const seedOf = s => [...s].reduce((a, ch) => Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
const seed = p => SCORES[p] && !SCORES[p].own ? null : seedOf(p);
const known = () => !!f && !!(SCORES[f.part] || auto);
const entry = () => f && (SCORES[f.part] ? SCORES[f.part][f.scene] : auto && auto(f, heard)) || {};
/* what is in the picture: a drawing says Sound.hear('fire', loudness), and it is heard for as long as it is drawn */
let heard = {}, hearing = {}; const hear = (name, v = 1) => { if(music) hearing[name] = Math.max(hearing[name] || 0, v); };
let ctx = null, eng = null, music = false, voice = false, f = null, planned = 0, was = null, box, mBtn, vBtn, note;
const play = () => document.querySelector('#player button').getAttribute('aria-label') === 'Pause';
const running = () => known() && (f.still || play());

/* ---------- the narrator ---------- */
const synth = window.speechSynthesis; let card = null, done = false, speech = null, from = 0;
const goodVoice = v => { const l = v.lang.replace('_', '-').toLowerCase(); if(!l.startsWith('en')) return -1; // an Indian English voice says the names best
  return (l === 'en-in' ? 4 : 0) + (/natural|enhanced|premium|neural|siri/i.test(v.name) ? 3 : 0) + (/google/i.test(v.name) ? 1 : 0) + (v.default ? 1 : 0) + (l === 'en-us' || l === 'en-gb' ? 1 : 0) - (/eloquence|espeak|compact|novelty/i.test(v.name + v.voiceURI) ? 3 : 0); };
const indic = d => d.lang && d.lang !== 'en', hindi = v => /^(sa|hi|mr|ne)/i.test(v.lang) ? (/^hi/i.test(v.lang) ? 4 : 0) + (/natural|enhanced|premium|neural|google/i.test(v.name) ? 1 : 0) : -1; // Hindi voices read the Sanskrit letters
const best = score => synth.getVoices().reduce((a, v) => score(v) > (a ? score(a) : -1) ? v : a, null);
const pickVoice = () => best(goodVoice);
let lastWho = '';
const words = d => (d.start ? `${d.title.replace(/\s*·\s*/g, ', ')}. ${d.big}.` : [d.who && d.who !== lastWho ? d.who + '.' : '', d.voice || '', d.text || d.count || ''].join(' ')).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').trim();
function hush(){ if(speech){ speech = null; synth.cancel(); } }
function read(){
  const d = card, u = new SpeechSynthesisUtterance(words(d)), other = indic(d), v = other ? best(hindi) : pickVoice(), length = u.text.length; if(other && !v && synth.getVoices().length){ done = true; return tell('This device has no Hindi voice, so it cannot read the verses.'); }
  if(v){ u.voice = v; u.lang = v.lang; } else u.lang = other ? 'hi-IN' : 'en-US'; u.rate = other ? .8 : .95;
  const me = speech = { u, since: performance.now(), begun: false, limit: 5000 + length*130 }; // u is kept here, or some browsers forget it and never say it is over
  const over = () => { if(speech === me){ speech = null; done = true; lastWho = d.who || ''; } };
  u.onstart = () => { me.begun = true; }; u.onend = over;
  u.onerror = e => { if(speech !== me) return; if(e.error === 'canceled' || e.error === 'interrupted') return over(); noVoice(); };
  synth.speak(u);
}
function noVoice(){ hush(); voice = false; show(); tell('This browser has no built-in voice. Try Chrome, Safari or Edge.'); }
function narrate(){
  if(!voice) return; const now = performance.now(), d = f && f.q.cards.find(d => !d.end && f.at >= d.a && f.at < d.b) || null;
  if(!running()){ hush(); from = now; return; }
  if(d !== card){ hush(); card = d; done = false; from = now + 250; } // the short wait lets a viewer who is skipping get past
  if(!card || done) return;
  if(!speech && now >= from) read();
  if(speech && !speech.begun && now - speech.since > 5000 && !synth.speaking) return noVoice();
  if(speech && now - speech.since > speech.limit){ hush(); done = true; return; }
  if((card.b - f.at)*f.q.len < (card.hold || .22)) Player.hold(); // the card stays until it has been read out
}

/* ---------- the scene sounds ---------- */
function plan(){
  if(!ctx) return; const on = music && running() && !document.hidden, now = ctx.currentTime, e = entry(), beds = {};
  BEDS.forEach(n => { const v = e[n]; if(v) beds[n] = Math.max(0, typeof v === 'function' ? v(f.k) : v); });
  if(planned < now) planned = now + .02; const dt = now + .3 - planned; if(dt <= 0) return;
  eng.step(planned, dt, { on, talk: !!speech, mood: e.mood, band: e.band, part: e.part, music: typeof e.music === 'function' ? e.music(f.k) : e.music, t: f ? f.t + planned - now : 0, beds }); planned += dt;
}
function hits(){ // a single sound plays when the film itself passes its moment, not when a viewer jumps over it
  if(ctx && music && running() && was && was.part === f.part){ const near = was.scene === f.scene ? f.k - was.k : f.scene === was.scene + 1 ? f.k : -1; if(near > 0 && near < .08) (SCORES[f.part]?.[f.scene]?.at || []).forEach(([k, name, ...o]) => { if(f.k >= k && (was.scene !== f.scene || was.k < k)) eng.hit(name, ctx.currentTime + .02, ...o); }); }
  was = { part: f.part, scene: f.scene, k: f.k };
}
const SEEN = { conch: ['conch', 25], rise: ['rise', 9], lightning: ['thunder', 5] }, last = {}; // heard once when it comes into the picture
function tick(now){ const moved = !f || f.part !== now.part; f = now; if(moved){ show(); eng?.part(seed(f.part)); } heard = hearing; hearing = {};
  if(music && ctx && !SCORES[f.part] && running()) for(const n in SEEN) if(heard[n] > .15 && !(last[n] > ctx.currentTime)){ last[n] = ctx.currentTime + SEEN[n][1]; eng.hit(SEEN[n][0], ctx.currentTime + .02); }
  hits(); narrate(); }
/* the films without captions: their verses are what the narrator reads */
function film(part, scene, k, sc, t, still){ sc.told ||= { len: sc.w, cards: sc.verses.map(v => ({ text: v.el.firstChild.textContent.replace(/\n/g, ' '), lang: v.el.lang, a: v[1] + .02, b: v[2], hold: .14*(v[2] - v[1])*sc.w + .08 })) }; tick({ part, scene, k, at: k, q: sc.told, t, still }); }

function wakeUp(){ if(!ctx){ const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return false; try { navigator.audioSession.type = 'playback'; } catch {} ctx = new AC(); eng = engine(ctx, ctx.destination); if(f) eng.part(seed(f.part)); setInterval(plan, 100); } ctx.resume(); return true; }
let hideNote = 0; const tell = t => { note.textContent = t; note.hidden = false; clearTimeout(hideNote); hideNote = setTimeout(() => { note.hidden = true; }, 7000); };
function show(){ const here = known(); for(const [b, on, name] of [[mBtn, music, 'Music'], [vBtn, voice, 'Narrator']]){ b.hidden = !here; b.setAttribute('aria-pressed', on); b.title = `${name}: ${on ? 'on' : 'off'}`; } }

const css = document.createElement('style'); css.textContent = `
#player button.snd{min-width:44px;padding:0 .85em;gap:.45em;background:none;box-shadow:inset 0 0 0 1.5px rgba(74,29,40,.28)}
#player button.snd[hidden]{display:none}
#player button.snd:hover{background:#F6E6C8}
#player button.snd[aria-pressed=true]{background:#F2C46B;box-shadow:none}
#player button.snd svg{width:1.25em;height:1.25em;flex:none}
#player button.snd[aria-pressed=true] .off{display:none}
#player:has(.snd:not([hidden])){padding-right:6px}
#player .snd + .snd{margin-left:-6px}
#sound-note{position:fixed;left:14px;bottom:84px;z-index:4;max-width:min(80vw,22em);padding:.7em 1.1em;border-radius:14px;background:rgba(255,250,240,.96);box-shadow:0 10px 26px -14px rgba(74,29,40,.6);font:500 1rem/1.35 'Karla',system-ui,sans-serif;color:#4A1D28}
@media (max-width:640px){#player{gap:8px}#player button.snd{width:44px;padding:0;justify-content:center}#player button.snd span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#player .snd + .snd{margin-left:-2px}#player input{min-width:0}}`;
document.head.appendChild(css);
const slash = '<path class="off" d="M2.5 2.5l15 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
const make = (name, art, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'snd'; b.hidden = true; b.innerHTML = `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">${art}${slash}</svg><span>${name}</span>`; b.onclick = fn; b.addEventListener('keydown', e => { if(e.key === ' ') e.stopPropagation(); }); box.append(b); return b; };
box = document.getElementById('player');
mBtn = make('Music', '<path d="M7.5 15V4.5l8.5-2V13" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="5.4" cy="15" rx="2.6" ry="2.1" fill="currentColor"/><ellipse cx="13.9" cy="13" rx="2.6" ry="2.1" fill="currentColor"/>', () => { if(!wakeUp()) return tell('This browser cannot play the music.'); music = !music; show(); plan(); });
vBtn = make('Narrator', '<circle cx="7" cy="6.2" r="3.2" fill="currentColor"/><path d="M1.6 17c.3-3.6 2.4-5.4 5.4-5.4s5.1 1.800 5.400 5.400z" fill="currentColor"/><path d="M13 4.200c1 1.200 1 2.900 0 4.100M15.600 2.400c2 2.300 2 5.400 0 7.700" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/>', () => {
  if(voice){ voice = false; hush(); card = null; return show(); }
  if(!synth || !window.SpeechSynthesisUtterance) return tell('This browser has no built-in voice. Try Chrome, Safari or Edge.');
  voice = true; card = null; lastWho = ''; show(); narrate(); from = 0; narrate(); }); // the first words must start inside the tap, or phones refuse
note = document.createElement('p'); note.id = 'sound-note'; note.setAttribute('role', 'status'); note.hidden = true; note.style.margin = 0; document.body.append(note);
setInterval(() => { if(voice && f?.still) narrate(); }, 200); // with reduced motion the film only draws when it is scrolled
if(synth) synth.getVoices(); // some browsers only load their voices once asked
document.addEventListener('visibilitychange', () => { if(document.hidden){ hush(); ctx?.suspend(); } else if(music) ctx?.resume(); });
addEventListener('pagehide', () => { voice = false; hush(); ctx?.suspend(); });
return { score, player, auto: setAuto, hear, tick, film, engine, SCORES, BEDS, state: () => ({ f, heard, entry: entry() }) };
})();
