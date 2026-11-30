import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTabVisible } from '../../lib/tabs-context'
import { isMuted, setMuted, sfx } from '../sfx'

import { ChoiceBanner, ChoiceCards, ComicPage, ComicPanel, Ledger, Ripple } from './Comic'
import { Face } from './Face'
import type { Episode, Option } from './types'
import './cce.css'

/**
 * Plays one episode. Unlike the maths decks there is no score: the episode
 * records what was chosen, shows what each choice cost and gained, and ends on
 * the debrief, because the discussion is the lesson and the screen is only the
 * stimulus.
 *
 * A beat is a sequence of steps rather than a slide, so a choice can sit in the
 * middle of a page and its consequence can play out frame by frame before the
 * page moves on.
 */

type Step =
  | { k: 'panel'; i: number }
  | { k: 'choice' }
  | { k: 'cons'; i: number }
  | { k: 'ripple' }
  | { k: 'ledger' }
  | { k: 'summary' }
  | { k: 'debrief'; i: number }

const POS_KEY = 'hypeman.cce.pos.v1'

function stepsFor(ep: Episode, beat: number, picked: string | undefined): Step[] {
  if (beat >= ep.beats.length) {
    return [{ k: 'summary' }, ...ep.debrief.ask.map((_, i) => ({ k: 'debrief', i }) as Step)]
  }
  const b = ep.beats[beat]
  const out: Step[] = b.panels.map((_, i) => ({ k: 'panel', i }) as Step)
  if (b.choice) {
    out.push({ k: 'choice' })
    const opt = b.choice.options.find((o) => o.id === picked)
    if (opt) {
      opt.frames.forEach((_, i) => out.push({ k: 'cons', i }))
      if (opt.ripple?.length) out.push({ k: 'ripple' })
      out.push({ k: 'ledger' })
    }
  }
  return out
}

export function EpisodePlayer({ episode, backTo }: { episode: Episode; backTo: string }) {
  const visible = useTabVisible()
  const [beat, setBeat] = useState(0)
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<Record<string, string>>({})
  // After a pick the choice screen is held for a moment with the card marked,
  // so the class sees what was chosen before the consequence starts.
  const [confirming, setConfirming] = useState(false)
  const [notes, setNotes] = useState(true)
  const [muted, setMute] = useState(isMuted())
  const [full, setFull] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  const atEnd = beat >= episode.beats.length
  const current = episode.beats[beat]
  const steps = useMemo(() => stepsFor(episode, beat, current ? picked[current.id] : undefined), [episode, beat, picked, current])
  const here = steps[Math.min(step, steps.length - 1)]
  const chosen: Option | undefined = current?.choice?.options.find((o) => o.id === picked[current.id])

  useEffect(() => {
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(POS_KEY) ?? '{}'), [episode.id]: beat }))
    } catch {
      /* fine */
    }
  }, [episode.id, beat])

  const next = useCallback(() => {
    // A choice holds the episode until it is made: that is the point of it.
    if (here?.k === 'choice' && current?.choice && !picked[current.id]) return
    if (step < steps.length - 1) {
      setStep(step + 1)
      sfx.tap(-4)
      return
    }
    if (!atEnd) {
      setBeat(beat + 1)
      setStep(0)
      sfx.whoosh()
    }
  }, [here, current, picked, step, steps.length, atEnd, beat])

  const back = useCallback(() => {
    if (step > 0) {
      setStep(step - 1)
      return
    }
    if (beat > 0) {
      const prev = beat - 1
      const b = episode.beats[prev]
      const s = stepsFor(episode, prev, b ? picked[b.id] : undefined)
      setBeat(prev)
      setStep(Math.max(0, s.length - 1))
    }
  }, [step, beat, episode, picked])

  const pick = useCallback(
    (id: string) => {
      if (!current?.choice || confirming) return
      setPicked((p) => ({ ...p, [current.id]: id }))
      setConfirming(true)
      sfx.flip()
      window.setTimeout(() => {
        setConfirming(false)
        setStep((s) => s + 1)
      }, 850)
    },
    [current, confirming],
  )

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void root.current?.requestFullscreen?.()
  }, [])

  useEffect(() => {
    const f = () => setFull(document.fullscreenElement === root.current)
    document.addEventListener('fullscreenchange', f)
    return () => document.removeEventListener('fullscreenchange', f)
  }, [])

  useEffect(() => {
    if (!visible) return
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select, [contenteditable="true"]')) return
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' || e.key === 'Enter') {
        if (e.key === 'Enter' && t.closest('button')) return
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault()
        back()
      } else if (e.key === 'f') toggleFull()
      else if (e.key === 'n') setNotes((v) => !v)
      else if (e.key === 'r') {
        setBeat(0)
        setStep(0)
        setPicked({})
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, next, back, toggleFull])

  const phase = here?.k ?? 'panel'
  const panelsShown = phase === 'panel' ? (here as { i: number }).i + 1 : (current?.panels.length ?? 0)

  return (
    <div ref={root} className={`lx-root cce-root ${full ? 'is-full' : ''}`} data-art="cartoon">
      <div className="lx-topbar">
        <Link to={backTo} className="lx-top-back">
          ← lessons
        </Link>
        <div className="lx-top-title">
          <span className="lx-kind lx-kind-story">episode</span>
          <b>{episode.title}</b>
          <span className="lx-top-count">
            {Math.min(beat + 1, episode.beats.length + 1)} / {episode.beats.length + 1}
          </span>
        </div>
        <div className="lx-top-actions">
          <button type="button" className="lx-icon-btn" title="Start again (R)" onClick={() => { setBeat(0); setStep(0); setPicked({}) }}>
            ↺
          </button>
          <button type="button" className={`lx-icon-btn ${notes ? 'is-on' : ''}`} title="Teacher notes (N)" onClick={() => setNotes((v) => !v)}>
            ✎
          </button>
          <button type="button" className="lx-icon-btn" title={muted ? 'Sound off' : 'Sound on'} onClick={() => { setMuted(!muted); setMute(!muted) }}>
            {muted ? '🔇' : '🔊'}
          </button>
          <button type="button" className="lx-icon-btn" title="Fullscreen (F)" onClick={toggleFull}>
            ⛶
          </button>
        </div>
      </div>

      <div className="lx-frame">
        <div className="lx-stage cce-stage" onClick={() => next()}>
          <div className={`cce-view phase-${phase}`} key={`${beat}-${phase}-${'i' in (here ?? {}) ? (here as { i: number }).i : 0}`}>
            {!atEnd && current && (
              <>
                <div className="cce-top">
                  <ComicPage panels={current.panels} shown={panelsShown} />
                </div>
                {phase === 'choice' && current.choice && (
                  <div className="cce-bottom">
                    <ChoiceCards
                      prompt={current.choice.prompt}
                      who={current.choice.who}
                      options={current.choice.options}
                      onPick={pick}
                      chosen={confirming ? picked[current.id] : undefined}
                    />
                  </div>
                )}
                {phase === 'cons' && chosen && (
                  <div className="cce-bottom">
                    <ChoiceBanner who={current.choice!.who} option={chosen} />
                    <div className="cce-cons">
                      <ComicPanel panel={chosen.frames[(here as { i: number }).i]} state="live" />
                    </div>
                    <p className="cce-frame-count">
                      frame {(here as { i: number }).i + 1} of {chosen.frames.length}
                    </p>
                  </div>
                )}
                {phase === 'ripple' && chosen?.ripple && (
                  <div className="cce-bottom">
                    <ChoiceBanner who={current.choice!.who} option={chosen} />
                    <Ripple items={chosen.ripple} />
                  </div>
                )}
                {phase === 'ledger' && chosen && (
                  <div className="cce-bottom">
                    <ChoiceBanner who={current.choice!.who} option={chosen} />
                    <Ledger option={chosen} />
                  </div>
                )}
              </>
            )}

            {atEnd && here?.k === 'summary' && (
              <div className="cce-summary">
                <h2>What you chose</h2>
                <div className="cce-summary-list">
                  {episode.beats
                    .filter((b) => b.choice)
                    .map((b) => {
                      const o = b.choice!.options.find((x) => x.id === picked[b.id])
                      return (
                        <div key={b.id} className="cce-summary-row">
                          <Face who={b.choice!.who} emotion={o ? 'thinking' : 'calm'} size={3.4} />
                          <div>
                            <p className="cce-summary-moment">{b.choice!.prompt}</p>
                            <b>{o ? o.label : 'not decided'}</b>
                            {o && (
                              <p className="cce-summary-cost">
                                gained {o.gains[0]?.toLowerCase()} · cost {o.costs[0]?.toLowerCase()}
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                </div>
                <p className="cce-summary-foot">Another class, choosing differently, would have a different story. Neither of them is the right one.</p>
              </div>
            )}

            {atEnd && here?.k === 'debrief' && (
              <div className="cce-debrief">
                <p className="cce-strip-head">Talk about it</p>
                <ol className="cce-debrief-list">
                  {episode.debrief.ask.slice(0, (here as { i: number }).i + 1).map((q, i) => (
                    <li key={i} className={i === (here as { i: number }).i ? 'is-live' : ''}>
                      {q}
                    </li>
                  ))}
                </ol>
                {(here as { i: number }).i === episode.debrief.ask.length - 1 && episode.debrief.close && (
                  <p className="cce-debrief-close">{episode.debrief.close}</p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="lx-nav">
          <button type="button" className="lx-nav-btn" onClick={back} disabled={beat === 0 && step === 0} aria-label="Back">
            ◀
          </button>
          <div className="lx-progress">
            {[...Array(episode.beats.length + 1)].map((_, i) => (
              <button
                type="button"
                key={i}
                className={`lx-progress-seg ${i === beat ? 'is-on' : ''} ${i < beat ? 'is-past' : ''}`}
                onClick={() => { setBeat(i); setStep(0) }}
                aria-label={`Beat ${i + 1}`}
              />
            ))}
          </div>
          <button type="button" className="lx-nav-btn lx-nav-next" onClick={next} aria-label="Next" disabled={here?.k === 'choice' && !!current?.choice && !picked[current.id]}>
            ▶
          </button>
        </div>
      </div>

      {notes && !full && (
        <div className="lx-notes">
          <div className="lx-notes-head">
            <b>{atEnd ? 'Debrief' : current?.title}</b>
            <span className="lx-keys">→ next · ← back · F fullscreen · N notes · R start again</span>
          </div>
          <div className="lx-notes-body">
            <ul>
              {(atEnd ? episode.debrief.listen ?? ['Listen for reasons, not verdicts.'] : current?.notes ?? ['No notes for this beat.']).map((n, i) => (
                <li key={i}>{n}</li>
              ))}
              {phase === 'ledger' && chosen?.hinge && <li><b>Hinge:</b> {chosen.hinge}</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
