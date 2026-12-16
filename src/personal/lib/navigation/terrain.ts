// The sheet's relief, as one height field in metres over the grid, so that everything
// drawn from it agrees with everything else: the contours, the coastline (the zero
// contour), the spot heights and the hillshade are all the same surface read different
// ways. Nothing here is traced from a real map — it is a generated landscape built to
// teach from, with a coast, two hills, a ridge and a valley.

/** The sheet covers eastings 60–68 and northings 30–38: eight 1 km squares each way. */
export const E0 = 60
export const E1 = 68
export const N0 = 30
export const N1 = 38

/** SVG units per grid square. The drawing is 800 × 800 units. */
export const U = 100

/** Grid easting/northing (in kilometres) to SVG x/y. Northings increase upwards. */
export function toX(e: number) {
  return (e - E0) * U
}
export function toY(n: number) {
  return (N1 - n) * U
}
export const W = toX(E1)
export const H = toY(N0)

/** Height in metres above the vertical datum at a grid position. Negative is sea. */
export function height(e: number, n: number): number {
  const bowl = 90 - 9.5 * (n - N0) - 3 * (e - E0)
  const hill = (he: number, hn: number, peak: number, spread: number) => peak * Math.exp(-(((e - he) ** 2 + (n - hn) ** 2) / spread))
  const bukitTinggi = hill(61.8, 34.6, 118.4, 0.95)
  const bukitKechil = hill(64.3, 32.4, 83.5, 1.15)
  // A ridge running north-east off the larger hill, and a valley cut through it.
  const ridge = 86 * Math.exp(-((n - 35.4 - 0.3 * (e - 61.8)) ** 2) / 0.3) * Math.exp(-((e - 62.6) ** 2) / 4)
  const valley = -46 * Math.exp(-((n - 33.1 + 0.18 * (e - 60)) ** 2) / 0.1) * Math.exp(-((e - 62.2) ** 2) / 2)
  return bowl + bukitTinggi + bukitKechil + ridge + valley
}

export type Seg = [number, number, number, number]

/**
 * Marching squares over the height field: every segment of the `level` metre contour, in
 * SVG units. Sampled on a `steps` × `steps` lattice, which at the default is about one
 * sample every 65 m on the ground — fine enough that a 20 m contour reads smoothly.
 */
export function contour(level: number, steps = 132): Seg[] {
  const segs: Seg[] = []
  const de = (E1 - E0) / steps
  const dn = (N1 - N0) / steps
  // One row of heights at a time, keeping the row below, so the field is sampled once.
  let below = Array.from({ length: steps + 1 }, (_, i) => height(E0 + i * de, N0) - level)
  for (let j = 1; j <= steps; j++) {
    const n = N0 + j * dn
    const above = Array.from({ length: steps + 1 }, (_, i) => height(E0 + i * de, n) - level)
    for (let i = 0; i < steps; i++) {
      const e = E0 + i * de
      // Corners, anticlockwise from bottom-left, with their SVG positions.
      const v = [below[i], below[i + 1], above[i + 1], above[i]]
      const px = [toX(e), toX(e + de), toX(e + de), toX(e)]
      const py = [toY(n - dn), toY(n - dn), toY(n), toY(n)]
      let code = 0
      for (let k = 0; k < 4; k++) if (v[k] > 0) code |= 1 << k
      if (code === 0 || code === 15) continue
      // Where the contour crosses each edge k (from corner k to corner k+1).
      const cross = (k: number): [number, number] => {
        const a = k
        const b = (k + 1) % 4
        const t = v[a] / (v[a] - v[b])
        return [px[a] + (px[b] - px[a]) * t, py[a] + (py[b] - py[a]) * t]
      }
      // Which edges are cut, as pairs. The two saddle cases (5 and 10) cut all four.
      const pairs: [number, number][] =
        code === 5 ? [[0, 1], [2, 3]] : code === 10 ? [[1, 2], [3, 0]] : [EDGES[code] as [number, number]]
      for (const [a, b] of pairs) {
        const p = cross(a)
        const q = cross(b)
        segs.push([p[0], p[1], q[0], q[1]])
      }
    }
    below = above
  }
  return segs
}

// For each corner code, the two edges the contour cuts. Codes 0, 5, 10 and 15 are handled
// above; the rest cut exactly two edges.
const EDGES: (number[] | null)[] = [null, [3, 0], [0, 1], [3, 1], [1, 2], null, [0, 2], [3, 2], [2, 3], [2, 0], null, [2, 1], [1, 3], [1, 0], [0, 3], null]

/** The contour levels drawn on this sheet: 20 m interval, index contour every 100 m. */
export const INTERVAL = 20
export const INDEX_EVERY = 100
export const LEVELS = Array.from({ length: 9 }, (_, i) => (i + 1) * INTERVAL)
export const SUBMARINE = [-5, -10]
