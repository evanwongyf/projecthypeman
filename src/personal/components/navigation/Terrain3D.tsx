import { useEffect, useRef, useState } from 'react'
import { Card, Slider, Stat, soft } from '../military/shared'
import { Relief3D, STAGES, type Stage } from '../../lib/navigation/relief3d'

/**
 * The sheet in three dimensions, built up in the order a reader builds it in their head.
 * Dragging orbits; the stage buttons walk the construction; the exaggeration slider is the
 * lie every relief model tells, made adjustable so it can be seen.
 */
export function Terrain3D({ color }: { color: string }) {
  const host = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const studio = useRef<Relief3D | null>(null)
  const [stage, setStage] = useState<Stage>('grid')
  const [k, setK] = useState(8)
  const [sun, setSun] = useState(300)
  const [ready, setReady] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    if (!canvas.current || !host.current) return
    let raf = 0
    let live = true
    try {
      studio.current = new Relief3D(canvas.current)
    } catch {
      setErr('This browser could not open a WebGL context, so the model cannot be drawn. The contour and profile labs above carry the same information on flat paper.')
      return
    }
    setReady(true)
    const loop = () => {
      if (!live || !host.current || !studio.current) return
      const w = host.current.clientWidth
      const h = Math.round(Math.min(520, Math.max(260, w * 0.62)))
      studio.current.render(w, h)
      raf = requestAnimationFrame(loop)
    }
    loop()

    let last: [number, number] | null = null
    const el = canvas.current
    const down = (e: PointerEvent) => {
      last = [e.clientX, e.clientY]
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!last || !studio.current) return
      studio.current.orbit(e.clientX - last[0], e.clientY - last[1])
      last = [e.clientX, e.clientY]
    }
    const up = () => { last = null }
    const wheel = (e: WheelEvent) => {
      if (!studio.current) return
      e.preventDefault()
      studio.current.zoom(e.deltaY > 0 ? 1.08 : 0.93)
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      live = false
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('wheel', wheel)
      studio.current?.dispose()
      studio.current = null
    }
  }, [])

  useEffect(() => { studio.current?.setStage(stage) }, [stage, ready])
  useEffect(() => { studio.current?.setExaggeration(k) }, [k, ready])
  useEffect(() => { studio.current?.setSun(sun) }, [sun, ready])

  const s = STAGES.find((x) => x.id === stage) ?? STAGES[0]
  const i = STAGES.findIndex((x) => x.id === stage)

  return (
    <Card
      title="Building the ground out of the sheet"
      color={color}
      note="Every stage uses only what the printed sheet already contains. Nothing has been surveyed again; the model is the map, read out loud."
    >
      <div className="flex flex-wrap gap-1.5">
        {STAGES.map((x, n) => (
          <button
            key={x.id}
            type="button"
            onClick={() => setStage(x.id)}
            className="rounded-full border px-3 py-1 text-xs font-bold pointer-coarse:min-h-10"
            style={{
              borderColor: 'var(--line)',
              background: x.id === stage ? 'var(--ink)' : 'var(--surface)',
              color: x.id === stage ? 'var(--surface)' : 'var(--ink)',
            }}
          >
            <span className="font-mono opacity-60">{n + 1}</span> {x.label}
          </button>
        ))}
      </div>

      <div ref={host} className="overflow-hidden rounded-[var(--radius)]" style={{ background: 'var(--paper-2)', border: '1px solid var(--line)' }}>
        <canvas ref={canvas} className="block w-full cursor-grab touch-none active:cursor-grabbing" aria-label="Three-dimensional model of the map sheet; drag to orbit" />
      </div>
      {err && (
        <p className="text-sm leading-relaxed" style={{ color: '#c0392b' }}>
          {err}
        </p>
      )}

      <p className="text-sm leading-relaxed">{s.says}</p>

      <div className="flex flex-wrap gap-3">
        <Slider label="Vertical exaggeration" value={k} min={1} max={14} step={0.5} onChange={setK} show={`×${k}`} />
        {(stage === 'shade' || stage === 'drape') && (
          <Slider label="Sun bearing" value={sun} min={0} max={359} step={5} onChange={setSun} show={`${sun}°`} />
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Stat label="Sheet" value="8 km × 8 km" />
        <Stat label="Highest point" value="182 m" />
        <Stat label="Contour interval" value="20 m" />
        <Stat label="Stage" value={`${i + 1} of ${STAGES.length}`} tone={color} />
      </div>
      {k > 3 && (
        <p className="text-xs leading-relaxed" style={soft}>
          At ×{k} the hills are {k} times too tall. Every relief model and every three-dimensional view in an app does this, usually without telling you, and it is why ground that looks impassable on a rendered model is often a gentle walk: the real slope on Bukit Tinggi's west face averages about one in nine, which is a track, not a climb. Pull the slider to ×1 to see the ground as it is.
        </p>
      )}
    </Card>
  )
}

export default Terrain3D
