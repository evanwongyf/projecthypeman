import { useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt, rng, normal } from './kit'
import { EINSTELLUNG, EXPECTATIONS, INTERDEPENDENCE, PYGMALION, RTM, THREAT, VARIATION } from '../../lib/teaching/social'

type SocialBlockType = Extract<Block, { t: 'social-lab' }>

const BLUE = '#3b6fd8'
const RED = '#c0392b'
const GREEN = '#2f9e6e'
const GREY = '#6b6b66'

export default function SocialBlock({ block, color }: { block: SocialBlockType; color: string }) {
  switch (block.viz) {
    case 'pygmalion-grades':
      return <PygmalionGrades color={color} />
    case 'pygmalion-outliers':
      return <PygmalionOutliers color={color} />
    case 'expectancy-asymmetry':
      return <ExpectancyAsymmetry color={color} />
    case 'threat-funnel':
      return <ThreatFunnel color={color} />
    case 'loafing-curve':
      return <LoafingCurve color={color} />
    case 'kohler-structure':
      return <KohlerStructure color={color} />
    case 'interdependence-bars':
      return <InterdependenceBars color={color} />
    case 'variation-grid':
      return <VariationGrid color={color} />
    case 'einstellung-skill':
      return <EinstellungSkill color={color} />
    case 'rtm-scatter':
      return <RtmScatter color={color} />
    case 'rtm-bands':
      return <RtmBands color={color} />
  }
}

// ── Pygmalion ───────────────────────────────────────────────────────────────

function PygmalionGrades({ color }: { color: string }) {
  const W = 450
  const H = 180
  return (
    <Card
      title="Where the Pygmalion effect was and was not found"
      color={color}
      note="As reported in Jussim & Harber (2005). Each cell is one grade in one year of the Oak School study."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Significant and non-significant grades across two years">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[
          { year: 'Year 1', n: 6, sig: [1, 2], y: 44 },
          { year: 'Year 2', n: 5, sig: [1], y: 108 },
        ].map((row) => (
          <g key={row.year}>
            <text x={16} y={row.y + 4} fontSize={9} fill="var(--ink)" fontWeight={600}>
              {row.year}
            </text>
            {Array.from({ length: row.n }, (_, i) => {
              const on = row.sig.includes(i + 1)
              return (
                <g key={i}>
                  <rect x={86 + i * 56} y={row.y - 16} width={46} height={32} rx={4} fill={on ? GREEN : 'var(--surface)'} stroke="var(--line)" strokeWidth={0.8} opacity={on ? 0.85 : 1} />
                  <text x={86 + i * 56 + 23} y={row.y + 4} textAnchor="middle" fontSize={9} fill={on ? '#fff' : 'var(--ink-soft)'} fontWeight={on ? 700 : 400}>
                    {i + 1}
                  </text>
                </g>
              )
            })}
            <text x={86 + row.n * 56 + 4} y={row.y + 4} fontSize={8} fill="var(--ink-soft)">
              {row.sig.length}/{row.n}
            </text>
          </g>
        ))}
        <text x={16} y={20} fontSize={8} fill="var(--ink-soft)">
          grade levels, shaded where the effect reached significance
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          no effect in 8 of the 11 grade-years · in grades 5 and 6 the controls gained more
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Overall effect" value="r = .15" />
        <Stat label="Mean IQ difference" value="4 points" />
        <Stat label="Grade-years with an effect" value="3 of 11" tone="bad" />
      </div>
    </Card>
  )
}

function PygmalionOutliers({ color }: { color: string }) {
  const pairs = [
    [17, 110],
    [18, 122],
    [133, 202],
    [111, 208],
    [113, 211],
  ]
  const W = 450
  const H = 220
  const padT = 26
  const padB = 44
  const x0 = 56
  const x1 = W - 120
  const sy = (v: number) => padT + (1 - (v - 0) / 230) * (H - padT - padB)

  return (
    <Card
      title="The five scores that carry the result"
      color={color}
      note="Jussim & Harber (2005), p.136. IQ before and after, for the five bloomers whose gains averaged over 90 points. The grey band marks 55 to 145 — three standard deviations either side of 100, which covers virtually every measurable IQ."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Before and after IQ scores for five outlying participants">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <rect x={x0} y={sy(145)} width={x1 - x0} height={sy(55) - sy(145)} fill={GREY} opacity={0.1} />
        {[0, 50, 100, 150, 200].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        {pairs.map(([a, b], i) => {
          const cx = x0 + 34 + i * ((x1 - x0 - 50) / 4)
          return (
            <g key={i}>
              <line x1={cx} y1={sy(a)} x2={cx} y2={sy(b)} stroke={RED} strokeWidth={1.6} opacity={0.7} />
              <circle cx={cx} cy={sy(a)} r={3.5} fill={GREY} />
              <circle cx={cx} cy={sy(b)} r={3.5} fill={RED} />
              <text x={cx} y={sy(b) - 7} textAnchor="middle" fontSize={7.4} fill={RED} fontWeight={700}>
                +{b - a}
              </text>
              <text x={cx} y={H - padB + 15} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
                {a}→{b}
              </text>
            </g>
          )
        })}
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          IQ
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink)" fontWeight={600}>
          excluding these five, the bloomer–control difference evaporated
        </text>
      </svg>
      <p className="text-sm">{PYGMALION.outliers}</p>
    </Card>
  )
}

// ── Expectancy asymmetry ────────────────────────────────────────────────────

function ExpectancyAsymmetry({ color }: { color: string }) {
  const data = [
    { group: 'High achievers', under: 0.02, over: 0.2 },
    { group: 'Low achievers', under: 0.15, over: 0.4 },
  ]
  const W = 450
  const H = 200
  const padT = 26
  const padB = 50
  const x0 = 58
  const sy = (v: number) => padT + (1 - v / 0.45) * (H - padT - padB)

  return (
    <Card
      title="Overestimates move pupils more than underestimates"
      color={color}
      note="Madon, Jussim & Eccles (1997), 98 teachers and 1,539 pupils, as reported in Jussim & Harber (2005). Figures are approximate slopes relating teacher inaccuracy to later achievement; the review gives them to one decimal place."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Slopes for teacher overestimates and underestimates by prior achievement">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.1, 0.2, 0.3, 0.4].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={W - 24} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {fmt(v, 1)}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = x0 + 100 + i * 170
          return (
            <g key={d.group}>
              <rect x={cx - 42} y={sy(d.under)} width={38} height={sy(0) - sy(d.under)} fill={GREY} rx={2} opacity={0.6} />
              <rect x={cx + 4} y={sy(d.over)} width={38} height={sy(0) - sy(d.over)} fill={GREEN} rx={2} opacity={0.88} />
              <text x={cx - 23} y={sy(d.under) - 5} textAnchor="middle" fontSize={7.6} fill="var(--ink)">
                ~{fmt(d.under, 1)}
              </text>
              <text x={cx + 23} y={sy(d.over) - 5} textAnchor="middle" fontSize={7.6} fill="var(--ink)" fontWeight={700}>
                ~{fmt(d.over, 1)}
              </text>
              <text x={cx} y={H - padB + 17} textAnchor="middle" fontSize={8.5} fill="var(--ink)" fontWeight={600}>
                {d.group}
              </text>
            </g>
          )
        })}
        <line x1={x0} y1={sy(0)} x2={W - 24} y2={sy(0)} stroke="var(--line)" strokeWidth={0.8} />
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          slope
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          grey = teacher underestimates · green = teacher overestimates
        </text>
      </svg>
      <p className="text-sm">{EXPECTATIONS.madon.conclusion}</p>
    </Card>
  )
}

// ── Stereotype threat funnel ────────────────────────────────────────────────

function ThreatFunnel({ color }: { color: string }) {
  const [imputed, setImputed] = useState(false)
  // A schematic funnel built from the reported overall estimate and the small/large subsets.
  const seed = rng(7)
  const pts: { g: number; se: number; fill: boolean }[] = []
  for (let i = 0; i < 47; i++) {
    const se = 0.08 + Math.abs(normal(seed)) * 0.17
    const skew = se > 0.2 ? -0.17 : 0
    pts.push({ g: -0.22 + skew + normal(seed) * se * 1.1, se, fill: false })
  }
  const extra: { g: number; se: number; fill: boolean }[] = []
  for (let i = 0; i < 11; i++) {
    const se = 0.22 + Math.abs(normal(seed)) * 0.14
    extra.push({ g: 0.2 + Math.abs(normal(seed)) * se, se, fill: true })
  }
  const all = imputed ? [...pts, ...extra] : pts

  const W = 450
  const H = 230
  const padT = 22
  const padB = 46
  const x0 = 50
  const x1 = W - 24
  const sx = (g: number) => x0 + ((g + 1.1) / 2.2) * (x1 - x0)
  const sy = (se: number) => padT + (se / 0.5) * (H - padT - padB)
  const est = imputed ? -0.07 : -0.22

  return (
    <Card
      title="A funnel plot, and what trim-and-fill does to it"
      color={color}
      note="Schematic. The 47 points are simulated to match the reported distribution — the overall g = −0.22, the stronger effect in small samples and the near-null in large ones. The 11 imputed points and both estimates are the real figures from Flore & Wicherts (2015)."
    >
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={imputed} onChange={(e) => setImputed(e.target.checked)} />
        Impute the 11 missing effect sizes (trim and fill)
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Funnel plot of stereotype threat effect sizes">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={sx(0)} y1={padT} x2={sx(0)} y2={sy(0.5)} stroke="var(--line)" strokeWidth={1} />
        <path d={`M${sx(est)},${padT} L${sx(est - 1.96 * 0.5)},${sy(0.5)} M${sx(est)},${padT} L${sx(est + 1.96 * 0.5)},${sy(0.5)}`} stroke={GREY} strokeWidth={0.7} strokeDasharray="3 3" fill="none" />
        {all.map((p, i) => (
          <circle key={i} cx={sx(p.g)} cy={sy(p.se)} r={3} fill={p.fill ? RED : BLUE} opacity={p.fill ? 0.9 : 0.55} />
        ))}
        <line x1={sx(est)} y1={padT} x2={sx(est)} y2={sy(0.5)} stroke={imputed ? RED : BLUE} strokeWidth={1.8} />
        <text x={sx(est)} y={padT - 6} textAnchor="middle" fontSize={8.5} fill={imputed ? RED : BLUE} fontWeight={700}>
          g = {fmt(est, 2)}
        </text>
        {[-1, -0.5, 0, 0.5, 1].map((g) => (
          <text key={g} x={sx(g)} y={H - padB + 16} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
            {g}
          </text>
        ))}
        <text x={x0 - 4} y={padT + 4} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
          precise
        </text>
        <text x={x0 - 4} y={sy(0.5)} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
          noisy
        </text>
        <text x={(x0 + x1) / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          effect size (Hedges’s g) — negative favours the stereotype threat hypothesis
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Reported overall" value="g = −0.22" />
        <Stat label="After trim and fill" value="g = −0.07" tone="bad" />
        <Stat label="Large samples only" value="g = −0.13, p = .10" tone="bad" />
        <Stat label="Credibility interval" value="−0.85 to +0.41" />
      </div>
      <p className="text-sm">{THREAT.authorsConclusion}</p>
    </Card>
  )
}

// ── Social loafing ──────────────────────────────────────────────────────────

function LoafingCurve({ color }: { color: string }) {
  const [identifiable, setIdentifiable] = useState(false)
  const [n, setN] = useState(4)

  // Illustration only. Encodes two findings: effort per person falls with group size, and
  // identifiability largely removes the motivation component.
  const effort = (k: number) => (identifiable ? 0.97 : 0.55 + 0.45 / k)
  const W = 450
  const H = 190
  const padT = 24
  const padB = 46
  const x0 = 54
  const x1 = W - 24
  const sx = (k: number) => x0 + ((k - 1) / 7) * (x1 - x0)
  const sy = (v: number) => padT + (1 - v) * (H - padT - padB)

  return (
    <Card
      title="Effort per person, with and without visible contribution"
      color={color}
      note="An illustration of the direction of two robust findings, not a measurement. No published function gives these values; the figures are invented for the demonstration."
    >
      <Slider label="Group size" value={n} min={1} max={8} step={1} onChange={setN} show={`${n} ${n === 1 ? 'person' : 'people'}`} />
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={identifiable} onChange={(e) => setIdentifiable(e.target.checked)} />
        Each person’s contribution is identifiable and assessed
      </label>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Effort per person against group size">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {Math.round(v * 100)}%
            </text>
          </g>
        ))}
        <path
          d={Array.from({ length: 71 }, (_, i) => 1 + i / 10).map((k, i) => `${i ? 'L' : 'M'}${sx(k)},${sy(0.55 + 0.45 / k)}`).join(' ')}
          fill="none"
          stroke={RED}
          strokeWidth={identifiable ? 1 : 2.2}
          opacity={identifiable ? 0.35 : 1}
        />
        <line x1={sx(1)} y1={sy(0.97)} x2={sx(8)} y2={sy(0.97)} stroke={GREEN} strokeWidth={identifiable ? 2.2 : 1} opacity={identifiable ? 1 : 0.35} />
        <circle cx={sx(n)} cy={sy(effort(n))} r={4.5} fill={identifiable ? GREEN : RED} />
        <text x={sx(n)} y={sy(effort(n)) - 9} textAnchor="middle" fontSize={9} fill="var(--ink)" fontWeight={700}>
          {Math.round(effort(n) * 100)}%
        </text>
        {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <text key={k} x={sx(k)} y={H - padB + 16} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
            {k}
          </text>
        ))}
        <text x={(x0 + x1) / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          people sharing one pooled output
        </text>
      </svg>
      <p className="text-sm">
        The shape is the point, not the numbers. Loafing is a motivation loss that depends on the
        pooling of output, and it is largely removed by making each contribution visible — which is
        why the lever in a classroom is assessment design rather than exhortation.
      </p>
    </Card>
  )
}

function KohlerStructure({ color }: { color: string }) {
  const [structure, setStructure] = useState('conjunctive')
  const [info, setInfo] = useState(true)
  const [gap, setGap] = useState(2)

  const gapOk = gap >= 1 && gap <= 3
  const gain = structure === 'conjunctive' && info && gapOk
  const reason = !info
    ? 'No performance information: the weaker member cannot see the standard, so there is nothing to work toward.'
    : structure !== 'conjunctive'
      ? 'The task is not limited by the weakest member, so that member is dispensable — the loafing condition, not the gain condition.'
      : gap < 1
        ? 'The partners are too evenly matched: no discrepancy to close.'
        : gap > 3
          ? 'The gap is too large: the standard is out of reach and the task reads as hopeless.'
          : 'Conjunctive task, visible comparison, a gap the weaker member can plausibly close.'

  return (
    <Card
      title="The three conditions the Köhler gain needs"
      color={color}
      note="Weber & Hertel (2007) name task structure, performance information, physical presence, gender and task type as substantial moderators (g = .60 overall, 17 studies, N = 2,240). The abstract does not give their magnitudes, so this panel shows presence or absence rather than size."
    >
      <Pills
        value={structure}
        label="Task structure"
        options={[
          ['conjunctive', 'Conjunctive — the weakest limits the group'],
          ['additive', 'Additive — contributions are summed'],
          ['disjunctive', 'Disjunctive — the best member decides'],
        ]}
        onChange={setStructure}
      />
      <Slider label="Skill gap between partners (standard deviations)" value={gap} min={0} max={5} step={1} onChange={setGap} show={`${gap} SD`} />
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={info} onChange={(e) => setInfo(e.target.checked)} />
        The weaker member can see how they compare
      </label>
      <div className="flex flex-wrap gap-2">
        <Stat label="Conjunctive" value={structure === 'conjunctive' ? 'yes' : 'no'} tone={structure === 'conjunctive' ? 'good' : 'bad'} />
        <Stat label="Comparison visible" value={info ? 'yes' : 'no'} tone={info ? 'good' : 'bad'} />
        <Stat label="Gap in range" value={gapOk ? 'yes' : 'no'} tone={gapOk ? 'good' : 'bad'} />
        <Stat label="Predicted" value={gain ? 'motivation gain' : 'no gain'} tone={gain ? 'good' : 'bad'} />
      </div>
      <p className="text-sm">{reason}</p>
    </Card>
  )
}

function InterdependenceBars({ color }: { color: string }) {
  const W = 450
  const H = 210
  const padT = 26
  const padB = 56
  const x0 = 54
  const sy = (v: number) => padT + (1 - v / 1.0) * (H - padT - padB)

  return (
    <Card
      title="Cooperative structures against the alternatives"
      color={color}
      note="Hilk (2013), a University of Minnesota dissertation: 1,204 effect sizes from 231 experimental studies, 37,422 college and graduate students. Hedges’s g."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Effect sizes for achievement and peer relationships">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={W - 20} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {fmt(v, 2)}
            </text>
          </g>
        ))}
        {INTERDEPENDENCE.meta.rows.map((r, i) => {
          const cx = x0 + 48 + i * 86
          const isPeer = r.outcome.startsWith('Positive')
          return (
            <g key={i}>
              <rect x={cx - 24} y={sy(r.g)} width={48} height={sy(0) - sy(r.g)} fill={isPeer ? GREEN : BLUE} rx={2} opacity={0.88} />
              <text x={cx} y={sy(r.g) - 5} textAnchor="middle" fontSize={8.5} fill="var(--ink)" fontWeight={700}>
                {fmt(r.g, 2)}
              </text>
              <text x={cx} y={H - padB + 15} textAnchor="middle" fontSize={7} fill="var(--ink)">
                {isPeer ? 'peer rel.' : 'achieve'}
              </text>
              <text x={cx} y={H - padB + 26} textAnchor="middle" fontSize={6.6} fill="var(--ink-soft)">
                vs {r.vs.split(' ')[0]}
              </text>
            </g>
          )
        })}
        <line x1={x0} y1={sy(0)} x2={W - 20} y2={sy(0)} stroke="var(--line)" strokeWidth={0.8} />
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          g
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          the relationship effects are roughly twice the achievement effects
        </text>
      </svg>
      <p className="text-sm">
        The pattern worth noticing is that the peer-relationship effects are about double the
        achievement effects. If cooperative structures are adopted for attainment they are being
        adopted for the smaller of their two reported benefits.
      </p>
    </Card>
  )
}

// ── Variation theory ────────────────────────────────────────────────────────

function VariationGrid({ color }: { color: string }) {
  const [pattern, setPattern] = useState<string>(VARIATION.patterns[0].name)
  const p = VARIATION.patterns.find((x) => x.name === pattern)!
  const W = 450
  const H = 160

  const tri = (cx: number, cy: number, w: number, h: number, skew: number) =>
    `M${cx - w / 2},${cy + h / 2} L${cx + w / 2},${cy + h / 2} L${cx + skew},${cy - h / 2} Z`

  return (
    <Card
      title="Four patterns of variation"
      color={color}
      note="Adapted in the Cambridge Mathematics espresso from Marton & Tsui (2004) and Leung (2013). The illustration here is of triangle area: what varies and what is held still."
    >
      <Pills value={pattern} label="Pattern" options={VARIATION.patterns.map((x) => [x.name, x.name] as [string, string])} onChange={setPattern} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`Illustration of ${p.name}`}>
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {pattern === 'Contrast' && (
          <g>
            <path d={tri(110, 70, 90, 60, 0)} fill={BLUE} opacity={0.3} stroke={BLUE} strokeWidth={1.4} />
            <text x={110} y={126} textAnchor="middle" fontSize={8} fill={GREEN} fontWeight={600}>
              is a triangle
            </text>
            <path d="M258,100 L352,100 L330,40 L282,40 Z" fill={RED} opacity={0.18} stroke={RED} strokeWidth={1.4} />
            <text x={305} y={126} textAnchor="middle" fontSize={8} fill={RED} fontWeight={600}>
              is a trapezium, not a triangle
            </text>
          </g>
        )}
        {pattern === 'Generalisation' && (
          <g>
            {[
              [70, 0],
              [170, 34],
              [270, -38],
              [370, 14],
            ].map(([cx, sk], i) => (
              <path key={i} d={tri(cx, 70, 70, 56, sk)} fill={BLUE} opacity={0.26} stroke={BLUE} strokeWidth={1.3} />
            ))}
            <text x={W / 2} y={126} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              all triangles — appearance varies, the concept does not
            </text>
          </g>
        )}
        {pattern === 'Separation' && (
          <g>
            {[
              [70, 0, 70, 56],
              [170, 40, 112, 35],
              [270, -50, 56, 70],
              [370, 20, 93, 42],
            ].map(([cx, sk, w, h], i) => (
              <path key={i} d={tri(cx, 70, w, h, sk)} fill={BLUE} opacity={0.26} stroke={BLUE} strokeWidth={1.3} />
            ))}
            <text x={W / 2} y={126} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              identical area, every other feature varied — area separated from shape
            </text>
          </g>
        )}
        {pattern === 'Fusion' && (
          <g>
            {[
              [70, 0, 50, 40, 5, 4],
              [170, 30, 100, 40, 10, 4],
              [270, -20, 50, 80, 5, 8],
              [370, 36, 100, 80, 10, 8],
            ].map(([cx, sk, w, h, bb, hh], i) => (
              <g key={i}>
                <path d={tri(cx, 66, w, h, sk)} fill={BLUE} opacity={0.26} stroke={BLUE} strokeWidth={1.3} />
                <text x={cx} y={108} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
                  b {bb}, h {hh} → {(bb * hh) / 2}
                </text>
              </g>
            ))}
            <text x={W / 2} y={128} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              base and height both varying at once, after each was separated in turn
            </text>
          </g>
        )}
      </svg>
      <p className="text-sm">
        <strong>{p.name}.</strong> {p.gloss}. {p.example}
      </p>
    </Card>
  )
}

// ── Einstellung ─────────────────────────────────────────────────────────────

function EinstellungSkill({ color }: { color: string }) {
  const W = 450
  const H = 230
  const padT = 26
  const padB = 50
  const x0 = 58
  const x1 = W - 24
  const sx = (sd: number) => x0 + (sd / 5) * (x1 - x0)
  const sy = (v: number) => padT + (1 - v / 100) * (H - padT - padB)

  const two = EINSTELLUNG.table.stronger
  const one = [...EINSTELLUNG.table.weaker].reverse().map((w) => ({ sd: w.sd, pct: w.one }))
  const oneStrong = EINSTELLUNG.table.stronger.map((s) => ({ sd: s.sd, pct: s.one }))
  const oneAll = [...one, ...oneStrong].sort((a, b) => a.sd - b.sd)

  return (
    <Card
      title="A familiar solution costs three standard deviations of skill"
      color={color}
      note="Table 1, Bilalić, McLeod & Gobet (2010). Percentage finding the shorter mate. The chess rating scale has mean 1500 and SD 200, so skill is measured precisely."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Percent solving against player skill, with and without the familiar solution present">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}%
            </text>
          </g>
        ))}
        <path d={oneAll.map((p, i) => `${i ? 'L' : 'M'}${sx(p.sd)},${sy(p.pct)}`).join(' ')} fill="none" stroke={GREEN} strokeWidth={2.2} />
        {oneAll.map((p) => (
          <circle key={`o${p.sd}`} cx={sx(p.sd)} cy={sy(p.pct)} r={3.5} fill={GREEN} />
        ))}
        <path d={two.map((p, i) => `${i ? 'L' : 'M'}${sx(p.sd)},${sy(p.two)}`).join(' ')} fill="none" stroke={RED} strokeWidth={2.2} />
        {two.map((p) => (
          <circle key={`t${p.sd}`} cx={sx(p.sd)} cy={sy(p.two)} r={3.5} fill={RED} />
        ))}
        {[
          [5, 2],
          [4, 1],
          [3, 0],
        ].map(([a, b]) => (
          <line key={a} x1={sx(a)} y1={sy(two.find((t) => t.sd === a)!.two)} x2={sx(b)} y2={sy(oneAll.find((o) => o.sd === b)!.pct)} stroke={GREY} strokeWidth={0.8} strokeDasharray="2 3" />
        ))}
        <text x={sx(0.15)} y={sy(97)} fontSize={8} fill={GREEN} fontWeight={600}>
          familiar solution removed
        </text>
        <text x={sx(2.95)} y={sy(42)} textAnchor="end" fontSize={8} fill={RED} fontWeight={600}>
          familiar solution present
        </text>
        {[0, 1, 2, 3, 4, 5].map((sd) => (
          <text key={sd} x={sx(sd)} y={H - padB + 16} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
            +{sd}
          </text>
        ))}
        <text x={(x0 + x1) / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          player skill, standard deviations above the average — dotted lines join equivalent performance
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Candidate Masters, 2-solution" value="0%" tone="bad" />
        <Stat label="Candidate Masters, 1-solution" value="100%" tone="good" />
        <Stat label="Equivalent skill cost" value="≈3 SD" tone="bad" />
      </div>
    </Card>
  )
}

// ── Regression to the mean ──────────────────────────────────────────────────

function RtmScatter({ color }: { color: string }) {
  const [reliability, setReliability] = useState(0.7)
  const [cut, setCut] = useState(25)

  const seed = rng(11)
  const n = 260
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const t = normal(seed)
    const e = Math.sqrt(1 - reliability)
    pts.push([t * Math.sqrt(reliability) + normal(seed) * e, t * Math.sqrt(reliability) + normal(seed) * e])
  }
  const scaled = pts.map(([a, b]) => [50 + a * 15, 50 + b * 15] as [number, number])
  const sorted = [...scaled].sort((a, b) => a[0] - b[0])
  const k = Math.max(1, Math.round((cut / 100) * n))
  const picked = new Set(sorted.slice(0, k).map((p) => p.join(',')))
  const m1 = sorted.slice(0, k).reduce((s, p) => s + p[0], 0) / k
  const m2 = sorted.slice(0, k).reduce((s, p) => s + p[1], 0) / k

  const W = 450
  const H = 250
  const pad = 44
  const s = (v: number) => pad + ((v - 10) / 80) * (W - pad - 24)
  const sv = (v: number) => H - pad - ((v - 10) / 80) * (H - pad - 24)

  return (
    <Card
      title="Pick the bottom group, test them again"
      color={color}
      note="Simulated: two measurements of one unchanging quantity, differing only by measurement error. No intervention happens between them. Move the sliders to see how much 'improvement' appears."
    >
      <Slider label="Reliability of the test" value={reliability} min={0.3} max={0.98} step={0.02} onChange={setReliability} show={fmt(reliability, 2)} />
      <Slider label="Select the lowest-scoring" value={cut} min={5} max={50} step={5} onChange={setCut} show={`${cut}%`} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Scatter of first against second measurement">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={s(10)} y1={sv(10)} x2={s(90)} y2={sv(90)} stroke="var(--line)" strokeWidth={1} strokeDasharray="4 4" />
        <text x={s(86)} y={sv(88)} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
          line of equality
        </text>
        {scaled.map(([a, b], i) => {
          const on = picked.has(`${a},${b}`)
          return <circle key={i} cx={s(a)} cy={sv(b)} r={on ? 2.8 : 2} fill={on ? RED : GREY} opacity={on ? 0.85 : 0.3} />
        })}
        <line x1={s(m1)} y1={sv(10)} x2={s(m1)} y2={sv(90)} stroke={RED} strokeWidth={1.2} />
        <line x1={s(10)} y1={sv(m2)} x2={s(90)} y2={sv(m2)} stroke={GREEN} strokeWidth={1.2} />
        <text x={s(m1) + 4} y={sv(86)} fontSize={8} fill={RED} fontWeight={600}>
          {fmt(m1, 1)}
        </text>
        <text x={s(12)} y={sv(m2) - 5} fontSize={8} fill={GREEN} fontWeight={600}>
          {fmt(m2, 1)}
        </text>
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
          first measurement
        </text>
        <text x={14} y={20} fontSize={8} fill="var(--ink-soft)">
          second measurement
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Selected group, first test" value={fmt(m1, 1)} />
        <Stat label="Same group, second test" value={fmt(m2, 1)} />
        <Stat label="Apparent gain" value={`+${fmt(m2 - m1, 1)}`} tone="bad" />
        <Stat label="Actual change" value="0" />
      </div>
    </Card>
  )
}

function RtmBands({ color }: { color: string }) {
  const [which, setWhich] = useState('bp')
  const rows = which === 'bp' ? RTM.hypertension.rows.map((r) => ({ band: r.band, fall: r.fall, label: 'mmHg' })) : RTM.pulse.map((r) => ({ band: r.band, fall: r.fall, label: 'b/min' }))
  const W = 450
  const H = 190
  const padT = 26
  const padB = 50
  const x0 = 72
  const x1 = W - 40
  const max = 10
  const sx = (v: number) => x0 + (Math.max(0, v) / max) * (x1 - x0)

  return (
    <Card
      title="The worse they start, the more they improve — untreated"
      color={color}
      note="Both tables from Martin Bland's regression-to-the-mean talk. The blood-pressure figures are the placebo group of the Australian trial in mild hypertension (Reader et al., 1980); the pulse figures are two observers measuring the same 185 students."
    >
      <Pills
        value={which}
        label="Data"
        options={[
          ['bp', 'Diastolic BP, placebo group'],
          ['pulse', 'Pulse, two observers'],
        ]}
        onChange={setWhich}
      />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Mean fall by starting band">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={x0} y1={padT - 6} x2={x0} y2={H - padB + 8} stroke="var(--line)" strokeWidth={0.8} />
        {rows.map((r, i) => {
          const cy = padT + 16 + i * 36
          return (
            <g key={r.band}>
              <text x={x0 - 8} y={cy + 4} textAnchor="end" fontSize={8} fill="var(--ink)">
                {r.band}
              </text>
              <rect x={x0} y={cy - 10} width={Math.max(1, sx(r.fall) - x0)} height={20} rx={3} fill={r.fall > 0 ? RED : GREEN} opacity={0.85} />
              <text x={sx(r.fall) + 6} y={cy + 4} fontSize={8.5} fill="var(--ink)" fontWeight={700}>
                {r.fall > 0 ? '−' : '+'}
                {fmt(Math.abs(r.fall), 1)}
              </text>
            </g>
          )
        })}
        <text x={14} y={18} fontSize={8} fill="var(--ink-soft)">
          starting band
        </text>
        <text x={W / 2} y={H - 12} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          mean change on remeasurement ({rows[0].label}) — nothing was done to anyone
        </text>
      </svg>
      <p className="text-sm">{which === 'bp' ? RTM.hypertension.moral : 'Two observers, one pulse, the same students. The highest band falls by nearly ten beats a minute between the two readings. There is no treatment and no time for change: the quantity did not move, only the error did.'}</p>
    </Card>
  )
}
