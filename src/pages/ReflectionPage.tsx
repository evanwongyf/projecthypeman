import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useParams } from 'react-router-dom'
import { AddToCapsule } from '../components/keepsakes/AddToCapsule'
import { Machine, type MachineHandle } from '../components/keepsakes/Machine'
import { Fit, PaperRoll, PrintPages, type Breaks } from '../components/keepsakes/Paper'
import { SheetPanel } from '../components/keepsakes/SheetPanel'
import { TypeEditor, type Caret, type EditorHandle } from '../components/keepsakes/TypeEditor'
import { IconCapsule } from '../components/Icons'
import { reflections, type ReflectionBody } from '../lib/keepsakes/api'
import type { Pos } from '../lib/keepsakes/editing'
import { countWords, type Para, type Reflection, type Sheet } from '../lib/keepsakes/model'
import { setSound, soundOn, typewriter } from '../lib/keepsakes/sound'
import { ACCENTS, PROMPTS, RED } from '../lib/keepsakes/stationery'
import { useTabVisible } from '../lib/tabs-context'

const LAST_SHEET = 'hypeman.reflection.sheet'
const MACHINE = 'hypeman.reflection.machine'
const backupKey = (id: string) => `hypeman.reflection.${id}`

function stored(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function store(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* full or blocked: the server copy is the real one */
  }
}

/** Personal → Reflections → one page in the typewriter. */
export function ReflectionPage() {
  const { reflectionId } = useParams()
  const [doc, setDoc] = useState<Reflection | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let live = true
    setDoc(null)
    setError(null)
    reflections.get(reflectionId!).then(
      (r) => {
        if (!live) return
        // Typing that never reached the server, from a lost connection or a closed lid.
        try {
          const kept = JSON.parse(stored(backupKey(r.id)) ?? 'null') as (ReflectionBody & { base: string }) | null
          if (kept && kept.base === r.updatedAt) r = { ...r, title: kept.title, paras: kept.paras, sheet: kept.sheet }
        } catch {
          /* unreadable: use the server's */
        }
        setDoc(r)
      },
      (e: Error) => live && setError(e.message)
    )
    return () => {
      live = false
    }
  }, [reflectionId])

  if (error)
    return (
      <p className="p-8 text-sm" role="alert">
        {error}
      </p>
    )
  if (!doc) return <p className="label p-8">loading…</p>
  return <Desk key={doc.id} doc={doc} />
}

type SaveState = 'saved' | 'saving' | 'unsaved' | 'failed'

/** Saves a moment after the last change, one save at a time, always ending on the latest. */
function useAutosave(doc: Reflection) {
  const [state, setState] = useState<SaveState>('saved')
  const base = useRef(doc.updatedAt)
  const next = useRef<ReflectionBody | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const running = useRef<Promise<void> | null>(null)

  const flush = useCallback(async (): Promise<void> => {
    clearTimeout(timer.current)
    if (running.current) await running.current
    const body = next.current
    if (!body) return
    next.current = null
    setState('saving')
    running.current = reflections
      .save(doc.id, body)
      .then(
        (r) => {
          base.current = r.updatedAt
          if (next.current) store(backupKey(doc.id), JSON.stringify({ ...next.current, base: r.updatedAt }))
          else {
            store(backupKey(doc.id), null)
            setState('saved')
          }
        },
        () => {
          next.current ??= body
          setState('failed')
          timer.current = setTimeout(() => void flush(), 8000)
        }
      )
      .finally(() => {
        running.current = null
      })
    await running.current
  }, [doc.id])

  const queue = useCallback(
    (body: ReflectionBody) => {
      next.current = body
      store(backupKey(doc.id), JSON.stringify({ ...body, base: base.current }))
      setState('unsaved')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => void flush(), 900)
    },
    [doc.id, flush]
  )

  useEffect(() => {
    const leave = () => document.visibilityState === 'hidden' && void flush()
    document.addEventListener('visibilitychange', leave)
    return () => {
      document.removeEventListener('visibilitychange', leave)
      void flush()
    }
  }, [flush])

  const clean = useCallback(() => !next.current && !running.current, [])
  return { state, queue, flush, clean }
}

const Glyph = ({ d }: { d: string }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
    <path d={d} />
  </svg>
)

function Tool({ label, on, disabled, onClick, children }: { label: string; on?: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    // Pressing a tool must not take the selection away from the page.
    <button type="button" className="tw-tool" title={label} aria-label={label} aria-pressed={on} disabled={disabled} onMouseDown={(e) => e.preventDefault()} onClick={onClick}>
      {children}
    </button>
  )
}

function Desk({ doc }: { doc: Reflection }) {
  const visible = useTabVisible()
  const editor = useRef<EditorHandle>(null)
  const machine = useRef<MachineHandle>(null)
  const machineBox = useRef<HTMLDivElement>(null)
  const [title, setTitle] = useState(doc.title)
  const [paras, setParas] = useState<Para[]>(doc.paras)
  const [sheet, setSheet] = useState<Sheet>(doc.sheet)
  const [breaks, setBreaks] = useState<Breaks>([])
  const [struck, setStruck] = useState<Pos | null>(null)
  const [caret, setCaret] = useState<Caret | null>(null)
  const [sound, setSoundState] = useState(soundOn)
  const [showMachine, setShowMachine] = useState(() => stored(MACHINE) !== 'off')
  const [adding, setAdding] = useState(false)
  const [printing, setPrinting] = useState<{ paper: boolean } | null>(null)
  const [headerH, setHeaderH] = useState(0)
  const { state: saved, queue, flush, clean } = useAutosave(doc)

  const latest = useRef({ title, paras, sheet })
  const change = useCallback(
    (patch: Partial<ReflectionBody>) => {
      latest.current = { ...latest.current, ...patch }
      queue(latest.current)
    },
    [queue]
  )

  const onChange = useCallback(
    (p: Para[], s: Pos | null, b: Breaks) => {
      setParas(p)
      setBreaks(b)
      setStruck(s)
      change({ paras: p })
    },
    [change]
  )

  function restyle(s: Sheet) {
    setSheet(s)
    change({ sheet: s })
    store(LAST_SHEET, JSON.stringify(s))
  }

  // The toolbar sticks below the app's own tab strip.
  useEffect(() => {
    if (visible) setHeaderH(document.querySelector<HTMLElement>('#workspace > .sticky')?.offsetHeight ?? 0)
  }, [visible])

  /** Keeps the line being typed above the machine, as if the paper were rolling through it. */
  const onCarriage = useCallback((x: number, box: DOMRect) => {
    machine.current?.carriage(x)
    const floor = window.innerHeight - (machineBox.current?.offsetHeight ?? 0) - 46
    const over = box.bottom - floor
    if (over <= 0) return
    const main = document.getElementById('workspace')
    const scroller = main && getComputedStyle(main).overflowY === 'auto' ? main : window
    scroller.scrollBy({ top: over + 4 })
  }, [])

  useEffect(() => {
    if (!printing) return
    const host = document.getElementById('print-root')!
    host.dataset.only = 'reflection'
    const before = document.title
    document.title = (title || 'Reflection').replace(/[^\p{L}\p{N} .-]+/gu, '').trim() || 'Reflection'
    const done = () => setPrinting(null)
    window.addEventListener('afterprint', done)
    const t = setTimeout(() => window.print(), 250)
    return () => {
      clearTimeout(t)
      window.removeEventListener('afterprint', done)
      delete host.dataset.only
      document.title = before
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [printing])

  const marks = caret?.marks ?? {}
  const para = caret?.para
  const ed = () => editor.current!
  const words = countWords(paras)
  const status = { saved: 'Saved', saving: 'Saving…', unsaved: 'Typing…', failed: 'Not saved. Retrying…' }[saved]

  return (
    <div data-no-draft>
      <header className="flex flex-wrap items-center gap-3 px-5 pt-5 pb-3 sm:px-8">
        <input
          className="min-w-0 flex-1 basis-60 bg-transparent text-2xl font-semibold tracking-tight outline-none"
          placeholder="Untitled reflection"
          aria-label="Title"
          maxLength={160}
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            change({ title: e.target.value })
          }}
        />
        <span className="text-xs" role="status" style={{ color: saved === 'failed' ? 'var(--overdue)' : 'var(--ink-faint)' }}>
          {words} {words === 1 ? 'word' : 'words'} · {status}
        </span>
        <button type="button" className="btn" onClick={() => setPrinting({ paper: true })}>
          Print
        </button>
        <button type="button" className="btn" onClick={() => setPrinting({ paper: false })} title="Ink only, for printing on your own paper">
          Print ink only
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={async () => {
            // What goes in is what the server has, so save first.
            await flush()
            if (clean()) setAdding(true)
          }}
        >
          <IconCapsule />
          Add to capsule
        </button>
      </header>

      <div className="sticky z-20 border-y hairline" style={{ top: headerH, background: 'var(--panel)' }}>
        <div className="flex flex-wrap items-center gap-0.5 px-3 py-1.5 sm:px-6" role="toolbar" aria-label="Typing">
          <Tool label="Undo (Ctrl+Z)" disabled={!caret?.canUndo} onClick={() => ed().undo()}>
            <Glyph d="M7 4L3.500 7.500L7 11M4 7.500h8a4 4 0 0 1 0 8h-4" />
          </Tool>
          <Tool label="Redo (Ctrl+Y)" disabled={!caret?.canRedo} onClick={() => ed().redo()}>
            <Glyph d="M13 4l3.500 3.500L13 11M16 7.500h-8a4 4 0 0 0 0 8h4" />
          </Tool>
          <span className="tw-sep" />
          <div className="flex items-center gap-1.5 px-1" role="group" aria-label="Colour the selected words">
            <button
              type="button"
              className="tw-swatch"
              style={{ background: sheet.ink }}
              title="Ribbon colour"
              aria-label="Ribbon colour"
              aria-pressed={!marks.c}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => marks.c && ed().toggle('c', marks.c)}
            />
            {ACCENTS.map((a) => (
              <button
                key={a.hex}
                type="button"
                className="tw-swatch"
                style={{ background: a.hex }}
                title={a.hex === RED ? 'Red: select words, or press before typing' : a.label}
                aria-label={a.label}
                aria-pressed={marks.c === a.hex}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => ed().toggle('c', a.hex)}
              />
            ))}
          </div>
          <span className="tw-sep" />
          <Tool label="Bold: struck twice (Ctrl+B)" on={!!marks.b} onClick={() => ed().toggle('b', 1)}>
            <strong>B</strong>
          </Tool>
          <Tool label="Underline (Ctrl+U)" on={!!marks.u} onClick={() => ed().toggle('u', 1)}>
            <span className="underline">U</span>
          </Tool>
          <Tool label="Type over with x's" on={!!marks.x} onClick={() => ed().toggle('x', 1)}>
            xxx
          </Tool>
          <span className="tw-sep" />
          <Tool label="Less indent (Shift+Tab)" disabled={!para?.in} onClick={() => ed().layout((p) => ({ in: Math.max(0, (p.in ?? 0) - 1) }))}>
            <Glyph d="M3 4h14M9 8h8M9 12h8M3 16h14M6 7.500L3.500 10L6 12.500" />
          </Tool>
          <Tool label="More indent (Ctrl+])" disabled={(para?.in ?? 0) >= 8} onClick={() => ed().layout((p) => ({ in: Math.min(8, (p.in ?? 0) + 1) }))}>
            <Glyph d="M3 4h14M9 8h8M9 12h8M3 16h14M3.500 7.500L6 10L3.500 12.500" />
          </Tool>
          <Tool label="Indent the first line" on={para?.fl === 'first'} onClick={() => ed().layout((p) => ({ fl: p.fl === 'first' ? undefined : 'first' }))}>
            <Glyph d="M8 4h9M3 8h14M3 12h14M3 16h10" />
          </Tool>
          <Tool label="Hanging indent" on={para?.fl === 'hang'} onClick={() => ed().layout((p) => ({ fl: p.fl === 'hang' ? undefined : 'hang' }))}>
            <Glyph d="M3 4h14M8 8h9M8 12h9M8 16h6" />
          </Tool>
          <span className="tw-sep" />
          <Tool label="Align left" on={!para?.al} onClick={() => ed().layout(() => ({ al: undefined }))}>
            <Glyph d="M3 4h14M3 8h9M3 12h14M3 16h8" />
          </Tool>
          <Tool label="Centre" on={para?.al === 'c'} onClick={() => ed().layout(() => ({ al: 'c' }))}>
            <Glyph d="M3 4h14M6 8h8M3 12h14M6 16h8" />
          </Tool>
          <Tool label="Align right" on={para?.al === 'r'} onClick={() => ed().layout(() => ({ al: 'r' }))}>
            <Glyph d="M3 4h14M8 8h9M3 12h14M9 16h8" />
          </Tool>
          <span className="tw-sep" />
          <Tool label="Type today's date" onClick={() => ed().type(new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}>
            Date
          </Tool>
          <Tool label="Type a question to start from" onClick={() => ed().type(PROMPTS[Math.floor(Math.random() * PROMPTS.length)])}>
            Prompt
          </Tool>
          <span className="tw-sep" />
          <Tool
            label="Typewriter sounds"
            on={sound}
            onClick={() => {
              setSound(!sound)
              setSoundState(!sound)
              if (!sound) typewriter.bell()
            }}
          >
            Sound
          </Tool>
          <Tool
            label="Show the typewriter"
            on={showMachine}
            onClick={() => {
              setShowMachine(!showMachine)
              store(MACHINE, showMachine ? 'off' : 'on')
            }}
          >
            Machine
          </Tool>
        </div>
      </div>

      <div className="grid items-start gap-6 px-3 pt-6 sm:px-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <Fit>
            <PaperRoll paras={paras} sheet={sheet} struck={struck} breaks={breaks}>
              <TypeEditor
                ref={editor}
                initial={doc.paras}
                sheet={sheet}
                caretColour={sheet.ink}
                onChange={onChange}
                onBreaks={setBreaks}
                onCaret={setCaret}
                onCarriage={onCarriage}
                onKey={(k) => machine.current?.press(k)}
              />
            </PaperRoll>
          </Fit>
          {showMachine ? (
            <div ref={machineBox} className="tw-machine-wrap">
              <Machine
                ref={machine}
                onType={(ch) => {
                  if (ch === ' ') typewriter.space()
                  else typewriter.key()
                  ed().type(ch)
                }}
              />
            </div>
          ) : (
            <div className="h-10" />
          )}
        </div>
        <aside className="tw-aside pb-8" style={{ '--top': `${headerH + 62}px` } as CSSProperties}>
          <SheetPanel sheet={sheet} onChange={restyle} />
        </aside>
      </div>

      {adding && <AddToCapsule reflectionId={doc.id} title={title} onClose={() => setAdding(false)} />}
      {printing && createPortal(<PrintPages paras={paras} sheet={sheet} paper={printing.paper} breaks={breaks} />, document.getElementById('print-root')!)}
    </div>
  )
}
