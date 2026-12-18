import { useMemo, useState } from 'react'
import { Btn, Card, Pills, Stat, soft } from '../military/shared'
import { BY_ID, CONFUSABLE, FAMILY_COLOR, FAMILY_LABEL, FAMILY_RULE, SYMBOLS, search, type Family } from '../../lib/navigation/symbols'
import { SymbolGlyph } from './Glyphs'
import { MapSheet } from './Sheet'
import { POINTS } from '../../lib/navigation/sheet'
import { toX, toY } from '../../lib/navigation/terrain'

const FAMILIES: Family[] = ['cultural', 'relief', 'water', 'vegetation']

/** The whole key, searchable, grouped the way the margin groups it. */
export function SymbolBrowser({ color }: { color: string }) {
  const [q, setQ] = useState('')
  const [fam, setFam] = useState<Family | 'all'>('all')
  const [open, setOpen] = useState<string | null>(null)
  const hits = useMemo(() => {
    const base = q.trim() ? search(q) : SYMBOLS
    return fam === 'all' ? base : base.filter((s) => s.family === fam)
  }, [q, fam])

  return (
    <Card
      title="The key"
      color={color}
      note="Colour is the first cut, not the last. Learn the four rules and you can place a symbol you have never seen into the right family before you read a word of the legend."
    >
      <div className="grid gap-2 sm:grid-cols-2">
        {FAMILIES.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFam(fam === f ? 'all' : f)}
            className="flex items-start gap-2 rounded-[var(--radius)] border p-2 text-left pointer-coarse:min-h-10"
            style={{ borderColor: fam === f ? FAMILY_COLOR[f] : 'var(--line)', borderWidth: fam === f ? 2 : 1, background: 'var(--paper-2)' }}
          >
            <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full" style={{ background: FAMILY_COLOR[f] }} />
            <span>
              <span className="block text-sm font-bold">{FAMILY_LABEL[f]}</span>
              <span className="block text-xs leading-relaxed" style={soft}>
                {FAMILY_RULE[f]}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          className="input-field min-w-44 flex-1"
          placeholder="Search the key: mosque, contour, mangrove, mast…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search symbols"
        />
        <Stat label="Showing" value={`${hits.length} / ${SYMBOLS.length}`} />
      </div>

      <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
        {hits.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setOpen(open === s.id ? null : s.id)}
            className="flex items-center gap-2 rounded-[var(--radius)] border p-2 text-left pointer-coarse:min-h-10"
            style={{ borderColor: open === s.id ? FAMILY_COLOR[s.family] : 'var(--line)', background: open === s.id ? `color-mix(in srgb, ${FAMILY_COLOR[s.family]} 10%, var(--surface))` : 'var(--surface)' }}
          >
            <svg viewBox="0 0 44 26" width={52} height={31} className="shrink-0" style={{ background: '#f3eddf', borderRadius: 4 }} aria-hidden>
              <SymbolGlyph id={s.id} ns={`k-${s.id}`} />
            </svg>
            <span className="min-w-0">
              <span className="block truncate text-xs font-bold">{s.name}</span>
              <span className="block text-[11px] leading-snug" style={soft}>
                {open === s.id ? s.what : s.kind}
              </span>
              {open === s.id && s.tell && (
                <span className="mt-1 block text-[11px] leading-snug font-bold" style={{ color: FAMILY_COLOR[s.family] }}>
                  Tell: {s.tell}
                </span>
              )}
            </span>
          </button>
        ))}
        {!hits.length && (
          <p className="text-xs" style={soft}>
            Nothing in the key matches that. Try the ground feature rather than the word on the map — "tower", "hill", "trees".
          </p>
        )}
      </div>
    </Card>
  )
}

/** The pairs that actually get confused, side by side, with the discriminator spelled out. */
export function Confusables({ color }: { color: string }) {
  const [i, setI] = useState(0)
  const [reveal, setReveal] = useState(false)
  const [a, b] = CONFUSABLE[i]
  const A = BY_ID[a]
  const B = BY_ID[b]
  return (
    <Card
      title="Pairs that get confused"
      color={color}
      note="Every wrong identification in the field is one of these pairs. The source material teaches the symbols one at a time, which is exactly how you end up calling a wireless mast a trig point."
    >
      <div className="flex flex-wrap items-center gap-2">
        <Btn onClick={() => { setI((i - 1 + CONFUSABLE.length) % CONFUSABLE.length); setReveal(false) }}>Previous</Btn>
        <span className="font-mono text-xs" style={soft}>
          {i + 1} / {CONFUSABLE.length}
        </span>
        <Btn onClick={() => { setI((i + 1) % CONFUSABLE.length); setReveal(false) }}>Next</Btn>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {[A, B].map((s) => (
          <div key={s.id} className="rounded-[var(--radius)] border p-3" style={{ borderColor: 'var(--line)', background: 'var(--paper-2)' }}>
            <svg viewBox="0 0 44 26" width={88} height={52} style={{ background: '#f3eddf', borderRadius: 6 }} aria-hidden>
              <SymbolGlyph id={s.id} ns={`c-${s.id}`} />
            </svg>
            <p className="mt-2 text-sm font-bold">{s.name}</p>
            <p className="text-xs leading-relaxed" style={soft}>
              {s.what}
            </p>
            {reveal && s.tell && (
              <p className="mt-1.5 text-xs leading-relaxed font-bold" style={{ color: FAMILY_COLOR[s.family] }}>
                {s.tell}
              </p>
            )}
          </div>
        ))}
      </div>
      <Btn onClick={() => setReveal(!reveal)} active={reveal}>
        {reveal ? 'Hide the difference' : 'How do I tell them apart?'}
      </Btn>
    </Card>
  )
}

/** The drill the source runs: a box on the map, name what is inside it. */
const DRILL = POINTS.filter((p) => ['trig', 'wireless-mast', 'church', 'mosque', 'temple-ch', 'quarry', 'lighthouse', 'spot-height', 'bench-mark', 'mrt', 'pier', 'dam', 'well', 'rifle-range'].includes(p.symbol))

export function SymbolDrill({ color }: { color: string }) {
  const [n, setN] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, asked: 0 })
  const target = DRILL[n % DRILL.length]
  const answer = BY_ID[target.symbol]
  const choices = useMemo(() => {
    const near = CONFUSABLE.flatMap(([x, y]) => (x === target.symbol ? [y] : y === target.symbol ? [x] : []))
    const pool = [target.symbol, ...near, ...SYMBOLS.filter((s) => s.family === answer.family && s.kind === answer.kind).map((s) => s.id)]
    const uniq: string[] = []
    for (const id of pool) if (!uniq.includes(id) && BY_ID[id]) uniq.push(id)
    const picked4 = uniq.slice(0, 4)
    // Deterministic shuffle so the answer is not always first.
    return picked4.sort((x, y) => ((x + n).length + x.charCodeAt(0) + n) - ((y + n).length + y.charCodeAt(0)))
  }, [target.symbol, answer.family, answer.kind, n])

  const win = [target.at[0] - 1.1, target.at[1] - 0.8, target.at[0] + 1.1, target.at[1] + 0.8] as [number, number, number, number]

  return (
    <Card
      title="Identification drill"
      color={color}
      note="The box is the only hint you get. Read the colour first to cut the key to a quarter, then the shape."
    >
      <div className="flex flex-wrap gap-2">
        <Stat label="Correct" value={`${score.right} / ${score.asked}`} tone={color} />
        <Btn onClick={() => { setN(n + 1); setPicked(null) }}>Next feature</Btn>
      </div>
      <MapSheet window={win} height={240} layers={{ relief: true, water: true, vegetation: true, cultural: true, labels: false, heights: false, grid: false }} ariaLabel="Map extract with one symbol boxed">
        <rect
          x={toX(target.at[0]) - 30}
          y={toY(target.at[1]) - 24}
          width={60}
          height={48}
          fill="none"
          stroke="#c0392b"
          strokeWidth={3}
          rx={4}
        />
      </MapSheet>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {choices.map((id) => {
          const s = BY_ID[id]
          const state = picked == null ? 'idle' : id === target.symbol ? 'right' : id === picked ? 'wrong' : 'idle'
          return (
            <button
              key={id}
              type="button"
              disabled={picked != null}
              onClick={() => { setPicked(id); setScore({ right: score.right + (id === target.symbol ? 1 : 0), asked: score.asked + 1 }) }}
              className="flex items-center gap-2 rounded-[var(--radius)] border p-2 text-left text-xs font-bold disabled:opacity-100 pointer-coarse:min-h-10"
              style={{
                borderColor: state === 'right' ? '#2f9e6e' : state === 'wrong' ? '#d9534f' : 'var(--line)',
                borderWidth: state === 'idle' ? 1 : 2,
                background: state === 'right' ? 'color-mix(in srgb, #2f9e6e 14%, var(--surface))' : state === 'wrong' ? 'color-mix(in srgb, #d9534f 14%, var(--surface))' : 'var(--surface)',
              }}
            >
              <svg viewBox="0 0 44 26" width={44} height={26} className="shrink-0" style={{ background: '#f3eddf', borderRadius: 4 }} aria-hidden>
                <SymbolGlyph id={id} ns={`d-${id}`} />
              </svg>
              {s.name}
            </button>
          )
        })}
      </div>
      {picked != null && (
        <p className="text-xs leading-relaxed" style={soft}>
          <strong>{answer.name}.</strong> {answer.what}
          {answer.tell ? ` ${answer.tell}` : ''}
        </p>
      )}
    </Card>
  )
}

/** Turn families on and off over the real sheet, so the colour rule stops being a list. */
export function ColourRule({ color }: { color: string }) {
  const [on, setOn] = useState<Record<Family, boolean>>({ cultural: true, relief: true, water: true, vegetation: true })
  const [labels, setLabels] = useState(true)
  const count = FAMILIES.filter((f) => on[f]).length
  return (
    <Card
      title="The colour rule"
      color={color}
      note="Switch three off and the fourth becomes obvious. Relief alone is the shape of the ground; water alone is where you cannot go dry; cultural alone is everything someone built."
    >
      <div className="flex flex-wrap gap-1.5">
        {FAMILIES.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setOn({ ...on, [f]: !on[f] })}
            className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
            style={{ borderColor: FAMILY_COLOR[f], borderWidth: 2, background: on[f] ? FAMILY_COLOR[f] : 'var(--surface)', color: on[f] ? '#fff' : 'var(--ink)' }}
          >
            {FAMILY_LABEL[f].split(' ')[0]}
          </button>
        ))}
        <Pills value={labels ? 'on' : 'off'} options={[['on', 'Labels'], ['off', 'No labels']]} onChange={(v) => setLabels(v === 'on')} label="Labels" />
      </div>
      <MapSheet
        window={[61, 32.6, 66, 36.4]}
        height={330}
        layers={{ cultural: on.cultural, relief: on.relief, water: on.water, vegetation: on.vegetation, labels: labels && on.cultural, heights: on.relief, grid: false }}
        ariaLabel={`Map extract showing ${count} of four symbol families`}
      />
    </Card>
  )
}
