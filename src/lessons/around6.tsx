import type { ReactNode } from 'react'
import './p6.css'
import { sp } from './p4'
import { toward, type P } from './p5g'

/**
 * Mathematics Around Us for Primary 6: the things the maths lives on, drawn
 * to look like the real thing. A detergent bottle and its measuring cap; a
 * pizza in slices; a cordial label that says how to dilute; a map with a
 * scale bar; screens in 16 : 9; bicycle gears; a bakery's "buy 3 get 1"
 * poster; a phone's battery and a download bar; a newspaper clipping; a
 * hawker stall's price notice; road signs and an A-frame ladder; a running
 * track; a bicycle computer; a pizza menu by size; an observation wheel; a
 * courier's parcel rates; a week's weather; a step counter; a taxi meter; a
 * spreadsheet with a formula; a cash register; and matchstick patterns.
 * Every name, shop and price is our own.
 */

const INK = '#1d2238'
const money = (x: number) => `$${(Math.round(x * 100) / 100).toFixed(2)}`

// ===========================================================================
// Fractions
// ===========================================================================

/** A bottle of liquid detergent with its measuring cap. */
export function Detergent({ litres = '2 L', caps = 'about 40 capfuls', brand = 'FreshFold', tone = '#2f6fd8' }: { litres?: string; caps?: string; brand?: string; tone?: string }) {
  return (
    <svg className="a6 a6-svg" viewBox="0 0 120 130" style={{ width: '11em' }} aria-hidden>
      <path d="M30 34 q0 -10 10 -12 h18 l4 -10 h16 l2 10 q14 3 14 16 v74 q0 8 -8 8 h-50 q-8 0 -8 -8 Z" fill={tone} stroke={INK} strokeWidth={2} />
      <path d="M80 34 q12 2 12 14 v20 q-12 -2 -12 -14 Z" fill="#fff" fillOpacity={0.25} />
      <rect x={62} y={4} width={16} height={9} rx={2} fill="#fff" stroke={INK} strokeWidth={2} />
      <rect x={36} y={50} width={44} height={50} rx={4} fill="#fff" />
      <text x={58} y={62} textAnchor="middle" fontSize={8} fontWeight={800} fill={tone}>
        {brand}
      </text>
      <text x={58} y={74} textAnchor="middle" fontSize={6} fontWeight={700} fill={INK}>
        liquid detergent
      </text>
      <text x={58} y={88} textAnchor="middle" fontSize={11} fontWeight={800} fill={INK}>
        {litres}
      </text>
      <text x={58} y={96} textAnchor="middle" fontSize={5} fontWeight={700} fill="#5a6380">
        {caps}
      </text>
      <g transform="translate(98 96)">
        <path d="M-10 0 h20 l-3 26 h-14 Z" fill="#fff" stroke={INK} strokeWidth={1.6} />
        {[8, 14, 20].map((y) => (
          <line key={y} x1={-7} x2={-2} y1={y} y2={y} stroke={tone} strokeWidth={1.2} />
        ))}
        <text x={0} y={-4} textAnchor="middle" fontSize={5} fontWeight={700} fill={INK}>
          cap
        </text>
      </g>
    </svg>
  )
}

/** A pizza cut into equal slices; `gone` slices have been taken. */
export function Pizza({ slices = 8, gone = 0, size = 9, label }: { slices?: number; gone?: number; size?: number; label?: string }) {
  const c: P = [50, 50]
  const R = 44
  const a = 360 / slices
  const pep: P[] = [[34, 30], [62, 28], [70, 52], [44, 58], [30, 70], [58, 74], [50, 40], [24, 48], [76, 70], [66, 38]]
  return (
    <figure className="a6 a6-pizza">
      <svg viewBox="0 0 100 100" style={{ width: `${size}em` }} aria-hidden>
        <circle cx={50} cy={50} r={48} fill="#e9eef6" stroke="#b8c0d2" />
        {[...Array(slices)].map((_, i) => {
          if (i < gone) return null
          const p0 = toward(c, 90 + i * a, R)
          const p1 = toward(c, 90 + (i + 1) * a, R)
          return (
            <g key={i}>
              <path d={`M50 50 L${p0[0]} ${p0[1]} A${R} ${R} 0 0 0 ${p1[0]} ${p1[1]} Z`} fill="#ffc861" stroke="#c98a2c" strokeWidth={2.4} />
              <path d={`M50 50 L${toward(c, 90 + i * a, R - 5).join(' ')} A${R - 5} ${R - 5} 0 0 0 ${toward(c, 90 + (i + 1) * a, R - 5).join(' ')} Z`} fill="#f0613a" fillOpacity={0.85} />
            </g>
          )
        })}
        {pep.map((p, k) => {
          let ang = (Math.atan2(-(p[1] - 50), p[0] - 50) * 180) / Math.PI - 90
          while (ang < 0) ang += 360
          return Math.floor(ang / a) < gone ? null : <circle key={k} cx={p[0]} cy={p[1]} r={4} fill="#b8322a" stroke="#7d1d17" strokeWidth={0.8} />
        })}
        {[...Array(slices)].map((_, i) => {
          const p = toward(c, 90 + i * a, R)
          return <line key={i} x1={50} y1={50} x2={p[0]} y2={p[1]} stroke="#7a4a12" strokeWidth={0.8} strokeOpacity={0.6} />
        })}
      </svg>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}

// ===========================================================================
// Ratio
// ===========================================================================

/** The back of a cordial bottle: how many parts of water to each part of syrup. */
export function CordialLabel({ name, syrup = 1, water = 4, note, tone = '#d23a6b' }: { name: string; syrup?: number; water?: number; note?: string; tone?: string }) {
  return (
    <div className="a6 a6-cordial" style={{ ['--tone' as string]: tone }}>
      <b>{name}</b>
      <span>CONCENTRATED SYRUP · 750 ml</span>
      <div className="a6-cordial-how">
        <small>TO SERVE</small>
        <div>
          {[...Array(syrup)].map((_, i) => (
            <i key={`s${i}`} className="is-syrup" />
          ))}
          <em>+</em>
          {[...Array(water)].map((_, i) => (
            <i key={`w${i}`} />
          ))}
        </div>
        <p>
          Mix {syrup} part syrup with {water} parts cold water.
        </p>
      </div>
      {note && <small className="a6-cordial-note">{note}</small>}
    </div>
  )
}

/** A street map with a scale bar: 1 cm on the map stands for a real distance. */
export function MapScale({ scale = '1 cm : 200 m', places, cm = 1, size = 20 }: { scale?: string; places: { name: string; at: P; colour?: string }[]; cm?: number; size?: number }) {
  return (
    <figure className="a6 a6-map">
      <svg viewBox="0 0 160 100" style={{ width: `${size}em` }} aria-hidden>
        <rect width={160} height={100} fill="#eef3e6" />
        <path d="M0 62 Q60 50 160 70" stroke="#9fd0ff" strokeWidth={9} fill="none" />
        <path d="M0 30 H160 M40 0 V100 M118 0 V100 M0 84 H160" stroke="#fff" strokeWidth={5} />
        <path d="M0 30 H160 M40 0 V100 M118 0 V100 M0 84 H160" stroke="#e2e6ee" strokeWidth={0.6} strokeDasharray="3 3" />
        <rect x={50} y={36} width={22} height={14} fill="#c9e7b2" />
        <rect x={84} y={6} width={26} height={18} fill="#ffd9a8" />
        {places.map((p) => (
          <g key={p.name}>
            <circle cx={p.at[0]} cy={p.at[1]} r={3} fill={p.colour ?? '#e8423f'} stroke="#fff" strokeWidth={1} />
            <text x={p.at[0]} y={p.at[1] - 5} textAnchor="middle" fontSize={6} fontWeight={800} fill={INK}>
              {p.name}
            </text>
          </g>
        ))}
        <g transform="translate(110 92)">
          <rect x={-2} y={-8} width={48} height={12} fill="#fff" fillOpacity={0.9} />
          <rect x={0} y={-2} width={20 * cm} height={3} fill={INK} />
          <rect x={20 * cm} y={-2} width={20 * cm} height={3} fill="#fff" stroke={INK} strokeWidth={0.6} />
          <text x={0} y={-3.5} fontSize={4.4} fontWeight={700} fill={INK}>
            {scale}
          </text>
        </g>
      </svg>
      <figcaption>each square of the grid is 1 cm on the map</figcaption>
    </figure>
  )
}

/** A screen drawn to its ratio of width to height. */
export function Screen({ w, h, label, kind = 'tv' }: { w: number; h: number; label: string; kind?: 'tv' | 'phone' | 'photo' }) {
  const s = 100 / Math.max(w, h)
  return (
    <figure className="a6 a6-screen">
      <svg viewBox={`-6 -6 ${w * s + 12} ${h * s + (kind === 'tv' ? 22 : 12)}`} style={{ width: `${(7 * w * s) / 100 + 2}em` }} aria-hidden>
        <rect x={-3} y={-3} width={w * s + 6} height={h * s + 6} rx={kind === 'phone' ? 8 : 2} fill="#1d2238" />
        <rect width={w * s} height={h * s} fill="url(#a6sky)" />
        <defs>
          <linearGradient id="a6sky" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#7cc6ff" />
            <stop offset="0.7" stopColor="#c9ecff" />
            <stop offset="0.7" stopColor="#7fcf6b" />
          </linearGradient>
        </defs>
        {[...Array(w - 1)].map((_, i) => (
          <line key={`x${i}`} x1={(i + 1) * s} x2={(i + 1) * s} y1={0} y2={h * s} stroke="#fff" strokeOpacity={0.5} strokeWidth={0.5} />
        ))}
        {[...Array(h - 1)].map((_, i) => (
          <line key={`y${i}`} y1={(i + 1) * s} y2={(i + 1) * s} x1={0} x2={w * s} stroke="#fff" strokeOpacity={0.5} strokeWidth={0.5} />
        ))}
        {kind === 'tv' && <path d={`M${(w * s) / 2 - 12} ${h * s + 3} l-4 12 h32 l-4 -12`} fill="#3a3f52" />}
      </svg>
      <figcaption>{label}</figcaption>
    </figure>
  )
}

function gear(c: P, teeth: number, r: number, colour: string) {
  const pts: string[] = []
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * 360
    const step = 360 / teeth
    for (const [da, rr] of [
      [0, r],
      [step * 0.15, r + 3],
      [step * 0.45, r + 3],
      [step * 0.6, r],
    ] as [number, number][]) {
      const p = toward(c, a0 + da, rr)
      pts.push(`${p[0].toFixed(2)},${p[1].toFixed(2)}`)
    }
  }
  return (
    <g>
      <polygon points={pts.join(' ')} fill={colour} stroke={INK} strokeWidth={1} />
      <circle cx={c[0]} cy={c[1]} r={r * 0.55} fill="#fff" stroke={INK} strokeWidth={1} />
      <circle cx={c[0]} cy={c[1]} r={2.4} fill={INK} />
    </g>
  )
}

/** A bicycle's front and back gears with the chain: count the teeth to find the ratio. */
export function Gears({ front = 48, rear = 16 }: { front?: number; rear?: number }) {
  const rf = front * 0.55
  const rr = rear * 0.55
  const cf: P = [40, 40]
  const cr: P = [40 + rf + rr + 40, 40]
  return (
    <figure className="a6 a6-gears">
      <svg viewBox={`0 0 ${cr[0] + rr + 14} 86`} style={{ width: '20em' }} aria-hidden>
        <path d={`M${cf[0]} ${cf[1] - rf - 3} L${cr[0]} ${cr[1] - rr - 3} M${cf[0]} ${cf[1] + rf + 3} L${cr[0]} ${cr[1] + rr + 3}`} stroke="#5a6380" strokeWidth={2.4} strokeDasharray="2.5 1.5" />
        {gear(cf, front, rf, '#c9d0e0')}
        {gear(cr, rear, rr, '#ffd23f')}
        <text x={cf[0]} y={84} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>
          front: {front} teeth
        </text>
        <text x={cr[0]} y={84} textAnchor="middle" fontSize={8} fontWeight={800} fill={INK}>
          back: {rear} teeth
        </text>
      </svg>
    </figure>
  )
}

/** A bakery's promotion poster. */
export function Poster({ shop, big, small, lines = [], tone = '#e8423f' }: { shop: string; big: string; small?: string; lines?: string[]; tone?: string }) {
  return (
    <div className="a6 a6-poster" style={{ ['--tone' as string]: tone }}>
      <span className="a6-poster-shop">{shop}</span>
      <b>{big}</b>
      {small && <em>{small}</em>}
      {lines.map((l) => (
        <small key={l}>{l}</small>
      ))}
    </div>
  )
}

// ===========================================================================
// Percentage
// ===========================================================================

/** A phone's battery: how much is left, and how long it will last. */
export function Battery({ pct, left, charging }: { pct: number; left?: string; charging?: boolean }) {
  const tone = pct <= 20 ? '#e8423f' : pct <= 50 ? '#ffb000' : '#3ab54a'
  return (
    <div className="a6 a6-batt">
      <div className="a6-batt-body">
        <i style={{ width: `${pct}%`, background: tone }} />
        <b>{pct}%</b>
      </div>
      <span className="a6-batt-tip" />
      {left && <small>{charging ? '⚡ ' : ''}{left}</small>}
    </div>
  )
}

/** A download in progress. */
export function Download({ name, done, total, unit = 'MB' }: { name: string; done: number; total: number; unit?: string }) {
  return (
    <div className="a6 a6-dl">
      <div className="a6-dl-top">
        <b>{name}</b>
        <span>{Math.round((done / total) * 100)}%</span>
      </div>
      <div className="a6-dl-bar">
        <i style={{ width: `${(done / total) * 100}%` }} />
      </div>
      <small>
        {sp(done)} {unit} of {sp(total)} {unit}
      </small>
    </div>
  )
}

/** A newspaper clipping. */
export function NewsClip({ paper = 'The Island Post', date, headline, body, source }: { paper?: string; date: string; headline: string; body: ReactNode; source?: string }) {
  return (
    <article className="a6 a6-news">
      <header>
        <b>{paper}</b>
        <span>{date}</span>
      </header>
      <h4>{headline}</h4>
      <p>{body}</p>
      {source && <small>{source}</small>}
    </article>
  )
}

/** A hawker stall's notice of new prices. */
export function PriceNotice({ stall, items, from }: { stall: string; items: { item: string; old: number; now: number }[]; from: string }) {
  return (
    <div className="a6 a6-notice">
      <b>{stall}</b>
      <span>Dear customers, our prices will change from {from}.</span>
      <table>
        <thead>
          <tr>
            <th />
            <th>old price</th>
            <th>new price</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.item}>
              <td>{it.item}</td>
              <td>{money(it.old)}</td>
              <td>
                <b>{money(it.now)}</b>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <small>Thank you for your understanding!</small>
    </div>
  )
}

// ===========================================================================
// Angles
// ===========================================================================

/** A regular polygon sign: a STOP sign is an octagon, a hexagon nut has 6 sides. */
export function PolySign({ sides, text, colour = '#d6302a', size = 7, sub }: { sides: number; text: string; colour?: string; size?: number; sub?: string }) {
  const c: P = [50, 50]
  const pts = [...Array(sides)].map((_, i) => toward(c, 90 + 180 / sides + (i * 360) / sides, 46))
  const inner = [...Array(sides)].map((_, i) => toward(c, 90 + 180 / sides + (i * 360) / sides, 41))
  return (
    <figure className="a6 a6-sign">
      <svg viewBox="0 0 100 100" style={{ width: `${size}em` }} aria-hidden>
        <polygon points={pts.map((p) => p.join(',')).join(' ')} fill="#fff" stroke={INK} strokeWidth={1.4} />
        <polygon points={inner.map((p) => p.join(',')).join(' ')} fill={colour} />
        <text x={50} y={52} textAnchor="middle" dominantBaseline="central" fontSize={text.length > 4 ? 13 : 20} fontWeight={900} fill="#fff">
          {text}
        </text>
      </svg>
      {sub && <figcaption>{sub}</figcaption>}
    </figure>
  )
}

/** An A-frame ladder: two equal legs make an isosceles triangle with the floor. */
export function Ladder({ apex = '?', base = '', foot = '' }: { apex?: string; base?: string; foot?: string }) {
  return (
    <svg className="a6 a6-svg" viewBox="0 0 120 130" style={{ width: '10em' }} aria-hidden>
      <line x1={0} x2={120} y1={122} y2={122} stroke="#9aa3b5" strokeWidth={2} />
      <path d="M60 10 L22 122 M60 10 L98 122" stroke="#9aa3b5" strokeWidth={6} strokeLinecap="round" />
      <path d="M60 10 L22 122 M60 10 L98 122" stroke="#d9dee8" strokeWidth={3} strokeLinecap="round" />
      {[34, 58, 82, 106].map((y) => {
        const x = 60 - (38 * (y - 10)) / 112
        return <line key={y} x1={x} x2={x + 9} y1={y} y2={y} stroke="#6a7390" strokeWidth={3} strokeLinecap="round" />
      })}
      <rect x={52} y={4} width={16} height={8} rx={2} fill="#ff9a2e" stroke={INK} />
      <path d="M53 28 A 20 20 0 0 0 67 28" fill="none" stroke="#e8423f" strokeWidth={1.6} />
      <text x={60} y={38} textAnchor="middle" fontSize={9} fontWeight={800} fill="#c0302c">
        {apex}
      </text>
      {foot && (
        <>
          <path d="M34 122 A 12 12 0 0 0 26 111" fill="none" stroke="#1f6fd0" strokeWidth={1.6} />
          <text x={40} y={114} fontSize={8} fontWeight={800} fill="#1f4f8f">
            {foot}
          </text>
        </>
      )}
      {base && (
        <text x={60} y={118} textAnchor="middle" fontSize={8} fontWeight={700} fill={INK}>
          {base}
        </text>
      )}
    </svg>
  )
}

// ===========================================================================
// Circles
// ===========================================================================

/** A running track: two straights joined by two semicircles. */
export function Track({ straight = '100 m', across = '48 m', lanes = 4 }: { straight?: string; across?: string; lanes?: number }) {
  const L = 100
  const R = 24
  const path = (r: number) => `M${R + 10} ${30 - r} H${R + 10 + L} A${r} ${r} 0 0 1 ${R + 10 + L} ${30 + r} H${R + 10} A${r} ${r} 0 0 1 ${R + 10} ${30 - r} Z`
  return (
    <figure className="a6 a6-track">
      <svg viewBox={`0 -6 ${L + 2 * R + 20} 74`} style={{ width: '22em' }} aria-hidden>
        <path d={path(R + lanes * 2.4)} fill="#d4533a" />
        <path d={path(R)} fill="#4fa94a" stroke="#fff" strokeWidth={0.6} />
        {[...Array(lanes + 1)].map((_, i) => (
          <path key={i} d={path(R + i * 2.4)} fill="none" stroke="#fff" strokeWidth={0.35} />
        ))}
        <path d={`M${R + 10} ${30 - R} V${30 + R}`} stroke="#fff" strokeWidth={0.5} strokeDasharray="2 1.5" />
        <path d={`M${R + 10 + L} ${30 - R} V${30 + R}`} stroke="#fff" strokeWidth={0.5} strokeDasharray="2 1.5" />
        <text x={R + 10 + L / 2} y={32} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff">
          {straight}
        </text>
        <text x={R + 14 + L} y={30} fontSize={6.5} fontWeight={800} fill="#fff" dominantBaseline="central">
          {across}
        </text>
      </svg>
    </figure>
  )
}

/** A bicycle computer: it counts the wheel's turns and turns them into distance. */
export function BikeComputer({ km, speed, wheel }: { km: string; speed?: string; wheel?: string }) {
  return (
    <div className="a6 a6-bike">
      <div className="a6-bike-lcd">
        <small>TRIP</small>
        <b>{km}</b>
        <span>km</span>
        {speed && (
          <em>
            {speed} <small>km/h</small>
          </em>
        )}
      </div>
      {wheel && <small className="a6-bike-set">wheel setting: {wheel}</small>}
    </div>
  )
}

/** A pizza shop's menu, priced by size. */
export function PizzaMenu({ shop, rows }: { shop: string; rows: { name: string; d: number; price: number }[] }) {
  return (
    <div className="a6 a6-menu">
      <b>{shop}</b>
      <span>Margherita · all sizes</span>
      {rows.map((r) => (
        <div key={r.name}>
          <i style={{ width: `${r.d / 12}em`, height: `${r.d / 12}em` }} />
          <span>
            {r.name} <small>({r.d} cm across)</small>
          </span>
          <b>{money(r.price)}</b>
        </div>
      ))}
    </div>
  )
}

/** A big observation wheel with its capsules. */
export function BigWheel({ d = '150 m', capsules = 28 }: { d?: string; capsules?: number }) {
  const c: P = [60, 58]
  const R = 48
  return (
    <svg className="a6 a6-svg" viewBox="0 0 120 120" style={{ width: '12em' }} aria-hidden>
      <rect x={0} y={108} width={120} height={12} fill="#9fd0ff" />
      <path d={`M60 58 L40 110 M60 58 L80 110`} stroke="#9aa3b5" strokeWidth={3} />
      <circle cx={c[0]} cy={c[1]} r={R} fill="none" stroke="#c9d0e0" strokeWidth={2.2} />
      <circle cx={c[0]} cy={c[1]} r={R - 4} fill="none" stroke="#e1e5ee" strokeWidth={0.8} />
      {[...Array(capsules)].map((_, i) => {
        const p = toward(c, (i * 360) / capsules, R)
        const q = toward(c, (i * 360) / capsules, R - 4)
        return (
          <g key={i}>
            <line x1={c[0]} y1={c[1]} x2={q[0]} y2={q[1]} stroke="#e1e5ee" strokeWidth={0.4} />
            <ellipse cx={p[0]} cy={p[1]} rx={2.6} ry={1.8} fill="#7cc6ff" stroke={INK} strokeWidth={0.4} />
          </g>
        )
      })}
      <circle cx={c[0]} cy={c[1]} r={3} fill={INK} />
      <path d={`M${c[0] - R} ${c[1]} H${c[0] + R}`} stroke="#e8423f" strokeWidth={0.9} strokeDasharray="3 2" />
      <text x={c[0]} y={c[1] - 4} textAnchor="middle" fontSize={7} fontWeight={800} fill="#c0302c">
        {d}
      </text>
    </svg>
  )
}

// ===========================================================================
// Volume
// ===========================================================================

/** A courier's parcel price list, by size and by mass. */
export function ParcelRates({ company, rows, note }: { company: string; rows: { size: string; max: string; price: number }[]; note?: string }) {
  return (
    <div className="a6 a6-parcel">
      <b>{company}</b>
      <span>Parcel rates · island-wide delivery</span>
      <table>
        <thead>
          <tr>
            <th>size</th>
            <th>box up to (length × breadth × height)</th>
            <th>price</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.size}>
              <td>
                <b>{r.size}</b>
              </td>
              <td>{r.max}</td>
              <td>{money(r.price)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {note && <small>{note}</small>}
    </div>
  )
}

// ===========================================================================
// Average
// ===========================================================================

const SKY: Record<string, string> = { sun: '☀', cloud: '☁', rain: '🌧', storm: '⛈', part: '⛅' }

/** A week's weather forecast. */
export function Forecast({ place, days }: { place: string; days: { day: string; hi: number; lo: number; sky: keyof typeof SKY }[] }) {
  return (
    <div className="a6 a6-wx">
      <b>{place} · 7-day forecast</b>
      <div>
        {days.map((d) => (
          <span key={d.day}>
            <small>{d.day}</small>
            <i>{SKY[d.sky]}</i>
            <b>{d.hi}°</b>
            <em>{d.lo}°</em>
          </span>
        ))}
      </div>
    </div>
  )
}

/** A step counter's week, with the daily average. */
export function StepWeek({ steps, goal = 8000, hide = [] }: { steps: number[]; goal?: number; hide?: number[] }) {
  const max = Math.max(goal, ...steps) * 1.1
  const D = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="a6 a6-steps">
      <div className="a6-steps-bars">
        <i className="a6-steps-goal" style={{ bottom: `${(goal / max) * 100}%` }}>
          <span>goal {sp(goal)}</span>
        </i>
        {steps.map((s, i) => (
          <span key={i}>
            <em style={{ height: `${(s / max) * 100}%`, background: hide.includes(i) ? '#c9d0e0' : s >= goal ? '#3ab54a' : '#7cc6ff' }}>
              <small>{hide.includes(i) ? '?' : sp(s)}</small>
            </em>
            <b>{D[i]}</b>
          </span>
        ))}
      </div>
    </div>
  )
}

// ===========================================================================
// Algebra
// ===========================================================================

/** A taxi meter: a flag-down fare plus so much for every kilometre. */
export function TaxiMeter({ fare, km, flag, perKm }: { fare: string; km: string; flag: number; perKm: number }) {
  return (
    <div className="a6 a6-taxi">
      <div className="a6-taxi-top">
        <small>HIRED</small>
        <b>{fare}</b>
      </div>
      <div className="a6-taxi-row">
        <span>
          distance <b>{km} km</b>
        </span>
        <span>
          flag-down <b>{money(flag)}</b>
        </span>
        <span>
          per km <b>{money(perKm)}</b>
        </span>
      </div>
    </div>
  )
}

/** A spreadsheet with a formula in the formula bar. */
export function Sheet({ cols, rows, formula, cell, hi }: { cols: string[]; rows: (string | number)[][]; formula: string; cell: string; hi?: [number, number] }) {
  return (
    <div className="a6 a6-sheet">
      <div className="a6-sheet-bar">
        <b>{cell}</b>
        <i>fx</i>
        <span>{formula}</span>
      </div>
      <table>
        <thead>
          <tr>
            <th />
            {cols.map((_, i) => (
              <th key={i}>{String.fromCharCode(65 + i)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>1</th>
            {cols.map((c) => (
              <td key={c} className="is-head">
                {c}
              </td>
            ))}
          </tr>
          {rows.map((r, ri) => (
            <tr key={ri}>
              <th>{ri + 2}</th>
              {r.map((v, ci) => (
                <td key={ci} className={hi && hi[0] === ri && hi[1] === ci ? 'is-hi' : ''}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A cash register's screen. */
export function Till({ item, price, qty, paid, change }: { item: string; price: number; qty: number | string; paid?: number; change?: string }) {
  return (
    <div className="a6 a6-till">
      <div className="a6-till-screen">
        <span>
          {item} @ {money(price)}
        </span>
        <span>× {qty}</span>
        {paid !== undefined && <span>cash {money(paid)}</span>}
        <b>CHANGE {change ?? '?'}</b>
      </div>
      <div className="a6-till-keys">
        {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '00', '×'].map((k) => (
          <i key={k}>{k}</i>
        ))}
      </div>
    </div>
  )
}

/** Matchstick squares in a row: 1 square, 2 squares, 3 squares … */
export function Matchsticks({ n }: { n: number }) {
  const s = 14
  const stick = (x1: number, y1: number, x2: number, y2: number, k: string) => (
    <g key={k}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e2b56a" strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={x2} cy={y2} r={1.8} fill="#d6302a" />
    </g>
  )
  const els: ReactNode[] = []
  els.push(stick(2, 2 + s, 2, 2, 'l'))
  for (let i = 0; i < n; i++) {
    const x = 2 + i * s
    els.push(stick(x, 2, x + s, 2, `t${i}`))
    els.push(stick(x, 2 + s, x + s, 2 + s, `b${i}`))
    els.push(stick(x + s, 2 + s, x + s, 2, `r${i}`))
  }
  return (
    <figure className="a6 a6-match">
      <svg viewBox={`-1 -2 ${n * s + 6} ${s + 8}`} style={{ width: `${n * 2.4 + 1}em` }} aria-hidden>
        {els}
      </svg>
      <figcaption>
        {n} {n === 1 ? 'square' : 'squares'}
      </figcaption>
    </figure>
  )
}
