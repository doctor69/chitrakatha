/* Player: shared by every film. Play / Pause, a scrubber, one clock that stops when paused,
   and a picture size that adapts so the film stays smooth on phones and very large screens.
   Films ask Player.time(now) for the clock and Player.dpr() for the canvas resolution. */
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
    playing = on; pos = scrollY;
    btn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    btn.lastElementChild.textContent = on ? 'Pause' : 'Play';
    icon.setAttribute('d', on ? 'M4 2.5h3v11H4zM9 2.5h3v11H9z' : 'M4 2.2 13 8l-9 5.8z');
  }
  const hold = () => { held = performance.now() + 900; };

  const css = document.createElement('style');
  css.textContent = `
#player{position:fixed;left:14px;bottom:16px;z-index:4;display:flex;align-items:center;gap:12px;padding:6px 18px 6px 6px;border-radius:999px;background:rgba(255,250,240,.9);box-shadow:0 10px 26px -14px rgba(74,29,40,.6);font:500 1rem 'Karla',system-ui,sans-serif;color:#4A1D28}
#player button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:.5em;min-height:44px;padding:0 1.1em 0 1em;border-radius:999px;background:#F2C46B;min-width:6.4em}
#player button:hover{background:#F6D084}
#player svg{width:1em;height:1em}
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
@media (max-width:640px){#player{left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom))}#player input{flex:1;width:auto}#verses .low,#verses .sky,#verses .left{bottom:86px!important}}`;
  document.head.appendChild(css);

  const box = document.createElement('div'); box.id = 'player';
  box.innerHTML = `<button type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor"/></svg><span></span></button><input id="scrub" type="range" min="0" max="1000" value="0" aria-label="Place in the film">`;
  document.body.appendChild(box);
  btn = box.querySelector('button'); icon = box.querySelector('path'); bar = box.querySelector('input');
  btn.onclick = () => set(!playing);
  bar.oninput = () => { hold(); const m = max(); scrollTo(0, bar.value / 1000 * m); pos = scrollY; };
  addEventListener('wheel', hold, { passive: true }); addEventListener('touchmove', hold, { passive: true });
  addEventListener('keydown', e => {
    if(e.key === ' ' && e.target !== btn && e.target.tagName !== 'A'){ e.preventDefault(); set(!playing); }
    if(e.key === 'Escape') home(e);
  });
  // Inside the map the "Stories" button closes the film instead of loading a page
  function home(e){ if(framed){ e.preventDefault(); parent.postMessage({ film: 'close' }, '*'); } else if(e.type === 'keydown') location.href = '../'; }
  document.getElementById('home').addEventListener('click', home);
  document.addEventListener('visibilitychange', () => { last = 0; });
  try { history.scrollRestoration = 'manual'; } catch {}
  addEventListener('load', () => { scrollTo(0, 0); set(!calm); if(framed) parent.postMessage({ film: 'ready' }, '*'); });
  return { time, dpr, hold };
})();
