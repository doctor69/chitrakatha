/* Sound: shared by every film. Everything starts silent. Two buttons in the player bar:
   Music (scene sounds and soft music) and Narrator (the voice built into the device).
   All sounds are made here in the browser, so there are no recordings and nothing to license.

   A film gives each part its sounds with Sound.score(part, [one entry per scene]) and calls Sound.tick(...) every frame.
   A scene's entry: { mood, music, at: [[k, 'chime', 2], ...], river: .6, birds: k => ..., ... }
     mood   calm, love, sorrow, heaven, tense: the scale and phrases of the flute
     music  how loud the flute and drone are (1 if left out)
     at     single sounds, each at one moment of the scene
     beds   river, wind, rain, storm, air, wheels, birds, crickets, hooves, oar, arrows: 0..1, or a function of k */
const Sound = (() => {
const BEDS = ['river', 'wind', 'rain', 'storm', 'air', 'wheels', 'birds', 'crickets', 'hooves', 'oar', 'arrows'];
const SA = 293.66, hz = n => SA*2**(n/12);
const PHRASES = { // [steps above Sa, beats]
  calm: [[[7,1],[9,1],[12,3],[9,1],[7,1],[4,3]], [[4,1],[7,1],[9,2],[7,1],[4,1],[2,1],[0,3]], [[0,1],[2,1],[4,2],[7,3],[9,.5],[7,.5],[4,1],[2,3]]],
  love: [[[2,1],[5,1],[7,2],[11,1],[12,3]], [[12,1],[10,1],[9,1],[7,2],[5,1],[4,1],[2,2],[0,3]], [[7,1],[9,.5],[7,.5],[5,1],[4,1],[2,3]]],
  sorrow: [[[7,2],[3,1],[2,1],[0,4]], [[0,1],[2,1],[3,3],[2,1],[-3,1],[0,4]], [[12,2],[9,1],[7,3],[3,1],[2,3]]],
  heaven: [[[-1,1],[2,1],[4,2],[6,1],[7,3]], [[7,1],[6,1],[4,2],[2,1],[-1,1],[0,4]], [[7,1],[11,1],[12,4],[11,1],[7,3]]],
  tense: [[[0,3],[1,3],[0,4]], [[5,2],[4,1],[1,4],[0,4]], [[7,2],[8,3],[7,1],[5,1],[4,4]]],
};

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
  const level = {}, bed = (name, make) => { const g = gain(0, dry); level[name] = g; make(g); };
  const loop = (buf, speed, to) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = speed; s.connect(to); s.start(0, Math.random()*3); };
  const sway = (param, speed, depth) => { const o = ctx.createOscillator(), g = gain(depth); o.frequency.value = speed; o.connect(g); g.connect(param); o.start(); };
  bed('river', g => { loop(pink, 1, filt('highpass', 140, .5, filt('lowpass', 800, .4, gain(.42, g)))); const lap = gain(.3, g); sway(lap.gain, .19, .13); sway(lap.gain, .43, .08); loop(pink, .83, filt('bandpass', 1500, .7, lap)); loop(white, .9, filt('bandpass', 3800, .8, gain(.018, g))); });
  bed('wind', g => { const swell = gain(.6, g), f = filt('bandpass', 430, 1.3, swell); sway(f.frequency, .071, 190); sway(swell.gain, .11, .3); loop(pink, .7, f); });
  bed('rain', g => { loop(white, 1, filt('highpass', 2200, .4, filt('lowpass', 8500, .4, gain(.085, g)))); loop(pink, 1.2, filt('bandpass', 900, .5, gain(.3, g))); });
  bed('storm', g => { const howl = gain(.9, g), f = filt('bandpass', 520, 2.6, howl); sway(f.frequency, .17, 230); sway(howl.gain, .23, .4); loop(pink, .9, f); loop(pink, .4, filt('lowpass', 95, .7, gain(1.5, g))); });
  bed('air', g => { const f = filt('lowpass', 850, .4, gain(.055, g)); g.connect(send(.5)); sway(f.frequency, .06, 260); [-12, -5, 0, 4, 7].forEach((n, i) => [-4, 4].forEach(cents => { const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = hz(n); o.detune.value = cents + i; o.connect(f); o.start(); })); });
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
  const HITS = { // single moments
    chime: (at, n = 0) => { const N = [0, 2, 4, 7, 9, 12, 14, 16]; bell(at, hz(12 + N[n % 8]), .085); bell(at + .13, hz(19 + N[n % 8]), .035); },
    rise: at => { const to = far(0, .4); puffOf(at, 2.4, 'bandpass', 380, 2300, .8, .5, to); for(let i=0;i<9;i++) tone(at + rnd(.3, 2.2), .07, rnd(420, 900), rnd(1000, 1700), .035, to); },
    sink: at => { const to = far(0, .4); puffOf(at, 2.6, 'bandpass', 1900, 260, .8, .5, to); for(let i=0;i<12;i++) tone(at + rnd(.4, 2.4), .08, rnd(300, 700), rnd(700, 1200), .035, to); },
    splash: at => { const to = far(-.2, .3); puffOf(at, .9, 'bandpass', 1700, 600, .7, .32, to); for(let i=0;i<5;i++) tone(at + rnd(.1, .7), .06, rnd(500, 900), rnd(900, 1500), .03, to); },
    fall: at => { const to = far(0, .7); [16, 14, 12, 9, 7, 4, 2, 0].forEach((n, i) => bell(at + i*.22, hz(n + 12), .035, 2.2)); puffOf(at, 3.6, 'bandpass', 2600, 400, 1.2, .16, to); },
    gong: at => { const to = far(0, .6); [[1, .22], [1.48, .1], [2.09, .09], [2.9, .04]].forEach(([m, a]) => tone(at, 4.6/m, 73.4*m, 72.6*m, a, to, 'sine', .02)); },
    thunder: at => { const to = far(rnd(-.4, .4), .5); puffOf(at, .5, 'lowpass', 1500, 200, .4, .2, to, white); puffOf(at + .08, 4.2, 'lowpass', 240, 45, .6, .6, to); puffOf(at + .8, 3.2, 'lowpass', 160, 50, .6, .4, to); },
    drum: (at, v = .5) => skin(at, 68, v, 1.1),
    conch: at => { const to = far(.1, .8), f = filt('lowpass', 500, .8, to), g = gain(0, f), o = ctx.createOscillator(), o2 = ctx.createOscillator(); f.frequency.setValueAtTime(350, at); f.frequency.linearRampToValueAtTime(1300, at + 1.2); f.frequency.linearRampToValueAtTime(420, at + 4); o.type = o2.type = 'sawtooth'; for(const [x, m] of [[o, 1], [o2, 1.004]]){ x.frequency.setValueAtTime(205*m, at); x.frequency.exponentialRampToValueAtTime(220*m, at + .5); x.frequency.setValueAtTime(220*m, at + 3.2); x.frequency.exponentialRampToValueAtTime(208*m, at + 4.1); x.connect(g); x.start(at); x.stop(at + 4.2); } g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.085, at + .6); g.gain.setValueAtTime(.085, at + 3); g.gain.linearRampToValueAtTime(0, at + 4.1); },
    flowers: at => { [0, 4, 7, 12, 16, 19, 24, 19, 16, 12, 16, 19, 24, 28].forEach((n, i) => bell(at + i*.17 + rnd(0, .04), hz(n + 12), .026, 2.2)); },
    voices: at => { const to = far(0, .9), a = filt('bandpass', 620, 3, to), b = filt('bandpass', 1050, 5, to), g = gain(0); g.connect(a); g.connect(b); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.12, at + 1.4); g.gain.setValueAtTime(.12, at + 3.2); g.gain.linearRampToValueAtTime(0, at + 6); [-12, -5, 0, 4, 7].forEach(n => [-9, 7].forEach(cents => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(n); o.detune.value = cents + rnd(-3, 3); o.connect(g); o.start(at); o.stop(at + 6.1); })); },
  };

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

  const next = { birds: 0, crickets: 0, bubbles: 0, drops: 0, hooves: 0, string: 0, flute: 0, drum: 0 }; let turn = 0, str = 0, mood = '', lines = 0;
  const every = (name, now, end, gap, fn) => { if(next[name] < now) next[name] = now + gap()*Math.random(); while(next[name] < end){ fn(next[name]); next[name] += gap(); } };
  const crosses = (t, dt, speed, off) => { const a = t*speed + off, n = Math.ceil(a); return n < a + dt*speed ? (n - a)/speed : -1; };
  /* s: { on, talk, mood, music, t (the film's clock), beds }: plan the sound from now until now + dt */
  function step(now, dt, s){
    const to = (p, v, slow) => p.setTargetAtTime(v, now, slow), L = s.beds || {}, end = now + dt;
    to(master.gain, s.on ? .9 : 0, s.on ? .5 : .16); to(duck.gain, s.talk ? .42 : 1, s.talk ? .12 : .5);
    Object.keys(level).forEach(n => to(level[n].gain, L[n] || 0, .7));
    const m = s.music ?? 1; to(drone.gain, .5*m, 1); to(flute.gain, m, .6);
    if(!s.on) return;
    if(L.birds > .02) every('birds', now, end, () => rnd(.7, 3.2)/Math.max(.25, L.birds), at => { const i = Math.random() < .1 ? 2 : [0, 1, 3][Math.floor(Math.random()*3)]; BIRDS[i](at, rnd(.02, .058)*(.5 + L.birds*.5), far(rnd(-.9, .9), rnd(.2, .5))); });
    if(L.crickets > .02) every('crickets', now, end, () => rnd(.55, .75), at => { const to = pan(rnd(-.8, .8), dry), f = rnd(4100, 4500); for(let i=0;i<4;i++) tone(at + i*.045, .035, f, f, .012*L.crickets, to); });
    if(L.river > .02) every('bubbles', now, end, () => rnd(.12, .7), at => tone(at, rnd(.04, .09), rnd(320, 800), rnd(700, 1400), rnd(.008, .028)*L.river, pan(rnd(-.7, .7), dry)));
    if(L.rain > .02) every('drops', now, end, () => rnd(.04, .16), at => tone(at, .035, rnd(1400, 2600), rnd(1000, 1700), rnd(.006, .02)*L.rain, pan(rnd(-.9, .9), dry)));
    if(L.hooves > .02) every('hooves', now, end, () => .46, at => [0, .1, .21].forEach((d, i) => hoof(at + d + rnd(0, .012), [.16, .13, .2][i]*L.hooves)));
    if(L.oar > .02){ const q = crosses(s.t, dt, 1.5/(2*Math.PI), 0); if(q >= 0) puffOf(now + q, 1.5, 'bandpass', 500, 1300, .9, .28*L.oar, far(.35, .2)); }
    if(L.arrows > .02){ const q = crosses(s.t, dt, 1.5, 0); if(q >= 0){ const o = far(-.25, .2); tone(now + q, .22, 230, 150, .12*L.arrows, o, 'triangle', .003); puffOf(now + q, .22, 'bandpass', 3200, 1300, 2, .26*L.arrows, o); puffOf(now + q + .27, .3, 'bandpass', 1500, 700, .8, .16*L.arrows, o); } }
    if(m > .02){
      every('string', now, end, () => str % 4 === 0 ? 1.5 : .95, at => { const b = ctx.createBufferSource(), g = gain(str % 4 === 3 ? .8 : .6, drone); b.buffer = STRINGS[str++ % 4]; b.connect(g); b.start(at); });
      if(s.mood !== mood){ mood = s.mood; turn = 0; next.flute = Math.max(next.flute, now + 1.2); }
      if(next.flute < now) next.flute = now + .4;
      const P = PHRASES[mood]; if(P && next.flute < end){ const slow = mood === 'sorrow' || mood === 'tense' ? .78 : .62; next.flute += phrase(next.flute, P[turn++ % P.length], slow) + rnd(2.2, 4.8); }
      if(mood === 'tense') every('drum', now, end, () => [1.2, .4, 1.6][lines++ % 3], at => skin(at, 62, .3*m, .9));
    }
  }
  return { step, hit: (name, at, ...o) => HITS[name](at, ...o) };
}

/* ---------- what the film tells us, and the two buttons ---------- */
const SCORES = {}, score = (part, scenes) => { SCORES[part] = scenes; };
let ctx = null, eng = null, music = false, voice = false, f = null, planned = 0, was = null, box, mBtn, vBtn, note;
const play = () => document.querySelector('#player button').getAttribute('aria-label') === 'Pause';
const running = () => !!f && !!SCORES[f.part] && (f.still || play());

/* ---------- the narrator ---------- */
const synth = window.speechSynthesis; let card = null, done = false, speech = null, from = 0;
const goodVoice = v => { const l = v.lang.replace('_', '-').toLowerCase(); if(!l.startsWith('en')) return -1; // an Indian English voice says the names best
  return (l === 'en-in' ? 4 : 0) + (/natural|enhanced|premium|neural|siri/i.test(v.name) ? 3 : 0) + (/google/i.test(v.name) ? 1 : 0) + (v.default ? 1 : 0) + (l === 'en-us' || l === 'en-gb' ? 1 : 0) - (/eloquence|espeak|compact|novelty/i.test(v.name + v.voiceURI) ? 3 : 0); };
const pickVoice = () => synth.getVoices().reduce((a, v) => goodVoice(v) > (a ? goodVoice(a) : -1) ? v : a, null);
let lastWho = '';
const words = d => (d.start ? `${d.title.replace(/\s*·\s*/g, ', ')}. ${d.big}.` : [d.who && d.who !== lastWho ? d.who + '.' : '', d.voice || '', d.text || d.count || ''].join(' ')).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').trim();
function hush(){ if(speech){ speech = null; synth.cancel(); } }
function read(){
  const d = card, u = new SpeechSynthesisUtterance(words(d)), v = pickVoice(), length = u.text.length; if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-US'; u.rate = .95;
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
  if((card.b - f.at)*f.q.len < .22) Player.hold(); // the card stays until it has been read out
}

/* ---------- the scene sounds ---------- */
function plan(){
  if(!ctx) return; const on = music && running() && !document.hidden, now = ctx.currentTime, e = f && SCORES[f.part]?.[f.scene] || {}, beds = {};
  BEDS.forEach(n => { const v = e[n]; if(v) beds[n] = Math.max(0, typeof v === 'function' ? v(f.k) : v); });
  if(planned < now) planned = now + .02; const dt = now + .3 - planned; if(dt <= 0) return;
  eng.step(planned, dt, { on, talk: !!speech, mood: e.mood, music: typeof e.music === 'function' ? e.music(f.k) : e.music, t: f ? f.t + planned - now : 0, beds }); planned += dt;
}
function hits(){ // a single sound plays when the film itself passes its moment, not when a viewer jumps over it
  if(ctx && music && running() && was && was.part === f.part){ const near = was.scene === f.scene ? f.k - was.k : f.scene === was.scene + 1 ? f.k : -1; if(near > 0 && near < .08) (SCORES[f.part][f.scene]?.at || []).forEach(([k, name, ...o]) => { if(f.k >= k && (was.scene !== f.scene || was.k < k)) eng.hit(name, ctx.currentTime + .02, ...o); }); }
  was = { part: f.part, scene: f.scene, k: f.k };
}
function tick(now){ const moved = !f || f.part !== now.part; f = now; if(moved) show(); hits(); narrate(); }

function wakeUp(){ if(!ctx){ const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return false; try { navigator.audioSession.type = 'playback'; } catch {} ctx = new AC(); eng = engine(ctx, ctx.destination); setInterval(plan, 100); } ctx.resume(); return true; }
let hideNote = 0; const tell = t => { note.textContent = t; note.hidden = false; clearTimeout(hideNote); hideNote = setTimeout(() => { note.hidden = true; }, 7000); };
function show(){ const here = !!(f && SCORES[f.part]); for(const [b, on, name] of [[mBtn, music, 'Music'], [vBtn, voice, 'Narrator']]){ b.hidden = !here; b.setAttribute('aria-pressed', on); b.title = `${name}: ${on ? 'on' : 'off'}`; } }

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
return { score, tick, engine, SCORES, BEDS };
})();
