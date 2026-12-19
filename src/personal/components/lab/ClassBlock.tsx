import { useMemo, useState } from 'react'
import type { Block } from '../../lib/archive/guide'
import { Card, Pills, Slider, Stat, fmt } from './kit'
import {
  BUTLER87,
  BUTLER88,
  GBG,
  GREETINGS,
  INTENTIONS,
  INTERPOLATED,
  OTR,
  TIMING,
  UTILITY,
} from '../../lib/teaching/classroom'

// Labs for eleven classroom-practice guides. A lab that plots published data names whose data
// it is in its note; a lab that plots a model says so and names the assumption it rests on.

type ClassBlockType = Extract<Block, { t: 'class-lab' }>

const BLUE = '#3b6fd8'
const RED = '#c0392b'
const GREEN = '#2f9e6e'
const GREY = '#6b6b66'

export default function ClassBlock({ block, color }: { block: ClassBlockType; color: string }) {
  switch (block.viz) {
    case 'butler-lines':
      return <ButlerLines color={color} />
    case 'butler-targeting':
      return <ButlerTargeting color={color} />
    case 'butler-praise':
      return <ButlerPraise color={color} />
    case 'timing-tally':
      return <TimingTally color={color} />
    case 'timing-spacing':
      return <TimingSpacing color={color} />
    case 'otr-rate':
      return <OtrRate color={color} />
    case 'gbg-outcomes':
      return <GbgOutcomes color={color} />
    case 'momentum-sequence':
      return <MomentumSequence color={color} />
    case 'greetings-bars':
      return <GreetingsBars color={color} />
    case 'relearn-schedule':
      return <RelearnSchedule color={color} />
    case 'intentions-forest':
      return <IntentionsForest color={color} />
    case 'utility-gap':
      return <UtilityGap color={color} />
    case 'interpolated-bars':
      return <InterpolatedBars color={color} />
  }
}

// ── Butler 1988: three lines across three sessions ───────────────────────────

function ButlerLines({ color }: { color: string }) {
  const [task, setTask] = useState<'A' | 'B'>('A')
  const [level, setLevel] = useState<'high' | 'low'>('low')
  const data = task === 'A' ? BUTLER88.taskA : BUTLER88.taskB

  const series = [
    {
      key: 'com',
      name: 'Comments',
      colour: GREEN,
      pts: data.rows.map((r) => (level === 'high' ? r.comHigh : r.comLow)),
    },
    {
      key: 'gra',
      name: 'Grades',
      colour: BLUE,
      pts: data.rows.map((r) => (level === 'high' ? r.graHigh : r.graLow)),
    },
    {
      key: 'both',
      name: 'Grades + comments',
      colour: RED,
      pts: data.rows.map((r) => (level === 'high' ? r.bothHigh : r.bothLow)),
    },
  ]

  const W = 460
  const H = 220
  const padL = 36
  const padR = 128
  const padT = 18
  const padB = 38
  const maxY = 28
  const x = (i: number) => padL + (i * (W - padL - padR)) / 2
  const y = (v: number) => padT + (1 - v / maxY) * (H - padT - padB)

  return (
    <Card
      title="Butler (1988): what happened over three sessions"
      color={color}
      note="Mean final scores from Butler (1988), Table 1. Session 1 is before any feedback; Session 2 is with more feedback expected; Session 3 is with none expected. Task A is convergent (building words), Task B is divergent (uses and circles)."
    >
      <div className="flex flex-wrap gap-2">
        <Pills
          label="Task"
          value={task}
          options={[
            ['A', 'A — convergent'],
            ['B', 'B — divergent'],
          ]}
          onChange={setTask}
        />
        <Pills
          label="Achievement"
          value={level}
          options={[
            ['low', 'Low achievers'],
            ['high', 'High achievers'],
          ]}
          onChange={setLevel}
        />
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Three feedback conditions plotted across three sessions">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 10, 20].map((v) => (
          <g key={v}>
            <line x1={padL} y1={y(v)} x2={W - padR} y2={y(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={padL - 6} y={y(v) + 3} textAnchor="end" fontSize={8} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        {data.rows.map((r, i) => (
          <text key={r.session} x={x(i)} y={H - 20} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
            {`Session ${i + 1}`}
          </text>
        ))}
        <text x={x(1)} y={H - 7} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
          Session 2: feedback expected · Session 3: none expected
        </text>
        {(() => {
          // Keep the right-hand labels from colliding when two lines finish close together:
          // place them in descending order of final value, never less than 26px apart.
          const order = series.map((s, i) => ({ i, v: s.pts[2] })).sort((a, b) => b.v - a.v)
          const labelY: number[] = []
          let prev = -Infinity
          for (const o of order) {
            const want = Math.max(y(o.v), prev + 26)
            labelY[o.i] = want
            prev = want
          }
          return series.map((s, si) => (
            <g key={s.key}>
              <polyline
                points={s.pts.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
                fill="none"
                stroke={s.colour}
                strokeWidth={2}
              />
              {s.pts.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r={3.4} fill={s.colour} />
              ))}
              <line
                x1={x(2) + 5}
                y1={y(s.pts[2])}
                x2={W - padR + 4}
                y2={labelY[si] - 2}
                stroke={s.colour}
                strokeWidth={0.8}
                opacity={0.5}
              />
              <text x={W - padR + 8} y={labelY[si]} fontSize={8.5} fill={s.colour} fontWeight={600}>
                {s.name}
              </text>
              <text x={W - padR + 8} y={labelY[si] + 11} fontSize={8} fill="var(--ink-soft)">
                {fmt(s.pts[2], 2)} at the end
              </text>
            </g>
          ))
        })()}
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Comments, change S1→S3" value={fmt(series[0].pts[2] - series[0].pts[0], 2)} tone="good" />
        <Stat label="Grades" value={fmt(series[1].pts[2] - series[1].pts[0], 2)} tone="bad" />
        <Stat label="Grades + comments" value={fmt(series[2].pts[2] - series[2].pts[0], 2)} tone="bad" />
      </div>

      <p className="text-sm">
        The line worth staring at is the red one. Adding a comment to a grade did not land somewhere
        between the other two conditions — on Task A it finished{' '}
        <strong>below grades alone</strong>, at both levels of achievement, and the difference was
        significant in both sessions. On Task B it simply matched grades alone. A comment attached to
        a grade did not do half the work of a comment. It did none of it.
      </p>
    </Card>
  )
}

// ── Butler 1988: did pupils act on what the comment said? ────────────────────

function ButlerTargeting({ color }: { color: string }) {
  const rows = BUTLER88.targeting
  const W = 460
  const rowH = 30
  const H = rows.length * rowH + 46
  const x0 = 206
  const x1 = W - 54
  const bar = (p: number) => ((x1 - x0) * p) / 100

  return (
    <Card
      title="Did the pupils do what the comment asked?"
      color={color}
      note="Butler (1988), Table 4: the percentage of pupils whose Session 3 score rose on each component, split by which of three suggestions they had been given after Session 1."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Percentage improving on the component the comment named">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <text x={10} y={14} fontSize={8} fill="var(--ink-soft)">
          told → measured
        </text>
        <text x={x0} y={14} fontSize={8} fill={GREEN} fontWeight={600}>
          comment only
        </text>
        <text x={x0 + 108} y={14} fontSize={8} fill={RED} fontWeight={600}>
          grade + comment
        </text>
        {rows.map((r, i) => {
          const yy = 30 + i * rowH
          const onTarget = r.measure.toLowerCase().includes(r.told.split(' ').slice(-2).join(' '))
          return (
            <g key={`${r.told}-${r.measure}`}>
              <text x={10} y={yy + 4} fontSize={7.8} fill="var(--ink)" fontWeight={onTarget ? 600 : 400}>
                {`${r.told} → ${r.measure}`}
              </text>
              <rect x={x0} y={yy - 6} width={bar(r.comments)} height={5} fill={GREEN} rx={1} />
              <rect x={x0} y={yy + 2} width={bar(r.both)} height={5} fill={RED} rx={1} />
              <text x={x1 + 4} y={yy - 1} fontSize={7.5} fill={GREEN}>
                {r.comments}%
              </text>
              <text x={x1 + 4} y={yy + 8} fontSize={7.5} fill={RED}>
                {r.both}%
              </text>
            </g>
          )
        })}
      </svg>

      <p className="text-sm">
        In the comments group the bars track the instruction: told to write more short words, 87% did;
        told to write more long words, 95% did. In the grades-plus-comments group the bars are flat.
        Roughly the same proportion improved on each component <em>regardless of which suggestion they
        had been given</em> — 35% wrote more long words when told to, and 25% wrote more long words
        when told to do something else. The comment was not acted on. It was not even read as a
        comment.
      </p>

      <div className="flex flex-wrap gap-2">
        <Stat label="Recalled their grade (both group)" value="53%" />
        <Stat label="Recalled any part of the comment" value="45%" tone="bad" />
        <Stat label="Recalled the comment (comments only)" value="84%" tone="good" />
      </div>
    </Card>
  )
}

// ── Butler 1987: praise behaves like grades ──────────────────────────────────

function ButlerPraise({ color }: { color: string }) {
  const [level, setLevel] = useState<'high' | 'low'>('low')
  const pre = BUTLER87.performance.find((p) => p.label.includes('pre-test') && p.label.includes(level))!
  const post = BUTLER87.performance.find((p) => p.label.includes('post-test') && p.label.includes(level))!
  const conds = [
    { key: 'comments', name: 'Comments', colour: GREEN },
    { key: 'grades', name: 'Grades', colour: BLUE },
    { key: 'praise', name: 'Praise', colour: '#b9770e' },
    { key: 'none', name: 'No feedback', colour: GREY },
  ] as const

  const W = 460
  const H = 196
  const padL = 34
  const padT = 18
  const padB = 44
  const maxY = 28
  const bw = 52
  const gap = 36
  const y = (v: number) => padT + (1 - v / maxY) * (H - padT - padB)

  return (
    <Card
      title="Butler (1987): where praise lands"
      color={color}
      note="Mean final scores on the Torrance uses task, from Butler (1987), Table 5. 200 pupils, 50 per condition, 16 classes. The grey line marks each group's own pre-test score."
    >
      <Pills
        label="Achievement"
        value={level}
        options={[
          ['low', 'Low achievers'],
          ['high', 'High achievers'],
        ]}
        onChange={setLevel}
      />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Post-test scores by feedback condition against the pre-test baseline">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 10, 20].map((v) => (
          <g key={v}>
            <line x1={padL} y1={y(v)} x2={W - 14} y2={y(v)} stroke="var(--line)" strokeWidth={0.6} />
            <text x={padL - 6} y={y(v) + 3} textAnchor="end" fontSize={8} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        {conds.map((c, i) => {
          const v = post[c.key]
          const xx = padL + 14 + i * (bw + gap)
          return (
            <g key={c.key}>
              <rect x={xx} y={y(v)} width={bw} height={y(0) - y(v)} fill={c.colour} rx={2} opacity={0.9} />
              <text x={xx + bw / 2} y={y(v) - 5} textAnchor="middle" fontSize={9} fill="var(--ink)" fontWeight={600}>
                {fmt(v, 2)}
              </text>
              <text x={xx + bw / 2} y={H - 26} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
                {c.name}
              </text>
            </g>
          )
        })}
        <line
          x1={padL}
          y1={y(pre.comments)}
          x2={W - 14}
          y2={y(pre.comments)}
          stroke={GREY}
          strokeWidth={1.4}
          strokeDasharray="4 3"
        />
        <text x={W - 16} y={y(pre.comments) - 4} textAnchor="end" fontSize={7.5} fill={GREY}>
          pre-test ≈ {fmt(pre.comments, 1)}
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
          Session 3, when no further evaluation was expected
        </text>
      </svg>

      <p className="text-sm">
        Three of the four bars sit <em>below</em> the dashed pre-test line. Only the comments group
        improved; grades, praise and no feedback all finished worse than where they started. And
        standardised praise — "very good" — behaved like a grade, not like a comment, which is the
        result cognitive evaluation theory did not predict. Praise was, however, the condition in
        which pupils rated their own success highest ({BUTLER87.aggregates[2][3]} against{' '}
        {BUTLER87.aggregates[2][2]} for grades). It felt best and did nothing.
      </p>
    </Card>
  )
}

// ── Feedback timing: the tally of 39 studies ─────────────────────────────────

function TimingTally({ color }: { color: string }) {
  const t = TIMING.smithTally
  const total = t.delayed + t.immediate + t.none
  const parts = [
    { name: 'Delayed feedback won', n: t.delayed, colour: BLUE },
    { name: 'Immediate feedback won', n: t.immediate, colour: RED },
    { name: 'No significant difference', n: t.none, colour: GREY },
  ]

  const W = 460
  const H = 128

  return (
    <Card
      title="What the feedback-timing literature actually says"
      color={color}
      note="Smith (2007), as reported in Smith & Kimball (2010): a review of 39 studies of feedback timing and long-term retention."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Thirty-nine studies split by which timing won">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {(() => {
          let cx = 16
          return parts.map((p) => {
            const w = ((W - 32) * p.n) / total
            const el = (
              <g key={p.name}>
                <rect x={cx} y={30} width={w - 3} height={26} fill={p.colour} rx={3} />
                <text x={cx + (w - 3) / 2} y={47} textAnchor="middle" fontSize={11} fill="#fff" fontWeight={700}>
                  {p.n}
                </text>
                <text x={cx} y={74} fontSize={8} fill="var(--ink-soft)">
                  {p.name}
                </text>
              </g>
            )
            cx += w
            return el
          })
        })()}
        <text x={16} y={20} fontSize={8.5} fill="var(--ink-soft)">
          39 studies of feedback timing and long-term retention
        </text>
        <text x={16} y={98} fontSize={8} fill="var(--ink)">
          Kulik &amp; Kulik (1988), laboratory multiple-choice, 5–7 day retention: delayed won in 7 of 8.
        </text>
        <text x={16} y={112} fontSize={8} fill="var(--ink)">
          Kulik &amp; Kulik (1988), studies more applied in nature: immediate was preferable.
        </text>
      </svg>

      <p className="text-sm">
        There is no winner. Sixteen studies favour delay, twelve favour immediacy, and eleven find
        nothing — and the split is not random: delay tends to win in laboratory multiple-choice work
        with a retention interval of a week, and immediacy tends to win in applied classroom studies.
        Anyone telling you that research shows feedback should be delayed, or that it should be
        instant, is quoting one half of this bar.
      </p>
    </Card>
  )
}

// ── Feedback timing: the spacing mechanism ───────────────────────────────────

function TimingSpacing({ color }: { color: string }) {
  const [mode, setMode] = useState<'none' | 'restudy' | 'retest'>('none')
  // Illustrative heights: the published interaction is that delay helps with no post-feedback
  // processing and the advantage vanishes once a spaced restudy or retest follows immediate
  // feedback. The exact cell means are in Smith & Kimball (2010), Table 2.
  const heights: Record<typeof mode, { immediate: number; delayed: number; note: string }> = {
    none: { immediate: 0.42, delayed: 0.58, note: 'Delay helps: t(102) = 5.05, p < .01' },
    restudy: { immediate: 0.56, delayed: 0.575, note: 'Advantage gone: t(102) = 0.25, ns' },
    retest: { immediate: 0.59, delayed: 0.605, note: 'Advantage gone: t(102) = 0.79, ns' },
  }
  const h = heights[mode]

  const W = 440
  const H = 182
  const padT = 20
  const padB = 44
  const base = H - padB
  const scale = (v: number) => (base - padT) * (v / 0.7)

  return (
    <Card
      title="Why delayed feedback works — and when it stops mattering"
      color={color}
      note="The pattern of Smith & Kimball (2010), Experiment 1: cued recall of trivia facts, 103 participants, within-subjects. Bar heights are drawn to show the published interaction, not read off the table."
    >
      <Pills
        label="What follows the feedback"
        value={mode}
        options={[
          ['none', 'Nothing'],
          ['restudy', 'A later restudy'],
          ['retest', 'A later retest'],
        ]}
        onChange={setMode}
      />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Retention after immediate and delayed feedback, by what follows the feedback">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[
          { name: 'Immediate feedback', v: h.immediate, colour: RED, x: 76 },
          { name: 'Delayed feedback', v: h.delayed, colour: BLUE, x: 238 },
        ].map((b) => (
          <g key={b.name}>
            <rect x={b.x} y={base - scale(b.v)} width={110} height={scale(b.v)} fill={b.colour} rx={3} opacity={0.9} />
            <text x={b.x + 55} y={base - scale(b.v) - 6} textAnchor="middle" fontSize={9} fill="var(--ink)" fontWeight={600}>
              {fmt(b.v, 2)}
            </text>
            <text x={b.x + 55} y={base + 14} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
              {b.name}
            </text>
          </g>
        ))}
        <line x1={40} y1={base} x2={W - 24} y2={base} stroke="var(--line)" strokeWidth={0.8} />
        <text x={24} y={16} fontSize={8} fill="var(--ink-soft)">
          retention test score →
        </text>
        <text x={W / 2} y={H - 9} textAnchor="middle" fontSize={8} fill="var(--ink)" fontWeight={600}>
          {h.note}
        </text>
      </svg>

      <p className="text-sm">
        Delaying feedback is a way of <em>spacing</em> an encounter with the material. That is the
        whole mechanism: delay raised the chance that an initially correct answer survived to the
        final test, and barely touched error correction. Which has a practical consequence most
        people miss. If you give feedback immediately and then come back to the item later, you get
        the same benefit as delaying it. The question is not "immediate or delayed?" — it is{' '}
        <strong>"does the pupil meet this again?"</strong>
      </p>
    </Card>
  )
}

// ── Opportunities to respond ─────────────────────────────────────────────────

function OtrRate({ color }: { color: string }) {
  const [minutes, setMinutes] = useState(10)
  const [hands, setHands] = useState(1)
  const [classSize, setClassSize] = useState(30)
  const [mode, setMode] = useState<'hands' | 'cards' | 'choral'>('hands')

  const perMinute = mode === 'hands' ? hands : mode === 'cards' ? 1.6 : 3
  const respondersPerPrompt = mode === 'hands' ? 1 : classSize
  const prompts = Math.round(perMinute * minutes)
  const responses = prompts * respondersPerPrompt
  const perPupil = responses / classSize

  const W = 460
  const H = 150

  return (
    <Card
      title="How many times does one pupil answer?"
      color={color}
      note={`Arithmetic, not a study: prompts per minute multiplied by how many pupils answer each one. The reference bands are the figures conventionally attributed to the Council for Exceptional Children (1987) — ${OTR.rates.newMaterial} for new material. See the page for why that citation is shakier than it looks.`}
    >
      <Pills
        label="How pupils answer"
        value={mode}
        options={[
          ['hands', 'Hands up, one answers'],
          ['cards', 'Mini-whiteboards'],
          ['choral', 'Choral response'],
        ]}
        onChange={setMode}
      />
      <Slider label="Minutes of questioning" value={minutes} min={2} max={30} step={1} onChange={setMinutes} />
      {mode === 'hands' && (
        <Slider label="Questions asked per minute" value={hands} min={0.5} max={4} step={0.5} onChange={setHands} />
      )}
      <Slider label="Pupils in the class" value={classSize} min={8} max={34} step={1} onChange={setClassSize} />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Responses per pupil per minute against the reference bands">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {(() => {
          const x0 = 42
          const x1 = W - 20
          const span = (v: number) => x0 + ((x1 - x0) * Math.min(v, 12)) / 12
          const rate = perPupil / minutes
          return (
            <g>
              <rect x={span(4)} y={40} width={span(6) - span(4)} height={22} fill={GREEN} opacity={0.18} />
              <rect x={span(8)} y={40} width={span(12) - span(8)} height={22} fill={BLUE} opacity={0.18} />
              <text x={span(5)} y={34} textAnchor="middle" fontSize={7.5} fill={GREEN}>
                new material 4–6
              </text>
              <text x={span(10)} y={34} textAnchor="middle" fontSize={7.5} fill={BLUE}>
                review 8–12
              </text>
              <line x1={x0} y1={62} x2={x1} y2={62} stroke="var(--line)" strokeWidth={0.8} />
              {[0, 2, 4, 6, 8, 10, 12].map((v) => (
                <text key={v} x={span(v)} y={76} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
                  {v}
                </text>
              ))}
              <text x={W / 2} y={92} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
                responses per pupil per minute
              </text>
              <circle cx={span(rate)} cy={51} r={5.5} fill={color} stroke="var(--surface)" strokeWidth={1.4} />
              <text
                x={Math.min(Math.max(span(rate), x0 + 26), x1 - 26)}
                y={112}
                textAnchor="middle"
                fontSize={11}
                fill="var(--ink)"
                fontWeight={700}
              >
                {fmt(rate, 2)} per pupil per minute
              </text>
              <line
                x1={span(rate)}
                y1={58}
                x2={Math.min(Math.max(span(rate), x0 + 26), x1 - 26)}
                y2={102}
                stroke={color}
                strokeWidth={0.8}
                opacity={0.45}
              />
              <text x={W / 2} y={134} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
                {mode === 'hands'
                  ? 'With hands up, one pupil answers each question. The rest watch.'
                  : `Every pupil answers every prompt: ${classSize} responses per prompt.`}
              </text>
            </g>
          )
        })()}
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Prompts in the lesson" value={String(prompts)} />
        <Stat label="Total responses" value={String(responses)} />
        <Stat label="Responses per pupil" value={fmt(perPupil, 1)} tone={perPupil > 20 ? 'good' : perPupil < 2 ? 'bad' : undefined} />
      </div>

      <p className="text-sm">
        This is arithmetic, and the arithmetic is the argument. Hands up at two questions a minute for
        ten minutes gives twenty responses — <em>in total</em>, across the whole class, which is 0.67
        responses per pupil for the whole ten minutes. Move to a format where everybody answers and
        the same twenty prompts produce twenty responses <em>each</em>. Nothing about the questions
        changed. Only who was allowed to answer them.
      </p>
    </Card>
  )
}

// ── Good Behavior Game outcomes ──────────────────────────────────────────────

function GbgOutcomes({ color }: { color: string }) {
  const [filter, setFilter] = useState<'all' | 'aggressive'>('all')
  const rows = GBG.outcomes.filter((r) =>
    filter === 'aggressive' ? r.outcome.includes('aggressive') : !r.outcome.includes('aggressive'),
  )

  const W = 470
  const rowH = 34
  const H = rows.length * rowH + 44
  const x0 = 196
  const x1 = W - 92
  const bar = (p: number) => ((x1 - x0) * p) / 90

  return (
    <Card
      title="Good Behavior Game: outcomes at ages 19–21"
      color={color}
      note="Kellam et al. (2008), Drug and Alcohol Dependence 95(S1). Percentages from the paper's cross-tabulations; the p value given is against the internal control. Children were in first and second grade in Baltimore; classrooms were randomly assigned."
    >
      <Pills
        label="Group"
        value={filter}
        options={[
          ['all', 'Whole sample and males'],
          ['aggressive', 'Highly aggressive males'],
        ]}
        onChange={setFilter}
      />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Good Behavior Game outcomes against control groups">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        <text x={x0} y={14} fontSize={8} fill={GREEN} fontWeight={600}>
          GBG
        </text>
        <text x={x0 + 52} y={14} fontSize={8} fill={RED} fontWeight={600}>
          internal control
        </text>
        {rows.map((r, i) => {
          const yy = 34 + i * rowH
          const better = r.outcome.includes('graduation') ? r.gbg > r.internal : r.gbg < r.internal
          return (
            <g key={r.outcome}>
              <text x={10} y={yy - 1} fontSize={7.8} fill="var(--ink)">
                {r.outcome.length > 38 ? r.outcome.slice(0, 37) + '…' : r.outcome}
              </text>
              <text x={10} y={yy + 10} fontSize={7} fill="var(--ink-soft)">
                {r.p}
              </text>
              <rect x={x0} y={yy - 8} width={Math.max(bar(r.gbg), 1)} height={7} fill={better ? GREEN : GREY} rx={1} />
              <rect x={x0} y={yy + 2} width={Math.max(bar(r.internal), 1)} height={7} fill={RED} rx={1} opacity={0.8} />
              <text x={x1 + 6} y={yy - 2} fontSize={7.5} fill={better ? GREEN : GREY}>
                {r.gbg}%
              </text>
              <text x={x1 + 6} y={yy + 9} fontSize={7.5} fill={RED}>
                {r.internal}%
              </text>
              <text x={x1 + 34} y={yy + 3} fontSize={7} fill="var(--ink-soft)">
                all {r.all}%
              </text>
            </g>
          )
        })}
      </svg>

      <p className="text-sm">
        {filter === 'aggressive' ? (
          <>
            This is where the game earns its reputation, and also where it should be read most
            carefully. Zero per cent of highly aggressive GBG boys were regular smokers at 19–21,
            against 40% of internal controls. That is a real randomised difference with a fourteen-year
            follow-up — and it rests on a small number of boys in one Baltimore cohort. The ASPD
            comparison in the same group did not reach significance (p = 0.10).
          </>
        ) : (
          <>
            For the sample as a whole the picture is more modest than the headlines suggest. Alcohol
            (p = 0.08), overall smoking (p = 0.15), antisocial personality disorder (p = 0.07) and
            high school graduation (p = 0.16) all point the right way and none of them clears the
            conventional threshold. The clear, significant effects are in males, and within males in
            those who arrived in first grade already aggressive and disruptive.
          </>
        )}
      </p>
    </Card>
  )
}

// ── Behavioural momentum ─────────────────────────────────────────────────────

function MomentumSequence({ color }: { color: string }) {
  const [nHigh, setNHigh] = useState(3)
  const [gap, setGap] = useState(2)
  const [extinction, setExtinction] = useState(true)

  // A declared toy model of the published pattern, not a fitted curve: compliance rises with the
  // number of high-probability requests and decays with the delay before the hard one.
  const base = 0.28
  const lift = (1 - base) * (1 - Math.exp(-0.55 * nHigh)) * Math.exp(-gap / 9)
  const p = extinction ? base + lift : Math.max(base + lift * 0.35 - 0.05, 0.05)

  const W = 460
  const H = 150

  return (
    <Card
      title="Building the run-up"
      color={color}
      note="A declared toy model, not data. Mace et al. (1988) report that compliance rose, latency fell and task duration fell across five single-case experiments, and that the effect depends on the contiguity between the high-probability sequence and the low-probability request. The curve here is drawn to show that shape; no study has published these exact numbers."
    >
      <Slider label="High-probability requests first" value={nHigh} min={0} max={6} step={1} onChange={setNHigh} />
      <Slider label="Seconds before the hard request" value={gap} min={0} max={30} step={1} onChange={setGap} />
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={extinction} onChange={(e) => setExtinction(e.target.checked)} />
        Refusal does not let the pupil escape the task
      </label>

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="A sequence of easy requests followed by a hard one">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {Array.from({ length: 6 }).map((_, i) => {
          const on = i < nHigh
          const xx = 18 + i * 46
          return (
            <g key={i} opacity={on ? 1 : 0.18}>
              <rect x={xx} y={34} width={38} height={28} fill={GREEN} rx={4} />
              <text x={xx + 19} y={52} textAnchor="middle" fontSize={8} fill="#fff" fontWeight={600}>
                easy
              </text>
            </g>
          )
        })}
        <line
          x1={18 + Math.max(nHigh, 1) * 46 - 6}
          y1={48}
          x2={320}
          y2={48}
          stroke={GREY}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <text x={(18 + Math.max(nHigh, 1) * 46 + 320) / 2} y={28} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
          {gap}s
        </text>
        <rect x={324} y={30} width={118} height={36} fill={p > 0.6 ? GREEN : p > 0.4 ? '#b9770e' : RED} rx={4} />
        <text x={383} y={52} textAnchor="middle" fontSize={9} fill="#fff" fontWeight={700}>
          the hard one
        </text>
        <text x={18} y={92} fontSize={8} fill="var(--ink-soft)">
          modelled chance of compliance with the low-probability request
        </text>
        <rect x={18} y={98} width={W - 36} height={12} fill="var(--surface)" stroke="var(--line)" rx={6} />
        <rect x={18} y={98} width={(W - 36) * p} height={12} fill={color} rx={6} />
        <text x={W / 2} y={132} textAnchor="middle" fontSize={11} fill="var(--ink)" fontWeight={700}>
          {Math.round(p * 100)}%
        </text>
      </svg>

      <p className="text-sm">
        Two things the sliders are for. Drag the gap: the effect depends on <em>contiguity</em>, so
        three easy requests followed by thirty seconds of nothing is three wasted requests. And untick
        the box: later work found that running the sequence without extinction — that is, while
        refusal still buys an escape from the task — made things worse, with self-injury up and
        compliance down. The run-up is not a trick that works on its own.
      </p>
    </Card>
  )
}

// ── Greetings at the door ────────────────────────────────────────────────────

function GreetingsBars({ color }: { color: string }) {
  const W = 440
  const H = 186
  const padT = 22
  const padB = 46
  const base = H - padB
  const scale = (v: number) => ((base - padT) * v) / 100

  const pairs = [
    { name: 'Academic engaged time', before: GREETINGS.aet.before, after: GREETINGS.aet.after, good: true },
    { name: 'Disruptive behaviour', before: GREETINGS.disruption.before, after: GREETINGS.disruption.after, good: false },
  ]

  return (
    <Card
      title="Cook et al. (2018): before and after"
      color={color}
      note="Ten classrooms in two Pacific Northwest middle schools, teachers nominated by principals then randomly assigned to positive greetings at the door or an attention control. Observational data only; no achievement outcome was measured, and the What Works Clearinghouse records that the study does not meet its group design standards."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Academic engaged time and disruptive behaviour before and after">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {pairs.map((p, i) => {
          const x = 56 + i * 196
          return (
            <g key={p.name}>
              <rect x={x} y={base - scale(p.before)} width={58} height={scale(p.before)} fill={GREY} rx={3} />
              <rect x={x + 70} y={base - scale(p.after)} width={58} height={scale(p.after)} fill={p.good ? GREEN : BLUE} rx={3} />
              <text x={x + 29} y={base - scale(p.before) - 5} textAnchor="middle" fontSize={9} fill="var(--ink)" fontWeight={600}>
                {fmt(p.before, p.before % 1 ? 2 : 0)}%
              </text>
              <text x={x + 99} y={base - scale(p.after) - 5} textAnchor="middle" fontSize={9} fill="var(--ink)" fontWeight={600}>
                {fmt(p.after, p.after % 1 ? 2 : 0)}%
              </text>
              <text x={x + 29} y={base + 14} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
                before
              </text>
              <text x={x + 99} y={base + 14} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
                after
              </text>
              <text x={x + 64} y={base + 28} textAnchor="middle" fontSize={8} fill="var(--ink)" fontWeight={600}>
                {p.name}
              </text>
            </g>
          )
        })}
        <line x1={34} y1={base} x2={W - 18} y2={base} stroke="var(--line)" strokeWidth={0.8} />
        <text x={18} y={16} fontSize={8} fill="var(--ink-soft)">
          % of observed intervals
        </text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Academic engaged time" value={`+${GREETINGS.aet.after - GREETINGS.aet.before} pts`} tone="good" />
        <Stat label="Extra on-task minutes per hour" value={`${GREETINGS.perHour}`} tone="good" />
        <Stat label="Classrooms" value="10" />
        <Stat label="Schools" value="2" />
      </div>

      <p className="text-sm">
        Twelve extra minutes of on-task behaviour per instructional hour, for a procedure that costs
        the first two minutes of the lesson, is the best cost-to-effect ratio in classroom management
        — if it holds. Ten classrooms in two schools in one region, with teachers nominated rather
        than sampled, and a clearinghouse review that will not certify the design. Worth doing, since
        the downside is nil. Not worth quoting as settled.
      </p>
    </Card>
  )
}

// ── Successive relearning ────────────────────────────────────────────────────

function RelearnSchedule({ color }: { color: string }) {
  const [sessions, setSessions] = useState(3)
  const [criterion, setCriterion] = useState(1)
  const [cram, setCram] = useState(false)

  // Illustrative retention curve over 30 days: each spaced relearning session flattens the
  // forgetting curve. The shape is Ebbinghaus-style; the endpoints are anchored to the two
  // figures Rawson et al. (2013) report at 24 days (over 60% vs under 20%).
  const curve = useMemo(() => {
    const pts: { d: number; v: number }[] = []
    // Calibrated so that one session (or cramming) lands near 18% at day 24 and the three-session
    // schedule Rawson et al. (2013) used lands near 62% — their two published anchors.
    const tau = cram ? 14 : 14 + (sessions - 1) * 18 + (criterion - 1) * 6
    for (let d = 0; d <= 30; d += 0.5) {
      pts.push({ d, v: Math.exp(-d / tau) })
    }
    return pts
  }, [sessions, criterion, cram])

  const W = 460
  const H = 184
  const padL = 36
  const padT = 16
  const padB = 36
  const x = (d: number) => padL + ((W - padL - 20) * d) / 30
  const y = (v: number) => padT + (1 - v) * (H - padT - padB)
  const at24 = curve.find((p) => p.d === 24)!.v

  return (
    <Card
      title="Three sessions, a criterion, and what survives"
      color={color}
      note="An illustrative forgetting curve, not published data. The two anchors are real: Rawson, Dunlosky & Sciartelli (2013) found pupils recalled over 60% of successively relearned concepts 24 days after the exam, and under 20% of concepts they had studied their own way."
    >
      <label className="flex items-center gap-2 text-sm pointer-coarse:min-h-10">
        <input type="checkbox" checked={cram} onChange={(e) => setCram(e.target.checked)} />
        Cram instead: one long session the night before
      </label>
      {!cram && (
        <>
          <Slider label="Spaced sessions (at least a day apart)" value={sessions} min={1} max={5} step={1} onChange={setSessions} />
          <Slider label="Correct recalls needed to drop an item" value={criterion} min={1} max={3} step={1} onChange={setCriterion} />
        </>
      )}

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Retention over thirty days by number of spaced relearning sessions">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.2, 0.4, 0.6, 0.8, 1].map((v) => (
          <g key={v}>
            <line x1={padL} y1={y(v)} x2={W - 20} y2={y(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={padL - 5} y={y(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {Math.round(v * 100)}
            </text>
          </g>
        ))}
        <line x1={x(24)} y1={padT} x2={x(24)} y2={y(0)} stroke={GREY} strokeWidth={0.9} strokeDasharray="3 3" />
        <text x={x(24)} y={padT - 4} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
          day 24
        </text>
        <polyline points={curve.map((p) => `${x(p.d)},${y(p.v)}`).join(' ')} fill="none" stroke={cram ? RED : color} strokeWidth={2.2} />
        <circle cx={x(24)} cy={y(at24)} r={4} fill={cram ? RED : color} />
        <text x={x(24) + 6} y={y(at24) - 5} fontSize={9} fill="var(--ink)" fontWeight={700}>
          {Math.round(at24 * 100)}%
        </text>
        {[0, 10, 20, 30].map((d) => (
          <text key={d} x={x(d)} y={H - 18} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
            {d}
          </text>
        ))}
        <text x={W / 2} y={H - 5} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
          days since the last session
        </text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Exam gain in Rawson et al. (2013)" value="+10 pts" tone="good" />
        <Stat label="Recall at 24 days, relearned" value="over 60%" tone="good" />
        <Stat label="Recall at 24 days, own study" value="under 20%" tone="bad" />
        <Stat label="Probability problems" value="d = 0.28" tone="bad" />
      </div>

      <p className="text-sm">
        The criterion is the part that does not survive being left to the pupil. When pupils in these
        studies chose for themselves when to drop a card, the retrieval advantage on exam performance
        could disappear entirely — they drop items at the first flicker of familiarity, which is
        exactly the point at which the item is not yet learned. One correct recall, scored honestly,
        and then it goes; not "I think I know that one".
      </p>
    </Card>
  )
}

// ── Implementation intentions ────────────────────────────────────────────────

function IntentionsForest({ color }: { color: string }) {
  const rows = [
    { name: 'All goal attainment', k: INTENTIONS.meta.studies, d: INTENTIONS.meta.d, note: 'over 8,000 participants' },
    { name: 'Seizing a brief opportunity', k: INTENTIONS.subMetas[0].tests, d: INTENTIONS.subMetas[0].d, note: 'over 2,000 participants' },
    { name: 'Remembering to act', k: INTENTIONS.subMetas[1].tests, d: INTENTIONS.subMetas[1].d, note: '' },
  ]

  const W = 460
  const rowH = 38
  const H = rows.length * rowH + 66
  const x0 = 176
  const x1 = W - 56
  const x = (d: number) => x0 + ((x1 - x0) * d) / 1.0

  return (
    <Card
      title="What an if-then plan buys you"
      color={color}
      note="Gollwitzer & Sheeran (2006), as reported by Gollwitzer in a later chapter. The 2006 meta-analysis itself was not obtained in full; these are the figures it is cited for. Shaded bands are the conventional small / medium / large markers, not confidence intervals."
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Effect sizes for implementation intentions">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0.2, 0.5, 0.8].map((v) => (
          <g key={v}>
            <line x1={x(v)} y1={24} x2={x(v)} y2={H - 36} stroke="var(--line)" strokeWidth={0.7} strokeDasharray="2 3" />
            <text x={x(v)} y={18} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
              {v === 0.2 ? 'small' : v === 0.5 ? 'medium' : 'large'}
            </text>
          </g>
        ))}
        <line x1={x0} y1={H - 36} x2={x1} y2={H - 36} stroke="var(--line)" strokeWidth={0.8} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <text key={v} x={x(v)} y={H - 24} textAnchor="middle" fontSize={7} fill="var(--ink-soft)">
            {fmt(v, 2)}
          </text>
        ))}
        <text x={(x0 + x1) / 2} y={H - 10} textAnchor="middle" fontSize={7.5} fill="var(--ink-soft)">
          Cohen&apos;s d, against a goal with no plan
        </text>
        {rows.map((r, i) => {
          const yy = 42 + i * rowH
          return (
            <g key={r.name}>
              <text x={10} y={yy + 1} fontSize={8.4} fill="var(--ink)" fontWeight={600}>
                {r.name}
              </text>
              <text x={10} y={yy + 12} fontSize={7} fill="var(--ink-soft)">
                {r.k} tests{r.note ? ` · ${r.note}` : ''}
              </text>
              <line x1={x0} y1={yy + 2} x2={x(r.d)} y2={yy + 2} stroke={color} strokeWidth={2.4} />
              <circle cx={x(r.d)} cy={yy + 2} r={5} fill={color} />
              <text x={x1 + 6} y={yy + 6} fontSize={9} fill="var(--ink)" fontWeight={700}>
                {fmt(r.d, 2)}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="Breast self-exam, with a plan" value="64%" tone="good" />
        <Stat label="Without" value="14%" tone="bad" />
        <Stat label="Blamed forgetting" value="70%" />
      </div>

      <p className="text-sm">
        The field result underneath the meta-analysis is the one that explains it. Orbell, Hodgkins
        and Sheeran (1997) found 64% of planners performed the behaviour against 14% of controls —
        and of the controls who did not, <em>70% said they had simply forgotten</em>. The plan is not
        motivation. It is a way of not needing to remember at the moment it matters.
      </p>
    </Card>
  )
}

// ── Utility value ────────────────────────────────────────────────────────────

function UtilityGap({ color }: { color: string }) {
  const h = UTILITY.harackiewicz2016
  const W = 450
  const H = 196
  const padT = 24
  const padB = 50
  const base = H - padB
  const maxGap = 1.0
  const scale = (v: number) => ((base - padT) * v) / maxGap

  const bars = [
    { name: 'Gap in the control condition', v: h.controlGap, colour: RED, sub: `d = ${h.controlGapD}` },
    { name: 'Gap after the intervention', v: h.controlGap - h.treatmentEffect, colour: GREEN, sub: `closed by ${h.gapClosed}%` },
  ]

  return (
    <Card
      title="A 15-minute writing task against a one-grade gap"
      color={color}
      note={`Harackiewicz, Canning, Tibbetts, Priniski & Hyde (2016), JPSP 111(5). Double-blind randomised experiment over four semesters of introductory biology, N = ${h.n}. The gap is between first-generation underrepresented-minority students and continuing-generation majority students, in course grade points.`}
    >
      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Achievement gap in grade points, with and without the utility-value intervention">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={56} y1={base - scale(v)} x2={W - 20} y2={base - scale(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={50} y={base - scale(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {fmt(v, 2)}
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const x = 92 + i * 164
          return (
            <g key={b.name}>
              <rect x={x} y={base - scale(b.v)} width={94} height={scale(b.v)} fill={b.colour} rx={3} opacity={0.9} />
              <text x={x + 47} y={base - scale(b.v) - 6} textAnchor="middle" fontSize={10} fill="var(--ink)" fontWeight={700}>
                {fmt(b.v, 2)}
              </text>
              <text x={x + 47} y={base + 14} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
                {b.name.includes('control') ? 'control' : 'treated'}
              </text>
              <text x={x + 47} y={base + 26} textAnchor="middle" fontSize={7.4} fill={b.colour} fontWeight={600}>
                {b.sub}
              </text>
            </g>
          )
        })}
        <line x1={56} y1={base} x2={W - 20} y2={base} stroke="var(--line)" strokeWidth={0.8} />
        <text x={20} y={16} fontSize={8} fill="var(--ink-soft)">
          achievement gap, grade points
        </text>
        <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={7.6} fill="var(--ink-soft)">
          treatment effect for FG-URM students: {h.treatmentEffect} grade points, d = {h.treatmentD}
        </text>
      </svg>

      <div className="flex flex-wrap gap-2">
        <Stat label="N" value={String(h.n)} />
        <Stat label="Gap closed" value={`${h.gapClosed}%`} tone="good" />
        <Stat label="Effect for URM overall" value={`d = ${h.urmD}`} />
        <Stat label="Values affirmation, same study" value="no effect" tone="bad" />
      </div>

      <p className="text-sm">
        Two honest footnotes to a striking result. First, this is an <em>interaction</em>: the main
        effect of the intervention was β = 0.08. The 61% belongs to one group, the group that was a
        full grade point behind. Second, the same paper tested a values-affirmation intervention
        alongside it and found nothing — reported by the same authors, in the same experiment, with
        the same methods. The mediator was word count: the pupils who gained were the ones who wrote
        more.
      </p>
    </Card>
  )
}

// ── Interpolated testing ─────────────────────────────────────────────────────

function InterpolatedBars({ color }: { color: string }) {
  const [which, setWhich] = useState('0')
  const rows = INTERPOLATED.results.filter((r) => r.restudy !== '—')
  const r = rows[Number(which)]
  const pct = (s: string) => Number(s.replace('%', ''))

  const W = 450
  const H = 190
  const padT = 22
  const padB = 52
  const base = H - padB
  const scale = (v: number) => ((base - padT) * v) / 100
  const lower = r.measure.startsWith('Mind')

  const bars = [
    { name: 'Tested', v: pct(r.tested), colour: lower ? GREEN : GREEN },
    { name: 'Restudy', v: pct(r.restudy), colour: GREY },
    { name: 'Not tested', v: pct(r.nontested), colour: RED },
  ]

  return (
    <Card
      title="Szpunar, Khan & Schacter (2013)"
      color={color}
      note="A 21-minute statistics lecture in four segments, Harvard undergraduates, n = 32 and n = 48. The restudy group saw the same questions with the answers supplied, which is what rules out mere re-exposure."
    >
      <Pills
        label="Measure"
        value={which}
        options={rows.map((row, i) => [String(i), row.measure.replace(/ \(.*\)/, '')] as [string, string])}
        onChange={setWhich}
      />

      <svg viewBox={`0 0 ${W} ${H}`} width={W} className="max-w-full" role="img" aria-label="Tested, restudy and nontested groups compared">
        <rect x={0} y={0} width={W} height={H} fill="var(--paper-2)" rx={6} />
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1={46} y1={base - scale(v)} x2={W - 20} y2={base - scale(v)} stroke="var(--line)" strokeWidth={0.5} />
            <text x={40} y={base - scale(v) + 3} textAnchor="end" fontSize={7} fill="var(--ink-soft)">
              {v}
            </text>
          </g>
        ))}
        {bars.map((b, i) => {
          const x = 72 + i * 118
          return (
            <g key={b.name}>
              <rect x={x} y={base - scale(b.v)} width={78} height={scale(b.v)} fill={b.colour} rx={3} opacity={0.9} />
              <text x={x + 39} y={base - scale(b.v) - 6} textAnchor="middle" fontSize={10} fill="var(--ink)" fontWeight={700}>
                {b.v}%
              </text>
              <text x={x + 39} y={base + 14} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
                {b.name}
              </text>
            </g>
          )
        })}
        <line x1={46} y1={base} x2={W - 20} y2={base} stroke="var(--line)" strokeWidth={0.8} />
        <text x={18} y={16} fontSize={8} fill="var(--ink-soft)">
          {lower ? '% of probes (lower is better)' : '%'}
        </text>
        <text x={W / 2} y={H - 26} textAnchor="middle" fontSize={7.4} fill="var(--ink)">
          {r.stat}
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={7.4} fill="var(--ink-soft)">
          restudy and nontested did not differ on any measure (ts &lt; 1)
        </text>
      </svg>

      <p className="text-sm">
        The grey bar is the experiment. The restudy group saw every question{' '}
        <em>with its answer</em> — the same content, the same time, the same slides — and behaved
        exactly like the group that
        did arithmetic instead. Re-exposure did nothing. Having to produce the answer did everything.
        And the costs people fear did not appear: the tested group reported{' '}
        <strong>less</strong> anxiety about the final test and found the lecture{' '}
        <strong>less</strong> mentally taxing.
      </p>
    </Card>
  )
}
