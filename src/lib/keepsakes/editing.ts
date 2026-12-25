import type { Para, Run } from './model'

/**
 * The typed page as data, and the editable element it is typed into. The browser
 * does the typing (so phones, input methods and spell-checkers all work); this
 * reads the result back as paragraphs and runs, and applies colour and indents.
 */
export type Pos = { p: number; o: number }
export type Sel = { a: Pos; f: Pos }
export type Mark = 'c' | 'b' | 'u' | 'x'
export type Marks = Pick<Run, Mark>

const MARKS: Mark[] = ['c', 'b', 'u', 'x']
export const marksOf = (r: Marks): Marks => {
  const m: Marks = {}
  if (r.c) m.c = r.c
  if (r.b) m.b = 1
  if (r.u) m.u = 1
  if (r.x) m.x = 1
  return m
}
const same = (a: Marks, b: Marks) => MARKS.every((k) => a[k] === b[k])

/** Joins neighbours struck the same way and drops empties. */
export function tidy(runs: Run[]): Run[] {
  const out: Run[] = []
  for (const r of runs) {
    if (!r.t) continue
    const last = out[out.length - 1]
    if (last && same(last, r)) last.t += r.t
    else out.push({ t: r.t, ...marksOf(r) })
  }
  return out
}

export const lengthOf = (p: Para) => p.runs.reduce((n, r) => n + r.t.length, 0)
export const cmp = (a: Pos, b: Pos) => a.p - b.p || a.o - b.o
export const ordered = (s: Sel): [Pos, Pos] => (cmp(s.a, s.f) <= 0 ? [s.a, s.f] : [s.f, s.a])
export const collapsed = (s: Sel) => cmp(s.a, s.f) === 0

function cut(runs: Run[], from: number, to: number): Run[] {
  const out: Run[] = []
  let at = 0
  for (const r of runs) {
    const t = r.t.slice(Math.max(0, from - at), Math.max(0, to - at))
    if (t) out.push({ ...r, t })
    at += r.t.length
  }
  return out
}

/** The runs each selected paragraph contributes. */
function selectedRuns(paras: Para[], sel: Sel): Run[] {
  const [s, e] = ordered(sel)
  return paras.slice(s.p, e.p + 1).flatMap((p, i) => cut(p.runs, i === 0 ? s.o : 0, s.p + i === e.p ? e.o : Infinity))
}

/** How the text at the caret, or all of the selection, is struck. */
export function marksAt(paras: Para[], sel: Sel): Marks {
  if (collapsed(sel)) {
    const runs = paras[sel.a.p]?.runs ?? []
    const r = cut(runs, Math.max(0, sel.a.o - 1), Math.max(1, sel.a.o))[0]
    return r ? marksOf(r) : {}
  }
  const runs = selectedRuns(paras, sel)
  const first = runs[0] ?? { t: '' }
  const m: Marks = {}
  for (const k of MARKS) if (first[k] && runs.every((r) => r[k] === first[k])) Object.assign(m, { [k]: first[k] })
  return m
}

/** Strikes the selection again with a mark, or without it. */
export function setMark<K extends Mark>(paras: Para[], sel: Sel, mark: K, value: Run[K] | undefined): Para[] {
  const [s, e] = ordered(sel)
  return paras.map((p, i) => {
    if (i < s.p || i > e.p) return p
    const from = i === s.p ? s.o : 0
    const to = i === e.p ? e.o : lengthOf(p)
    const mid = cut(p.runs, from, to).map((r) => ({ ...r, [mark]: value }))
    return { ...p, runs: tidy([...cut(p.runs, 0, from), ...mid, ...cut(p.runs, to, Infinity)]) }
  })
}

/** Replaces the selection with typed text; new lines start new paragraphs laid out like this one. */
export function insert(paras: Para[], sel: Sel, text: string, marks: Marks): { paras: Para[]; sel: Sel } {
  const [s, e] = ordered(sel)
  const head = cut(paras[s.p].runs, 0, s.o)
  const tail = cut(paras[e.p].runs, e.o, Infinity)
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  const { runs: _, ...layout } = paras[s.p]
  const made = lines.map((t, i): Para => ({
    ...layout,
    runs: tidy([...(i === 0 ? head : []), { t, ...marks }, ...(i === lines.length - 1 ? tail : [])]),
  }))
  const last = lines.length - 1
  const at = { p: s.p + last, o: (last === 0 ? s.o : 0) + lines[last].length }
  return { paras: [...paras.slice(0, s.p), ...made, ...paras.slice(e.p + 1)], sel: { a: at, f: at } }
}

/** Changes the layout of every paragraph the selection touches. */
export function setLayout(paras: Para[], sel: Sel, change: (p: Para) => Partial<Omit<Para, 'runs'>>): Para[] {
  const [s, e] = ordered(sel)
  return paras.map((p, i) => {
    if (i < s.p || i > e.p) return p
    const next = { ...p, ...change(p) }
    if (!next.in) delete next.in
    if (!next.fl) delete next.fl
    if (!next.al || next.al === 'l') delete next.al
    return next
  })
}

/** Where each wrapped line of a paragraph begins, not counting the first. */
export function lineBreaks(el: HTMLElement): number[] {
  const nodes: { node: Text; from: number }[] = []
  let n = 0
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    nodes.push({ node, from: n })
    n += node.length
  }
  if (n < 2) return []
  const range = document.createRange()
  const top = (i: number) => {
    const at = nodes.findLast((x) => x.from <= i)!
    range.setStart(at.node, i - at.from)
    range.setEnd(at.node, i - at.from + 1)
    return (range.getClientRects()[0] ?? range.getBoundingClientRect()).top
  }
  const out: number[] = []
  const last = top(n - 1)
  let from = 0
  let now = top(0)
  // Letters only ever move down the page, so each line's end can be found by halving.
  while (last - now > 4) {
    let lo = from
    let hi = n - 1
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1
      if (top(mid) - now > 4) hi = mid
      else lo = mid
    }
    out.push(hi)
    from = hi
    now = top(hi)
  }
  return out
}

// ---- the editable element ----

export function writeDom(root: HTMLElement, paras: Para[]) {
  root.replaceChildren(
    ...paras.map((p) => {
      const el = document.createElement('p')
      if (p.in) el.dataset.in = String(p.in)
      if (p.fl) el.dataset.fl = p.fl
      if (p.al) el.dataset.al = p.al
      for (const r of p.runs) {
        const m = marksOf(r)
        if (!Object.keys(m).length) {
          el.append(r.t)
          continue
        }
        const span = document.createElement('span')
        for (const [k, v] of Object.entries(m)) span.dataset[k] = String(v)
        span.textContent = r.t
        el.append(span)
      }
      if (!el.childNodes.length) el.append(document.createElement('br'))
      return el
    })
  )
}

const isPara = (n: Node | null): n is HTMLElement => n instanceof HTMLElement && (n.tagName === 'P' || n.tagName === 'DIV')

function runsOf(el: Node, stop: Node): Run[] {
  const runs: Run[] = []
  const walk = (n: Node, m: Marks) => {
    if (n.nodeType === Node.TEXT_NODE) {
      runs.push({ t: (n.nodeValue ?? '').replace(/\u00a0|\n/g, ' '), ...m })
      return
    }
    if (n instanceof HTMLElement && n !== stop) {
      const d = n.dataset
      m = { ...m, ...marksOf({ c: d.c, b: d.b ? 1 : undefined, u: d.u ? 1 : undefined, x: d.x ? 1 : undefined }) }
    }
    n.childNodes.forEach((k) => walk(k, m))
  }
  walk(el, {})
  return tidy(runs)
}

/** Whether the element is still a plain list of paragraphs; clearing it all can leave something else. */
export const isTidy = (root: HTMLElement) => root.childNodes.length > 0 && [...root.childNodes].every(isPara)

export function readDom(root: HTMLElement): Para[] {
  const paras: Para[] = []
  let loose: Run[] | null = null
  root.childNodes.forEach((n) => {
    if (isPara(n)) {
      loose = null
      const p: Para = { runs: runsOf(n, n) }
      if (Number(n.dataset.in)) p.in = Number(n.dataset.in)
      if (n.dataset.fl === 'first' || n.dataset.fl === 'hang') p.fl = n.dataset.fl
      if (n.dataset.al === 'c' || n.dataset.al === 'r') p.al = n.dataset.al
      paras.push(p)
    } else {
      if (!loose) paras.push({ runs: (loose = []) })
      loose.push(...runsOf(n, root))
    }
  })
  return paras.length ? paras : [{ runs: [] }]
}

function posOf(root: HTMLElement, node: Node, offset: number): Pos {
  if (node === root) {
    const kids = root.childNodes
    if (offset < kids.length) return { p: offset, o: 0 }
    return { p: Math.max(0, kids.length - 1), o: kids[kids.length - 1]?.textContent?.length ?? 0 }
  }
  let top: Node = node
  while (top.parentNode && top.parentNode !== root) top = top.parentNode
  const range = document.createRange()
  range.setStart(top, 0)
  range.setEnd(node, offset)
  return { p: Math.max(0, [...root.childNodes].indexOf(top as ChildNode)), o: range.toString().length }
}

/** The selection as paragraph and character positions; null when it is elsewhere. */
export function getSel(root: HTMLElement): Sel | null {
  const s = document.getSelection()
  if (!s?.anchorNode || !s.focusNode || !root.contains(s.anchorNode) || !root.contains(s.focusNode)) return null
  return { a: posOf(root, s.anchorNode, s.anchorOffset), f: posOf(root, s.focusNode, s.focusOffset) }
}

function place(root: HTMLElement, pos: Pos): [Node, number] {
  const el = root.childNodes[Math.min(pos.p, root.childNodes.length - 1)]
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  let left = pos.o
  let last: Node | null = null
  while (walker.nextNode()) {
    last = walker.currentNode
    const n = last.nodeValue!.length
    if (left <= n) return [last, left]
    left -= n
  }
  return last ? [last, last.nodeValue!.length] : [el, 0]
}

export function setSel(root: HTMLElement, sel: Sel) {
  const [an, ao] = place(root, sel.a)
  const [fn, fo] = place(root, sel.f)
  document.getSelection()?.setBaseAndExtent(an, ao, fn, fo)
}
