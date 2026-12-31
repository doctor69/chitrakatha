/* The people of The Wind in the Willows: the jointed figure of the Mahabharata's people (../mahabharata/people.js, by way of ../munamadan/people.js),
   dressed for an English river in Edwardian days, and given the heads and tails of Mole, Rat, Toad, Badger and the rest. Every design here is new, drawn from the book's words.
   A figure stands with its feet at (x, y), faces right, and is about 165 units tall at s = 1 (the animals are smaller: see CAST).
   Options beyond the old ones: head (an animal's head), tail, coat, long (a long coat), shirt, sleeve, paw, sock, shoe, legs (leg length), headS (head size), check (a checked cloth), robe, belt, shawl. */
function limb(ax, ay, bx, by, l1, l2, bend){ // two bones from a to b; returns the joint
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - .01), a = Math.atan2(dy, dx), q = Math.acos(clamp((l1*l1 + d*d - l2*l2)/(2*l1*d), -1, 1))*bend;
  return [ax + Math.cos(a + q)*l1, ay + Math.sin(a + q)*l1, ax + Math.cos(a)*d, ay + Math.sin(a)*d];
}
const shade = (col, k) => mix(col, k < 0 ? '#2A1420' : '#FFFFFF', Math.abs(k));
const MOLE = '#433E4C', RATF = '#8E6A4C', TOADS = '#7E9A48', BADG = '#8E8E96';
const A_MOLE = { head: 'mole', skin: MOLE, paw: '#E6A2AC', tail: 'stub', legs: .78, headS: 1.4, s: .72 };
const A_RAT = { head: 'rat', skin: RATF, paw: '#DCA08C', tail: 'rat', legs: .84, headS: 1.35, s: .76 };
const A_TOAD = { head: 'toad', skin: TOADS, legs: .74, headS: 1.5, belly: 9, wide: 1.12, s: .8 };
const A_BADGER = { head: 'badger', skin: BADG, paw: '#3A3438', sock: '#3A3438', tail: 'short', legs: .9, headS: 1.35, belly: 5, wide: 1.15, s: .95 };
const RAT_CLOTHES = { shirt: '#F2ECDC', sleeve: '#F2ECDC', vest: '#2E6A5A', cloth: '#E8E0CA', trim: '#BFB49A' };
const TOAD_CHECK = { coat: '#D6A441', check: '#8A5A2A', shirt: '#F4EEDC', vest: '#B8323A', cloth: '#D6A441', trim: '#8A5A2A' };
const BADGER_COAT = { coat: '#5E4E40', shirt: '#E8E0D0', vest: '#7A6A4E', cloth: '#6A5A4A', trim: '#4A3E34' };
const WASH = { fem: 1, cloth: '#C9A0BC', check: '#F6EAF2', trim: '#8A5A70', shawl: '#5A4E64', crown: 'bonnet' };
const CAST = {
  // the four friends
  mole:       { ...A_MOLE, shirt: '#B5654A', cloth: '#6E6A80', trim: '#4E4A5E' },
  moleGown:   { ...A_MOLE, robe: '#5A7E9A', trim: '#E8D8B0' },
  moleWash:   { ...A_MOLE, ...WASH },
  moleArmed:  { ...A_MOLE, shirt: '#B5654A', cloth: '#6E6A80', trim: '#4E4A5E', belt: '#4A3A2A' },
  rat:        { ...A_RAT, ...RAT_CLOTHES },
  ratBoat:    { ...A_RAT, ...RAT_CLOTHES, crown: 'boater' },
  ratGown:    { ...A_RAT, robe: '#8A3E3E', trim: '#E8C890' },
  ratArmed:   { ...A_RAT, ...RAT_CLOTHES, belt: '#6A4A2E' },
  toad:       { ...A_TOAD, ...TOAD_CHECK },
  toadMotor:  { ...A_TOAD, coat: '#D9CBA4', long: 1, shirt: '#F4EEDC', vest: '#5A4A3A', cloth: '#7A5A3A', sock: '#7A5A3A', shoe: '#3A2A20', crown: 'motor' },
  toadWash:   { ...A_TOAD, ...WASH },
  toadSuit:   { ...A_TOAD, coat: '#3E4E6E', shirt: '#F4EEDC', vest: '#E8D8A8', cloth: '#3E4E6E', trim: '#2A3450' },
  toadRat:    { ...A_TOAD, ...RAT_CLOTHES },
  toadPlain:  { ...A_TOAD, shirt: '#F4EEDC', sleeve: '#F4EEDC', vest: '#B8323A', cloth: '#D6A441', check: '#8A5A2A', trim: '#8A5A2A' },
  toadArmed:  { ...A_TOAD, ...TOAD_CHECK, belt: '#6A4A2E' },
  badger:     { ...A_BADGER, ...BADGER_COAT },
  badgerGown: { ...A_BADGER, robe: '#7A4A3A', trim: '#C8A060', slippers: '#6A2E2E' },
  badgerArmed:{ ...A_BADGER, ...BADGER_COAT, belt: '#4A3A2A' },
  // the river and the wood
  otter:      { head: 'otter', skin: '#6E4E36', paw: '#5A3E2A', shirt: '#3E5E7E', sleeve: '#3E5E7E', cloth: '#4E5A6A', trim: '#3A4452', tail: 'otter', legs: .86, headS: 1.3, s: .84 },
  otterSweep: { head: 'otter', skin: '#6E4E36', paw: '#5A3E2A', shirt: '#3A3A3E', sleeve: '#3A3A3E', cloth: '#2E2E32', trim: '#1E1E22', tail: 'otter', legs: .86, headS: 1.3, s: .84, crown: 'cap' },
  portly:     { head: 'otter', skin: '#7E5A3E', paw: '#5A3E2A', shirt: '#7E5A3E', sleeve: '#7E5A3E', cloth: '#7E5A3E', trim: '#6A4A32', sock: '#7E5A3E', tail: 'otter', legs: .7, headS: 1.7, s: .42 },
  seaRat:     { head: 'rat', skin: '#7E6E62', paw: '#C8988A', shirt: '#4E6A96', sleeve: '#4E6A96', cloth: '#5A76A2', trim: '#3E567E', patch: '#8A9AB8', tail: 'rat', legs: .86, headS: 1.3, s: .78, earring: 1 },
  rabbit:     { head: 'rabbit', skin: '#B8A08A', paw: '#D8C8B4', shirt: '#9AB06A', sleeve: '#B8A08A', cloth: '#7A8A5A', trim: '#5A6A40', tail: 'puff', legs: .8, headS: 1.35, s: .64 },
  rabbit2:    { head: 'rabbit', skin: '#A89078', paw: '#D8C8B4', shirt: '#C88A6A', sleeve: '#A89078', cloth: '#8A6A5A', trim: '#6A4A3A', tail: 'puff', legs: .8, headS: 1.35, s: .6 },
  rabbitOld:  { head: 'rabbit', skin: '#A8988A', paw: '#D8C8B4', shirt: '#8A7A9A', sleeve: '#A8988A', cloth: '#6A6A7A', trim: '#4A4A5A', tail: 'puff', legs: .8, headS: 1.35, s: .66, crown: 'cap' },
  mouse:      { head: 'mouse', skin: '#C08A5A', paw: '#E8B8A8', shirt: '#4A6A9A', sleeve: '#4A6A9A', cloth: '#5A4E6A', trim: '#3E3450', scarf: '#C83A3A', tail: 'mouse', legs: .78, headS: 1.55, s: .46 },
  mouse2:     { head: 'mouse', skin: '#B4825A', paw: '#E8B8A8', shirt: '#6A8A4E', sleeve: '#6A8A4E', cloth: '#5A4E3E', trim: '#3E3428', scarf: '#C83A3A', tail: 'mouse', legs: .78, headS: 1.55, s: .44 },
  hedgehog:   { head: 'hedgehog', skin: '#B89070', paw: '#8A6A50', shirt: '#E2D6B8', sleeve: '#E2D6B8', cloth: '#7A6A58', trim: '#5A4A3A', legs: .76, headS: 1.5, s: .5, crown: 'cap', capCol: '#5A6A9A' },
  weasel:     { head: 'weasel', skin: '#B0723E', paw: '#8A5230', shirt: '#E8D8BE', sleeve: '#B0723E', scarf: '#C8403A', cloth: '#4A3E3A', trim: '#2E2624', tail: 'long', legs: .82, headS: 1.25, s: .7 },
  weasel2:    { head: 'weasel', skin: '#A86A3A', paw: '#8A5230', shirt: '#C8B898', sleeve: '#A86A3A', scarf: '#3A6A9A', cloth: '#3E3430', trim: '#2E2624', tail: 'long', legs: .82, headS: 1.25, s: .68 },
  weaselChief:{ head: 'weasel', skin: '#A8683A', paw: '#8A5230', coat: '#6A2E4A', shirt: '#F2E8D0', vest: '#E8B84A', cloth: '#3E2E36', trim: '#2A1E24', tail: 'long', legs: .82, headS: 1.25, s: .74 },
  stoat:      { head: 'weasel', skin: '#9A6A3E', paw: '#7A4E2E', coat: '#556A44', shirt: '#E8D8BE', cloth: '#4A4A3A', trim: '#E8D8A8', tail: 'stoat', legs: .82, headS: 1.25, s: .7, belt: '#3A2E24' },
  ferret:     { head: 'ferret', skin: '#E2CF98', paw: '#B8A070', coat: '#6A6A72', shirt: '#E8E0D0', cloth: '#4A4A52', trim: '#2E2E36', tail: 'long', legs: .82, headS: 1.25, s: .72, belt: '#3A2E24' },
  // people
  daughter:   { fem: 1, skin: '#F0C8A8', cloth: '#6A8EC0', trim: '#E8E0D0', apronW: '#FBF8F0', hair: '#8A5A3A', long: 1.1, shirt: '#6A8EC0', sleeve: '#6A8EC0' },
  gaoler:     { skin: '#E0B090', coat: '#4A4038', shirt: '#D8D0C0', cloth: '#3E3630', trim: '#2A241E', hair: '#D8D4CE', beard: '#E8E4DE', stache: 1, belly: 6, lean: .1 },
  aunt:       { ...WASH, skin: '#E4B898', hair: '#B0A8A0', long: .3, belly: 4, sleeve: '#C9A0BC' },
  bargeWoman: { fem: 1, skin: '#E2A08A', cloth: '#7E5A4E', trim: '#E8DCC8', apronW: '#EFE6D4', hair: '#6A4030', long: .3, crown: 'sunbonnet', belly: 12, wide: 1.22, sleeve: '#E2A08A' },
  housekeeper:{ fem: 1, skin: '#EAC0A0', cloth: '#3E3A48', trim: '#E8E0D0', apronW: '#FBF8F0', hair: '#A8A0A0', long: .3, crown: 'mob', sleeve: '#3E3A48' },
  magistrate: { skin: '#E8B898', coat: '#2A2A32', shirt: '#F8F4EC', cloth: '#2A2A32', trim: '#1A1A20', hair: '#E8E4E0', specs: 1, belly: 7, stache: 1 },
  clerk:      { skin: '#E0B494', coat: '#3A3640', shirt: '#F8F4EC', cloth: '#3A3640', trim: '#22202A', hair: '#5A4A3A', specs: 1 },
  police:     { skin: '#E4B08E', coat: '#22304E', shirt: '#22304E', sleeve: '#22304E', cloth: '#22304E', trim: '#C8B880', hair: '#4A3A2A', crown: 'helmet', stache: 1, belt: '#1A1A1A' },
  police2:    { skin: '#DCA484', coat: '#22304E', shirt: '#22304E', sleeve: '#22304E', cloth: '#22304E', trim: '#C8B880', hair: '#8A5A3A', crown: 'helmet', belly: 5, belt: '#1A1A1A' },
  driver:     { skin: '#D8A684', coat: '#3E5274', shirt: '#3E5274', sleeve: '#3E5274', cloth: '#3E5274', trim: '#2A3A56', hair: '#3A2E26', crown: 'cap', capCol: '#2A3A56', stache: 1, soot: 1 },
  clerkRail:  { skin: '#E0B494', coat: '#2E3A2E', shirt: '#F8F4EC', cloth: '#2E3A2E', trim: '#1E2A1E', hair: '#3A2E26', crown: 'cap', capCol: '#2E3A2E' },
  oldGent:    { skin: '#ECC0A0', coat: '#3A3A44', shirt: '#F8F4EC', cloth: '#5A5A64', trim: '#2A2A32', hair: '#E8E4E0', crown: 'topper', stache: 1 },
  porter:     { skin: '#D8A684', coat: '#4A3A2E', shirt: '#4A3A2E', sleeve: '#4A3A2E', cloth: '#4A3A2E', trim: '#C8A040', hair: '#3A2E26', crown: 'cap' },
  dealer:     { skin: '#C8906A', coat: '#6A4A36', shirt: '#E8DCC4', cloth: '#5A4A3A', trim: '#3A2E22', scarf: '#C8403A', hair: '#2A1E1A', crown: 'felt', stache: 1, earring: 1 },
  motorist:   { skin: '#ECBC9C', coat: '#C8BCA0', long: 1, shirt: '#F8F4EC', cloth: '#6A6058', trim: '#4A4038', hair: '#6A4A3A', crown: 'motor', stache: 1 },
  motorist2:  { skin: '#E8B494', coat: '#B4A890', long: 1, shirt: '#F8F4EC', cloth: '#5A5048', trim: '#3A3028', hair: '#3A2A22', crown: 'motor' },
  chauffeur:  { skin: '#DCA888', coat: '#3A4A3A', shirt: '#3A4A3A', sleeve: '#3A4A3A', cloth: '#3A4A3A', trim: '#1E2A1E', hair: '#2A221E', crown: 'cap', capCol: '#2A3A2A', sock: '#5A3A22', shoe: '#3A2416' },
  soldier:    { skin: '#E0AC8C', coat: '#A8322E', shirt: '#A8322E', sleeve: '#A8322E', cloth: '#2E2E3A', trim: '#E8D890', hair: '#4A3A2A', crown: 'steel', stache: 1 },
  sergeant:   { skin: '#D89C7C', coat: '#A8322E', shirt: '#A8322E', sleeve: '#A8322E', cloth: '#2E2E3A', trim: '#E8D890', hair: '#2A221E', crown: 'steel', stache: 1, belly: 8 },
  warder:     { skin: '#E4B898', coat: '#4A4E58', shirt: '#4A4E58', sleeve: '#4A4E58', cloth: '#3A3E48', trim: '#2A2E36', hair: '#D8D4D0', beard: '#E4E0DC', crown: 'steel' },
  villager:   { skin: '#E4B898', coat: '#6A5A4A', shirt: '#E8DCC4', cloth: '#5A5048', trim: '#3A3028', hair: '#6A4A3A', crown: 'felt' },
  villager2:  { fem: 1, skin: '#EAC0A0', cloth: '#8A6A9A', trim: '#E8E0D0', apronW: '#F4EEE2', hair: '#7A4A2A', long: .4, sleeve: '#8A6A9A' },
};
function person(who, x, y, s, o = {}){
  const P = { ...CAST[who], ...o }, t = P.t || 0, ph = P.ph || 0, w = P.walk || 0, kneel = P.kneel || 0, sit = P.sit || 0, kid = P.kid || 0, dir = P.dir || 1, wind = P.wind ?? 1;
  const L = P.legs ?? 1, skirt = P.fem || P.robe, robeCol = P.robe || P.cloth, paw = P.paw || P.skin, sock = P.sock || P.skin, shoe = P.shoe || (P.head ? paw : '#3A2A22');
  const breathe = Math.sin(t*1.7 + x*.01)*.7, bob = Math.abs(Math.sin(ph))*2.4*w, hip = (-84 + kneel*36 + sit*36)*L;
  if(!P.noShadow) contact(x, y + 2, 30*s*(P.wide || 1), .24);
  c.save(); c.translate(x, y - bob*s); c.scale(s*dir*(P.wide || 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  if(P.aura) glow(0, -90, 150, P.auraCol || 'rgba(255,240,196,.85)', P.aura);
  const lean = (P.lean || 0) + kneel*.08, sx = Math.sin(lean)*42, neck = [sx, hip - 42 + breathe*.4];
  const flow = (i, k) => Math.sin(t*2.1 - i*.8 + x*.02)*k*wind;
  if(P.tail) tailOf(P.tail, P.skin, hip, t, w, flow); // the tail, behind everything
  if(P.coat && P.long){ c.fillStyle = shade(P.coat, -.12); c.beginPath(); c.moveTo(sx - 13, neck[1] + 10); c.quadraticCurveTo(-22 - 10*w + flow(1, 2), hip + 30, -20 - 10*w + flow(2, 4), -16*L); c.lineTo(20, -16*L); c.quadraticCurveTo(18, hip + 10, sx + 12, neck[1] + 10); c.fill(); }
  const arm = (hand, near) => { const ax = sx + (near ? 5 : -5)*1.1, ay = neck[1] + 5, h = hand || [6 + Math.sin(ph + (near ? Math.PI : 0))*13*w + sx*.5, hip + 12 - Math.abs(Math.sin(ph))*3*w];
    const j = limb(ax, ay, h[0], h[1], 25, 25, P.bend ?? (h[0] >= ax - 6 ? 1 : -1)), base = P.sleeve || P.coat || P.robe || P.skin, col = near ? base : shade(base, -.2), aw = 7.8;
    c.strokeStyle = col; c.lineWidth = aw; c.beginPath(); c.moveTo(ax, ay); c.lineTo(j[0], j[1]); c.stroke(); c.lineWidth = aw - 1.2; c.beginPath(); c.moveTo(j[0], j[1]); c.lineTo(j[2], j[3]); c.stroke();
    c.fillStyle = near ? paw : shade(paw, -.2); c.beginPath(); c.arc(j[2], j[3], P.head ? 4.4 : 3.6, 0, TAU); c.fill();
    return j; };
  const hf = arm(P.handF, false);
  // legs and lower cloth
  const cg = c.createLinearGradient(-20, 0, 24, 0); cg.addColorStop(0, shade(robeCol, -.2)); cg.addColorStop(.45, robeCol); cg.addColorStop(1, shade(robeCol, -.06));
  if(skirt){
    const sw = Math.sin(ph)*5*w, fl = 21 + 3*wind + kneel*12 + (P.belly || 0)*.5, y0 = hip - 6;
    for(const d of [-1, 1]){ c.fillStyle = d < 0 ? shade(P.slippers || shoe, -.2) : P.slippers || shoe; c.beginPath(); c.ellipse(d*6 + 6 + Math.sin(ph + (d < 0 ? Math.PI : 0))*8*w, -3, P.slippers ? 10 : 8, 4, 0, 0, TAU); c.fill(); }
    c.fillStyle = cg; c.beginPath(); c.moveTo(sx*.4 - 11, y0); c.bezierCurveTo(-19, y0 + 16, -14 - kneel*8, -34, -fl - 6*w - flow(1, 2), -2); c.quadraticCurveTo(0, 3, fl + sw + kneel*10, -2); c.bezierCurveTo(15 + kneel*22, -30, 19 + kneel*14, y0 + 16, sx*.4 + 11, y0); c.closePath(); c.fill();
    if(P.check){ c.save(); c.clip(); c.strokeStyle = P.check; c.lineWidth = 1.3; c.globalAlpha *= .45; c.beginPath(); for(let i=-6;i<7;i++){ c.moveTo(i*6, y0); c.lineTo(i*6 + 6, 0); } for(let yy=y0; yy<0; yy+=7){ c.moveTo(-40, yy); c.lineTo(40, yy + 2); } c.stroke(); c.restore(); }
    c.strokeStyle = shade(robeCol, -.22); c.lineWidth = 1; c.beginPath(); for(let i=0;i<5;i++){ const q = (i - 1)/4; c.moveTo(4 + q*5, y0 + 6); c.quadraticCurveTo(3 + q*9 + sw*.4, -40, -4 + q*22 + sw*.9, -1); } c.stroke();
    c.strokeStyle = P.trim; c.lineWidth = 3; c.beginPath(); c.moveTo(-fl - 6*w - flow(1, 2) + 1, -4); c.quadraticCurveTo(0, 1, fl + sw + kneel*10 - 1, -4); c.stroke();
    if(P.apronW){ c.fillStyle = P.apronW; c.beginPath(); c.moveTo(sx*.3 - 4, hip - 2); c.lineTo(sx*.3 + 14 + (P.belly || 0)*.5, hip - 2); c.quadraticCurveTo(fl + sw + 2, hip*.4, fl + sw - 1, -10); c.lineTo(2, -8); c.quadraticCurveTo(-2, hip*.4, sx*.3 - 4, hip - 2); c.fill(); }
  } else {
    c.save(); c.scale(1, L); const hu = hip/L;
    const leg = (p, far) => { const lift = Math.max(0, Math.cos(p))*9*w, f = Math.sin(p)*21*w + (far ? -5 : 5)*(1 - w), fx = f + sit*30 + kneel*(far ? -20 : 14), fy = -lift, kx = lerp(f*.45 + 4 + Math.max(0, Math.cos(p))*6*w, far ? 6 : 24, Math.max(kneel, 0)) + sit*28, ky = lerp(lerp(-43, far ? -6 : -40, kneel), -48, sit);
      const col = far ? shade(P.cloth, -.2) : P.cloth, sk = far ? shade(sock, -.2) : sock, mx = lerp(kx, fx, .55), my = lerp(ky, fy, .55);
      c.strokeStyle = sk; c.lineWidth = 7.4; c.beginPath(); c.moveTo(mx, my); c.lineTo(fx, fy - 3); c.stroke(); c.strokeStyle = far ? shade(shoe, -.2) : shoe; c.lineWidth = P.head ? 7.4 : 6; c.beginPath(); c.moveTo(fx - 1, fy - 2.6); c.lineTo(fx + (P.head ? 11 : 9), fy - 2); c.stroke();
      c.strokeStyle = col; c.lineWidth = 17 + (P.belly || 0)*.3; c.beginPath(); c.moveTo((far ? -2 : 2), hu + 4); c.lineTo(kx, ky); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(kx, ky); c.lineTo(mx, my); c.stroke();
      if(P.patch && !far){ c.fillStyle = P.patch; c.fillRect(kx - 4, ky - 5, 8, 8); }
      if(P.check){ c.strokeStyle = P.check; c.lineWidth = 1; c.globalAlpha *= .5; c.beginPath(); for(const q of [.25, .5, .75]){ const px = lerp(kx, mx, q), py = lerp(ky, my, q); c.moveTo(px - 6, py); c.lineTo(px + 6, py); } c.stroke(); c.globalAlpha /= .5; } };
    leg(ph + Math.PI, true); leg(ph, false); c.restore();
    if(P.coat && !P.long){ c.fillStyle = shade(P.coat, -.05); c.beginPath(); c.moveTo(sx*.3 - 12 - (P.belly || 0)*.3, hip - 8); c.lineTo(sx*.3 + 12 + (P.belly || 0)*.7, hip - 8); c.quadraticCurveTo(16 + sit*14, hip + 10, 12 + sit*24, hip + 26 - sit*16); c.lineTo(-12, hip + 24 - sit*12); c.quadraticCurveTo(-14, hip + 8, sx*.3 - 12 - (P.belly || 0)*.3, hip - 8); c.fill(); }
    else if(P.coat && P.long){ c.fillStyle = P.coat; c.beginPath(); c.moveTo(sx*.3 - 12, hip - 8); c.lineTo(sx*.3 + 13 + (P.belly || 0)*.6, hip - 8); c.quadraticCurveTo(22 + sit*16, hip*.5, 22 + sit*30 + Math.sin(ph)*5*w, -16*L - sit*10); c.lineTo(-6 + sit*20, -18*L - sit*10); c.quadraticCurveTo(-14, hip*.5, sx*.3 - 12, hip - 8); c.fill(); c.strokeStyle = shade(P.coat, -.2); c.lineWidth = 1.2; c.beginPath(); c.moveTo(sx*.3 + 6, hip - 6); c.lineTo(10 + sit*24, -18*L); c.stroke(); }
  }
  // the body
  const bw = 14.5 + (P.belly || 0)*.3, ww = 10 + (P.belly || 0), top = neck[1], torso = P.shirt || (P.robe ? P.robe : P.fem ? P.cloth : P.skin);
  const body = col => { c.fillStyle = col; c.beginPath(); c.moveTo(sx - bw + 3, top); c.quadraticCurveTo(sx - bw - 1, top + 3, sx - bw + 1, top + 14); c.quadraticCurveTo(sx*.5 - ww - 1, top + 26, sx*.3 - ww, hip - 2); c.lineTo(sx*.3 + ww, hip - 2); c.quadraticCurveTo(sx*.5 + ww + 1 + (P.belly || 0), top + 26, sx + bw - 1, top + 14); c.quadraticCurveTo(sx + bw + 1, top + 3, sx + bw - 4, top); c.quadraticCurveTo(sx, top - 5, sx - bw + 3, top); c.fill(); };
  body(torso);
  if(P.check && P.fem){ c.save(); body(torso); c.clip(); c.strokeStyle = P.check; c.lineWidth = 1.2; c.globalAlpha *= .45; c.beginPath(); for(let i=-4;i<5;i++){ c.moveTo(sx + i*6, top); c.lineTo(sx + i*6 + 4, hip); } c.stroke(); c.restore(); }
  if(P.robe){ c.strokeStyle = P.trim; c.lineWidth = 3.4; c.beginPath(); c.moveTo(sx - 4, top - 1); c.quadraticCurveTo(sx + 8, top + 22, sx*.3 + 9, hip - 2); c.lineTo(10, -4); c.stroke(); c.fillStyle = P.trim; c.beginPath(); c.roundRect(sx*.3 - ww - 1, hip - 6, ww*2 + 2, 5, 3); c.fill(); }
  if(P.vest){ c.fillStyle = P.vest; c.beginPath(); c.moveTo(sx - 4, top + 2); c.quadraticCurveTo(sx + 2, top + 22, sx*.3 + 4, hip - 4); c.lineTo(sx*.3 + ww + (P.belly || 0)*.2, hip - 4); c.quadraticCurveTo(sx*.5 + ww + (P.belly || 0), top + 24, sx + bw - 2, top + 4); c.lineTo(sx + 6, top + 1); c.closePath(); c.fill(); c.fillStyle = shade(P.vest, .5); for(let i=0;i<3;i++){ c.beginPath(); c.arc(sx + 6 + i*1.4 + (P.belly || 0)*.2*i, top + 14 + i*9, 1.5, 0, TAU); c.fill(); } }
  if(P.coat){ c.fillStyle = P.coat; c.beginPath(); c.moveTo(sx - bw + 2, top); c.lineTo(sx - 2, top); c.lineTo(sx + 3, top + 14); c.quadraticCurveTo(sx*.4 - 2, hip - 12, sx*.3 - 2, hip - 3); c.lineTo(sx*.3 - ww - 1, hip - 3); c.quadraticCurveTo(sx*.5 - ww - 2, top + 26, sx - bw + 1, top + 14); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(sx + bw - 3, top + 1); c.lineTo(sx + 9, top + 1); c.lineTo(sx + 7, top + 12); c.quadraticCurveTo(sx + 14 + (P.belly || 0), top + 30, sx*.3 + ww + 1 + (P.belly || 0)*.3, hip - 3); c.quadraticCurveTo(sx*.5 + ww + 2 + (P.belly || 0), top + 26, sx + bw, top + 14); c.closePath(); c.fill();
    c.fillStyle = shade(P.coat, -.18); c.beginPath(); c.moveTo(sx - 2, top); c.lineTo(sx + 5, top + 12); c.lineTo(sx + 1, top + 16); c.closePath(); c.fill(); c.beginPath(); c.moveTo(sx + 9, top + 1); c.lineTo(sx + 6, top + 12); c.lineTo(sx + 11, top + 14); c.closePath(); c.fill();
    if(P.check){ c.save(); c.globalAlpha *= .45; c.strokeStyle = P.check; c.lineWidth = 1; c.beginPath(); for(let i=0;i<5;i++){ c.moveTo(sx - bw + 2, top + 6 + i*8); c.lineTo(sx - 2, top + 7 + i*8); c.moveTo(sx + 10, top + 7 + i*8); c.lineTo(sx + bw + (P.belly || 0)*.6, top + 6 + i*8); } c.stroke(); c.restore(); } }
  if(P.belt){ c.fillStyle = P.belt; c.beginPath(); c.roundRect(sx*.3 - ww - 2, hip - 10, ww*2 + 4 + (P.belly || 0)*.5, 6, 2); c.fill(); c.fillStyle = '#D8C060'; c.fillRect(sx*.3 + 4, hip - 10, 5, 6); }
  if(P.shawl){ c.fillStyle = P.shawl; c.beginPath(); c.moveTo(sx - bw - 2, top - 2); c.quadraticCurveTo(sx, top + 30, sx + bw + 2, top - 2); c.quadraticCurveTo(sx, top + 6, sx - bw - 2, top - 2); c.fill(); c.beginPath(); c.moveTo(sx - bw - 1, top); c.quadraticCurveTo(sx - bw - 6 + flow(1, 2), top + 26, sx - bw + 2, top + 34); c.lineTo(sx - bw + 8, top + 10); c.fill(); }
  if(P.scarf && !P.robe){ c.fillStyle = P.scarf; c.beginPath(); c.ellipse(sx + 1, top + 1, 10, 4.6, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(sx - 6, top + 2); c.quadraticCurveTo(sx - 16 - 8*w + flow(1, 3), top + 12, sx - 18 - 10*w + flow(2, 5), top + 22); c.lineTo(sx - 10, top + 20); c.closePath(); c.fill(); }
  if(P.soot){ c.fillStyle = 'rgba(40,30,30,.25)'; c.beginPath(); c.arc(sx - 4, top + 18, 6, 0, TAU); c.arc(sx + 6, top + 30, 4, 0, TAU); c.fill(); }
  // the head
  c.save(); c.translate(sx + 1.5, top - 3); c.strokeStyle = P.head ? P.skin : shade(P.skin, -.12); c.lineWidth = P.head ? 12 : 8; c.beginPath(); c.moveTo(0, 2); c.lineTo(1, -7); c.stroke();
  c.translate(1.5, -15); c.rotate((P.nod || 0) + lean*.4); const hs = (P.headS || 1.04) + kid*.28; c.translate(0, P.head ? 2 - kid*3 : -kid*3); c.scale(hs, hs);
  if(P.head) animalHead(P.head, P, t, x); else humanHead(P, t, x, flow);
  if(P.crown) hat(P.crown, P, t);
  c.restore();
  // near arm last, holding things
  if(P.carry){ const h = P.handN || [22, hip - 14]; c.save(); c.translate(h[0] - 2, h[1] - 7); P.carry(); c.restore(); }
  const hn = arm(P.handN, true); if(P.grip) P.grip(hn[2], hn[3], hf[2], hf[3]);
  c.restore();
}
function humanHead(P, t, x, flow){
  if(P.fem && P.long){ const L = 30*P.long; c.fillStyle = P.hair; c.beginPath(); c.moveTo(2, -13); c.bezierCurveTo(-16, -12, -15 + flow(1, 2), L*.5, -13 + flow(2, 3), L); c.quadraticCurveTo(-6, L + 4, -3, L*.8); c.bezierCurveTo(0, L*.4, 4, 12, 6, 4); c.fill(); }
  else { c.fillStyle = P.hair; c.beginPath(); c.moveTo(4, -12); c.bezierCurveTo(-14, -16, -17, 2, -12, 10); c.quadraticCurveTo(-13, 15, -7, 15); c.quadraticCurveTo(-2, 12, -1, 6); c.closePath(); c.fill(); }
  c.fillStyle = P.skin; c.beginPath(); c.moveTo(5, -11); c.quadraticCurveTo(10.6, -8, 10.4, -3); c.quadraticCurveTo(12.4, 0, 14, 2.6); c.quadraticCurveTo(13, 4.4, 10.9, 4.2); c.quadraticCurveTo(12, 6, 10.8, 7.4); c.quadraticCurveTo(10.8, 11, 6.6, 12); c.quadraticCurveTo(0, 12, -4, 6); c.quadraticCurveTo(-11, 0, -8, -7); c.quadraticCurveTo(-3, -13, 5, -11); c.fill();
  c.fillStyle = 'rgba(214,90,70,.22)'; c.beginPath(); c.arc(5, 4.6, 3.4, 0, TAU); c.fill();
  c.fillStyle = P.hair; c.beginPath(); c.moveTo(8, -9.4); c.quadraticCurveTo(0, -9, -1, -1); c.quadraticCurveTo(-3, 6, -6, 8); c.bezierCurveTo(-15, 2, -13, -14, 1, -14); c.quadraticCurveTo(7, -13.6, 8, -9.4); c.fill();
  eyeOf(P, t, x, 7, -1.4, 2.9, 1.9);
  c.lineWidth = 1.5; c.strokeStyle = P.hair; const sad = P.sad || 0, mad = P.mad || 0; c.beginPath(); c.moveTo(3.4, -5.4 + sad*.8 - mad*2); c.quadraticCurveTo(7, -7.6 + sad*.8 + mad*1.4, 10, -5.6 - sad*1.4 + mad*2.2); c.stroke();
  mouthOf(P, t, 6.6, 10.8, 7, P.fem ? '#B8483E' : '#8A4034');
  if(P.beard){ c.fillStyle = P.beard; c.beginPath(); c.moveTo(-1, 6); c.quadraticCurveTo(4, 9, 11, 8.6); c.quadraticCurveTo(12, 17, 6 + flow(2, .6), 20); c.quadraticCurveTo(0, 16, -1, 6); c.fill(); }
  if(P.stache){ c.fillStyle = P.beard || P.hair; c.beginPath(); c.moveTo(4, 6.4); c.quadraticCurveTo(9, 2.8, 14, 5.2); c.quadraticCurveTo(10, 6.6, 4, 6.4); c.fill(); }
  if(P.specs){ c.strokeStyle = '#4A3A2A'; c.lineWidth = .9; c.beginPath(); c.arc(8, -1.2, 3, 0, TAU); c.moveTo(5, -1.4); c.lineTo(-4, -2); c.stroke(); }
  if(P.earring){ c.strokeStyle = GOLD; c.lineWidth = 1.2; c.beginPath(); c.arc(-1.4, 6, 2.4, 0, TAU); c.stroke(); }
}
function eyeOf(P, t, x, ex, ey, rx, ry, col = '#22141A'){ const eye = P.eyes || 'open', blink = (t*.31 + x*.013) % 1 > .97; c.strokeStyle = '#2A1A20'; c.lineWidth = 1.2;
  if(eye === 'open' && !blink){ c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(ex, ey, rx, ry, .1, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(ex + rx*.3, ey + .1, Math.min(rx, ry)*.85, 0, TAU); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(ex + rx*.5, ey - ry*.3, .7, 0, TAU); c.fill(); }
  else { c.beginPath(); c.moveTo(ex - rx, ey); c.quadraticCurveTo(ex, ey + ry*1.2, ex + rx, ey - .2); c.stroke(); } }
function mouthOf(P, t, x0, x1, y, col){ const sad = P.sad || 0, joy = P.joy || 0; c.strokeStyle = col; c.lineWidth = 1.3; c.beginPath(); if(P.talk && Math.sin(t*11) > .1){ c.fillStyle = '#6A2A2A'; c.ellipse((x0 + x1)/2 + 1, y, 1.9, 1.5, 0, 0, TAU); c.fill(); } else { c.moveTo(x0, y + sad*.6 - joy*.6); c.quadraticCurveTo((x0 + x1)/2, y + 1.4 - sad*2 + joy*2, x1, y - .4 + sad - joy); c.stroke(); } }
const whiskers = (x, y, col = 'rgba(40,30,30,.55)', n = 3, l = 11) => { c.strokeStyle = col; c.lineWidth = .6; c.beginPath(); for(let i=0;i<n;i++){ c.moveTo(x, y); c.quadraticCurveTo(x + l*.6, y - 2 + i*2, x + l, y - 4 + i*4); } c.stroke(); };
const blinking = (P, t, x) => P.eyes === 'shut' || (t*.31 + x*.013) % 1 > .97;
function dotEye(P, t, x, ex, ey, r, col = '#100A0E'){ if(blinking(P, t, x)){ c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(ex - r, ey); c.quadraticCurveTo(ex, ey + r*.8, ex + r, ey); c.stroke(); return; }
  if(P.eyes === 'glazed'){ c.fillStyle = '#9AAAB0'; c.beginPath(); c.arc(ex, ey, r*1.1, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = .6; c.beginPath(); c.moveTo(ex - r, ey - .6); c.lineTo(ex + r, ey + .6); c.stroke(); return; }
  c.fillStyle = col; c.beginPath(); c.arc(ex, ey, r, 0, TAU); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(ex + r*.35, ey - r*.35, r*.36, 0, TAU); c.fill(); }
const brow = (P, col, x0, y0, x1, y1) => { const sad = P.sad || 0, mad = P.mad || 0; if(!sad && !mad) return; c.strokeStyle = col; c.lineWidth = 1.1; c.beginPath(); c.moveTo(x0, y0 + sad - mad); c.lineTo(x1, y1 - sad*1.4 + mad*1.6); c.stroke(); };
function smallMouth(P, t, x, y, col){ const talk = P.talk && Math.sin(t*11) > .1, sad = P.sad || 0, joy = P.joy || 0; if(talk){ c.fillStyle = '#5A2A2A'; c.beginPath(); c.ellipse(x + 2.6, y + .6, 1.9, 1.3, 0, 0, TAU); c.fill(); return; } c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3, y + 1.4 - sad*1.6 + joy*1.4, x + 5.6, y - .4); c.stroke(); }
function animalHead(kind, P, t, x){ const F = P.skin;
  if(kind === 'mole'){ // a round velvet head, a long pink snout, eyes like pinheads
    c.fillStyle = F; c.beginPath(); c.ellipse(0, 0, 12, 11, 0, 0, TAU); c.fill(); c.fillStyle = shade(F, .14); c.beginPath(); c.ellipse(-2, -5, 7, 4, -.3, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.moveTo(6, -6); c.quadraticCurveTo(17, -3, 21, 1); c.quadraticCurveTo(16, 6, 6, 7); c.fill();
    c.fillStyle = '#E6A2AC'; c.beginPath(); c.ellipse(21, 1.2, 3.2, 2.6, 0, 0, TAU); c.fill(); c.fillStyle = '#B86A78'; c.beginPath(); c.arc(22.4, .6, .8, 0, TAU); c.fill();
    whiskers(18, 3, 'rgba(220,210,220,.7)'); dotEye(P, t, x, 7.6, -3.2, 1.6, '#0E0A12'); brow(P, 'rgba(200,190,210,.8)', 5, -6.5, 10, -6); smallMouth(P, t, 10, 5.4, '#2A1E2A'); }
  else if(kind === 'rat' || kind === 'mouse'){ const m = kind === 'mouse';
    c.fillStyle = shade(F, -.12); c.beginPath(); c.arc(-3, m ? -12 : -10, m ? 7.6 : 5.6, 0, TAU); c.fill(); c.fillStyle = '#E8A8A0'; c.beginPath(); c.arc(-2.6, m ? -11.6 : -9.8, m ? 4.6 : 3.2, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.ellipse(0, -1, 11, 10, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(4, -7); c.quadraticCurveTo(15, -4, m ? 19 : 18, 2); c.quadraticCurveTo(14, 8, 3, 8); c.fill();
    c.fillStyle = shade(F, .35); c.beginPath(); c.ellipse(8, 5, 7, 3.6, -.1, 0, TAU); c.fill();
    c.fillStyle = '#6A3A3A'; c.beginPath(); c.arc(m ? 19 : 18, 1.6, 2.1, 0, TAU); c.fill(); whiskers(15, 3);
    if(!m){ c.fillStyle = shade(F, -.25); c.beginPath(); c.arc(-3, -10, 5.6, Math.PI*1.1, Math.PI*1.9); c.fill(); }
    dotEye(P, t, x, 7.6, -2.8, 2.1); brow(P, shade(F, -.4), 4.6, -6, 9.6, -5.8); smallMouth(P, t, 9, 6, shade(F, -.45));
    if(P.earring){ c.strokeStyle = GOLD; c.lineWidth = 1.2; c.beginPath(); c.arc(-4.6, -4.4, 2.2, 0, TAU); c.stroke(); } }
  else if(kind === 'toad'){ // broad and flat, a great wide mouth, gold eyes on top
    const talk = P.talk && Math.sin(t*11) > .1, sad = P.sad || 0;
    c.fillStyle = shade(F, -.12); c.beginPath(); c.arc(-1, -9, 4.4, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.moveTo(-11, 4); c.quadraticCurveTo(-13, -8, 0, -9); c.quadraticCurveTo(14, -10, 19, 0); c.quadraticCurveTo(20, 5, 14, 8); c.quadraticCurveTo(0, 11, -11, 4); c.fill();
    c.fillStyle = '#E2DA9A'; c.beginPath(); c.moveTo(-6, 6); c.quadraticCurveTo(6, 12, 15, 7); c.quadraticCurveTo(6, 8, -6, 6); c.fill();
    c.fillStyle = shade(F, -.22); for(const [a, b, r] of [[-5, -3, 1.8], [-1, 1, 1.3], [3, -5, 1.2], [-8, 0, 1.4], [9, -6, 1], [1, -7, 1.1]]){ c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); }
    c.fillStyle = F; c.beginPath(); c.arc(7, -8.6, 5, 0, TAU); c.fill();
    if(blinking(P, t, x)){ c.strokeStyle = '#2A2A14'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(3.6, -8.6); c.quadraticCurveTo(7, -6.6, 10.6, -8.6); c.stroke(); }
    else { c.fillStyle = '#F2C64A'; c.beginPath(); c.arc(7.6, -9, 3.7, 0, TAU); c.fill(); c.fillStyle = '#1A1408'; c.beginPath(); c.ellipse(8.4, -9, 2, 1.1, 0, 0, TAU); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(9, -10.2, .7, 0, TAU); c.fill(); }
    if(P.goggles){ c.strokeStyle = '#8A6A3A'; c.lineWidth = 1.6; c.fillStyle = 'rgba(190,220,230,.55)'; c.beginPath(); c.arc(7.6, -9, 4.8, 0, TAU); c.fill(); c.stroke(); }
    brow(P, shade(F, -.45), 3.4, -12.6, 10.6, -13);
    if(P.tears){ c.fillStyle = 'rgba(180,220,255,.9)'; for(let i=0;i<2;i++){ const q = (t*.8 + i*.5) % 1; c.beginPath(); c.ellipse(11 + q*2, -5 + q*14, 1.2, 1.8, 0, 0, TAU); c.fill(); } }
    c.fillStyle = '#2A2A14'; c.beginPath(); c.arc(17.4, -2.4, .9, 0, TAU); c.fill();
    if(talk){ c.fillStyle = '#7A2A30'; c.beginPath(); c.moveTo(-2, 3.4); c.quadraticCurveTo(9, 9, 18, 3.6); c.quadraticCurveTo(9, 4.4, -2, 3.4); c.fill(); }
    else { c.strokeStyle = shade(F, -.5); c.lineWidth = 1.3; const joy = P.joy ?? .5; c.beginPath(); c.moveTo(-3, 3 - joy); c.quadraticCurveTo(8, 5.6 + joy*2 - sad*4, 18, 2.2 - joy*.8 + sad); c.stroke(); } }
  else if(kind === 'badger'){ // grey head, white face, a black band through each eye
    c.fillStyle = '#F4F2EE'; c.beginPath(); c.arc(-5, -10, 4.2, 0, TAU); c.fill(); c.fillStyle = '#2A2628'; c.beginPath(); c.arc(-5, -9.6, 3, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.ellipse(-1, 0, 12.5, 11.5, 0, 0, TAU); c.fill();
    c.fillStyle = '#F4F2EE'; c.beginPath(); c.moveTo(-7, 9); c.quadraticCurveTo(-3, -1, 6, 1); c.quadraticCurveTo(14, 2, 20, 4); c.quadraticCurveTo(12, 10, -7, 9); c.fill();
    c.beginPath(); c.moveTo(-4, -11); c.quadraticCurveTo(8, -9, 20, 2); c.quadraticCurveTo(8, -3, -6, -5); c.closePath(); c.fill();
    c.fillStyle = '#26222A'; c.beginPath(); c.moveTo(-7, -7); c.quadraticCurveTo(6, -6, 19, 2.4); c.quadraticCurveTo(8, 1, -6, 1); c.closePath(); c.fill();
    c.beginPath(); c.arc(20, 3, 2.6, 0, TAU); c.fill();
    if(blinking(P, t, x)){ c.strokeStyle = '#8A8A90'; c.lineWidth = 1; c.beginPath(); c.moveTo(4.6, -2.6); c.lineTo(8, -2.2); c.stroke(); } else { c.fillStyle = '#E8E0D0'; c.beginPath(); c.arc(6.6, -2.6, 1.8, 0, TAU); c.fill(); c.fillStyle = '#100A0E'; c.beginPath(); c.arc(7, -2.6, 1.2, 0, TAU); c.fill(); }
    brow(P, '#F4F2EE', 3.6, -5.4, 9.6, -5.6); smallMouth(P, t, 11, 6.2, '#8A8A90'); whiskers(17, 4.4, 'rgba(60,60,60,.4)', 2, 8); }
  else if(kind === 'otter'){ // sleek and flat-headed, a broad whiskery muzzle
    c.fillStyle = shade(F, -.15); c.beginPath(); c.arc(-5, -7, 3, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.ellipse(0, 0, 12, 9, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(10, 3, 9, 6.4, 0, 0, TAU); c.fill();
    c.fillStyle = '#C8A882'; c.beginPath(); c.ellipse(9, 6, 8, 3.6, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-2, 8, 7, 3, 0, 0, TAU); c.fill();
    c.fillStyle = '#2A1E1A'; c.beginPath(); c.ellipse(18.4, 1.4, 2.4, 1.8, 0, 0, TAU); c.fill(); whiskers(14, 4, 'rgba(240,230,210,.7)', 4, 12);
    dotEye(P, t, x, 6.4, -2.8, 1.9); brow(P, shade(F, -.4), 3.4, -5.6, 9, -5.4); smallMouth(P, t, 9, 7.4, shade(F, -.4)); }
  else if(kind === 'weasel' || kind === 'ferret'){ // narrow, sharp, bright-eyed
    c.fillStyle = shade(F, -.15); c.beginPath(); c.arc(-3, -8, 4, 0, TAU); c.fill(); c.fillStyle = '#E8B8A8'; c.beginPath(); c.arc(-2.8, -7.8, 2.2, 0, TAU); c.fill();
    c.fillStyle = F; c.beginPath(); c.ellipse(0, -1, 10, 8, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(4, -6); c.quadraticCurveTo(14, -4, 18, 0); c.quadraticCurveTo(13, 5, 3, 5); c.fill();
    c.fillStyle = '#F4ECDC'; c.beginPath(); c.moveTo(-7, 5); c.quadraticCurveTo(4, 1, 17, 1.4); c.quadraticCurveTo(10, 7, -5, 8); c.fill();
    if(kind === 'ferret'){ c.fillStyle = 'rgba(90,64,48,.8)'; c.beginPath(); c.ellipse(6, -2.6, 5.4, 3, -.1, 0, TAU); c.fill(); }
    c.fillStyle = '#3A2020'; c.beginPath(); c.arc(18, .4, 1.6, 0, TAU); c.fill(); whiskers(14, 1.6, 'rgba(60,40,40,.5)', 3, 9);
    dotEye(P, t, x, 6.6, -2.6, 1.8, '#0E0A0A'); brow(P, shade(F, -.5), 4, -5.6, 9.6, -4.8); smallMouth(P, t, 9, 3, shade(F, -.45)); }
  else if(kind === 'rabbit'){
    for(const [d, a] of [[-1, -.42], [1, -.22]]){ c.save(); c.translate(-2 + d*2, -8); c.rotate(a + Math.sin(t*1.3 + d)*.04); c.fillStyle = d < 0 ? shade(F, -.15) : F; c.beginPath(); c.ellipse(0, -12, 4.2, 12, 0, 0, TAU); c.fill(); if(d > 0){ c.fillStyle = '#E8B4AC'; c.beginPath(); c.ellipse(.6, -12, 2.2, 9, 0, 0, TAU); c.fill(); } c.restore(); }
    c.fillStyle = F; c.beginPath(); c.ellipse(0, 0, 11, 10, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(9, 3, 7, 6, 0, 0, TAU); c.fill();
    c.fillStyle = shade(F, .45); c.beginPath(); c.ellipse(10, 6, 6, 3.4, 0, 0, TAU); c.fill(); c.fillStyle = '#C87A80'; c.beginPath(); c.arc(15.4, 2, 1.6, 0, TAU); c.fill(); whiskers(13, 4);
    dotEye(P, t, x, 6, -2.6, 2.4, '#1A0E0A'); brow(P, shade(F, -.4), 3, -6, 9, -5.6); smallMouth(P, t, 9.6, 7, shade(F, -.4)); }
  else if(kind === 'hedgehog'){
    c.fillStyle = '#6A4E36'; c.beginPath(); for(let i=0;i<12;i++){ const a = Math.PI*(.55 + i*.09), r = i % 2 ? 11 : 17; c.lineTo(-2 + Math.cos(a)*r, -1 + Math.sin(a)*r); } c.lineTo(4, -10); c.fill();
    c.fillStyle = F; c.beginPath(); c.ellipse(3, 1, 9, 8, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(8, -3); c.quadraticCurveTo(15, 0, 17, 3); c.quadraticCurveTo(13, 7, 6, 7); c.fill();
    c.fillStyle = '#2A1A16'; c.beginPath(); c.arc(17, 3, 1.7, 0, TAU); c.fill(); dotEye(P, t, x, 8.4, -1, 1.6, '#2A1A16'); smallMouth(P, t, 10, 5.6, '#5A3A2A'); }
}
function tailOf(kind, col, hip, t, w, flow){ c.lineCap = 'round';
  if(kind === 'rat' || kind === 'mouse'){ c.strokeStyle = kind === 'mouse' ? '#D8A8A0' : shade(col, .18); c.lineWidth = 2.6; c.beginPath(); c.moveTo(-10, hip + 12); c.bezierCurveTo(-36, hip + 26 + flow(1, 3), -44 + flow(2, 6), -8, -64 + flow(3, 8), -4 + Math.sin(t*1.3)*3); c.stroke(); }
  else if(kind === 'otter' || kind === 'long' || kind === 'stoat'){ const o = kind === 'otter'; c.strokeStyle = col; c.lineWidth = o ? 10 : 6; c.beginPath(); c.moveTo(-8, hip + 10); c.quadraticCurveTo(-30, hip + 22 + flow(1, 3), -40 + flow(2, 5), o ? -4 : hip + 30); c.stroke(); c.lineWidth = o ? 5 : 4; c.beginPath(); c.moveTo(-38 + flow(2, 5), o ? -5 : hip + 29); c.lineTo(-50 + flow(3, 6), o ? -2 : hip + 42); c.stroke();
    if(kind === 'stoat'){ c.strokeStyle = '#1A1416'; c.lineWidth = 5; c.beginPath(); c.moveTo(-45 + flow(3, 6), hip + 37); c.lineTo(-50 + flow(3, 6), hip + 43); c.stroke(); } }
  else if(kind === 'stub' || kind === 'short'){ c.fillStyle = col; c.beginPath(); c.ellipse(-14, hip + 14, kind === 'short' ? 9 : 5, kind === 'short' ? 5 : 3, -.5, 0, TAU); c.fill(); }
  else if(kind === 'puff'){ c.fillStyle = '#F4F0EA'; c.beginPath(); c.arc(-14, hip + 10, 6, 0, TAU); c.fill(); }
}
function hat(kind, P, t){
  const ink = '#2A2428';
  if(kind === 'boater'){ c.fillStyle = '#E8D08A'; c.beginPath(); c.ellipse(1, -12, 15, 3.2, -.08, 0, TAU); c.fill(); c.fillRect(-8, -20, 17, 8); c.fillStyle = '#2E5A8A'; c.fillRect(-8, -15, 17, 3); }
  if(kind === 'bowler' || kind === 'felt'){ c.fillStyle = kind === 'felt' ? '#5A4A3A' : ink; c.beginPath(); c.ellipse(0, -11, 14, 3, -.1, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-1, -14, 9, 8, 0, Math.PI, TAU); c.fill(); }
  if(kind === 'topper'){ c.fillStyle = ink; c.beginPath(); c.ellipse(0, -11, 14, 2.6, -.1, 0, TAU); c.fill(); c.fillRect(-9, -31, 17, 20); c.fillStyle = '#4A4448'; c.fillRect(-9, -16, 17, 3); }
  if(kind === 'helmet'){ c.fillStyle = '#1E2A44'; c.beginPath(); c.moveTo(-12, -6); c.quadraticCurveTo(-13, -30, 0, -32); c.quadraticCurveTo(12, -30, 12, -8); c.quadraticCurveTo(14, -5, 15, -4); c.lineTo(-13, -4); c.fill(); c.fillStyle = '#D8C070'; c.beginPath(); c.arc(0, -34, 2.2, 0, TAU); c.fill(); c.beginPath(); c.arc(4, -18, 2.8, 0, TAU); c.fill(); }
  if(kind === 'cap' || kind === 'motor'){ c.fillStyle = kind === 'motor' ? '#8A7A5A' : P.capCol || '#4A4A52'; c.beginPath(); c.ellipse(-1, -10, 11, 7, 0, Math.PI, TAU); c.fill(); c.beginPath(); c.moveTo(6, -11); c.quadraticCurveTo(16, -11, 18, -8); c.lineTo(6, -8); c.fill();
    if(kind === 'motor' && !P.head){ c.strokeStyle = '#6A4A2A'; c.lineWidth = 2; c.beginPath(); c.moveTo(-10, -11); c.lineTo(10, -13); c.stroke(); c.fillStyle = 'rgba(190,220,230,.9)'; c.strokeStyle = '#8A6A3A'; c.lineWidth = 1.4; for(const gx of [2, 8]){ c.beginPath(); c.arc(gx, -15, 3.2, 0, TAU); c.fill(); c.stroke(); } } }
  if(kind === 'bonnet'){ c.fillStyle = '#2E2A2E'; c.beginPath(); c.moveTo(12, -12); c.quadraticCurveTo(4, -22, -10, -16); c.quadraticCurveTo(-16, -4, -10, 8); c.quadraticCurveTo(-4, 4, -2, -4); c.quadraticCurveTo(4, -9, 12, -8); c.fill(); c.strokeStyle = '#2E2A2E'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-6, 6); c.quadraticCurveTo(2, 12, 6, 12); c.stroke(); }
  if(kind === 'sunbonnet'){ c.fillStyle = '#F2EAD8'; c.beginPath(); c.moveTo(14, -10); c.quadraticCurveTo(6, -24, -10, -18); c.quadraticCurveTo(-18, -6, -12, 10); c.quadraticCurveTo(-4, 4, -2, -4); c.quadraticCurveTo(6, -10, 14, -6); c.fill(); c.strokeStyle = '#D8CCB0'; c.lineWidth = 1; c.beginPath(); c.moveTo(-6, -18); c.quadraticCurveTo(-12, -8, -8, 4); c.stroke(); }
  if(kind === 'mob'){ c.fillStyle = '#FBF8F0'; c.beginPath(); c.ellipse(-2, -12, 12, 6, -.2, 0, TAU); c.fill(); }
  if(kind === 'steel'){ c.fillStyle = '#B8BCC4'; c.beginPath(); c.ellipse(0, -12, 15, 3, -.1, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-1, -14, 9, 9, 0, Math.PI, TAU); c.fill(); c.fillStyle = '#E8ECF0'; c.beginPath(); c.ellipse(-3, -18, 3, 2, -.4, 0, TAU); c.fill(); }
  if(kind === 'night'){ c.fillStyle = '#F4EEE0'; c.beginPath(); c.moveTo(-11, -8); c.quadraticCurveTo(-6, -22, 8, -12); c.quadraticCurveTo(-4, -16, -24, -2); c.fill(); c.fillStyle = '#C83A3A'; c.beginPath(); c.arc(-24, -2, 2.6, 0, TAU); c.fill(); }
}

/* the Friend and Helper of chapter VII, seated on the turf in the dawn light: an original design, made from the book's own words and nothing else */
function piper(x, y, s, t, a = 1){ if(a <= .01) return; c.save(); c.globalAlpha *= a; c.translate(x, y); c.scale(s, s);
  glow(0, -150, 420, 'rgba(255,236,180,.9)', .9); glow(0, -150, 160, 'rgba(255,250,230,1)', .5);
  c.fillStyle = '#8A6A4A'; c.beginPath(); c.moveTo(-60, -40); c.quadraticCurveTo(-90, -10, -40, 0); c.lineTo(40, 0); c.quadraticCurveTo(80, -6, 60, -44); c.quadraticCurveTo(0, -70, -60, -40); c.fill(); // shaggy legs folded on the grass
  c.strokeStyle = 'rgba(70,50,34,.5)'; c.lineWidth = 2; for(let i=0;i<14;i++){ c.beginPath(); c.moveTo(-50 + i*8, -40 + Math.sin(i)*6); c.quadraticCurveTo(-48 + i*8, -26, -54 + i*8, -10); c.stroke(); }
  c.fillStyle = '#3A2A22'; for(const hx of [-34, 30]){ c.beginPath(); c.moveTo(hx - 9, 0); c.lineTo(hx + 9, 0); c.lineTo(hx + 6, -12); c.lineTo(hx - 6, -12); c.fill(); }
  c.fillStyle = '#5E8A5A'; c.beginPath(); c.moveTo(-36, -160); c.quadraticCurveTo(-62, -100, -54, -50); c.lineTo(50, -50); c.quadraticCurveTo(56, -110, 34, -160); c.quadraticCurveTo(0, -172, -36, -160); c.fill(); // a green cloak
  c.fillStyle = '#C8946A'; c.beginPath(); c.moveTo(-14, -164); c.quadraticCurveTo(0, -150, 14, -164); c.lineTo(10, -120); c.quadraticCurveTo(0, -112, -10, -120); c.fill();
  c.strokeStyle = '#C8946A'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(30, -150); c.quadraticCurveTo(44, -112, 8, -104); c.stroke(); // the arm across the chest
  c.fillStyle = '#C8946A'; c.beginPath(); c.arc(4, -104, 7, 0, TAU); c.fill();
  c.save(); c.translate(-4, -98); c.rotate(-.3); for(let i=0;i<7;i++){ c.fillStyle = i % 2 ? '#D8B47A' : '#C8A06A'; c.fillRect(-24 + i*6, -4, 5, 20 + i*3); } c.fillStyle = '#8A6A3A'; c.fillRect(-25, 2, 44, 3); c.restore(); // the pan-pipes
  c.save(); c.translate(0, -192); c.fillStyle = '#C8946A'; c.beginPath(); c.ellipse(0, 0, 20, 24, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(12, -6); c.quadraticCurveTo(26, 2, 20, 10); c.lineTo(14, 8); c.fill();
  c.fillStyle = '#6A4A34'; c.beginPath(); c.moveTo(-14, 6); c.quadraticCurveTo(0, 18, 16, 10); c.quadraticCurveTo(14, 34, 2, 44); c.quadraticCurveTo(-14, 34, -14, 6); c.fill();
  c.beginPath(); c.moveTo(-22, -6); c.quadraticCurveTo(-26, -26, -6, -26); c.quadraticCurveTo(14, -30, 20, -12); c.quadraticCurveTo(6, -20, -10, -16); c.quadraticCurveTo(-18, -8, -16, 4); c.fill();
  c.strokeStyle = '#E8DCC0'; c.lineWidth = 7; c.lineCap = 'round'; for(const d of [-1, 1]){ c.beginPath(); c.moveTo(d*8 - 2, -24); c.bezierCurveTo(d*30 - 4, -40, d*36, -18, d*22, -10); c.stroke(); }
  c.fillStyle = '#3A2A22'; c.beginPath(); c.ellipse(6, -6, 2.6, 2, 0, 0, TAU); c.fill(); c.strokeStyle = '#6A4A34'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(1, -11); c.quadraticCurveTo(6, -13, 11, -11); c.stroke();
  c.strokeStyle = '#5A3A2A'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(6, 12); c.quadraticCurveTo(10, 15, 14, 12); c.stroke(); c.restore();
  c.save(); c.translate(-2, -8); c.fillStyle = '#7E5A3E'; c.beginPath(); c.ellipse(0, 0, 22, 10, 0, 0, TAU); c.fill(); c.beginPath(); c.arc(18, -4, 8, 0, TAU); c.fill(); c.fillStyle = '#C8A882'; c.beginPath(); c.ellipse(22, -1, 5, 3, 0, 0, TAU); c.fill(); c.strokeStyle = '#2A1E1A'; c.lineWidth = 1; c.beginPath(); c.moveTo(17, -6); c.lineTo(21, -6); c.stroke(); c.strokeStyle = '#7E5A3E'; c.lineWidth = 5; c.beginPath(); c.moveTo(-20, 2); c.quadraticCurveTo(-30, 6, -26, -4); c.stroke(); c.restore(); // the baby otter asleep between the hooves
  c.restore(); }
