/* Runs once for a reader: the telling of Jan 1 2027 had fewer, shorter parts. A place saved in it goes to the same point of this one. S: where each old part begins, counted in new parts. 'told' marks the telling a place belongs to. */
(() => { const K = 'chitrakatha-place:bible', S = {"18":[0,1,2,3,5,7,8,9,10,11,12,13],"22":[0,1.41,2,3,5,6,7,8],"23":[0,2,3,4,5,7],"25":[0,1,2,4,5,6,7],"29":[0,2]};
  try { const p = JSON.parse(localStorage.getItem(K)) || {}; if(p.told >= 2) return; const at = {}, part = {};
    const go = (b, i, f) => { const s = S[b]; return s[i] === undefined || s[i + 1] === undefined ? null : s[i] + f*(s[i + 1] - s[i]); };
    for(const k in p.at || {}){ const [b, i] = k.split('-').map(Number), g = S[b] ? go(b, i, p.at[k]) : null; if(g === null){ if(!S[b]) at[k] = p.at[k]; continue; }
      for(let j = Math.ceil(S[b][i] - .3); j + 1 <= g + .001; j++) at[b + '-' + j] = 1; const j = Math.floor(g + .001), r = g - j; if(r > .001 && !(at[b + '-' + j] > r)) at[b + '-' + j] = +r.toFixed(3); }
    for(const b in p.part || {}){ const i = p.part[b], g = S[b] ? go(+b, i, p.at?.[b + '-' + i] || 0) : i; if(g !== null) part[b] = S[b] ? Math.min(S[b].at(-1) - 1, Math.floor(g + .001)) : i; }
    if(p.last) p.last = [p.last[0], part[p.last[0]] ?? 0];
    localStorage.setItem(K, JSON.stringify({ ...p, at, part, told: 2 })); } catch {} })();
