import { useCallback, useEffect, useRef, useState } from 'react'
import { useTabVisible } from '../lib/tabs-context'
import type { Viewer, WorldDef } from '../personal/lib/worlds/engine'

const KEY = 'hypeman.worlds'

type Saved = { id: string; mood: number; glow: boolean; calm: boolean; detail: boolean }

function load(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Saved>
    return {
      id: typeof raw.id === 'string' ? raw.id : 'lake',
      mood: typeof raw.mood === 'number' ? raw.mood : 0.72,
      glow: raw.glow !== false,
      detail: raw.detail !== false,
      calm: raw.calm === true || window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    }
  } catch {
    return { id: 'lake', mood: 0.72, glow: true, calm: false, detail: true }
  }
}

/**
 * Worlds: a place in the terminal with no records in it. One WebGL canvas, a
 * handful of hand-lit worlds, and a slider that walks the light from morning to
 * stars. It renders only while its tab is the one you are looking at, so an
 * open world in a background tab costs nothing.
 */
export function WorldsPage() {
  const visible = useTabVisible()
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const viewer = useRef<Viewer | null>(null)
  const saved = useRef(load())

  const [defs, setDefs] = useState<WorldDef[] | null>(null)
  const [worldId, setWorldId] = useState(saved.current.id)
  const [mood, setMood] = useState(saved.current.mood)
  const [glow, setGlow] = useState(saved.current.glow)
  const [calm, setCalm] = useState(saved.current.calm)
  const [detail, setDetail] = useState(saved.current.detail)
  const [chrome, setChrome] = useState(true)
  const [moodName, setMoodName] = useState('')
  const [failed, setFailed] = useState<string | null>(null)
  /** 0 while you are in a world, 1 at the moment of stepping through a gate. */
  const [veil, setVeil] = useState(0)
  const travelling = useRef(false)

  const def = defs?.find((w) => w.id === worldId) ?? defs?.[0]

  // ---- build the viewer once, with three and the worlds loaded on demand ----
  useEffect(() => {
    let dead = false
    let made: Viewer | null = null
    let ro: ResizeObserver | null = null

    void (async () => {
      try {
        const [engine, worlds] = await Promise.all([
          import('../personal/lib/worlds/engine'),
          import('../personal/lib/worlds'),
        ])
        if (dead || !canvas.current || !host.current) return
        made = new engine.Viewer(canvas.current, {
          glow: saved.current.glow,
          calm: saved.current.calm,
          detail: saved.current.detail,
        })
        viewer.current = made
        made.setWorlds(worlds.WORLDS)
        made.onWorld = (w) => setMoodName(w.moods[0].name)
        made.onTeleport = (id) => travel.current(id)
        made.load(worlds.worldById(saved.current.id))
        made.setMood(saved.current.mood)
        setMoodName(made.moodName)
        setDefs(worlds.WORLDS)

        const fit = () => {
          const box = host.current?.getBoundingClientRect()
          if (box && box.width > 0 && box.height > 0) made?.resize(box.width, box.height)
        }
        fit()
        ro = new ResizeObserver(fit)
        ro.observe(host.current)
      } catch (err) {
        setFailed(err instanceof Error ? err.message : 'this browser could not open a 3D canvas')
      }
    })()

    return () => {
      dead = true
      ro?.disconnect()
      made?.dispose()
      viewer.current = null
    }
    // Built once: every later change is pushed through the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ---- stepping through a gate: veil, swap the world, lift the veil ----
  const travel = useRef((id: string) => {
    if (travelling.current) return
    travelling.current = true
    setVeil(1)
    window.setTimeout(() => {
      setWorldId(id)
      window.setTimeout(() => {
        setVeil(0)
        travelling.current = false
      }, 90)
    }, 420)
  })

  // ---- keep the saved settings and the viewer in step with the controls ----
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ id: worldId, mood, glow, calm, detail } satisfies Saved))
  }, [worldId, mood, glow, calm, detail])

  useEffect(() => {
    if (!defs || !viewer.current) return
    const next = defs.find((w) => w.id === worldId)
    if (next) {
      viewer.current.load(next)
      viewer.current.setMood(mood)
      setMoodName(viewer.current.moodName)
    }
    // Only a change of world reloads; the mood is applied by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worldId, defs])

  useEffect(() => {
    viewer.current?.setMood(mood)
    if (viewer.current) setMoodName(viewer.current.moodName)
  }, [mood])

  useEffect(() => void viewer.current?.setGlow(glow), [glow])
  useEffect(() => void viewer.current?.setCalm(calm), [calm])
  useEffect(() => void viewer.current?.setDetail(detail), [detail])

  // ---- render only while this tab is the visible one and the window is awake ----
  useEffect(() => {
    const v = viewer.current
    if (!v) return
    const sync = () => (visible && !document.hidden ? v.start() : v.stop())
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      v.stop()
    }
  }, [visible, defs])

  const fullscreen = useCallback(() => {
    const el = host.current
    if (!el) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else void el.requestFullscreen?.()
  }, [])

  return (
    <div className="p-3 sm:p-5">
      <div
        ref={host}
        className="frame relative overflow-hidden"
        style={{ height: 'calc(100dvh - 8rem)', minHeight: '26rem', background: '#06080c' }}
      >
        <canvas ref={canvas} className="block h-full w-full touch-none" style={{ cursor: 'grab' }} />

        {!defs && !failed && (
          <div className="absolute inset-0 grid place-items-center">
            <p className="label">opening the world…</p>
          </div>
        )}

        {failed && (
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="panel max-w-sm p-5 text-center">
              <p className="label">no world</p>
              <p className="mt-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
                {failed}
              </p>
            </div>
          </div>
        )}

        {/* ---- the overlay: everything here floats over the canvas ---- */}
        {defs && def && chrome && (
          <>
            <div className="pointer-events-none absolute top-0 left-0 p-4 sm:p-5" style={{ maxWidth: '22rem' }}>
              <p className="label" style={{ color: 'rgba(255,255,255,0.55)' }}>
                worlds
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight" style={{ color: '#fff', textShadow: '0 1px 14px rgba(0,0,0,0.6)' }}>
                {def.name}
              </h1>
              <p className="mt-1.5 text-[13px] leading-snug" style={{ color: 'rgba(255,255,255,0.72)', textShadow: '0 1px 10px rgba(0,0,0,0.7)' }}>
                {def.blurb}
              </p>
              <p className="mt-3 text-[11px] leading-relaxed tracking-wide" style={{ color: 'rgba(255,255,255,0.5)' }}>
                drag to look · scroll to move closer · {def.tapHint}
                <br />
                step through a gate to travel
              </p>
            </div>

            <div className="absolute top-0 right-0 flex max-w-[60%] flex-col items-end gap-2 p-4 sm:p-5">
              <GlassRow>
                {defs.map((w) => (
                  <GlassButton key={w.id} on={w.id === def.id} onClick={() => setWorldId(w.id)}>
                    {w.name}
                  </GlassButton>
                ))}
              </GlassRow>
              <GlassRow>
                <GlassButton on={false} onClick={() => viewer.current?.reset()}>
                  recentre
                </GlassButton>
                <GlassButton on={glow} onClick={() => setGlow(!glow)}>
                  glow
                </GlassButton>
                <GlassButton on={calm} onClick={() => setCalm(!calm)}>
                  hold still
                </GlassButton>
                <GlassButton on={detail} onClick={() => setDetail(!detail)}>
                  fine detail
                </GlassButton>
                <GlassButton on={false} onClick={fullscreen}>
                  full screen
                </GlassButton>
                <GlassButton on={false} onClick={() => setChrome(false)}>
                  hide this
                </GlassButton>
              </GlassRow>
            </div>

            {/* ---- the light slider ---- */}
            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5">
              <div
                className="mx-auto flex max-w-xl flex-col gap-2 rounded-sm px-4 py-3"
                style={{ background: 'rgba(8,10,14,0.46)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(10px)' }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="label" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    light
                  </span>
                  <span className="mono text-[11px] tracking-wide" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    {moodName}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.005}
                  value={mood}
                  onChange={(e) => setMood(Number(e.target.value))}
                  aria-label="light through the day"
                  className="w-full accent-[var(--accent)]"
                />
                <div className="flex justify-between">
                  {def.moods.map((m, i) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setMood(i / (def.moods.length - 1))}
                      className="text-[10px] tracking-[0.12em] uppercase transition-colors"
                      style={{ color: 'rgba(255,255,255,0.45)' }}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: '#05070c',
            opacity: veil,
            transition: `opacity ${veil ? 420 : 620}ms ease-${veil ? 'in' : 'out'}`,
          }}
        />

        {defs && !chrome && (
          <button
            type="button"
            onClick={() => setChrome(true)}
            className="absolute top-4 right-4 rounded-sm px-2.5 py-1.5 text-[10px] tracking-[0.14em] uppercase"
            style={{ background: 'rgba(8,10,14,0.4)', border: '1px solid rgba(255,255,255,0.16)', color: 'rgba(255,255,255,0.7)' }}
          >
            show controls
          </button>
        )}
      </div>
    </div>
  )
}

function GlassRow({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-wrap justify-end gap-1 rounded-sm p-1"
      style={{ background: 'rgba(8,10,14,0.42)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(10px)' }}
    >
      {children}
    </div>
  )
}

function GlassButton({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="rounded-sm px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors"
      style={{
        background: on ? 'var(--accent)' : 'transparent',
        color: on ? 'var(--accent-ink)' : 'rgba(255,255,255,0.78)',
      }}
    >
      {children}
    </button>
  )
}
