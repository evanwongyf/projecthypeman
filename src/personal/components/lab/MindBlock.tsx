import { useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt } from './kit'
import { APPRENTICESHIP, FADING, FORESIGHT, LAG, REVERSAL, UWP } from '../../lib/teaching/mind'

type MindBlockType = Extract<Block, { t: 'mind-lab' }>

const BLUE = '#3b6fd8'
const RED = '#c0392b'
const GREEN = '#2f9e6e'
const GREY = '#6b6b66'

export default function MindBlock({ block, color }: { block: MindBlockType; color: string }) {
  switch (block.viz) {
    case 'reversal-slopes':
      return <ReversalSlopes color={color} />
    case 'reversal-rapid':
      return <ReversalRapid color={color} />
    case 'transience-window':
      return <TransienceWindow color={color} />
    case 'fading-ladder':
      return <FadingLadder color={color} />
    case 'lag-surface':
      return <LagSurface color={color} />
    case 'lag-ratio':
      return <LagRatio color={color} />
    case 'foresight-bars':
      return <ForesightBars color={color} />
    case 'uwp-curves':
      return <UwpCurves color={color} />
    case 'lures-tradeoff':
      return <LuresTradeoff color={color} />
    case 'apprenticeship-grid':
      return <ApprenticeshipGrid color={color} />
  }
}

// ── Expertise reversal: the slope chart ──────────────────────────────────────

function ReversalSlopes({ color }: { color: string }) {
  const groups = [...new Set(REVERSAL.table.map((r) => r.group))]
  const [group, setGroup] = useState<string>('all')
  const rows = group === 'all' ? REVERSAL.table : REVERSAL.table.filter((r) => r.group === group)

  const W = 460
  const H = 300
  const padT = 26
  const padB = 44
  const xNov = 120
  const xExp = W - 150
  const lo = -1.6
  const hi = 2.0
  const y = (d: number) => padT + ((hi - d) / (hi - lo)) * (H - padT - padB)

  return (
    <Card
      title="The same technique, two levels of knowledge"
      color={color}
      note={`Every line is one comparison from Table 1 of Kalyuga (2007). The left end is the effect size for novices, the right end for the same or comparable learners once they know more. ${rows.length} of ${REVERSAL.table.length} comparisons shown.`}
    >
      <Pills
        value={group}
        label="Family of effect"
        options={[['all', 'All'], ...groups.map((g) => [g, g] as [string, string])]}
        onChange={setGroup}
      />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Effect sizes for novices and for more knowledgeable learners, joined by lines">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[2, 1, 0, -1].map((v) => (
          <g key={v}>
            <line x1={56} y1={y(v)} x2={W - 24} y2={y(v)} stroke="var(--line)" strokeWidth={v === 0 ? 1.1 : 0.5} />
            <text x={50} y={y(v) + 3} textAnchor="end" fontSize={7.5} fill="var(--ink-soft)">
              {v > 0 ? `+${v}` : v}
            </text>
          </g>
        ))}
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          effect size (d), favouring the supported format
        </text>
        {rows.map((r) => {
          const flips = r.nov > 0 && r.exp < 0
          // Opacity carries the size of the reversal: every line in Table 1 crosses zero, so
          // colour would encode nothing.
          const w = 0.3 + Math.min(1, r.diff / 3) * 0.6
          return (
            <g key={r.source + r.cond}>
              <line x1={xNov} y1={y(r.nov)} x2={xExp} y2={y(r.exp)} stroke={flips ? RED : GREY} strokeWidth={1.3} opacity={w} />
              <circle cx={xNov} cy={y(r.nov)} r={3} fill={BLUE} opacity={0.8} />
              <circle cx={xExp} cy={y(r.exp)} r={3} fill={flips ? RED : GREY} opacity={0.8} />
            </g>
          )
        })}
        <line x1={xNov} y1={padT - 6} x2={xNov} y2={H - padB + 4} stroke="var(--line)" strokeWidth={0.8} />
        <line x1={xExp} y1={padT - 6} x2={xExp} y2={H - padB + 4} stroke="var(--line)" strokeWidth={0.8} />
        <text x={xNov} y={H - padB + 18} textAnchor="middle" fontSize={8.5} fill="var(--ink)" fontWeight={600}>
          novices
        </text>
        <text x={xExp} y={H - padB + 18} textAnchor="middle" fontSize={8.5} fill="var(--ink)" fontWeight={600}>
          more knowledgeable
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          every line crosses zero — the darker it is, the larger the reversal
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Comparisons shown" value={String(rows.length)} />
        <Stat label="That cross zero" value={`${rows.filter((r) => r.nov > 0 && r.exp < 0).length} of ${rows.length}`} tone="bad" />
        <Stat label="Largest reversal" value={`d = ${fmt(Math.max(...rows.map((r) => r.diff)), 2)}`} />
      </div>
    </Card>
  )
}

function ReversalRapid({ color }: { color: string }) {
  return (
    <Card
      title="Measuring expertise in the time you actually have"
      color={color}
      note="Kalyuga (2007), pp. 530-532. Correlations are with conventional knowledge measures; the multipliers are reductions in testing time."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {[
          { k: 'First-step method', r: 'up to .92', t: '4.9×', d: 'Algebra, coordinate geometry, arithmetic word problems' },
          { k: 'Rapid verification', r: '.71 and .75', t: '3.2× and 3.5×', d: 'Kinematics, transforming graphs' },
        ].map((m) => (
          <div key={m.k} className="card-surface p-3">
            <p className="eyebrow">{m.d}</p>
            <p className="font-semibold">{m.k}</p>
            <div className="mt-2 flex gap-2">
              <Stat label="Correlation" value={m.r} tone="good" />
              <Stat label="Time saved" value={m.t} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {REVERSAL.adaptive.map((a, i) => (
          <Stat key={a.study} label={['Adapted vs not', 'With load added', 'Two methods'][i]} value={['d = 0.46', 'd = 0.55 / 0.69', 'no difference'][i]} tone={i === 2 ? undefined : 'good'} />
        ))}
      </div>
      <p className="text-sm">
        The diagnostics matter more than the effect. Knowing that guidance reverses is useless unless
        you can tell, in the lesson, which side of the reversal a pupil is on — and a four-second
        question about the first step turns out to correlate with a full test at .92.
      </p>
    </Card>
  )
}

// ── Transient information ────────────────────────────────────────────────────

function TransienceWindow({ color }: { color: string }) {
  const [elements, setElements] = useState(5)
  const [seconds, setSeconds] = useState(6)
  const [permanent, setPermanent] = useState(false)

  // A declared toy model: capacity is ~4 elements, each extra element needs time to integrate.
  const capacity = 4
  const needed = elements <= capacity ? elements * 1.2 : elements * 1.2 + (elements - capacity) * 2.4
  const available = permanent ? needed : seconds
  const shortfall = Math.max(0, needed - available)
  const ok = shortfall <= 0.01

  const W = 450
  const H = 130
  const x0 = 60
  const x1 = W - 30
  const scale = (s: number) => x0 + (Math.min(s, 30) / 30) * (x1 - x0)

  return (
    <Card
      title="When the information goes before it has been processed"
      color={color}
      note="An illustrative model, not a measurement. It encodes two claims from the literature: working memory holds about four novel elements, and relating elements costs time on top of holding them. No paper gives these coefficients."
    >
      <Slider label="Interacting elements in the explanation" value={elements} min={1} max={12} step={1} onChange={setElements} show={String(elements)} />
      <Slider label="Seconds before it disappears" value={seconds} min={1} max={30} step={1} onChange={setSeconds} show={`${seconds}s`} />
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={permanent} onChange={(e) => setPermanent(e.target.checked)} />
        Leave a permanent record alongside it
      </label>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Time needed to process against time available">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <text x={14} y={34} fontSize={8} fill="var(--ink-soft)">
          needed
        </text>
        <rect x={x0} y={24} width={Math.max(2, scale(needed) - x0)} height={16} rx={3} fill={BLUE} opacity={0.85} />
        <text x={scale(needed) + 6} y={36} fontSize={8} fill="var(--ink)">
          {fmt(needed, 1)}s
        </text>
        <text x={14} y={70} fontSize={8} fill="var(--ink-soft)">
          available
        </text>
        <rect x={x0} y={60} width={Math.max(2, scale(available) - x0)} height={16} rx={3} fill={ok ? GREEN : RED} opacity={0.85} />
        <text x={scale(available) + 6} y={72} fontSize={8} fill="var(--ink)">
          {permanent ? 'as long as needed' : `${fmt(available, 0)}s`}
        </text>
        <line x1={x0} y1={94} x2={x1} y2={94} stroke="var(--line)" strokeWidth={0.8} />
        {[0, 10, 20, 30].map((t) => (
          <text key={t} x={scale(t)} y={106} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
            {t}s
          </text>
        ))}
        <text x={W / 2} y={122} textAnchor="middle" fontSize={7.6} fill={ok ? GREEN : RED} fontWeight={600}>
          {ok ? 'processed' : `${fmt(shortfall, 1)}s of integration never happens`}
        </text>
      </svg>

      <p className="text-sm">
        Two things make transience bite, and only one of them is time. Raise the element count and
        the need grows faster than linearly, because every added element has to be related to the
        ones already held. This is why a long spoken explanation of something simple is fine and a
        short one of something tangled is not.
      </p>
    </Card>
  )
}

// ── Concreteness fading ──────────────────────────────────────────────────────

function FadingLadder({ color }: { color: string }) {
  const [stage, setStage] = useState('0')
  const i = Number(stage)
  const s = FADING.stages[i]
  const W = 450
  const H = 150

  return (
    <Card
      title="Enactive, iconic, symbolic"
      color={color}
      note="Bruner (1966) as set out in Fyfe & Nathan (2018). The illustration is of two plus one; the concept is the same at every stage and only the depiction changes."
    >
      <Pills
        value={stage}
        label="Stage"
        options={FADING.stages.map((st, n) => [String(n), st.name] as [string, string])}
        onChange={setStage}
      />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`Representation at the ${s.name} stage`}>
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {i === 0 && (
          <g>
            {[0, 1].map((n) => (
              <circle key={n} cx={120 + n * 34} cy={74} r={15} fill="#d98a3b" stroke="var(--ink)" strokeWidth={0.8} />
            ))}
            <text x={196} y={80} fontSize={20} fill="var(--ink)">
              +
            </text>
            <circle cx={238} cy={74} r={15} fill="#d98a3b" stroke="var(--ink)" strokeWidth={0.8} />
            <text x={272} y={80} fontSize={20} fill="var(--ink)">
              =
            </text>
            {[0, 1, 2].map((n) => (
              <circle key={n} cx={304 + n * 34} cy={74} r={15} fill="#d98a3b" stroke="var(--ink)" strokeWidth={0.8} />
            ))}
            <text x={W / 2} y={132} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              three physical counters the learner can move
            </text>
          </g>
        )}
        {i === 1 && (
          <g>
            {[0, 1].map((n) => (
              <circle key={n} cx={120 + n * 34} cy={74} r={13} fill="none" stroke={BLUE} strokeWidth={1.6} />
            ))}
            <text x={196} y={80} fontSize={20} fill="var(--ink)">
              +
            </text>
            <circle cx={238} cy={74} r={13} fill="none" stroke={BLUE} strokeWidth={1.6} />
            <text x={272} y={80} fontSize={20} fill="var(--ink)">
              =
            </text>
            {[0, 1, 2].map((n) => (
              <circle key={n} cx={304 + n * 34} cy={74} r={13} fill="none" stroke={BLUE} strokeWidth={1.6} />
            ))}
            <text x={W / 2} y={132} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              a drawing of the same relation — the physicality has gone
            </text>
          </g>
        )}
        {i === 2 && (
          <g>
            <text x={W / 2} y={86} textAnchor="middle" fontSize={34} fill="var(--ink)" fontWeight={600}>
              2 + 1 = 3
            </text>
            <text x={W / 2} y={132} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              the notation — portable, and empty without the first two
            </text>
          </g>
        )}
      </svg>
      <p className="text-sm">
        <strong>{s.name}.</strong> {s.body}
      </p>
    </Card>
  )
}

// ── The lag effect ───────────────────────────────────────────────────────────

function LagSurface({ color }: { color: string }) {
  const [ri, setRi] = useState('70')
  const RI = Number(ri)
  const p = LAG.surface.params

  // recall = A (b t + 1)^-R, with A and R functions of the gap. Cepeda et al. (2008), p.1099.
  const recall = (gap: number, t: number) => {
    const A = p.p + (1 - p.p) * Math.exp(-p.a * gap)
    const R = 1 + p.c * Math.pow(Math.log(gap + 1) - p.d, 2)
    return A * Math.pow(p.b * t + 1, -R)
  }

  const W = 450
  const H = 230
  const padT = 20
  const padB = 44
  const x0 = 50
  const x1 = W - 24
  const maxGap = 110
  const sx = (g: number) => x0 + (g / maxGap) * (x1 - x0)
  const sy = (v: number) => padT + (1 - v) * (H - padT - padB)

  const pts: [number, number][] = []
  for (let g = 0; g <= maxGap; g += 1) pts.push([g, recall(g, RI)])
  const best = pts.reduce((a, b) => (b[1] > a[1] ? b : a))
  const zero = recall(0, RI)
  const published = LAG.optima.find((o) => o.ri === RI)

  return (
    <Card
      title="The ridgeline: best gap for a given test delay"
      color={color}
      note={`The curve is the authors' own fitted surface — recall = A(bt+1)^-R with A = p+(1-p)e^(-ag) and R = 1+c[ln(g+1)-d]^2 — evaluated at the parameters printed in Cepeda et al. (2008): b = ${p.b}, p = ${p.p}, a = ${p.a}, c = ${p.c}, d = ${p.d}. R² = .98 against their data.`}
    >
      <Pills
        value={ri}
        label="Test delay after the second study session"
        options={[
          ['7', '1 week'],
          ['35', '5 weeks'],
          ['70', '10 weeks'],
          ['350', '1 year'],
        ]}
        onChange={setRi}
      />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Fitted recall against study gap">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {Math.round(v * 100)}%
            </text>
          </g>
        ))}
        <path d={pts.map(([g, v], i) => `${i ? 'L' : 'M'}${sx(g)},${sy(v)}`).join(' ')} fill="none" stroke={BLUE} strokeWidth={2} />
        <line x1={sx(best[0])} y1={sy(best[1])} x2={sx(best[0])} y2={sy(0)} stroke={GREEN} strokeWidth={1} strokeDasharray="3 3" />
        <circle cx={sx(best[0])} cy={sy(best[1])} r={4} fill={GREEN} />
        <text x={sx(best[0])} y={sy(best[1]) - 9} textAnchor="middle" fontSize={8.5} fill={GREEN} fontWeight={700}>
          {Math.round(best[0])} days
        </text>
        <circle cx={sx(0)} cy={sy(zero)} r={3.5} fill={RED} />
        <text x={sx(0) + 8} y={sy(zero) + 3} fontSize={7.6} fill={RED}>
          no gap
        </text>
        {[0, 25, 50, 75, 100].map((g) => (
          <text key={g} x={sx(g)} y={H - padB + 16} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
            {g}
          </text>
        ))}
        <text x={(x0 + x1) / 2} y={H - 12} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
          gap between the two study sessions (days)
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Fitted optimum" value={`${Math.round(best[0])} d`} tone="good" />
        <Stat label="As % of delay" value={`${fmt((best[0] / RI) * 100, 0)}%`} />
        <Stat label="Published optimum" value={published ? `${published.recallGap} d` : '—'} />
        <Stat label="Gain over no gap" value={published ? `+${published.gain}%` : '—'} tone="good" />
      </div>
    </Card>
  )
}

function LagRatio({ color }: { color: string }) {
  const W = 450
  const H = 200
  const padT = 24
  const padB = 48
  const x0 = 56
  const x1 = W - 24
  const bw = 34
  const maxPct = 48
  const sy = (v: number) => padT + (1 - v / maxPct) * (H - padT - padB)

  return (
    <Card
      title="The optimal gap shrinks as a proportion of the delay"
      color={color}
      note="Interpolated optima from cubic splines, Cepeda et al. (2008), p.1099. The bars are the optimal gap expressed as a percentage of the test delay."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Optimal gap as a percentage of retention interval">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 10, 20, 30, 40].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}%
            </text>
          </g>
        ))}
        {LAG.optima.map((o, i) => {
          const cx = x0 + 44 + i * ((x1 - x0 - 60) / 3.4)
          return (
            <g key={o.ri}>
              <rect x={cx - bw - 2} y={sy(o.recallPct)} width={bw} height={sy(0) - sy(o.recallPct)} fill={BLUE} rx={2} opacity={0.88} />
              <rect x={cx + 2} y={sy(o.recogPct)} width={bw} height={sy(0) - sy(o.recogPct)} fill={GREY} rx={2} opacity={0.6} />
              <text x={cx - bw / 2 - 2} y={sy(o.recallPct) - 5} textAnchor="middle" fontSize={8} fill="var(--ink)" fontWeight={700}>
                {o.recallPct}%
              </text>
              <text x={cx} y={H - padB + 16} textAnchor="middle" fontSize={8} fill="var(--ink)">
                {o.ri} d
              </text>
              <text x={cx} y={H - padB + 28} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
                gap {o.recallGap} d
              </text>
            </g>
          )
        })}
        <line x1={x0} y1={sy(0)} x2={x1} y2={sy(0)} stroke="var(--line)" strokeWidth={0.8} />
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          optimal gap, as a % of the test delay
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          blue = recall · grey = recognition · x axis = how long you need to remember it
        </text>
      </svg>
      <p className="text-sm">
        Read the bottom row rather than the bars. To hold something for a week, revisit after about
        three days. To hold it for a year, revisit after about a month — which is a far longer gap
        in absolute terms and a far shorter one as a fraction.
      </p>
    </Card>
  )
}

// ── Foresight bias ───────────────────────────────────────────────────────────

function ForesightBars({ color }: { color: string }) {
  const data = [
    { name: 'Forward pairs', jol: 78.1, recall: 78.8, note: 't(19) = 0.20, ns' },
    { name: 'Backward pairs', jol: 75.7, recall: 60.3, note: 't(19) = 4.09, p < .001' },
    { name: 'Unrelated pairs', jol: 37.32, recall: 24.28, note: 'Experiment 2' },
  ]
  const W = 450
  const H = 220
  const padT = 26
  const padB = 52
  const x0 = 54
  const sy = (v: number) => padT + (1 - v / 100) * (H - padT - padB)

  return (
    <Card
      title="What learners predict, and what they then recall"
      color={color}
      note="Koriat & Bjork (2005), Experiment 2. Forward pairs: the cue elicits the target in word-association norms. Backward pairs: the target elicits the cue, but not the reverse. Both look equally related when you see them side by side."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Judgements of learning against actual recall">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={W - 20} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = x0 + 66 + i * 118
          const gap = d.jol - d.recall
          return (
            <g key={d.name}>
              <rect x={cx - 34} y={sy(d.jol)} width={30} height={sy(0) - sy(d.jol)} fill={BLUE} rx={2} opacity={0.88} />
              <rect x={cx + 2} y={sy(d.recall)} width={30} height={sy(0) - sy(d.recall)} fill={GREEN} rx={2} opacity={0.88} />
              <text x={cx - 19} y={sy(d.jol) - 5} textAnchor="middle" fontSize={7.6} fill="var(--ink)" fontWeight={600}>
                {fmt(d.jol, 1)}
              </text>
              <text x={cx + 17} y={sy(d.recall) - 5} textAnchor="middle" fontSize={7.6} fill="var(--ink)" fontWeight={600}>
                {fmt(d.recall, 1)}
              </text>
              {gap > 5 && (
                <text x={cx} y={sy(d.jol) - 17} textAnchor="middle" fontSize={8} fill={RED} fontWeight={700}>
                  +{fmt(gap, 1)}
                </text>
              )}
              <text x={cx} y={H - padB + 16} textAnchor="middle" fontSize={8} fill="var(--ink)">
                {d.name}
              </text>
              <text x={cx} y={H - padB + 28} textAnchor="middle" fontSize={6.8} fill="var(--ink-soft)">
                {d.note}
              </text>
            </g>
          )
        })}
        <line x1={x0} y1={sy(0)} x2={W - 20} y2={sy(0)} stroke="var(--line)" strokeWidth={0.8} />
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          percent
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          blue = predicted · green = actually recalled
        </text>
      </svg>
      <p className="text-sm">
        Direction of association barely moved the predictions, t(19) = 1.16, ns, but moved recall a
        great deal, t(19) = 4.00, p &lt; .001. The learner is reading the relatedness off the pair in
        front of them, which is the one thing that will not be there at test. {FORESIGHT.mirror}
      </p>
    </Card>
  )
}

// ── Underconfidence with practice ────────────────────────────────────────────

function UwpCurves({ color }: { color: string }) {
  const W = 450
  const H = 210
  const padT = 24
  const padB = 46
  const x0 = 56
  const x1 = W - 90
  const sy = (v: number) => padT + (1 - v / 100) * (H - padT - padB)
  const sx = (i: number) => x0 + i * (x1 - x0)

  return (
    <Card
      title="The subjective learning curve lags the objective one"
      color={color}
      note="Koriat, Sheffer & Ma'ayan (2002), across three study-time conditions. Presentation 1 is overconfident, t(59) = 2.30, p < .05; presentation 2 is underconfident, t(59) = 4.98, p < .0001."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Judgements of learning and recall across two presentations">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={x0 - 6} y={sy(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        <polygon
          points={`${sx(0)},${sy(UWP.curve[0].jol)} ${sx(1)},${sy(UWP.curve[1].jol)} ${sx(1)},${sy(UWP.curve[1].recall)} ${sx(0)},${sy(UWP.curve[0].recall)}`}
          fill={RED}
          opacity={0.1}
        />
        <path d={`M${sx(0)},${sy(UWP.curve[0].recall)} L${sx(1)},${sy(UWP.curve[1].recall)}`} stroke={GREEN} strokeWidth={2.2} fill="none" />
        <path d={`M${sx(0)},${sy(UWP.curve[0].jol)} L${sx(1)},${sy(UWP.curve[1].jol)}`} stroke={BLUE} strokeWidth={2.2} fill="none" />
        {UWP.curve.map((c, i) => (
          <g key={c.pres}>
            <circle cx={sx(i)} cy={sy(c.recall)} r={4} fill={GREEN} />
            <circle cx={sx(i)} cy={sy(c.jol)} r={4} fill={BLUE} />
            <text x={sx(i)} y={H - padB + 18} textAnchor="middle" fontSize={8} fill="var(--ink)">
              presentation {c.pres}
            </text>
          </g>
        ))}
        <text x={x1 + 8} y={sy(UWP.curve[1].recall) + 3} fontSize={8} fill={GREEN} fontWeight={600}>
          recall {UWP.curve[1].recall}
        </text>
        <text x={x1 + 8} y={sy(UWP.curve[1].jol) + 3} fontSize={8} fill={BLUE} fontWeight={600}>
          predicted {UWP.curve[1].jol}
        </text>
        <text x={14} y={16} fontSize={8} fill="var(--ink-soft)">
          percent
        </text>
        <text x={(x0 + x1) / 2} y={H - 8} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          the shaded wedge is the bias, and it opens rather than closes
        </text>
      </svg>
      <div className="flex flex-wrap gap-2">
        {UWP.bias.map((b) => (
          <Stat key={b.cond} label={b.cond} value={`${b.p1 > 0 ? '+' : ''}${b.p1} → ${b.p2}`} tone={'bad'} />
        ))}
      </div>
      <p className="text-sm">
        The direction is the surprise. Everything teachers are told about metacognition concerns
        overconfidence, and overconfidence is what the first cycle shows. From the second cycle on,
        learners systematically <em>under</em>estimate what they now know — and underconfident
        learners carry on restudying material they have already mastered.
      </p>
    </Card>
  )
}

// ── Multiple-choice lures ────────────────────────────────────────────────────

function LuresTradeoff({ color }: { color: string }) {
  const [lures, setLures] = useState(3)
  const W = 450
  const H = 180
  const padT = 22
  const padB = 44
  const x0 = 54
  const x1 = W - 24
  const sx = (n: number) => x0 + (n / 6) * (x1 - x0)
  const sy = (v: number) => padT + (1 - v) * (H - padT - padB)

  // Declared illustration of the direction of the two effects. No published curve exists.
  const benefit = (n: number) => 0.72 * Math.exp(-0.1 * n)
  const cost = (n: number) => 0.1 + 0.055 * n

  const b = benefit(lures)
  const c = cost(lures)

  return (
    <Card
      title="Every distractor you add is also a thing being learned"
      color={color}
      note="An illustration of the direction of the two findings, not a published curve. Roediger & Marsh (2005) report that prior reading of a greater number of lures decreased the positive testing effect and increased production of those lures as answers; neither paper gives a function, and neither could be read in full for this page."
    >
      <Slider label="Plausible distractors per question" value={lures} min={1} max={6} step={1} onChange={setLures} show={String(lures)} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Benefit and cost against number of distractors">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.25, 0.5, 0.75].map((v) => (
          <line key={v} x1={x0} y1={sy(v)} x2={x1} y2={sy(v)} stroke="var(--line)" strokeWidth={0.5} />
        ))}
        <path d={Array.from({ length: 61 }, (_, i) => i / 10).map((n, i) => `${i ? 'L' : 'M'}${sx(n)},${sy(benefit(n))}`).join(' ')} fill="none" stroke={GREEN} strokeWidth={2} />
        <path d={Array.from({ length: 61 }, (_, i) => i / 10).map((n, i) => `${i ? 'L' : 'M'}${sx(n)},${sy(cost(n))}`).join(' ')} fill="none" stroke={RED} strokeWidth={2} />
        <line x1={sx(lures)} y1={padT} x2={sx(lures)} y2={sy(0)} stroke="var(--ink-soft)" strokeWidth={0.8} strokeDasharray="3 3" />
        <circle cx={sx(lures)} cy={sy(b)} r={4} fill={GREEN} />
        <circle cx={sx(lures)} cy={sy(c)} r={4} fill={RED} />
        <text x={x1 - 4} y={sy(benefit(6)) - 7} textAnchor="end" fontSize={8} fill={GREEN} fontWeight={600}>
          testing benefit
        </text>
        <text x={x1 - 4} y={sy(cost(6)) + 14} textAnchor="end" fontSize={8} fill={RED} fontWeight={600}>
          lure intrusions
        </text>
        <line x1={x0} y1={sy(0)} x2={x1} y2={sy(0)} stroke="var(--line)" strokeWidth={0.8} />
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <text key={n} x={sx(n)} y={H - padB + 16} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
            {n}
          </text>
        ))}
        <text x={(x0 + x1) / 2} y={H - 10} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          number of plausible wrong options the learner reads
        </text>
      </svg>
      <p className="text-sm">
        The testing effect is real and large; so is the cost, and the cost is the one nobody designs
        around. A six-option question is five pieces of false information presented as candidate
        truths, in a context where the learner is paying close attention. Feedback is the mitigation
        that has been tested.
      </p>
    </Card>
  )
}

// ── Cognitive apprenticeship ─────────────────────────────────────────────────

function ApprenticeshipGrid({ color }: { color: string }) {
  const [dim, setDim] = useState('Method')
  const d = APPRENTICESHIP.framework.find((f) => f.dim === dim)!

  return (
    <Card
      title="The sixteen components"
      color={color}
      note="Collins, Brown & Holum (1991), 'Principles for designing cognitive apprenticeship environments', pp. 14-15. The component names and glosses are the authors' own wording."
    >
      <Pills
        value={dim}
        label="Dimension"
        options={APPRENTICESHIP.framework.map((f) => [f.dim, f.dim] as [string, string])}
        onChange={setDim}
      />
      <p className="eyebrow">{d.gloss}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {d.items.map((it) => (
          <div key={it.name} className="card-surface p-3">
            <p className="font-semibold text-sm">{it.name}</p>
            <p className="text-sm text-[var(--ink-soft)]">{it.body}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {APPRENTICESHIP.reciprocal.map((r) => (
          <Stat key={r.setting} label={r.setting} value={`${r.before}% → ${r.after}%`} tone="good" />
        ))}
      </div>
      <p className="text-sm">
        Those three figures are reciprocal teaching, one programme built on this model — not an
        evaluation of the framework as a whole. They are percentage correct on comprehension
        questions in small studies reported in a practitioner magazine, and they should be read as
        an existence proof rather than an effect size.
      </p>
    </Card>
  )
}
