import { height } from '../../personal/lib/navigation/terrain'

/**
 * The whole horizon from one standing point, computed once. The archive's
 * skyline ray-marches a window each time it is asked; a compass you can turn
 * needs the full circle in hand, so this walks it once per standing point and
 * the instrument reads a window out of it.
 *
 * Every band is the greatest elevation angle, in degrees, seen in that distance
 * band along each column. Banding is what gives a real view its layers: a near
 * spur reads as a hard edge, the ridge behind it as a softer one.
 */
export type Horizon = {
  /** Nearest band first; each is `cols` elevation angles in degrees, column 0 at due north. */
  bands: number[][]
  cols: number
}

const BANDS: [number, number][] = [
  [0.05, 1.2],
  [1.2, 3.0],
  [3.0, 9.0],
]

export function horizon(oe: number, on: number, cols = 720, eye = 1.7): Horizon {
  const base = (height(oe, on) + eye) / 1000
  const bands = BANDS.map(() => new Array<number>(cols).fill(-90))
  for (let c = 0; c < cols; c++) {
    const rad = ((c / cols) * 360 * Math.PI) / 180
    const de = Math.sin(rad)
    const dn = Math.cos(rad)
    for (let d = 0.05; d < 9; d += 0.045) {
      const h = height(oe + de * d, on + dn * d)
      // both in kilometres, so the ratio is a tangent
      const ang = (Math.atan2(h / 1000 - base, d) * 180) / Math.PI
      for (let b = 0; b < BANDS.length; b++) if (d >= BANDS[b][0] && d < BANDS[b][1] && ang > bands[b][c]) bands[b][c] = ang
    }
  }
  return { bands, cols }
}

/**
 * One band as an SVG path across a view `fov` degrees wide centred on `centre`,
 * closed down to the bottom of the frame. The default vertical window is 9° up
 * to 3.5° down, the range a real view of this ground occupies: wider renders the
 * horizon as a flat line, narrower turns a spur into a mountain.
 */
export function bandPath(band: number[], centre: number, fov: number, w: number, h: number, top = 9, bottom = -3.5): string {
  const n = band.length
  const y = (a: number) => Math.max(-2, Math.min(h, ((top - a) / (top - bottom)) * h))
  const steps = 200
  let d = `M0 ${h}`
  for (let i = 0; i <= steps; i++) {
    const deg = centre - fov / 2 + (fov * i) / steps
    const at = (((deg / 360) * n) % n + n) % n
    const a0 = band[Math.floor(at)]
    const a1 = band[(Math.floor(at) + 1) % n]
    const t = at - Math.floor(at)
    d += ` L${((i / steps) * w).toFixed(1)} ${y(a0 + (a1 - a0) * t).toFixed(1)}`
  }
  return `${d} L${w} ${h} Z`
}
