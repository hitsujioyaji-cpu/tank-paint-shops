// Designs, colours and the lists the panel is built from. Colours are eye matches to the names in the sources, not measured paint.
export const PAINTS = [['Earth yellow', '#a8854b'], ['Brown', '#5b3b29'], ['Green', '#4d5b3a'], ['Dark grey', '#45494c'], ['Dark brown', '#40322b'], ['Field grey', '#5c625a'], ['Yellow-brown', '#b1976a'], ['Grey-green', '#7b7a62'], ['Dark yellow', '#b49a62'], ['Olive green', '#5b5f3b'], ['Red-brown', '#6b3b2b'], ['Sand', '#a88f63'], ['Blue-grey', '#5e6b73'], ['Light grey', '#8d9292'], ['Off-white', '#dcd9cf'], ['Black', '#1c1c1a']];
export const METALS = [['Rusty steel', '#5a4336'], ['Dark steel', '#3b3b3a'], ['Gun blue', '#2f3338'], ['Bare steel', '#77756f'], ['Aluminium', '#a9a9a4'], ['Burnt brown', '#4a3126'], ['Wood', '#8a6a43'], ['Leather', '#4a3325'], ['Ivory', '#ddd2b0'], ['Grey-green', '#7f8672'], ['Machine green', '#5d6a5a'], ['Red primer', '#7a3a2c'], ['Grey', '#6d7274'], ['Dark grey', '#45494c'], ['Earth yellow', '#a8854b'], ['Black', '#1c1c1a']];
export const MUDS = [['Dry clay', '#a08a68'], ['Yellow loess', '#b0935f'], ['Brown earth', '#5d4833'], ['Grey road dust', '#6e5f4c'], ['Dark mud', '#3b2f25'], ['Desert sand', '#c3a673']];
export const KINDS = { patches: 'Patches', bands: 'Bands', splinter: 'Splinter', plain: 'One colour' };
export const OUTSIDE = { hull: 'Hull', turret: 'Turret', fender: 'Fenders, lamps', running: 'Springs, girder', wheels: 'Wheels', cage: 'Silencer guard', silencer: 'Silencer', tracks: 'Tracks', gun: 'Machine guns', tools: 'Tools', trough: 'Aerial trough' };
export const INSIDE = { lining: 'Upper walls', low: 'Lower walls', floor: 'Floor', fit: 'Controls, racks', seats: 'Seats', ammo: 'Magazines', radio: 'Radio, panel' };
export const ENGINE = { crank: 'Crankcase', cyl: 'Cylinders', air: 'Air filters', pipes: 'Exhaust pipes', gear: 'Gearbox', fans: 'Fan, duct', tanks: 'Fuel tanks' };
export const PARTS = { ...OUTSIDE, ...INSIDE, ...ENGINE };
export const PAINTED = ['hull', 'turret', 'fender', 'running', 'wheels', 'cage', 'trough'];
export const WEAR = { chips: ['Chipped edges', 'Paint knocked off corners, rivets and door edges'], rust: ['Rust', 'Bare steel turning brown, stains below rivets'], streaks: ['Rain streaks', 'Dirt washed down the sides'], grime: ['Grime', 'Dark dirt caught in corners and around rivets'], dust: ['Dust', 'A dry film, thickest on upward faces'], mud: ['Mud', 'Climbs from the tracks up the hull'], polish: ['Polished steel', 'Track edges and sprocket teeth rubbed bright'], soot: ['Soot', 'Silencers, and the rear behind their outlets'], fade: ['Sun fading', 'Paler, uneven paint'] };
export const LEVELS = { Factory: { chips: 0, rust: 0, streaks: 0, grime: .12, dust: 0, mud: 0, polish: .1, soot: 0, fade: 0 }, Training: { chips: .2, rust: .18, streaks: .2, grime: .3, dust: .25, mud: .12, polish: .5, soot: .3, fade: .12 }, Front: { chips: .4, rust: .3, streaks: .4, grime: .45, dust: .28, mud: .2, polish: .75, soot: .5, fade: .25 }, Wreck: { chips: .95, rust: 1, streaks: .9, grime: .75, dust: .45, mud: .35, polish: 0, soot: .7, fade: .85 } };
export const CROSSES = { none: 'None', solid: 'Solid white', yellow: 'Yellow centre', open: 'Open', black: 'Black centre' }, SUITS = { none: 'None', spade: '♠', heart: '♥', diamond: '♦', club: '♣' }, SIGNS = { none: 'None', spain: 'Spain', sun: 'China' }, STYLES = { full: 'Solid', outline: 'Outline', red: 'Red' };
export const UNITS = [['White', '#e9e6dc'], ['Red', '#a3201c'], ['Yellow', '#c9a43a'], ['Light blue', '#6f9ab5']];
const THREE = ['#a8854b', '#5b3b29', '#4d5b3a'], TWO = ['#474c50', '#3f3029'];
export const base = () => ({ camo: { kind: 'patches', cols: [...THREE], share: [.5, .46, .46], size: 620, stretch: .9, soft: 0, line: 18, ink: '#1c1c1a', seed: 3 },
  parts: { hull: 'camo', turret: 'camo', fender: 'camo', running: 'camo', wheels: 'camo', cage: 'camo', trough: 'camo', silencer: '#5a4336', tracks: '#4c4642', gun: '#2f3338', tools: '#3b3b3a', lining: '#ddd2b0', low: '#7f8672', floor: '#7f8672', fit: '#ddd2b0', seats: '#4a3325', ammo: '#3b3b3a', radio: '#45494c', crank: '#6d7274', cyl: '#77756f', air: '#45494c', pipes: '#5a4336', gear: '#6d7274', fans: '#5d6a5a', tanks: '#7a3a2c' }, wear: { ...LEVELS.Training }, mud: '#a08a68',
  marks: { cross: 'none', front: true, number: '', style: 'full', hull: '', suit: 'none', ring: false, unit: '', unitc: '#e9e6dc', deck: false, sign: 'none', roof: false, paint: '#e9e6dc' } });
const d = (camo, more = {}) => { const s = base(); Object.assign(s.camo, camo); for (const k of ['parts', 'wear', 'marks']) Object.assign(s[k], more[k]); if (more.mud) s.mud = more.mud; return s; };
const one = (c) => ({ kind: 'plain', cols: [c], share: [.5], line: 0 }), two = (seed) => ({ cols: [...TWO], share: [.5, .36], soft: 50, line: 0, size: 820, seed });
// [name, design, note]
export const SETS = [
  ['1935–37', [
    ['Three colours', d({ seed: 21 }, { marks: { suit: 'spade' } }), 'Earth yellow, brown and green with black lines 1 to 3 cm wide: the German army pattern until July 1937. Every tank had its own layout. The playing card was a sign tried in those years; its place on the turret is a guess.'],
    ['Soft edges', d({ soft: 70, line: 0, seed: 8 }, { marks: { number: '', ring: true } }), 'The same three colours sprayed with soft borders, the other way the rules allowed. The chequered ring marked a commander on manoeuvres; its exact height is a guess.'],
    ['Factory fresh', d({ seed: 12 }, { wear: LEVELS.Factory }), 'Three colours without signs.'],
  ]],
  ['1937–41', [
    ['Grey and brown', d(two(5), { marks: { number: '223', unit: '5', unitc: '#a3201c' } }), 'Dark grey with one third dark brown, borders sprayed soft. Ordered in July 1937, and for every tank in November 1938. The two are hard to tell apart in old photos.'],
    ['Poland 1939', d(two(14), { marks: { cross: 'solid', number: '431', deck: true }, mud: '#6e5f4c', wear: LEVELS.Front }), 'Solid white crosses, ordered shortly before the war, and a white panel for aircraft. The number is made up.'],
    ['Crosses dulled', d(two(27), { marks: { cross: 'yellow', number: '642' }, mud: '#5d4833', wear: LEVELS.Front }), 'White crosses made good targets, so crews painted them yellow or smeared them with mud.'],
    ['France 1940', d(two(33), { marks: { cross: 'open', number: '213', front: false }, mud: '#6e5f4c', wear: LEVELS.Front }), 'The open cross on sides and rear, ordered in October 1939. Brown patches were only dropped in the summer of 1940.'],
    ['All grey', d(one('#45494c'), { marks: { cross: 'open', number: '115', front: false } }), 'One coat of dark grey, to save paint, from the summer of 1940.'],
    ['North Africa', d({ cols: ['#b1976a', '#7b7a62'], share: [.5, .38], soft: 70, line: 0, size: 700, seed: 9 }, { marks: { cross: 'black', number: '134', front: false }, mud: '#c3a673', wear: { ...LEVELS.Front, dust: .7, mud: .08 } }), 'Yellow-brown with one third grey-green, ordered in March 1941 for all vehicles in Libya. No photo of an Ausf. A in it was checked.'],
  ]],
  ['Abroad', [
    ['Spain', d({ seed: 41, soft: 50, line: 0 }, { marks: { sign: 'spain', roof: true, hull: '211' }, wear: LEVELS.Front }), 'Tanks for the Nationalists arrived in German paint; one source says three colours, another grey. Flags on turret front and back and an X on the roof come from a forum post, so treat them as unproven.'],
    ['Nanjing 1937', d({ seed: 17, line: 0, soft: 40 }, { marks: { hull: '312' }, parts: { gun: '#3b3b3a' }, wear: { ...LEVELS.Front, fade: .75, dust: .6, rust: .5 } }), 'Fifteen went to China in June 1937, almost certainly in three colours, worn and faded in the photos. 312 is a real number: it is on the back of one in a Japanese photo. Many had Soviet guns.'],
    ['Munster museum', d(one('#4b5052'), { marks: { cross: 'solid', number: '112' }, wear: LEVELS.Factory }), 'Matched by eye to photos of the tank in the German Tank Museum. A modern repaint.'],
    ['El Goloso museum', d(one('#8f999d'), { marks: { sign: 'spain', hull: '211' }, wear: { ...LEVELS.Training, fade: .3 } }), 'Matched by eye to a photo of the tank near Madrid. A modern repaint.'],
  ]],
  ['Made up', [
    ['Snow', d({ cols: ['#dcd9cf', '#45494c'], share: [.68, .36], size: 420, soft: 34, line: 0, seed: 6 }, { marks: { cross: 'open', number: '322' }, mud: '#5d4833', wear: { chips: .5, streaks: .7, mud: .3, grime: .5, rust: .3, dust: .05, fade: 0, polish: .6 } })],
    ['Splinter', d({ kind: 'splinter', cols: ['#8d9292', '#4d5b3a', '#5b3b29'], size: 620, line: 0, seed: 4 })],
    ['Left to rust', d({ seed: 2 }, { wear: LEVELS.Wreck, parts: { gun: '#5a4336', tools: '#5a4336' } })],
  ]]];
