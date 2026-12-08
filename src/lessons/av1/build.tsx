import type { ReactNode } from 'react'
import type { Chapter, Deck, SlideDef } from '../decks'
import type { Scene } from '../kit'
import type { SpriteName } from '../pixel'
import { Title, type CastSpot } from '../scenes'
import { TeachFrame, teachScene } from '../teach'
import { Prac } from './Prac'
import type { AvLevel, AvQ } from './types'

/**
 * Builds a level's Additional V1 chapters and decks. Each chapter has its
 * teaching decks (the theory, in order, with worked examples and memory
 * tricks) and, apart from them, practice decks that follow the book's
 * sections. The end-of-year papers form one more chapter.
 */

export type AvTeachDeck = { title: string; blurb: string; slides: SlideDef[] }

export type AvPack = {
  data: AvLevel
  /** Figures by question id; picture options as id + 'A' … 'D'. */
  figs: Record<string, () => ReactNode>
  /** Teaching decks by chapter number. */
  teach: Record<number, AvTeachDeck[]>
  /** Cover for each chapter: a scene and a few things. */
  covers: Record<number, [Scene, SpriteName[]]>
}

const CASTS: CastSpot[][] = [
  [{ who: 'pip', x: 22 }, { who: 'jessie', x: 74, flip: true }],
  [{ who: 'ravi', x: 22 }, { who: 'bolt', x: 74, flip: true }],
  [{ who: 'jessie', x: 24 }, { who: 'bolt', x: 72, flip: true }],
  [{ who: 'bolt', x: 26 }, { who: 'pip', x: 70, flip: true }],
]

const SECTION_NAME: Record<string, string> = { A: 'Multiple choice', B: 'Short answer', C: 'Problem sums' }

/** A question can be shown when every picture it needs has been drawn. */
function ready(q: AvQ, figs: AvPack['figs']) {
  if (q.f && !figs[q.id]) return false
  if (q.cf && !['A', 'B', 'C', 'D'].every((l) => figs[q.id + l])) return false
  return true
}

function pracSlides(qs: AvQ[], figs: AvPack['figs'], scene: Scene, label: string): SlideDef[] {
  return qs.map((q, i) => ({
    id: q.id,
    title: `Question ${q.n}`,
    ref: `${q.m} mark${q.m === 1 ? '' : 's'}`,
    scored: true,
    render: () => <Prac q={q} n={i + 1} of={qs.length} scene={scene} label={label} fig={figs[q.id]?.()} choiceFigs={q.cf ? ['A', 'B', 'C', 'D'].map((l) => figs[q.id + l]()) : undefined} />,
  }))
}

/** Split a long list into decks of about `size`. */
function chunks<T>(xs: T[], size: number): T[][] {
  if (xs.length <= size + 3) return [xs]
  const n = Math.ceil(xs.length / size)
  const per = Math.ceil(xs.length / n)
  return Array.from({ length: n }, (_, i) => xs.slice(i * per, (i + 1) * per)).filter((x) => x.length)
}

export function buildLevel(pack: AvPack): { chapters: Chapter[]; decks: Deck[] } {
  const { data, figs, teach, covers } = pack
  const lv = data.level
  const P = lv.toUpperCase()
  const chapters: Chapter[] = []
  const decks: Deck[] = []

  for (const c of data.chapters) {
    const [scene, sprites] = covers[c.n] ?? ['paper', ['star']]
    const ch: Chapter = {
      id: `${lv}-av1-c${c.n}`,
      level: lv,
      source: 'av1',
      slug: `c${c.n}`,
      number: c.n,
      title: c.title,
      sections: [
        { id: 'learn', name: 'Teaching slides' },
        { id: 'practice', name: 'Practice' },
      ],
    }
    chapters.push(ch)

    // teaching
    ;(teach[c.n] ?? []).forEach((t, i) => {
      const id = `av1-${lv}-c${c.n}-learn${i + 1}`
      const framed = t.slides.map((s, j) => ({ ...s, render: () => <TeachFrame deck={id} scene={s.scene ?? teachScene(scene, id, j + 1)} index={j}>{s.render()}</TeachFrame> }))
      decks.push({
        id,
        chapter: ch.id,
        kind: 'class',
        title: t.title,
        blurb: t.blurb,
        sections: ['learn'],
        refs: [`${t.slides.length} slides`],
        minutes: Math.max(10, Math.round(t.slides.length * 2.5)),
        cover: { scene, sprites },
        slides: [
          { id: 'title', title: t.title, render: () => <Title kicker={`${P} · Chapter ${c.n} · Teaching ${i + 1}`} title={t.title} sub={c.title} scene={scene} cast={CASTS[(c.n + i) % CASTS.length]} /> },
          ...framed,
        ],
      })
    })

    // practice, by the book's sections
    const shown = c.qs.filter((q) => ready(q, figs))
    const groups: [string, AvQ[]][] = []
    for (const q of shown) {
      const key = q.s || '-'
      const g = groups.find((x) => x[0] === key)
      if (g) g[1].push(q)
      else groups.push([key, [q]])
    }
    let part = 0
    for (const [key, qs] of groups) {
      for (const [j, set] of chunks(qs, 10).entries()) {
        part++
        const name = SECTION_NAME[key] ?? `Practice ${part}`
        const title = key in SECTION_NAME ? `Section ${key} · ${name}${j ? ` (${j + 1})` : ''}` : `Practice ${part}`
        const id = `av1-${lv}-c${c.n}-prac-${key === '-' ? part : key.toLowerCase() + (j ? j + 1 : '')}`
        decks.push({
          id,
          chapter: ch.id,
          kind: 'student',
          title,
          blurb: `${set.length} questions, ${set.reduce((n, q) => n + q.m, 0)} marks. Try each one, then press next to see the working, one line at a time.`,
          sections: ['practice'],
          refs: [`Q${set[0].n}–${set[set.length - 1].n}`],
          minutes: Math.max(8, set.reduce((n, q) => n + q.m, 0) * 2),
          cover: { scene, sprites },
          slides: [
            { id: 'title', title: 'Start', render: () => <Title kicker={`${P} · Chapter ${c.n} · Practice`} title={title} sub={c.title} scene={scene} cast={CASTS[(c.n + part) % CASTS.length]} /> },
            ...pracSlides(set, figs, scene, key in SECTION_NAME ? `Section ${key}` : 'Practice'),
          ],
        })
      }
    }
  }

  // end-of-year papers
  if (data.exams.length) {
    const ch: Chapter = {
      id: `${lv}-av1-exam`,
      level: lv,
      source: 'av1',
      slug: 'exam',
      number: data.chapters.length + 1,
      label: 'Exam',
      title: 'End-of-Year Practice',
      sections: data.exams.map((e) => ({ id: e.code.toLowerCase(), name: e.title })),
    }
    chapters.push(ch)
    for (const e of data.exams) {
      const shown = e.qs.filter((q) => ready(q, figs))
      const sets = chunks(shown, 12)
      sets.forEach((set, j) => {
        const title = `${e.title.split(':')[0]}${sets.length > 1 ? ` · Part ${j + 1}` : ''}`
        decks.push({
          id: `av1-${lv}-exam-${e.code.toLowerCase()}-${j + 1}`,
          chapter: ch.id,
          kind: 'student',
          title,
          blurb: `${e.title}. Questions ${set[0].n} to ${set[set.length - 1].n}: ${set.reduce((n, q) => n + q.m, 0)} marks.`,
          sections: [e.code.toLowerCase()],
          refs: [`Q${set[0].n}–${set[set.length - 1].n}`],
          minutes: Math.max(10, set.reduce((n, q) => n + q.m, 0) * 2),
          cover: { scene: 'space', sprites: ['trophy', 'star'] },
          slides: [
            { id: 'title', title: 'Start', render: () => <Title kicker={`${P} · End-of-Year Practice`} title={title} sub={e.title} scene="space" cast={CASTS[j % CASTS.length]} /> },
            ...pracSlides(set, figs, 'paper', e.title.split(':')[0]),
          ],
        })
      })
    }
  }
  return { chapters, decks }
}
