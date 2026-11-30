import { Suspense, lazy, useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { MetaItem, PageHeader } from '../../components/PageHeader'
import { NotFound } from '../../pages/NotFound'
import { useLessonFonts } from '../art'
import { StrandToggle } from './StrandToggle'
import { CAST } from './cast'
import { Face } from './Face'
import { TOPICS, countReady, lessonOf, topicOf } from './topics'
import type { Episode, Topic } from './types'
import './cce.css'

/**
 * The non-academic strand of the Lessons shelf: topic, then lesson, then the
 * episode itself. The landing pages are deliberately plain — the material is
 * the comic, and a long preamble in front of it would be read by nobody.
 */

const EpisodePlayer = lazy(() => import('./EpisodePlayer').then((m) => ({ default: m.EpisodePlayer })))

function TopicStrip({ active }: { active?: string }) {
  return (
    <div className="cce-strip" role="tablist" aria-label="Topic">
      {TOPICS.map((t) => (
        <Link
          key={t.id}
          to={`/lessons/cce/${t.id}`}
          role="tab"
          aria-selected={t.id === active}
          className={`cce-chip tone-${t.tone} ${t.id === active ? 'is-on' : ''}`}
        >
          <span className="cce-chip-glyph">{t.glyph}</span>
          {t.title}
        </Link>
      ))}
    </div>
  )
}

export function CceTopics() {
  return (
    <>
      <PageHeader
        eyebrow="Teaching assets · non-academic"
        title="Character and citizenship"
        meta={
          <>
            <MetaItem label="topics">{TOPICS.length}</MetaItem>
            <MetaItem label="episodes">{TOPICS.reduce((n, t) => n + t.lessons.length, 0)}</MetaItem>
            <MetaItem label="playable">{TOPICS.reduce((n, t) => n + countReady(t), 0)}</MetaItem>
          </>
        }
        actions={
          <StrandToggle strand="cce" />
        }
      />
      <div className="p-5 sm:p-8">
        <p className="mb-5 max-w-3xl text-sm" style={{ color: 'var(--ink-soft)' }}>
          Comic episodes in which one situation is seen from several points of view, the class decides what a character
          does, and the consequence plays out frame by frame on everyone it touches. No option is the right one: each
          gains something and costs something. Every episode ends in a debrief, because the discussion is the lesson.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {TOPICS.map((t) => (
            <Link key={t.id} to={`/lessons/cce/${t.id}`} className={`panel cce-card tone-${t.tone} block`}>
              <div className="cce-card-faces">
                {t.lessons[0] && <Face who={(['mei', 'priya', 'daniel', 'arun', 'siti'] as const)[TOPICS.indexOf(t) % 5]} emotion="calm" size={4} />}
                <span className="cce-card-glyph">{t.glyph}</span>
              </div>
              <h3 className="mt-3 font-semibold">{t.title}</h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
                {t.blurb}
              </p>
              <p className="label mt-3">
                {t.lessons.length} lessons · {countReady(t)} playable
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export function CceTopic({ topic }: { topic: Topic }) {
  return (
    <>
      <PageHeader
        eyebrow="Character and citizenship"
        title={topic.title}
        meta={
          <>
            <MetaItem label="lessons">{topic.lessons.length}</MetaItem>
            <MetaItem label="playable">{countReady(topic)}</MetaItem>
          </>
        }
        actions={
          <StrandToggle strand="cce" />
        }
      />
      <div className="p-5 sm:p-8">
        <TopicStrip active={topic.id} />
        <p className="my-5 max-w-3xl text-sm" style={{ color: 'var(--ink-soft)' }}>
          {topic.blurb}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {topic.lessons.map((l, i) => {
            const body = (
              <>
                <div className="cce-lesson-no">{i + 1}</div>
                <h3 className="font-semibold">{l.title}</h3>
                <p className="mt-1.5 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  {l.blurb}
                </p>
                <p className="label mt-3">
                  ~{l.minutes} min · {l.load ? 'play →' : 'planned'}
                </p>
              </>
            )
            return l.load ? (
              <Link key={l.id} to={`/lessons/cce/${topic.id}/${l.id}`} className={`panel cce-lesson tone-${topic.tone} block`}>
                {body}
              </Link>
            ) : (
              <div key={l.id} className="panel cce-lesson is-planned block">
                {body}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

function Loaded({ topic, lessonId }: { topic: Topic; lessonId: string }) {
  const lesson = lessonOf(topic, lessonId)
  const [episode, setEpisode] = useState<Episode | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    setEpisode(null)
    setFailed(false)
    lesson?.load?.().then(
      (e) => live && setEpisode(e),
      () => live && setFailed(true),
    )
    return () => {
      live = false
    }
  }, [lesson])
  if (!lesson?.load) return <Navigate to={`/lessons/cce/${topic.id}`} replace />
  if (failed) return <p className="label p-8">that episode could not be loaded.</p>
  if (!episode) return <p className="label p-8">loading episode…</p>
  return (
    <Suspense fallback={<p className="label p-8">loading…</p>}>
      <EpisodePlayer episode={episode} backTo={`/lessons/cce/${topic.id}`} />
    </Suspense>
  )
}

/** Routes the `/lessons/cce/...` tail: topics, one topic, one episode. */
export function CcePages({ rest }: { rest: string[] }) {
  // These pages are always drawn in the cartoon set, so they load its faces
  // themselves rather than relying on whichever page was visited first.
  useLessonFonts('cartoon')
  // The episodes are drawn with cartoon art but typeset in the arcade pairing,
  // so both sets' faces are needed.
  useLessonFonts('retro')
  const [topicId, lessonId] = rest
  if (!topicId) return <CceTopics />
  const topic = topicOf(topicId)
  if (!topic) return <NotFound />
  if (!lessonId) return <CceTopic topic={topic} />
  return <Loaded topic={topic} lessonId={lessonId} />
}

/** Used by the Lessons landing page to show who the episodes are about. */
export function CastRow({ size = 3.2 }: { size?: number }) {
  return (
    <div className="cce-cast-row">
      {(['mei', 'arun', 'daniel', 'siti', 'priya', 'ben', 'nadia', 'teacher'] as const).map((id, i) => (
        <span key={id} className="cce-cast-one">
          <Face who={id} emotion={(['calm', 'happy', 'worried', 'determined', 'thinking', 'surprised', 'proud', 'calm'] as const)[i]} size={size} />
          <b>{CAST[id].name}</b>
        </span>
      ))}
    </div>
  )
}

export { useParams }
