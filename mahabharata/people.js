/* The Mahabharata's people: one jointed figure, dressed as each character. Uses the shared kit (../shared/kit.js).
   A figure stands with its feet at (x, y), faces right, and is about 165 units tall at s = 1. */
function limb(ax, ay, bx, by, l1, l2, bend){ // two bones from a to b; returns the joint
  const dx = bx - ax, dy = by - ay, d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - .01), a = Math.atan2(dy, dx), q = Math.acos(clamp((l1*l1 + d*d - l2*l2)/(2*l1*d), -1, 1))*bend;
  return [ax + Math.cos(a + q)*l1, ay + Math.sin(a + q)*l1, ax + Math.cos(a)*d, ay + Math.sin(a)*d];
}
const shade = (col, k) => mix(col, k < 0 ? '#2A1420' : '#FFFFFF', Math.abs(k));
const CAST = {
  shantanu: { skin: '#B97C50', cloth: '#FBF1DC', trim: '#C8913A', scarf: '#C23B4E', hair: '#2A1A1C', crown: 'king', stache: true },
  ganga: { fem: true, skin: '#DDAA84', cloth: '#EAF7FA', trim: '#5FB6CF', scarf: '#A9DDEB', hair: '#23304E', crown: 'lotus', long: 1.35 },
  devavrata: { skin: '#C48C62', cloth: '#FFFFFF', trim: '#3E6DB4', scarf: '#3E6DB4', hair: '#23202E', crown: 'prince', quiver: true },
  satyavati: { fem: true, skin: '#8E5A3A', cloth: '#F0774E', trim: '#F6CF6E', scarf: '#2E9A86', hair: '#1E1418', crown: 'flowers', long: 1 },
  chief: { skin: '#7E4E32', cloth: '#5AA08E', trim: '#F0D79A', scarf: '#E9B64A', hair: '#4A3A36', crown: 'turban', stache: true, beard: '#6A5A54', belly: 5 },
  sage: { skin: '#C08A5E', cloth: '#F2A34E', trim: '#D9772E', scarf: '#F2A34E', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  bhishma: { skin: '#C48C62', cloth: '#FFFFFF', trim: '#3E6DB4', scarf: '#3E6DB4', hair: '#EDE8E2', crown: 'prince', beard: '#F4EFE6', stache: true, quiver: true },
  queen: { fem: true, skin: '#8E5A3A', cloth: '#F7E9D2', trim: '#D98A4A', scarf: '#C8785A', hair: '#6A5A56', veil: '#F7E9D2', long: .8 },
  amba: { fem: true, skin: '#D79C6E', cloth: '#E2604A', trim: '#F6CF6E', scarf: '#C23B4E', hair: '#2A1A1C', crown: 'flowers', long: 1 },
  ambika: { fem: true, skin: '#D79C6E', cloth: '#8A6CC0', trim: '#F6CF6E', scarf: '#B79ADF', hair: '#2A1A1C', crown: 'flowers', long: 1 },
  ambalika: { fem: true, skin: '#D79C6E', cloth: '#4FA08E', trim: '#F6CF6E', scarf: '#8ED0C0', hair: '#2A1A1C', crown: 'flowers', long: 1 },
  virata: { skin: '#C48C62', cloth: '#FBEFD8', trim: '#2E8A7A', scarf: '#3EA08A', hair: '#B8ACA0', crown: 'king', stache: true, beard: '#D8CEC2', belly: 6 },
  sudeshna: { fem: true, skin: '#D09A70', cloth: '#3E9A8A', trim: '#F6CF6E', scarf: '#F2B06A', hair: '#2A1A1C', crown: 'king', long: 1.2 },
  kichaka: { skin: '#B07A54', cloth: '#6A2E4E', trim: '#F0B93A', scarf: '#B83A5A', hair: '#1E1216', crown: 'prince', wide: 1.22, belly: 4, stache: true },
  uttar: { skin: '#CC9468', cloth: '#FFF2D0', trim: '#E0663E', scarf: '#F28A4A', hair: '#2A1A1C', crown: 'prince', quiver: true },
  uttaraa: { fem: true, skin: '#D8A47A', cloth: '#F2A0B4', trim: '#3E9A8A', scarf: '#FFF0C8', hair: '#2A1A1C', crown: 'flowers', long: 1.2 },
  brihan: { fem: true, skin: '#8E5E44', cloth: '#D8483E', trim: '#F6CF6E', scarf: '#F0A03A', hair: '#1E1624', crown: 'flowers', long: 1.5, rings: true },
  susharman: { skin: '#A8704A', cloth: '#E8DCC8', trim: '#7A3E8A', scarf: '#8A4E9A', hair: '#1E1216', crown: 'king', stache: true, beard: '#1E1216', quiver: true },
  durga: { fem: true, skin: '#E8B48A', cloth: '#D8304A', trim: '#FFD76A', scarf: '#FFB84A', hair: '#1A1424', crown: 'king', long: 1.7 },
  abhimanyu: { skin: '#A06A4C', cloth: '#FFFFFF', trim: '#D9A03E', scarf: '#4A9AD0', hair: '#1E1624', crown: 'prince', quiver: true },
  ashwat: { skin: '#C08A5E', cloth: '#EAF0F4', trim: '#3E5A9A', scarf: '#4A6EB4', hair: '#2A1A1C', crown: 'knot', stache: true, quiver: true },
  jimuta: { skin: '#9A6242', cloth: '#C8482E', trim: '#F0B93A', scarf: '#8A2E2A', hair: '#1E1216', crown: 'none', wide: 1.45, belly: 8, stache: true },
  maid: { fem: true, skin: '#A56E48', cloth: '#E9B64A', trim: '#B5653C', scarf: '#C8643E', hair: '#2A1A1C', long: .7 },
  vyasa: { skin: '#5E3E30', cloth: '#C8864A', trim: '#8A5230', scarf: '#A86A3A', hair: '#A85A32', crown: 'knot', beard: '#3A2620', stache: true },
  dhrita: { skin: '#B97C50', cloth: '#F4E6CC', trim: '#7A4A9A', scarf: '#7A4A9A', hair: '#2A1A1C', crown: 'king', stache: true, eyes: 'shut' },
  pandu: { skin: '#F3DFC9', cloth: '#FFFFFF', trim: '#E3B04B', scarf: '#F0C45A', hair: '#7A5A40', crown: 'king', quiver: true },
  vidura: { skin: '#A56E48', cloth: '#F4EAD2', trim: '#4E8E6E', scarf: '#4E8E6E', hair: '#2A1A1C', crown: 'knot' },
  gandhari: { fem: true, skin: '#DDAE86', cloth: '#C8486A', trim: '#F6CF6E', scarf: '#8A2E50', hair: '#2A1A1C', veil: '#C8486A', eyes: 'band', long: 1 },
  kunti: { fem: true, skin: '#C88E62', cloth: '#5A8ED0', trim: '#F2E2B0', scarf: '#2E5A9A', hair: '#2A1A1C', long: 1.05 },
  madri: { fem: true, skin: '#E0AA80', cloth: '#EE86A6', trim: '#F6CF6E', scarf: '#C8486A', hair: '#3A221C', crown: 'flowers', long: 1.1 },
  surya: { skin: '#F6B24A', cloth: '#FFE79A', trim: '#F2803A', scarf: '#FFC84A', hair: '#E0702A', crown: 'king' },
  dharma: { skin: '#C99A6E', cloth: '#FFFFFF', trim: '#E3B04B', scarf: '#F6E6B0', hair: '#EDE8E2', crown: 'king', beard: '#FFFFFF' },
  vayu: { skin: '#A9C8D8', cloth: '#E4F4F8', trim: '#7AB4D0', scarf: '#BFE4F2', hair: '#5A86A6', crown: 'prince' },
  indra: { skin: '#E3AE7A', cloth: '#F4E6FF', trim: '#8A6CC0', scarf: '#6C7FD0', hair: '#4A3A6A', crown: 'king' },
  ashvin: { skin: '#EFC08E', cloth: '#FFF4DE', trim: '#E88A5A', scarf: '#F6B48A', hair: '#B5703C', crown: 'prince' },
  yudhi: { skin: '#C99064', cloth: '#FFF8E4', trim: '#E3B04B', scarf: '#F0B93A', hair: '#2A1A1C', crown: 'prince' },
  bhima: { skin: '#B97C50', cloth: '#F8E4CC', trim: '#A8352E', scarf: '#C8453A', hair: '#2A1A1C', crown: 'prince', wide: 1.3, belly: 3 },
  arjuna: { skin: '#8E5E44', cloth: '#FFFFFF', trim: '#2E8A9A', scarf: '#2E9AAE', hair: '#1E1624', crown: 'prince', quiver: true },
  nakula: { skin: '#D29A6A', cloth: '#EFF6E0', trim: '#5E9A4A', scarf: '#7CB85A', hair: '#2A1A1C', crown: 'prince' },
  sahadeva: { skin: '#C88E60', cloth: '#F2EAF8', trim: '#7E62B0', scarf: '#9A7ED0', hair: '#2A1A1C', crown: 'prince' },
  duryo: { skin: '#B5784C', cloth: '#EED9C4', trim: '#6A1E34', scarf: '#6A1E34', hair: '#1E1216', crown: 'king', stache: true },
  karna: { skin: '#C58A56', cloth: '#FBE8C4', trim: '#E07A2A', scarf: '#E88A2E', hair: '#3A2218', crown: 'none', armour: '#F0B93A', rings: true, quiver: true },
  drona: { skin: '#A8744C', cloth: '#FFFFFF', trim: '#B9A88A', scarf: '#F4EFE6', hair: '#F4EFE6', crown: 'knot', beard: '#FFFFFF', stache: true, metal: '#C8A060' },
  drupada: { skin: '#C08A5E', cloth: '#F8EED8', trim: '#2E8A6A', scarf: '#2E8A6A', hair: '#3A2A22', crown: 'king', stache: true, beard: '#4A3A30' },
  dhrishta: { skin: '#D09058', cloth: '#FFE6C0', trim: '#D8502A', scarf: '#E8602E', hair: '#5A2A1A', crown: 'prince', armour: '#E88A3A' },
  draupadi: { fem: true, skin: '#7A4A36', cloth: '#D8384A', trim: '#F6CF6E', scarf: '#F0A03A', hair: '#1A1424', crown: 'flowers', long: 1.45 },
  ekalavya: { skin: '#6A4430', cloth: '#6E9A4A', trim: '#3E6A34', scarf: '#3E6A34', hair: '#1E1616', crown: 'leaf', noScarf: true, metal: '#C8A060' },
  adhiratha: { skin: '#9A6440', cloth: '#E9DCC0', trim: '#A87A4A', scarf: '#C8A878', hair: '#E4DED6', crown: 'none', beard: '#EDE6DA', stache: true, metal: '#B99A6A' },
  radha: { fem: true, skin: '#A56E48', cloth: '#6EA87A', trim: '#E9B64A', scarf: '#3E7A5A', hair: '#2A1A1C', veil: '#6EA87A', long: .7 },
  miner: { skin: '#7E4E32', cloth: '#C8A878', trim: '#8A5A3A', scarf: '#8A5A3A', hair: '#2A1A1C', crown: 'turban', noScarf: true },
  hidimba: { skin: '#6E8A5A', cloth: '#8A5A3A', trim: '#4A3020', scarf: '#5A3A2A', hair: '#C84A2A', crown: 'horns', wide: 1.5, belly: 8, fangs: true },
  hidimbi: { fem: true, skin: '#8AA86E', cloth: '#7A3A6A', trim: '#F0B93A', scarf: '#B55A9A', hair: '#5A1E2A', crown: 'flowers', long: 1.3 },
  krishna: { skin: '#5B84CC', cloth: '#F6C033', trim: '#E07A2A', scarf: '#F08A3A', hair: '#1E1A34', crown: 'feather' },
  subhadra: { fem: true, skin: '#E0AA80', cloth: '#F3B23A', trim: '#C23B4E', scarf: '#E2604A', hair: '#2A1A1C', crown: 'flowers', long: 1.1 },
  agni: { skin: '#F29A4A', cloth: '#FFD66E', trim: '#D8402A', scarf: '#E8502E', hair: '#C8321E', crown: 'knot', beard: '#F2B04A', stache: true },
  maya: { skin: '#6E7AA8', cloth: '#CFC4EC', trim: '#5A4A9A', scarf: '#5A4A9A', hair: '#2A2444', crown: 'turban', beard: '#3A3460' },
  naga: { skin: '#6FA892', cloth: '#3E7A8A', trim: '#F6CF6E', scarf: '#2E6A8A', hair: '#1E3A3A', crown: 'king' },
  kripa: { skin: '#B5804E', cloth: '#FFF4DE', trim: '#C8643E', scarf: '#F2C46B', hair: '#8A7A70', crown: 'knot', beard: '#A89A8C', stache: true },
  clay: { skin: '#C08A66', cloth: '#CC9A76', trim: '#B07A58', scarf: '#B98660', hair: '#CF9E7C', crown: 'knot', beard: '#D6A886', noScarf: true, metal: '#B07A58' },
  jarasandha: { skin: '#B5784C', cloth: '#EFE3CC', trim: '#3E4A78', scarf: '#4A568E', hair: '#2A1A1C', crown: 'king', stache: true, beard: '#2A1A1C', wide: 1.3, belly: 4 },
  shishu: { skin: '#C08A5E', cloth: '#F4E2C8', trim: '#B8502A', scarf: '#D0662E', hair: '#3A2218', crown: 'king', stache: true },
  shakuni: { skin: '#B98A62', cloth: '#EDE6CC', trim: '#4A7046', scarf: '#5A8450', hair: '#4A3A34', crown: 'turban', stache: true, beard: '#4A3A34' },
  dushas: { skin: '#A9683E', cloth: '#F0DCC4', trim: '#8E4A1E', scarf: '#A85A24', hair: '#1E1216', crown: 'prince', stache: true, wide: 1.1 },
  vikarna: { skin: '#C48C62', cloth: '#FBF0DC', trim: '#4A8EA8', scarf: '#6AAEC4', hair: '#2A1A1C', crown: 'prince' },
  messenger: { skin: '#A9744C', cloth: '#FFF4E0', trim: '#C8643E', scarf: '#D9864E', hair: '#2A1A1C', crown: 'turban', stache: true },
  sauti: { skin: '#B97E52', cloth: '#F6E3BE', trim: '#C8643E', scarf: '#D9774A', hair: '#3A2620', crown: 'turban', stache: true, beard: '#3A2620' },
  brahma: { skin: '#E0A878', cloth: '#FFF2D8', trim: '#E2604A', scarf: '#F28A6A', hair: '#F6F0E6', crown: 'king', beard: '#FBF6EC', stache: true },
  ganesha: { skin: '#D9A0A0', cloth: '#F6B93A', trim: '#D2483E', scarf: '#E2604A', hair: '#D9A0A0', crown: 'none', belly: 9, wide: 1.1 },
  janame: { skin: '#B4794E', cloth: '#FBEFD8', trim: '#B8342E', scarf: '#D2563E', hair: '#2A1A1C', crown: 'king', stache: true },
  dhaumya: { skin: '#B98660', cloth: '#F6DDB0', trim: '#C87840', scarf: '#E09A54', hair: '#8A7A70', crown: 'knot', beard: '#B8AAA0', stache: true },
  student: { skin: '#C08A5E', cloth: '#F6E0B8', trim: '#C8864A', scarf: '#E8B46A', hair: '#2A1A1C', crown: 'knot' },
  uttanka: { skin: '#A9744C', cloth: '#F9EBCF', trim: '#4E8E88', scarf: '#5FA89E', hair: '#2A1A1C', crown: 'knot' },
  takshaka: { skin: '#7E9A62', cloth: '#A83A34', trim: '#F6CF6E', scarf: '#C8543A', hair: '#2A1A1C', crown: 'king', stache: true },
  bhrigu: { skin: '#B07A50', cloth: '#F8E2B4', trim: '#D9772E', scarf: '#F0A24A', hair: '#6A5046', crown: 'knot', beard: '#7A5E50', stache: true },
  puloma: { fem: true, skin: '#C8906A', cloth: '#5E9E86', trim: '#F6CF6E', scarf: '#A8D8B8', hair: '#2A1A1C', crown: 'flowers', long: 1 },
  ruru: { skin: '#B97E54', cloth: '#FBF0DA', trim: '#5A8ED0', scarf: '#7AAAE0', hair: '#2A1A1C', crown: 'knot' },
  prama: { fem: true, skin: '#DDA478', cloth: '#F2A8B8', trim: '#F6CF6E', scarf: '#FFD8E0', hair: '#3A2226', crown: 'flowers', long: 1.1 },
  kadru: { fem: true, skin: '#B8885E', cloth: '#4E8E4E', trim: '#F6CF6E', scarf: '#9AC46A', hair: '#1E1A1C', crown: 'lotus', long: 1.2 },
  vinata: { fem: true, skin: '#D9A478', cloth: '#E8923E', trim: '#FFF0C0', scarf: '#F8C878', hair: '#3A2226', crown: 'flowers', long: 1 },
  aruna: { skin: '#E8764A', cloth: '#F8C04A', trim: '#D2483E', scarf: '#F28A4A', hair: '#7A2A1E', crown: 'prince' },
  vishnu: { skin: '#5B7FC8', cloth: '#F6C23A', trim: '#D98A2E', scarf: '#F6A24A', hair: '#1E1A2A', crown: 'king' },
  mohini: { fem: true, skin: '#C89AD0', cloth: '#E85A8A', trim: '#FFE08A', scarf: '#FFC0D8', hair: '#2A1A2E', crown: 'lotus', long: 1.5 },
  shiva: { skin: '#A8BEDC', cloth: '#E0A85E', trim: '#8A5A34', scarf: '#D9A05E', hair: '#5A3A30', crown: 'knot' },
  asura: { skin: '#8A7AA8', cloth: '#5A3A6A', trim: '#F0B93A', scarf: '#A84A6A', hair: '#2A1420', crown: 'horns', stache: true, wide: 1.15 },
  lakshmi: { fem: true, skin: '#E8B48A', cloth: '#E2486A', trim: '#FFE08A', scarf: '#FFC46A', hair: '#2A1A1C', crown: 'lotus', long: 1.2 },
  vasuki: { skin: '#7FB09A', cloth: '#3E6E8E', trim: '#F6CF6E', scarf: '#4FA08E', hair: '#1E2A2C', crown: 'king', stache: true },
  jaratk: { fem: true, skin: '#9CBF9A', cloth: '#6A4E9A', trim: '#F6CF6E', scarf: '#B79ADF', hair: '#1E2A2C', crown: 'lotus', long: 1.1 },
  parikshit: { skin: '#BE8658', cloth: '#FBEFD8', trim: '#3E6EA8', scarf: '#5A8ED0', hair: '#4A3A34', crown: 'king', stache: true, beard: '#4A3A34' },
  parashara: { skin: '#B07A4E', cloth: '#F6DCA8', trim: '#C8743E', scarf: '#E89A4A', hair: '#3A2A22', crown: 'knot', beard: '#3A2A22', stache: true },
  uparichara: { skin: '#C48C62', cloth: '#FFF4E0', trim: '#C89A2E', scarf: '#F0B93A', hair: '#2A1A1C', crown: 'king', stache: true },
  earth: { fem: true, skin: '#9A7048', cloth: '#5E9A4E', trim: '#E8C46A', scarf: '#A8D27A', hair: '#2E2418', crown: 'flowers', long: 1.4 },
  dushmanta: { skin: '#BE8658', cloth: '#FFF4E0', trim: '#8A2E4E', scarf: '#B8486A', hair: '#2A1A1C', crown: 'king', stache: true },
  shakuntala: { fem: true, skin: '#D9A478', cloth: '#A8743E', trim: '#6E9A4A', scarf: '#8CBF5E', hair: '#2A1A1C', crown: 'flowers', long: 1.3 },
  menaka: { fem: true, skin: '#E8B48A', cloth: '#7ACBE0', trim: '#FFE08A', scarf: '#FFD0E8', hair: '#2A1A2E', crown: 'lotus', long: 1.5 },
  vishvamitra: { skin: '#B0764A', cloth: '#F0C87A', trim: '#B84A2E', scarf: '#D9702E', hair: '#5A3A28', crown: 'knot', beard: '#5A3A28', stache: true, wide: 1.08 },
  bharata: { skin: '#C48C62', cloth: '#FFF4E0', trim: '#C89A2E', scarf: '#F0B93A', hair: '#2A1A1C', crown: 'knot' },
  kacha: { skin: '#C8906A', cloth: '#FFF6E4', trim: '#4E8ED0', scarf: '#8CB8E8', hair: '#2A1A1C', crown: 'knot' },
  shukra: { skin: '#D0A070', cloth: '#F4F0FA', trim: '#7A5AB0', scarf: '#A88AD8', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  devayani: { fem: true, skin: '#E0AC80', cloth: '#7A5AB0', trim: '#F6CF6E', scarf: '#D8C0F0', hair: '#2A1A1C', crown: 'flowers', long: 1.2 },
  sharmishtha: { fem: true, skin: '#B8805A', cloth: '#D2483E', trim: '#F6CF6E', scarf: '#F6A05A', hair: '#1E1216', crown: 'lotus', long: 1 },
  yayati: { skin: '#C08A5E', cloth: '#FBEFD8', trim: '#B8642E', scarf: '#E0883E', hair: '#2A1A1C', crown: 'king', stache: true },
  puru: { skin: '#C08A5E', cloth: '#FFF6E4', trim: '#3E8E6A', scarf: '#6EC09A', hair: '#2A1A1C', crown: 'prince' },
  samvarana: { skin: '#C08A60', cloth: '#FFF3DC', trim: '#2E6EA0', scarf: '#4E9AD0', hair: '#2A1A1C', crown: 'king', stache: true },
  kuru: { skin: '#B87E54', cloth: '#FBEFD0', trim: '#7A8E2E', scarf: '#A8B84A', hair: '#2A1A1C', crown: 'king', stache: true },
  pratipa: { skin: '#C89468', cloth: '#FFF6E4', trim: '#B0782E', scarf: '#D9A05E', hair: '#D8D0C8', crown: 'king', beard: '#EDE6DA', stache: true },
  mahabhisha: { skin: '#C08A5E', cloth: '#FFF0F0', trim: '#A83E5E', scarf: '#D86A86', hair: '#2A1A1C', crown: 'king' },
  vasishtha: { skin: '#D0A070', cloth: '#FFFDF4', trim: '#C8963E', scarf: '#F4D48A', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  parashu: { skin: '#C08A5E', cloth: '#F6E2C0', trim: '#A8402E', scarf: '#D2603E', hair: '#6A4A34', crown: 'knot', beard: '#6A4A34', stache: true, wide: 1.1 },
  dirgha: { skin: '#C08A5E', cloth: '#F0DCC0', trim: '#7A6A9A', scarf: '#A89AC8', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  mandavya: { skin: '#B0764A', cloth: '#EED8B0', trim: '#9A5A34', scarf: '#C8864A', hair: '#8A7A6A', crown: 'knot', beard: '#8A7A6A', stache: true },
  shveta: { skin: '#D0A07A', cloth: '#FFFDF4', trim: '#3E8E8E', scarf: '#7AC4C0', hair: '#3A2A20', crown: 'knot' },
  vyushi: { skin: '#C48C62', cloth: '#FFF4E0', trim: '#6A4AA0', scarf: '#9A7AD0', hair: '#2A1A1C', crown: 'king', stache: true },
  bhadra: { skin: '#DCA67C', cloth: '#F2B8C8', trim: '#C8506E', scarf: '#FBE0E8', hair: '#2A1A1C', crown: 'flowers', fem: true, long: 1.2 },
  shalya: { skin: '#C0885C', cloth: '#F0E8FF', trim: '#3E5EA8', scarf: '#6A8AD8', hair: '#2A1A1C', crown: 'king', stache: true, wide: 1.08 },
  kripi: { skin: '#D4A078', cloth: '#F6D8A0', trim: '#A8642E', scarf: '#E8A85A', hair: '#2A1A1C', crown: 'flowers', fem: true, long: 1.2 },
  baka: { skin: '#6E8E5A', cloth: '#8A4A2E', trim: '#E0A03E', scarf: '#B0503A', hair: '#7A2E1E', crown: 'none', beard: '#7A2E1E', stache: true, wide: 1.25 },
  angara: { skin: '#D8A47A', cloth: '#E8F6FF', trim: '#3EA0B8', scarf: '#7ADCE0', hair: '#3A2230', crown: 'prince' },
  tapati: { skin: '#F0BE86', cloth: '#FFB84A', trim: '#FFF0B0', scarf: '#FF9A5A', hair: '#5A2A1C', crown: 'flowers', fem: true, long: 1.2 },
  arundhati: { skin: '#D4A078', cloth: '#FFF6E8', trim: '#B8863E', scarf: '#F0D8A0', hair: '#4A3A34', crown: 'flowers', fem: true, long: 1.2 },
  saudasa: { skin: '#A8744E', cloth: '#F6E0D0', trim: '#8A2E2E', scarf: '#B8483E', hair: '#1E1216', crown: 'king', stache: true, wide: 1.08 },
  shaktri: { skin: '#C8946A', cloth: '#FFF8E8', trim: '#B8863E', scarf: '#E8C070', hair: '#3A2A20', crown: 'knot' },
  aurva: { skin: '#E0A060', cloth: '#FFE2A0', trim: '#D9502E', scarf: '#FF9A3E', hair: '#C85A2E', crown: 'knot' },
  ulupi: { skin: '#7AB8A0', cloth: '#2E8E8A', trim: '#F0D070', scarf: '#8AE0C8', hair: '#143A3E', crown: 'lotus', fem: true, long: 1.2 },
  chitrang: { skin: '#D8A078', cloth: '#E8E0FF', trim: '#5A4AA8', scarf: '#B8A0F0', hair: '#2A1A2E', crown: 'prince', fem: true, long: 1.2 },
  sunda: { skin: '#9A6A8E', cloth: '#B8402E', trim: '#F0B93A', scarf: '#E0703E', hair: '#2A1420', crown: 'king', stache: true, wide: 1.2 },
  upasunda: { skin: '#7A7AA8', cloth: '#2E5EA8', trim: '#F0B93A', scarf: '#4E9AD8', hair: '#1A1A30', crown: 'king', stache: true, wide: 1.2 },
  tilottama: { skin: '#EDBB90', cloth: '#F98AB0', trim: '#FFE08A', scarf: '#FFE4F0', hair: '#2A1A2E', crown: 'lotus', fem: true, long: 1.5 },
  shvetaki: { skin: '#C8946A', cloth: '#FFFFFF', trim: '#A89ACF', scarf: '#E6E0F8', hair: '#D8D0C8', crown: 'king', beard: '#EDE6DA', stache: true },
  mandapala: { skin: '#C08A5E', cloth: '#F0E8C8', trim: '#5E8E3E', scarf: '#A0C86A', hair: '#8A7A6A', crown: 'knot', beard: '#8A7A6A', stache: true },
  kanika: { skin: '#C89468', cloth: '#F4E8D8', trim: '#4A3A5A', scarf: '#7A6A9A', hair: '#5A4A4A', crown: 'turban', beard: '#5A4A4A', stache: true },
  balarama: { skin: '#F0D8C0', cloth: '#2E5EA8', trim: '#F0B93A', scarf: '#4E8AD8', hair: '#2A1A1C', crown: 'king', wide: 1.1 },
  varuna: { skin: '#6AB4C8', cloth: '#E8FFF8', trim: '#2E8E9E', scarf: '#8AE0D8', hair: '#1E4A5A', crown: 'king', beard: '#D8F4F0', stache: true },
  kubera: { skin: '#E0B080', cloth: '#FFE08A', trim: '#B8642E', scarf: '#F0B93A', hair: '#3A2A1C', crown: 'king', stache: true, belly: 9, wide: 1.15 },
  harish: { skin: '#C89468', cloth: '#FFFDF4', trim: '#B8863E', scarf: '#F0C86A', hair: '#D8D0C8', crown: 'king', beard: '#EDE6DA', stache: true },
  kamsa: { skin: '#8A6A7A', cloth: '#5A2A5E', trim: '#F0B93A', scarf: '#8A3A6E', hair: '#1E1216', crown: 'king', stache: true, wide: 1.15 },
  hamsa: { skin: '#C08A5E', cloth: '#F0F4F8', trim: '#8A9AB8', scarf: '#B8C8E0', hair: '#2A1A1C', crown: 'prince', stache: true, wide: 1.1 },
  dimbha: { skin: '#B07A52', cloth: '#F8F0E0', trim: '#B89A5A', scarf: '#E0C88A', hair: '#2A1A1C', crown: 'prince', stache: true, wide: 1.1 },
  bhaga: { skin: '#A8744E', cloth: '#FFF0D0', trim: '#8A2E2E', scarf: '#D9602E', hair: '#8A8078', crown: 'king', beard: '#B8B0A8', stache: true, wide: 1.1 },
  vibhi: { skin: '#7A8AA8', cloth: '#FFF6E0', trim: '#C8963E', scarf: '#6EB0C8', hair: '#2A2A3A', crown: 'king', stache: true },
  hanuman: { skin: '#C8885A', cloth: '#E0703E', trim: '#F0B93A', scarf: '#F0A84E', hair: '#9A5A34', crown: 'prince', wide: 1.12 },
  virochana: { skin: '#8A6A9A', cloth: '#5E3A8E', trim: '#F0B93A', scarf: '#9A6AC8', hair: '#1E1216', crown: 'prince', stache: true },
  prahlada: { skin: '#9A7AAE', cloth: '#FFF0D8', trim: '#B8863E', scarf: '#C8A0E0', hair: '#E8E0E8', crown: 'king', beard: '#F0EAF0', stache: true },
  sanjaya: { skin: '#C08A5E', cloth: '#F4ECD8', trim: '#3E7A6A', scarf: '#7AB8A0', hair: '#4A3A34', crown: 'turban', stache: true },
  kirmira: { skin: '#5E6E7A', cloth: '#5A3A2E', trim: '#C8643E', scarf: '#3A2A2E', hair: '#B8402A', crown: 'horns', wide: 1.5, belly: 8, stache: true },
  markandeya: { skin: '#D0A070', cloth: '#FFF0CC', trim: '#C8963E', scarf: '#F6C86A', hair: '#4A3228', crown: 'knot' },
  salva: { skin: '#A87850', cloth: '#E8E0F4', trim: '#5A3A8A', scarf: '#7A56B8', hair: '#1E1216', crown: 'king', stache: true, beard: '#1E1216' },
  pradyumna: { skin: '#6A90CC', cloth: '#FFF0D0', trim: '#D8502A', scarf: '#F0823E', hair: '#1E1A34', crown: 'prince', quiver: true },
  daruka: { skin: '#A8744C', cloth: '#F4E8CC', trim: '#3E7A8A', scarf: '#5AA0B0', hair: '#4A3A34', crown: 'turban', stache: true },
  satyabhama: { fem: true, skin: '#E0AC80', cloth: '#E8703E', trim: '#FFE08A', scarf: '#FFC46A', hair: '#2A1A1C', crown: 'lotus', long: 1.2 },
  satyaki: { skin: '#C08A5E', cloth: '#F4F0E0', trim: '#B8342E', scarf: '#D2563E', hair: '#2A1A1C', crown: 'prince', quiver: true, stache: true },
  uma: { fem: true, skin: '#E3B088', cloth: '#C83E5E', trim: '#F6CF6E', scarf: '#F6A05A', hair: '#2A1A1C', crown: 'flowers', long: 1.3 },
  yama: { skin: '#5E7A6A', cloth: '#C8342E', trim: '#F0B93A', scarf: '#E2604A', hair: '#1E1A1C', crown: 'king', stache: true, wide: 1.1 },
  lomasha: { skin: '#B07A4E', cloth: '#F4E0B8', trim: '#8A6A3E', scarf: '#C8A06A', hair: '#F0E8DC', crown: 'knot', beard: '#F4EFE6', stache: true, wide: 1.06 },
  urvashi: { fem: true, skin: '#EDBE94', cloth: '#B87AD8', trim: '#FFE08A', scarf: '#F0D8FF', hair: '#2A1A2E', crown: 'lotus', long: 1.6 },
  matali: { skin: '#E0AC7E', cloth: '#FFF6E0', trim: '#C86A9A', scarf: '#F0A8C8', hair: '#3A2A34', crown: 'turban', stache: true },
  chitrasena: { skin: '#D8A47A', cloth: '#E4FFF0', trim: '#3E9A6A', scarf: '#8AE0B0', hair: '#3A2230', crown: 'prince' },
  nala: { skin: '#C48C62', cloth: '#FFF6E4', trim: '#2E7AB8', scarf: '#4E9AD8', hair: '#2A1A1C', crown: 'king' },
  damayanti: { fem: true, skin: '#D9A478', cloth: '#F06A8A', trim: '#FFE08A', scarf: '#FFC0A8', hair: '#2A1A1C', crown: 'flowers', long: 1.4 },
  vahuka: { skin: '#8A6248', cloth: '#E4D4B4', trim: '#7A5A3E', scarf: '#9A7A56', hair: '#4A3A30', crown: 'none', beard: '#4A3A30', stache: true, wide: 1.35, belly: 5 },
  pushkara: { skin: '#B8845A', cloth: '#F4E4F0', trim: '#8A3A6E', scarf: '#B85A9A', hair: '#2A1A1C', crown: 'prince', stache: true },
  kali: { skin: '#5A5470', cloth: '#3A3050', trim: '#B8483E', scarf: '#6A3A5A', hair: '#1A1420', crown: 'horns' },
  rituparna: { skin: '#C48E64', cloth: '#FFF4DC', trim: '#C8702E', scarf: '#F0A04A', hair: '#2A1A1C', crown: 'king', stache: true },
  bhimak: { skin: '#C08A5E', cloth: '#FFF2E0', trim: '#A83E5E', scarf: '#D86A86', hair: '#D8D0C8', crown: 'king', beard: '#EDE6DA', stache: true },
  agastya: { skin: '#C08A5E', cloth: '#F6DCA0', trim: '#C8643E', scarf: '#F0A050', hair: '#5A4030', crown: 'knot', beard: '#5A4030', stache: true, belly: 7 },
  lopa: { fem: true, skin: '#DDA67C', cloth: '#9A7AD8', trim: '#F6CF6E', scarf: '#E0D0FF', hair: '#2A1A1C', crown: 'flowers', long: 1.3 },
  sagara: { skin: '#C08A5E', cloth: '#FFF4E0', trim: '#2E6EA0', scarf: '#4E9AD0', hair: '#4A3A34', crown: 'king', beard: '#4A3A34', stache: true },
  bhagiratha: { skin: '#C8946A', cloth: '#F6E0B0', trim: '#3E8ED0', scarf: '#8CC0E8', hair: '#3A2A22', crown: 'knot', beard: '#3A2A22', stache: true },
  kapila: { skin: '#D09A5E', cloth: '#FFC87A', trim: '#D9602E', scarf: '#FFA04A', hair: '#A85A2A', crown: 'knot', beard: '#A85A2A', stache: true },
  rishya: { skin: '#C8946A', cloth: '#C89A62', trim: '#6E9A4A', scarf: '#A87A46', hair: '#4A3020', crown: 'knot' },
  shanta: { fem: true, skin: '#E0AC80', cloth: '#7AC4A8', trim: '#F6CF6E', scarf: '#D8F4E0', hair: '#2A1A1C', crown: 'flowers', long: 1.2 },
  jamadagni: { skin: '#B8805A', cloth: '#F4E0C0', trim: '#A8402E', scarf: '#E08A5A', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  renuka: { fem: true, skin: '#D4A078', cloth: '#F0D49A', trim: '#C8643E', scarf: '#E8A86A', hair: '#3A2A26', crown: 'flowers', long: 1.2 },
  chyavana: { skin: '#C8A078', cloth: '#EADBB8', trim: '#8A7A4A', scarf: '#C8B48A', hair: '#F0EAE0', crown: 'knot', beard: '#F8F4EC', stache: true },
  sukanya: { fem: true, skin: '#E4B088', cloth: '#5AB0C8', trim: '#F6CF6E', scarf: '#FFE0C0', hair: '#2A1A1C', crown: 'flowers', long: 1.3 },
  shibi: { skin: '#C48C62', cloth: '#FFFDF4', trim: '#6E8E3E', scarf: '#A8C86A', hair: '#2A1A1C', crown: 'king', stache: true },
  ashtavakra: { skin: '#B8845A', cloth: '#F8E8C0', trim: '#B8602E', scarf: '#E8A04A', hair: '#2A1A1C', crown: 'knot' },
  janaka: { skin: '#C8946A', cloth: '#FFF6E8', trim: '#8A5AA8', scarf: '#C09AE0', hair: '#D8D0C8', crown: 'king', beard: '#EDE6DA', stache: true },
  yavakri: { skin: '#B07A50', cloth: '#F4E4C0', trim: '#7A4A9A', scarf: '#B08AD0', hair: '#3A2620', crown: 'knot' },
  jatasura: { skin: '#7A6A9A', cloth: '#4A3A5A', trim: '#E0A03E', scarf: '#6A4A7A', hair: '#2A1420', crown: 'horns', wide: 1.35, belly: 5, stache: true },
  nahusha: { skin: '#C08A5E', cloth: '#FFF4E0', trim: '#4E8E4E', scarf: '#7AC07A', hair: '#2A1A1C', crown: 'king', stache: true },
  manu: { skin: '#C8946A', cloth: '#FFF2D8', trim: '#2E8A9A', scarf: '#5AB8C4', hair: '#8A7A6A', crown: 'knot', beard: '#8A7A6A', stache: true },
  kalki: { skin: '#D8A47A', cloth: '#FFFFFF', trim: '#C89A2E', scarf: '#8AB8F0', hair: '#2A1A1C', crown: 'prince' },
  vamadeva: { skin: '#B8805A', cloth: '#F6E2C8', trim: '#4E7AB8', scarf: '#8AB0E0', hair: '#5A4A40', crown: 'knot', beard: '#5A4A40', stache: true },
  butcher: { skin: '#8E5E40', cloth: '#E8D8C0', trim: '#A8402E', scarf: '#C86A4A', hair: '#2A1A1C', crown: 'none', stache: true, wide: 1.12, belly: 4 },
  kaushika: { skin: '#C8946A', cloth: '#FFF4DC', trim: '#3E7AA8', scarf: '#8AB8D8', hair: '#3A2A22', crown: 'knot', beard: '#3A2A22', stache: true },
  skanda: { skin: '#F0A86A', cloth: '#E2483E', trim: '#FFE08A', scarf: '#FF7A5A', hair: '#5A2A1A', crown: 'prince', armour: '#F0B93A' },
  svaha: { fem: true, skin: '#F0BE86', cloth: '#FF9A4A', trim: '#FFF0B0', scarf: '#FFD07A', hair: '#7A2E1E', crown: 'lotus', long: 1.3 },
  devasena: { fem: true, skin: '#E8B48A', cloth: '#7AA8F0', trim: '#FFE08A', scarf: '#E0ECFF', hair: '#2A1A2E', crown: 'lotus', long: 1.3 },
  jayadratha: { skin: '#B07A50', cloth: '#F0E4D0', trim: '#2E5A6E', scarf: '#4A8AA0', hair: '#1E1216', crown: 'king', stache: true },
  mudgala: { skin: '#C08A5E', cloth: '#F4E4B8', trim: '#8A9A3E', scarf: '#C8D07A', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true },
  durvasa: { skin: '#A8704A', cloth: '#E8703A', trim: '#8A2E1E', scarf: '#F0903E', hair: '#6A3A24', crown: 'knot', beard: '#6A3A24', stache: true },
  rama: { skin: '#5E90C8', cloth: '#F6C84A', trim: '#D8702E', scarf: '#F09A3E', hair: '#1E1A34', crown: 'king', quiver: true },
  lakshmana: { skin: '#DDA878', cloth: '#FFF0D0', trim: '#3E7AB8', scarf: '#6AA8E0', hair: '#2A1A1C', crown: 'prince', quiver: true },
  sita: { fem: true, skin: '#E4B088', cloth: '#F0923E', trim: '#FFE08A', scarf: '#FFD07A', hair: '#2A1A1C', crown: 'flowers', long: 1.4 },
  ravana: { skin: '#5A6A9A', cloth: '#8A1E3A', trim: '#F0B93A', scarf: '#C8342E', hair: '#1E1216', crown: 'king', stache: true, wide: 1.25, belly: 3 },
  kumbha: { skin: '#6E7A6A', cloth: '#6A3A5A', trim: '#F0B93A', scarf: '#8A4A7A', hair: '#2A1420', crown: 'horns', stache: true, wide: 1.45, belly: 9 },
  indrajit: { skin: '#6A78A8', cloth: '#3E2E6A', trim: '#E2604A', scarf: '#7A4AB8', hair: '#1E1216', crown: 'prince', stache: true, quiver: true },
  shurpa: { fem: true, skin: '#8A9A7A', cloth: '#7A2E5A', trim: '#F0B93A', scarf: '#C85A8A', hair: '#5A1E2A', crown: 'flowers', long: 1.2 },
  sugriva: { skin: '#D89A5A', cloth: '#4E8AC0', trim: '#F0B93A', scarf: '#8AC0E8', hair: '#A8683A', crown: 'king', wide: 1.12 },
  vali: { skin: '#C07A4A', cloth: '#A83E3E', trim: '#F0B93A', scarf: '#D8604A', hair: '#7A4A2A', crown: 'king', wide: 1.2 },
  dasharatha: { skin: '#C8946A', cloth: '#FFF4E4', trim: '#8A5A2E', scarf: '#D8A05A', hair: '#EDE6DA', crown: 'king', beard: '#F4EFE6', stache: true },
  kaikeyi: { fem: true, skin: '#E0AC80', cloth: '#5A3A8A', trim: '#F6CF6E', scarf: '#C09AE0', hair: '#2A1A1C', crown: 'lotus', long: 1 },
  savitri: { fem: true, skin: '#E0AA80', cloth: '#F0A03A', trim: '#FFF0B0', scarf: '#E2604A', hair: '#2A1A1C', crown: 'flowers', long: 1.4 },
  satyavan: { skin: '#C8946A', cloth: '#E8D0A0', trim: '#5E8E4E', scarf: '#9AC47A', hair: '#2A1A1C', crown: 'knot' },
  dyumat: { skin: '#C08A5E', cloth: '#EAD8B0', trim: '#7A6A9A', scarf: '#B8A8D0', hair: '#EDE6DA', crown: 'knot', beard: '#F4EFE6', stache: true, eyes: 'shut' },
  ashvapati: { skin: '#C48C62', cloth: '#FFF4E0', trim: '#C8703E', scarf: '#F0A46A', hair: '#8A8078', crown: 'king', beard: '#B8B0A8', stache: true },
  narada: { skin: '#D9A878', cloth: '#FFF6DC', trim: '#F0B93A', scarf: '#F6CF6E', hair: '#4A3428', crown: 'knot' },
  jara: { fem: true, skin: '#D9A24E', cloth: '#8A3A5A', trim: '#F6CF6E', scarf: '#C8643E', hair: '#5A1E2A', crown: 'flowers', long: 1.3 },
  vasu: { skin: '#F0C48C', cloth: '#FFF2C8', trim: '#F0B948', scarf: '#FFE08A', hair: '#A8642A', crown: 'prince' },
};
function person(who, x, y, s, o = {}){
  const P = { ...CAST[who], ...o }, t = P.t || 0, ph = P.ph || 0, w = P.walk || 0, kneel = P.kneel || 0, sit = P.sit || 0, kid = P.kid || 0, dir = P.dir || 1, wind = P.wind ?? 1;
  const breathe = Math.sin(t*1.7 + x*.01)*.7, bob = Math.abs(Math.sin(ph))*2.4*w, hip = -84 + kneel*36 + sit*36;
  if(!P.noShadow) contact(x, y + 2, 30*s, .24);
  c.save(); c.translate(x, y - bob*s); c.scale(s*dir*(P.wide || 1), s); c.lineCap = 'round'; c.lineJoin = 'round';
  if(P.aura) glow(0, -90, 150, P.auraCol || 'rgba(255,240,196,.85)', P.aura);
  const sh = [0, hip - 42 + breathe*.4], lean = (P.lean || 0) + kneel*.08;
  const sx = Math.sin(lean)*42, neck = [sx, sh[1]];
  const flow = (i, k) => Math.sin(t*2.1 - i*.8 + x*.02)*k*wind;
  // cloth that trails behind the shoulders
  const back = -(18 + 22*w + 12*wind);
  if(!P.noScarf){ c.fillStyle = shade(P.scarf, -.1); c.beginPath(); c.moveTo(sx - 9, neck[1] + 4); c.bezierCurveTo(sx - 24, neck[1] + 22, back + flow(1, 4), hip + 6, back - 8 + flow(2, 7), hip + 44); c.lineTo(back + 9 + flow(2.4, 7), hip + 48); c.bezierCurveTo(back + 14 + flow(1, 4), hip + 10, sx - 6, neck[1] + 32, sx + 2, neck[1] + 8); c.fill(); }
  // long hair
  if(P.fem){ const L = 62*P.long, hx = sx - 4, hy = neck[1] - 20; const g = c.createLinearGradient(0, hy, 0, hy + L + 20); g.addColorStop(0, P.hair); g.addColorStop(1, P.hairEnd || shade(P.hair, .12)); c.fillStyle = g;
    c.beginPath(); c.moveTo(hx + 4, hy - 9); c.bezierCurveTo(hx - 18, hy - 6, hx - 15 + flow(1, 2), hy + L*.5, hx - 17 - 8*wind + flow(2, 5), hy + L); c.quadraticCurveTo(hx - 8 + flow(2.5, 4), hy + L + 9, hx - 5 + flow(2, 4), hy + L*.9); c.bezierCurveTo(hx + 2, hy + L*.5, hx + 6, hy + 20, hx + 10, hy + 6); c.fill(); }
  const arm = (hand, near) => { const ax = sx + (near ? 5 : -5)*(P.fem ? .8 : 1.1), ay = neck[1] + 5, h = hand || [6 + Math.sin(ph + (near ? Math.PI : 0))*13*w + sx*.5, hip + 12 - Math.abs(Math.sin(ph))*3*w];
    const j = limb(ax, ay, h[0], h[1], 25, 25, P.bend ?? (h[0] >= ax - 6 ? 1 : -1)), col = near ? P.skin : shade(P.skin, -.2), aw = P.fem ? 6 : 7.6;
    c.strokeStyle = col; c.lineWidth = aw; c.beginPath(); c.moveTo(ax, ay); c.lineTo(j[0], j[1]); c.stroke(); c.lineWidth = aw - 1.6; c.beginPath(); c.moveTo(j[0], j[1]); c.lineTo(j[2], j[3]); c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(j[2], j[3], 3.6, 0, TAU); c.fill();
    c.strokeStyle = P.metal || GOLD; c.lineWidth = 2.2; const u = .45, bx = lerp(ax, j[0], u), by = lerp(ay, j[1], u), n = Math.atan2(j[1] - ay, j[0] - ax) + Math.PI/2; c.beginPath(); c.moveTo(bx - Math.cos(n)*aw*.5, by - Math.sin(n)*aw*.5); c.lineTo(bx + Math.cos(n)*aw*.5, by + Math.sin(n)*aw*.5); c.stroke();
    const n2 = Math.atan2(j[3] - j[1], j[2] - j[0]) + Math.PI/2, wx = lerp(j[0], j[2], .82), wy = lerp(j[1], j[3], .82); c.beginPath(); c.moveTo(wx - Math.cos(n2)*3, wy - Math.sin(n2)*3); c.lineTo(wx + Math.cos(n2)*3, wy + Math.sin(n2)*3); c.stroke();
    return j; };
  if(P.quiver){ c.save(); c.translate(sx - 12, neck[1] + 14); c.rotate(-.32); c.fillStyle = '#8A4A34'; c.beginPath(); c.roundRect(-5, -10, 10, 42, 4); c.fill(); c.fillStyle = GOLD; c.fillRect(-5, -9, 10, 4); c.strokeStyle = '#E9DCC2'; c.lineWidth = 1.4; for(let i=-1;i<2;i++){ c.beginPath(); c.moveTo(i*2.6, -10); c.lineTo(i*3.4, -23); c.stroke(); c.fillStyle = '#E2604A'; c.beginPath(); c.ellipse(i*3.4, -22, 1.8, 4, 0, 0, TAU); c.fill(); } c.restore(); }
  const hf = arm(P.handF, false);
  // legs and lower cloth
  const cg = c.createLinearGradient(-20, 0, 24, 0); cg.addColorStop(0, shade(P.cloth, -.2)); cg.addColorStop(.45, P.cloth); cg.addColorStop(1, shade(P.cloth, -.06));
  if(P.fem){
    const sw = Math.sin(ph)*5*w, fl = 21 + 3*wind + kneel*12, y0 = hip - 6;
    c.fillStyle = cg; c.beginPath(); c.moveTo(sx*.4 - 9, y0); c.bezierCurveTo(-17, y0 + 16, -14 - kneel*8, -34, -fl - 6*w - flow(1, 2), 0); c.quadraticCurveTo(0, 5, fl + sw + kneel*10, 0); c.bezierCurveTo(15 + kneel*22, -30, 17 + kneel*14, y0 + 16, sx*.4 + 9, y0); c.closePath(); c.fill();
    c.strokeStyle = shade(P.cloth, -.22); c.lineWidth = 1; c.beginPath(); for(let i=0;i<5;i++){ const q = (i - 1)/4; c.moveTo(4 + q*5, y0 + 6); c.quadraticCurveTo(3 + q*9 + sw*.4, -40, -4 + q*22 + sw*.9, 1); } c.stroke();
    c.strokeStyle = P.trim; c.lineWidth = 4; c.beginPath(); c.moveTo(-fl - 6*w - flow(1, 2) + 1, -3); c.quadraticCurveTo(0, 2, fl + sw + kneel*10 - 1, -3); c.stroke();
  } else {
    const leg = (p, far) => { const lift = Math.max(0, Math.cos(p))*9*w, f = Math.sin(p)*21*w + (far ? -5 : 5)*(1 - w), fx = f + sit*30 + kneel*(far ? -20 : 14), fy = -lift, kx = lerp(f*.45 + 4 + Math.max(0, Math.cos(p))*6*w, far ? 6 : 24, Math.max(kneel, 0)) + sit*28, ky = lerp(lerp(-43, far ? -6 : -40, kneel), -48, sit);
      const col = far ? shade(P.cloth, -.2) : P.cloth, sk = far ? shade(P.skin, -.2) : P.skin, mx = lerp(kx, fx, .55), my = lerp(ky, fy, .55);
      c.strokeStyle = sk; c.lineWidth = 7; c.beginPath(); c.moveTo(mx, my); c.lineTo(fx, fy - 3); c.stroke(); c.lineWidth = 5.5; c.beginPath(); c.moveTo(fx - 1, fy - 2.6); c.lineTo(fx + 9, fy - 2); c.stroke();
      c.strokeStyle = col; c.lineWidth = 17; c.beginPath(); c.moveTo((far ? -2 : 2), hip + 4); c.lineTo(kx, ky); c.stroke(); c.lineWidth = 14; c.beginPath(); c.moveTo(kx, ky); c.lineTo(mx, my); c.stroke();
      c.strokeStyle = P.trim; c.lineWidth = 2; const n = Math.atan2(fy - ky, fx - kx) + Math.PI/2; c.beginPath(); c.moveTo(mx - Math.cos(n)*7 + 0, my - Math.sin(n)*7 + 5); c.lineTo(mx + Math.cos(n)*7, my + Math.sin(n)*7 + 5); c.stroke(); };
    leg(ph + Math.PI, true); leg(ph, false);
    c.fillStyle = cg; c.beginPath(); c.moveTo(sx*.3 - 11, hip - 6); c.lineTo(sx*.3 + 11, hip - 6); c.quadraticCurveTo(14 + sit*16, hip + 14, 9 + sit*26 + Math.sin(ph)*5*w, hip + 44 - sit*26); c.lineTo(-3 + sit*20, hip + 38 - sit*22); c.quadraticCurveTo(-13, hip + 20, sx*.3 - 11, hip - 6); c.fill(); // front pleat
    c.strokeStyle = P.trim; c.lineWidth = 2; c.beginPath(); c.moveTo(4, hip); c.quadraticCurveTo(7 + sit*12, hip + 20, 5 + sit*24 + Math.sin(ph)*5*w, hip + 42 - sit*25); c.stroke();
  }
  // body
  const bw = P.fem ? 10 : 14.5, ww = (P.fem ? 8 : 10) + (P.belly || 0), top = neck[1];
  c.fillStyle = P.fem ? P.skin : P.skin; c.beginPath(); c.moveTo(sx - bw + 3, top); c.quadraticCurveTo(sx - bw - 1, top + 3, sx - bw + 1, top + 14); c.quadraticCurveTo(sx*.5 - ww - 1, top + 26, sx*.3 - ww, hip - 2); c.lineTo(sx*.3 + ww, hip - 2); c.quadraticCurveTo(sx*.5 + ww + 1 + (P.belly || 0), top + 26, sx + bw - 1, top + 14); c.quadraticCurveTo(sx + bw + 1, top + 3, sx + bw - 4, top); c.quadraticCurveTo(sx, top - 5, sx - bw + 3, top); c.fill();
  if(P.fem){ c.fillStyle = shade(P.scarf, -.12); c.beginPath(); c.moveTo(sx - 9, top + 2); c.lineTo(sx + 8, top + 3); c.quadraticCurveTo(sx + 14, top + 13, sx + 8, top + 21); c.lineTo(sx - 9, top + 20); c.closePath(); c.fill();
    c.fillStyle = P.cloth; c.beginPath(); c.moveTo(sx - 9, top); c.lineTo(sx - 1, top - 1); c.bezierCurveTo(sx + 9, top + 14, sx + 12, hip - 14, sx*.3 + 10, hip - 2); c.lineTo(sx*.3 - 7, hip - 2); c.bezierCurveTo(sx + 1, hip - 16, sx - 3, top + 16, sx - 9, top); c.fill(); c.strokeStyle = P.trim; c.lineWidth = 1.8; c.beginPath(); c.moveTo(sx - 1, top - 1); c.bezierCurveTo(sx + 9, top + 14, sx + 12, hip - 14, sx*.3 + 10, hip - 2); c.stroke(); }
  else { c.strokeStyle = shade(P.skin, -.18); c.lineWidth = 1.2; c.beginPath(); c.moveTo(sx + 1, top + 16); c.quadraticCurveTo(sx + 7, top + 19, sx + 11, top + 14); c.stroke();
    if(!P.noScarf){ c.fillStyle = P.scarf; c.beginPath(); c.moveTo(sx - 12, top + 1); c.lineTo(sx - 2, top - 2); c.bezierCurveTo(sx + 2, top + 18, sx*.4 + 10, hip - 18, sx*.3 + 11, hip - 5); c.lineTo(sx*.3 + 2, hip - 3); c.bezierCurveTo(sx - 1, hip - 18, sx - 9, top + 20, sx - 12, top + 1); c.fill(); } }
  if(P.armour){ c.fillStyle = P.armour; c.beginPath(); c.moveTo(sx - 13, top + 1); c.quadraticCurveTo(sx, top + 9, sx + 12, top + 1); c.lineTo(sx + 13, top + 14); c.quadraticCurveTo(sx*.5 + 11, top + 26, sx*.3 + 10, hip - 3); c.lineTo(sx*.3 - 10, hip - 3); c.quadraticCurveTo(sx*.5 - 11, top + 26, sx - 13, top + 14); c.fill(); c.strokeStyle = shade(P.armour, -.28); c.lineWidth = 1.2; c.beginPath(); for(let i=0;i<4;i++){ const yy = top + 13 + i*7; c.moveTo(sx*.6 - 11, yy); c.quadraticCurveTo(sx*.6 + 1, yy + 5, sx*.6 + 11, yy); } c.stroke(); c.fillStyle = '#FFF3C4'; c.beginPath(); c.arc(sx + 1, top + 13, 3.6, 0, TAU); c.fill(); }
  c.fillStyle = P.fem ? P.trim : shade(P.scarf, -.05); c.beginPath(); c.roundRect(sx*.3 - ww - 1, hip - 7, ww*2 + 2, 6, 3); c.fill(); c.fillStyle = P.metal || GOLD; c.beginPath(); c.arc(sx*.3 + 5, hip - 4, 3, 0, TAU); c.fill();
  c.strokeStyle = P.metal || GOLD; c.lineWidth = 2; c.beginPath(); c.arc(sx + 1, top - 2, 8, .25, Math.PI - .35); c.stroke(); if(P.crown === 'king' || P.crown === 'lotus'){ c.lineWidth = 1.4; c.beginPath(); c.arc(sx + 1, top + 1, 12, .4, Math.PI - .5); c.stroke(); c.fillStyle = '#C0392B'; c.beginPath(); c.arc(sx + 3, top + 13, 2.2, 0, TAU); c.fill(); }
  // head
  c.save(); c.translate(sx + 1.5, top - 3); c.strokeStyle = shade(P.skin, -.12); c.lineWidth = 8; c.beginPath(); c.moveTo(0, 2); c.lineTo(1, -7); c.stroke();
  c.translate(1.5, -15); c.rotate((P.nod || 0) + lean*.4); const hs = 1.04 + kid*.28; c.translate(0, -kid*3); c.scale(hs, hs);
  if(!P.fem){ c.fillStyle = P.hair; c.beginPath(); c.moveTo(4, -12); c.bezierCurveTo(-14, -16, -17, 2, -12, 10); c.quadraticCurveTo(-13 + flow(2, .8), 17, -7, 17); c.quadraticCurveTo(-2, 14, -1, 6); c.closePath(); c.fill(); }
  c.fillStyle = P.skin; c.beginPath(); c.moveTo(5, -11); c.quadraticCurveTo(10.6, -8, 10.4, -3); c.quadraticCurveTo(12.4, 0, 14, 2.6); c.quadraticCurveTo(13, 4.4, 10.9, 4.2); c.quadraticCurveTo(12, 6, 10.8, 7.4); c.quadraticCurveTo(10.8, 11, 6.6, 12); c.quadraticCurveTo(0, 12, -4, 6); c.quadraticCurveTo(-11, 0, -8, -7); c.quadraticCurveTo(-3, -13, 5, -11); c.fill();
  c.fillStyle = 'rgba(214,90,70,.2)'; c.beginPath(); c.arc(5, 4.6, 3.4, 0, TAU); c.fill();
  c.fillStyle = P.hair; c.beginPath(); c.moveTo(8, -9.4); c.quadraticCurveTo(0, -9, -1, -1); c.quadraticCurveTo(-3, 6, -6, 8); c.bezierCurveTo(-15, 2, -13, -14, 1, -14); c.quadraticCurveTo(7, -13.6, 8, -9.4); c.fill();
  c.strokeStyle = '#2A1A20'; c.lineWidth = 1.3; const eye = P.eyes || 'open', blink = (t*.31 + x*.013) % 1 > .97;
  if(eye === 'open' && !blink){ c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(7, -1.4, 2.9, 1.9, .1, 0, TAU); c.fill(); c.fillStyle = '#22141A'; c.beginPath(); c.arc(8, -1.3, 1.6, 0, TAU); c.fill(); c.beginPath(); c.moveTo(3.7, -1.2); c.quadraticCurveTo(7, -4.4, 10, -2); c.stroke(); }
  else if(eye === 'band'){ c.fillStyle = '#FFF8EA'; c.beginPath(); c.moveTo(-9, -4.6); c.lineTo(11.4, -4.6); c.lineTo(12, .8); c.lineTo(-8, 1.6); c.fill(); c.strokeStyle = 'rgba(120,80,80,.35)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-6, -1.8); c.lineTo(11.6, -2); c.stroke(); c.fillStyle = '#FFF8EA'; c.beginPath(); c.moveTo(-8, -2); c.lineTo(-20 + flow(2, 2), 4); c.lineTo(-17 + flow(2.4, 3), 9); c.lineTo(-7, 1); c.fill(); }
  else { c.beginPath(); c.moveTo(4, -1.4); c.quadraticCurveTo(7, .9, 9.8, -1.2); c.stroke(); }
  c.lineWidth = 1.5; c.strokeStyle = P.age ? '#8A7A76' : P.hair; const sad = P.sad || 0, mad = P.mad || 0; if(eye === 'band') c.strokeStyle = 'rgba(0,0,0,0)'; c.beginPath(); c.moveTo(3.4, -5.4 + sad*.8 - mad*2); c.quadraticCurveTo(7, -7.6 + sad*.8 + mad*1.4, 10, -5.6 - sad*1.4 + mad*2.2); c.stroke();
  c.strokeStyle = P.fem ? '#B8483E' : '#8A4034'; c.lineWidth = P.fem ? 1.7 : 1.3; c.beginPath(); if(P.talk && Math.sin(t*11) > .1){ c.fillStyle = '#7A2A2A'; c.ellipse(9.4, 7, 1.9, 1.5, 0, 0, TAU); c.fill(); } else { c.moveTo(6.6, 7 + sad*.6); c.quadraticCurveTo(8.6, 8.4 - sad*2, 10.8, 6.6 + sad*1); c.stroke(); }
  if(P.beard){ c.fillStyle = P.beard; c.beginPath(); c.moveTo(-1, 6); c.quadraticCurveTo(4, 9, 11, 8.6); c.quadraticCurveTo(12, 17, 6 + flow(2, .6), P.crown === 'knot' ? 34 : 20); c.quadraticCurveTo(0, 16, -1, 6); c.fill(); }
  if(P.stache){ c.fillStyle = P.age ? mix('#2A1A1C', '#D8D0CC', P.age) : P.beard || P.hair; c.beginPath(); c.moveTo(4, 6.4); c.quadraticCurveTo(9, 2.8, 14, 5.2); c.quadraticCurveTo(10, 6.6, 4, 6.4); c.fill(); }
  if(P.fangs){ c.fillStyle = '#FFFFFF'; c.beginPath(); c.moveTo(7, 7.4); c.lineTo(8.2, 1.6); c.lineTo(9.6, 7.2); c.fill(); }
  c.fillStyle = P.metal || GOLD; c.beginPath(); c.arc(-1.4, P.rings ? 7.6 : 6.6, P.rings ? 4 : 2.5, 0, TAU); c.fill(); if(P.rings){ c.fillStyle = P.skin; c.beginPath(); c.arc(-1.4, 7.6, 1.7, 0, TAU); c.fill(); }
  if(P.veil){ c.fillStyle = P.veil; c.beginPath(); c.moveTo(7, -13); c.quadraticCurveTo(3, -5, -3, -1); c.quadraticCurveTo(-4, 8, -9, 20); c.quadraticCurveTo(-20 + flow(1, 1), 10, -14, -6); c.quadraticCurveTo(-8, -18, 7, -13); c.fill(); c.strokeStyle = P.trim; c.lineWidth = 1.7; c.beginPath(); c.moveTo(7, -13); c.quadraticCurveTo(3, -5, -3, -1); c.quadraticCurveTo(-4, 8, -9, 20); c.stroke(); }
  if(P.fem || P.crown === 'king'){ c.fillStyle = '#C0392B'; c.beginPath(); c.arc(8.6, -7.6, 1.25, 0, TAU); c.fill(); }
  hat(P.crown, P, t); c.restore();
  // near arm last, holding things
  if(P.carry){ const h = P.handN || [22, hip - 14]; c.save(); c.translate(h[0] - 2, h[1] - 7); P.carry(); c.restore(); }
  const hn = arm(P.handN, true); if(P.grip) P.grip(hn[2], hn[3], hf[2], hf[3]);
  c.restore();
}
function hat(kind, P, t){
  const m = P.metal || GOLD;
  if(kind === 'king'){ c.fillStyle = shade(m, -.16); c.beginPath(); c.moveTo(-10, -8); c.quadraticCurveTo(-9, -24, -1, -35); c.quadraticCurveTo(8, -24, 9.4, -9.4); c.quadraticCurveTo(0, -13, -10, -8); c.fill(); c.fillStyle = m; c.beginPath(); c.moveTo(-5, -10); c.quadraticCurveTo(-4, -24, -1, -33); c.quadraticCurveTo(5, -24, 6, -11); c.fill(); c.strokeStyle = '#FFF0C0'; c.lineWidth = 1; c.beginPath(); c.moveTo(-7.6, -16); c.quadraticCurveTo(0, -20, 7.4, -16.6); c.moveTo(-5.6, -22.6); c.quadraticCurveTo(0, -26, 5, -23); c.stroke();
    c.strokeStyle = m; c.lineWidth = 3.4; c.beginPath(); c.moveTo(-10.6, -7.6); c.quadraticCurveTo(0, -12.6, 9.6, -8.8); c.stroke(); c.fillStyle = '#C0392B'; c.beginPath(); c.ellipse(5.6, -12.6, 1.9, 2.7, 0, 0, TAU); c.fill(); c.fillStyle = '#FFF6DA'; c.beginPath(); c.arc(-1, -36, 2.4, 0, TAU); c.fill(); }
  if(kind === 'prince'){ c.fillStyle = P.hair; c.beginPath(); c.arc(-4, -16, 5.4, 0, TAU); c.fill(); c.strokeStyle = m; c.lineWidth = 2.8; c.beginPath(); c.moveTo(-10.4, -6.6); c.quadraticCurveTo(0, -12.4, 9.2, -8.6); c.stroke(); c.fillStyle = m; c.beginPath(); c.moveTo(2.4, -10.6); c.lineTo(6.2, -19); c.lineTo(9, -9.4); c.fill(); c.lineWidth = 2; c.beginPath(); c.arc(-4, -14.6, 5, Math.PI*.05, Math.PI*.95); c.stroke(); c.fillStyle = '#3E8ED0'; c.beginPath(); c.arc(6, -12.6, 1.5, 0, TAU); c.fill(); }
  if(kind === 'lotus'){ c.strokeStyle = '#F2FBFD'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-10, -6.6); c.quadraticCurveTo(0, -12.6, 9.2, -8.6); c.stroke(); c.save(); c.translate(3, -12.6); for(const a of [-1.05, .95, -.55, .5, 0]){ c.save(); c.rotate(a); c.fillStyle = Math.abs(a) > .8 ? '#F3A8BC' : Math.abs(a) > .3 ? '#F9C6D2' : '#FFE6EC'; c.beginPath(); c.moveTo(0, 1); c.quadraticCurveTo(-5, -7, 0, -15); c.quadraticCurveTo(5, -7, 0, 1); c.fill(); c.restore(); } c.restore(); c.fillStyle = '#BFE9F4'; for(let i=0;i<4;i++){ c.beginPath(); c.arc(-8 + i*3.2, -9.6 - Math.sin(i/3*Math.PI)*2, 1.2, 0, TAU); c.fill(); } }
  if(kind === 'flowers'){ for(let i=0;i<6;i++){ const a = Math.PI*(1.02 + i*.13), x = -2 + Math.cos(a)*12.5, y = -1 + Math.sin(a)*13; c.fillStyle = i % 2 ? '#FFF4DE' : '#F7C948'; c.beginPath(); for(let j=0;j<5;j++){ const b = j*TAU/5; c.moveTo(x, y); c.arc(x + Math.cos(b)*2, y + Math.sin(b)*2, 1.7, 0, TAU); } c.fill(); } }
  if(kind === 'feather'){ c.strokeStyle = m; c.lineWidth = 4; c.beginPath(); c.moveTo(-10.6, -7); c.quadraticCurveTo(0, -13, 9.6, -8.6); c.stroke(); c.save(); c.translate(-1, -13); c.rotate(-.12 + Math.sin(t*1.6)*.06); c.fillStyle = '#3E9A6A'; c.beginPath(); c.ellipse(0, -13, 6.4, 15, 0, 0, TAU); c.fill(); c.fillStyle = '#7CCB8A'; c.beginPath(); c.ellipse(0, -15, 4.8, 9, 0, 0, TAU); c.fill(); c.fillStyle = '#2E5AB4'; c.beginPath(); c.ellipse(0, -17, 3.2, 5, 0, 0, TAU); c.fill(); c.fillStyle = '#F6CF4E'; c.beginPath(); c.arc(0, -16.4, 1.5, 0, TAU); c.fill(); c.restore(); }
  if(kind === 'leaf'){ c.strokeStyle = '#8A5A34'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-10.6, -6.6); c.quadraticCurveTo(0, -12.4, 9.4, -8.4); c.stroke(); for(let i=0;i<4;i++){ c.save(); c.translate(-7 + i*4.6, -9 - Math.sin(i/3*Math.PI)*2); c.rotate(-.5 + i*.3); c.fillStyle = i % 2 ? '#8CCB5A' : '#4E9A4A'; c.beginPath(); c.ellipse(0, -5, 2.6, 6.6, 0, 0, TAU); c.fill(); c.restore(); } }
  if(kind === 'horns'){ c.fillStyle = P.hair; for(let i=0;i<7;i++){ const a = -Math.PI*(.18 + i*.12); c.beginPath(); c.moveTo(Math.cos(a)*8 - 3, Math.sin(a)*8 - 3); c.lineTo(Math.cos(a)*23 - 2 + Math.sin(t*5 + i), Math.sin(a)*23 - 2); c.lineTo(Math.cos(a + .4)*9 - 3, Math.sin(a + .4)*9 - 3); c.fill(); } c.fillStyle = '#F4E8CC'; for(const d of [-1, 1]){ c.beginPath(); c.moveTo(d*8 - 2, -9); c.quadraticCurveTo(d*17, -14, d*13, -25); c.quadraticCurveTo(d*8, -17, d*3 - 2, -12); c.fill(); } }
  if(kind === 'turban' || kind === 'white'){ c.fillStyle = kind === 'white' ? '#FFFDF6' : '#E2604A'; c.beginPath(); c.ellipse(-1, -11, 13, 8, -.1, 0, TAU); c.fill(); c.strokeStyle = kind === 'white' ? '#C8CCDC' : '#F6B48A'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-13, -9); c.quadraticCurveTo(0, -19, 11, -11); c.moveTo(-11, -6); c.quadraticCurveTo(0, -13, 11, -8); c.stroke(); }
  if(kind === 'knot'){ c.fillStyle = P.hair; c.beginPath(); c.ellipse(-3, -17, 6, 7, 0, 0, TAU); c.fill(); c.strokeStyle = '#C8864A'; c.lineWidth = 2; c.beginPath(); c.moveTo(-8, -13); c.lineTo(3, -14); c.stroke(); }
}
function baby(t, light = 1){ glow(0, 0, 54, 'rgba(255,232,160,.95)', light*(.8 + .2*Math.sin(t*3))); c.save(); c.rotate(-.25); c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(0, 0, 16, 8.4, 0, 0, TAU); c.fill(); c.strokeStyle = '#F2C46B'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-6, -7.4); c.quadraticCurveTo(-3, 0, -7, 7.4); c.moveTo(1, -8.4); c.quadraticCurveTo(4, 0, 0, 8.4); c.stroke(); c.fillStyle = '#E3AE86'; c.beginPath(); c.arc(12, -2.4, 6, 0, TAU); c.fill(); c.strokeStyle = '#5A3428'; c.lineWidth = 1; c.beginPath(); c.arc(13.5, -2.4, 1.6, .3, 2.6); c.stroke(); c.fillStyle = '#3A2420'; c.beginPath(); c.arc(9.6, -5.6, 3.4, 0, TAU); c.fill(); c.restore(); }
function bowInHand(hx, hy, pull = 0, tx = 0, ty = 0, sz = 1){ c.save(); c.translate(hx, hy); c.scale(sz, sz); c.strokeStyle = '#8A4A28'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(-9, -52); c.bezierCurveTo(10, -40, 0, -14, 2, 0); c.bezierCurveTo(0, 14, 10, 40, -9, 52); c.stroke(); c.strokeStyle = GOLD; c.lineWidth = 1.6; c.stroke(); c.strokeStyle = '#FFF6E0'; c.lineWidth = 1.2; const px = pull ? (tx - hx)/sz : -9, py = pull ? (ty - hy)/sz : 0; c.beginPath(); c.moveTo(-9, -52); c.lineTo(px, py); c.lineTo(-9, 52); c.stroke();
  if(pull){ c.strokeStyle = '#6A4A34'; c.lineWidth = 2; c.beginPath(); c.moveTo(px, py); c.lineTo(20, 0); c.stroke(); c.fillStyle = '#FFE9A8'; c.beginPath(); c.moveTo(30, 0); c.lineTo(18, -4.4); c.lineTo(18, 4.4); c.fill(); } c.restore(); }
function cow(x, y, s, t, ph, col = '#FFFDF6', bull){ c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; const leg = (lx, p, d) => { c.strokeStyle = d ? '#E4DACB' : col; c.lineWidth = 10; const f = Math.sin(p)*13; c.beginPath(); c.moveTo(lx, -52); c.lineTo(lx + f*.4, -26); c.lineTo(lx + f, -Math.max(0, Math.cos(p))*6); c.stroke(); c.fillStyle = '#9A7A60'; c.beginPath(); c.ellipse(lx + f + 1, -Math.max(0, Math.cos(p))*6, 6, 4, 0, 0, TAU); c.fill(); };
  leg(-36, ph + 2, 1); leg(34, ph + 3.4, 1); leg(-26, ph, 0); leg(42, ph + 1.6, 0);
  c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(-54, -78); c.quadraticCurveTo(-70, -56 + Math.sin(t*2)*4, -64 + Math.sin(t*2)*7, -30); c.stroke(); c.fillStyle = '#C89A6A'; c.beginPath(); c.ellipse(-64 + Math.sin(t*2)*7, -26, 5, 9, 0, 0, TAU); c.fill();
  c.fillStyle = col; c.beginPath(); c.moveTo(-54, -76); c.bezierCurveTo(-46, -98, -10, -90, 14, -92); c.bezierCurveTo(24, -112, 40, -106, 44, -92); c.quadraticCurveTo(60, -98, 72, -112); c.lineTo(86, -90); c.quadraticCurveTo(66, -72, 58, -50); c.quadraticCurveTo(20, -34, -40, -44); c.quadraticCurveTo(-58, -52, -54, -76); c.fill(); c.fillStyle = 'rgba(150,120,130,.16)'; c.beginPath(); c.ellipse(4, -50, 46, 10, 0, 0, TAU); c.fill(); if(!bull){ c.fillStyle = '#F6C6B8'; c.beginPath(); c.ellipse(-24, -42, 11, 7, 0, 0, TAU); c.fill(); }
  c.save(); c.translate(82, -112); c.rotate(.42 + Math.sin(t*1.2)*.05); c.strokeStyle = '#E3B04B'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -10); c.quadraticCurveTo(-14, -26, -2, -36); c.stroke(); c.fillStyle = col; c.beginPath(); c.ellipse(8, 0, 21, 11, .12, 0, TAU); c.fill(); c.fillStyle = '#F0C0B0'; c.beginPath(); c.ellipse(26, 3, 7, 7, 0, 0, TAU); c.fill(); c.fillStyle = '#F1E2D4'; c.beginPath(); c.ellipse(-12, 0, 11, 5, .5, 0, TAU); c.fill(); c.fillStyle = '#2A1A20'; c.beginPath(); c.arc(8, -3, 2.3, 0, TAU); c.fill(); c.restore();
  for(let i=0;i<8;i++){ const a = i/7; c.fillStyle = i % 2 ? '#F2A23A' : '#F3809A'; c.beginPath(); c.arc(lerp(56, 78, a), -104 + Math.sin(a*Math.PI)*26 + a*18, 4.4, 0, TAU); c.fill(); } c.restore(); }

/* ---------- things and animals the later parts need ---------- */
function deer(x, y, s, t, o = {}){ c.save(); c.translate(x, y); c.scale(s*(o.dir || 1), s); c.lineCap = 'round'; const col = '#D08A4E', run = o.run || 0, fall = o.fall || 0; contact(0, 2, 46, .22); c.translate(0, fall*30); c.rotate(-fall*.3); const leg = (lx, p, d) => { c.strokeStyle = d ? '#A86A3A' : col; c.lineWidth = 6; const f = Math.sin(p)*20*run + fall*18; c.beginPath(); c.moveTo(lx, -56); c.lineTo(lx + f*.3 + 3, -28 + fall*14); c.lineTo(lx + f, -Math.max(0, Math.cos(p))*12*run - fall*8); c.stroke(); };
  leg(-26, t*9 + 2, 1); leg(24, t*9 + 3.6, 1); leg(-20, t*9, 0); leg(30, t*9 + 1.4, 0);
  c.fillStyle = col; c.beginPath(); c.moveTo(-40, -70); c.bezierCurveTo(-20, -84, 14, -80, 26, -80); c.quadraticCurveTo(40, -96, 46, -118); c.lineTo(60, -112); c.quadraticCurveTo(54, -84, 40, -58); c.quadraticCurveTo(0, -44, -34, -50); c.quadraticCurveTo(-46, -56, -40, -70); c.fill(); c.fillStyle = '#FBEBD0'; c.beginPath(); c.ellipse(2, -52, 28, 6, 0, 0, TAU); c.fill(); for(let i=0;i<9;i++){ c.beginPath(); c.arc(-28 + i*6.4, -72 + (i % 3)*6, 2.3, 0, TAU); c.fill(); } c.beginPath(); c.moveTo(-40, -70); c.lineTo(-52, -78 + Math.sin(t*6)*3); c.lineTo(-42, -60); c.fill();
  c.fillStyle = col; c.beginPath(); c.ellipse(60, -120, 15, 8, .35, 0, TAU); c.fill(); c.beginPath(); c.ellipse(46, -128, 9, 4, -.5, 0, TAU); c.fill(); c.fillStyle = '#2A1A16'; c.beginPath(); c.arc(60, -123, 1.9, 0, TAU); c.fill(); c.beginPath(); c.arc(73, -115, 2.6, 0, TAU); c.fill(); if(o.stag){ c.strokeStyle = '#8A5A34'; c.lineWidth = 3.4; c.beginPath(); for(const d of [0, 7]){ c.moveTo(50 + d, -126); c.quadraticCurveTo(38 + d, -146, 46 + d, -168); c.moveTo(42.5 + d, -146); c.lineTo(56 + d, -158); c.moveTo(43 + d, -152); c.lineTo(32 + d, -164); } c.stroke(); } c.restore(); }
function basket(x, y, t, glowA = 1){ const yy = y + Math.sin(t*2)*2.5; glow(x, yy - 14, 60, 'rgba(255,214,110,.95)', glowA); c.save(); c.translate(x, yy); c.rotate(Math.sin(t*1.6)*.05); c.save(); c.translate(-2, -14); baby(t, 0); c.restore(); c.fillStyle = '#F2B93A'; c.beginPath(); c.ellipse(-4, -14, 9, 5, -.2, 0, TAU); c.fill(); c.fillStyle = '#B57A3E'; c.beginPath(); c.moveTo(-34, -14); c.quadraticCurveTo(0, -4, 34, -14); c.quadraticCurveTo(30, 10, 14, 11); c.lineTo(-14, 11); c.quadraticCurveTo(-30, 10, -34, -14); c.fill(); c.strokeStyle = '#7E5026'; c.lineWidth = 1.4; c.beginPath(); for(let i=0;i<8;i++){ c.moveTo(-28 + i*8, -9); c.lineTo(-24 + i*7, 9); } c.moveTo(-32, -4); c.quadraticCurveTo(0, 6, 32, -4); c.stroke(); c.restore(); }
function dog(x, y, s, t, o = {}){ c.save(); c.translate(x, y); c.scale(s*(o.dir || 1), s); c.lineCap = 'round'; c.strokeStyle = '#A8743E'; c.lineWidth = 7; const r = o.run ? 1 : 0; for(const [lx, p] of [[-22, 0], [-14, 2], [18, 3], [26, 5]]){ c.beginPath(); c.moveTo(lx, -30); c.lineTo(lx + Math.sin(t*10 + p)*10*r, -2); c.stroke(); } c.fillStyle = '#C08A4E'; c.beginPath(); c.ellipse(2, -36, 34, 13, 0, 0, TAU); c.fill(); c.strokeStyle = '#C08A4E'; c.lineWidth = 6; c.beginPath(); c.moveTo(-30, -40); c.quadraticCurveTo(-48, -48, -42, -62 + Math.sin(t*12)*4); c.stroke(); c.fillStyle = '#C08A4E'; c.beginPath(); c.ellipse(40, -52, 13, 11, 0, 0, TAU); c.ellipse(52, -48, 11, 6.5, .1, 0, TAU); c.fill(); c.fillStyle = '#8A5A2E'; c.beginPath(); c.ellipse(32, -56, 5, 10, .4, 0, TAU); c.fill(); c.fillStyle = '#2A1A16'; c.beginPath(); c.arc(44, -55, 1.9, 0, TAU); c.arc(62, -50, 2.8, 0, TAU); c.fill(); if(o.arrows) for(let i=0;i<7;i++){ c.strokeStyle = '#7A4E2C'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(54, -46); c.lineTo(88, -66 + i*7); c.stroke(); c.fillStyle = i % 2 ? '#F7F0DC' : '#E2604A'; c.beginPath(); c.ellipse(88, -66 + i*7, 5, 2.4, -.4 + i*.13, 0, TAU); c.fill(); } c.restore(); }
function fire(x, y, w, h, t, a = 1){ if(a <= .01 || w <= 0) return; glow(x, y - h*.35, Math.max(w, h)*(h > 200 ? .75 : 1.15), 'rgba(255,170,70,.75)', a*.8); const g0 = c.globalAlpha; c.globalAlpha = g0*a; const n = Math.max(3, Math.round(w/34)); for(const [col, k] of [['#EE6A34', 1], ['#F9A13A', .74], ['#FFE48E', .44]]){ c.fillStyle = col; for(let i=0;i<n;i++){ const px = x - w/2 + (i + .5)*w/n, hh = h*k*(.62 + .38*Math.sin(t*6.5 + i*2.3))*(1 - Math.abs((i + .5)/n - .5)*.7), ww = w/n*.95*(.55 + k*.45), sw = Math.sin(t*4 + i*1.7)*ww*.35; c.beginPath(); c.moveTo(px - ww, y); c.bezierCurveTo(px - ww*1.05, y - hh*.45, px - ww*.2 + sw, y - hh*.55, px + sw, y - hh); c.bezierCurveTo(px + ww*.3 + sw, y - hh*.5, px + ww*1.05, y - hh*.4, px + ww, y); c.fill(); } }
  for(let i=0;i<Math.min(30, n*3);i++){ const R = rng(i + 31), q = (t*(.4 + R()*.5) + R()) % 1; c.globalAlpha = g0*a*(1 - q); c.fillStyle = '#FFD36A'; c.beginPath(); c.arc(x + (R() - .5)*w*1.1 + Math.sin(t*3 + i)*10, y - q*h*1.7, 2.6*(1 - q) + .6, 0, TAU); c.fill(); } c.globalAlpha = g0; }
const SPRITE = {}; function sprite(name, w, h, k, draw){ if(!SPRITE[name]){ const q = document.createElement('canvas'); q.width = w*k; q.height = h*k; const g = q.getContext('2d'); g.scale(k, k); draw(g); SPRITE[name] = q; } return SPRITE[name]; }
const FOLK = ['#E2604A', '#F0B93A', '#4FA08E', '#5A8ED0', '#C8486A', '#8A6CC0', '#F4EAD2', '#6EA85A', '#E88A3A'], SKINS = ['#C48C62', '#8E5A3A', '#B97C50', '#D79C6E', '#7E4E32'];
function folk(g, x, y, s, R, prince){ const col = FOLK[(R()*FOLK.length)|0], sk = SKINS[(R()*SKINS.length)|0]; g.fillStyle = col; g.beginPath(); g.moveTo(x - 6*s, y - 32*s); g.quadraticCurveTo(x, y - 38*s, x + 6*s, y - 32*s); g.lineTo(x + 9*s, y); g.lineTo(x - 9*s, y); g.fill(); g.fillStyle = sk; g.beginPath(); g.arc(x, y - 42*s, 6.6*s, 0, TAU); g.fill(); g.fillStyle = R() < .4 ? FOLK[(R()*FOLK.length)|0] : '#2A1A1C'; g.beginPath(); g.arc(x, y - 44*s, 6.9*s, Math.PI*.95, TAU*1.02); g.fill(); if(prince){ g.fillStyle = GOLD; g.beginPath(); g.moveTo(x - 6*s, y - 47*s); g.lineTo(x, y - 58*s); g.lineTo(x + 6*s, y - 47*s); g.fill(); } }
function cousins(x, y, t){ c.drawImage(sprite('cousins', 460, 190, 2, g => { const R = rng(77); for(let r=0;r<5;r++) for(let i=0;i<20;i++) folk(g, 18 + i*22 + (r % 2)*9, 118 + r*17, .82 + r*.05, R, true); }), x - 230, y - 186, 460, 190); }
