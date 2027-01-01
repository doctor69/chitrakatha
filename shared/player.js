/* Player: shared by every film. Play / Pause, a scrubber, one clock that stops when paused,
   and a picture size that adapts so the film stays smooth on phones and very large screens.
   Films ask Player.time(now) for the clock and Player.dpr() for the canvas resolution.
   It also remembers, in this browser only, how far each story was watched. A film in one piece needs nothing for that.
   A film with parts asks Player.begin() which part to open, and calls Player.enter(book, part) each time it has laid one out. */
const Player = (() => {
  const SECONDS_PER_SCREEN = 3.4;            // how fast the film plays by itself
  const MAX_PIXELS = 3.7e6;                  // never paint more than this per frame
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const framed = parent !== window;
  let playing = false, clock = 0, last = 0, pos = 0, held = 0, quality = 1, slow = 0, quick = 0, awake = true;
  let btn, bar, icon;

  const max = () => document.documentElement.scrollHeight - innerHeight;
  function dpr(){
    const want = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1.5 : 1.75);
    return Math.min(want, Math.sqrt(MAX_PIXELS / (innerWidth * innerHeight))) * quality;
  }
  function time(now){
    if(!last) last = now;
    const raw = now - last, dt = Math.min(raw, 100) / 1000; last = now;
    if(playing || !started) clock += dt;     // paused: water, birds and flags hold still too
    adapt(raw);
    if(playing && now > held){
      const m = max();
      if(Math.abs(scrollY - pos) > 3) pos = scrollY;            // the viewer scrolled: go on from there
      pos = Math.min(m, pos + dt * innerHeight / SECONDS_PER_SCREEN);
      scrollTo(0, pos);
      if(pos >= m - 1) set(false);
    }
    if(bar && document.activeElement !== bar || playing) { const m = max(); if(bar && m > 0) { bar.value = Math.round(scrollY / m * 1000); bar.style.setProperty('--p', scrollY / m * 100 + '%'); } }
    return clock;
  }
  let started = false;
  function adapt(raw){
    if(raw > 400) return;
    if(raw > 30){ slow++; quick = 0; } else { quick++; if(quick > 20) slow = Math.max(0, slow - 1); }
    if(slow > 45 && quality > .65){ quality *= .82; slow = 0; dispatchEvent(new Event('resize')); }
  }
  function set(on){
    started = true;
    if(on && max() - scrollY < 4) scrollTo(0, 0);
    playing = on; pos = scrollY; if(!on) keep();
    btn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    btn.lastElementChild.textContent = on ? 'Pause' : 'Play';
    icon.setAttribute('d', on ? 'M4 2.5h3v11H4zM9 2.5h3v11H9z' : 'M4 2.2 13 8l-9 5.8z');
  }
  const hold = () => { held = performance.now() + 900; };

  /* ---------- the place where the viewer stopped ----------
     Kept in localStorage under the folder name of the story (or <meta name="story" content="...">):
     { at: { 'book-part': 0 to 1, where 1 is watched to the end }, part: { book: last part }, last: [book, part] }, all counted from 0 */
  const KEY = 'chitrakatha-place:' + (document.querySelector('meta[name=story]')?.content || location.pathname.replace(/[^/]*$/, '').split('/').filter(Boolean).pop() || 'story');
  let place = {}, slot = null, frac = 0, from = 0, moved = false, savedAt = 0;
  function read(){ try { place = JSON.parse(localStorage.getItem(KEY)) || place; } catch {} if(typeof place !== 'object') place = {}; place.at ||= {}; place.part ||= {}; } // storage can be switched off: then only this visit is remembered
  read();
  function keep(){ if(!slot || !moved) return; const [b, p] = slot; read(); /* another tab may have written */ place.at[`${b}-${p}`] = frac; place.part[b] = p; place.last = slot; savedAt = performance.now(); try { localStorage.setItem(KEY, JSON.stringify(place)); } catch {} }
  function note(){ const m = max(); if(!slot || m <= 0) return;
    if(Math.abs(scrollY - from) > innerHeight*.5) moved = true;            // a look at the first words does not count as watching
    frac = m - scrollY < innerHeight*1.6 ? 1 : +(scrollY / m).toFixed(5);   // the last card is up: seen to the end
    if(performance.now() - savedAt > 1500) keep(); }
  function enter(book, part, fresh){ // the part is laid out: go to where the viewer stopped in it. Gives back that place, 0 to 1
    keep(); slot = [book, part]; moved = false; const k = `${book}-${part}`, m = max();
    if(fresh && place.at[k]){ place.at[k] = 0; moved = true; }
    const at = place.at[k] < 1 ? Math.max(0, place.at[k] - innerHeight*.5/Math.max(1, m)) : 0;   // half a screen earlier, to read the last words again
    frac = at; scrollTo(0, at*m); pos = from = scrollY; keep(); moved = false; over.hidden = !at; return at; }
  function begin(first = 1){ // which book and part to open: what the address says, or else the last one watched, or the one after it if that was seen to the end
    const q = +new URLSearchParams(location.search).get('book'), h = /^#part-(\d+)$/.exec(location.hash), book = q > 0 ? q - 1 : h || !place.last ? first - 1 : place.last[0], last = place.part[book];
    return { book, part: h ? h[1] - 1 : last === undefined ? 0 : last + (place.at[`${book}-${last}`] === 1 ? 1 : 0), asked: q > 0 || !!h }; }
  addEventListener('scroll', note, { passive: true }); addEventListener('pagehide', keep);

  const css = document.createElement('style');
  css.textContent = `
#player{position:fixed;left:14px;bottom:16px;z-index:4;display:flex;align-items:center;gap:12px;padding:6px 18px 6px 6px;border-radius:999px;background:rgba(255,250,240,.9);box-shadow:0 10px 26px -14px rgba(74,29,40,.6);font:500 1rem 'Karla',system-ui,sans-serif;color:#4A1D28}
#player button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:.5em;min-height:44px;padding:0 1.1em 0 1em;border-radius:999px;background:#F2C46B;min-width:6.4em}
#player button:hover{background:#F6D084}
#player svg{width:1em;height:1em}
#player button.over{min-width:44px;padding:0 1em 0 .85em;background:none;box-shadow:inset 0 0 0 1.5px rgba(74,29,40,.28);white-space:nowrap}
#player button.over[hidden]{display:none}
#player button.over:hover{background:#F6E6C8}
#player input{-webkit-appearance:none;appearance:none;width:min(20vw,220px);height:44px;margin:0;background:none;cursor:pointer}
#player input::-webkit-slider-runnable-track{height:6px;border-radius:6px;background:linear-gradient(90deg,#C8913A var(--p,0%),rgba(74,29,40,.2) var(--p,0%))}
#player input::-moz-range-track{height:6px;border-radius:6px;background:linear-gradient(90deg,#C8913A var(--p,0%),rgba(74,29,40,.2) var(--p,0%))}
#player input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-6px;border-radius:50%;background:#4A1D28}
#player input::-moz-range-thumb{width:18px;height:18px;border:0;border-radius:50%;background:#4A1D28}
#player :focus-visible{outline:3px solid #E8862E;outline-offset:2px}
#verses .low{bottom:calc(3vh + 72px)!important}
#cue{bottom:92px!important}
#again{display:none}
html{scrollbar-width:none}html::-webkit-scrollbar{display:none}
@media (max-width:640px){#player{left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom))}#player input{flex:1;width:auto;min-width:0}#player button.over{width:44px;padding:0;justify-content:center;flex:none}#player button.over span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#verses .low,#verses .sky,#verses .left{bottom:86px!important}}`;
  document.head.appendChild(css);

  const box = document.createElement('div'); box.id = 'player';
  box.innerHTML = `<button type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor"/></svg><span></span></button><input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Place in the film"><button type="button" class="over" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.6-3.7M3 2.2v3.2h3.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Start over</span></button>`;
  document.body.appendChild(box);
  btn = box.querySelector('button'); icon = box.querySelector('path'); bar = box.querySelector('input');
  const over = box.querySelector('.over'); over.onclick = () => { enter(...slot, true); set(true); btn.focus({ preventScroll: true }); };
  btn.onclick = () => set(!playing);
  bar.oninput = () => { hold(); const m = max(); scrollTo(0, bar.value / 1000 * m); pos = scrollY; };
  addEventListener('wheel', hold, { passive: true }); addEventListener('touchmove', hold, { passive: true });
  addEventListener('keydown', e => {
    if(e.key === ' ' && !/^(A|BUTTON)$/.test(e.target.tagName)){ e.preventDefault(); set(!playing); }
    if(e.key === 'Escape') home(e);
  });
  // Inside the map the "Stories" button closes the film instead of loading a page
  function home(e){ if(framed){ e.preventDefault(); parent.postMessage({ film: 'close' }, '*'); } else if(e.type === 'keydown') location.href = '../'; }
  document.getElementById('home').addEventListener('click', home);
  document.addEventListener('visibilitychange', () => { last = 0; if(document.hidden) keep(); });
  try { history.scrollRestoration = 'manual'; } catch {}
  addEventListener('load', () => { if(!slot && !document.getElementById('chapters')) enter(0, 0); set(!calm); if(framed) parent.postMessage({ film: 'ready' }, '*'); });
  return { time, dpr, hold, begin, enter };
})();
