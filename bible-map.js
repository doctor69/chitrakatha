/* The Bible as one country in two halves: the 39 books of the Old Testament lie along a road through the old lands on the left,
   the 27 books of the New Testament along a road through the green lands on the right, and the river Jordan runs between them.
   The road starts in the far left corner with Genesis, winds down to Malachi, crosses the one bridge over the river to Matthew,
   and winds up again to Revelation, where the holy city stands in the sky. Names, lines and the number of parts come from
   bible/books.js. Each place is drawn with the people and things of the films (bible/brushes.js, fetched when the land is first seen). */
const makeBible = ({ trail, flock, pennant, tree, tufts, himal, stroll }) => {
const WORLD = { x0: 0, x1: 6900, y0: -440, y1: 3440 };
const ROWS = [[930, .62], [1410, .66], [1930, .71], [2500, .76], [3130, .82]], OLD = [8, 8, 8, 8, 7], NEW = [6, 6, 5, 5, 5];
const SPOT = [];
OLD.forEach((n, r) => { for(let i=0;i<n;i++){ const q = r % 2 ? n - 1 - i : i; SPOT.push([330 + q*(3400/(n - 1)) + (r % 2 ? 40 : 0), ROWS[r][0] + ((i + r) % 2 ? 22 : -14), ROWS[r][1]]); } });
[4, 3, 2, 1, 0].forEach((r, j) => { const n = NEW[r]; for(let i=0;i<n;i++){ const q = j % 2 ? n - 1 - i : i; SPOT.push([4620 + q*(1990/(n - 1)), ROWS[r][0] + ((i + r) % 2 ? 20 : -14), ROWS[r][1]*.98]); } });
SPOT[65] = [6500, 800, .86];

/* what stands in each place: name@x and options, as in the films. First the things, then the people */
const V = [
  'rainbow@40,s=.55,y=30 noahark@60,s=.5 fruit@-270,s=1 flowers@-180 lamb@250 dove@-60,h=270 | adam@-215,s=1.05 eve@-160,s=1.05', // Genesis
  'seaway@0 cloudpillar@0,s=.55 | crowd@20,kind=israel,n=16,y=-14 moses@-60,s=1.35,y=18,up', // Exodus
  'tabernacle@40,s=.55,y=-20 altar@-210,fire=1,s=.8 lamb@250 | highpriest@-90,s=1.1 priest@180', // Leviticus
  'tent@-260,s=.7 tent@250,s=.7 brazen@20,s=1.1 basket@130 | moses@-90,s=1.1 woman1@110 israelite@180', // Numbers
  'hill@0,h=250 tablets@130,s=1,y=6 | moses@-10,s=1.15,y=-120,up crowd@-190,kind=israel,n=9', // Deuteronomy
  'jericho@60,s=.34 trumpet@-210,y=-60,s=.8 | priest@-240 priest@-180 israelite@-110,s=1.1', // Joshua
  'pillar@-120,h=230 pillar@120,h=230 lion@250 | man5@0,s=1.3,up,hc=#3A2018', // Judges
  'wheat@0,n=70,y=-12 sheaf@160,n=2 | woman4@-60,s=1.15 man3@60,s=1.15', // Ruth
  'hills2@0 stones@-130,s=.3 | philistine@110,s=2 david@-120,s=1.15', // 1 Samuel
  'chest@130,gold=1,s=1.2 harp@-130,s=1 | davidk@-60,s=1.2 priest@70 priest@200', // 2 Samuel
  'temple@20,s=.42 raven@-200,h=230 | king@-120,s=1.15 queen@150,s=1.1', // 1 Kings
  'firechariot@60,s=.8,y=-120 river1@0 | prophet@-150,s=1.15,up', // 2 Kings
  'harp@-230 trumpet@60,y=-60,s=.8 oak@240,s=1.1 | davidk@-90,s=1.1 levite@0 levite@70 levite@130', // 1 Chronicles
  'temple@20,s=.46,glory=1 altar@-200,fire=1,s=.7 | king@-120,s=1.1,pray levite@190', // 2 Chronicles
  'ruinwall@60,s=.3 stones@180,s=.5 scroll@-130,y=-70,s=.7 | scribe@-170,s=1.15 man5@80 man2@140', // Ezra
  'jeruwall@40,s=.34 stones@-180,s=.5 horse@-270,s=.8 | man3@-110,s=1.15 israelite@200,s=1.1', // Nehemiah
  'throne@110,s=1 | king@90,s=1.15 queen@-60,s=1.2,nod servant@-190 maid@-240', // Esther
  'dead@-230,s=.8 smoke@200,s=.6 | old@-60,s=1.15,sit,sad man4@90,sad man1@150,sad man6@210,sad', // Job
  'moon@210,s=.35,y=-180 oak@-240,s=1 sheep@160,n=3 harp@-50,s=1 | david@-110,s=1.2,sit', // Psalms
  'lamp@120,y=-50 scroll@40,y=-60,s=.7 cypress@-230,s=1.1 | king@-70,s=1.15 boy@70,s=1', // Proverbs
  'sun@190,s=.35,y=-170 dead@-220,s=1 dust@60 | old@0,s=1.15,sit,mantle=#8A2E4E,hat=crown', // Ecclesiastes
  'vine@-200,s=.9 vine@200,s=.9 flowers@0,s=1.3 deer@150,s=.9 dove@20,h=240 | woman4@-50,s=1.15 man3@25,s=1.15', // Song of Solomon
  'wolf@-60,s=1 lamb@20 lion@180,s=.9 calf@-210 tree@260,s=1 | boy@90,s=1 prophet@-140,s=1.15', // Isaiah
  'ruinwall@120,s=.26 smoke@150,s=.7 jar@-20,n=1 | prophet@-110,s=1.2,sad', // Jeremiah
  'ruinwall@90,s=.34 fire@220,s=.5 smoke@200,s=.7 | woman2@-110,s=1.2,sit,sad', // Lamentations
  'bones@40,s=.55,n=24 wheel@130,s=.5,y=-40 | prophet@-170,s=1.2,up', // Ezekiel
  'den@0 lion@-170,s=1 lion@180,s=1 lion@80,s=.8,y=18 | man3@-20,s=1.15,pray', // Daniel
  'vine@220,s=.9 cedar@-240,s=.9 flowers@60 | prophet@-60,s=1.1 woman1@40,s=1.1', // Hosea
  'wheat@0,n=50,y=-10 locusts@40,s=.8 trumpet@-150,y=-70,s=.8 | prophet@-200,s=1.15', // Joel
  'fig@-220,s=1 basket@80,n=2 lion@200,s=.9 sheep@130,n=1,y=20 | shepherd@-60,s=1.15', // Amos
  'hill@60,h=280 eagle@60,h=330 rock@-210,s=.9 | prophet@-130,s=1.1', // Obadiah
  'seabit@0 bigfish@70,s=.72,y=20 boat@-230,s=.5,y=-20', // Jonah
  'hill@150,h=200 ox@-60,s=.9 vine@-250,s=.8 star@170,s=.5,y=-190 | man5@-150,s=1.1', // Micah
  'river1@0 ninevewall@40,s=.34 | assyrian@-170,s=1.1 assyrian@-120,s=1.1', // Nahum
  'tower@90,s=1 fig@-240,s=.8 | prophet@90,s=.9,y=-206 messenger@-60,s=1.05', // Habakkuk
  'lamp@-60,y=-60 harp@160 | prophet@-110,s=1.15 woman3@60,up woman1@120,up', // Zephaniah
  'ruinwall@60,s=.24 cedar@-240,s=.9 stones@150,s=.6 | prophet@-110,s=1.1 highpriest@-30,s=1.1', // Haggai
  'menorah@0,s=1.3 olive@-190,s=1.1 olive@190,s=1.1 horse@60,s=.7,y=22 | angel@-80,s=1.05', // Zechariah
  'sun@130,s=.5,y=-150 calf@-60,n=2 | messenger@120,s=1.15 prophet@-190,s=1.1', // Malachi
  'star@20,s=.9,y=-200 stable@20 manger@20,baby=1 camel@-250,s=.8 | mary@80,s=1.05,kneel joseph2@130,s=1.1 merchant@-140,s=1.05,nod king@-90,s=1.05,kneel', // Matthew
  'seabit@0 boat@40,s=.9,sail=1,y=-20 | jesus@10,s=1,y=-46,up man1@70,s=.8,y=-44', // Mark
  'sheep@160,n=3 donkey@-230,s=.95 oak@250,s=.9 | angel@-40,s=1,y=-150,fly shepherd@70,s=1.1,up man5@-170,s=1.05', // Luke
  'well@0,s=1.1 jar@80 shine@-60,s=.7 palm@220,s=.9 | jesus@-80,s=1.15 woman1@100,s=1.1', // John
  'upperfire@0 boat@220,s=.5,y=14 | crowd@-60,kind=folk,n=14', // Acts
  'romearch@60 scroll@-130,y=-70,s=.7 | paul@-180,s=1.15 roman@130,s=1.1', // Romans
  'table@20,s=1 bread@-20,y=-64,s=1 cup@60,y=-64 | man2@-150,s=1.1 woman3@-90,s=1.1 man3@150,s=1.1', // 1 Corinthians
  'jar@0,n=3,s=1.1 gold@20,s=.6 shine@0,s=.5 tent@220,s=.7 | paul@-150,s=1.1', // 2 Corinthians
  'fruit@200,s=1.1 chains@-70,y=-30,s=.8 | man5@-90,s=1.2,up woman2@80,s=1.1', // Galatians
  'sword@70,y=-40,s=.9 temple@150,s=.26 | roman@0,s=1.3 paul@-150,s=1.1', // Ephesians
  'jail@0 chains@-60,y=-30,s=.6 | paul@-50,s=1.15,up man6@50,s=1.1,up', // Philippians
  'loom@150,s=.9 scroll@-60,y=-70,s=.7 | messenger@-110,s=1.15 woman4@60,s=1.1', // Colossians
  'cloudbank@0 trumpet@60,y=-200,s=.9 | angel@10,s=1,y=-150,fly woman1@-130,up man3@-70,up boy@-190', // 1 Thessalonians
  'bread@150,y=-14,s=1.2 wheat@220,n=16 basket@80 | man2@-40,s=1.15 paul@-160,s=1.1', // 2 Thessalonians
  'house@170,s=.6 scroll@-20,y=-70,s=.6 | paul@-90,s=1.15 timothy@30,s=1.1', // 1 Timothy
  'jail@0 lamp@110,y=-40 scroll@50,y=-50,s=.7 | paul@-40,s=1.15,sit', // 2 Timothy
  'seabit@0 isle@60 boat@-230,s=.5,y=-10 | man4@40,s=1,y=-36 man6@100,s=1,y=-36', // Titus
  'house@190,s=.7 scroll@20,y=-60,s=.6 | man1@80,s=1.15,nod servant@-50,s=1.1,nod', // Philemon
  'veilcurtain@60,s=.8,torn=1 shine@60,s=.7 goldaltar@-190,s=.8 | highpriest@-80,s=1.2', // Hebrews
  'horse@-130,s=1.1 seabit@400,hide=1 wheat@230,n=16 fire@90,s=.5 | man4@20,s=1.15', // James
  'house@150,s=.8 lion@-210,s=1 stones@60,s=.5 | peter@0,s=1.15', // 1 Peter
  'star@150,s=.8,y=-180 lamp@60,y=-50 hill@-180,h=170 | peter@0,s=1.15,up', // 2 Peter
  'shine@0,s=.9 flowers@0,s=1.3 dove@90,h=220 | oldjohn@-90,s=1.15 boy@10,s=1 girl@60,s=1 woman2@130,s=1.05', // 1 John
  'house@170,s=.7 flowers@-180 scroll@-120,y=-60,s=.6 | woman3@20,s=1.15 girl@-40,s=1 boy@80,s=1', // 2 John
  'house@-150,s=.8 lamp@-60,y=-40 palm@240,s=.9 | man1@-40,s=1.1,up messenger@70,s=1.1 messenger@130,s=1.05,id=m2', // 3 John
  'seabit@0 star@-120,s=.45,y=-190 star@30,s=.35,y=-230 star@160,s=.4,y=-180 fire@230,s=.5 | oldjohn@-60,s=1.1,y=-10', // Jude
  'holycity@0 | oldjohn@-250,s=1,y=60,up', // Revelation
];
const PEOPLE = { moses: { like: 'prophet', mantle: '#B84E2E', beard: '#E8E0D4', hair: '#E8E0D4', cloth: '#E8D8B0' }, david: { like: 'boy', cloth: '#E8D2A8', mantle: '#B8643E', s: .9 }, davidk: { like: 'king', mantle: '#3E5EA8' }, paul: { like: 'man4', mantle: '#4E6E9A', beard: '#6A5A50', hat: 'none', bald: 1 }, timothy: { like: 'man3', beard: null }, peter: { like: 'man1', mantle: '#3E7A8A', hat: 'none', beard: '#8A7A6E', hair: '#8A7A6E' }, oldjohn: { like: 'old', mantle: '#5E4E8A' } };
const num = v => v === undefined ? 1 : v === '' ? 1 : isNaN(v) ? v : +v;
const parse = s => s.trim().split(/\s+/).filter(Boolean).map(q => { const [h, ...o] = q.split(','), [n, x] = h.split('@'), a = { $: n, x: +x }; o.forEach(p => { const i = p.indexOf('='); if(i < 0) a[p] = 1; else a[p.slice(0, i)] = num(p.slice(i + 1)); }); return a; });
const LIST = V.map(v => v.split('|').map(parse));

let B = null, asked = false; // the brushes
function fetchBrushes(){ if(B) return true; if(window.BIBLE_BRUSHES){ B = window.BIBLE_BRUSHES(); for(const n in PEOPLE){ const { like, ...q } = PEOPLE[n]; B.CAST[n] = { ...B.CAST[like], ...q }; } Object.assign(B.PROPS, OWN); return true; }
  if(!asked){ asked = true; const s = document.createElement('script'); s.src = 'bible/brushes.js?v=1'; s.onload = () => land.ready && land.ready(); document.head.appendChild(s); } return false; }
const wave = (x0, x1, y, h, t) => { c.fillStyle = vgrad([[0, '#8FD0E4'], [1, '#4FA4C8']], y - 10, y + h); c.beginPath(); c.moveTo(x0, y + h*.5); c.bezierCurveTo(x0, y - 6, x0 + 60, y, x0 + 90, y - 4 + Math.sin(t)*3); for(let x=x0 + 90;x<=x1 - 90;x+=40) c.lineTo(x, y - 4 + Math.sin(x*.03 + t*1.3)*4); c.bezierCurveTo(x1 - 60, y, x1, y - 6, x1, y + h*.5); c.bezierCurveTo(x1, y + h, x0, y + h, x0, y + h*.5); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; for(let i=0;i<6;i++){ const x = x0 + 60 + (i*97 + t*9) % (x1 - x0 - 160), q = y + 14 + (i % 3)*h*.22; c.beginPath(); c.moveTo(x, q); c.quadraticCurveTo(x + 20, q - 6, x + 42, q); c.stroke(); } };
const box = (x, y, w, h, a, b) => { c.fillStyle = a; c.fillRect(x, y, w, h); if(b){ c.fillStyle = b; c.fillRect(x + w*.62, y, w*.38, h); } };
const OWN = { // places that only the map has
  seaway(x, y, s, t){ for(const d of [-1, 1]){ c.fillStyle = vgrad([[0, '#9ADCEC'], [1, '#3E94BE']], -250, 20); c.beginPath(); c.moveTo(d*330, 16); c.lineTo(d*330, -170); for(let i=0;i<=8;i++) c.quadraticCurveTo(d*(320 - i*26), -236 + Math.sin(t*1.4 + i)*8, d*(306 - i*26), -206 + Math.sin(t + i*2)*6); c.quadraticCurveTo(d*128, -60, d*170, 16); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 4; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(d*(300 - i*34), -190 + i*6); c.quadraticCurveTo(d*(270 - i*26), -90, d*(300 - i*30), 4); c.stroke(); } } },
  hill(x, y, s, t, o){ const h = o.h || 220; B.mount(x, y + 6, h*1.9, h, t, {}); }, hills2(x, y, s, t){ B.mount(-170, 0, 300, 130, t, {}); B.mount(200, 0, 340, 150, t, {}); },
  jericho(x, y, s, t){ B.wall(x, y, s, 'city', { fallen: Math.max(0, Math.sin(t*.35))*.55 }); }, ruinwall(x, y, s){ c.save(); c.beginPath(); c.moveTo(x - 300, y + 10); c.lineTo(x - 300, y - 110); c.lineTo(x - 200, y - 60); c.lineTo(x - 150, y - 140); c.lineTo(x - 60, y - 70); c.lineTo(x, y - 120); c.lineTo(x + 70, y - 40); c.lineTo(x + 150, y - 100); c.lineTo(x + 300, y - 60); c.lineTo(x + 300, y + 10); c.clip(); B.wall(x, y, s*1.5, 'jeru', {}); c.restore(); },
  jeruwall(x, y, s){ B.wall(x, y, s, 'jeru', {}); }, ninevewall(x, y, s){ B.wall(x, y, s, 'babylon', {}); }, temple(x, y, s, t, o){ B.temple(x, y, s, t, { glory: o.glory ? .7 : 0 }); }, tabernacle(x, y, s, t, o){ B.PROPS.tent(x, y, s*2.6, t, { col: '#A8483E' }); glow(x, y - 130, 130, 'rgba(255,236,170,.9)', .6); }, house(x, y, s, t){ B.house(x, y, s*1.25, { stairs: 1 }); },
  shine(x, y, s, t){ glow(x, y - 90, 260*s, 'rgba(255,240,180,1)', .8 + .15*Math.sin(t*1.3)); },
  river1(x, y, s, t){ wave(-320, 320, -4, 54, t); }, seabit(x, y, s, t, o){ if(!o.hide) wave(-380, 380, -44, 104, t); },
  den(){ c.fillStyle = '#8A7468'; c.beginPath(); c.moveTo(-320, 16); c.bezierCurveTo(-330, -230, -160, -270, 0, -262); c.bezierCurveTo(180, -272, 330, -220, 320, 16); c.fill(); c.fillStyle = '#5A4A58'; c.beginPath(); c.moveTo(-270, 16); c.bezierCurveTo(-270, -180, -130, -214, 0, -210); c.bezierCurveTo(140, -214, 270, -180, 270, 16); c.fill(); glow(-20, -110, 170, 'rgba(255,232,170,.8)', .5); },
  tower(x, y){ box(x - 46, y - 200, 92, 204, '#E6C89C', '#CFA878'); box(x - 58, y - 214, 116, 18, '#F0D8AE', '#D8B484'); for(let i=-2;i<=2;i++) box(x + i*26 - 8, y - 230, 16, 18, '#F0D8AE'); box(x - 14, y - 60, 28, 62, '#7A4A34'); box(x - 8, y - 140, 16, 26, '#7A4A34'); },
  stable(x, y){ box(x - 130, y - 150, 12, 154, '#8A5A3A'); box(x + 118, y - 150, 12, 154, '#8A5A3A'); c.fillStyle = '#C89A5A'; c.beginPath(); c.moveTo(x - 165, y - 140); c.lineTo(x, y - 226); c.lineTo(x + 165, y - 140); c.lineTo(x + 150, y - 126); c.lineTo(x, y - 200); c.lineTo(x - 150, y - 126); c.fill(); glow(x, y - 30, 120, 'rgba(255,224,140,.9)', .7); },
  upperfire(x, y, s, t){ B.house(0, -6, 1.5, {}); for(let i=0;i<6;i++) B.PROPS.fire(-180 + i*46, -128 - (i % 2)*16, .2, t + i, {}); },
  romearch(x, y){ for(const d of [-150, -50, 50, 150]) { box(x + d - 13, y - 176, 26, 180, '#F6EEDC', '#DDD0B8'); box(x + d - 18, y - 186, 36, 12, '#FFF8E8'); } box(x - 180, y - 208, 360, 24, '#F2E6CE', '#DDD0B8'); c.fillStyle = '#F6EEDC'; c.beginPath(); c.moveTo(x - 190, y - 208); c.lineTo(x, y - 264); c.lineTo(x + 190, y - 208); c.fill(); },
  jail(){ box(-200, -210, 400, 214, '#A8988E', '#94847C'); box(-176, -186, 352, 190, '#5E5260'); c.fillStyle = '#8AA4D8'; c.fillRect(90, -160, 60, 46); c.strokeStyle = '#3E3440'; c.lineWidth = 7; for(let i=-4;i<=4;i++){ if(Math.abs(i) < 4) continue; c.beginPath(); c.moveTo(i*40, -186); c.lineTo(i*40, 0); c.stroke(); } for(const q of [105, 120, 135]){ c.beginPath(); c.moveTo(q, -160); c.lineTo(q, -114); c.stroke(); } glow(0, -90, 170, 'rgba(255,226,160,.7)', .5); },
  cloudbank(x, y, s, t){ glow(0, -190, 210, 'rgba(255,240,180,1)', .9); for(let i=0;i<5;i++) puff(-160 + i*80, -150 + (i % 2)*16 + Math.sin(t*.5 + i)*5, 170, i, .95); }, isle(x, y){ c.fillStyle = '#EFD79C'; c.beginPath(); c.ellipse(x, y - 22, 190, 34, 0, 0, TAU); c.fill(); c.fillStyle = '#9CC864'; c.beginPath(); c.ellipse(x, y - 32, 160, 26, 0, 0, TAU); c.fill(); B.PROPS.palm(x - 90, y - 34, .8, 0, {}); },
  holycity(x, y, s, t){ glow(0, -150, 430, 'rgba(255,236,160,1)', 1); B.PROPS.rainbow(0, 60, .62, t, {}); const G = ['#FFE9A8', '#F2C25A']; for(const [d, w, h] of [[-190, 54, 150], [190, 54, 150], [-120, 60, 210], [120, 60, 210], [0, 90, 280]]){ c.fillStyle = vgrad([[0, '#FFFBEA'], [1, '#F2CE74']], -h, 0); c.fillRect(d - w/2, -h, w, h); c.fillStyle = '#FFFDF4'; c.beginPath(); c.moveTo(d - w/2 - 6, -h); c.lineTo(d, -h - 54); c.lineTo(d + w/2 + 6, -h); c.fill(); c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.arc(d, -h*.5, w*.2, Math.PI, 0); c.lineTo(d + w*.2, -h*.5 + 34); c.lineTo(d - w*.2, -h*.5 + 34); c.fill(); }
    const J = ['#3E8E8A', '#2E6DC4', '#C23B34', '#3E9A5A', '#8A4AA8', '#E8862E', '#E3B04B', '#5EB0C8', '#D8648A', '#6AA84A', '#4A4A9A', '#9A3A7A']; J.forEach((k, i) => box(-246 + i*41, -14, 41, 18, k)); glow(0, -60, 90, 'rgba(255,255,240,1)', .9); B.PROPS.lamb(0, -16, 1, t, {}); for(let i=0;i<6;i++) puff(-300 + i*120, 34 + (i % 2)*14, 250, i, .97); },
};
function scene(i, t){ const [things, folk] = LIST[i], q = [...things.map(o => [o, 0]), ...(folk || []).map(o => [o, 1])]; for(const [o, who] of q){ const y = o.y || 0; if(!who) B.PROPS[o.$](o.x, y, o.s || 1, t + i, { ...o, s: undefined }, 0); else if(o.$ === 'crowd') B.crowd(o.x, y, o.n || 12, { kind: o.kind, t, seed: i, s: .8 }); else B.person(o.$, o.x, y + (o.fly ? Math.sin(t*1.5)*6 : 0), (o.s || 1), { ...o, s: undefined, t: t + o.x*.01, dir: o.dir || (o.x > 0 ? -1 : 1) }); } }

/* ---------- names in two languages ---------- */
const say2 = { en: { book: n => `Book ${n}`, of: (p, n) => `${n <= 39 ? 'Old Testament' : 'New Testament'}, book ${n} of 66`, later: 'Not made yet', watch: 'Watch', title: 'The Bible', sub: 'The Old Testament on one side of the river, the New on the other. Sixty-six books, one road.', other: 'नेपाली', olang: 'ne' }, ne: { book: n => `पुस्तक ${deva(n)}`, of: (p, n) => `${n <= 39 ? 'पुरानो नियम' : 'नयाँ नियम'}, ६६ मध्ये पुस्तक ${deva(n)}`, later: 'अझै बनेको छैन', watch: 'हेर्नुहोस्', title: 'बाइबल', sub: 'नदीको एकापट्टि पुरानो नियम, अर्कोपट्टि नयाँ नियम। छयसट्ठी पुस्तक, एउटै बाटो।', other: 'English', olang: 'en' } };
const deva = n => String(n).replace(/\d/g, d => '०१२३४५६७८९'[d]);
const PLACES = window.BIBLE.map(([en, ne, aen, ane, parts], i) => { const [x, y, k] = SPOT[i]; return { id: String(i + 1), n: i + 1, both: { en: [en, ne, aen], ne: [ne, en, ane] }, parts, x, k, ground: y, y: y - 110*k, pin: y - 270*k, w: 760*k, h: 480*k, src: parts ? `bible/index.html?book=${i + 1}` : '' }; }); PLACES[65].pin = 800 - 400*.86;
const land = { id: 'bible', many: 1, margin: 420, WORLD, PLACES, of: 66, follow: true, stand: 1, about: 'An animated land in two halves, where each of the sixty-six books of the Bible has its place along a road: the Old Testament on the left, the New Testament on the right, and a river between them' };
land.speak = l => { const q = say2[l] || say2.en; land.lang = say2[l] ? l : 'en'; land.words = q; land.title = q.title; land.sub = q.sub; PLACES.forEach(p => { const [name, other, about] = p.both[land.lang]; p.name = name; p.en = other; p.lang = l === 'ne' ? 'ne' : undefined; p.about = about; }); };
land.turn = () => { land.speak(land.lang === 'en' ? 'ne' : 'en'); try { localStorage.setItem('bible-lang', land.lang); } catch {} };
{ let l = 'en'; try { l = localStorage.getItem('bible-lang') || 'en'; } catch {} land.speak(l); }

/* ---------- the country ---------- */
const JX = y => 4190 + Math.sin(y*.0031 + .6)*70 + (y - 560)*.02, JW = y => 26 + clamp((y - 560)/2900)*140;
const road = (a, b) => { const P = []; for(let i=a;i<b;i++) P.push([SPOT[i][0], SPOT[i][1] + 26*SPOT[i][2]/.6]); return P; };
const bend = P => { const q = [P[0]]; for(let i=1;i<P.length;i++){ const [x, y] = P[i - 1], [X, Y] = P[i]; if(Math.abs(Y - y) > 150){ const side = X > (x < 4200 ? 2000 : 5600) ? 1 : -1, out = Math.max(x*side, X*side)*side + side*250; q.push([out, y + 20], [out, Y - 10]); } q.push([X, Y]); } return q; };
const ROAD1 = bend(road(0, 39)), ROAD2 = bend(road(39, 66).slice(0, -1)).concat([[6440, 930]]), BRIDGE = [SPOT[38][0] + 40, 4590];
const R0 = rng(77), TREES = []; for(let i=0;i<190;i++){ const x = 60 + R0()*6780, y = 700 + R0()*2720, k = .22 + (y - 600)/2900*.42, j = JX(y); if(Math.abs(x - j) < JW(y) + 70*k + 40) continue; if(SPOT.some(s => Math.abs(s[0] - x) < 250*s[2] + 60*k && y > s[1] - 40 && y - 560*k < s[1] + 30)) continue; if(ROWS.some(r => Math.abs(y - r[0] - 20) < 34)) continue; TREES.push([x, y, k, x < j ? 1 : 0]); } TREES.sort((a, b) => a[1] - b[1]);
const edge = (y0, amp, f, ph, x0, x1) => { c.beginPath(); c.moveTo(x0, 3600); for(let x=x0;x<=x1;x+=60) c.lineTo(x, y0 - Math.sin(x*f + ph)*amp - Math.sin(x*f*3.1 + ph)*amp*.3); c.lineTo(x1, 3600); c.closePath(); };
const east = () => { c.beginPath(); c.moveTo(JX(520), 400); for(let y=520;y<=3600;y+=60) c.lineTo(JX(y), y); c.lineTo(8400, 3600); c.lineTo(8400, 400); c.closePath(); };
let hermon = null; const sprites = []; let turnOf = 0, wasScale = 0, still0 = null;
function banner(x, y, a, b, t, col){ // the name of a Testament, on a cloth between two poles
  const w = 560, h = 150; c.save(); c.translate(x, y); for(const d of [-1, 1]){ c.fillStyle = '#8A5A3A'; c.fillRect(d*w - 9, -h - 30, 18, 330); c.fillStyle = '#F2C45A'; c.beginPath(); c.arc(d*w, -h - 40, 18, 0, TAU); c.fill(); }
  const wv = u => Math.sin(u*5 + t*1.1)*9 + Math.sin(u*Math.PI)*26; c.fillStyle = col; c.beginPath(); for(let i=0;i<=24;i++) c.lineTo(-w + i/24*2*w, -h + wv(i/24)); for(let i=24;i>=0;i--) c.lineTo(-w + i/24*2*w, h*.5 + wv(i/24)); c.fill(); c.strokeStyle = '#F2C45A'; c.lineWidth = 7; c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#FFF8E6'; c.font = "italic 500 112px Newsreader, Georgia, serif"; c.fillText(a, 0, -h*.5 + 14); c.font = "56px 'Tiro Devanagari Sanskrit', serif"; c.fillStyle = '#FFE9B8'; c.fillText(b, 0, h*.5 - 18); c.restore(); }
function bridge(t){ const y = 3160, x0 = BRIDGE[0] + 60, x1 = BRIDGE[1] - 60, j = JX(y), w = 250; c.save(); c.translate(j, y); c.fillStyle = 'rgba(40,70,100,.2)'; c.beginPath(); c.ellipse(0, 40, w, 20, 0, 0, TAU); c.fill(); c.fillStyle = vgrad([[0, '#F0D2A0'], [1, '#B8844E']], -60, 80); c.beginPath(); c.moveTo(-w, 34); c.quadraticCurveTo(0, -84, w, 34); c.lineTo(w, 74); c.quadraticCurveTo(w*.7, 50, w*.62, 74); c.arc(0, 78, w*.5, 0, Math.PI, true); c.lineTo(-w*.62, 74); c.quadraticCurveTo(-w*.7, 50, -w, 74); c.closePath(); c.fill(); c.strokeStyle = '#9A6438'; c.lineWidth = 10; c.beginPath(); c.moveTo(-w, 24); c.quadraticCurveTo(0, -96, w, 24); c.stroke(); c.lineWidth = 3; for(let i=-5;i<=5;i++){ c.beginPath(); const a = i/5*w*.86; c.moveTo(a, -28 + Math.abs(i)*9); c.lineTo(a, 16 + Math.abs(i)*6); c.stroke(); } c.restore(); }
function river(t){ c.save(); c.fillStyle = '#F2E2B4'; const bank = g => { c.beginPath(); for(let y=540;y<=3600;y+=50) c.lineTo(JX(y) - JW(y) - g, y); for(let y=3600;y>=540;y-=50) c.lineTo(JX(y) + JW(y) + g, y); c.closePath(); }; bank(16); c.fill(); c.fillStyle = vgrad([[0, '#BFE6F2'], [.4, '#7CC8E0'], [1, '#4FA8CC']], 540, 3400); bank(0); c.fill(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.65)'; for(let i=0;i<80;i++){ const r = rng(i + 9), y = 560 + ((r()*3000 + t*(18 + r()*26)) % 3000), x = JX(y) + (r() - .5)*1.7*JW(y), w = 8 + (y - 500)*.014; c.lineWidth = 1.5 + (y - 500)*.0016; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + w*.5, x + w, y); c.stroke(); } c.restore(); }
function draw(t, v){
  const seen = (x, y, r) => x + r > v.x0 && x - r < v.x1 && y + r > v.y0 && y - r < v.y1, L = -1500, Z = 8400;
  c.fillStyle = vgrad([[0, '#7FBCEC'], [.5, '#C2E2F6'], [.85, '#FFF2DC'], [1, '#FCE6CA']], -700, 620); c.fillRect(L, -3600, Z - L, 4400);
  glow(6560, 560, 900, 'rgba(255,240,180,1)', .8); glow(330, 560, 620, 'rgba(255,232,170,1)', .6);
  const R = rng(21); for(let i=0;i<16;i++){ const w = 420 + R()*560, x = L + ((R()*9900 + t*(7 + R()*8)) % 9900), y = -420 + R()*640; puff(x, y, w, i, .9); }
  c.fillStyle = vgrad([[0, '#D8CCDC'], [1, '#EFE0CC']], 430, 720); edge(560, 50, .0019, 1, L, Z); c.fill(); if(himal.complete && himal.naturalWidth){ if(!hermon){ hermon = document.createElement('canvas'); hermon.width = 840; hermon.height = 320; const g = hermon.getContext('2d'); g.drawImage(himal, 0, 0, 840, 320); g.globalCompositeOperation = 'destination-in'; let m = g.createLinearGradient(0, 0, 840, 0); [[0, 0], [.22, 1], [.78, 1], [1, 0]].forEach(([q, a]) => m.addColorStop(q, `rgba(0,0,0,${a})`)); g.fillStyle = m; g.fillRect(0, 0, 840, 320); m = g.createLinearGradient(0, 0, 0, 320); [[0, 1], [.66, 1], [1, 0]].forEach(([q, a]) => m.addColorStop(q, `rgba(0,0,0,${a})`)); g.fillStyle = m; g.fillRect(0, 0, 840, 320); } c.drawImage(hermon, 3480, 200, 1400, 533); } // Mount Hermon, where the river begins
  flock(t, 7, 300, 60, 1, '#6A7A9A', 1900);
  c.fillStyle = vgrad([[0, '#E6D6A0'], [.3, '#DDC680'], [1, '#C9A860']], 640, 3440); edge(660, 24, .0023, .4, L, Z); c.fill(); // the old lands
  c.save(); edge(660, 24, .0023, .4, L, Z); c.clip(); for(const [x, y, r, k] of [[420, 820, 760, 'rgba(140,196,96,.95)'], [3300, 1900, 950, 'rgba(178,190,100,.75)'], [1000, 2800, 1200, 'rgba(176,192,98,.8)'], [3000, 3200, 1000, 'rgba(170,190,96,.8)'], [1900, 1000, 700, 'rgba(232,196,130,.9)']]){ const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, k); g.addColorStop(1, k.replace(/[\d.]+\)$/, '0)')); c.fillStyle = g; c.save(); c.translate(0, y*.5); c.scale(1, .5); c.fillRect(x - r, y - r, 2*r, 2*r); c.restore(); }
  east(); c.fillStyle = vgrad([[0, '#BFE09A'], [.35, '#9CCF6C'], [1, '#76B04C']], 640, 3440); c.fill(); c.restore(); // the new lands
  c.save(); c.globalAlpha = .5; c.beginPath(); c.rect(L, 720, Z - L, 2900); c.clip(); for(let y=720;y<3460;y+=tufts.h) for(let x=-900;x<7600;x+=tufts.w) if(seen(x + tufts.w/2, y + tufts.h/2, tufts.w)) c.drawImage(tufts.q, x, y, tufts.w, tufts.h); c.restore();
  river(t); const PATH = [[ROAD1, 52, 32], [ROAD2, 50, 30]]; PATH.forEach(([p, a]) => trail(p, a, '#E2C68E')); PATH.forEach(([p, , b]) => trail(p, b, '#F8EAC4')); trail([[SPOT[38][0], 3160], [4000, 3180], [4300, 3174], [4700, 3160]], 50, '#F2DFB2'); bridge(t);
  banner(2420, 420, 'The Old Testament', 'पुरानो नियम', t, '#A8483E'); banner(5330, 400, 'The New Testament', 'नयाँ नियम', t + 3, '#2E7A9A');
  const ok = fetchBrushes(), sc = c.getTransform().a, far = sc < .62 && v.live !== true, trees = (a, b) => TREES.forEach(([x, y, k, old]) => { if(y < a || y >= b || !seen(x, y - 120*k, 220*k)) return; if(ok && old) B.PROPS[['olive', 'cypress', 'palm', 'bush'][Math.round(x) % 4]](x, y, k*1.25, t + x, {}); else tree(x, y, k*1.3, Math.round(x) % 3, t); });
  if(Math.abs(sc - wasScale) > wasScale*.3) { sprites.length = 0; wasScale = sc; }
  let fresh = 0; const order = PLACES.map((p, i) => i).sort((a, b) => PLACES[a].ground - PLACES[b].ground); let from = 0;
  for(const i of order){ const p = PLACES[i]; trees(from, p.ground); from = Math.max(from, p.ground); if(!ok || !seen(p.x, p.ground - 100*p.k, 460*p.k)) continue;
    if(!far){ c.save(); c.translate(p.x, p.ground); c.scale(p.k, p.k); B.day(); scene(i, t); c.restore(); continue; }
    let q = sprites[i]; const z = Math.min(1.1, wasScale*p.k*1.15); // seen from far away: small pictures, a few of them painted again in each frame
    if(!q){ q = sprites[i] = document.createElement('canvas'); q.width = Math.ceil(860*z); q.height = Math.ceil(620*z); q.z = z; q.due = 1; }
    if(q.due || (i % 11 === turnOf % 11 && fresh < 7)){ fresh++; q.due = 0; const g = q.getContext('2d'), keep = c; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, q.width, q.height); g.setTransform(q.z, 0, 0, q.z, 430*q.z, 500*q.z); c = g; B.day(); scene(i, t); c = keep; }
    c.drawImage(q, p.x - 430*p.k, p.ground - 500*p.k, q.width/q.z*p.k, q.height/q.z*p.k); }
  trees(from, 4000); turnOf++;
  const a = stroll(t, 1500, 3500, 34, 5); if(ok && seen(a.x, 2560, 120)){ B.PROPS.camel(a.x - a.dir*84, 2572, .72, t, { dir: a.dir, walk: a.go ? 1 : 0 }); B.person('shepherd', a.x, 2576, .78, { t, dir: a.dir, walk: a.go ? 1 : 0, ph: t*6 }); }
  flock(t, 6, 1700, 84, 1.3, '#FFFFFF', 4300);
}
land.draw = draw; land.B = () => B; return land;
};
