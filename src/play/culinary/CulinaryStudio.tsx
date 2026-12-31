import { useCallback, useEffect, useRef, useState } from 'react'
import { ChickenRice, STEPS, type Hud, type Tag } from './chicken-rice'
import './culinary.css'

const BEST = 'hypeman.culinary.chicken-rice.best'
const readBest = () => { try { return Number(localStorage.getItem(BEST)) || 0 } catch { return 0 } }
const word = (s: number) => (s > 0.86 ? 'Perfect' : s > 0.65 ? 'Lovely' : s > 0.4 ? 'Good enough' : 'Try again')
const stars = (s: number) => (s > 0.86 ? 5 : s > 0.75 ? 4 : s > 0.6 ? 3 : s > 0.4 ? 2 : 1)

type Stage = 'loading' | 'ready' | 'cooking' | 'failed'

/** The game and everything drawn over it. `Cook again` simply mounts a fresh one. */
export function CulinaryStudio({ visible }: { visible: boolean }) {
  const [round, setRound] = useState(0)
  return <Kitchen key={round} visible={visible} again={() => setRound((n) => n + 1)} />
}

function Kitchen({ visible, again }: { visible: boolean; again: () => void }) {
  const shell = useRef<HTMLDivElement>(null), host = useRef<HTMLDivElement>(null), tag = useRef<HTMLDivElement>(null)
  const game = useRef<ChickenRice | null>(null)
  const [stage, setStage] = useState<Stage>('loading')
  const [loaded, setLoaded] = useState(0)
  const [hud, setHud] = useState<Hud | null>(null)
  const [showing, setShowing] = useState(false)
  const [muted, setMuted] = useState(false)
  const [heat, setHeat] = useState(0.62)
  const [toast, setToast] = useState<Hud['note']>(null)
  const [best, setBest] = useState(readBest)

  useEffect(() => {
    let dead = false
    // The tag follows the knife every frame, so it is moved directly rather than through React.
    const onTag = (t: Tag) => {
      const el = tag.current
      if (!el) return
      el.hidden = !t
      if (t) { el.style.left = `${t.x * 100}%`; el.style.top = `${t.y * 100}%`; el.dataset.good = String(t.good); el.textContent = t.text }
    }
    let c: ChickenRice
    try {
      c = new ChickenRice(host.current!, (h) => !dead && setHud(h), onTag)
    } catch {
      setStage('failed')
      return
    }
    game.current = c
    c.g.calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    c.load((k) => !dead && setLoaded(k)).then(
      () => { if (dead) return; c.intro(); setStage('ready') },
      () => { if (!dead) setStage('failed') }
    )
    return () => { dead = true; game.current = null; c.dispose() }
  }, [])

  // Nothing runs while the tab is behind another or the window is hidden.
  useEffect(() => {
    if (stage !== 'ready' && stage !== 'cooking') return
    const sync = () => {
      const c = game.current
      if (!c) return
      const on = visible && !document.hidden
      if (on) c.g.start()
      else { c.g.stop(); c.g.pointerDown = false }
      c.snd.pause(!on)
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [stage, visible])

  // The stage fills what is left of the window under the tabs.
  useEffect(() => {
    if (!visible) return
    const fit = () => { const el = shell.current; if (el && !document.fullscreenElement) el.style.height = `${Math.max(460, window.innerHeight - Math.max(0, el.getBoundingClientRect().top))}px` }
    fit()
    window.addEventListener('resize', fit)
    document.addEventListener('fullscreenchange', fit)
    return () => { window.removeEventListener('resize', fit); document.removeEventListener('fullscreenchange', fit) }
  }, [visible])

  const step = hud?.step ?? 0
  useEffect(() => setShowing(false), [step])

  const note = hud?.note ?? null
  useEffect(() => {
    if (!note) return
    setToast(note)
    const t = setTimeout(() => setToast(null), 1900)
    return () => clearTimeout(t)
  }, [note?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const scores = hud?.scores ?? null
  const total = scores ? scores.reduce((a, b) => a + b, 0) / scores.length : 0
  useEffect(() => {
    if (!scores || total <= readBest()) return
    try { localStorage.setItem(BEST, String(total)) } catch { /* the score still shows this time */ }
    setBest(total)
  }, [scores, total])

  const start = () => {
    const c = game.current
    if (!c) return
    c.snd.wake()
    setStage('cooking')
    host.current?.focus()
    void c.cook()
  }

  const turn = useCallback((v: number) => { const k = Math.min(1, Math.max(0, v)); setHeat(k); if (game.current) game.current.heat = k }, [])

  // Arrow keys aim, Space presses, for anyone not using a mouse.
  const onKey = (e: React.KeyboardEvent, down: boolean) => {
    const g = game.current?.g
    if (!g || stage !== 'cooking') return
    const by = ({ ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] } as Record<string, [number, number]>)[e.key]
    if (e.key === ' ') {
      if (down && !e.repeat) { g.pointerDown = true; g.onDown?.() }
      if (!down) g.pointerDown = false
    } else if (by && down) g.pointer.set(Math.min(1, Math.max(-1, g.pointer.x + by[0])), Math.min(1, Math.max(-1, g.pointer.y + by[1])))
    else return
    e.preventDefault()
  }

  const s = STEPS[step], cooking = stage === 'cooking' && !scores

  return (
    <div ref={shell} className="cul">
      <div ref={host} className="cul-host" tabIndex={0} role="application" aria-label="Kitchen. Arrow keys aim, Space presses." onKeyDown={(e) => onKey(e, true)} onKeyUp={(e) => onKey(e, false)} onBlur={() => { if (game.current) game.current.g.pointerDown = false }} />

      {stage === 'loading' && (
        <div className="cul-cover">
          <p className="cul-title">Setting out the kitchen</p>
          <div className="cul-load" role="progressbar" aria-label="Loading" aria-valuenow={Math.round(loaded * 100)}><i style={{ transform: `scaleX(${loaded})` }} /></div>
        </div>
      )}

      {stage === 'failed' && (
        <div className="cul-cover">
          <p className="cul-title">The kitchen didn’t open</p>
          <p className="cul-lead">This game needs 3D graphics (WebGL). Check that hardware acceleration is on in your browser and that you are online, then try again.</p>
          <button type="button" className="cul-go" onClick={again}>Try again</button>
        </div>
      )}

      {stage === 'ready' && (
        <div className="cul-intro">
          <p className="cul-studio">Culinary Studio</p>
          <h1 className="cul-title">Hainanese chicken rice</h1>
          <p className="cul-lead">Twelve steps, from slicing the ginger to the last drizzle of soy. Use your mouse or finger: aim, press, hold and stir.</p>
          <button type="button" className="cul-go" onClick={start}>Start cooking</button>
          {best > 0 && <p className="cul-best">Your best: {Math.round(best * 100)}%</p>}
        </div>
      )}

      {cooking && (
        <>
          <section className="cul-card" aria-live="polite">
            <p className="cul-count">Step {step + 1} of {STEPS.length}</p>
            <h2>{s.title}</h2>
            <p>{showing ? 'Watch how it’s done.' : (hud?.hint ?? s.how)}</p>
            <p className="cul-why">{s.why}</p>
          </section>
          <ol className="cul-steps" aria-label="Progress">
            {STEPS.map((x, i) => <li key={x.title} title={x.title} aria-current={i === step ? 'step' : undefined}><i style={{ transform: `scaleX(${i < step ? 1 : i === step ? (hud?.progress ?? 0) : 0})` }} /></li>)}
          </ol>
          {hud?.heat && <Stove {...hud.heat} heat={heat} turn={turn} />}
        </>
      )}

      {(stage === 'ready' || stage === 'cooking') && (
        <div className="cul-tools">
          {cooking && <button type="button" disabled={showing} onClick={() => { if (game.current) game.current.auto = true; setShowing(true) }}>Show me</button>}
          <button type="button" aria-pressed={muted} onClick={() => { game.current?.snd.mute(!muted); setMuted(!muted) }}>{muted ? 'Sound on' : 'Sound off'}</button>
          <button type="button" onClick={() => void (document.fullscreenElement ? document.exitFullscreen() : shell.current?.requestFullscreen?.())}>Full screen</button>
        </div>
      )}

      <div ref={tag} className="cul-tag" hidden />
      {toast && !scores && <p key={toast.id} className="cul-toast" data-good={toast.good} role="status">{toast.text}</p>}

      {scores && (
        <section className="cul-result">
          <h2>Dinner is served</h2>
          <p className="cul-stars" aria-label={`${stars(total)} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <span key={n} data-on={n <= stars(total)}>★</span>)}</p>
          <p className="cul-best">{Math.round(total * 100)}% · best {Math.round(Math.max(best, total) * 100)}%</p>
          <ul>{STEPS.map((x, i) => <li key={x.title}><span>{x.title}</span><b>{word(scores[i])}</b></li>)}</ul>
          <button type="button" className="cul-go" onClick={again}>Cook again</button>
        </section>
      )}
    </div>
  )
}

/** The stove's knob beside a thermometer with its target band. */
function Stove({ temp, lo, hi, heat, turn }: { temp: number; lo: number; hi: number; heat: number; turn: (v: number) => void }) {
  const knob = useRef<HTMLDivElement>(null), A = 60, B = 102, at = (t: number) => Math.min(100, Math.max(0, ((t - A) / (B - A)) * 100))
  const grab = (e: React.PointerEvent) => {
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    else if (!e.buttons) return
    const r = knob.current!.getBoundingClientRect(), a = Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)))
    turn(a / 4.7 + 0.5)
  }
  return (
    <div className="cul-stove">
      <div className="cul-temp" data-good={temp > lo && temp < hi}>
        <b>{Math.round(temp)}°C</b>
        <div><i style={{ left: `${at(lo)}%`, width: `${at(hi) - at(lo)}%` }} /><u style={{ left: `${at(temp)}%` }} /></div>
      </div>
      <div
        ref={knob} className="cul-knob" role="slider" tabIndex={0} aria-label="Heat" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(heat * 100)}
        style={{ transform: `rotate(${(heat - 0.5) * 270}deg)` }} onPointerDown={grab} onPointerMove={grab} onWheel={(e) => turn(heat - Math.sign(e.deltaY) * 0.04)}
        onKeyDown={(e) => { const d = { ArrowRight: 0.04, ArrowUp: 0.04, ArrowLeft: -0.04, ArrowDown: -0.04 }[e.key]; if (d) { e.preventDefault(); turn(heat + d) } }}
      />
    </div>
  )
}
