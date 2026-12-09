/**
 * Shrinks a photo or screenshot before upload: the long edge to at most
 * `maxEdge` pixels, re-encoded as JPEG. Phone photos of a page are often 5-10 MB;
 * this brings them to a few hundred KB, still sharp enough to read every digit.
 * Small images and GIFs are sent as they are.
 */
export async function shrinkImage(file: File, maxEdge = 2200, quality = 0.86): Promise<Blob> {
  if (file.type === 'image/gif' || (file.size < 900 * 1024 && /^image\/(jpeg|png|webp)$/.test(file.type))) return file
  const bitmap = await createImageBitmap(file).catch(() => null)
  if (!bitmap) return file
  const k = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * k)
  canvas.height = Math.round(bitmap.height * k)
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', quality))
  return blob ?? file
}
