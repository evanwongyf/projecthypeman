import { useMemo, useState } from 'react'
import { Btn, Card, Pills, Stat, soft } from '../military/shared'
import { MapSheet } from './Sheet'
import { toX, toY, U } from '../../lib/navigation/terrain'
import { POINTS, SHEET } from '../../lib/navigation/sheet'

const SQ = 'WR'

/**
 * The grid as a ladder of nested squares. The point of the lab is that the digits in a
 * reference are not a code: each pair is one more division of the same square by ten, so a
 * reference is just a zoom level written down.
 */
const RUNGS = [
  {
    km: 100,
    digits: 0,
    label: '100 km square',
    ref: SQ,
    says: 'Two letters. The whole square is 100 km across — most of an exercise area. The letters are printed in the margin and in faint figures at the sheet corners.',
    size: '100,000 m',
  },
  {
    km: 10,
    digits: 2,
    label: '10 km square',
    ref: `${SQ} 6 3`,
    says: 'One digit each way. Almost never used on its own, but it is the first digit of every reference you will ever give, so it is worth seeing it exist.',
    size: '10,000 m',
  },
  {
    km: 1,
    digits: 4,
    label: '1 km square · 4-figure',
    ref: `${SQ} 63 33`,
    says: 'The grid squares actually printed on the sheet. A 4-figure reference names one of them and nothing finer: it tells a listener which square to look in, not where in it you are.',
    size: '1,000 m',
  },
  {
    km: 0.1,
    digits: 6,
    label: '100 m square · 6-figure',
    ref: `${SQ} 634 336`,
    says: 'The working reference. The third digit of each pair is the tenth you estimated by eye across the square. 100 m is about the size of a small plantation or a road junction with its approaches.',
    size: '100 m',
  },
  {
    km: 0.01,
    digits: 8,
    label: '10 m square · 8-figure',
    ref: `${SQ} 6347 3362`,
    says: 'Only honest with a romer or a protractor scale, and only on a sheet you have not stretched. Given off a thumb it is false precision — the listener trusts the digits you gave them.',
    size: '10 m',
  },
] as const

export function GridAnatomy({ color }: { color: string }) {
  const [i, setI] = useState(3)
  const r = RUNGS[i]
  // Each rung is drawn as a square of fixed screen size, so the zoom reads as a zoom and the
  // grid lines inside it get finer rather than the box getting smaller.
  const cells = r.km >= 100 ? 10 : 10
  const S = 260
  const step = S / cells

  return (
    <Card
      title="What the digits actually mean"
      color={color}
      note="Add two digits, divide the square by ten. That is the whole system: there is no separate rule for 6-figure and 8-figure references, only a finer square."
    >
      <Pills
        value={String(i) as '0'}
        options={RUNGS.map((x, k) => [String(k), x.label.split(' · ')[0]] as ['0', string])}
        onChange={(v) => setI(Number(v))}
        label="Square size"
      />
      <div className="flex flex-wrap items-start gap-4">
        <svg viewBox={`-16 -14 ${S + 32} ${S + 58}`} width={S + 32} className="max-w-full" role="img" aria-label={`${r.label}: the square divided into tenths`}>
          <rect x={0} y={0} width={S} height={S} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={2} />
          {Array.from({ length: cells - 1 }, (_, k) => (
            <g key={k} stroke={i >= 2 ? '#2f6fb5' : 'var(--line)'} strokeWidth={0.7} opacity={0.8}>
              <line x1={(k + 1) * step} y1={0} x2={(k + 1) * step} y2={S} />
              <line x1={0} y1={(k + 1) * step} x2={S} y2={(k + 1) * step} />
            </g>
          ))}
          {/* the tenth the next rung down selects */}
          {i < RUNGS.length - 1 && (
            <rect x={step * 4} y={step * 3} width={step} height={step} fill={color} opacity={0.3} stroke={color} strokeWidth={1.6} />
          )}
          {Array.from({ length: cells }, (_, k) => (
            <text key={k} x={k * step + step / 2} y={S + 13} textAnchor="middle" fontSize={9} fill="var(--ink-soft)" fontFamily="ui-monospace, monospace">
              {k}
            </text>
          ))}
          {Array.from({ length: cells }, (_, k) => (
            <text key={k} x={-5} y={S - k * step - step / 2 + 3} textAnchor="end" fontSize={9} fill="var(--ink-soft)" fontFamily="ui-monospace, monospace">
              {k}
            </text>
          ))}
          <text x={S / 2} y={S + 32} textAnchor="middle" fontSize={10} fill="var(--ink-soft)">
            eastings run left to right · northings run bottom to top
          </text>
        </svg>
        <div className="flex min-w-56 flex-1 flex-col gap-2">
          <p className="font-mono text-2xl font-bold tracking-wider" style={{ color }}>
            {r.ref}
          </p>
          <div className="flex flex-wrap gap-2">
            <Stat label="Digits" value={r.digits || '—'} />
            <Stat label="Square side" value={r.size} />
            <Stat label="On a 1:50,000" value={r.km >= 1 ? `${((r.km * 1000) / 50).toLocaleString()} mm` : `${((r.km * 1000) / 50).toFixed(1)} mm`} />
          </div>
          <p className="text-sm leading-relaxed">{r.says}</p>
          {i >= 3 && (
            <p className="text-xs leading-relaxed" style={soft}>
              The highlighted tenth is what the <em>next</em> two digits pick out. Nothing about the square has changed — you have only looked closer.
            </p>
          )}
        </div>
      </div>
    </Card>
  )
}

/**
 * The two mistakes that actually happen in the field, shown rather than warned about: the
 * line on the wrong side of the point, and the pair read in the wrong order.
 */
export function GridCounting({ color }: { color: string }) {
  const [wrongSide, setWrongSide] = useState(false)
  const [reversed, setReversed] = useState(false)
  const e = 63.4
  const n = 33.6
  const le = wrongSide ? 64 : 63
  const ln = wrongSide ? 34 : 33
  const te = wrongSide ? 10 - Math.round((e - 63) * 10) : Math.round((e - 63) * 10)
  const tn = wrongSide ? 10 - Math.round((n - 33) * 10) : Math.round((n - 33) * 10)
  const pair = [`${String(le).padStart(2, '0')}${te}`, `${String(ln).padStart(2, '0')}${tn}`]
  const read = reversed ? [pair[1], pair[0]] : pair
  const off = useMemo(() => {
    if (!wrongSide && !reversed) return 0
    const re = reversed ? ln + tn / 10 : le + te / 10
    const rn = reversed ? le + te / 10 : ln + tn / 10
    return Math.hypot(re - e, rn - n) // grid units are km on this sheet
  }, [wrongSide, reversed, le, ln, te, tn])

  return (
    <Card
      title="Along the corridor, up the stairs"
      color={color}
      note="A reference is read west-to-east then south-to-north, and the figures you quote are always the lines you have already passed. Switch the two faults on and watch where the listener goes."
    >
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setWrongSide(!wrongSide)} active={wrongSide}>
          Take the line on the far side
        </Btn>
        <Btn onClick={() => setReversed(!reversed)} active={reversed}>
          Read northings first
        </Btn>
      </div>
      <svg viewBox="-44 -26 320 300" width={360} className="max-w-full" role="img" aria-label="A single grid square with the corridor and stairs counted out">
        <rect x={0} y={0} width={240} height={240} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={1.4} />
        {Array.from({ length: 9 }, (_, k) => (
          <g key={k} stroke="#2f6fb5" strokeWidth={0.5} opacity={0.5}>
            <line x1={(k + 1) * 24} y1={0} x2={(k + 1) * 24} y2={240} />
            <line x1={0} y1={(k + 1) * 24} x2={240} y2={(k + 1) * 24} />
          </g>
        ))}
        {/* corridor */}
        <g stroke={color} strokeWidth={3} fill="none" markerEnd="">
          <line x1={wrongSide ? 240 : 0} y1={244} x2={(e - 63) * 240} y2={244} strokeDasharray="5 4" />
          <line x1={-16} y1={wrongSide ? 0 : 240} x2={-16} y2={240 - (n - 33) * 240} strokeDasharray="5 4" />
        </g>
        <text x={(e - 63) * 120} y={258} fontSize={10} fill={color} fontWeight="bold">
          corridor · {te} tenths east
        </text>
        <text x={-20} y={240 - (n - 33) * 120} fontSize={10} fill={color} fontWeight="bold" textAnchor="middle" transform={`rotate(-90 -20 ${240 - (n - 33) * 120})`}>
          stairs · {tn} tenths north
        </text>
        <circle cx={(e - 63) * 240} cy={240 - (n - 33) * 240} r={5} fill="var(--ink)" />
        <text x={(e - 63) * 240 + 9} y={240 - (n - 33) * 240 - 6} fontSize={11} fontWeight="bold" fill="var(--ink)">
          the gun pit
        </text>
        {off > 0 && (
          <g>
            <circle cx={(reversed ? ln + tn / 10 - 63 : le + te / 10 - 63) * 240} cy={240 - (reversed ? le + te / 10 - 33 : ln + tn / 10 - 33) * 240} r={5} fill="#c0392b" />
            <text x={6} y={-8} fontSize={11} fontWeight="bold" fill="#c0392b">
              where the listener looks
            </text>
          </g>
        )}
        <text x={-4} y={-8} fontSize={9} fill="var(--ink-soft)">
          grid square {le}{' '}
          {ln}
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="You say" value={`${SQ} ${read[0]} ${read[1]}`} tone={off > 0 ? '#c0392b' : undefined} />
        <Stat label="Error on the ground" value={off ? `${(off * 1000).toFixed(0)} m` : 'none'} tone={off > 0 ? '#c0392b' : '#2f9e6e'} />
      </div>
      {reversed && (
        <p className="text-xs leading-relaxed" style={soft}>
          Reversing the pair is the dangerous one, because the reference still looks well formed. It lands inside the sheet, on real ground, and nobody questions it until the fire mission goes somewhere else.
        </p>
      )}
    </Card>
  )
}

/** How much ground each level of precision actually covers, drawn on the sheet. */
export function GridPrecision({ color }: { color: string }) {
  const [at] = useState<[number, number]>([63.47, 33.62])
  const [digits, setDigits] = useState<4 | 6 | 8 | 10>(6)
  const [e, n] = at
  const side = digits === 4 ? 1 : digits === 6 ? 0.1 : digits === 8 ? 0.01 : 0.001
  const x0 = Math.floor(e / side) * side
  const y0 = Math.floor(n / side) * side
  const metres = side * 1000

  return (
    <Card
      title="What you are promising when you add digits"
      color={color}
      note="The box is the square your reference names. A listener is entitled to search inside it and nowhere else, which is why an 8-figure reference off a bare thumb is worse than an honest 6-figure one."
    >
      <Pills
        value={String(digits) as '4'}
        options={[['4', '4-fig'], ['6', '6-fig'], ['8', '8-fig'], ['10', '10-fig']]}
        onChange={(v) => setDigits(Number(v) as 4)}
        label="Precision"
      />
      <MapSheet window={[e - 0.9, n - 0.75, e + 0.9, n + 0.75]} height={300} ariaLabel="Map extract with the named square drawn over it">
        <rect
          x={toX(x0)}
          y={toY(y0 + side)}
          width={side * U}
          height={side * U}
          fill={color}
          fillOpacity={0.25}
          stroke={color}
          strokeWidth={Math.max(1.2, side * U * 0.03)}
        />
        <circle cx={toX(e)} cy={toY(n)} r={3} fill="var(--ink)" />
      </MapSheet>
      <div className="flex flex-wrap gap-2">
        <Stat label="Square named" value={metres >= 1000 ? '1 km' : `${metres} m`} />
        <Stat label="Worst-case miss" value={`${(metres * 1.414).toFixed(0)} m`} />
        <Stat label="On the sheet at 1:50,000" value={`${(metres / 50).toFixed(metres < 100 ? 1 : 0)} mm`} />
        <Stat label="Tool you need" value={digits <= 4 ? 'eye' : digits === 6 ? 'eye or romer' : digits === 8 ? 'romer' : 'survey kit'} tone={digits >= 8 ? '#e07b2a' : undefined} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        At 1:50,000 a 10 m square is a fifth of a millimetre on the paper — thinner than the pencil you would mark it with, and far inside the drafting tolerance printed in {SHEET.name}'s margin. The grid can carry the digits; the sheet cannot.
      </p>
    </Card>
  )
}

/** Reading a reference off the sheet margin figures, including the awkward sheet-edge case. */
export function GridMarginRead({ color }: { color: string }) {
  const [edge, setEdge] = useState(false)
  const p = POINTS.find((x) => x.id === 'spot-1') ?? POINTS[0]

  return (
    <Card
      title="Where the figures come from"
      color={color}
      note="The large figures in the margin are the grid line numbers. The small superscript figures in front of them are the 100 km digits, dropped in speech but needed in writing when the exercise crosses a 100 km boundary."
    >
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => setEdge(!edge)} active={edge}>
          {edge ? 'Back to the middle of the sheet' : 'Show the sheet-edge case'}
        </Btn>
      </div>
      <svg viewBox="0 0 420 190" width={440} className="max-w-full" role="img" aria-label="Sheet margin showing grid line figures">
        <rect x={0} y={0} width={420} height={190} fill="var(--surface)" />
        <rect x={54} y={34} width={330} height={120} fill="var(--paper-2)" stroke="var(--ink)" strokeWidth={1.2} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <line key={k} x1={54 + k * 66} y1={34} x2={54 + k * 66} y2={154} stroke="#2f6fb5" strokeWidth={0.7} />
        ))}
        {[0, 1, 2].map((k) => (
          <line key={k} x1={54} y1={34 + k * 60} x2={384} y2={34 + k * 60} stroke="#2f6fb5" strokeWidth={0.7} />
        ))}
        {[60, 61, 62, 63, 64, 65].map((v, k) => (
          <text key={v} x={54 + k * 66} y={26} textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize={13} fontWeight="bold" fill="var(--ink)">
            <tspan fontSize={8} baselineShift="super" fill="var(--ink-soft)">
              2
            </tspan>
            {v}
          </text>
        ))}
        {[34, 33, 32].map((v, k) => (
          <text key={v} x={46} y={38 + k * 60} textAnchor="end" fontFamily="ui-monospace, monospace" fontSize={13} fontWeight="bold" fill="var(--ink)">
            <tspan fontSize={8} baselineShift="super" fill="var(--ink-soft)">
              1
            </tspan>
            {v}
          </text>
        ))}
        <circle cx={edge ? 378 : 190} cy={95} r={4.5} fill="#c0392b" />
        <text x={edge ? 300 : 198} y={88} fontSize={11} fontWeight="bold" fill="#c0392b">
          {edge ? 'feature here' : `height ${p.label ?? ''}`}
        </text>
        <text x={54} y={176} fontSize={10} fill="var(--ink-soft)">
          {edge
            ? 'Under half a square from the edge: finish the reference from the adjoining sheet, and say which sheet you used.'
            : 'Left-hand line 63, bottom line 33, tenths by eye: WR 636 335.'}
        </text>
      </svg>
      {edge && (
        <p className="text-xs leading-relaxed" style={soft}>
          Sheets overlap by design, and the overlap is printed in the margin. A reference taken from the wrong sheet of an adjoining pair is still a valid reference — to a different piece of ground 100 km away — so the sheet number travels with the reference whenever you are within a square of the edge.
        </p>
      )}
    </Card>
  )
}
