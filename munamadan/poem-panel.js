/* The poem beside the film: a Poem button (कविता) in the player opens a panel with Devkota's own Nepali lines for the scene on screen.
   Each scene names the lines it tells as poem: [from, to] (positions in POEM, poem.js, `to` not included). The line being told is lit,
   moving through the scene's lines as the scene plays; while the panel is open the film slows where a scene has many lines (film.js, LINE_SECONDS). The panel also links to kavita.html, the whole poem on one page. */
var Poem = (() => {
  const css = document.createElement('style'); css.textContent = `
#poem{position:fixed;z-index:3;left:14px;top:74px;bottom:96px;width:min(360px,31vw);display:flex;flex-direction:column;background:rgba(255,250,240,.93);border-radius:18px;box-shadow:0 18px 44px -22px rgba(74,29,40,.6);color:#4A1D28;overflow:hidden}
#poem[hidden]{display:none}
#poem header{display:flex;align-items:baseline;justify-content:space-between;gap:.6em;padding:.75em 1em .35em;font:500 .9rem/1.3 'Karla',system-ui,sans-serif;color:#9A3B22}
#poem header b{font:400 1.15rem/1.2 'Tiro Devanagari Sanskrit',Georgia,serif;color:#4A1D28}
#poem header a{color:#9A3B22;white-space:nowrap}
#poem .lines{flex:1;overflow:hidden;position:relative;padding:0 1em;-webkit-mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
#poem .lines div{padding:40vh 0}
#poem p{margin:0;padding:.12em 0 .12em .55em;border-left:3px solid transparent;font-size:1.06rem;line-height:1.55;opacity:.5;transition:opacity .4s,color .4s}
#poem p.now{opacity:1;color:#4A1D28;border-left-color:#E8A93A}
#poem p.add{font-style:italic}
#poem p.who{font:700 .78rem/1.3 'Karla',system-ui,sans-serif;color:#9A3B22;margin-top:.5em;opacity:.8}
#poem p.h{font-size:1.2rem;margin:.4em 0 .2em;opacity:.8}
#poem p.sep{text-align:center;opacity:.4}
#poem footer{padding:.35em 1em .7em;font:500 .78rem/1.35 'Karla',system-ui,sans-serif;color:#7A5A4A}
#player button.snd.poem{min-width:0}
body.poem-side .card.tell,body.poem-side .card.voice,body.poem-side .card.count,body.poem-side .card.title{left:var(--poem-edge);max-width:min(calc(96vw - var(--poem-edge)),27em)}
@media (max-width:760px){#poem{left:10px;right:10px;width:auto;top:auto;bottom:84px;height:142px}#poem header{padding:.45em .9em .1em}#poem footer{display:none}#poem p{font-size:1rem;line-height:1.45}}
@media (max-height:480px){#poem{top:64px;bottom:76px;width:min(300px,34vw)}}`;
  document.head.append(css);
  const el = document.createElement('aside'); el.id = 'poem'; el.lang = 'ne'; el.hidden = true; el.setAttribute('aria-label', 'The poem in Nepali');
  el.innerHTML = '<header><b>मूल कविता</b><a href="kavita.html" lang="en">The whole poem</a></header><div class="lines"><div></div></div><footer lang="en">Devkota’s own words for this scene. Lines in italics are the ones he added in 2016 BS.</footer>';
  document.body.append(el);
  const box = el.querySelector('.lines'), list = box.firstElementChild, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = localStorage.getItem('munamadan-poem') === 'on', range = null, lit = -1, rows = [], y = 0, goal = 0;
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'snd poem'; btn.lang = 'ne';
  btn.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 4.5c2.4-1 4.8-1 7 .6 2.2-1.6 4.6-1.6 7-.6V16c-2.4-1-4.8-1-7 .6-2.2-1.6-4.6-1.6-7-.6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M10 5.1v11.5" stroke="currentColor" stroke-width="1.7"/></svg><span>कविता</span>';
  btn.addEventListener('keydown', e => { if(e.key === ' ') e.stopPropagation(); });
  const layout = () => { const r = on ? el.getBoundingClientRect() : null, side = r && innerWidth > 760; window.poemEdge = side ? r.right + 12 : 0; window.poemFloor = r && !side ? r.height + 4 : 0; document.body.style.setProperty('--poem-edge', (side ? r.right : 0) + 'px'); document.body.classList.toggle('poem-side', !!side); };
  const show = () => { btn.setAttribute('aria-pressed', on); btn.title = `The poem in Nepali: ${on ? 'on' : 'off'}`; el.hidden = !on; if(on){ range = null; lit = -1; } layout(); };
  addEventListener('resize', layout);
  btn.onclick = () => { on = !on; localStorage.setItem('munamadan-poem', on ? 'on' : 'off'); show(); if(typeof Film !== 'undefined' && Film.respace) Film.respace(); };
  const place = () => { const p = document.getElementById('player'); if(p) p.append(btn); else setTimeout(place, 200); }; place(); show();
  function build(a, b){
    list.textContent = ''; rows = [];
    for(let n = a; n < b; n++){ const s = POEM[n], p = document.createElement('p'); let t = s;
      if(t[0] === '+'){ p.classList.add('add'); t = t.slice(1); }
      if(t === '•'){ p.className = 'sep'; t = '•'; } else if(t[0] === '#'){ p.className = 'h'; t = t.slice(1); } else if(t[0] === '@'){ p.className = 'who'; t = t.slice(1); }
      p.textContent = t; list.append(p); if(!/who|h|sep/.test(p.className)) rows.push(p); }
    y = goal = 0; list.style.transform = '';
  }
  function tick(part, scene, at){
    if(!on) return; const q = PARTS[part]?.scenes[scene]; if(!q || !q.poem) return;
    const [a, b] = q.poem; if(!range || range[0] !== a || range[1] !== b){ range = [a, b]; build(a, b); lit = -1; }
    if(!rows.length) return; const n = Math.min(rows.length - 1, Math.floor(clamp(at)*rows.length));
    if(n !== lit){ rows[lit]?.classList.remove('now'); rows[n].classList.add('now'); lit = n; const r = rows[n]; goal = r.offsetTop + r.offsetHeight/2 - box.clientHeight/2; }
    y = reduce || Math.abs(goal - y) > 600 ? goal : y + (goal - y)*.08; list.style.transform = `translateY(${(-y).toFixed(1)}px)`;
  }
  return { tick, isOn: () => on };
})();
