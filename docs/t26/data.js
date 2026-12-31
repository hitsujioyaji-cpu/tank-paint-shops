// Designs, colours and the lists the panel is built from. Colours are eye matches to museum photos or estimates, not measured paint.
export const PAINTS = [['Soviet green', '#4c5436'], ['Olive green', '#5b5833'], ['Dark green', '#36412c'], ['Light green', '#6f7d58'], ['Field green', '#46594a'], ['Sand', '#cba655'], ['Pale sand', '#c4b078'], ['Earth yellow', '#a8854b'], ['Brown', '#5e4230'], ['Red-brown', '#6b3b2b'], ['Bright green', '#23502b'], ['Grey-green', '#747a66'], ['Dark grey', '#45494c'], ['Light grey', '#8d9292'], ['Off-white', '#d6d5cd'], ['Black', '#1f2123']];
export const METALS = [['Rusty steel', '#5a4336'], ['Dark steel', '#3b3b3a'], ['Gun blue', '#2f3338'], ['Bare steel', '#77756f'], ['Aluminium', '#a9a9a4'], ['Brass', '#a5823c'], ['Copper', '#9a5a38'], ['Leather', '#4a3325'], ['Canvas', '#b5a57c'], ['White', '#dcdad0'], ['Grey-green', '#7f8672'], ['Red primer', '#7a3a2c'], ['Grey', '#6d7274'], ['Dark grey', '#45494c'], ['Soviet green', '#4c5436'], ['Black', '#1c1c1a']];
export const MUDS = [['Dry clay', '#a08a68'], ['Yellow earth', '#b0935f'], ['Red earth', '#8a5a3c'], ['Brown earth', '#5d4833'], ['Grey road dust', '#6e5f4c'], ['Dark mud', '#3b2f25']];
export const KINDS = { patches: 'Patches', bands: 'Bands', splinter: 'Splinter', plain: 'One colour' };
export const OUTSIDE = { hull: 'Hull', turret: 'Turret, shield', gun: 'Gun barrel', fender: 'Fenders, boxes', running: 'Springs, bogies', wheels: 'Wheels', rail: 'Rail aerial', mesh: 'Air outlet mesh', silencer: 'Silencer', tracks: 'Tracks', mg: 'Machine gun', tools: 'Tools', glass: 'Lamp glass' };
export const INSIDE = { lining: 'Upper walls', low: 'Lower walls', floor: 'Floor, tunnel', fit: 'Controls, racks', seats: 'Seats, pads', breech: 'Gun breech', cases: 'Shell cases', shells: 'Shells', drums: 'MG and drums', radio: 'Radio, panel' };
export const ENGINE = { crank: 'Crankcase', cyl: 'Cylinders', copper: 'Intake, oil pipes', pipes: 'Exhaust pipe', gear: 'Gearbox', fans: 'Fan housing', tanks: 'Fuel tanks' };
export const PARTS = { ...OUTSIDE, ...INSIDE, ...ENGINE };
export const PAINTED = ['hull', 'turret', 'gun', 'fender', 'running', 'wheels', 'rail', 'mesh'];
export const WEAR = { chips: ['Chipped edges', 'Paint knocked off corners, rivets and door edges'], rust: ['Rust', 'Bare steel turning brown, stains below rivets'], streaks: ['Rain streaks', 'Dirt washed down the sides'], grime: ['Grime', 'Dark dirt caught in corners and around rivets'], dust: ['Dust', 'A dry film, thickest on upward faces'], mud: ['Mud', 'Climbs from the tracks up the hull'], polish: ['Polished steel', 'Track edges and sprocket teeth rubbed bright'], soot: ['Soot', 'Silencer, and the rear plate near its outlet'], fade: ['Sun fading', 'Paler, uneven paint'] };
export const LEVELS = { Factory: { chips: 0, rust: 0, streaks: 0, grime: .12, dust: 0, mud: 0, polish: .1, soot: 0, fade: 0 }, Museum: { chips: .12, rust: .08, streaks: .08, grime: .28, dust: .08, mud: 0, polish: .25, soot: .1, fade: .08 }, Front: { chips: .4, rust: .3, streaks: .4, grime: .45, dust: .32, mud: .2, polish: .75, soot: .5, fade: .25 }, Wreck: { chips: .95, rust: 1, streaks: .9, grime: .75, dust: .45, mud: .35, polish: 0, soot: .7, fade: .85 } };
export const FLAGS = { none: 'None', spain: 'Red-yellow', republic: 'Republic' }, WHERE = { shield: 'Gun shield', sides: 'Turret sides', both: 'Both' }, SIGNS = { none: 'None', diamond: 'Diamond', star: 'Red star' }, BADGES = { none: 'None', disc: 'Disc', legion: 'Legion', both: 'Both' }, STYLES = { full: 'Solid', outline: 'Outline', red: 'Red' };
export const BANDS = [['White', '#e9e6dc'], ['Red', '#a3201c'], ['Yellow', '#d9ab2f'], ['Black', '#1c1c1a']];
export const base = () => ({ camo: { kind: 'plain', cols: ['#4c5436'], share: [.5], size: 820, stretch: 1, soft: 14, line: 0, ink: '#1c1c1a', seed: 3 },
  parts: { hull: 'camo', turret: 'camo', gun: 'camo', fender: 'camo', running: 'camo', wheels: 'camo', rail: 'camo', mesh: 'camo', silencer: '#5a4336', tracks: '#4c4642', mg: '#2f3338', tools: '#3b3b3a', glass: '#d9dcda', lining: '#dcdad0', low: '#dcdad0', floor: '#8f8a5c', fit: '#dcdad0', seats: '#b5a57c', breech: '#6b4032', cases: '#a5823c', shells: '#3b3b3a', drums: '#2f3338', radio: '#45494c', crank: '#77756f', cyl: '#4b4642', copper: '#9a5a38', pipes: '#5a4336', gear: '#6d7274', fans: '#45494c', tanks: '#7a3a2c' }, wear: { ...LEVELS.Front }, mud: '#a08a68',
  marks: { flag: 'none', where: 'shield', number: '', style: 'full', hull: '', sign: 'none', badge: 'none', band: false, bandc: '#e9e6dc', roof: false, rail: true, paint: '#e9e6dc' } });
const d = (camo, more = {}) => { const s = base(); Object.assign(s.camo, camo); for (const k of ['parts', 'wear', 'marks']) Object.assign(s[k], more[k]); if (more.mud) s.mud = more.mud; return s; };
const one = (c) => ({ kind: 'plain', cols: [c], share: [.5] }), mix = (cols, share, seed, more = {}) => ({ kind: 'patches', cols, share, seed, ...more }), MU = LEVELS.Museum;
// [name, design, note]
export const SETS = [
  ['Republic', [
    ['As delivered', d(one('#4c5436'), { wear: { ...LEVELS.Front, chips: .25, mud: .12 } }), 'The Soviet Union sent 281 of these tanks from October 1936. One coat of Soviet green is the safest guess; none of the sources read describes the paint.'],
    ['Madrid front', d(one('#4c5436'), { marks: { number: '24' }, mud: '#b0935f', wear: { ...LEVELS.Front, dust: .5, mud: .3 } }), 'Dusty green with a white number. The number is made up, and so is its place on the turret.'],
    ['Brown and green', d(mix(['#4c5436', '#5e4230'], [.52, .46], 11, { soft: 45, size: 760 }), { mud: '#8a5a3c', marks: { rail: false } }), 'A modellers\' forum mentions a rebuilt Republican tank in brown and green. The layout here is made up.'],
    ['Tricolour', d(one('#4c5436'), { marks: { flag: 'republic', where: 'sides' } }), 'The Republic\'s red, yellow and purple on the turret sides. Unproven: a forum writer who looked for a wartime photo of it found none.'],
  ]],
  ['Captured', [
    ['Flag on the shield', d(one('#4c5436'), { marks: { flag: 'spain' } }), 'The Nationalists used many captured T-26s and painted their flag on the turret so that their own side would not fire. The flag on the gun shield follows the museum tanks.'],
    ['Three colours', d(mix(['#4a5135', '#b99a5a', '#59442f'], [.53, .47, .42], 23, { soft: 20 }), { marks: { flag: 'spain', number: '' }, mud: '#8a5a3c' }), 'Green, sand and brown, the colours a decal maker gives for Nationalist T-26s. The layout is made up.'],
    ['Seen from the air', d(one('#4c5436'), { marks: { flag: 'spain', where: 'both', roof: true } }), 'A black X on a white disc for friendly aircraft. Unproven for the T-26: a forum post describes it on Spanish Panzer I tanks.'],
  ]],
  ['Museums', [
    ['El Goloso 531', d(mix(['#5b5833', '#cba655'], [.57, .45], 120, { size: 850 }), { marks: { flag: 'spain', hull: '531', badge: 'both', rail: false }, wear: MU }), 'The tank near Madrid, matched by eye to photos: green and sand, flag on the shield, Legion badge and white disc. A later repaint. Patches do not follow the real ones exactly.'],
    ['El Goloso, diamond', d(one('#59532f'), { marks: { sign: 'diamond' }, wear: MU }), 'A plain green tank in the same museum, with an open white diamond between two bars.'],
    ['El Goloso, outside', d(mix(['#c9cac4', '#23502b', '#24272b'], [.52, .5, .43], 14, { size: 620, soft: 6 }), { marks: { flag: 'spain' }, wear: { ...MU, streaks: .3, fade: .15 } }), 'White, bright green and black on the tank that stands outdoors. A modern paint job.'],
    ['Cartagena', d(mix(['#50523a', '#c4b078'], [.54, .46], 47, { size: 900, soft: 0 }), { marks: { flag: 'spain', rail: false }, wear: LEVELS.Factory }), 'The restored tank in the artillery museum, with hard edges between green and pale sand. Its white inside is used for every design here.'],
    ['Moscow 425', d(one('#6f7d58'), { wear: { ...MU, streaks: .35, rust: .2, fade: .3 } }), 'A light green tank with the rail aerial, in Victory Park. Its number is not on the parts our photo shows.'],
    ['Bovington', d(one('#46594a'), { marks: { hull: '84', rail: false }, wear: { ...MU, rust: .3 } }), 'A former Finnish tank in grey-green. On the real one 84 sits to one side of the plate. Its Finnish army sign and skull are left out.'],
    ['Istanbul', d(one('#4a4830'), { marks: { rail: false }, wear: { ...MU, streaks: .3 } }), 'One of the tanks sold to Turkey, plain dark olive.'],
  ]],
  ['Made up', [
    ['Snow', d(mix(['#d6d5cd', '#4c5436'], [.68, .36], 6, { size: 420, soft: 34 }), { mud: '#5d4833', wear: { chips: .5, streaks: .7, mud: .3, grime: .5, rust: .3, dust: .05, fade: 0, polish: .6, soot: .5 } })],
    ['Splinter', d({ kind: 'splinter', cols: ['#747a66', '#4c5436', '#5e4230'], share: [.5, .5, .5], size: 620, seed: 4, soft: 0 })],
    ['Left to rust', d(mix(['#5b5833', '#cba655'], [.55, .47], 31, { size: 1000 }), { marks: { flag: 'spain', rail: false }, wear: LEVELS.Wreck, parts: { mg: '#5a4336', tools: '#5a4336' } })],
  ]]];
