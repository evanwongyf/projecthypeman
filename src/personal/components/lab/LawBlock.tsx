import { useEffect, useMemo, useRef, useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt, normal, rng, soft } from './kit'
import {
  ATLANTA,
  AUSTRIA,
  DK_AUTHORS_CAVEAT,
  DK_GRADING,
  DK_STUDIES,
  DK_TRAINING,
  IOED_DEVICES,
  IOED_DOMAINS,
  IOED_PHASES,
  ROTTEN,
  WAIS5,
} from '../../lib/teaching/laws'

// Labs for six teaching laws. A lab that plots published data says whose; a lab that plots a
// model says it is a model and names the assumption it rests on.

type LawBlockType = Extract<Block, { t: 'law-lab' }>

export default function LawBlock({ block, color }: { block: LawBlockType; color: string }) {
  switch (block.viz) {
    case 'goodhart-sim':
      return <GoodhartSim color={color} />
    case 'goodhart-cases':
      return <GoodhartCases color={color} />
    case 'slodr-scatter':
      return <SlodrScatter color={color} />
    case 'flynn-timeline':
      return <FlynnTimeline color={color} />
    case 'dk-plot':
      return <DkPlot color={color} />
    case 'dk-noise':
      return <DkNoise color={color} />
    case 'ioed-phases':
      return <IoedPhases color={color} />
    case 'hypercorrection-curve':
      return <HyperCurve color={color} />
  }
}

const BLUE = '#3b6fd8'
const RED = '#c0392b'
const GREEN = '#2f9e6e'
const GREY = '#6b6b66'

// ── Goodhart: a proxy under pressure ─────────────────────────────────────────
// A declared toy model. Quality q and gaming x both raise the measured score; only q raises
// real learning. Effort is finite, and gaming is cheaper per point as the target gets closer.

function GoodhartSim({ color }: { color: string }) {
  const [pressure, setPressure] = useState(0.6)
  const [rounds, setRounds] = useState(12)
  const [playing, setPlaying] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    if (!playing) return
    const tick = () => {
      setRounds((r) => {
        if (r >= 12) {
          setPlaying(false)
          return 12
        }
        return r + 0.08
      })
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [playing])

  // Each round, a fixed effort budget of 1 is split between teaching and gaming. The share
  // that goes to gaming grows with the pressure and with how much of the gap is left.
  const series = useMemo(() => {
    const out: { r: number; real: number; measured: number; gaming: number }[] = []
    let real = 40
    for (let r = 0; r <= 12; r += 0.5) {
      const gamingShare = pressure * (1 - Math.exp(-0.35 * r))
      const teachShare = 1 - gamingShare
      if (r > 0) real += 2.4 * teachShare
      const measured = real + gamingShare * 34
      out.push({ r, real, measured, gaming: gamingShare })
    }
    return out
  }, [pressure])

  const at = (r: number) => series[Math.min(series.length - 1, Math.max(0, Math.round(r * 2)))]
  const now = at(rounds)

  const W = 420
  const H = 190
  const sx = (r: number) => 46 + (r / 12) * (W - 70)
  const sy = (v: number) => H - 34 - ((v - 35) / 62) * (H - 58)
  const path = (k: 'real' | 'measured') => series.filter((p) => p.r <= rounds).map((p, i) => `${i ? 'L' : 'M'}${sx(p.r).toFixed(1)} ${sy(p[k]).toFixed(1)}`).join(' ')

  return (
    <Card
      title="What a target does to the thing it stands for"
      color={color}
      note="A model, not data: effort is one unit a round, split between teaching and raising the score by other means, and the second share grows with the pressure. It is here to make the mechanism visible. The measured numbers that follow in this guide are real."
    >
      <div className="flex flex-wrap items-end gap-3">
        <Slider label="Pressure on the target" value={pressure} min={0} max={1} step={0.05} onChange={(v) => { setPressure(v); setRounds(0); setPlaying(false) }} show={pressure === 0 ? 'none' : pressure < 0.35 ? 'light' : pressure < 0.7 ? 'heavy' : 'extreme'} />
        <button
          type="button"
          onClick={() => { if (rounds >= 12) setRounds(0); setPlaying(!playing) }}
          className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
          style={{ borderColor: 'var(--line)', background: playing ? 'var(--ink)' : 'var(--surface)', color: playing ? 'var(--surface)' : 'var(--ink)' }}
        >
          {playing ? 'Pause' : 'Run the years'}
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Measured score rising away from real learning as pressure on the target increases">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[40, 60, 80, 95].map((v) => (
          <g key={v}>
            <line x1={46} y1={sy(v)} x2={W - 18} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={40} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        <path d={path('measured')} fill="none" stroke={RED} strokeWidth={2.4} />
        <path d={path('real')} fill="none" stroke={GREEN} strokeWidth={2.4} strokeDasharray="6 3" />
        <circle cx={sx(rounds)} cy={sy(now.measured)} r={4} fill={RED} />
        <circle cx={sx(rounds)} cy={sy(now.real)} r={4} fill={GREEN} />
        <text x={46} y={H - 10} fontSize={9} fill="var(--ink-soft)">years under the target →</text>
        <g fontSize={9}>
          <rect x={52} y={22} width={9} height={3} fill={RED} />
          <text x={65} y={26} fill="var(--ink)">the measure</text>
          <rect x={52} y={34} width={9} height={3} fill={GREEN} />
          <text x={65} y={38} fill="var(--ink)">what the measure was for</text>
        </g>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Reported score" value={fmt(now.measured, 1)} tone={RED} />
        <Stat label="Actual learning" value={fmt(now.real, 1)} tone={GREEN} />
        <Stat label="Gap" value={`${fmt(now.measured - now.real, 1)} points`} />
        <Stat label="Effort spent on the number" value={`${(now.gaming * 100).toFixed(0)}%`} />
      </div>
      <p className="text-sm leading-relaxed">
        {pressure === 0
          ? 'With no pressure the two lines are the same line. The measure is a measure.'
          : now.measured - now.real < 4
            ? 'Early on the two lines are close, and the number looks like good news. This is the stage at which the policy gets praised.'
            : 'The reported score has pulled away from the thing it was supposed to track, and the gap widens every year. Nobody had to lie for this to happen: effort simply went where it paid.'}
      </p>
    </Card>
  )
}

// ── The two laws, with the evidence beside each ──────────────────────────────

function GoodhartCases({ color }: { color: string }) {
  const [open, setOpen] = useState('chicago')
  const cases = [
    {
      id: 'chicago',
      name: 'Chicago, 1993–1999',
      measure: 'Percentage of pupils at national norms on the ITBS reading test, used to put schools on probation',
      distortion: `Jacob & Levitt detected outright answer-sheet alteration in ${ROTTEN.prevalenceLo}–${ROTTEN.prevalenceHi}% of elementary classrooms a year, calling it a lower bound.`,
      proof: `Over ${ROTTEN.retested} classrooms were retested a few weeks later under conditions that precluded cheating. The classrooms flagged as most likely to have cheated had made gains nearly twice the district average; on the retest those excess gains disappeared entirely. Classrooms flagged as good teachers kept theirs.`,
      incentive: `Cheating responded to incentives exactly where the pressure fell. A classroom one standard deviation below the mean became ${ROTTEN.probationEffectPp} percentage points more likely to cheat when the probation policy arrived and ${ROTTEN.socialPromotionEffectPp} points more likely when social promotion ended — against a baseline rate of ${ROTTEN.strictBaseline}%. Classrooms a standard deviation above the mean did not change at all.`,
    },
    {
      id: 'atlanta',
      name: `Atlanta, ${ATLANTA.year}`,
      measure: 'CRCT scores, tied to bonuses, job security and the district\u2019s national reputation',
      distortion: `A Georgia Bureau of Investigation report found cheating at ${ATLANTA.schoolsCheating} of ${ATLANTA.schoolsInvestigated} schools investigated and implicated ${ATLANTA.educatorsImplicated} educators in changing pupils\u2019 answers.`,
      proof: `${ATLANTA.indicted} were indicted; of the ${ATLANTA.triedCount} who went to trial, ${ATLANTA.convicted} were convicted of racketeering in ${ATLANTA.verdict}. Teachers who confessed cited the pressure to hit targets.`,
      incentive: `Before it broke, Atlanta was the success story. Between ${ATLANTA.naepFrom} and ${ATLANTA.naepTo} its eighth-graders\u2019 NAEP reading score rose ${ATLANTA.naepGain} points, the largest gain of any urban district, and its superintendent was named Superintendent of the Year in ${ATLANTA.year}.`,
    },
  ]
  const c = cases.find((x) => x.id === open) ?? cases[0]
  return (
    <Card title="Two measures, two collapses" color={color} note="Chicago figures from Jacob & Levitt (2003), Quarterly Journal of Economics. Atlanta figures from the Georgia Bureau of Investigation report of July 2011 and the 2014–15 trial.">
      <Pills value={open} options={cases.map((x) => [x.id, x.name] as [string, string])} onChange={setOpen} label="Case" />
      <div className="flex flex-col gap-2">
        {([['The measure', c.measure], ['What happened to it', c.distortion], ['How we know', c.proof], ['The incentive test', c.incentive]] as [string, string][]).map(([k, v]) => (
          <div key={k}>
            <p className="eyebrow">{k}</p>
            <p className="text-sm leading-relaxed">{v}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}

// ── SLODR: a correlation that shrinks as ability rises ───────────────────────

function SlodrScatter({ color }: { color: string }) {
  const [group, setGroup] = useState(100)
  // A model with the shape the law claims: the correlation between two subtests falls as the
  // group's mean ability rises. The slope is set to the one Blum & Holling describe in words
  // — a markedly weaker correlation in higher-ability groups — not to a published coefficient.
  const r = Math.max(0.1, 0.52 - (group - 85) * 0.0075)
  const pts = useMemo(() => {
    const rand = rng(7)
    const g = () => normal(rand)
    const out: [number, number][] = []
    for (let i = 0; i < 160; i++) {
      const a = g()
      const b = r * a + Math.sqrt(1 - r * r) * g()
      out.push([a, b])
    }
    return out
  }, [r])

  const S = 170
  const sc = (v: number) => S / 2 + v * (S / 6.4)
  return (
    <Card
      title="Does g hold the abilities together just as tightly all the way up?"
      color={color}
      note={`A model of the claim, with the correlation falling as the group's mean rises; the point is the shape, not the coefficient. The real figures are in the text: Blum and Holling's meta-analysis supports the differentiation hypothesis, and the Austrian standardisation data (n = ${AUSTRIA.n}) show the positive manifold weakening from R² = ${AUSTRIA.manifoldFrom} to ${AUSTRIA.manifoldTo} across ${AUSTRIA.from}–${AUSTRIA.to}, a change that was not statistically significant.`}
    >
      <Slider label="Mean IQ of the group being looked at" value={group} min={80} max={130} step={1} onChange={setGroup} show={String(group)} />
      <div className="flex flex-wrap items-start gap-3">
        <svg viewBox={`-26 -10 ${S + 40} ${S + 36}`} width={S + 60} className="max-w-full" role="img" aria-label="Scatter of two subtest scores within one ability group">
          <rect x={-26} y={-10} width={S + 40} height={S + 36} fill="var(--paper-2)" rx={6} />
          <line x1={0} y1={S} x2={S} y2={S} stroke="var(--ink)" strokeWidth={1} />
          <line x1={0} y1={0} x2={0} y2={S} stroke="var(--ink)" strokeWidth={1} />
          {pts.map(([a, b], i) => (
            <circle key={i} cx={sc(a)} cy={S - sc(b)} r={2.4} fill={color} opacity={0.55} />
          ))}
          <line x1={sc(-3)} y1={S - sc(-3 * r)} x2={sc(3)} y2={S - sc(3 * r)} stroke={RED} strokeWidth={2} />
          <text x={-14} y={S / 2} fontSize={9} fill="var(--ink-soft)" textAnchor="middle" transform={`rotate(-90 -14 ${S / 2})`}>reasoning subtest</text>
          <text x={S / 2} y={S + 20} fontSize={9} fill="var(--ink-soft)" textAnchor="middle">vocabulary subtest</text>
        </svg>
        <div className="flex flex-col gap-2">
          <Stat label="Correlation between the two subtests" value={`r = ${fmt(r, 2)}`} tone={r < 0.3 ? RED : undefined} />
          <Stat label="Shared variance" value={`${(r * r * 100).toFixed(0)}%`} />
          <Stat label="Group" value={group < 95 ? 'lower ability' : group < 115 ? 'average' : 'higher ability'} />
        </div>
      </div>
      <p className="text-sm leading-relaxed">
        {group < 95
          ? 'In a lower-ability group the subtests move together. Knowing one score tells you a lot about the other, and a single general number describes the person reasonably well.'
          : group < 115
            ? 'Around the average the cloud is already looser. A single number is still useful but it is hiding more.'
            : 'High in the range the cloud has almost no tilt left. These pupils have profiles, not levels — and a class ranked on one general score will be ranked wrongly for most of what you actually teach.'}
      </p>
    </Card>
  )
}

// ── The Flynn effect ─────────────────────────────────────────────────────────

function FlynnTimeline({ color }: { color: string }) {
  const [year, setYear] = useState(2024)
  const [playing, setPlaying] = useState(false)
  const raf = useRef(0)
  useEffect(() => {
    if (!playing) return
    const tick = () => {
      setYear((y) => {
        if (y >= 2024) {
          setPlaying(false)
          return 2024
        }
        return y + 0.6
      })
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [playing])

  // A schematic of the shape every national dataset shows: a long climb at roughly three
  // points a decade, then a turning point and a flattening or fall. The anchors that are
  // real are marked on the chart and named in the note.
  const curve = (y: number) => {
    const rise = (Math.min(y, 1995) - 1930) * 0.3
    const after = y > 1995 ? -(y - 1995) * 0.08 : 0
    return 70 + rise + after
  }

  const W = 450
  const H = 200
  const sx = (y: number) => 44 + ((y - 1930) / 94) * (W - 66)
  const sy = (v: number) => H - 32 - ((v - 66) / 30) * (H - 56)
  const pts: string[] = []
  for (let y = 1930; y <= year; y += 1) pts.push(`${pts.length ? 'L' : 'M'}${sx(y).toFixed(1)} ${sy(curve(y)).toFixed(1)}`)

  return (
    <Card
      title="A century of rising scores, and then not"
      color={color}
      note={`The curve is schematic — it draws the shape, at the roughly three points a decade the literature reports, with a turning point in the 1990s. The marked anchors are real: Bratsberg & Rogeberg recovered the rise, the turn and the decline from within-family variation in Norwegian conscripts born 1962–1991, and the WAIS-5 standardisation found a gain of ${WAIS5.observed} points where ${WAIS5.expectedPerDecade} were expected.`}
    >
      <button
        type="button"
        onClick={() => { if (year >= 2024) setYear(1930); setPlaying(!playing) }}
        className="w-fit rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
        style={{ borderColor: 'var(--line)', background: playing ? 'var(--ink)' : 'var(--surface)', color: playing ? 'var(--surface)' : 'var(--ink)' }}
      >
        {playing ? 'Pause' : 'Run the century'}
      </button>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Mean IQ on a fixed test rising through the twentieth century and turning down in the 1990s">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[70, 80, 90].map((v) => (
          <g key={v}>
            <line x1={44} y1={sy(v)} x2={W - 18} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={38} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        {[1930, 1960, 1990, 2020].map((y) => (
          <text key={y} x={sx(y)} y={H - 14} fontSize={9} textAnchor="middle" fill="var(--ink-soft)">{y}</text>
        ))}
        <path d={pts.join(' ')} fill="none" stroke={color} strokeWidth={2.6} />
        {year >= 1995 && <line x1={sx(1995)} y1={22} x2={sx(1995)} y2={H - 32} stroke={RED} strokeWidth={1} strokeDasharray="3 4" />}
        {year >= 1995 && <text x={sx(1995) + 4} y={30} fontSize={9} fill={RED} fontWeight="bold">turning point</text>}
        <circle cx={sx(year)} cy={sy(curve(year))} r={4.5} fill={RED} />
        <text x={44} y={16} fontSize={9} fill="var(--ink-soft)">score on a test standardised in 1930 →</text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Birth year reaching the test" value={String(Math.round(year))} />
        <Stat label="Score on the 1930 norms" value={fmt(curve(year), 1)} />
        <Stat label="Direction" value={year < 1995 ? 'rising' : 'falling'} tone={year < 1995 ? GREEN : RED} />
      </div>
      <p className="text-sm leading-relaxed">
        {year < 1960
          ? 'The early climb. Nobody noticed it, because every test was renormed as it went and the average was always put back to 100.'
          : year < 1995
            ? 'The gains are large enough that a person of exactly average ability would be scored well above average against norms from their grandparents\u2019 generation. This is why norms expire.'
            : 'After the turn the gains stop and in several countries reverse. The Norwegian data make the crucial point: the decline shows up BETWEEN BROTHERS, which rules out any explanation that works through who is having children.'}
      </p>
    </Card>
  )
}

// ── Dunning–Kruger: the actual published data ────────────────────────────────

function DkPlot({ color }: { color: string }) {
  const [id, setId] = useState('logic')
  const s = DK_STUDIES.find((x) => x.id === id) ?? DK_STUDIES[1]
  const W = 420
  const H = 228
  const sy = (v: number) => H - 42 - (v / 100) * (H - 92)
  const bars: { label: string; actual: number; ability: number; test: number | null }[] = [
    { label: 'Bottom quartile', actual: s.bottomActual, ability: s.bottomAbility, test: s.bottomTest },
  ]
  if (s.topActual != null && s.topAbility != null) bars.push({ label: 'Top quartile', actual: s.topActual, ability: s.topAbility, test: s.topTest })

  return (
    <Card
      title="What Kruger and Dunning actually measured"
      color={color}
      note="Percentile figures taken from the Results sections of Kruger & Dunning (1999), Journal of Personality and Social Psychology 77(6), 1121–1134. The paper reports means for the whole sample and for the bottom and top quartiles; those are what is drawn."
    >
      <Pills value={id} options={DK_STUDIES.map((x) => [x.id, x.label] as [string, string])} onChange={setId} label="Study" />
      <p className="text-sm leading-relaxed">{s.domain}, n = {s.n}.</p>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Actual percentile against estimated percentile for the bottom and top quartiles">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={44} y1={sy(v)} x2={W - 16} y2={sy(v)} stroke="var(--line)" strokeWidth={v === 50 ? 1.2 : 0.6} strokeDasharray={v === 50 ? '4 3' : undefined} />
            <text x={38} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        {bars.map((b, gi) => {
          const items: [string, number, string][] = [['actual', b.actual, GREY], ['thought: ability', b.ability, color]]
          if (b.test != null) items.push(['thought: this test', b.test, BLUE])
          const x0 = 70 + gi * 180
          return (
            <g key={b.label}>
              {items.map(([lab, v, c], i) => (
                <g key={lab}>
                  <rect x={x0 + i * 34} y={sy(v)} width={26} height={sy(0) - sy(v)} fill={c} rx={2} />
                  <text x={x0 + i * 34 + 13} y={sy(v) - 4} fontSize={9} textAnchor="middle" fill="var(--ink)" fontWeight="bold">{v}</text>
                </g>
              ))}
              <text x={x0 + 46} y={H - 22} fontSize={9.5} textAnchor="middle" fill="var(--ink)" fontWeight="bold">{b.label}</text>
            </g>
          )
        })}
        <g fontSize={9}>
          <rect x={18} y={14} width={9} height={3} fill={GREY} /><text x={31} y={18} fill="var(--ink)">actual percentile</text>
          <rect x={132} y={14} width={9} height={3} fill={color} /><text x={145} y={18} fill="var(--ink)">thought: my ability</text>
          <rect x={256} y={14} width={9} height={3} fill={BLUE} /><text x={269} y={18} fill="var(--ink)">thought: this test</text>
        </g>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Bottom quartile gap" value={`${s.bottomAbility - s.bottomActual} points`} tone={RED} />
        {s.topActual != null && s.topAbility != null && <Stat label="Top quartile gap" value={`${s.topAbility - s.topActual} points`} tone={BLUE} />}
        {s.raw && <Stat label="Raw score, thought vs real" value={`${s.raw.perceived} vs ${s.raw.actual} of ${s.raw.outOf}`} />}
      </div>
      <p className="text-sm leading-relaxed">{s.note}</p>
      <div className="flex flex-wrap gap-2">
        <Stat label="Bottom quartile, averaged over the four studies" value={`+${DK_AUTHORS_CAVEAT.bottomOverestimateBy} points`} tone={RED} />
        <Stat label="Everyone else" value={`+${DK_AUTHORS_CAVEAT.otherQuartilesOverestimateBy} points`} />
        <Stat label="Judging OTHER people (grammar)" value={`r = ${DK_GRADING.bottomR} bottom vs ${DK_GRADING.topR} top`} />
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        The authors are explicit that the bottom quartile accounts for the bulk of the above-average effect, and that the {DK_AUTHORS_CAVEAT.otherQuartilesOverestimateBy}-point overestimate in the other three quartiles is a fact their metacognitive account cannot explain.
      </p>
      <p className="text-sm leading-relaxed">
        The half of the finding that gets dropped is the right-hand pair. The top quartile <em>under</em>rated itself in every study that reported it. A theory of incompetence does not explain that; the authors explain it with a false-consensus argument — good performers assume everyone else found it easy too.
      </p>
    </Card>
  )
}

// ── Dunning–Kruger: the same picture out of pure noise ───────────────────────

function DkNoise({ color }: { color: string }) {
  const [rho, setRho] = useState(0)
  const [seed, setSeed] = useState(3)
  const quartiles = useMemo(() => {
    const rand = rng(seed)
    const g = () => normal(rand)
    const rows: { skill: number; est: number }[] = []
    for (let i = 0; i < 600; i++) {
      const a = g()
      const b = rho * a + Math.sqrt(1 - rho * rho) * g()
      rows.push({ skill: a, est: b })
    }
    // Convert to percentiles, then average within quartiles of actual skill.
    const bySkill = [...rows].sort((x, y) => x.skill - y.skill)
    bySkill.forEach((r, i) => { r.skill = ((i + 0.5) / rows.length) * 100 })
    const byEst = [...rows].sort((x, y) => x.est - y.est)
    byEst.forEach((r, i) => { r.est = ((i + 0.5) / rows.length) * 100 })
    const out: { actual: number; est: number }[] = []
    for (let q = 0; q < 4; q++) {
      const slice = bySkill.slice(q * 150, q * 150 + 150)
      out.push({
        actual: slice.reduce((a, b) => a + b.skill, 0) / slice.length,
        est: slice.reduce((a, b) => a + b.est, 0) / slice.length,
      })
    }
    return out
  }, [rho, seed])

  const W = 400
  const H = 190
  const sx = (q: number) => 58 + q * ((W - 90) / 3)
  const sy = (v: number) => H - 34 - (v / 100) * (H - 58)
  const line = (k: 'actual' | 'est') => quartiles.map((p, i) => `${i ? 'L' : 'M'}${sx(i).toFixed(1)} ${sy(p[k]).toFixed(1)}`).join(' ')

  return (
    <Card
      title="The same X, drawn from numbers that know nothing"
      color={color}
      note="This is the objection Nuhfer and colleagues raised in Numeracy (2016, 2017) and Gignac and Zajenkowski pressed in Intelligence (2020): random-number simulations reproduce the classic graph, so the graph on its own cannot be the evidence. The data here are generated in your browser from a normal distribution — no person was involved."
    >
      <Slider label="True link between skill and self-estimate" value={rho} min={0} max={0.9} step={0.05} onChange={setRho} show={`r = ${fmt(rho, 2)}`} />
      <button type="button" onClick={() => setSeed(seed + 1)} className="w-fit rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
        New random sample
      </button>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Average self-estimate and actual score by quartile, generated from random numbers">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={50} y1={sy(v)} x2={W - 14} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={44} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        <path d={line('actual')} fill="none" stroke={GREY} strokeWidth={2.4} />
        <path d={line('est')} fill="none" stroke={color} strokeWidth={2.4} />
        {quartiles.map((p, i) => (
          <g key={i}>
            <circle cx={sx(i)} cy={sy(p.actual)} r={3.5} fill={GREY} />
            <circle cx={sx(i)} cy={sy(p.est)} r={3.5} fill={color} />
            <text x={sx(i)} y={H - 14} fontSize={9} textAnchor="middle" fill="var(--ink-soft)">{['bottom', '2nd', '3rd', 'top'][i]}</text>
          </g>
        ))}
        <g fontSize={9}>
          <rect x={W - 128} y={12} width={9} height={3} fill={GREY} /><text x={W - 115} y={16} fill="var(--ink)">actual score</text>
          <rect x={W - 128} y={24} width={9} height={3} fill={color} /><text x={W - 115} y={28} fill="var(--ink)">self-estimate</text>
        </g>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Bottom quartile overestimates by" value={`${(quartiles[0].est - quartiles[0].actual).toFixed(0)} points`} tone={RED} />
        <Stat label="Top quartile underestimates by" value={`${(quartiles[3].actual - quartiles[3].est).toFixed(0)} points`} tone={BLUE} />
      </div>
      <p className="text-sm leading-relaxed">
        {rho === 0
          ? 'With no relationship at all between skill and self-estimate, the crossing X still appears, because the people at the bottom of a noisy measure can only be wrong upwards. This is regression to the mean drawing a picture.'
          : rho > 0.6
            ? 'Even with a strong true relationship the X survives. What this shows is that the graph is compatible with almost any underlying truth — it cannot distinguish between them.'
            : 'A weak true relationship and the picture is already indistinguishable from the published one.'}
      </p>
      <p className="text-sm leading-relaxed">
        That does not settle it. Kruger and Dunning anticipated the regression objection and built Study 4 against it: they <em>trained</em> half the sample, after the test. Training moved the bottom quartile’s self-estimates from the 51st to the 32nd percentile and their estimated raw score from {DK_TRAINING.pre.raw} to {DK_TRAINING.post.raw} of 10, while the untrained bottom quartile did not shift. Regression to the mean predicts no such change.
      </p>
    </Card>
  )
}

// ── Illusion of explanatory depth ────────────────────────────────────────────

function IoedPhases({ color }: { color: string }) {
  const [phase, setPhase] = useState(0)
  const [device, setDevice] = useState(0)
  const [rating, setRating] = useState(5)
  const [log, setLog] = useState<number[]>([])

  const record = () => {
    setLog((l) => [...l.slice(0, phase), rating])
    setPhase((p) => Math.min(IOED_PHASES.length - 1, p + 1))
  }
  const reset = () => { setPhase(0); setLog([]); setRating(5); setDevice((d) => (d + 1) % IOED_DEVICES.length) }

  const p = IOED_PHASES[phase]
  const W = 400
  const H = 120
  const sx = (i: number) => 54 + i * ((W - 80) / 4)
  const sy = (v: number) => H - 26 - ((v - 1) / 6) * (H - 48)

  return (
    <Card
      title="Run the procedure on yourself"
      color={color}
      note="The five phases are the procedure from Rozenblit & Keil (2002), Cognitive Science 26(5), 521–562. The ratings plotted are your own — the paper's own means are not reproduced here, because they could not be read from the primary source. What the paper reports is the direction: the rating falls, and it falls most at the point where you try to produce the explanation."
    >
      <p className="text-sm leading-relaxed">
        Your device is <strong>{IOED_DEVICES[device]}</strong>.
      </p>
      <div>
        <p className="eyebrow">{`Phase ${phase + 1} of 5 — ${p.name}`}</p>
        <p className="text-sm leading-relaxed">{p.body}</p>
      </div>
      <Slider label="How well do you understand it?" value={rating} min={1} max={7} step={1} onChange={setRating} show={`${rating} / 7`} />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={record} disabled={phase === IOED_PHASES.length - 1 && log.length > phase} className="rounded-full border px-3 py-1 text-xs font-bold disabled:opacity-40 pointer-coarse:min-h-10" style={{ borderColor: 'var(--line)', background: 'var(--ink)', color: 'var(--surface)' }}>
          Record and go on
        </button>
        <button type="button" onClick={reset} className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
          Start again with another device
        </button>
      </div>

      {log.length > 0 && (
        <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Your self-rated understanding across the five phases">
          <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
          {[1, 4, 7].map((v) => (
            <g key={v}>
              <line x1={50} y1={sy(v)} x2={W - 14} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
              <text x={44} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
            </g>
          ))}
          <path d={log.map((v, i) => `${i ? 'L' : 'M'}${sx(i)} ${sy(v)}`).join(' ')} fill="none" stroke={color} strokeWidth={2.4} />
          {log.map((v, i) => (
            <g key={i}>
              <circle cx={sx(i)} cy={sy(v)} r={4} fill={color} />
              <text x={sx(i)} y={H - 8} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">{IOED_PHASES[i].id}</text>
            </g>
          ))}
        </svg>
      )}
      {log.length >= 2 && (
        <div className="flex flex-wrap gap-2">
          <Stat label="First rating" value={`${log[0]} / 7`} />
          <Stat label="Latest" value={`${log[log.length - 1]} / 7`} tone={log[log.length - 1] < log[0] ? RED : undefined} />
          <Stat label="Change" value={`${log[log.length - 1] - log[0] > 0 ? '+' : ''}${log[log.length - 1] - log[0]}`} />
        </div>
      )}
      <div>
        <p className="eyebrow">Where the illusion lives</p>
        <div className="flex flex-wrap gap-1.5">
          {IOED_DOMAINS.map((d) => (
            <span key={d.name} className="rounded-full border px-2.5 py-1 text-xs" style={{ borderColor: 'var(--line)', background: d.illusion === 'large' ? `color-mix(in srgb, ${RED} 18%, var(--surface))` : 'var(--paper-2)' }}>
              <strong>{d.name}</strong> · {d.kind}
            </span>
          ))}
        </div>
        <p className="mt-1 text-xs leading-relaxed" style={soft}>
          Studies 7–10 compared these. The illusion is specific to explanatory knowledge: people are well calibrated about facts, procedures and stories, and badly calibrated about mechanisms.
        </p>
      </div>
    </Card>
  )
}

// ── Hypercorrection ──────────────────────────────────────────────────────────

function HyperCurve({ color }: { color: string }) {
  const [who, setWho] = useState<'young' | 'older'>('young')
  const [conf, setConf] = useState(4)
  // The shape, not a fitted model: in younger adults the probability of correcting an error
  // rises with the confidence the error was held with; in older adults the slope is flat.
  const slope = who === 'young' ? 0.072 : 0.004
  const base = who === 'young' ? 0.26 : 0.4
  const pCorrect = base + slope * (conf - 1) * 1.3

  const W = 400
  const H = 170
  const sx = (c: number) => 52 + ((c - 1) / 5) * (W - 80)
  const sy = (p: number) => H - 32 - p * (H - 56)

  return (
    <Card
      title="The errors you were sure about are the ones that stick when corrected"
      color={color}
      note="The lines draw the direction and the contrast each paper reports, not fitted coefficients. The effect was named by Butterfield & Metcalfe (2001). Eich, Stern & Metcalfe (2012) found that in older adults the relationship between confidence in an error and the chance of correcting it was not significantly greater than zero."
    >
      <Pills value={who} options={[['young', 'Younger adults'], ['older', 'Older adults']]} onChange={setWho} label="Group" />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Probability of correcting an error as a function of the confidence it was held with">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <line x1={52} y1={sy(v)} x2={W - 16} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={46} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{(v * 100).toFixed(0)}%</text>
          </g>
        ))}
        <path d={[1, 2, 3, 4, 5, 6].map((c) => `${c === 1 ? 'M' : 'L'}${sx(c).toFixed(1)} ${sy(base + slope * (c - 1) * 1.3).toFixed(1)}`).join(' ')} fill="none" stroke={who === 'young' ? color : GREY} strokeWidth={2.6} />
        <circle cx={sx(conf)} cy={sy(pCorrect)} r={5} fill={RED} />
        <text x={52} y={16} fontSize={9} fill="var(--ink-soft)">chance the error is corrected after feedback</text>
        <text x={sx(1)} y={H - 18} fontSize={8.5} textAnchor="start" fill="var(--ink-soft)">a guess</text>
        <text x={sx(6)} y={H - 18} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">certain</text>
        <text x={W / 2} y={H - 5} fontSize={9.5} textAnchor="middle" fill="var(--ink)">how sure they were when they got it wrong →</text>
      </svg>
      <Slider label="Confidence the error was held with" value={conf} min={1} max={6} step={1} onChange={setConf} show={['a guess', 'barely', 'leaning', 'fairly sure', 'sure', 'certain'][conf - 1]} />
      <div className="flex flex-wrap gap-2">
        <Stat label="Corrected after feedback" value={`${(pCorrect * 100).toFixed(0)}%`} tone={who === 'young' ? GREEN : GREY} />
        <Stat label="Slope with confidence" value={who === 'young' ? 'clearly positive' : 'not above zero'} tone={who === 'young' ? GREEN : RED} />
      </div>
      <p className="text-sm leading-relaxed">
        {who === 'young'
          ? 'The intuition most teachers carry — that a confidently held wrong idea is the hardest to shift — is backwards for general-knowledge errors. The confident error is the one that gets fixed, because the learner notices the clash, attends to the feedback, and already holds fragments of the right answer.'
          : 'In older adults the slope goes flat. Overall accuracy is higher and ordinary metacognition is intact, but the confident error no longer carries the advantage — which is itself evidence about what the mechanism must be.'}
      </p>
    </Card>
  )
}
