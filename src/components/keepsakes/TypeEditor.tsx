import { forwardRef, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent } from 'react'
import type { Para, Sheet } from '../../lib/keepsakes/model'
import {
  collapsed,
  getSel,
  insert,
  lineBreaks,
  isTidy,

  marksAt,
  readDom,
  setLayout,
  setMark,
  setSel,
  writeDom,
  type Mark,
  type Marks,
  type Pos,
  type Sel,
} from '../../lib/keepsakes/editing'
import { typewriter } from '../../lib/keepsakes/sound'
import { SIDE, PAGE_W, metrics } from '../../lib/keepsakes/stationery'
import { sheetVars, type Breaks } from './Paper'

export type EditorHandle = {
  type: (text: string) => void
  enter: () => void
  toggle: <K extends Mark>(mark: K, value: Marks[K]) => void
  layout: (change: (p: Para) => Partial<Omit<Para, 'runs'>>) => void
  undo: () => void
  redo: () => void
  focus: () => void
}

/** What the toolbar shows: how the text at the caret is struck and laid out. */
export type Caret = { marks: Marks; para: Para; canUndo: boolean; canRedo: boolean; ranged: boolean }

type Step = { paras: Para[]; sel: Sel; typed: boolean; at: number }

/**
 * The layer that is typed into. Its own letters are invisible; the inked ones
 * lie underneath, wrapping at exactly the same places.
 */
export const TypeEditor = forwardRef<
  EditorHandle,
  {
    initial: Para[]
    sheet: Sheet
    caretColour: string
    onChange: (paras: Para[], struck: Pos | null, breaks: Breaks) => void
    /** The lines turned somewhere else: a new typeface, size or indent. */
    onBreaks: (breaks: Breaks) => void
    onCaret: (c: Caret) => void
    /** Where the caret is: 0 to 1 across the sheet, and its box on screen. */
    onCarriage: (x: number, box: DOMRect) => void
    onKey: (key: string) => void
  }
>(function TypeEditor({ initial, sheet, caretColour, onChange, onBreaks, onCaret, onCarriage, onKey }, ref) {
  const el = useRef<HTMLDivElement>(null)
  const paras = useRef(initial)
  const sel = useRef<Sel>({ a: { p: 0, o: 0 }, f: { p: 0, o: 0 } })
  /** The ribbon position chosen with nothing selected: used by the next letter typed. */
  const pending = useRef<Marks | null>(null)
  const steps = useRef<Step[]>([{ paras: initial, sel: sel.current, typed: false, at: 0 }])
  const step = useRef(0)
  const composing = useRef(false)
  const rang = useRef(false)
  const measured = useRef(new WeakMap<Para, number[]>())

  /** Reads the line breaks off the page; only paragraphs that changed are measured again. */
  const measure = useCallback((): Breaks => {
    const kids = el.current!.children
    return paras.current.map((p, i) => {
      let b = measured.current.get(p)
      if (!b) measured.current.set(p, (b = kids[i] ? lineBreaks(kids[i] as HTMLElement) : []))
      return b
    })
  }, [])

  const tellCaret = useCallback(() => {
    const p = paras.current
    onCaret({
      marks: pending.current ?? marksAt(p, sel.current),
      para: p[sel.current.f.p] ?? p[0],
      canUndo: step.current > 0,
      canRedo: step.current < steps.current.length - 1,
      ranged: !collapsed(sel.current),
    })
  }, [onCaret])

  const tellCarriage = useCallback(
    (typing: boolean) => {
      const root = el.current!
      const s = document.getSelection()
      if (!s?.focusNode || !root.contains(s.focusNode)) return
      const range = document.createRange()
      range.setStart(s.focusNode, s.focusOffset)
      let box = range.getBoundingClientRect()
      // An empty line has no text box of its own.
      if (!box.height) box = (s.focusNode instanceof Element ? s.focusNode : s.focusNode.parentElement!).getBoundingClientRect()
      const frame = root.getBoundingClientRect()
      const x = Math.min(1, Math.max(0, (box.left - frame.left) / frame.width))
      onCarriage(x, box)
      // The margin bell, a few letters before the end of the line.
      const near = x > (PAGE_W - SIDE - sheet.size * 4) / PAGE_W
      if (typing && near && !rang.current) typewriter.bell()
      rang.current = near
    },
    [onCarriage, sheet.size]
  )

  /** Takes a new version of the page, remembers it for undo and passes it up. */
  const publish = useCallback(
    (next: Para[], nextSel: Sel, typed: boolean, struck: Pos | null) => {
      // Paragraphs that did not change keep their identity, so only the edited one is inked again.
      const old = paras.current
      const shift = next.length - old.length
      next = next.map((p, i) => {
        const key = JSON.stringify(p)
        return [old[i], old[i - shift]].find((o) => o && JSON.stringify(o) === key) ?? p
      })
      paras.current = next
      sel.current = nextSel
      const last = steps.current[step.current]
      const now = Date.now()
      const entry = { paras: next, sel: nextSel, typed, at: now }
      if (typed && last.typed && now - last.at < 900) {
        steps.current = [...steps.current.slice(0, step.current), entry]
      } else {
        steps.current = [...steps.current.slice(0, step.current + 1), entry].slice(-250)
        step.current = steps.current.length - 1
      }
      onChange(next, struck, measure())
      tellCaret()
    },
    [onChange, tellCaret, measure]
  )

  /** An edit made to the data, then put back on the page. */
  const apply = useCallback(
    (next: Para[], nextSel: Sel, struck: Pos | null = null) => {
      const root = el.current!
      writeDom(root, next)
      root.focus({ preventScroll: true })
      setSel(root, nextSel)
      publish(next, nextSel, struck !== null, struck)
    },
    [publish]
  )

  const type = useCallback(
    (text: string) => {
      const marks = pending.current ?? marksAt(paras.current, sel.current)
      pending.current = null
      const r = insert(paras.current, sel.current, text, marks)
      const struck = text.length === 1 ? { p: r.sel.f.p, o: r.sel.f.o - 1 } : null
      apply(r.paras, r.sel, struck)
      tellCarriage(true)
    },
    [apply, tellCarriage]
  )

  const jump = useCallback(
    (to: number) => {
      const s = steps.current[to]
      if (!s) return
      step.current = to
      pending.current = null
      paras.current = s.paras
      sel.current = s.sel
      writeDom(el.current!, s.paras)
      el.current!.focus({ preventScroll: true })
      setSel(el.current!, s.sel)
      onChange(s.paras, null, measure())
      tellCaret()
    },
    [onChange, tellCaret, measure]
  )

  const layout: EditorHandle['layout'] = useCallback((change) => apply(setLayout(paras.current, sel.current, change), sel.current), [apply])

  const toggle: EditorHandle['toggle'] = useCallback(
    (mark, value) => {
      const s = sel.current
      const now = pending.current ?? marksAt(paras.current, s)
      const next = now[mark] === value ? undefined : value
      if (collapsed(s)) {
        pending.current = { ...now, [mark]: next }
        el.current!.focus({ preventScroll: true })
        setSel(el.current!, s)
        tellCaret()
      } else apply(setMark(paras.current, s, mark, next), s)
    },
    [apply, tellCaret]
  )

  useImperativeHandle(
    ref,
    () => ({
      type,
      enter: () => {
        typewriter.carriage()
        type('\n')
      },
      toggle,
      layout,
      undo: () => jump(step.current - 1),
      redo: () => jump(step.current + 1),
      focus: () => {
        el.current!.focus({ preventScroll: true })
        setSel(el.current!, sel.current)
      },
    }),
    [type, toggle, layout, jump]
  )

  useLayoutEffect(() => {
    writeDom(el.current!, paras.current)
  }, [])

  const { font, size, leading, tab, autoIndent } = sheet
  useLayoutEffect(() => {
    const again = () => {
      if (!el.current?.clientWidth) return
      measured.current = new WeakMap()
      onBreaks(measure())
    }
    again()
    // Typefaces arrive late, and a hidden tab has no layout until it is shown.
    document.fonts.addEventListener('loadingdone', again)
    const ro = new ResizeObserver(again)
    ro.observe(el.current!.parentElement!)
    return () => {
      document.fonts.removeEventListener('loadingdone', again)
      ro.disconnect()
    }
  }, [font, size, leading, tab, autoIndent, measure, onBreaks])

  // Follow the caret, however it moves.
  useEffect(() => {
    const onSelect = () => {
      const root = el.current
      if (!root || composing.current) return
      const s = getSel(root)
      if (!s) return
      const moved = JSON.stringify(s) !== JSON.stringify(sel.current)
      if (moved) {
        sel.current = s
        pending.current = null
      }
      tellCaret()
      tellCarriage(false)
    }
    document.addEventListener('selectionchange', onSelect)
    return () => document.removeEventListener('selectionchange', onSelect)
  }, [tellCaret, tellCarriage])

  // beforeinput and input are bound directly: React's versions leave out the input type.
  useEffect(() => {
    const root = el.current!
    const before = (e: InputEvent) => {
      if (e.inputType === 'historyUndo' || e.inputType === 'historyRedo') {
        e.preventDefault()
        jump(step.current + (e.inputType === 'historyUndo' ? -1 : 1))
      } else if (e.inputType.startsWith('format')) e.preventDefault()
      else if (e.inputType === 'insertParagraph' || e.inputType === 'insertLineBreak') {
        e.preventDefault()
        sel.current = getSel(root) ?? sel.current
        typewriter.carriage()
        type('\n')
      } else if (e.inputType === 'insertText' && e.data && !e.isComposing) {
        if (e.data === ' ') typewriter.space()
        else typewriter.key()
        if (pending.current) {
          e.preventDefault()
          type(e.data)
        }
      } else if (e.inputType.startsWith('delete')) typewriter.back()
    }
    const read = (e: InputEvent | null) => {
      let next = readDom(root)
      let s = getSel(root) ?? sel.current
      if (!isTidy(root)) {
        // Everything was cleared: put an empty paragraph back.
        writeDom(root, next)
        setSel(root, s)
        next = readDom(root)
        s = getSel(root) ?? s
      }
      pending.current = null
      const typed = e?.inputType === 'insertText' || e?.inputType === 'insertCompositionText'
      publish(next, s, typed || !!e?.inputType.startsWith('delete'), typed && e?.data ? { p: s.f.p, o: s.f.o - 1 } : null)
      tellCarriage(typed)
    }
    const input = (e: Event) => read(e as InputEvent)
    const start = () => (composing.current = true)
    const end = () => {
      composing.current = false
      read(null)
    }
    root.addEventListener('beforeinput', before)
    root.addEventListener('input', input)
    root.addEventListener('compositionstart', start)
    root.addEventListener('compositionend', end)
    return () => {
      root.removeEventListener('beforeinput', before)
      root.removeEventListener('input', input)
      root.removeEventListener('compositionstart', start)
      root.removeEventListener('compositionend', end)
    }
  }, [jump, publish, tellCarriage, type])

  function onKeyDown(e: KeyboardEvent) {
    onKey(e.key)
    if (e.nativeEvent.isComposing) return
    const mod = e.ctrlKey || e.metaKey
    const key = e.key.toLowerCase()
    const stop = () => {
      e.preventDefault()
      sel.current = getSel(el.current!) ?? sel.current
    }
    if (mod && key === 'z') {
      stop()
      jump(step.current + (e.shiftKey ? 1 : -1))
    } else if (mod && key === 'y') {
      stop()
      jump(step.current + 1)
    } else if (mod && (key === 'b' || key === 'u')) {
      stop()
      toggle(key, 1)
    } else if (mod && (key === ']' || key === '[')) {
      stop()
      layout((p) => ({ in: Math.min(8, Math.max(0, (p.in ?? 0) + (key === ']' ? 1 : -1))) }))
    } else if (e.key === 'Tab' && !mod && !e.altKey) {
      stop()
      typewriter.space()
      // Tab over a selection indents it, as in any editor; on its own it moves to the next stop.
      if (e.shiftKey) layout((p) => ({ in: Math.max(0, (p.in ?? 0) - 1) }))
      else if (sel.current.a.p !== sel.current.f.p) layout((p) => ({ in: Math.min(8, (p.in ?? 0) + 1) }))
      else type('\t')
    } else if (e.key === 'Backspace' && !mod) {
      const s = getSel(el.current!)
      const p = s && paras.current[s.f.p]
      if (s && p && collapsed(s) && s.f.o === 0 && (p.in || p.fl || p.al)) {
        stop()
        layout((q) => (q.al ? { al: undefined } : q.fl ? { fl: undefined } : { in: (q.in ?? 1) - 1 }))
      }
    }
  }

  return (
    <div
      ref={el}
      className="tw-text tw-edit"
      style={{ ...sheetVars(sheet), minHeight: metrics(sheet).pageText + metrics(sheet).top * 2, '--tw-caret': caretColour } as CSSProperties}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      role="textbox"
      aria-multiline
      aria-label="Your reflection"
      onKeyDown={onKeyDown}
      onPaste={(e) => {
        e.preventDefault()
        const t = e.clipboardData.getData('text/plain')
        if (!t) return
        sel.current = getSel(el.current!) ?? sel.current
        type(t)
      }}
      onDrop={(e) => e.preventDefault()}
    />
  )
})

