// node: npx tsx trace/scmp.mts out.png id1 id2 ...   (reads scenes/<id>.json and crops/<id>.png)
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { scene } from '../../../src/lib/figure-scene.ts'
const [out, ...ids] = process.argv.slice(2)
const TW = 900
const rows: Buffer[] = []
for (const id of ids) {
  const spec = JSON.parse(readFileSync(`${process.env.DIR ?? 'scenes'}/${id}.json`, 'utf8'))
  const a = await sharp(`crops/${id}.png`).png().toBuffer()
  const m = await sharp(a).metadata()
  let svg = scene(spec).replace('<svg ', `<svg width="${m.width}" height="${m.height}" `)
  svg = svg.replace(/href="\/fig-assets\/([^"]+)\.svg"/g, (_m: string, name: string) => `href="data:image/svg+xml;base64,${readFileSync(`assets/${decodeURIComponent(name)}.svg`).toString('base64')}"`)
  const b = await sharp(Buffer.from(svg)).flatten({ background: '#fff' }).resize(m.width, m.height, { fit: 'fill' }).png().toBuffer()
  const lab = Buffer.from(`<svg width="${2 * m.width! + 20}" height="40"><rect width="100%" height="100%" fill="#ffe"/><text x="6" y="30" font-size="28" font-family="Arial">${id}</text></svg>`)
  const r = await sharp({ create: { width: 2 * m.width! + 20, height: m.height! + 40, channels: 3, background: '#c00' } }).composite([{ input: lab, left: 0, top: 0 }, { input: a, left: 0, top: 40 }, { input: b, left: m.width! + 20, top: 40 }]).png().toBuffer()
  rows.push(await sharp(r).resize({ width: TW }).png().toBuffer())
}
let H = 0
const comp = []
for (const r of rows) { const mm = await sharp(r).metadata(); comp.push({ input: r, left: 0, top: H }); H += mm.height! + 6 }
await sharp({ create: { width: TW, height: H, channels: 3, background: '#888' } }).composite(comp).png().toFile(out)
