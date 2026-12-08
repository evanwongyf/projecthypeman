import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { MetaItem, PageHeader } from '../components/PageHeader'
import { NotFound } from './NotFound'
import { CHAPTERS, DECKS, LEVELS, SOURCES, chapterOf, findDeck, lessonPath, type Chapter, type Deck, type DeckKind, type Source } from '../lessons/decks'
import { Player, deckStars, lastSlide } from '../lessons/Player'
import { Backdrop } from '../lessons/scenes'
import { Sprite } from '../lessons/pixel'
import { ArtToggle } from '../lessons/ArtToggle'
import { CcePages } from '../lessons/cce/CcePages'
import { StrandToggle } from '../lessons/cce/StrandToggle'
import { useArtStyle, useLessonFonts } from '../lessons/art'
import '../lessons/lessons.css'

const SOURCE_KEY = 'hypeman.lessons.source'

function lastSource(): Source {
  try {
    const s = localStorage.getItem(SOURCE_KEY)
    return s === 'tlg' || s === 'av1' ? s : 'tb'
  } catch {
    return 'tb'
  }
}

function rememberSource(s: Source) {
  try {
    localStorage.setItem(SOURCE_KEY, s)
  } catch {
    /* fine */
  }
}

/** "1A · Chapter 1" for the textbook, "Chapter 1" for the guide. */
export function chapterLabel(c: Chapter) {
  return c.label ?? `${c.book ? `${c.book} · ` : ''}Chapter ${c.number}`
}

/**
 * Lessons, addressed as a path:
 *   /lessons                              the levels
 *   /lessons/p1                           → the last source used
 *   /lessons/p1/tb                        TB, TLG or Additional V1 (av1), with its chapters
 *   /lessons/p1/tb/1a-c1                  a chapter's decks
 *   /lessons/p1/tb/1a-c1/tb1a-c1          a deck, playing
 * Old addresses (/lessons/<deck>) redirect to the deck's new home.
 */
export function LessonsPage() {
  const params = useParams()
  const [level, source, slug, deckId] = (params['*'] ?? '').split('/').filter(Boolean)

  if (!level) return <LevelPicker />
  // The non-academic strand: character and citizenship episodes.
  if (level === 'cce') return <CcePages rest={[source, slug, deckId].filter(Boolean)} />
  const legacy = findDeck(level)
  if (legacy) return <Navigate to={lessonPath(chapterOf(legacy), legacy)} replace />
  if (!LEVELS.some((l) => l.id === level)) return <NotFound />
  if (!source) return <Navigate to={`/lessons/${level}/${lastSource()}`} replace />
  if (source !== 'tb' && source !== 'tlg' && source !== 'av1') return <NotFound />
  if (!slug) return <SourcePage level={level} source={source} />
  const chapter = CHAPTERS.find((c) => c.level === level && c.source === source && c.slug === slug)
  if (!chapter) return <NotFound />
  if (!deckId) return <ChapterPage chapter={chapter} />
  const deck = findDeck(deckId)
  // A deck that has moved or been split lands on its chapter.
  if (!deck || deck.chapter !== chapter.id) return <Navigate to={lessonPath(chapter)} replace />
  return <Player deck={deck} key={deck.id} />
}

// ---------------------------------------------------------------------------

function LevelPicker() {
  useLessonFonts()
  return (
    <>
      <PageHeader
        eyebrow="Teaching assets"
        title="Lessons"
        meta={
          <>
            <MetaItem label="levels">{LEVELS.length}</MetaItem>
            <MetaItem label="decks">{DECKS.filter((d) => d.kind !== 'tool').length}</MetaItem>
            <MetaItem label="slides">{DECKS.reduce((n, d) => n + d.slides.length, 0)}</MetaItem>
          </>
        }
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <StrandToggle strand="academic" />
            <ArtToggle />
          </div>
        }
      />
      <AssetBand />
      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-8 xl:grid-cols-3">
        {LEVELS.map((l) => {
          const tb = CHAPTERS.filter((c) => c.level === l.id && c.source === 'tb')
          const tlg = CHAPTERS.filter((c) => c.level === l.id && c.source === 'tlg')
          const av1 = CHAPTERS.filter((c) => c.level === l.id && c.source === 'av1' && !c.label)
          return (
            <Link key={l.id} to={`/lessons/${l.id}`} className="panel lx-deckcard block overflow-hidden">
              <div className="lx-cover">
                <Backdrop scene="pond" quiet />
                <div className="lx-cover-sprites">
                  <Sprite name="pip" size={5} />
                  <Sprite name="jessie" size={4} />
                  <Sprite name="bolt" size={4} />
                  <Sprite name="ravi" size={4} />
                </div>
                <span className="lx-cover-title">{l.name}</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{l.name}</h3>
                <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  TB: {tb.length} chapters ({[...new Set(tb.map((c) => `TB ${c.book}`))].join(', ')}). TLG: {tlg.length} chapters. Additional V1: {av1.length} chapters.
                </p>
                <p className="label mt-3" style={{ color: 'var(--accent)' }}>
                  open →
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </>
  )
}

/**
 * What the Assets toggle actually changes, on the page that carries it: the
 * same handful of lesson objects, drawn in whichever set is on. Every deck
 * cover below it redraws at the same time, which is the real preview.
 */
function AssetBand() {
  const art = useArtStyle()
  const retro = art === 'retro'
  return (
    <section className="panel mx-5 mt-5 p-5 sm:mx-8 sm:mt-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <p className="label">Assets · {retro ? 'Retro' : 'Cartoon'}</p>
          <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
            {retro
              ? 'Pixel art drawn from text grids, with arcade type. The original look: small, sharp and chunky.'
              : 'The same lessons drawn as smooth vector shapes with a bold outline, typeset in Inter. Clearer on a projector and from the back of a room.'}
          </p>
          <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
            The choice covers every deck, cover and tool in P1 Textbook 1A and 1B, and it is remembered on this device.
          </p>
        </div>
        <div className="lx-assetband">
          {(['pip', 'duck', 'apple', 'star', 'bus', 'cupcake', 'owl', 'kite'] as const).map((s) => (
            <Sprite key={s} name={s} size={2.6} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------

function LevelHeader({ level, source }: { level: string; source: Source }) {
  const l = LEVELS.find((x) => x.id === level)!
  const chapters = CHAPTERS.filter((c) => c.level === level && c.source === source)
  const decks = DECKS.filter((d) => chapters.some((c) => c.id === d.chapter))
  return (
    <PageHeader
      eyebrow="Lessons"
      title={l.name}
      meta={
        <>
          <MetaItem label="chapters">{chapters.length}</MetaItem>
          <MetaItem label="decks">{decks.filter((d) => d.kind !== 'tool').length}</MetaItem>
          <MetaItem label="slides">{decks.reduce((n, d) => n + d.slides.length, 0)}</MetaItem>
        </>
      }
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <ArtToggle compact />
          <div className="flex border hairline" role="tablist" aria-label="Material type">
          {(['tb', 'tlg', 'av1'] as Source[]).map((s) => (
            <Link
              key={s}
              role="tab"
              aria-selected={s === source}
              to={`/lessons/${level}/${s}`}
              onClick={() => rememberSource(s)}
              className={`btn !border-0 ${s === source ? 'btn-primary' : 'btn-ghost'}`}
            >
              {SOURCES[s].name}
            </Link>
            ))}
          </div>
        </div>
      }
    />
  )
}

function SourcePage({ level, source }: { level: string; source: Source }) {
  useLessonFonts()
  useEffect(() => rememberSource(source), [source])
  const chapters = CHAPTERS.filter((c) => c.level === level && c.source === source)
  return (
    <>
      <LevelHeader level={level} source={source} />
      <div className="p-5 sm:p-8">
        <p className="mb-6 max-w-2xl text-sm" style={{ color: 'var(--ink-soft)' }}>
          {SOURCES[source].blurb}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {chapters.map((c) => {
            const decks = DECKS.filter((d) => d.chapter === c.id)
            const lead = decks.find((d) => d.kind === 'class') ?? decks[0]
            if (!lead) return null
            return (
              <Link key={c.id} to={lessonPath(c)} className="panel lx-deckcard block overflow-hidden">
                <div className="lx-cover">
                  <Backdrop scene={lead.cover.scene} quiet />
                  <div className="lx-cover-sprites">
                    {lead.cover.sprites.map((s, i) => (
                      <Sprite key={i} name={s} size={i === 0 ? 5 : 3} />
                    ))}
                  </div>
                  <span className="lx-cover-title">
                    {chapterLabel(c)} · {c.title}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">
                    {chapterLabel(c)}: {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
                    {c.sections.map((x) => x.name).join(' · ')}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="label">
                      {c.pages ? `TB ${c.book} ${c.pages} · ` : ''}
                      {decks.length} decks · {decks.reduce((n, d) => n + d.slides.length, 0)} slides
                    </span>
                    <span className="label" style={{ color: 'var(--accent)' }}>
                      open →
                    </span>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}

// ---------------------------------------------------------------------------

const GROUPS: Record<'tlg', { kind: DeckKind; title: string; body: string }[]> = {
  tlg: [
    { kind: 'class', title: 'Class slides', body: 'Present on the board. Story beats, teaching cards and drag-and-drop activities, with notes and questions to ask.' },
    { kind: 'story', title: 'Story run-through', body: 'The whole chapter told as one adventure. Good for a hook, a recap or a reading corner.' },
    { kind: 'student', title: 'Student packages', body: 'Self-paced quests with on-screen number pads, instant feedback and stars.' },
    { kind: 'tool', title: 'Toolkit', body: 'One-screen manipulatives to pull up in any lesson.' },
  ],
}

function ChapterPage({ chapter }: { chapter: Chapter }) {
  useLessonFonts()
  useEffect(() => rememberSource(chapter.source), [chapter.source])
  const [section, setSection] = useState<string | null>(null)
  const siblings = CHAPTERS.filter((c) => c.level === chapter.level && c.source === chapter.source)
  const decks = DECKS.filter((d) => d.chapter === chapter.id && (!section || d.sections.includes(section)))
  const sectionName = (id: string) => chapter.sections.find((x) => x.id === id)?.name ?? id

  return (
    <>
      <LevelHeader level={chapter.level} source={chapter.source} />
      <div className="p-5 sm:p-8">
        <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Chapter">
          {siblings.map((c) => (
            <Link key={c.id} role="tab" aria-selected={c.id === chapter.id} to={lessonPath(c)} className={`btn ${c.id === chapter.id ? 'btn-primary' : ''}`}>
              {chapterLabel(c)} · {c.title}
            </Link>
          ))}
        </div>

        <section className="panel mb-8 p-5">
          <p className="label">
            {chapterLabel(chapter)} · {chapter.title}
            {chapter.pages ? ` · TB ${chapter.book} ${chapter.pages}` : ''} · {chapter.source === 'tb' ? 'textbook sections' : chapter.source === 'av1' ? 'teaching and practice' : 'learning outcomes'}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={`chip ${section === null ? 'chip-assigned' : 'chip-neutral'}`} onClick={() => setSection(null)}>
              all
            </button>
            {chapter.sections.map((s) => (
              <button type="button" key={s.id} className={`chip ${section === s.id ? 'chip-assigned' : 'chip-neutral'}`} onClick={() => setSection(section === s.id ? null : s.id)} title={s.name}>
                {s.label ?? `${s.id} · ${s.name}`}
              </button>
            ))}
          </div>
        </section>

        {chapter.source === 'tb' && <TbSections chapter={chapter} decks={decks} sectionName={sectionName} />}

        {chapter.source === 'av1' && <Av1Groups chapter={chapter} decks={decks} sectionName={sectionName} />}

        {chapter.source === 'tlg' && GROUPS.tlg.map((g) => {
          const list = decks.filter((d) => d.kind === g.kind)
          if (!list.length) return null
          return (
            <section key={g.kind} className="mb-10">
              <div className="mb-4">
                <h2 className="text-lg font-semibold tracking-tight">{g.title}</h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  {g.body}
                </p>
              </div>
              <div className={`grid gap-4 ${g.kind === 'tool' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
                {list.map((d) => (
                  <DeckCard key={d.id} deck={d} chapter={chapter} sectionName={sectionName} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}

/** TB chapters follow the book: each section with its lesson and its Let's Try decks, then the toolkit. */
function TbSections({ chapter, decks, sectionName }: { chapter: Chapter; decks: Deck[]; sectionName: (id: string) => string }) {
  const tools = decks.filter((d) => d.kind === 'tool')
  return (
    <>
      {chapter.sections.map((sec) => {
        const list = decks.filter((d) => d.kind !== 'tool' && d.sections[0] === sec.id).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'class' ? -1 : 1))
        if (!list.length) return null
        const tries = list.filter((d) => d.kind === 'student').length
        return (
          <section key={sec.id} className="mb-10">
            <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-lg font-semibold tracking-tight">{sec.name}</h2>
              <span className="label">{sec.label?.split(' · ').pop()}</span>
              {tries > 0 && <span className="label">· {tries} Let’s Try</span>}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((d) => (
                <DeckCard key={d.id} deck={d} chapter={chapter} sectionName={sectionName} />
              ))}
            </div>
          </section>
        )
      })}
      {tools.length > 0 && (
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="text-lg font-semibold tracking-tight">Toolkit</h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
              One-screen tools for this chapter, with random things to count and new pictures every time.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((d) => (
              <DeckCard key={d.id} deck={d} chapter={chapter} sectionName={sectionName} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

/** Additional V1 keeps teaching and practice apart: the theory decks first, then the practice sets. */
function Av1Groups({ chapter, decks, sectionName }: { chapter: Chapter; decks: Deck[]; sectionName: (id: string) => string }) {
  const exam = chapter.slug === 'exam'
  const groups = exam
    ? chapter.sections.map((s) => ({ key: s.id, title: s.name, body: 'Work through the paper in parts. Each question opens its working one line at a time.', list: decks.filter((d) => d.sections[0] === s.id) }))
    : [
        { key: 'learn', title: 'Teaching slides', body: 'Present on the board. Each idea in depth: why it works, a trick to remember it, worked examples one step per line, and mistakes to avoid.', list: decks.filter((d) => d.kind === 'class') },
        { key: 'practice', title: 'Practice', body: 'Separate from the teaching. Questions follow the book’s sections, with the same numbers in new stories; the working opens one line at a time.', list: decks.filter((d) => d.kind === 'student') },
      ]
  return (
    <>
      {groups.map((g) =>
        g.list.length ? (
          <section key={g.key} className="mb-10">
            <div className="mb-4">
              <h2 className="text-lg font-semibold tracking-tight">{g.title}</h2>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                {g.body}
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {g.list.map((d) => (
                <DeckCard key={d.id} deck={d} chapter={chapter} sectionName={sectionName} />
              ))}
            </div>
          </section>
        ) : null
      )}
    </>
  )
}

function DeckCard({ deck, chapter, sectionName }: { deck: Deck; chapter: Chapter; sectionName: (id: string) => string }) {
  const at = lastSlide(deck.id)
  const stars = deck.kind === 'student' ? deckStars(deck) : null
  const tool = deck.kind === 'tool'
  return (
    <Link to={lessonPath(chapter, deck)} className="panel lx-deckcard group block overflow-hidden">
      <div className={`lx-cover ${tool ? 'lx-cover-sm' : ''}`}>
        <Backdrop scene={deck.cover.scene} quiet />
        <div className="lx-cover-sprites">
          {deck.cover.sprites.map((s, i) => (
            <Sprite key={i} name={s} size={tool ? 2.6 : i === 0 ? 5 : 3} />
          ))}
        </div>
        {!tool && <span className="lx-cover-title">{deck.title}</span>}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold">{deck.title}</h3>
          {stars && stars.got > 0 && (
            <span className="label whitespace-nowrap" style={{ color: 'var(--assigned)' }}>
              ★ {stars.got}/{stars.max}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
          {deck.blurb}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {deck.sections.map((s) => (
            <span key={s} className="chip chip-neutral">
              {chapter.source === 'tlg' ? s : sectionName(s)}
            </span>
          ))}
          {deck.refs.map((r) => (
            <span key={r} className="label">
              {r}
            </span>
          ))}
        </div>
        {!tool && (
          <div className="mt-3 flex items-center justify-between">
            <span className="label">
              {deck.slides.length} slides · ~{deck.minutes} min
            </span>
            <span className="label" style={{ color: 'var(--accent)' }}>
              {at > 0 ? `resume at ${at + 1} →` : deck.kind === 'student' ? 'start →' : 'present →'}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}
