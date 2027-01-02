import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ConfirmModal } from '../components/ConfirmModal'
import { IconTrash } from '../components/Icons'
import { CapsuleBuilder, type Patch } from '../components/keepsakes/CapsuleBuilder'
import { CapsuleContents } from '../components/keepsakes/CapsuleContents'
import type { Act } from '../components/keepsakes/CapsuleFill'
import { CapsuleStage, type StageHandle } from '../components/keepsakes/CapsuleStage'
import { HoldButton } from '../components/keepsakes/HoldButton'
import { capsules, reflections } from '../lib/keepsakes/api'
import type { OpenBeat, SealBeat } from '../lib/keepsakes/capsule-scene'
import type { CapsuleView } from '../lib/keepsakes/model'
import { setSound, soundOn } from '../lib/keepsakes/sound'
import { contents, gap, longDate, longTime, useSecond } from '../lib/keepsakes/time'
import { useTabVisible } from '../lib/tabs-context'
import '../keepsakes.css'

/** Personal → Time Capsules → one capsule: being built, sealed, or opened. */
export function CapsulePage() {
  const { capsuleId } = useParams()
  return <Chamber key={capsuleId} id={capsuleId!} />
}

function Chamber({ id }: { id: string }) {
  const navigate = useNavigate()
  const visible = useTabVisible()
  const stage = useRef<StageHandle>(null)
  const [capsule, setCapsule] = useState<CapsuleView | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  /** The ceremony's current line, and how far through it is. */
  const [step, setStep] = useState<{ text: string; n: number; of: number } | null>(null)
  const [asking, setAsking] = useState<'delete' | 'early' | null>(null)
  const [sound, setSoundState] = useState(soundOn)

  // ---- one change at a time, in order, so none overwrites another ----
  const chain = useRef<Promise<unknown>>(Promise.resolve())
  const waiting = useRef<Patch | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const playing = useRef(false)

  /** Takes in what the server holds, keeping any edit still on its way there. */
  const take = useCallback((v: CapsuleView) => {
    setCapsule((old) => (old?.status === 'draft' && v.status === 'draft' ? { ...v, name: old.name, design: old.design, unlockAt: old.unlockAt, strict: old.strict } : v))
  }, [])

  const flush = useCallback((): Promise<unknown> => {
    clearTimeout(timer.current)
    chain.current = chain.current.then(async () => {
      const body = waiting.current
      if (!body) return
      waiting.current = null
      try {
        await capsules.update(id, body)
      } catch (e) {
        // Keep it for the next try, under anything newer.
        waiting.current = { ...body, ...(waiting.current ?? {}) }
        setError((e as Error).message)
      }
    })
    return chain.current
  }, [id])

  const patch = useCallback(
    (p: Patch) => {
      setCapsule((c) => c && { ...c, ...p })
      waiting.current = { ...waiting.current, ...p }
      clearTimeout(timer.current)
      timer.current = setTimeout(() => void flush(), 500)
    },
    [flush]
  )

  const act: Act = useCallback(
    async (fn) => {
      setBusy(true)
      setError(null)
      const job = chain.current.then(fn)
      chain.current = job.catch(() => {})
      try {
        take(await job)
        return true
      } catch (e) {
        setError((e as Error).message)
        return false
      } finally {
        setBusy(false)
      }
    },
    [take]
  )

  // Fetched again each time the page comes to the front: a reflection may have been added from the typewriter.
  useEffect(() => {
    if (!visible) return
    let live = true
    capsules.get(id).then(
      (v) => live && !playing.current && (waiting.current ? take(v) : setCapsule(v)),
      (e: Error) => live && setError(e.message)
    )
    return () => {
      live = false
    }
  }, [visible, id, take])
  useEffect(() => () => void flush(), [flush])

  // ---- the two ceremonies ----
  function perform<B extends string>(play: (onBeat: (b: B) => void) => Promise<void>, lines: Record<B, string>) {
    const order = Object.keys(lines) as B[]
    const show = (b: B) => setStep({ text: lines[b], n: order.indexOf(b), of: order.length })
    show(order[0])
    return play(show)
  }

  async function seal() {
    if (!capsule) return
    setBusy(true)
    setError(null)
    await flush()
    if (waiting.current) return setBusy(false)
    try {
      const sealed = await capsules.seal(id)
      playing.current = true
      const lines: Record<SealBeat, string> = {
        gather: `Gathering ${contents(sealed.manifest)}`,
        hatch: 'Closing the hatch',
        shield: 'Raising the shield',
        engrave: sealed.design.engraving ? `Engraving “${sealed.design.engraving}”` : 'Checking the hull',
        lock: `Locking until ${longDate(sealed.unlockAt!)}`,
        send: 'Sending it forward',
      }
      await perform((on) => stage.current!.seal(on), lines)
      setCapsule(sealed)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      playing.current = false
      setStep(null)
      setBusy(false)
    }
  }

  async function open(early = false) {
    setBusy(true)
    setError(null)
    try {
      const opened = await capsules.open(id, early)
      playing.current = true
      setAsking(null)
      const lines: Record<OpenBeat, string> = {
        wake: 'Waking it up',
        unlock: `Sealed ${gap(Date.parse(opened.sealedAt!), Date.now())} ago`,
        shield: 'Lowering the shield',
        bloom: 'Welcome back',
      }
      await perform((on) => stage.current!.open(on), lines)
      setCapsule(opened)
      document.getElementById('workspace')?.scrollTo({ top: 0 })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      playing.current = false
      setStep(null)
      setBusy(false)
    }
  }

  async function writeBack() {
    setBusy(true)
    try {
      const r = await reflections.create({ title: `Looking back at ${capsule!.name}` })
      navigate(`/personal/reflections/${r.id}`)
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }

  if (!capsule)
    return error ? (
      <p className="p-8 text-sm" role="alert">
        {error}
      </p>
    ) : (
      <p className="label p-8">loading…</p>
    )

  const { status } = capsule
  const full = step !== null

  return (
    <div className="px-4 py-5 sm:px-8 sm:py-7">
      <header className="mb-5 flex flex-wrap items-center gap-3" data-no-draft>
        {status === 'draft' ? (
          <input
            className="min-w-0 flex-1 basis-60 bg-transparent text-2xl font-semibold tracking-tight outline-none"
            aria-label="Capsule name"
            maxLength={80}
            value={capsule.name}
            onFocus={(e) => capsule.name === 'Untitled capsule' && e.target.select()}
            onChange={(e) => patch({ name: e.target.value })}
          />
        ) : (
          <div className="min-w-0 flex-1 basis-60">
            <h1 className="truncate text-2xl font-semibold tracking-tight">{capsule.name}</h1>
            {status === 'open' && (
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
                Sealed {longDate(capsule.sealedAt!)}, opened {longDate(capsule.openedAt!)}
                {capsule.early && `. The seal was broken ${gap(Date.parse(capsule.openedAt!), Date.parse(capsule.unlockAt!))} early`}
              </p>
            )}
          </div>
        )}
        {status === 'open' && (
          <button type="button" className="btn btn-primary" disabled={busy} onClick={writeBack}>
            Write back
          </button>
        )}
        <button
          type="button"
          className="tw-tool"
          aria-pressed={sound}
          onClick={() => {
            setSound(!sound)
            setSoundState(!sound)
          }}
        >
          Sound
        </button>
        <button type="button" className="tw-tool" aria-label="Delete capsule" title="Delete capsule" disabled={busy} onClick={() => setAsking('delete')}>
          <IconTrash />
        </button>
      </header>

      {error && (
        <p className="mb-4 text-sm" role="alert" style={{ color: 'var(--overdue)' }}>
          {error}
        </p>
      )}

      {/* The stage keeps its place in the tree through every state, so the 3D scene is never rebuilt mid-ceremony. */}
      <div className="ks-layout" data-status={status}>
        <CapsuleStage ref={stage} design={capsule.design} pose={status === 'draft' ? 'loading' : status === 'sealed' ? 'sealed' : 'open'} items={status === 'draft' ? (capsule.items ?? []).map((i) => i.type) : []} full={full}>
          {step && (
            <div className="ks-panel ks-caption">
              <div className="ks-line" aria-live="polite">
                <p key={step.n}>{step.text}</p>
              </div>
              <div className="ks-ticks" aria-hidden="true">
                {Array.from({ length: step.of }, (_, i) => (
                  <i key={i} data-on={i <= step.n} />
                ))}
              </div>
              <button type="button" className="ks-quiet" onClick={() => stage.current?.skip()}>
                Skip
              </button>
            </div>
          )}
          {status === 'sealed' && !full && <SealedPanel capsule={capsule} busy={busy} onOpen={() => open()} onBreak={() => setAsking('early')} />}
        </CapsuleStage>
        {status === 'draft' && <CapsuleBuilder capsule={capsule} patch={patch} act={act} busy={busy} onSeal={seal} />}
        {status === 'open' && <CapsuleContents capsule={capsule} act={act} />}
      </div>

      {asking === 'delete' && (
        <ConfirmModal
          title={`Delete ${capsule.name}?`}
          body={status === 'sealed' ? 'Everything sealed inside will be destroyed without being opened. This cannot be undone.' : 'The capsule and its letters, photos and voice notes will be gone for good. Reflections stay in your library.'}
          confirmLabel="Delete capsule"
          onConfirm={async () => {
            waiting.current = null
            await capsules.remove(id)
            navigate('/personal/time-capsule')
          }}
          onClose={() => setAsking(null)}
        />
      )}
      {asking === 'early' && (
        <ConfirmModal
          title="Break the seal?"
          body={`It was meant to wait until ${longDate(capsule.unlockAt!)}. Once open, it cannot be sealed again, and it will always show that it was opened early.`}
          confirmLabel="Break the seal"
          icon={<span />}
          onConfirm={async () => void open(true)}
          onClose={() => setAsking(null)}
        />
      )}
    </div>
  )
}

function SealedPanel({ capsule, busy, onOpen, onBreak }: { capsule: CapsuleView; busy: boolean; onOpen: () => void; onBreak: () => void }) {
  const now = useSecond()
  const at = Date.parse(capsule.unlockAt!)
  const left = Math.max(0, at - now)
  const s = Math.ceil(left / 1000)
  const units: [number, string][] = [
    [Math.floor(s / 86400), 'days'],
    [Math.floor(s / 3600) % 24, 'hours'],
    [Math.floor(s / 60) % 60, 'minutes'],
    [s % 60, 'seconds'],
  ]
  return (
    <div className="ks-panel">
      {left > 0 ? (
        <>
          <div className="ks-count" role="timer" aria-label={`Opens in ${gap(now, at)}`}>
            {units.map(([n, u]) => (
              <div key={u}>
                <b>{u === 'days' ? n.toLocaleString() : String(n).padStart(2, '0')}</b>
                <span>{u}</span>
              </div>
            ))}
          </div>
          <div>
            <p className="ks-lead">Opens {longTime(capsule.unlockAt!)}</p>
            <p className="ks-note">
              Sealed {longDate(capsule.sealedAt!)} with {contents(capsule.manifest)}
            </p>
          </div>
          {capsule.strict ? (
            <p className="ks-note">Time-locked until then.</p>
          ) : (
            <button type="button" className="ks-quiet" disabled={busy} onClick={onBreak}>
              Break the seal early
            </button>
          )}
        </>
      ) : (
        <>
          <p className="ks-ready">It’s time.</p>
          <p>
            Sealed {gap(Date.parse(capsule.sealedAt!), now)} ago, holding {contents(capsule.manifest)}.
          </p>
          <HoldButton disabled={busy} onHeld={onOpen}>
            Hold to open
          </HoldButton>
        </>
      )}
    </div>
  )
}
