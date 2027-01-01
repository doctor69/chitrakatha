/* The Ramayana's music: the temple musicians of the Swasthani (../swasthani/music.js), a raga of its own for each part.
   The mood of a scene comes from its English words here, before the Swasthani's own rule looks for Nepali ones. */
{
const WORDS = {
  sorrow: /\b(wept|weep\w*|cried|crying|tears?|dead|died|dies|dying|death|grief|sad\w*|sorrow\w*|mourn\w*|ashes|funeral|lost|alone|lonely|farewell|goodbye|widow\w*|old age)\b/gi,
  tense: /\b(war|fight\w*|fought|battle\w*|arrows?|angry|anger|rage|furious|curse[ds]?|afraid|fear\w*|enem\w+|kill\w*|slain|demons?|attack\w*|blood|burn\w*|storm\w*|struck|club|sword|danger\w*|screamed|roared|terrible)\b/gi,
  love: /\b(love[ds]?|loving|wedding|married|bride\w*|beautiful|happy|happiness|laugh\w*|danc\w+|sang|songs?|flowers?|joy\w*|feast\w*|smil\w+|born|child\w*|garlands?)\b/gi,
};
const moodOf = q => { const text = q.cards.map(d => d.text || '').join(' '), root = Math.sqrt(q.cards.length || 1), n = m => (text.match(WORDS[m]) || []).length/root, L = q.light || [];
  const v = { calm: .9, love: n('love')*.9, sorrow: n('sorrow') + (L[1] === 'night' ? .2 : 0), tense: n('tense')*.9 + (L.includes('storm') || L.includes('ember') ? .6 : 0), heaven: L[0] === 'heaven' ? 1.2 : 0 };
  return Object.keys(v).reduce((a, m) => v[m] > v[a] ? m : a, 'calm'); };
const before = Sound.auto(null); Sound.auto((f, h) => { f.q.mood ||= moodOf(f.q); return before(f, h); });
}
