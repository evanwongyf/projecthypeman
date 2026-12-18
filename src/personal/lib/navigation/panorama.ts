import { height } from './terrain'

// The view from a point on the ground, computed from the same height field the contours are
// drawn from. A map reader's real task is to match what is in front of them to what is on the
// paper, so the archive draws both from one source rather than pairing a photograph with an
// unrelated sheet.

export type Skyline = {
  /** Elevation angle in degrees for each column, nearest band first. */
  bands: number[][]
  /** Ground distance in kilometres to whatever made the skyline in each column. */
  range: number[]
  cols: number
  fov: number
  bearing: number
}

const BANDS: [number, number][] = [
  [0.05, 1.2],
  [1.2, 3.0],
  [3.0, 9.0],
]

/**
 * Ray-march the field across `fov` degrees either side of `bearing` and return the greatest
 * elevation angle in each distance band. Banding is what gives a real view its layers: a near
 * spur reads as a hard edge, the ridge behind it as a softer one.
 */
export function skyline(oe: number, on: number, bearing: number, fov = 70, cols = 180, eye = 1.7): Skyline {
  const base = (height(oe, on) + eye) / 1000
  const bands = BANDS.map(() => new Array<number>(cols).fill(-90))
  const range = new Array<number>(cols).fill(9)
  for (let c = 0; c < cols; c++) {
    const az = bearing - fov / 2 + (fov * c) / (cols - 1)
    const rad = (az * Math.PI) / 180
    const de = Math.sin(rad)
    const dn = Math.cos(rad)
    let best = -90
    for (let d = 0.05; d < 9; d += 0.035) {
      const h = height(oe + de * d, on + dn * d)
      // both in kilometres, so the ratio is a tangent
      const ang = (Math.atan2(h / 1000 - base, d) * 180) / Math.PI
      for (let b = 0; b < BANDS.length; b++) {
        if (d >= BANDS[b][0] && d < BANDS[b][1] && ang > bands[b][c]) bands[b][c] = ang
      }
      if (ang > best) {
        best = ang
        range[c] = d
      }
    }
  }
  return { bands, range, cols, fov, bearing }
}

/** An SVG path for one band of a skyline, closed down to the bottom of the frame. */
/**
 * An SVG path for one band of a skyline. The default window is 9° up to 3.5° down, which is
 * the range a real view of this kind of ground occupies; a wider window renders the whole
 * horizon as a flat line and a narrower one turns a spur into a mountain.
 */
export function skylinePath(band: number[], w: number, h: number, top = 9, bottom = -3.5) {
  const n = band.length
  const y = (a: number) => Math.max(-2, Math.min(h, ((top - a) / (top - bottom)) * h))
  let d = `M0 ${h}`
  for (let i = 0; i < n; i++) d += ` L${((i / (n - 1)) * w).toFixed(1)} ${y(band[i]).toFixed(1)}`
  return `${d} L${w} ${h} Z`
}
