// Designs, colours and the lists the panel is built from. Colours are eye matches to descriptions and museum photos, not paint codes.
export const PAINTS = [['Pale ochre', '#c0a56b'], ['Yellow ochre', '#b3934a'], ['Sand', '#b5a688'], ['Café au lait', '#a58a66'], ['Light green', '#7f8a57'], ['Dark green', '#46543a'], ['Blue-green', '#3f5552'], ['Olive', '#5a5a3a'], ['Red-brown', '#6b3d2d'], ['Brown', '#5f4633'], ['Dark brown', '#43342a'], ['Violet-brown', '#5b4746'], ['Artillery grey', '#6d7a80'], ['Dark blue-grey', '#46525a'], ['Off-white', '#d8d4c6'], ['Black', '#1c1c1a']];
export const METALS = [['Rusty steel', '#5a4336'], ['Dark steel', '#3b3b3a'], ['Gun blue', '#2f3338'], ['Bare steel', '#77756f'], ['Artillery grey', '#6d7a80'], ['Burnt brown', '#4a3126']];
export const MUDS = [['Dry clay', '#a08a68'], ['Brown earth', '#5d4833'], ['Chalk', '#b9b09a'], ['Dark mud', '#3b2f25'], ['Red earth', '#84492e']];
export const KINDS = { patches: 'Patches', bands: 'Bands', splinter: 'Splinter', plain: 'One colour' };
export const PARTS = { hull: 'Hull', turret: 'Turret', running: 'Track frames', tail: 'Tail', wheels: 'Wheels', tracks: 'Tracks', gun: 'Gun', springs: 'Springs', exhaust: 'Silencer' };
export const PAINTED = ['hull', 'turret', 'running', 'tail', 'wheels'];
export const WEAR = { chips: ['Chipped edges', 'Paint knocked off corners, rivets and door edges'], rust: ['Rust', 'Bare steel turning brown, stains below rivets'], streaks: ['Rain streaks', 'Dirt washed down the sides'], grime: ['Grime', 'Dark dirt caught in corners and around rivets'], dust: ['Dust', 'A dry film, thickest on upward faces'], mud: ['Mud', 'Climbs from the tracks up the hull'], polish: ['Polished steel', 'Track edges and wheel rims rubbed bright'], soot: ['Soot', 'Silencer, and the hull next to its pipe'], fade: ['Sun fading', 'Paler, uneven paint'] };
export const LEVELS = { Factory: { chips: 0, rust: 0, streaks: 0, grime: .12, dust: 0, mud: 0, polish: .1, soot: 0, fade: 0 }, Training: { chips: .25, rust: .2, streaks: .2, grime: .3, dust: .3, mud: .15, polish: .5, soot: .3, fade: .15 }, Front: { chips: .5, rust: .45, streaks: .45, grime: .5, dust: .35, mud: .3, polish: .75, soot: .55, fade: .3 }, Wreck: { chips: .95, rust: 1, streaks: .9, grime: .75, dust: .45, mud: .35, polish: 0, soot: .7, fade: .85 } };
export const SHAPES = { none: 'None', circle: 'Circle', square: 'Square', triangle: 'Triangle', diamond: 'Diamond' }, SUITS = { none: 'None', spade: 'Spade', heart: 'Heart', diamond: 'Diamond', club: 'Club' };
export const base = () => ({ camo: { kind: 'patches', cols: ['#b3934a', '#46543a', '#5f4633'], share: [.5, .5, .5], size: 520, stretch: 1, soft: 0, line: 0, ink: '#1c1c1a', seed: 3 },
  parts: { hull: 'camo', turret: 'camo', running: 'camo', tail: 'camo', wheels: 'camo', tracks: '#5a4336', gun: '#2f3338', springs: '#3b3b3a', exhaust: '#4a3126' }, wear: { ...LEVELS.Training }, mud: '#a08a68',
  marks: { shape: 'none', suit: 'none', ink: 'card', serial: '', number: '', paint: '#e6e2d6' } });
const d = (camo, more = {}) => { const s = base(); Object.assign(s.camo, camo); for (const k of ['parts', 'wear', 'marks']) Object.assign(s[k], more[k]); if (more.mud) s.mud = more.mud; return s; };
const one = (c) => ({ kind: 'plain', cols: [c], share: [.5] });
// [name, design, note]
export const SETS = [
  ['1918', [
    ['Late 1918, outlined', d({ cols: ['#b3934a', '#4d5b39', '#6a4a33'], line: 15, seed: 11, size: 560 }, { marks: { shape: 'square', suit: 'heart', serial: '66412' } }), 'Yellow, green and brown with a thin black line between them, as the Australian War Memorial describes this scheme.'],
    ['Factory, four colours', d({ cols: ['#6d7a80', '#46543a', '#5f4633', '#c0a56b'], share: [.45, .55, .5, .5], seed: 5, size: 500 }, { marks: { shape: 'circle', suit: 'spade', serial: '67120' } }), 'Artillery blue-grey, dark green, brown and pale ochre: the factory palette given by Landships. No two tanks were alike.'],
    ['Factory, three colours', d({ cols: ['#46543a', '#5f4633', '#c0a56b'], seed: 21, size: 620, stretch: 1.3 }, { marks: { shape: 'triangle', suit: 'club', serial: '69034' } }), 'Landships gives three or four factory colours. This one leaves out the blue-grey.'],
    ['Artillery grey', d(one('#5d6a71'), { marks: { serial: '66015' } }), 'One colour all over. Modellers report that the first tanks left the factory in dark grey-blue; not confirmed.'],
    ['Undercoat', d(one('#a58a66'), { wear: LEVELS.Factory }), 'The café au lait first coat that the Weald Foundation put on its restored tank.'],
  ]],
  ['Museum tanks', [
    ['Brussels', d({ cols: ['#3e4741', '#86664f', '#5b4746'], seed: 8, size: 600, stretch: 1.25 }, { marks: { shape: 'square', suit: 'club' }, wear: { chips: .2, dust: .15, mud: 0, rust: .3 } }), 'Matched by eye to photos of the tank in the Brussels army museum, with its club on a white square.'],
    ['Saumur', d({ cols: ['#c8b065', '#3f5443', '#6e3b2c'], seed: 14, size: 640, stretch: 1.4 }, { marks: { suit: 'diamond', ink: 'red' }, wear: LEVELS.Factory }), 'Matched by eye to photos of the tank in the Saumur armour museum: modern paint in strong colours.'],
    ['Paris, bare grey-green', d(one('#5b5c4c'), { marks: { shape: 'square', suit: 'diamond', serial: '73523' }, wear: { chips: .35, rust: .4, streaks: .5, fade: .5, mud: 0 } }), 'The weathered tank at the Invalides, number 73523. Its present colour, not a wartime one.'],
  ]],
  ['Made up', [
    ['Splinter', d({ kind: 'splinter', cols: ['#7f8a57', '#43342a', '#b5a688'], size: 620, seed: 4 })],
    ['Desert bands', d({ kind: 'bands', cols: ['#c9b083', '#7d4a30', '#8f8a63'], size: 420, seed: 9, soft: 30 }, { mud: '#c0a67c', wear: { chips: .4, rust: .15, streaks: .1, dust: .75, mud: .1, fade: .5, polish: .7, grime: .3 } })],
    ['Whitewash', d({ kind: 'patches', cols: ['#d8d4c6', '#4d5b39'], share: [.72, .3], size: 300, soft: 26, seed: 6 }, { mud: '#5d4833', wear: { chips: .6, streaks: .7, mud: .4, grime: .5, rust: .35, dust: .05, fade: 0, polish: .6 } })],
    ['Left to rust', d({ cols: ['#b3934a', '#4d5b39', '#6a4a33'], line: 12, seed: 2 }, { wear: LEVELS.Wreck, parts: { gun: '#5a4336', springs: '#5a4336' } })],
  ]]];
