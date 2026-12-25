import { useRef, useState } from 'react'
import { api } from '../../lib/api'
import { useData } from '../../lib/data-context'
import { logoUrl } from '../../lib/worksheet'

/** The server keeps logos up to this size. */
const MAX_BYTES = 512 * 1024
/** Plenty for a header about 11 mm tall, printed sharp. */
const MAX_SIDE = 800

/** The picture, scaled down to fit MAX_SIDE, as PNG (or WebP if the PNG is too big). */
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    // An SVG drawn without a size of its own reports 0: draw it at full size.
    const w = img.naturalWidth || MAX_SIDE
    const h = img.naturalHeight || MAX_SIDE
    const k = Math.min(1, MAX_SIDE / Math.max(w, h))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w * k))
    canvas.height = Math.max(1, Math.round(h * k))
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    const as = (type: string, q?: number) => new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, q))
    const png = await as('image/png')
    if (png && png.size <= MAX_BYTES) return png
    const webp = await as('image/webp', 0.9)
    if (webp && webp.size <= MAX_BYTES && webp.type === 'image/webp') return webp
    throw new Error('That picture is too detailed to keep. Try a simpler logo.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Settings › Worksheets: the school logo printed in every worksheet's header. */
export function LogoSettings() {
  const { data, reload } = useData()
  const logoAt = data.settings.logoAt
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function upload(file: File) {
    setBusy(true)
    setError(null)
    try {
      await api.uploadLogo(await shrink(file))
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not upload that picture.')
    } finally {
      setBusy(false)
      if (input.current) input.current.value = ''
    }
  }

  async function remove() {
    setBusy(true)
    setError(null)
    try {
      await api.deleteLogo()
      await reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove the logo.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="p-5 sm:p-8">
      <section className="panel max-w-lg space-y-4 p-5">
        <div>
          <h3 className="label">school logo</h3>
          <p className="mt-1 text-sm" style={{ color: 'var(--ink-soft)' }}>
            Printed at the right of every worksheet's header and on its answer key. Each worksheet can turn it off.
          </p>
        </div>
        <div className="flex h-24 items-center justify-center rounded border hairline" style={{ background: '#fff' }}>
          {logoAt ? (
            <img src={logoUrl(logoAt)} alt="Your school logo" className="max-h-20 max-w-[80%] object-contain" />
          ) : (
            <span className="text-xs" style={{ color: '#888' }}>
              No logo yet
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <button type="button" className="btn btn-primary" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Working…' : logoAt ? 'Replace logo' : 'Upload logo'}
          </button>
          {logoAt && (
            <button type="button" className="btn" disabled={busy} onClick={remove}>
              Remove
            </button>
          )}
        </div>
        {error && <p className="font-mono text-xs" style={{ color: 'var(--overdue)' }}>{error}</p>}
        <p className="text-xs" style={{ color: 'var(--ink-faint)' }}>
          PNG, JPG, WebP or SVG. A picture on a white or clear background prints best.
        </p>
      </section>
    </div>
  )
}
