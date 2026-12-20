import { useEffect, useMemo, useRef, useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt, soft } from './kit'
import {
  ACTR,
  RIF_MODERATORS,
  RIF_RAW,
  RIF_STRENGTH,
  SLAMECKA,
  SOHN_LOCATION_TARGET,
  SOHN_PERSON_TARGET,
  SOHN_SLOPES,
  expRetention,
  fanLatency,
  powerRetention,
  proportionalLoss,
} from '../../lib/memory/models'

// Labs for the four memory laws on the learning-theories shelf. Where a lab plots data it
// plots published data and says whose; where it plots a model it says it is a model.

type MemBlockType = Extract<Block, { t: 'mem-lab' }>

export default function MemBlock({ block, color }: { block: MemBlockType; color: string }) {
  switch (block.viz) {
    case 'jost-curves':
      return <JostCurves color={color} />
    case 'jost-degree':
      return <JostDegree color={color} />
    case 'tap-crossover':
      return <TapCrossover color={color} />
    case 'tap-diagnosticity':
      return <TapDiagnosticity color={color} />
    case 'rif-paradigm':
      return <RifParadigm color={color} />
    case 'rif-moderators':
      return <RifModerators color={color} />
    case 'fan-network':
      return <FanNetwork color={color} />
    case 'fan-model':
      return <FanModel color={color} />
  }
}

// ── Jost's law: two traces of equal strength and different ages ────────────

const K = 0.45 // decay exponent, illustrative
const AGE = 40 // how much older the old trace is, in arbitrary units of time
const CROSS = 20 // the moment the two traces are equally strong
const N_OLD = 100
const YOUNG = '#2f9e6e' // younger trace, kept distinct from the purple of the older one

function JostCurves({ color }: { color: string }) {
  const [form, setForm] = useState<'power' | 'exp'>('power')
  const [t, setT] = useState(CROSS)
  const [playing, setPlaying] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    if (!playing) return
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setT((v) => {
        const next = v + dt * 14
        if (next >= 120) {
          setPlaying(false)
          return 120
        }
        return next
      })
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [playing])

  // Old trace was learned AGE units before the new one; the new one is scaled so the two are
  // exactly equal in strength at t = CROSS, which is the premise Jost's law starts from.
  const { old: fOld, fresh: fNew } = useMemo(() => {
    if (form === 'power') {
      const nNew = N_OLD * Math.pow((CROSS + AGE) / CROSS, -K)
      return {
        old: (x: number) => powerRetention(N_OLD, K, x + AGE),
        fresh: (x: number) => powerRetention(nNew, K, x),
      }
    }
    // Exponential with one rate constant: equal strength now means identical from now on.
    const rate = 0.014
    const nNew = N_OLD * Math.exp(-rate * (CROSS + AGE)) / Math.exp(-rate * CROSS)
    return {
      old: (x: number) => expRetention(N_OLD, rate, x + AGE),
      fresh: (x: number) => expRetention(nNew, rate, x),
    }
  }, [form])

  const W = 460
  const H = 220
  const T_MAX = 120
  const sx = (x: number) => 44 + (x / T_MAX) * (W - 60)
  const sy = (y: number) => H - 30 - (y / 46) * (H - 48)
  const path = (f: (x: number) => number) => {
    let d = ''
    for (let i = 0; i <= 240; i++) {
      const x = 1 + (T_MAX - 1) * (i / 240)
      const y = Math.min(46, f(x))
      d += `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`
    }
    return d
  }

  const lossOld = proportionalLoss(fOld, t, 10)
  const lossNew = proportionalLoss(fNew, t, 10)
  const equalNow = Math.abs(fOld(t) - fNew(t)) < 0.25

  return (
    <Card
      title="Two memories of equal strength and different ages"
      color={color}
      note="A model, drawn with the power function Wixted uses to illustrate the law: R(t) = N₁·t⁻ᵏ. The point is the comparison, not the numbers. Both traces are at exactly the same strength at time 20; watch what happens after."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Pills
          value={form}
          options={[['power', 'Power decay'], ['exp', 'Exponential decay']]}
          onChange={(v) => { setForm(v); setT(CROSS); setPlaying(false) }}
          label="Form of the forgetting function"
        />
        <button
          type="button"
          onClick={() => { if (t >= 119) setT(CROSS); setPlaying(!playing) }}
          className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
          style={{ borderColor: 'var(--line)', background: playing ? 'var(--ink)' : 'var(--surface)', color: playing ? 'var(--surface)' : 'var(--ink)' }}
        >
          {playing ? 'Pause' : 'Run time forward'}
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Two forgetting curves of equal strength at time twenty, one older than the other">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 10, 20, 30, 40].map((v) => (
          <g key={v}>
            <line x1={44} y1={sy(v)} x2={W - 16} y2={sy(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={38} y={sy(v) + 3} fontSize={9} textAnchor="end" fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        <text x={10} y={14} fontSize={9} fill="var(--ink-soft)">
          items recalled
        </text>
        <path d={path(fOld)} fill="none" stroke="#7b4fc9" strokeWidth={2.2} />
        <path d={path(fNew)} fill="none" stroke={YOUNG} strokeWidth={2.2} strokeDasharray="6 3" />
        <line x1={sx(CROSS)} y1={18} x2={sx(CROSS)} y2={H - 30} stroke="var(--ink)" strokeWidth={0.8} strokeDasharray="3 4" opacity={0.5} />
        <text x={sx(CROSS) + 4} y={26} fontSize={9} fill="var(--ink-soft)">
          equal strength
        </text>
        {/* the moving present */}
        <line x1={sx(t)} y1={18} x2={sx(t)} y2={H - 30} stroke="#c0392b" strokeWidth={1.4} />
        <circle cx={sx(t)} cy={sy(Math.min(46, fOld(t)))} r={4} fill="#7b4fc9" />
        <circle cx={sx(t)} cy={sy(Math.min(46, fNew(t)))} r={4} fill={YOUNG} />
        <text x={sx(t) + 5} y={H - 36} fontSize={9} fill="#c0392b" fontWeight="bold">
          now
        </text>
        <text x={W - 16} y={H - 12} fontSize={9} textAnchor="end" fill="var(--ink-soft)">
          time →
        </text>
        <g fontSize={9.5}>
          <rect x={sx(72)} y={28} width={10} height={3} fill="#7b4fc9" />
          <text x={sx(72) + 14} y={32} fill="var(--ink)">
            older trace (learned {AGE} units earlier)
          </text>
          <rect x={sx(72)} y={42} width={10} height={3} fill={YOUNG} />
          <text x={sx(72) + 14} y={46} fill="var(--ink)">
            younger trace
          </text>
        </g>
      </svg>

      <Slider label="Time" value={t} min={1} max={120} step={0.5} onChange={(v) => { setPlaying(false); setT(v) }} show={`t = ${fmt(t, 0)}`} />

      <div className="flex flex-wrap gap-2">
        <Stat label="Older trace, strength" value={fmt(fOld(t), 1)} />
        <Stat label="Younger trace, strength" value={fmt(fNew(t), 1)} />
        <Stat label="Older: % lost over next 10" value={`${fmt(lossOld, 1)}%`} tone="#7b4fc9" />
        <Stat label="Younger: % lost over next 10" value={`${fmt(lossNew, 1)}%`} tone={color} />
      </div>

      {form === 'power' ? (
        <p className="text-sm leading-relaxed">
          {t < CROSS - 1
            ? 'Before the crossing the younger trace is still ahead on raw strength. Jost says nothing about this part of the picture — the law only speaks about two traces of EQUAL strength.'
            : equalNow
              ? 'Here they are equal. Jost\u2019s law makes its claim from exactly this moment: from here, the older one will decay more slowly.'
              : `Past the crossing the older trace is losing ${fmt(lossOld, 1)}% of itself per ten units while the younger loses ${fmt(lossNew, 1)}%. Same strength a moment ago, different futures.`}
        </p>
      ) : (
        <p className="text-sm leading-relaxed">
          With one exponential rate, equal strength means an identical future: the two curves lie on top of each other from the crossing onwards, and the older trace has no advantage at all. This is Simon&rsquo;s (1966) point, and it is why Jost&rsquo;s law is incompatible with simple exponential forgetting. The law is not a description of a curve — it is a constraint on which curves can be true.
        </p>
      )}
    </Card>
  )
}

function JostDegree({ color }: { color: string }) {
  const rows = [
    { label: 'Lower degree of learning', day1: SLAMECKA.day1Drop.low, after: SLAMECKA.afterDay1PerDay.low, tone: '#d9534f' },
    { label: 'Higher degree of learning', day1: SLAMECKA.day1Drop.high, after: SLAMECKA.afterDay1PerDay.high, tone: '#2f9e6e' },
  ]
  return (
    <Card
      title="Does learning something better make it fade more slowly?"
      color={color}
      note="Data from Slamecka & McElree (1983), as reported by Wixted (2004). This is one of the two mechanisms that could produce Jost's law, and it is the one the field has never agreed about."
    >
      <div className="flex flex-col gap-3">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="flex justify-between text-xs font-bold">
              <span>{r.label}</span>
              <span className="font-mono" style={soft}>
                {r.day1}% lost on day 1 · then {r.after}% per day
              </span>
            </p>
            <div className="mt-1 h-3 overflow-hidden rounded-full" style={{ background: 'var(--paper-2)' }}>
              <div className="h-full rounded-full" style={{ width: `${r.day1}%`, background: r.tone }} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Stat label="Day-1 gap" value={`${SLAMECKA.day1Drop.low - SLAMECKA.day1Drop.high} points`} tone={color} />
        <Stat label="Gap after day 1" value={`${fmt(SLAMECKA.afterDay1PerDay.low - SLAMECKA.afterDay1PerDay.high, 1)} points/day`} />
      </div>
      <p className="text-sm leading-relaxed">
        The effect is real but small, and it shrinks sharply after the first day. Wixted reports that Anderson (2000), reviewing the same kind of evidence, concluded a higher degree of learning does <em>not</em> reliably slow the rate of forgetting, while Wixted&rsquo;s own reading of it is that it does, &ldquo;though the effect is modest&rdquo;. Two careful people, one body of data, opposite summaries — which is worth seeing plainly, because the classroom advice that follows from each is different.
      </p>
    </Card>
  )
}

// ── Transfer-appropriate processing ────────────────────────────────────────

type Enc = 'semantic' | 'rhyme'
type Test = 'standard' | 'rhyme'

function TapCrossover({ color }: { color: string }) {
  const [enc, setEnc] = useState<Enc>('semantic')
  const [test, setTest] = useState<Test>('standard')
  const match = enc === test || (enc === 'semantic' && test === 'standard')
  // Schematic heights only: the direction of the Morris et al. (1977) result, not their data.
  const h = (e: Enc, t: Test) => (e === 'semantic' ? (t === 'standard' ? 0.82 : 0.45) : t === 'standard' ? 0.58 : 0.72)

  return (
    <Card
      title="The crossover"
      color={color}
      note="Schematic. The bars show the DIRECTION of the interaction Morris, Bransford & Franks (1977) reported, not their published percentages, which are not reproduced here. What matters is that the lines cross: no single encoding task is best."
    >
      <div className="flex flex-wrap gap-2">
        <Pills value={enc} options={[['semantic', 'Study: meaning'], ['rhyme', 'Study: rhyme']]} onChange={setEnc} label="Encoding task" />
        <Pills value={test} options={[['standard', 'Test: standard recognition'], ['rhyme', 'Test: rhyme recognition']]} onChange={setTest} label="Test type" />
      </div>

      <svg viewBox="0 0 470 220" width={470} className="max-w-full" role="img" aria-label="Crossover interaction between encoding task and test type">
        <rect x={0} y={0} width={470} height={220} fill="var(--paper-2)" rx={6} />
        <line x1={60} y1={180} x2={400} y2={180} stroke="var(--ink)" strokeWidth={1} />
        <line x1={60} y1={24} x2={60} y2={180} stroke="var(--ink)" strokeWidth={1} />
        <text x={14} y={100} fontSize={10} fill="var(--ink-soft)" transform="rotate(-90 14 100)" textAnchor="middle">
          memory performance
        </text>
        {(['standard', 'rhyme'] as Test[]).map((tt, i) => (
          <text key={tt} x={150 + i * 180} y={198} fontSize={10.5} textAnchor="middle" fill="var(--ink)" fontWeight={tt === test ? 'bold' : 'normal'}>
            {tt === 'standard' ? 'standard recognition test' : 'rhyme recognition test'}
          </text>
        ))}
        {(['semantic', 'rhyme'] as Enc[]).map((ee) => {
          const y1 = 180 - h(ee, 'standard') * 150
          const y2 = 180 - h(ee, 'rhyme') * 150
          const c = ee === 'semantic' ? '#3b6fd8' : '#e07b2a'
          return (
            <g key={ee} opacity={ee === enc ? 1 : 0.35}>
              <line x1={150} y1={y1} x2={330} y2={y2} stroke={c} strokeWidth={ee === enc ? 3 : 2} />
              <circle cx={150} cy={y1} r={5} fill={c} />
              <circle cx={330} cy={y2} r={5} fill={c} />
              <text x={340} y={y2 + 4} fontSize={10} fill={c} fontWeight="bold">
                {ee === 'semantic' ? 'studied for meaning' : 'studied for rhyme'}
              </text>
            </g>
          )
        })}
        <circle cx={test === 'standard' ? 150 : 330} cy={180 - h(enc, test) * 150} r={9} fill="none" stroke="#c0392b" strokeWidth={2} />
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Encoding" value={enc === 'semantic' ? 'meaning (deep)' : 'rhyme (shallow)'} />
        <Stat label="Test demands" value={test === 'standard' ? 'meaning' : 'sound'} />
        <Stat label="Processing match" value={match ? 'aligned' : 'mismatched'} tone={match ? '#2f9e6e' : '#c0392b'} />
      </div>
      <p className="text-sm leading-relaxed">
        {enc === 'rhyme' && test === 'rhyme'
          ? 'The cell that killed the simple depth story. Shallow, sound-based study beats deep, meaning-based study — because the test asks about sound. Depth did not get worse; the test changed.'
          : enc === 'semantic' && test === 'standard'
            ? 'The famous levels-of-processing result, and the only cell most courses ever show. Deep study wins, and the conclusion drawn is that deep study always wins.'
            : 'A mismatched cell. Whatever was encoded is not what the test is asking for, and performance drops regardless of how deep the encoding was.'}
      </p>
    </Card>
  )
}

function TapDiagnosticity({ color }: { color: string }) {
  const [competitors, setCompetitors] = useState(1)
  const [overlap, setOverlap] = useState(0.8)
  // A toy model, not a published one: a cue that matches the target well still fails if it
  // matches many competitors equally well. Probability of landing on the target is the
  // target's share of the matching set.
  const pTarget = overlap / (overlap + competitors * overlap * 0.95)
  return (
    <Card
      title="Match is not enough: Nairne's objection"
      color={color}
      note="A toy model written to make the argument visible, not a published equation. Nairne (2002) argues that what predicts retrieval is not how well a cue matches the target, but how well it DISCRIMINATES the target from everything else the cue also matches."
    >
      <Slider label="Encoding–retrieval overlap" value={overlap} min={0.1} max={1} step={0.05} onChange={setOverlap} show={`${(overlap * 100).toFixed(0)}%`} />
      <Slider label="Other items the cue matches just as well" value={competitors} min={0} max={12} step={1} onChange={setCompetitors} show={String(competitors)} />
      <svg viewBox="0 0 420 130" width={440} className="max-w-full" role="img" aria-label="A cue matching a target and a number of competitors">
        <rect x={0} y={0} width={420} height={130} fill="var(--paper-2)" rx={6} />
        <circle cx={60} cy={65} r={20} fill={color} />
        <text x={60} y={69} fontSize={10} textAnchor="middle" fill="var(--surface)" fontWeight="bold">
          cue
        </text>
        <g>
          <line x1={80} y1={65} x2={200} y2={34} stroke="#2f9e6e" strokeWidth={1 + overlap * 3} />
          <circle cx={212} cy={32} r={11} fill="#2f9e6e" />
          <text x={228} y={36} fontSize={10} fill="var(--ink)" fontWeight="bold">
            target
          </text>
        </g>
        {Array.from({ length: competitors }, (_, i) => {
          const y = 56 + (i % 6) * 12
          const x = 200 + Math.floor(i / 6) * 90
          return (
            <g key={i}>
              <line x1={80} y1={65} x2={x - 10} y2={y} stroke="#c0392b" strokeWidth={0.6 + overlap * 2} opacity={0.6} />
              <circle cx={x} cy={y} r={5} fill="#c0392b" opacity={0.75} />
            </g>
          )
        })}
        {competitors > 0 && (
          <text x={410} y={120} fontSize={9.5} textAnchor="end" fill="#c0392b">
            {competitors} competitor{competitors > 1 ? 's' : ''} the cue fits as well
          </text>
        )}
      </svg>
      <div className="flex flex-wrap gap-2">
        <Stat label="Overlap with target" value={`${(overlap * 100).toFixed(0)}%`} tone="#2f9e6e" />
        <Stat label="Chance of landing on it" value={`${(pTarget * 100).toFixed(0)}%`} tone={pTarget < 0.4 ? '#c0392b' : undefined} />
      </div>
      <p className="text-sm leading-relaxed">
        Hold the overlap at its maximum and add competitors: the match is perfect and the cue still fails. This is cue overload, and it is why Nairne calls the encoding–retrieval match a myth — not false, but not the thing doing the work. Baddeley &amp; Hitch (2017) put the practical version of the same complaint: the idea of transfer-appropriate processing &ldquo;is an important reminder that retrieval needs to be considered, but leaves open the question of how to determine transfer appropriateness.&rdquo;
      </p>
    </Card>
  )
}

// ── Retrieval-induced forgetting ───────────────────────────────────────────

const RIF_SET = [
  { cat: 'FRUIT', items: ['orange', 'banana', 'lemon', 'cherry'], practised: true },
  { cat: 'TOOL', items: ['hammer', 'drill', 'pliers', 'chisel'], practised: false },
]

function RifParadigm({ color }: { color: string }) {
  const [phase, setPhase] = useState(0)
  const [controlled, setControlled] = useState(true)
  const phases = [
    { t: 'Study', d: 'Participants study category–exemplar pairs from several categories. At this point every item has been seen once and nothing has been practised.' },
    { t: 'Retrieval practice', d: 'Half the items from half the categories are retrieved repeatedly, with a stem cue: FRUIT – or___. Those are the Rp+ items. The unpractised items from the SAME category are the Rp− items. Everything in the untouched categories is Nrp, the baseline.' },
    { t: 'Final test', d: 'Everything is tested. Rp+ items are better remembered, which surprises nobody. The finding is that Rp− items are remembered WORSE than Nrp items — worse than if their category had never been practised at all.' },
  ]
  const p = phases[Math.min(phase, 2)]
  const raw = controlled ? RIF_RAW.controlled : RIF_RAW.uncontrolled

  const label = (ci: number, ii: number) => {
    if (!RIF_SET[ci].practised) return 'Nrp'
    return ii < 2 ? 'Rp+' : 'Rp−'
  }
  const tone: Record<string, string> = { 'Rp+': '#2f9e6e', 'Rp−': '#c0392b', Nrp: '#6b6b66' }

  return (
    <Card
      title="The retrieval-practice paradigm"
      color={color}
      note="Three phases, two of which everyone expects. Percentages at the final test are the meta-analytic raw mean differences from Murayama et al. (2014), not a single study."
    >
      <div className="flex flex-wrap gap-1.5">
        {phases.map((x, i) => (
          <button
            key={x.t}
            type="button"
            onClick={() => setPhase(i)}
            className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
            style={{ borderColor: 'var(--line)', background: i === phase ? 'var(--ink)' : 'var(--surface)', color: i === phase ? 'var(--surface)' : 'var(--ink)' }}
          >
            <span className="font-mono opacity-60">{i + 1}</span> {x.t}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {RIF_SET.map((c, ci) => (
          <div key={c.cat} className="rounded-[var(--radius)] border p-2.5" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
            <p className="eyebrow">{c.cat}</p>
            <div className="mt-1.5 flex flex-col gap-1">
              {c.items.map((it, ii) => {
                const l = label(ci, ii)
                const lit = phase === 0 ? true : phase === 1 ? l === 'Rp+' : true
                const dim = phase === 1 && l !== 'Rp+'
                return (
                  <div
                    key={it}
                    className="flex items-center justify-between rounded px-2 py-1 text-xs transition-opacity"
                    style={{
                      background: phase >= 1 && l === 'Rp+' ? 'color-mix(in srgb, #2f9e6e 18%, var(--surface))' : phase === 2 && l === 'Rp−' ? 'color-mix(in srgb, #c0392b 16%, var(--surface))' : 'var(--surface)',
                      opacity: dim ? 0.4 : lit ? 1 : 0.5,
                    }}
                  >
                    <span className="font-mono">{it}</span>
                    {phase >= 1 && (
                      <span className="font-mono text-[10px] font-bold" style={{ color: tone[l] }}>
                        {l}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="font-bold">{p.t}</p>
      <p className="text-sm leading-relaxed">{p.d}</p>

      {phase === 2 && (
        <>
          <Pills
            value={controlled ? 'y' : 'n'}
            options={[['y', 'Output interference controlled'], ['n', 'Not controlled']]}
            onChange={(v) => setControlled(v === 'y')}
            label="Final test design"
          />
          <svg viewBox="0 0 500 110" width={500} className="max-w-full" role="img" aria-label="Recall of baseline versus unpractised same-category items">
            <rect x={0} y={0} width={500} height={110} fill="var(--paper-2)" rx={6} />
            <rect x={60} y={24} width={240} height={22} fill="#6b6b66" rx={3} />
            <text x={306} y={40} fontSize={10.5} fill="var(--ink)">
              Nrp (baseline)
            </text>
            <rect x={60} y={58} width={240 - raw.pct * 6} height={22} fill="#c0392b" rx={3} />
            <text x={306} y={74} fontSize={10.5} fill="var(--ink)">
              Rp− (same category, unpractised)
            </text>
            <line x1={300 - raw.pct * 6} y1={52} x2={300} y2={52} stroke="var(--ink)" strokeWidth={1} />
            <text x={300 - raw.pct * 3} y={100} fontSize={10} textAnchor="middle" fill="#c0392b" fontWeight="bold">
              −{raw.pct} percentage points
            </text>
          </svg>
          <div className="flex flex-wrap gap-2">
            <Stat label="Raw cost to Rp− items" value={`${raw.pct} pp`} tone="#c0392b" />
            <Stat label="95% CI" value={`[${raw.lo}, ${raw.hi}]`} />
            <Stat label="Samples" value={`k = ${raw.k}`} />
          </div>
          <p className="text-xs leading-relaxed" style={soft}>
            Across every sample that reported raw percentages (k = {RIF_RAW.all.k}) the average cost was {RIF_RAW.all.pct} percentage points, 95% CI [{RIF_RAW.all.lo}, {RIF_RAW.all.hi}]. Over half of that disappears once the test stops letting the practised items be recalled first.
          </p>
        </>
      )}
    </Card>
  )
}

function RifModerators({ color }: { color: string }) {
  const [open, setOpen] = useState<string | null>('Output interference controlled')
  const W = 440
  const x0 = 210
  const sx = (g: number) => x0 + ((g + 0.2) / 0.95) * (W - x0 - 54)
  const row = 22
  const H = RIF_MODERATORS.length * row + 34

  return (
    <Card
      title="Where the effect is, and where it isn't"
      color={color}
      note="Hedges's g with 95% confidence intervals, from Murayama, Miyatsu, Buchli & Storm (2014), Psychological Bulletin. Tap a row for the statistics behind it. An interval crossing zero means the effect was not detected in that subset."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Forest plot of retrieval-induced forgetting effect sizes by moderator">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <line x1={sx(0)} y1={16} x2={sx(0)} y2={H - 20} stroke="var(--ink)" strokeWidth={1} opacity={0.6} />
        {[0, 0.2, 0.5, 0.8].map((v) => (
          <text key={v} x={sx(v)} y={H - 8} fontSize={8.5} textAnchor="middle" fill="var(--ink-soft)">
            {v.toFixed(1)}
          </text>
        ))}
        <text x={sx(0.2)} y={12} fontSize={8} textAnchor="middle" fill="var(--ink-soft)">
          small
        </text>
        <text x={sx(0.5)} y={12} fontSize={8} textAnchor="middle" fill="var(--ink-soft)">
          medium
        </text>
        {RIF_MODERATORS.map((m, i) => {
          const y = 28 + i * row
          const null0 = m.lo <= 0
          return (
            <g key={m.label} onClick={() => setOpen(open === m.label ? null : m.label)} style={{ cursor: 'pointer' }}>
              <rect x={0} y={y - 9} width={W} height={row - 2} fill={open === m.label ? color : 'transparent'} opacity={open === m.label ? 0.1 : 0} />
              <text x={6} y={y + 3} fontSize={9.5} fill="var(--ink)" fontWeight={open === m.label ? 'bold' : 'normal'}>
                {m.label}
              </text>
              <text x={x0 - 8} y={y + 3} fontSize={8.5} textAnchor="end" fill="var(--ink-soft)" fontFamily="ui-monospace, monospace">
                k={m.k}
              </text>
              <line x1={sx(m.lo)} y1={y} x2={sx(m.hi)} y2={y} stroke={null0 ? '#9a9a94' : color} strokeWidth={1.6} />
              <line x1={sx(m.lo)} y1={y - 3} x2={sx(m.lo)} y2={y + 3} stroke={null0 ? '#9a9a94' : color} strokeWidth={1.6} />
              <line x1={sx(m.hi)} y1={y - 3} x2={sx(m.hi)} y2={y + 3} stroke={null0 ? '#9a9a94' : color} strokeWidth={1.6} />
              <rect x={sx(m.g) - 3.5} y={y - 3.5} width={7} height={7} fill={null0 ? '#9a9a94' : color} />
              <text x={W - 48} y={y + 3} fontSize={8.5} fill="var(--ink)" fontFamily="ui-monospace, monospace">
                {m.g.toFixed(2)}
              </text>
            </g>
          )
        })}
      </svg>
      {open && (
        <div className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
          <p className="text-sm font-bold">{open}</p>
          <p className="mt-1 text-xs leading-relaxed" style={soft}>
            {RIF_MODERATORS.find((m) => m.label === open)?.note}
          </p>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {RIF_STRENGTH.map((s) => (
          <Stat key={s.label} label={`RIF ~ Rp+ gain · ${s.label}`} value={`B = ${s.B.toFixed(2)} [${s.lo.toFixed(2)}, ${s.hi.toFixed(2)}]`} tone={s.lo > 0 ? '#e07b2a' : '#2f9e6e'} />
        ))}
      </div>
      <p className="text-xs leading-relaxed" style={soft}>
        The three statistics above are the test of strength independence. Across all samples, the more Rp+ items were strengthened the more Rp− items were forgotten — which looks like competition rather than inhibition. Restrict the analysis to studies that controlled output interference and the relationship vanishes.
      </p>
    </Card>
  )
}

// ── The fan effect ─────────────────────────────────────────────────────────

function FanNetwork({ color }: { color: string }) {
  const [pf, setPf] = useState(2)
  const [lf, setLf] = useState(2)
  const sPerson = ACTR.S - Math.log(pf)
  const sLoc = ACTR.S - Math.log(lf)

  return (
    <Card
      title="Why more knowledge can mean slower retrieval"
      color={color}
      note="The network ACT-R assumes. Associative strength from a concept to one of its facts is S − ln(n), where n is the number of facts attached to that concept: every new fact about a person takes strength away from all the others."
    >
      <div className="flex flex-wrap gap-3">
        <Slider label="Facts about the person" value={pf} min={1} max={6} step={1} onChange={setPf} show={String(pf)} />
        <Slider label="Facts about the location" value={lf} min={1} max={6} step={1} onChange={setLf} show={String(lf)} />
      </div>
      <svg viewBox="0 0 440 220" width={460} className="max-w-full" role="img" aria-label="Fan diagram: a person node and a location node each linked to several facts">
        <rect x={0} y={0} width={440} height={220} fill="var(--paper-2)" rx={6} />
        <circle cx={60} cy={60} r={24} fill={color} />
        <text x={60} y={64} fontSize={10} textAnchor="middle" fill="var(--surface)" fontWeight="bold">
          lawyer
        </text>
        <circle cx={60} cy={168} r={24} fill="#e07b2a" />
        <text x={60} y={172} fontSize={10} textAnchor="middle" fill="var(--surface)" fontWeight="bold">
          park
        </text>
        {Array.from({ length: pf }, (_, i) => {
          const y = 24 + i * (100 / Math.max(1, pf))
          return (
            <g key={`p${i}`}>
              <line x1={84} y1={60} x2={236} y2={y} stroke={color} strokeWidth={0.6 + sPerson * 1.1} opacity={0.85} />
              <rect x={240} y={y - 8} width={74} height={16} rx={3} fill="var(--surface)" stroke="var(--line)" />
              <text x={246} y={y + 4} fontSize={8.5} fill="var(--ink)">
                fact {i + 1}
              </text>
            </g>
          )
        })}
        {Array.from({ length: lf }, (_, i) => {
          const y = 132 + i * (76 / Math.max(1, lf))
          return (
            <g key={`l${i}`}>
              <line x1={84} y1={168} x2={236} y2={y} stroke="#e07b2a" strokeWidth={0.6 + sLoc * 1.1} opacity={0.85} />
              <rect x={240} y={y - 8} width={74} height={16} rx={3} fill="var(--surface)" stroke="var(--line)" />
              <text x={246} y={y + 4} fontSize={8.5} fill="var(--ink)">
                fact {i + 1}
              </text>
            </g>
          )
        })}
        <text x={330} y={56} fontSize={9.5} fill={color} fontFamily="ui-monospace, monospace">
          S−ln({pf}) = {sPerson.toFixed(2)}
        </text>
        <text x={330} y={176} fontSize={9.5} fill="#e07b2a" fontFamily="ui-monospace, monospace">
          S−ln({lf}) = {sLoc.toFixed(2)}
        </text>
      </svg>
      <p className="text-sm leading-relaxed">
        At a fan of one the link carries strength {(ACTR.S - Math.log(1)).toFixed(2)}. At a fan of six it carries {(ACTR.S - Math.log(6)).toFixed(2)} — and because the relationship is logarithmic, the first extra fact costs far more than the sixth. That is the shape to remember: the damage is front-loaded.
      </p>
    </Card>
  )
}

function FanModel({ color }: { color: string }) {
  const [cond, setCond] = useState<'person' | 'location'>('person')
  const [ff, setFf] = useState(2)
  const [nf, setNf] = useState(2)
  const [equalW] = useState(false)
  const I = ACTR.intercept[cond]
  const pred = fanLatency(ff, nf, { intercept: I, Wf: equalW ? ACTR.Weq : ACTR.Wf, Wn: equalW ? ACTR.Weq : ACTR.Wn })
  const observed = (cond === 'person' ? SOHN_PERSON_TARGET : SOHN_LOCATION_TARGET)[nf - 1][ff - 1]
  const slopes = SOHN_SLOPES[cond]

  return (
    <Card
      title="Run the model"
      color={color}
      note="The published ACT-R model from Sohn, Anderson, Reder & Goode (2004), Table 3, with their fitted parameters. Observed latencies are their Table 1 target means. Nothing here is invented: change the fans and compare the model's prediction with what people actually did."
    >
      <Pills
        value={cond}
        options={[['person', 'Person-focus group'], ['location', 'Location-focus group']]}
        onChange={setCond}
        label="Attentional focus condition"
      />
      <div className="flex flex-wrap gap-3">
        <Slider label="Focused-dimension fan" value={ff} min={1} max={3} step={1} onChange={setFf} show={String(ff)} />
        <Slider label="Non-focused-dimension fan" value={nf} min={1} max={3} step={1} onChange={setNf} show={String(nf)} />
      </div>

      <div className="rounded-[var(--radius)] border p-3 font-mono text-xs leading-relaxed" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
        <p>A = B + Wf·(S − ln {ff}) + Wn·(S − ln {nf})</p>
        <p>
          A = 0 + {ACTR.Wf}·({ACTR.S} − {Math.log(ff).toFixed(2)}) + {ACTR.Wn}·({ACTR.S} − {Math.log(nf).toFixed(2)}) = {pred.A.toFixed(3)}
        </p>
        <p>
          T = I + F·e^(−A) = {I} + {ACTR.F}·e^(−{pred.A.toFixed(3)}) = <strong>{pred.T.toFixed(0)} ms</strong>
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Stat label="Model prediction" value={`${pred.T.toFixed(0)} ms`} tone={color} />
        <Stat label="Observed (Sohn et al., Table 1)" value={`${observed} ms`} />
        <Stat label="Residual" value={`${(pred.T - observed).toFixed(0)} ms`} tone={Math.abs(pred.T - observed) < 80 ? '#2f9e6e' : '#e07b2a'} />
        <Stat label="Activation" value={pred.A.toFixed(3)} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="eyebrow">Fitted parameters</p>
          <p className="mt-1 text-xs leading-relaxed" style={soft}>
            F = {ACTR.F} ms, S = {ACTR.S}, W<sub>focused</sub> = {ACTR.Wf}, W<sub>non-focused</sub> = {ACTR.Wn}, intercepts {ACTR.intercept.person} and {ACTR.intercept.location} ms. Fit: χ²({ACTR.chi2.bestDf}) = {ACTR.chi2.best}, p &gt; .1. Forcing the two attentional weights to be equal at {ACTR.Weq} makes the fit significantly worse, χ²({ACTR.chi2.equalWDf}) = {ACTR.chi2.equalW}, p &lt; .05.
          </p>
        </div>
        <div>
          <p className="eyebrow">Observed fan slopes</p>
          <p className="mt-1 text-xs leading-relaxed" style={soft}>
            In the {cond}-focus group each extra association on the focused dimension cost {slopes.focused} ms, against {slopes.nonfocused} ms on the non-focused one, t({slopes.df}) = {slopes.t}, p &lt; .05. The dimension you are attending to is the one that slows you down — which is the opposite of what the mental-model account predicts.
          </p>
        </div>
      </div>
    </Card>
  )
}
