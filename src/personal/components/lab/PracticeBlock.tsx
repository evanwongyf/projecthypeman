import { useEffect, useMemo, useRef, useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt, Phi, soft } from './kit'
import {
  BERNSTEIN_CASE,
  BOUDON,
  BRADY,
  CI_META,
  CI_ROWS,
  FESTINGER,
  FOURCID,
  SEMANTIC_PROFILES,
  SHEA,
  ZEIGARNIK,
  ZEIGARNIK_MEASURES,
} from '../../lib/teaching/practice'

// Labs for seven teaching theories. A lab that plots published data names whose data it is;
// a lab that plots a model says so and names the assumption it rests on.

type PracticeBlockType = Extract<Block, { t: 'practice-lab' }>

export default function PracticeBlock({ block, color }: { block: PracticeBlockType; color: string }) {
  switch (block.viz) {
    case 'ci-crossover':
      return <CiCrossover color={color} />
    case 'ci-forest':
      return <CiForest color={color} />
    case 'ci-schedule':
      return <CiSchedule color={color} />
    case 'zeigarnik-measures':
      return <ZeigarnikMeasures color={color} />
    case 'zeigarnik-conditions':
      return <ZeigarnikConditions color={color} />
    case 'dissonance-bars':
      return <DissonanceBars color={color} />
    case 'dissonance-dial':
      return <DissonanceDial color={color} />
    case 'bernstein-grid':
      return <BernsteinGrid color={color} />
    case 'semantic-profile':
      return <SemanticProfile color={color} />
    case 'boudon-decomp':
      return <BoudonDecomp color={color} />
    case 'fourcid-blueprint':
      return <FourCidBlueprint color={color} />
  }
}

const BLUE = '#3b6fd8'
const RED = '#c0392b'
const GREEN = '#2f9e6e'
const GREY = '#6b6b66'

// ── Contextual interference: the Shea & Morgan crossover ─────────────────────
// Published group means. The whole point is that the two lines cross, so the animation walks
// the viewer from acquisition to retention to transfer one phase at a time.

const CI_MEASURES = {
  tt: {
    label: 'Total time',
    unit: 's',
    acq: SHEA.acquisition,
    ret: SHEA.retention,
    lo: 1.0,
    hi: 2.2,
    better: 'lower',
  },
  rt: {
    label: 'Reaction time',
    unit: 's',
    acq: SHEA.acquisitionRt,
    ret: SHEA.retentionRt,
    lo: 0.1,
    hi: 0.5,
    better: 'lower',
  },
  mt: {
    label: 'Movement time',
    unit: 's',
    acq: SHEA.acquisitionMt,
    ret: SHEA.retentionMt,
    lo: 0.95,
    hi: 1.45,
    better: 'lower',
  },
  err: {
    label: 'Error trials',
    unit: '',
    acq: SHEA.acquisitionErrors,
    ret: SHEA.retentionErrors,
    lo: 1.5,
    hi: 10,
    better: 'lower',
  },
} as const

function CiCrossover({ color }: { color: string }) {
  const [measure, setMeasure] = useState<keyof typeof CI_MEASURES>('tt')
  const [phase, setPhase] = useState(2)
  const [playing, setPlaying] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    if (!playing) return
    timer.current = window.setInterval(() => {
      setPhase((p) => {
        if (p >= 2) {
          setPlaying(false)
          return 2
        }
        return p + 1
      })
    }, 1300)
    return () => window.clearInterval(timer.current)
  }, [playing])

  const m = CI_MEASURES[measure]
  const W = 460
  const H = 240
  const x0 = 92
  const x1 = W - 124
  const sy = (v: number) => H - 46 - ((v - m.lo) / (m.hi - m.lo)) * (H - 88)
  const px = (i: number) => x0 + i * (x1 - x0)

  const pts: { label: string; blocked: number; random: number }[] = [
    { label: 'Acquisition', blocked: m.acq.blocked, random: m.acq.random },
  ]
  if (phase >= 2) pts.push({ label: 'Retention', blocked: m.ret.blocked, random: m.ret.random })

  const line = (key: 'blocked' | 'random') => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${px(i)},${sy(p[key])}`).join(' ')
  const ticks = measure === 'err' ? [2, 4, 6, 8, 10] : measure === 'rt' ? [0.1, 0.2, 0.3, 0.4, 0.5] : measure === 'tt' ? [1.0, 1.4, 1.8, 2.2] : [1.0, 1.1, 1.2, 1.3, 1.4]

  return (
    <Card
      title="The crossover: Shea and Morgan (1979)"
      color={color}
      note={`Published group means from Tables 1 and 2 of Shea & Morgan (1979), Journal of Experimental Psychology: Human Learning and Memory 5(2), 179–187. n = ${SHEA.n}; ${SHEA.acquisitionTrials} acquisition trials on three barrier knock-down patterns, then ${SHEA.retentionTrials} retention trials after 10 minutes or 10 days. Means are collapsed over sex and task.`}
    >
      <Pills
        value={measure}
        options={(Object.keys(CI_MEASURES) as (keyof typeof CI_MEASURES)[]).map((k) => [k, CI_MEASURES[k].label] as [keyof typeof CI_MEASURES, string])}
        onChange={(v) => {
          setMeasure(v)
          setPhase(1)
          setPlaying(false)
        }}
        label="Measure"
      />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Blocked and random practice groups at acquisition and at retention">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {ticks.map((v) => (
          <g key={v}>
            <line x1={x0 - 8} y1={sy(v)} x2={x1 + 10} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={x0 - 12} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        {pts.map((p, i) => (
          <text key={p.label} x={px(i)} y={H - 24} fontSize={9.5} textAnchor="middle" fill="var(--ink)" fontWeight="bold">
            {p.label}
          </text>
        ))}

        <path d={line('blocked')} fill="none" stroke={BLUE} strokeWidth={2.4} />
        <path d={line('random')} fill="none" stroke={GREEN} strokeWidth={2.4} />
        {pts.map((p, i) => (
          <g key={p.label}>
            <circle cx={px(i)} cy={sy(p.blocked)} r={4.5} fill={BLUE} />
            <circle cx={px(i)} cy={sy(p.random)} r={4.5} fill={GREEN} />
            <text x={px(i) + (i === 0 ? -10 : 10)} y={sy(p.blocked) + 3} fontSize={9} textAnchor={i === 0 ? 'end' : 'start'} fill={BLUE} fontWeight="bold">{p.blocked}</text>
            <text x={px(i) + (i === 0 ? -10 : 10)} y={sy(p.random) + 3} fontSize={9} textAnchor={i === 0 ? 'end' : 'start'} fill={GREEN} fontWeight="bold">{p.random}</text>
          </g>
        ))}
        <g fontSize={9}>
          <rect x={x1 + 24} y={30} width={10} height={3} fill={BLUE} />
          <text x={x1 + 38} y={34} fill="var(--ink)">blocked</text>
          <rect x={x1 + 24} y={46} width={10} height={3} fill={GREEN} />
          <text x={x1 + 38} y={50} fill="var(--ink)">random</text>
        </g>
        <text x={x0 - 12} y={20} fontSize={9} textAnchor="start" fill="var(--ink-soft)">{m.unit ? `${m.label} (${m.unit}) — lower is better` : `${m.label} — lower is better`}</text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <button type="button" className="input-field pointer-coarse:min-h-10 px-3 text-sm" onClick={() => { setPhase(1); setPlaying(true) }}>
          Replay the crossover
        </button>
        <button type="button" className="input-field pointer-coarse:min-h-10 px-3 text-sm" onClick={() => { setPlaying(false); setPhase(phase >= 2 ? 1 : 2) }}>
          {phase >= 2 ? 'Back to acquisition' : 'Show retention'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Stat label="Acquisition difference" value={`F(${SHEA.acquisition.df}) = ${m.acq.f}`} tone={BLUE} />
        <Stat label="Retention difference" value={`F(${SHEA.retention.df}) = ${m.ret.f}`} tone={GREEN} />
      </div>

      <p className="text-sm leading-relaxed">
        Blocked practice wins while it is being practised and loses afterwards, on every measure Shea and Morgan reported — including errors, where the blocked group made <strong>less than half</strong> as many during acquisition ({SHEA.acquisitionErrors.blocked} trials against {SHEA.acquisitionErrors.random}) and then <strong>twice</strong> as many at retention ({SHEA.retentionErrors.blocked} against {SHEA.retentionErrors.random}).
      </p>
      <p className="text-sm leading-relaxed">
        Two details usually left out. First, retention was measured under both a blocked and a random sequence, and <em>every</em> pairwise comparison was significant <em>except</em> blocked-blocked against random-random: the effect lives in the changed-context conditions, and the group that collapsed was blocked-practised, random-tested. Second, there was no difference at all between the 10-minute and the 10-day delay (F &lt; 1) — the task diagrams stayed on the apparatus throughout, so nothing had to be recalled.
      </p>
    </Card>
  )
}

// ── Contextual interference: the meta-analytic picture ───────────────────────

function CiForest({ color }: { color: string }) {
  const [outcome, setOutcome] = useState<'retention' | 'transfer'>('retention')
  const [sens, setSens] = useState(false)
  const rows = CI_ROWS.filter((r) => r.outcome === outcome)

  const W = 470
  const rowH = 26
  const H = rows.length * rowH + 58
  const left = 128
  const right = W - 56
  const lo = -1.4
  const hi = 3.0
  const sx = (v: number) => left + ((v - lo) / (hi - lo)) * (right - left)

  return (
    <Card
      title="Does it hold up? Four meta-analyses"
      color={color}
      note={`Hedges' g with 95% confidence intervals, from the three-level mixed models in Czyż, Wójcik & Solarská (2024), Frontiers in Psychology 15:1377122 (transfer; ${CI_META.transferStudies} studies, ${CI_META.transferEffects} effect sizes, ${CI_META.transferParticipants} participants) and Czyż et al. (2024), Scientific Reports 14:65753 (retention; ${CI_META.retentionStudies} studies). "After outliers removed" is each paper's own Cook's D sensitivity analysis.`}
    >
      <Pills value={outcome} options={[['retention', 'Retention'], ['transfer', 'Transfer']]} onChange={setOutcome} label="Outcome" />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={sens} onChange={(e) => setSens(e.target.checked)} />
        Show the value after the authors removed outliers
      </label>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`Forest plot of contextual interference effect sizes for ${outcome}`}>
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[-1, 0, 1, 2, 3].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={26} x2={sx(v)} y2={H - 26} stroke="var(--line)" strokeWidth={v === 0 ? 1.3 : 0.5} />
            <text x={sx(v)} y={H - 12} fontSize={9} textAnchor="middle" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        <text x={sx(0)} y={18} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">no difference</text>
        <text x={right} y={18} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">favours random →</text>

        {rows.map((r, i) => {
          const y = 40 + i * rowH
          const g = sens && r.sens != null ? r.sens : r.g
          const l = sens && r.sens != null && r.sensLo != null ? r.sensLo : r.lo
          const h = sens && r.sens != null && r.sensHi != null ? r.sensHi : r.hi
          const crosses = l <= 0 && h >= 0
          const c = crosses ? GREY : color
          return (
            <g key={r.label}>
              <text x={left - 10} y={y + 3} fontSize={9.5} textAnchor="end" fill="var(--ink)">{r.label}</text>
              <line x1={sx(Math.max(l, lo))} y1={y} x2={sx(Math.min(h, hi))} y2={y} stroke={c} strokeWidth={1.6} />
              <line x1={sx(Math.max(l, lo))} y1={y - 4} x2={sx(Math.max(l, lo))} y2={y + 4} stroke={c} strokeWidth={1.2} />
              <line x1={sx(Math.min(h, hi))} y1={y - 4} x2={sx(Math.min(h, hi))} y2={y + 4} stroke={c} strokeWidth={1.2} />
              <rect x={sx(g) - 4} y={y - 4} width={8} height={8} fill={c} transform={`rotate(45 ${sx(g)} ${y})`} />
              <text x={right + 6} y={y + 3} fontSize={9} textAnchor="start" fill={c} fontWeight="bold">{fmt(g, 2)}</text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Brady (2004), overall" value={`d = ${BRADY.overall.d}`} />
        <Stat label="Brady, laboratory" value={`d = ${BRADY.basic.d}`} tone={GREEN} />
        <Stat label="Brady, applied" value={`d = ${BRADY.applied.d}`} tone={RED} />
        <Stat label="Ammar et al. (2023), sport" value={`SMD = ${CI_META.ammar}, ns`} tone={RED} />
      </div>

      <p className="text-sm leading-relaxed">
        Three things fall out of the plot. The effect is real in the laboratory and vanishes in the field. It is large in older adults and absent in the under-18s — on <strong>every</strong> estimate, in both papers, and in Brady&rsquo;s 2004 meta-analysis twenty years earlier (adults d = {BRADY.adults.d}, high-school youth d = {BRADY.highSchool.d}, children d = {BRADY.children.d}). And the pooled value is fragile: removing the outliers each paper itself identified drops retention from {CI_ROWS[0].g} to {CI_ROWS[0].sens}, and turns the applied subgroup from {CI_ROWS[2].g} into {CI_ROWS[2].sens} — favouring blocked practice.
      </p>
      <p className="text-sm leading-relaxed">
        Read the quality column before the effect column. Of the {CI_META.transferStudies} studies in the transfer analysis, <strong>none</strong> was rated methodologically strong and {CI_META.qualityModerate} were rated moderate; {CI_META.weakSelectionBias} were weak on selection bias and {CI_META.weakWithdrawals} on withdrawals. The authors say plainly that applying the quality tool as designed would have left them with two papers. Heterogeneity was I&sup2; = {CI_META.transferI2}% for transfer and {CI_META.retentionI2}% for retention, which is why neither paper ran Egger&rsquo;s test for publication bias.
      </p>
    </Card>
  )
}

// ── Contextual interference: build a schedule ────────────────────────────────

type Sched = 'blocked' | 'serial' | 'random' | 'interleaved'

function buildSchedule(kind: Sched, skills: number, perSkill: number): number[] {
  const out: number[] = []
  if (kind === 'blocked') {
    for (let s = 0; s < skills; s++) for (let i = 0; i < perSkill; i++) out.push(s)
    return out
  }
  if (kind === 'serial' || kind === 'interleaved') {
    for (let i = 0; i < perSkill; i++) for (let s = 0; s < skills; s++) out.push(s)
    return out
  }
  // Random, with Shea and Morgan's own constraint: no more than two trials on the same task in a
  // row, and equal trials per task inside each set.
  for (let i = 0; i < perSkill; i++) {
    const set = Array.from({ length: skills }, (_, s) => s)
    for (let j = set.length - 1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j + 1))
      ;[set[j], set[k]] = [set[k], set[j]]
    }
    out.push(...set)
  }
  return out
}

function CiSchedule({ color }: { color: string }) {
  const [kind, setKind] = useState<Sched>('blocked')
  const [skills, setSkills] = useState(3)
  const [perSkill, setPerSkill] = useState(6)
  const [seed, setSeed] = useState(0)

  const seq = useMemo(() => buildSchedule(kind, skills, perSkill), [kind, skills, perSkill, seed])
  const switches = seq.reduce((n, v, i) => (i > 0 && v !== seq[i - 1] ? n + 1 : n), 0)
  const switchRate = seq.length > 1 ? switches / (seq.length - 1) : 0
  const palette = [color, BLUE, GREEN, '#d08a2e', '#7b4fc9', '#c0392b']
  const names = ['A', 'B', 'C', 'D', 'E', 'F']

  return (
    <Card
      title="Build a practice schedule"
      color={color}
      note="The arithmetic of a schedule, not a prediction about your class. Switch rate is the proportion of consecutive trial pairs that change task — the usual operational stand-in for how much contextual interference a schedule creates. The random option uses Shea and Morgan's own constraint: equal trials per task within each set, and never more than two consecutive trials on one task."
    >
      <Pills
        value={kind}
        options={[
          ['blocked', 'Blocked'],
          ['serial', 'Serial (fixed cycle)'],
          ['random', 'Random'],
        ]}
        onChange={(v) => { setKind(v); setSeed((s) => s + 1) }}
        label="Schedule"
      />
      <Slider label="Skills being practised" value={skills} min={2} max={6} step={1} onChange={setSkills} show={String(skills)} />
      <Slider label="Trials per skill" value={perSkill} min={3} max={12} step={1} onChange={setPerSkill} show={String(perSkill)} />

      <div className="flex flex-wrap gap-1">
        {seq.map((s, i) => (
          <span
            key={i}
            className="inline-flex h-6 w-6 items-center justify-center rounded text-[11px] font-bold"
            style={{ background: palette[s % palette.length], color: '#fff' }}
            title={`Trial ${i + 1}: skill ${names[s]}`}
          >
            {names[s]}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Stat label="Trials" value={String(seq.length)} />
        <Stat label="Task switches" value={String(switches)} />
        <Stat label="Switch rate" value={`${Math.round(switchRate * 100)}%`} tone={switchRate > 0.6 ? GREEN : switchRate > 0.2 ? color : BLUE} />
      </div>

      {kind === 'random' && (
        <button type="button" className="input-field pointer-coarse:min-h-10 px-3 text-sm self-start" onClick={() => setSeed((s) => s + 1)}>
          Draw another random order
        </button>
      )}

      <p className="text-sm leading-relaxed">
        Notice that a serial cycle — A B C, A B C, A B C — reaches a switch rate of 100% while being entirely predictable. That is the hole in using switch rate as a proxy for interference: the pupil can preplan the next movement just as well as under a blocked schedule. Lage and colleagues separated serial from random practice precisely because of this, and the two do not behave alike.
      </p>
      <p className="text-sm leading-relaxed">
        The practical question is not &ldquo;blocked or random&rdquo; but <strong>where in the sequence the switch rate rises</strong>. The evidence that it should start low and climb — rather than being high from the first trial — is the part the meta-analyses do not settle, because almost no study manipulates it.
      </p>
    </Card>
  )
}

// ── Zeigarnik: three measures, three answers ─────────────────────────────────

function ZeigarnikMeasures({ color }: { color: string }) {
  const [withOriginal, setWithOriginal] = useState(true)
  const W = 460
  const H = 170
  const barW = 96

  return (
    <Card
      title="The same evidence, three ways of counting it"
      color={color}
      note="Synthesised values from Ghibellini & Meier (2025), Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects, Humanities and Social Sciences Communications. Each measure was weighted by sample size across the publications that reported or allowed computation of it, so the three bars rest on different numbers of studies."
    >
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={withOriginal} onChange={(e) => setWithOriginal(e.target.checked)} />
        Include Zeigarnik&rsquo;s own 1927 study in the pool
      </label>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Three measures of the Zeigarnik effect compared">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {ZEIGARNIK_MEASURES.map((m, i) => {
          const isPct = m.key === 'proportion'
          const v = withOriginal ? m.withOriginal : m.withoutOriginal
          const n = withOriginal ? m.nWith : m.nWithout
          // Both scales are drawn against their own null: 1.0 for a ratio, 50% for a proportion.
          const nullV = isPct ? 50 : 1
          const span = isPct ? 12 : 0.3
          const base = H - 52
          const top = 34
          const sy = (x: number) => base - ((x - (nullV - span)) / (2 * span)) * (base - top)
          const x = 38 + i * (barW + 42)
          const y = sy(v)
          const yn = sy(nullV)
          const above = v > nullV
          return (
            <g key={m.key}>
              <line x1={x - 8} y1={yn} x2={x + barW + 8} y2={yn} stroke="var(--line)" strokeWidth={1.2} strokeDasharray="4 3" />
              <text x={x - 12} y={yn + 3} fontSize={8} textAnchor="end" fill="var(--ink-soft)">{isPct ? '50%' : '1.0'}</text>
              <rect x={x} y={Math.min(y, yn)} width={barW} height={Math.max(2, Math.abs(y - yn))} fill={above ? GREEN : RED} rx={2} />
              <text x={x + barW / 2} y={above ? y - 6 : y + 13} fontSize={11} textAnchor="middle" fill="var(--ink)" fontWeight="bold">
                {isPct ? `${fmt(v, 2)}%` : fmt(v, 2)}
              </text>
              <text x={x + barW / 2} y={H - 34} fontSize={9} textAnchor="middle" fill="var(--ink)" fontWeight="bold">{m.formula}</text>
              <text x={x + barW / 2} y={H - 22} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">{m.name}</text>
              <text x={x + barW / 2} y={H - 10} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">N = {n} publications</text>
            </g>
          )
        })}
        <text x={20} y={18} fontSize={8.5} fill="var(--ink-soft)">above the dashed line = interrupted tasks remembered better</text>
      </svg>

      <div className="flex flex-col gap-2">
        {ZEIGARNIK_MEASURES.map((m) => (
          <div key={m.key} className="rounded border p-2" style={{ borderColor: 'var(--line)' }}>
            <p className="text-sm"><strong>{m.formula}</strong> — {m.reading}</p>
            <p className="text-xs leading-relaxed" style={soft}>{m.verdict}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <Stat label="Pooled effect size" value={`d_z = ${ZEIGARNIK.dz}`} tone={GREY} />
        <Stat label="Studies it could be computed from" value={String(ZEIGARNIK.dzN)} />
        <Stat label="Ovsiankina effect: tasks resumed" value={`${ZEIGARNIK.ovsiankina.withOriginal}%`} tone={GREEN} />
      </div>

      <p className="text-sm leading-relaxed">
        IR is interrupted tasks recalled, CR completed tasks recalled, TR total tasks recalled. The measure Zeigarnik used — the mean of each person&rsquo;s own ratio — is the one that still shows an advantage, and it is the one the meta-analysts judge inflated, because a participant who recalls two interrupted tasks and one finished task contributes a ratio of 2.0 however few tasks that is. Take the ratio of the group means instead and the advantage disappears.
      </p>
      <p className="text-sm leading-relaxed">
        Meanwhile the effect nobody has heard of survives. Interrupted tasks are picked back up {ZEIGARNIK.ovsiankina.withOriginal}% of the time against a chance rate of {ZEIGARNIK.ovsiankina.chance}%, across {ZEIGARNIK.ovsiankina.nWith} publications, and the figure barely moves when Ovsiankina&rsquo;s own 1928 study is removed ({ZEIGARNIK.ovsiankina.withoutOriginal}%). Interruption does not make pupils remember. It makes them come back.
      </p>
    </Card>
  )
}

// ── Zeigarnik: when it does appear ───────────────────────────────────────────

function ZeigarnikConditions({ color }: { color: string }) {
  const W = 440
  const H = 168
  const rows = [
    { group: 'Atmosphere of the room', n: ZEIGARNIK.conditionsN, items: ZEIGARNIK.conditions.map((c) => ({ name: c.name, v: c.ratio })) },
    { group: 'Achievement motivation of the person', n: ZEIGARNIK.motivationN, items: ZEIGARNIK.motivation.map((c) => ({ name: c.name, v: c.ratio })) },
  ]
  const [which, setWhich] = useState('0')
  const row = rows[Number(which)]
  const lo = 0.82
  const hi = 1.12
  const sx = (v: number) => 132 + ((v - lo) / (hi - lo)) * (W - 180)

  return (
    <Card
      title="The conditions under which it shows up"
      color={color}
      note="Weighted mean ratio of the means, by subgroup, from Ghibellini & Meier (2025). The conditions are the threefold distinction the literature settled on after Marrow (1938): a neutral task-focused framing, a formal framing that presents the tasks as a measure of intellect, and a deliberately relaxed framing in which the participant is helping test the materials."
    >
      <Pills value={which} options={rows.map((r, i) => [String(i), r.group] as [string, string])} onChange={setWhich} label="Moderator" />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`Zeigarnik ratio by ${row.group}`}>
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0.85, 0.9, 0.95, 1.0, 1.05, 1.1].map((v) => (
          <g key={v}>
            <line x1={sx(v)} y1={34} x2={sx(v)} y2={H - 30} stroke="var(--line)" strokeWidth={v === 1 ? 1.3 : 0.5} strokeDasharray={v === 1 ? '4 3' : undefined} />
            <text x={sx(v)} y={H - 16} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">{v.toFixed(2)}</text>
          </g>
        ))}
        {row.items.map((it, i) => {
          const y = 52 + i * 30
          const good = it.v > 1
          return (
            <g key={it.name}>
              <text x={124} y={y + 3} fontSize={9.5} textAnchor="end" fill="var(--ink)">{it.name}</text>
              <line x1={sx(1)} y1={y} x2={sx(it.v)} y2={y} stroke={good ? GREEN : RED} strokeWidth={8} strokeLinecap="butt" />
              <text x={sx(it.v) + (good ? 7 : -7)} y={y + 3} fontSize={9} textAnchor={good ? 'start' : 'end'} fill="var(--ink)" fontWeight="bold">{it.v.toFixed(2)}</text>
            </g>
          )
        })}
        <text x={18} y={20} fontSize={8.5} fill="var(--ink-soft)">ratio of mean interrupted recall to mean finished recall — N = {row.n} publications</text>
      </svg>

      {which === '0' && (
        <div className="flex flex-col gap-2">
          {ZEIGARNIK.conditions.map((c) => (
            <p key={c.name} className="text-sm leading-relaxed"><strong>{c.name} ({c.ratio.toFixed(2)})</strong> — {c.body}</p>
          ))}
        </div>
      )}

      <p className="text-sm leading-relaxed">
        The direction is the opposite of the staffroom assumption. A <em>relaxed</em> room produces the Zeigarnik effect; a room where the task is framed as a test of ability produces its reverse ({ZEIGARNIK.conditions[2].ratio.toFixed(2)}), with finished tasks better remembered. And achievement motivation, the individual difference this literature spent fifty years on, moves the ratio by at most {fmt(Math.abs(ZEIGARNIK.motivation[0].ratio - ZEIGARNIK.motivation[1].ratio), 2)} — all three levels sit within a hair of 1.00.
      </p>
      <p className="text-sm leading-relaxed">
        Ghibellini and Meier&rsquo;s own explanation for the replication failure is historical rather than statistical. The 1920s experiments ran on a level of experimenter authority that no longer exists — they quote a contemporary report of hearing that &ldquo;professors are not human beings, they are gods&rdquo; — in front of participants who were privileged students at prestigious universities, with no mobile phone and nothing competing for their attention. Task involvement that high is now the thing you have to manufacture.
      </p>
    </Card>
  )
}

// ── Cognitive dissonance: Festinger and Carlsmith's four questions ───────────

function DissonanceBars({ color }: { color: string }) {
  const [qi, setQi] = useState('0')
  const q = FESTINGER.questions[Number(qi)]
  const hasMeans = q.control != null
  const W = 420
  const H = 212
  const sy = (v: number) => H - 60 - ((v + 2) / 4) * (H - 104)
  const bars: [string, number | null, string][] = [
    ['Control', q.control, GREY],
    ['Paid $1', q.one, color],
    ['Paid $20', q.twenty, BLUE],
  ]

  return (
    <Card
      title="Festinger and Carlsmith (1959): the interview"
      color={color}
      note={`Means on the −5 to +5 interview scale, from Table 1 of Festinger & Carlsmith (1959), Journal of Abnormal and Social Psychology 58(2), 203–210. ${FESTINGER.recruited} male Stanford students; ${FESTINGER.discarded} discarded, leaving ${FESTINGER.perCondition} per condition. All tests two-tailed. The paper reports means in the text for the first two questions only; for the other two it gives just the t values, so no bars are drawn there.`}
    >
      <Pills value={qi} options={FESTINGER.questions.map((x, i) => [String(i), x.label] as [string, string])} onChange={setQi} label="Interview question" />

      {hasMeans ? (
        <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label={`${q.label} by condition`}>
          <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
          {[-2, -1, 0, 1, 2].map((v) => (
            <g key={v}>
              <line x1={48} y1={sy(v)} x2={W - 20} y2={sy(v)} stroke="var(--line)" strokeWidth={v === 0 ? 1.3 : 0.5} />
              <text x={42} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">{v > 0 ? `+${v}` : v}</text>
            </g>
          ))}
          {bars.map(([label, v, c], i) => {
            if (v == null) return null
            const x = 76 + i * 106
            const y = sy(v)
            const y0 = sy(0)
            return (
              <g key={label}>
                <rect x={x} y={Math.min(y, y0)} width={62} height={Math.max(2, Math.abs(y - y0))} fill={c} rx={2} />
                <text x={x + 31} y={v > 0 ? y - 6 : y + 13} fontSize={11} textAnchor="middle" fill="var(--ink)" fontWeight="bold">{v > 0 ? `+${v}` : v}</text>
                <text x={x + 31} y={H - 22} fontSize={9.5} textAnchor="middle" fill="var(--ink)" fontWeight="bold">{label}</text>
              </g>
            )
          })}
          <text x={20} y={18} fontSize={8.5} fill="var(--ink-soft)">{q.label} (−5 to +5)</text>
        </svg>
      ) : (
        <p className="text-sm leading-relaxed rounded border p-3" style={{ borderColor: 'var(--line)' }}>
          The paper reports this question in the text by its <em>t</em> values rather than its means, so there is nothing honest to draw. The values are below.
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {q.tests.map((t) => (
          <Stat key={t.pair} label={t.pair} value={`t = ${t.t}, p = ${t.p}`} tone={t.p === '.02' || t.p === '.03' ? GREEN : GREY} />
        ))}
      </div>
      <p className="text-sm leading-relaxed">{q.note}</p>

      <p className="text-sm leading-relaxed">
        The shape of the result is the argument. Being paid <strong>less</strong> to lie changed the private opinion <strong>more</strong>: +{FESTINGER.questions[0].one} against {FESTINGER.questions[0].twenty} for the twenty-dollar group and {FESTINGER.questions[0].control} for controls who never lied at all. Twenty dollars is a reason; one dollar is not, so the one-dollar subject is left holding an action with no justification attached, and the cheapest way out is to decide the tasks really were quite interesting.
      </p>
      <p className="text-sm leading-relaxed">
        What makes this a good experiment rather than a good story is the fourth question. &ldquo;How much they learned&rdquo; was included precisely because dissonance <em>cannot</em> be reduced by moving it, and nothing moved — the largest <em>t</em> for any pair was {FESTINGER.questions[3].tests[0].t}. The effect is specific to the content of the dissonance created, which is what rules out a general good-mood explanation.
      </p>
      <p className="text-sm leading-relaxed">
        They also anticipated the obvious alternative: that the one-dollar subjects simply argued harder and talked themselves into it. Every conversation was tape-recorded and rated blind on five dimensions by two raters (reliabilities {FESTINGER.raterReliability.lo}&ndash;{FESTINGER.raterReliability.hi}, mean {FESTINGER.raterReliability.mean}). The twenty-dollar group scored <em>slightly higher</em> on all five.
      </p>
      <details className="text-sm">
        <summary className="cursor-pointer font-semibold">Who was dropped, and why it matters</summary>
        <ul className="mt-2 list-disc pl-5 leading-relaxed">
          {FESTINGER.discardReasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p className="mt-2 leading-relaxed" style={soft}>
          Eleven of {FESTINGER.recruited} is a 15% exclusion rate, and the exclusions are not random with respect to the manipulation: six of the eleven were in the one-dollar condition. A modern pre-registration would require this decided in advance. It was not.
        </p>
      </details>
    </Card>
  )
}

// ── Cognitive dissonance: the magnitude, as a declared model ─────────────────

function DissonanceDial({ color }: { color: string }) {
  const [justification, setJustification] = useState(0.2)
  const [commitment, setCommitment] = useState(0.8)
  const [importance, setImportance] = useState(0.7)

  // Festinger's own statement of magnitude: dissonance is the ratio of dissonant to consonant
  // cognitions, each weighted by importance. This is that sentence written as arithmetic, with
  // commitment setting how large the dissonant cognition is. It is an illustration, not a
  // measurement: Festinger never put numbers on the terms.
  const dissonant = commitment * importance
  const consonant = justification * importance + 0.08
  const magnitude = dissonant / (dissonant + consonant)
  const W = 400
  const H = 150

  return (
    <Card
      title="Where the pressure comes from"
      color={color}
      note="A declared illustration, not a measurement. Festinger defined the magnitude of dissonance as the proportion of relevant cognitions that are dissonant, each weighted by its importance. The dial below is that definition written as arithmetic so you can push it around; no study has ever put numbers on these terms, and the output is not a prediction about anybody."
    >
      <Slider label="Justification you were given (pay, orders, a good reason)" value={justification} min={0} max={1} step={0.05} onChange={setJustification} show={fmt(justification, 2)} />
      <Slider label="How committed the act was (public, irreversible, freely chosen)" value={commitment} min={0} max={1} step={0.05} onChange={setCommitment} show={fmt(commitment, 2)} />
      <Slider label="How much the belief matters to you" value={importance} min={0.1} max={1} step={0.05} onChange={setImportance} show={fmt(importance, 2)} />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Magnitude of dissonance against justification">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={40} y1={H - 34 - v * (H - 62)} x2={W - 16} y2={H - 34 - v * (H - 62)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={34} y={H - 31 - v * (H - 62)} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">{v}</text>
          </g>
        ))}
        <path
          d={Array.from({ length: 61 }, (_, i) => {
            const j = i / 60
            const d = commitment * importance
            const c = j * importance + 0.08
            const m = d / (d + c)
            return `${i === 0 ? 'M' : 'L'}${40 + j * (W - 56)},${H - 34 - m * (H - 62)}`
          }).join(' ')}
          fill="none"
          stroke={color}
          strokeWidth={2.4}
        />
        <circle cx={40 + justification * (W - 56)} cy={H - 34 - magnitude * (H - 62)} r={5} fill={RED} />
        <text x={40} y={16} fontSize={8.5} fill="var(--ink-soft)">magnitude of dissonance, against justification given →</text>
        <text x={W - 16} y={H - 10} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">more justification</text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Magnitude" value={fmt(magnitude, 2)} tone={magnitude > 0.7 ? RED : magnitude > 0.45 ? color : GREEN} />
        <Stat label="Pressure to change the belief" value={magnitude > 0.7 ? 'high' : magnitude > 0.45 ? 'moderate' : 'low'} />
      </div>

      <p className="text-sm leading-relaxed">
        The consequence worth noticing is how steep the curve is at the left-hand end. The first slice of justification costs more than any later slice, which is why &ldquo;I had to, it was for marks&rdquo; is enough to stop a pupil revising their view of a subject they have just defended in a debate. If you want the arguing to change what someone thinks, the one thing you must not do is give them a reason for arguing.
      </p>
      <p className="text-sm leading-relaxed">
        Note also what the commitment slider does. Dissonance needs the act to have been freely chosen and hard to take back. A pupil told to write the counter-argument feels nothing; a pupil who picked the side, said it aloud to the class, and cannot now pretend otherwise, feels all of it. Everything in the classroom version of this turns on volition — and a pupil who cannot really refuse is not choosing.
      </p>
    </Card>
  )
}

// ── Bernstein: the classification by framing grid ────────────────────────────

const CELLS: Record<string, { name: string; body: string; signs: string[] }> = {
  'C+F+': {
    name: 'Collection code, visible pedagogy',
    body: 'Strong insulation between subjects, strong control over the pedagogic relationship. Bernstein’s "collection code" in its clearest form.',
    signs: [
      'Subjects timetabled separately; teachers identify as "a chemistry teacher" rather than as a teacher',
      'The teacher sets what is covered, in what order, at what pace, and what counts as a right answer',
      'Assessment criteria are explicit and published',
      'Pupils know exactly what is expected of them',
    ],
  },
  'C+F-': {
    name: 'Strong boundaries, loose control',
    body: 'The subject stays sealed off, but inside the lesson pupils hold more of the control over sequence, pace or criteria.',
    signs: [
      'An independent research project inside a single subject',
      'The pupils choose the question; the teacher still owns the discipline',
      'Criteria are often tacit, which is where the equity problem bites',
      'Bernstein’s warning: the pupils who thrive are the ones who can already read the invisible rules',
    ],
  },
  'C-F+': {
    name: 'Weak boundaries, tight control',
    body: 'Subjects are merged into a theme, but the teacher keeps firm hold of selection, sequence, pace and criteria.',
    signs: [
      'A cross-curricular topic with a tightly specified set of tasks and deadlines',
      'The commonest real shape of "interdisciplinary" work in schools',
      'Teachers must negotiate whose content gets cut, which is the part that fails',
      'Often read as integrated; in code terms it is not',
    ],
  },
  'C-F-': {
    name: 'Integrated code, invisible pedagogy',
    body: 'Weak classification and weak framing together. Bernstein called this the integrated code and thought it more theoretical than empirical — he saw very few real examples.',
    signs: [
      'Contents stand in an open relation; the "subject" dissolves into a shared idea',
      'Pupils shape what is studied and how it is judged',
      'Teachers need a shared view of knowledge, so they must actually talk to each other',
      'Vulnerable: the identity is not established and the boundary with the outside world is hard to control',
    ],
  },
}

function BernsteinGrid({ color }: { color: string }) {
  const [c, setC] = useState<'+' | '-'>('+')
  const [f, setF] = useState<'+' | '-'>('+')
  const key = `C${c}F${f}`
  const cell = CELLS[key]
  const W = 330
  const H = 250

  return (
    <Card
      title="Plot a classroom on Bernstein's two axes"
      color={color}
      note="Classification is the strength of the boundary between contents; framing is the strength of control over selection, sequence, pace and evaluative criteria inside the pedagogic relationship. The four cells and their names follow Bernstein's own account; the classroom descriptors are illustrations, not findings."
    >
      <div className="flex flex-wrap gap-4">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Classification by framing grid with the selected cell highlighted">
          <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
          {([['-', '-'], ['+', '-'], ['-', '+'], ['+', '+']] as const).map(([cc, ff]) => {
            const col = cc === '+' ? 1 : 0
            const row = ff === '+' ? 0 : 1
            const on = c === cc && f === ff
            return (
              <g key={`${cc}${ff}`}>
                <rect
                  x={58 + col * 124}
                  y={34 + row * 94}
                  width={116}
                  height={86}
                  fill={on ? color : 'var(--surface)'}
                  stroke="var(--line)"
                  strokeWidth={1}
                  rx={4}
                  opacity={on ? 0.9 : 1}
                />
                <text x={58 + col * 124 + 58} y={34 + row * 94 + 32} fontSize={13} textAnchor="middle" fill={on ? '#fff' : 'var(--ink)'} fontWeight="bold">
                  C{cc} F{ff}
                </text>
                <text x={58 + col * 124 + 58} y={34 + row * 94 + 52} fontSize={8} textAnchor="middle" fill={on ? '#fff' : 'var(--ink-soft)'}>
                  {CELLS[`C${cc}F${ff}`].name.split(',')[0]}
                </text>
              </g>
            )
          })}
          <text x={116} y={26} fontSize={9} textAnchor="middle" fill="var(--ink-soft)">weak classification</text>
          <text x={240} y={26} fontSize={9} textAnchor="middle" fill="var(--ink-soft)">strong classification</text>
          <text x={52} y={80} fontSize={9} textAnchor="end" fill="var(--ink-soft)">strong</text>
          <text x={52} y={92} fontSize={9} textAnchor="end" fill="var(--ink-soft)">framing</text>
          <text x={52} y={174} fontSize={9} textAnchor="end" fill="var(--ink-soft)">weak</text>
          <text x={52} y={186} fontSize={9} textAnchor="end" fill="var(--ink-soft)">framing</text>
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        <Pills value={c} options={[['+', 'Strong classification'], ['-', 'Weak classification']]} onChange={setC} label="Boundary between contents" />
        <Pills value={f} options={[['+', 'Strong framing'], ['-', 'Weak framing']]} onChange={setF} label="Control inside the lesson" />
      </div>

      <div className="rounded border p-3" style={{ borderColor: 'var(--line)' }}>
        <p className="eyebrow">{key}</p>
        <p className="text-sm font-semibold">{cell.name}</p>
        <p className="text-sm leading-relaxed">{cell.body}</p>
        <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
          {cell.signs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <p className="text-sm leading-relaxed">
        The reason this is worth more than the usual traditional-versus-progressive argument is that the two axes move independently. Most of what gets called a shift to progressive teaching is a change of framing with classification untouched, and most of what gets called interdisciplinary is a change of classification with framing untouched. Naming which one you are actually changing tells you which resistance you will meet: weakening classification runs into the timetable and the department, weakening framing runs into assessment.
      </p>
    </Card>
  )
}

// ── Semantic waves ───────────────────────────────────────────────────────────

function SemanticProfile({ color }: { color: string }) {
  const [sel, setSel] = useState('2')
  const [own, setOwn] = useState<number[]>([70, 70, 70, 70, 70, 70, 70])
  const [mode, setMode] = useState<'compare' | 'draw'>('compare')
  const W = 460
  const H = 220
  const n = 7
  const sx = (i: number) => 54 + (i / (n - 1)) * (W - 90)
  const sy = (v: number) => H - 46 - (v / 100) * (H - 86)
  const selIdx = Number(sel)
  const prof = SEMANTIC_PROFILES[selIdx]
  const pts = mode === 'draw' ? own : prof.points
  const range = Math.max(...pts) - Math.min(...pts)

  return (
    <Card
      title="Semantic profiles: flatlines and waves"
      color={color}
      note="The vertical axis combines Maton's two dimensions the way his own diagrams do: high means weaker semantic gravity and stronger semantic density (abstract, condensed), low means stronger gravity and weaker density (concrete, spread out). That combination is a simplification Maton states explicitly. The three named shapes are his; the plotted points are illustrative, because no numeric profile data is published in a form that could be reproduced here."
    >
      <Pills value={mode} options={[['compare', 'Compare the three shapes'], ['draw', 'Draw your own lesson']]} onChange={setMode} label="Mode" />
      {mode === 'compare' && (
        <Pills value={sel} options={SEMANTIC_PROFILES.map((p, i) => [String(i), p.name] as [string, string])} onChange={setSel} label="Profile" />
      )}

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Semantic profile over the course of a lesson">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={46} y1={sy(100)} x2={W - 30} y2={sy(100)} stroke="var(--line)" strokeWidth={0.6} />
        <line x1={46} y1={sy(50)} x2={W - 30} y2={sy(50)} stroke="var(--line)" strokeWidth={0.6} strokeDasharray="4 3" />
        <line x1={46} y1={sy(0)} x2={W - 30} y2={sy(0)} stroke="var(--line)" strokeWidth={0.6} />
        <text x={40} y={sy(96)} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">SG−</text>
        <text x={40} y={sy(88)} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">SD+</text>
        <text x={40} y={sy(10)} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">SG+</text>
        <text x={40} y={sy(2)} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">SD−</text>
        <text x={W - 30} y={H - 12} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">time through the lesson →</text>

        {mode === 'compare' &&
          SEMANTIC_PROFILES.map((p, i) => (
            <path
              key={p.key}
              d={p.points.map((v, j) => `${j === 0 ? 'M' : 'L'}${sx(j)},${sy(v)}`).join(' ')}
              fill="none"
              stroke={i === selIdx ? color : 'var(--line)'}
              strokeWidth={i === selIdx ? 2.6 : 1.2}
            />
          ))}
        {mode === 'draw' && (
          <path d={own.map((v, j) => `${j === 0 ? 'M' : 'L'}${sx(j)},${sy(v)}`).join(' ')} fill="none" stroke={color} strokeWidth={2.6} />
        )}
        {pts.map((v, j) => (
          <circle key={j} cx={sx(j)} cy={sy(v)} r={4} fill={color} />
        ))}
      </svg>

      {mode === 'draw' ? (
        <div className="flex flex-col gap-1">
          {own.map((v, i) => (
            <Slider
              key={i}
              label={`Phase ${i + 1}`}
              value={v}
              min={0}
              max={100}
              step={5}
              onChange={(nv) => setOwn((o) => o.map((x, j) => (j === i ? nv : x)))}
              show={v >= 70 ? 'abstract' : v >= 40 ? 'middle' : 'concrete'}
            />
          ))}
          <div className="flex flex-wrap gap-2">
            <Stat label="Semantic range" value={String(range)} tone={range > 45 ? GREEN : range > 20 ? color : RED} />
            <Stat label="Shape" value={range < 20 ? (own[0] > 50 ? 'high flatline' : 'low flatline') : range < 45 ? 'shallow wave' : 'wave'} />
          </div>
          <p className="text-sm leading-relaxed">
            The diagnostic is the <em>range</em>, not the average. A lesson that sits at 70 throughout and a lesson that sits at 30 throughout are both flatlines, and Maton&rsquo;s claim is that both produce segmented knowledge — the first because nothing is ever attached to a case, the second because nothing is ever packed back into a term the pupil can carry to the next case.
          </p>
        </div>
      ) : (
        <div className="rounded border p-3" style={{ borderColor: 'var(--line)' }}>
          <p className="text-sm font-semibold">{prof.name}</p>
          <p className="text-sm leading-relaxed">{prof.body}</p>
          <p className="mt-1 text-sm leading-relaxed"><strong>What it costs:</strong> {prof.cost}</p>
        </div>
      )}

      <p className="text-sm leading-relaxed">
        The half that gets skipped is always the way back up. Unpacking is natural teaching behaviour — every teacher reaches for an example when a definition lands badly. Repacking is not: it means returning to the technical term <em>after</em> the example has worked and insisting the pupil restate the case in it. Maton&rsquo;s point is that the example only becomes knowledge on the return journey.
      </p>
    </Card>
  )
}

// ── Boudon: decomposing a transition gap ─────────────────────────────────────

function BoudonDecomp({ color }: { color: string }) {
  const [perfGap, setPerfGap] = useState(0.8)
  const [choiceGap, setChoiceGap] = useState(0.3)
  const [threshold, setThreshold] = useState(0.0)

  // A declared toy model of the counterfactual method, not of any real cohort. Performance in
  // each class is standard normal, shifted by perfGap for the higher class. The propensity to
  // continue at a given performance is a probit: Phi(perf - threshold + choiceGap) for the higher
  // class and Phi(perf - threshold) for the lower. Transition rates are computed by integrating
  // over performance on a fixed grid, which is exactly the arithmetic Erikson et al. describe,
  // run on invented distributions.
  const grid = useMemo(() => Array.from({ length: 161 }, (_, i) => -4 + i * 0.05), [])
  const rate = (perfShift: number, choiceShift: number) => {
    let num = 0
    let den = 0
    for (const x of grid) {
      const dens = Math.exp(-0.5 * (x - perfShift) ** 2)
      num += dens * Phi(x - threshold + choiceShift)
      den += dens
    }
    return num / den
  }

  const high = rate(perfGap, choiceGap)
  const low = rate(0, 0)
  const lowWithHighPerf = rate(perfGap, 0)
  const lowWithHighChoice = rate(0, choiceGap)
  const gap = high - low
  const primaryPart = lowWithHighPerf - low
  const secondaryPart = lowWithHighChoice - low
  const total = primaryPart + secondaryPart
  const primaryShare = total > 0 ? primaryPart / total : 0.5

  const W = 440
  const H = 166
  const bars: [string, number, string][] = [
    ['Higher class, as observed', high, color],
    ['Lower class, as observed', low, GREY],
    ['Lower class, given the higher class’s performance', lowWithHighPerf, BLUE],
    ['Lower class, given the higher class’s choices', lowWithHighChoice, GREEN],
  ]

  return (
    <Card
      title="Decompose a transition gap yourself"
      color={color}
      note="A declared toy model: performance is standard normal in both classes and the propensity to continue is a probit function of performance. The arithmetic is exactly the counterfactual method of Erikson, Goldthorpe, Jackson, Yaish & Cox (2005) — swap one class's performance distribution in while holding its choice distribution out, and vice versa — but the distributions are invented, so the output describes no real cohort."
    >
      <Slider label="Performance gap between the classes (SDs)" value={perfGap} min={0} max={1.2} step={0.05} onChange={setPerfGap} show={`${fmt(perfGap, 2)} SD`} />
      <Slider label="Choice gap at equal performance (probit units)" value={choiceGap} min={0} max={1.2} step={0.05} onChange={setChoiceGap} show={fmt(choiceGap, 2)} />
      <Slider label="How selective the transition is" value={threshold} min={-1} max={1.5} step={0.1} onChange={setThreshold} show={threshold > 0.5 ? 'very selective' : threshold > -0.3 ? 'moderate' : 'nearly universal'} />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Observed and counterfactual transition rates">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {bars.map(([label, v, c], i) => {
          const y = 20 + i * 38
          const barMax = W - 236
          return (
            <g key={label}>
              <text x={8} y={y + 3} fontSize={8.5} fill="var(--ink)">{label}</text>
              <rect x={8} y={y + 10} width={barMax} height={12} fill="var(--surface)" stroke="var(--line)" strokeWidth={0.5} rx={2} />
              <rect x={8} y={y + 10} width={Math.max(1, v * barMax)} height={12} fill={c} rx={2} />
              <text x={barMax + 16} y={y + 20} fontSize={10} fill="var(--ink)" fontWeight="bold">{Math.round(v * 100)}%</text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Observed gap" value={`${Math.round(gap * 100)} points`} tone={color} />
        <Stat label="Closed by equalising performance" value={`${Math.round(primaryPart * 100)} points`} tone={BLUE} />
        <Stat label="Closed by equalising choices" value={`${Math.round(secondaryPart * 100)} points`} tone={GREEN} />
        <Stat label="Primary : secondary" value={`${fmt(primaryShare / Math.max(1 - primaryShare, 0.001), 1)} : 1`} />
      </div>

      <p className="text-sm leading-relaxed">
        Two things to notice. First, the counterfactual rates <strong>do not add up</strong> to the observed gap — the two parts together usually overshoot or undershoot it, because performance and choice interact. Any decomposition has to decide what to do with the remainder, and different papers decide differently, which is one reason published shares vary.
      </p>
      <p className="text-sm leading-relaxed">
        Second, drag the selectivity slider. The <em>same</em> performance gap and the <em>same</em> choice gap produce a quite different split depending on where the transition threshold sits, because a probit is steepest in the middle. The primary-secondary share is a property of the branch point as much as of the families passing through it — which is why the figure moves between countries and between transitions without anybody&rsquo;s behaviour changing.
      </p>
      <div className="flex flex-wrap gap-2">
        <Stat label="Erikson et al. (2005), England & Wales at 16" value={`primary ≈ ${BOUDON.erikson2005.ratio}× secondary`} />
        <Stat label="Jackson et al. (2007), transition to A-level" value={`secondary ${BOUDON.jackson2007.lo}–${BOUDON.jackson2007.hi}% of the differential`} />
      </div>
    </Card>
  )
}

// ── 4C/ID: a blueprint with fading support ───────────────────────────────────

function FourCidBlueprint({ color }: { color: string }) {
  const [classes, setClasses] = useState(3)
  const [perClass, setPerClass] = useState(4)
  const [comp, setComp] = useState('0')

  const W = 460
  const H = 180
  const tasks: { cls: number; idx: number; support: number }[] = []
  for (let c = 0; c < classes; c++) {
    for (let i = 0; i < perClass; i++) {
      tasks.push({ cls: c, idx: i, support: perClass === 1 ? 0 : 1 - i / (perClass - 1) })
    }
  }
  const colW = (W - 48) / tasks.length
  const component = FOURCID.components[Number(comp)]

  return (
    <Card
      title="The blueprint: task classes and fading support"
      color={color}
      note="The structure follows van Merriënboer, Clark & de Croock (2002), Blueprints for complex learning: the 4C/ID-model, Educational Technology Research and Development 50(2), 39–64. The bar heights show the model's defining pattern — support fades to zero inside each task class, then the next class raises the difficulty and support returns — not data from any study."
    >
      <Slider label="Task classes (rungs of difficulty)" value={classes} min={2} max={5} step={1} onChange={setClasses} show={String(classes)} />
      <Slider label="Learning tasks per class" value={perClass} min={2} max={6} step={1} onChange={setPerClass} show={String(perClass)} />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Support fading within each task class, resetting at each new class">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={34} y1={H - 44} x2={W - 12} y2={H - 44} stroke="var(--line)" strokeWidth={0.8} />
        <text x={28} y={44} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">all</text>
        <text x={28} y={H - 48} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)">none</text>
        <text x={6} y={H - 26} fontSize={8.5} fill="var(--ink-soft)">support given to the learner, task by task →</text>
        {tasks.map((t, i) => {
          const h = Math.max(3, t.support * (H - 96))
          const x = 34 + i * colW
          const first = t.idx === 0
          return (
            <g key={i}>
              {first && t.cls > 0 && <line x1={x - 2} y1={32} x2={x - 2} y2={H - 44} stroke="var(--line)" strokeWidth={1} strokeDasharray="3 3" />}
              <rect x={x + 1} y={H - 44 - h} width={Math.max(3, colW - 3)} height={h} fill={color} opacity={0.35 + 0.65 * t.support} rx={1.5} />
              {first && (
                <text x={x + 2} y={26} fontSize={8.5} fill="var(--ink)" fontWeight="bold">Class {t.cls + 1}</text>
              )}
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-2">
        {FOURCID.supportLevels.map((s, i) => (
          <Stat key={s.name} label={s.name} value={`learner does ${s.learner}%`} tone={i === 0 ? BLUE : i === FOURCID.supportLevels.length - 1 ? GREEN : undefined} />
        ))}
      </div>

      <Pills value={comp} options={FOURCID.components.map((c, i) => [String(i), c.name] as [string, string])} onChange={setComp} label="Component" />
      <div className="rounded border p-3" style={{ borderColor: 'var(--line)' }}>
        <p className="eyebrow">{component.tag}</p>
        <p className="text-sm leading-relaxed">{component.body}</p>
        <p className="mt-1 text-sm leading-relaxed" style={soft}>{component.detail}</p>
      </div>

      <p className="text-sm leading-relaxed">
        The sawtooth is the whole design. A single long fade from heavy scaffolding to none is <em>not</em> 4C/ID; the support has to come back every time the difficulty steps up, because a learner who is fluent at class 2 is a novice again at class 3. Teachers who scaffold once at the start of a unit and withdraw steadily are drawing the straight diagonal, which is the thing the model was written against.
      </p>
      <p className="text-sm leading-relaxed">
        The difficulty is cost. Each task class needs its own authentic whole task, its own supportive information, and a decision about which routines get procedural information and which get part-task drill. The meta-analysis of programmes built this way reports d = {FOURCID.metaD}, with the level of study a significant moderator in favour of higher education — where there are course teams with the time to build it.
      </p>
    </Card>
  )
}

// Keep the Bernstein case-study figures reachable from the guide text without a second import.
export const BERNSTEIN_CASE_TOTAL = BERNSTEIN_CASE.total
