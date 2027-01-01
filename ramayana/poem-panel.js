/* The poem beside the film: a Poem button (कविता) in the player opens a panel with Bhanubhakta's own Nepali verses for the scene on screen.
   Each scene names the verses it tells as poem: [from, to], numbered as in the book, both included. The line being told is lit, moving through
   the verses as the scene plays; while the panel is open the film slows where a scene has many verses (film.js, LINE_SECONDS).
   The verses of a book are in poem/book-N.js. The panel also links to kavita.html, where the whole poem can be read on one page. */
var Poem = (() => {
  const css = document.createElement('style'); css.textContent = `
#poem{position:fixed;z-index:3;left:14px;top:74px;bottom:96px;width:min(390px,31vw);display:flex;flex-direction:column;background:rgba(255,250,240,.93);border-radius:18px;box-shadow:0 18px 44px -22px rgba(74,29,40,.6);color:#4A1D28;overflow:hidden}
#poem[hidden]{display:none}
#poem header{display:flex;align-items:baseline;justify-content:space-between;gap:.6em;padding:.75em 1em .35em;font:500 .9rem/1.3 'Karla',system-ui,sans-serif;color:#9A3B22}
#poem header b{font:400 1.15rem/1.2 'Tiro Devanagari Sanskrit',Georgia,serif;color:#4A1D28}
#poem header a{color:#9A3B22;white-space:nowrap}
#poem .lines{flex:1;overflow:hidden;position:relative;padding:0 .6em 0 .6em;-webkit-mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
#poem .lines div{padding:40vh 0}
#poem p{margin:0;padding:.12em 0 .12em 1.4em;text-indent:-.9em;border-left:3px solid transparent;font-size:1.03rem;line-height:1.5;text-wrap:balance;opacity:.5;transition:opacity .4s,color .4s}
#poem p.first{margin-top:.9em}
#poem p.now{opacity:1;color:#4A1D28;border-left-color:#E8A93A}
#poem footer{padding:.35em 1em .7em;font:500 .78rem/1.35 'Karla',system-ui,sans-serif;color:#7A5A4A}
#player button.snd.poem{min-width:0}
body.poem-side .card.tell,body.poem-side .card.voice,body.poem-side .card.count,body.poem-side .card.title{left:var(--poem-edge);max-width:min(calc(96vw - var(--poem-edge)),27em)}
@media (max-width:760px){#poem{left:10px;right:10px;width:auto;top:auto;bottom:84px;height:160px}#poem header{padding:.45em .9em .1em}#poem footer{display:none}#poem p{font-size:.95rem;line-height:1.45}#poem p.first{margin-top:.5em}}
@media (max-height:480px){#poem{top:64px;bottom:76px;width:min(330px,36vw)}#poem p{font-size:.92rem}}`;
  document.head.append(css);
  const el = document.createElement('aside'); el.id = 'poem'; el.lang = 'ne'; el.hidden = true; el.setAttribute('aria-label', 'The poem in Nepali');
  el.innerHTML = '<header><b>मूल कविता</b><a href="kavita.html" lang="en">The whole poem</a></header><div class="lines"><div></div></div><footer lang="en">Bhanubhakta’s own words for this scene, with the number of each verse in his book.</footer>';
  document.body.append(el);
  const box = el.querySelector('.lines'), list = box.firstElementChild, head = el.querySelector('b'), link = el.querySelector('a'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = false; try { on = localStorage.getItem('ramayana-poem') === 'on'; } catch {}
  let range = '', lit = -1, rows = [], y = 0, goal = 0;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'snd poem'; btn.lang = 'ne';
  btn.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 4.5c2.4-1 4.8-1 7 .6 2.2-1.6 4.6-1.6 7-.6V16c-2.4-1-4.8-1-7 .6-2.2-1.6-4.6-1.6-7-.6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 5.1v11.5" stroke="currentColor" stroke-width="1.7"/></svg><span>कविता</span>';
  btn.addEventListener('keydown', e => { if(e.key === ' ') e.stopPropagation(); });
  const layout = () => { const r = on ? el.getBoundingClientRect() : null, side = r && innerWidth > 760; window.poemEdge = side ? r.right + 12 : 0; window.poemFloor = r && !side ? r.height + 4 : 0; document.body.style.setProperty('--poem-edge', (side ? r.right : 0) + 'px'); document.body.classList.toggle('poem-side', !!side); };
  const show = () => { btn.setAttribute('aria-pressed', on); btn.title = `The poem in Nepali: ${on ? 'on' : 'off'}`; el.hidden = !on; if(on){ range = ''; lit = -1; } layout(); };
  addEventListener('resize', layout);
  btn.onclick = () => { on = !on; try { localStorage.setItem('ramayana-poem', on ? 'on' : 'off'); } catch {} show(); if(typeof Film !== 'undefined' && Film.respace) Film.respace(); };
  const place = () => { const p = document.getElementById('player'); if(p) p.append(btn); else setTimeout(place, 200); }; place(); show();
  const num = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d]), END = ['।', '॥', '।', '॥'];
  function build(B, a, b){
    list.textContent = ''; rows = []; head.textContent = B.name;
    for(let n = a; n <= b; n++) B.verses[n - 1].forEach((s, j) => { const p = document.createElement('p'); if(!j) p.className = 'first'; p.textContent = `${s}\u00a0${END[j]}${j === 3 ? `${num(n)}॥` : ''}`; list.append(p); rows.push(p); });
    y = goal = 0; list.style.transform = ''; link.href = `kavita.html#v-${B.at}-${a}`;
  }
  function tick(book, part, scene, at){
    if(!on) return; const q = PARTS[part]?.scenes[scene], B = window.KAVITA?.[book + 1]; if(!q || !q.poem || !B) return; B.at = book + 1;
    const [a, b] = q.poem, key = `${book}:${a}:${b}`; if(range !== key){ range = key; build(B, a, b); lit = -1; }
    const n = Math.min(rows.length - 1, Math.floor(clamp(at)*rows.length));
    if(n !== lit){ rows[lit]?.classList.remove('now'); rows[n].classList.add('now'); lit = n; const r = rows[n]; goal = r.offsetTop + r.offsetHeight/2 - box.clientHeight/2; }
    y = reduce || Math.abs(goal - y) > 600 ? goal : y + (goal - y)*.08; list.style.transform = `translateY(${(-y).toFixed(1)}px)`;
  }
  return { tick, isOn: () => on };
})();
