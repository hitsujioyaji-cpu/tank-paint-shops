// Smooth random fields for camouflage and weathering: a repeating 96x96x96 block with four independent channels,
// average 0 and spread 1. The same numbers feed the graphics card and at() (for the later print export).
export const N = 96, CELLS = 12;
const rnd = (a) => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function field(seed = 17) { // random lattice, smoothed with a cubic spline along each axis in turn
  const r = rnd(seed), K = N / CELLS, bs = Array.from({ length: K }, (_, i) => { const t = i / K; return [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6]; });
  let a = Float32Array.from({ length: CELLS ** 3 * 4 }, () => r() * 2 - 1), dim = [CELLS, CELLS, CELLS];
  for (let ax = 0; ax < 3; ax++) { const to = [...dim]; to[ax] = N; const o = new Float32Array(to[0] * to[1] * to[2] * 4), sf = [4, 4 * dim[0], 4 * dim[0] * dim[1]][ax]; let q = 0;
    for (let z = 0; z < to[2]; z++) for (let y = 0; y < to[1]; y++) for (let x = 0; x < to[0]; x++) { const p = [x, y, z], i = p[ax], c = i / K | 0, w = bs[i % K]; p[ax] = 0; const base = 4 * (p[0] + dim[0] * (p[1] + dim[1] * p[2]));
      const k = [0, 1, 2, 3].map((j) => base + ((c + j - 1 + CELLS) % CELLS) * sf); for (let h = 0; h < 4; h++) o[q++] = w[0] * a[k[0] + h] + w[1] * a[k[1] + h] + w[2] * a[k[2] + h] + w[3] * a[k[3] + h]; }
    a = o; dim = to; }
  for (let h = 0; h < 4; h++) { let m = 0, s = 0; for (let i = h; i < a.length; i += 4) m += a[i]; m /= a.length / 4; for (let i = h; i < a.length; i += 4) s += (a[i] - m) ** 2; s = Math.sqrt(s / (a.length / 4)); for (let i = h; i < a.length; i += 4) a[i] = (a[i] - m) / s; }
  return a; }
