import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ReactNode } from 'react'
import { CapsuleScene, type OpenBeat, type Pose, type SealBeat } from '../../lib/keepsakes/capsule-scene'
import type { CapsuleDesign, ItemType } from '../../lib/keepsakes/model'
import { useTabVisible } from '../../lib/tabs-context'
import { CapsuleGlyph } from './CapsuleGlyph'

export type StageHandle = {
  seal: (onBeat: (b: SealBeat) => void) => Promise<void>
  open: (onBeat: (b: OpenBeat) => void) => Promise<void>
  skip: () => void
}

/** The chamber a capsule floats in. Falls back to a flat drawing where 3D isn't available. */
export const CapsuleStage = forwardRef<StageHandle, { design: CapsuleDesign; pose: Pose; items: ItemType[]; full?: boolean; className?: string; children?: ReactNode }>(function CapsuleStage(
  { design, pose, items, full, className = '', children },
  ref
) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<CapsuleScene | null>(null)
  const [ready, setReady] = useState(false)
  const visible = useTabVisible()
  const kinds = items.join()
  const now = useRef({ design, pose, items, visible })
  now.current = { design, pose, items, visible }

  useEffect(() => {
    let live = true
    // A moment's grace, so the page is on screen before the 3D starts loading.
    const t = setTimeout(() => {
      try {
        const s = new CapsuleScene(host.current!, window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        scene.current = s
        s.setDesign(now.current.design)
        s.setPose(now.current.pose)
        s.setItems(now.current.items)
        s.setActive(now.current.visible)
        void s.prepare().then(() => live && setReady(true))
      } catch {
        /* no 3D here: the flat drawing stays */
      }
    }, 60)
    return () => {
      live = false
      clearTimeout(t)
      scene.current?.dispose()
      scene.current = null
    }
  }, [])

  useEffect(() => scene.current?.setDesign(design), [design])
  useEffect(() => scene.current?.setPose(pose), [pose])
  useEffect(() => scene.current?.setItems(now.current.items), [kinds])
  useEffect(() => scene.current?.setActive(visible), [visible])

  useImperativeHandle(ref, () => {
    const plain = async <B,>(beats: B[], onBeat: (b: B) => void) => {
      for (const b of beats) {
        onBeat(b)
        await new Promise((r) => setTimeout(r, 700))
      }
    }
    return {
      seal: (onBeat) => scene.current?.seal(onBeat) ?? plain<SealBeat>(['gather', 'hatch', 'shield', 'engrave', 'lock', 'send'], onBeat),
      open: (onBeat) => scene.current?.open(onBeat) ?? plain<OpenBeat>(['wake', 'unlock', 'shield', 'bloom'], onBeat),
      skip: () => scene.current?.skip(),
    }
  }, [])

  return (
    <div className={`ks-stage ${className}`} data-full={full} style={{ '--glow': design.glow } as React.CSSProperties}>
      <div ref={host} className="ks-canvas" data-ready={ready} />
      {!ready && <CapsuleGlyph design={design} sealed={pose === 'sealed'} className="ks-flat" />}
      {children}
    </div>
  )
})
