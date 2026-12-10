import potrace from 'potrace'; import fs from 'fs'; import path from 'path'
const meta = JSON.parse(fs.readFileSync('crops.json', 'utf8'))
const opt = { turdSize: 8, optTolerance: 0.4, threshold: 160 }
const run = (fn, f, o) => new Promise((ok, bad) => f(fn, o, (e, s) => e ? bad(e) : ok(s)))
const shrink = s => s.replace(/(\d+\.\d)\d+/g, '$1').replace(/\.0(?=\D)/g, '')
let tot = 0
for (const [id, ps] of Object.entries(meta)) for (const [i, p] of ps.entries()) {
  const out = `svgs/${id}-${i + 1}.svg`
  const svg = p.grey ? await run(p.png, potrace.posterize, { ...opt, steps: [110, 215], fillStrategy: 'dominant' })
                     : await run(p.png, potrace.trace, opt)
  const s = shrink(svg); fs.writeFileSync(out, s); tot += s.length
}
console.log('total KB', Math.round(tot / 1024))
