// Designs, colours and the lists the panel is built from. Colours are eye matches to the names in the sources, not paint codes.
export const PAINTS = [['Khaki drab', '#8a7a4e'], ['Dark khaki', '#6f6340'], ['Dark brown', '#53382a'], ['Red-brown', '#6e3f2c'], ['Light brown, dry grass', '#a88f5c'], ['Grass green', '#4c5a3a'], ['Dark green', '#36452f'], ['Olive', '#5f5f3c'], ['Pale yellow', '#cdb864'], ['Pale beige', '#c9b88c'], ['Earth', '#7a6248'], ['Sand', '#b9a67c'], ['Blue-grey', '#4d5a60'], ['Dark steel', '#3d4144'], ['Off-white', '#d8d4c6'], ['Black', '#1c1c1a']];
export const METALS = [['Rusty steel', '#5a4336'], ['Dark steel', '#3b3b3a'], ['Gun blue', '#2f3338'], ['Bare steel', '#77756f'], ['Aluminium', '#a9a9a4'], ['Burnt brown', '#4a3126'], ['Brass', '#b08d3c'], ['Leather', '#5a3b27'], ['Rubber', '#1f1e1d'], ['Cream', '#cfcabb'], ['Grey-green', '#9aa08c'], ['Machine green', '#5d6a5a'], ['Red primer', '#7a3a2c'], ['Grey', '#6d7274'], ['Khaki drab', '#8a7a4e'], ['Black', '#1c1c1a']];
export const MUDS = [['Yellow loess', '#b0935f'], ['Dry clay', '#a08a68'], ['Brown earth', '#5d4833'], ['Dark mud', '#3b2f25'], ['Red earth', '#84492e']];
export const KINDS = { patches: 'Patches', bands: 'Bands', splinter: 'Splinter', plain: 'One colour' };
export const OUTSIDE = { hull: 'Hull', turret: 'Turret', running: 'Side armour', wheels: 'Wheels', tail: 'Tail skid', cage: 'Silencer cage', silencer: 'Silencer', tracks: 'Tracks', gun: 'Guns' };
export const INSIDE = { lining: 'Walls', floor: 'Floor, bulkhead', fit: 'Controls, racks', seats: 'Seats', shells: 'Shells', batt: 'Batteries' };
export const ENGINE = { cyl: 'Cylinders', crank: 'Crankcase', pipes: 'Exhaust pipes', gear: 'Gearbox', fans: 'Fans, ducts', belts: 'Belts', tanks: 'Tanks' };
export const PARTS = { ...OUTSIDE, ...INSIDE, ...ENGINE };
export const PAINTED = ['hull', 'turret', 'running', 'tail', 'wheels', 'cage'];
export const WEAR = { chips: ['Chipped edges', 'Paint knocked off corners, rivets and door edges'], rust: ['Rust', 'Bare steel turning brown, stains below rivets'], streaks: ['Rain streaks', 'Dirt washed down the sides'], grime: ['Grime', 'Dark dirt caught in corners and around rivets'], dust: ['Dust', 'A dry film, thickest on upward faces'], mud: ['Mud', 'Climbs from the tracks up the hull'], polish: ['Polished steel', 'Track edges and wheel rims rubbed bright'], soot: ['Soot', 'Silencer, and the hull behind its outlet'], fade: ['Sun fading', 'Paler, uneven paint'] };
export const LEVELS = { Factory: { chips: 0, rust: 0, streaks: 0, grime: .12, dust: 0, mud: 0, polish: .1, soot: 0, fade: 0 }, Training: { chips: .22, rust: .2, streaks: .2, grime: .3, dust: .25, mud: .12, polish: .5, soot: .3, fade: .15 }, Front: { chips: .5, rust: .4, streaks: .45, grime: .5, dust: .45, mud: .28, polish: .75, soot: .55, fade: .3 }, Wreck: { chips: .95, rust: 1, streaks: .9, grime: .75, dust: .45, mud: .35, polish: 0, soot: .7, fade: .85 } };
export const STARS = { none: 'None', brass: 'Brass', painted: 'Marking paint' }, PLATES = { none: 'None', army: 'Army', navy: 'Navy' }, KANA = ['イ', 'ロ', 'ハ', 'ニ', 'ホ', 'ヘ', 'ト', 'チ'];
export const base = () => ({ camo: { kind: 'patches', cols: ['#8a7a4e', '#53382a', '#a88f5c'], share: [.5, .34, .23], size: 500, stretch: 1, soft: 0, line: 0, ink: '#1c1c1a', seed: 3, band: 0, cross: 1, bandc: '#cdb864' },
  parts: { hull: 'camo', turret: 'camo', running: 'camo', tail: 'camo', wheels: 'camo', cage: 'camo', silencer: '#8b8a84', tracks: '#544a42', gun: '#2f3338', lining: '#cfcabb', floor: '#9aa08c', fit: '#5f6b57', seats: '#5a3b27', shells: '#b08d3c', batt: '#2b2a28', cyl: '#8f9294', crank: '#4b5052', pipes: '#6b4a36', gear: '#6d7274', fans: '#5d6a5a', belts: '#1f1e1d', tanks: '#7a3a2c' }, wear: { ...LEVELS.Training }, mud: '#a08a68',
  marks: { star: 'brass', plate: 'army', number: '', kana: '', hull: '', flag: 'none', paint: '#e6e2d6' } });
const d = (camo, more = {}) => { const s = base(); Object.assign(s.camo, camo); for (const k of ['parts', 'wear', 'marks']) Object.assign(s[k], more[k]); if (more.mud) s.mud = more.mud; return s; };
const one = (c) => ({ kind: 'plain', cols: [c], share: [.5] });
// [name, design, note]
export const SETS = [
  ['Army', [
    ['Yellow bands', d({ line: 14, seed: 11, band: 110 }, { marks: { number: '217', kana: 'ロ' } }), 'Khaki 50%, dark brown 30%, light brown 20%, with yellow bands from the turret roof and a black outline. In use until 1942. Harvey Low, IPMS Toronto. The band layout is a guess.'],
    ['Three colours', d({ seed: 21 }, { marks: { number: '134' } }), 'The same three colours without bands: hard-edged, 1937 to 1942.'],
    ['With grass green', d({ cols: ['#8a7a4e', '#53382a', '#4c5a3a'], seed: 8, band: 90 }, { marks: { number: '308', hull: '12' } }), 'Grass green often took the place of light brown after 1941, says the same guide.'],
    ['1942 rules', d({ cols: ['#4c5a3a', '#53382a', '#a88f5c'], seed: 14 }, { marks: { star: 'painted', number: '451' }, parts: { silencer: '#5a4336' }, wear: LEVELS.Front }), 'Grass green became the main colour. The 1942 rules ended the yellow bands and black outlines.'],
    ['Plain khaki', d(one('#8a7a4e'), { wear: LEVELS.Factory }), 'Khaki was the base colour and primer of the early years.'],
    ['Red-brown', d(one('#6e3f2c'), {}), 'The guide lists a reddish brown base before 1937, but marks it as uncertain.'],
  ]],
  ['Navy and museum', [
    ['Navy landing force', d({ cols: ['#4c5a3a', '#7a6248', '#a88f5c', '#8a7a4e'], share: [.5, .36, .3, .23], seed: 6 }, { marks: { star: 'none', plate: 'navy', number: '27' } }), 'Four colours as in the IBG kit instructions for a 1941 landing force tank. A kit scheme, not a documented one.'],
    ['Tsuchiura museum', d(one('#6b6440'), { marks: { star: 'none', plate: 'none' }, wear: { ...LEVELS.Factory, dust: .1, fade: .15 } }), 'Matched by eye to photos of the restored tank in Tsuchiura. A modern repaint.'],
  ]],
  ['Made up', [
    ['Snow', d({ cols: ['#d8d4c6', '#6f6340'], share: [.7, .34], size: 340, soft: 26, seed: 6 }, { mud: '#5d4833', wear: { chips: .55, streaks: .7, mud: .35, grime: .5, rust: .3, dust: .05, fade: 0, polish: .6 } })],
    ['Splinter', d({ kind: 'splinter', cols: ['#5f5f3c', '#3d4144', '#b9a67c'], size: 700, seed: 4 })],
    ['Left to rust', d({ seed: 2, band: 110, line: 12 }, { wear: LEVELS.Wreck, parts: { gun: '#5a4336', silencer: '#5a4336' } })],
  ]]];
