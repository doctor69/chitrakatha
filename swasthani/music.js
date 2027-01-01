/* Temple music for the Swasthani: a bhajan for each chapter, in a raga of its own.
   Tanpura, harmonium, bansuri, tabla, manjira, temple bells, a conch, and a small group that hums the answer without words.
   Every tune here was written for this film and every sound is made from numbers, so there are no recordings and nothing to license.
   Sound (../shared/sound.js) calls step() with what the scene asks for; notes() is the same music as plain samples, so it can be measured without a browser. */
const Temple = (() => {
const TAU2 = Math.PI*2, SR = 24000, HI = 44100;
/* the twelve steps in just tuning, as a tanpura makes them */
const JUST = [1, 16/15, 9/8, 6/5, 5/4, 4/3, 45/32, 3/2, 8/5, 5/3, 9/5, 15/8], LET = { S: 0, r: 1, R: 2, g: 3, G: 4, m: 5, M: 6, P: 7, d: 8, D: 9, n: 10, N: 11 };
const ratio = n => JUST[((n % 12) + 12) % 12]*2**Math.floor(n/12);
/* A tune: sthayi (a, b) and antara (c, d). Sixteen beats a line. - holds the note, a comma is the octave below, a quote the octave above, ~ joins two notes in one beat */
const RAGA = {
  bhupali: ["G - R S R - S D, S - R G G - - -", "G P D P G - R - S R G R S - - -", "G - P D S' - S' - D S' R' S' D - P -", "S' D P G P - G R S R G R S - - -"],
  yaman: ["N, R G - R - G M P - M G R - - -", "G M P - M G R - N, R G R S - - -", "M - D N S' - S' - N R' G' R' S' - - -", "S' N D P M P G - R G R N, S - - -"],
  bhairav: ["G m d - P - m - G m P m G - r S", "S - r S G - m P G m r - S - - -", "P - d N S' - S' - N r' S' N d - P -", "S' N d P m P m G r G m r S - - -"],
  durga: ["m - R P m - R S D, - S R m - - -", "m P D - m - R - S R D, - S - - -", "m - P D S' - S' - R' - S' D P - m -", "S' D P m R - m P m R S D, S - - -"],
  khamaj: ["G - m P D - m G P - m G R - S -", "N, S G m P - D n D P m G m - G -", "G m D N S' - S' - P N S' R' n - D -", "S' n D P m - G - P m G R S - - -"],
  desh: ["R - m P n - D P m G R - G - S -", "R m P N S' - n D P D m G R - - -", "m - P N S' - S' - N S' R' S' n D P -", "R' - n D P - m G R - G N, S - - -"],
  kafi: ["P - m g R - m P D - P m g - R -", "S R g m P - D n D P m g R - S -", "m - P D n - S' - S' R' g' R' S' - - -", "n D P - m P D P g - R g S - - -"],
  bhairavi: ["g - r S n, S r - g m P m g - - -", "d - P m g m P - m g r - S - - -", "m - d n S' - S' - n S' r' S' d - P -", "S' n d P g - m P m g r n, S - - -"],
  sorrow: ["g - - R S - D, - S R g - R - - -", "P - D P g - R - S R g R S - - -", "g - P D S' - - - D S' R' S' D - P -", "S' D P g R - g P g R S D, S - - -"], // Shivaranjani
  tense: ["m - g m g - S - n, S d, n, S - - -", "g m d m g - m - g - S n, S - - -", "g m d n S' - - - n S' d n m - - -", "S' n d m g - m d m g S n, S - - -"], // Malkauns
};
const HOME = ['bhupali', 'yaman', 'bhairav', 'durga', 'khamaj', 'desh', 'kafi', 'bhairavi'], BEAT = { bhupali: .46, yaman: .5, bhairav: .52, durga: .47, khamaj: .44, desh: .48, kafi: .44, bhairavi: .52, sorrow: .66, tense: .62 };
const parse = s => { const out = []; let b = 0; for(const w of s.split(' ')){ if(w === '-') out[out.length - 1].len++; else if(w !== '.'){ const q = w.split('~'); q.forEach((x, i) => out.push({ at: b + i/q.length, len: 1/q.length, n: LET[x[0]] + (x[1] === "'" ? 12 : x[1] === ',' ? -12 : 0) })); } b++; } return out; };
const TUNE = Object.fromEntries(Object.entries(RAGA).map(([k, v]) => [k, v.map(parse)]));
const rng32 = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; };

/* ---------- waves: one turn of each instrument ---------- */
const turn = amps => { const N = 2048, w = new Float32Array(N + 1); let top = 0; for(let i=0;i<=N;i++){ let y = 0; amps.forEach((a, h) => { y += a*Math.sin(TAU2*(h + 1)*i/N + h*h*.7); }); w[i] = y; top = Math.max(top, Math.abs(y)); } return w.map(y => y/top); };
const REED = turn([1, .82, .7, .5, .46, .3, .3, .2, .17, .12, .1, .07, .05, .04]), FLUTE = turn([1, .24, .11, .035, .015]), THROAT = turn(Array.from({ length: 26 }, (_, h) => 1/(h + 1)**1.05));
const read = (w, p) => { const x = (p - Math.floor(p))*2048, i = x | 0; return w[i] + (w[i + 1] - w[i])*(x - i); };
/* a resonance: one formant of a throat */
const peak = (f, q) => { const w = TAU2*f/SR, al = Math.sin(w)/(2*q), a0 = 1 + al, b = al/a0, a1 = -2*Math.cos(w)/a0, a2 = (1 - al)/a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return x => { const y = b*(x - x2) - a1*y1 - a2*y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };

/* ---------- a line of melody, made little by little so that the picture never stops ---------- */
/* kind: harmonium, bansuri or group. T: notes. beat: seconds a beat. sa: the pitch of Sa. turns: small ornaments on long notes */
function cook(kind, T, beat, sa, seed = 1, turns = true){
  const R = rng32(seed), notes = [];
  T.forEach((x, i) => { const near = T[i + 1] || T[i - 1] || x; if(turns && x.len >= 3 && R() < .7){ const u = x.n + (near.n > x.n ? 2 : near.n < x.n ? -2 : 0); if(u !== x.n && T.some(q => (q.n - u) % 12 === 0)) return notes.push({ at: x.at, len: x.len*.5, n: x.n }, { at: x.at + x.len*.5, len: .25, n: u }, { at: x.at + x.len*.5 + .25, len: x.len*.5 - .25, n: x.n }); } notes.push(x); });
  const total = Math.max(...T.map(x => x.at + x.len))*beat, N = Math.floor((total + .5)*SR), out = new Float32Array(N), last = notes[notes.length - 1];
  const glide = kind === 'bansuri' ? .05 : kind === 'group' ? .075 : .006, cg = 1 - Math.exp(-1/(glide*SR)), up = 1 - Math.exp(-1/((kind === 'harmonium' ? .022 : kind === 'group' ? .08 : .04)*SR)), down = 1 - Math.exp(-1/((kind === 'group' ? .13 : .07)*SR));
  const mouths = kind === 'group' ? [[640, 5, 1], [1080, 8, .62], [2500, 9, .22]].map(([f, q, g]) => [peak(f, q), g]) : null;
  let i = 0, k = 0, f = sa*ratio(notes[0].n), env = 0, v = 0, p0 = 0, p1 = .3, p2 = .6, lp = 0, nz = 0, nz2 = 0;
  return { out, kind, seconds: total, get done(){ return i >= N; },
    run(max){ const end = Math.min(N, i + max);
      for(;i<end;i++){ const s = i/SR, b = s/beat; while(k < notes.length - 1 && b >= notes[k + 1].at) k++;
        const x = notes[k], since = (b - x.at)*beat, left = (x.at + x.len - b)*beat, goal = sa*ratio(x.n); f += (goal - f)*cg;
        const same = k && notes[k - 1].n === x.n && Math.abs(notes[k - 1].at + notes[k - 1].len - x.at) < .01, off = left < (x === last ? .16 : same || kind === 'harmonium' ? .035 : .012) || left < 0;
        env += ((off ? 0 : 1) - env)*(off ? down : up); const long = Math.min(1, Math.max(0, since - .28)*2.2); v += .001*(0 - v);
        const shake = kind === 'harmonium' ? 0 : long*(kind === 'bansuri' ? .009 : .007)*Math.sin(TAU2*(kind === 'bansuri' ? 4.9 : 5.4)*s + seed); const ff = f*(1 + shake);
        let y;
        if(kind === 'harmonium'){ p0 += ff/SR; p1 += ff*1.0022/SR; p2 += ff*.5/SR; const bellows = .88 + .12*Math.sin(TAU2*.23*s + seed); y = (read(REED, p0) + read(REED, p1)*.8 + read(REED, p2)*.55)*.42*bellows; lp += (y - lp)*.42; y = lp; }
        else if(kind === 'bansuri'){ p0 += ff/SR; nz += ((R() - .5) - nz)*.3; nz2 += (nz - nz2)*.08; y = read(FLUTE, p0)*(.82 + .06*Math.sin(TAU2*4.9*s)) + (nz - nz2)*(.1 + .35*Math.exp(-since*18)); }
        else { p0 += ff*.5/SR; p1 += ff*.5*(1.004 + .002*Math.sin(s*3.1))/SR; p2 += ff*(.996 + .002*Math.sin(s*2.3))/SR; const raw = read(THROAT, p0) + read(THROAT, p1)*.9 + read(THROAT, p2)*.55; y = raw*.1; for(const [m, g] of mouths) y += m(raw)*g*.75; lp += (y - lp)*.5; y = lp; }
        out[i] = y*env; }
      return i >= N; } };
}

/* ---------- plucked, struck and rung: each made once ---------- */
const make = (secs, rate, fn) => { const n = Math.floor(secs*rate), d = new Float32Array(n); fn(d, n); for(let i=0;i<Math.min(400, n);i++) d[n - 1 - i] *= i/400; return { d, rate }; };
const partials = (d, n, rate, list) => { for(const [f, a, dec, wake = 0] of list){ const w = TAU2*f/rate; if(w > 2.9) continue; const k = 2*Math.cos(w), e = Math.exp(-1/(dec*rate)); let y1 = 0, y2 = -Math.sin(w), g = a; for(let i=0;i<n;i++){ const y = k*y1 - y2; y2 = y1; y1 = y; d[i] += y*g*(wake ? Math.min(1, i/(wake*rate)) : 1); g *= e; } } };
/* a tanpura string: the curved bridge wakes the overtones one after another */
const string = f => make(5.2, SR, (d, n) => { const L = []; for(let h=1;h<=26;h++) L.push([f*h*(1 + h*h*.000018), .22/h**.62*(h % 5 ? 1 : .6), 2.1/(1 + h*.07), .006 + h*.03]); partials(d, n, SR, L); for(let i=0;i<n;i++) d[i] *= Math.min(1, i/60); });
const skinned = (secs, parts, slap, soft) => make(secs, SR, (d, n) => { partials(d, n, SR, parts); const R = rng32(7); let z = 0; for(let i=0;i<Math.min(n, 1400);i++){ z += ((R()*2 - 1) - z)*soft; d[i] += z*slap*Math.exp(-i/260); } for(let i=0;i<12;i++) d[i] *= i/12; });
/* the left drum: its pitch swells under the heel of the hand */
const bass = (secs, f0, f1, v) => make(secs, SR, (d, n) => { let p = 0; for(let i=0;i<n;i++){ const s = i/SR, f = f1 + (f0 - f1)*Math.exp(-s*14) + 16*Math.sin(Math.min(1, s*5)*Math.PI)*(secs > .4 ? 1 : 0); p += f/SR; d[i] = (Math.sin(TAU2*p) + .22*Math.sin(TAU2*2*p) + .08*Math.sin(TAU2*3*p))*v*Math.exp(-s/(secs*.27))*Math.min(1, i/40); } });
const metal = (secs, base, parts) => make(secs, HI, (d, n) => partials(d, n, HI, parts.map(([m, a, dec]) => [base*m, a, dec])));
function kit(sa){ const t = sa*2; // the right drum sings Sa
  const HOW = {
    pa: () => string(sa*.75), sa: () => string(sa), sa2: () => string(sa*1.0012), low: () => string(sa*.5),
    na: () => skinned(.34, [[t, .1, .06], [t*2, .34, .11], [t*3.01, .3, .09], [t*4.02, .12, .05], [t*5.05, .06, .03]], .9, .5), tin: () => skinned(.7, [[t, .5, .2], [t*2, .22, .13], [t*3.01, .08, .07]], .35, .3), tun: () => skinned(.9, [[t*.94, .5, .3], [t*1.9, .1, .1]], .2, .2), te: () => skinned(.13, [[t*1.5, .12, .02]], 1.1, .35),
    ge: () => bass(.85, 118, 78, .8), ke: () => skinned(.12, [[140, .2, .02]], 1.3, .16), deep: () => bass(1.5, 96, 56, .95),
    jhim: () => metal(1.5, 2350, [[1, .14, .5], [1.006, .1, .46], [1.72, .15, .36], [2.41, .13, .24], [3.18, .09, .16], [4.3, .05, .09], [5.6, .03, .05]]), chik: () => metal(.16, 2500, [[1, .12, .03], [1.73, .16, .028], [2.44, .14, .022], [3.3, .12, .016], [4.6, .07, .012]]),
    ghanti: () => metal(4.6, 590, [[.5, .05, 1.9], [1, .2, 1.7], [1.003, .12, 1.6], [1.2, .09, 1.1], [2.0, .15, 1], [2.52, .08, .7], [3.01, .07, .5], [4.1, .05, .3], [5.4, .03, .18]]), small: () => metal(2.2, 1480, [[1, .12, .8], [1.005, .09, .7], [2.02, .08, .4], [2.9, .05, .25], [4.2, .03, .12]]),
    conch: () => make(5.4, SR, (d, n) => { let p = 0, l = 0, l2 = 0; for(let i=0;i<n;i++){ const s = i/SR, f = sa*(s < .5 ? .93 + .14*s : 1)*(s > 4.3 ? 1 - (s - 4.3)*.05 : 1)*(1 + .003*Math.sin(s*29)); p += f/SR; const e = Math.min(1, s/.7)*Math.min(1, Math.max(0, (5.2 - s)/1.1)), c = .05 + .16*e; l += (read(REED, p) - l)*c; l2 += (l - l2)*c; d[i] = l2*e*.9; } }),
  }; const K = {}; for(const n in HOW) Object.defineProperty(K, n, { get(){ const b = HOW[n](); b.name = n; Object.defineProperty(K, n, { value: b }); return b; }, configurable: true }); return K; } // each sound is made when it is first needed

/* ---------- the drums: eight beats, [beat, sound, loudness] ---------- */
const BHAJANI = [[0, 'tin', .8], [0, 'ge', .9], [1.5, 'na', .55], [2, 'tin', .7], [2, 'ge', .6], [3, 'na', .6], [3.5, 'te', .25], [4, 'tin', .7], [4, 'ke', .4], [5.5, 'na', .5], [6, 'tin', .75], [6, 'ge', .75], [7, 'na', .6], [7.5, 'ge', .35]];
const KEHERWA = [[0, 'na', .8], [0, 'ge', .9], [1, 'ge', .5], [2, 'na', .7], [3, 'tin', .6], [4, 'na', .6], [5, 'ke', .45], [6, 'tin', .7], [6, 'ge', .7], [7, 'na', .6]];
const FILL = [[4, 'na', .6], [4, 'ge', .7], [4.5, 'te', .35], [5, 'te', .3], [5.5, 'na', .45], [6, 'na', .6], [6, 'ge', .6], [6.5, 'te', .35], [6.75, 'te', .3], [7, 'na', .6], [7.5, 'na', .55], [7.5, 'ge', .5]];
/* how much of each player a mood asks for: harmonium, bansuri, group, tabla, manjira, bells */
const MIX = { calm: [.8, .55, .8, .75, .6, .5], heaven: [.7, .7, 1, .65, .75, 1], love: [.65, 1, .7, .8, .6, .5], merry: [.9, .7, .9, 1, .9, .7], sorrow: [.3, 1, .35, 0, 0, .15], tense: [.75, .25, .5, 0, 0, .2] };
/* the order of the song: [line of the tune, who leads]. The group answers what the harmonium has sung, as in a temple. */
const SONG = [[0, 'h'], [0, 'g'], [1, 'h'], [1, 'g'], [2, 'b'], [2, 'g'], [3, 'h'], [3, 'g'], [0, 'b'], [1, 'h'], [0, 'g'], [1, 'g']];

/* ---------- the player. play({ b, at, v, pan, wet, rate }): one sound; the browser or a file gives it ---------- */
function band(play, { chapter = 1, seed = 1 } = {}){
  const key = [0, -1, 1, 0, 2, -1, 1, -2][(chapter - 1) % 8], sa = 138.59*2**(key/12), K = kit(sa), home = HOME[(chapter - 1) % HOME.length], R = rng32(chapter*97 + seed);
  let t0 = -1, nextString = 0, str = 0, nextLine = 0, line = 0, cooking = [], ready = null, opened = false, lastBell = -99, mood = 'calm';
  const say = (b, at, v, pan = 0, wet = .2, rate = 1) => { if(v > .004) play({ b, at, v, pan, wet, rate }); };
  const order = m => { const raga = m === 'sorrow' || m === 'tense' ? m : home, [n, who] = SONG[line % SONG.length], T = TUNE[raga][n], beat = BEAT[raga]*(m === 'merry' ? .9 : 1), x = MIX[m], s = chapter*1000 + line, up = sa*2;
    const L = []; const lead = x[0] >= x[1] ? 'h' : 'b', w = m === 'sorrow' ? 'b' : who === 'b' && x[1] < .4 ? 'h' : who;
    if(w === 'h') L.push([cook('harmonium', T, beat, up, s), .4*Math.max(.55, x[0]), -.16, .22]); if(w === 'b') L.push([cook('bansuri', T, beat, up*2, s), .19*x[1], .2, .5]);
    if(w === 'g'){ L.push([cook('group', T, beat, up, s, false), .52*x[2], .08, .5]); if(x[0] > .2) L.push([cook('harmonium', T, beat, up, s), .2*x[0], -.2, .2]); }
    if(m === 'sorrow' && line % 2) L.push([cook('harmonium', [{ at: 0, len: 8, n: 0 }, { at: 8, len: 8, n: 7 }], beat, up, s, false), .1, -.2, .3]);
    return { m, beat, x, n: line, parts: L }; };
  function step(now, dt, s){ const m = MIX[s.mood] ? s.mood : 'calm', end = now + dt; if(t0 < 0 || now > nextLine + 4){ t0 = now; nextString = now + .05; nextLine = now + 5.2; if(!opened){ opened = true; say(K.conch, now + .1, .17, .1, .7); say(K.ghanti, now + .1, .26, -.25, .7); say(K.ghanti, now + 2.1, .2, -.25, .7); } else nextLine = now + 2; ready = null; cooking = []; }
    while(nextString < end){ const q = str++ % 4; say([K.pa, K.sa, K.sa2, K.low][q], nextString, [.15, .135, .135, .17][q], [-.3, .25, .32, -.1][q], .3); nextString += [1.02, .86, .86, 1.3][q]; }
    /* make the next line a little at a time: what is left, over the time that is left */
    if(!ready && !cooking.length){ const o = order(m); ready = o; cooking = o.parts.map(p => p[0]); }
    let budget = Math.max(3200, cooking.reduce((a, q) => a + q.out.length, 0)*Math.min(1, dt*2.2/Math.max(.2, nextLine - now - .5))); while(cooking.length && budget > 0){ cooking[0].run(Math.ceil(budget)); if(cooking[0].done) cooking.shift(); else break; budget -= 3200; }
    while(nextLine < end){ while(cooking.length){ cooking[0].run(1e9); cooking.shift(); } const o = ready, at = nextLine, b = o.beat, x = o.x; ready = null;
      for(const [q, v, pan, wet] of o.parts) say({ d: q.out, rate: SR, name: q.kind }, at, v, pan, wet);
      const pat = o.m === 'merry' || home === 'khamaj' || home === 'kafi' ? KEHERWA : BHAJANI, drum = x[3]*Math.min(1, .45 + o.n*.14);
      if(drum > .02 && o.n > 0) for(let c=0;c<2;c++){ const P = c && o.n % 4 === 3 ? pat.filter(h => h[0] < 4).concat(FILL) : pat; for(const [q, name, v] of P) say(K[name], at + (c*8 + q)*b + (R() - .5)*.008, v*drum*(name === 'ge' ? .24 : name === 'tin' ? .3 : name === 'na' ? .42 : .5)*(.9 + R()*.2), name === 'ge' || name === 'ke' ? -.14 : .14, .12); }
      if(x[4] > .02 && o.n > 1) for(let q=0;q<16;q++) say(q % 4 === 0 ? K.jhim : K.chik, at + q*b + .004, x[4]*(q % 4 === 0 ? .2 : q % 2 ? .13 : .18)*(.85 + R()*.3), .38, .25);
      if(o.m === 'tense') for(const q of [0, 3, 8, 11, 14]) say(K.deep, at + q*b, q % 8 ? .12 : .2, 0, .35);
      if(x[5] > .1 && (o.n % 4 === 0 || o.m === 'heaven') && at - lastBell > 12){ lastBell = at; say(o.m === 'heaven' ? K.small : K.ghanti, at, .16*x[5], -.35, .7); if(o.m === 'heaven') say(K.small, at + 4*b, .1, .4, .7, 1.125); }
      line++; mood = o.m; nextLine += 16*b + (o.m === 'sorrow' ? 1.6 : o.n % 12 === 11 ? 4*b : 0); } }
  return { step, home, sa };
}

/* the same music as two lists of samples, for checking */
function notes(seconds, opts = {}, moodAt = () => 'calm', rate = HI){ const L = new Float32Array(Math.ceil((seconds + 1)*rate)), Rr = new Float32Array(L.length), wet = new Float32Array(L.length), B = band(({ b, at, v, pan, wet: w, rate: r = 1 }) => { const q = b.rate*r/rate, a = Math.cos((pan + 1)*Math.PI/4)*v, z = Math.sin((pan + 1)*Math.PI/4)*v; let i = Math.round(at*rate); for(let p=0;p<b.d.length - 1 && i<L.length;p+=q, i++){ const j = p | 0, y = b.d[j] + (b.d[j + 1] - b.d[j])*(p - j); L[i] += y*a; Rr[i] += y*z; wet[i] += y*v*w; } }, opts); for(let t=0;t<seconds;t+=.1) B.step(t, .1, { mood: moodAt(t) }); return { L, R: Rr, wet, rate, home: B.home, sa: B.sa }; }

/* ---------- in the browser ---------- */
const chapterOf = part => Math.max(1, typeof PARTS === 'undefined' ? 1 : PARTS.findIndex(p => p.title === part) + 1);
if(typeof Sound !== 'undefined' && Sound.player){
  Sound.player('temple', env => { const { ctx, gain, out, hall } = env, kept = new Map(); let B = null, part = '', live = [], bus = null;
    const buffer = b => { let q = kept.get(b); if(!q){ q = ctx.createBuffer(1, b.d.length, b.rate); q.getChannelData(0).set(b.d); if(b.d.length < 300000) kept.set(b, q); } return q; };
    const play = ({ b, at, v, pan, wet, rate }) => { const s = ctx.createBufferSource(), g = gain(v); s.buffer = buffer(b); s.playbackRate.value = rate || 1; s.connect(g); let to = g; if(ctx.createStereoPanner){ to = ctx.createStereoPanner(); to.pan.value = pan; g.connect(to); } to.connect(bus); const w = gain(wet*.55); g.connect(w); w.connect(bus.wet); s.start(Math.max(at, ctx.currentTime)); const e = [s, bus]; live.push(e); s.onended = () => { live = live.filter(q => q !== e); }; };
    const open = () => { bus = gain(1, out); bus.wet = gain(1, hall); };
    const close = at => { const old = bus; if(!old) return; for(const g of [old, old.wet]) g.gain.setTargetAtTime(0, at, .25); live.forEach(([s]) => { try { s.stop(at + 1.6); } catch {} }); live = []; kept.clear(); bus = null; B = null; };
    return { step(now, dt, s){ if(s.part !== part){ part = s.part; close(now); } if(!B){ open(); B = band(play, { chapter: chapterOf(part) }); } B.step(now, dt, s); }, stop(now){ close(now); } }; });
  /* the scene sounds stay (river, birds, fire); the music is always the temple's */
  const WORDS = { sorrow: /(मृत्यु|मर्‍य|मरे|मर्दा|विलाप|रुन|रोए|रोई|शोक|दुःख|दुखी|विधवा|अनाथ|आँसु|विरह)/g, tense: /(युद्ध|क्रोध|क्रुद्ध|दैत्य|राक्षस|सराप|श्राप|मार्छु|मार्न|त्रिशूल|खड्ग|डराई|डराए|भयङ्कर|नाश|उत्पात)/g, love: /(विवाह|कन्यादान|आनन्द|हर्ष|खुशी|प्रसन्न|सुन्दर|पुत्र जन्म|फूल|मङ्गल|वरदान|धन्य)/g };
  const moodOf = q => { const text = q.cards.map(d => d.text || '').join(' '), n = m => (text.match(WORDS[m]) || []).length/Math.sqrt(q.cards.length || 1), v = { calm: .9, love: n('love')*.8, sorrow: n('sorrow'), tense: n('tense')*.9 }; if(q.light && q.light[0] === 'heaven') v.heaven = 1.05; return Object.keys(v).reduce((a, m) => v[m] > v[a] ? m : a, 'calm'); };
  const before = Sound.auto(null); Sound.auto((f, h) => { f.q.mood ||= moodOf(f.q); const e = before ? before(f, h) : { mood: f.q.mood }; return { ...e, band: 'temple', part: f.part, music: .95, mood: f.q.mood }; });
}
return { notes, band, cook, kit, RAGA, TUNE, HOME, BEAT, SR };
})();
if(typeof module !== 'undefined') module.exports = Temple;
