// npx --prefix trace tsx trace/asset.mts <outDir> id...
// Traces masks/<id>.png (the picture's ink with its text taken out) into <outDir>/psle-<id>.svg.
// Pictures with grey shading keep it: black and grey are traced as two layers.
// @ts-ignore potrace ships no types and is a dev-only tool here
import potrace from 'potrace'
import sharp from 'sharp'
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs'
const [out, ...ids] = process.argv.slice(2)
mkdirSync(out, { recursive: true })

const run = (fn: any, img: Buffer, opt: any) => new Promise<string>((ok, bad) => fn(img, opt, (e: any, s: string) => (e ? bad(e) : ok(s))))
const paths = (svg: string) => [...svg.matchAll(/<path[^>]*\/>/g)].map((m) => m[0])

for (const id of ids) {
  const src = `masks/${id}.png`
  // about 300 dpi is plenty for print; the blur turns halftone dots back into flat grey before tracing
  const crop = JSON.parse(readFileSync('crops.json', 'utf8'))
  const [key, n] = [id.slice(0, id.lastIndexOf('-')), Number(id.slice(id.lastIndexOf('-') + 1))]
  const mm = crop[key][n - 1].w as number
  const meta0 = await sharp(src).metadata()
  const target = Math.min(meta0.width!, Math.round(mm * 12))
  const img = await sharp(src).greyscale().blur(1.1).resize({ width: target }).png().toBuffer()
  const { width: W, height: H } = await sharp(img).metadata()
  // shaded pictures (scans kept in grey) are traced in two layers, line art in one
  let shaded = !!crop[key][n - 1].grey
  try { shaded = JSON.parse(readFileSync(`masks/${id}.json`, 'utf8')).shaded } catch { /* no flag: go by the scan */ }
  const grey = shaded ? 1 : 0, ink = 1
  let tone = 0xbd
  if (shaded) {
    const px = await sharp(src).greyscale().blur(4).resize({ width: target }).raw().toBuffer()
    let sum = 0, cnt = 0
    for (const v of px) if (v > 100 && v < 232) { sum += v; cnt++ }
    if (cnt) tone = Math.round(sum / cnt)
  }
  const hex = '#' + tone.toString(16).padStart(2, '0').repeat(3)
  const opt = { turdSize: 10, optTolerance: 0.5, alphaMax: 1.0 }
  let body: string[]
  if (grey > ink * 0.5) {
    // two layers: everything darker than 200 in grey, darker than 90 in black on top
    const soft = await sharp(src).greyscale().blur(4).resize({ width: target }).png().toBuffer()
    const g = paths(await run(potrace.trace, soft, { ...opt, threshold: 232 })).map((p) => p.replace(/fill="[^"]*"/, `fill="${hex}"`))
    const k = paths(await run(potrace.trace, img, { ...opt, threshold: 90 })).map((p) => p.replace(/fill="[^"]*"/, 'fill="#000"'))
    const faint = paths(await run(potrace.trace, img, { ...opt, threshold: 228 })).map((p) => p.replace(/fill="[^"]*"/, 'fill="#b4b4b4"'))
    body = [...faint, ...g, ...k]
  } else {
    // faint lines (a light grid, dotted guides) traced as a grey layer under the black, so they are not lost
    const faint = paths(await run(potrace.trace, img, { ...opt, threshold: 228 })).map((p) => p.replace(/fill="[^"]*"/, 'fill="#b4b4b4"'))
    body = [...faint, ...paths(await run(potrace.trace, img, { ...opt, threshold: 145 })).map((p) => p.replace(/fill="[^"]*"/, 'fill="#000"'))]
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body.join('').replace(/ stroke="none"/g, '').replace(/ fill-rule="[^"]*"/g, '')}</svg>`
    .replace(/<path /g, '<path fill-rule="evenodd" ')
  writeFileSync(`${out}/psle-${id}.svg`, svg.replace(/(\d+\.\d)\d+/g, '$1'))
  console.log(id, Math.round(svg.length / 1024) + 'k', shaded ? 'grey' : 'line')
}
