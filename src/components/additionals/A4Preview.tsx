import { useEffect, useRef, useState } from 'react'

const PAGE_W = 794 // 210 mm at 96 dpi
const PAGE_H = 1123 // 297 mm

/** A live, scaled-down view of the first page (or `page`) of a printable A4 document. */
export function A4Preview({ html, page = 0, title }: { html: string; page?: number; title: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(el.clientWidth))
    ro.observe(el)
    setW(el.clientWidth)
    return () => ro.disconnect()
  }, [])
  const scale = w / PAGE_W
  // Pages sit flush for the preview; scrolling the frame shows the chosen page.
  const doc = html.replace('</head>', `<style>html,body{background:#fff!important;overflow:hidden}.a4{margin:0!important;box-shadow:none!important}</style></head>`)
  return (
    <div ref={box} className="a4-preview" style={{ height: PAGE_H * scale }}>
      {w > 0 && (
        <iframe
          title={title}
          srcDoc={doc}
          tabIndex={-1}
          onLoad={(e) => e.currentTarget.contentWindow?.scrollTo(0, page * PAGE_H)}
          style={{ width: PAGE_W, height: PAGE_H, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0, pointerEvents: 'none' }}
        />
      )}
    </div>
  )
}
