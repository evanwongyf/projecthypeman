// npx --prefix trace tsx trace/rast.mts <specDir> <outDir> [id...]
// Renders each <specDir>/<id>.json with scene() at the size of crops/<id>.png.
import sharp from 'sharp'
import { readFileSync, readdirSync, mkdirSync } from 'node:fs'
import { scene } from '../../../src/lib/figure-scene.ts'
const [dir, out, ...only] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const ids = only.length ? only : readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))
let n = 0
for (const id of ids) {
  try {
    const spec = JSON.parse(readFileSync(`${dir}/${id}.json`, 'utf8'))
    const m = await sharp(`crops/${id}.png`).metadata()
    let svg = scene(spec).replace('<svg ', `<svg width="${m.width}" height="${m.height}" `)
    svg = svg.replace(/href="\/fig-assets\/([^"]+)\.svg"/g, (_m: string, name: string) => `href="data:image/svg+xml;base64,${readFileSync(`assets/${decodeURIComponent(name)}.svg`).toString('base64')}"`)
    await sharp(Buffer.from(svg)).flatten({ background: '#fff' }).resize(m.width, m.height, { fit: 'fill' }).greyscale().png().toFile(`${out}/${id}.png`)
    n++
  } catch (e) {
    console.log(id, 'FAIL', String(e).slice(0, 200))
  }
}
console.log('rendered', n)
