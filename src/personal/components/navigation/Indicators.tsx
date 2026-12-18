import { useState } from 'react'
import { Card, Pills, Stat, soft } from '../military/shared'
import { SHEET } from '../../lib/navigation/sheet'

type Class = 'identify' | 'mathematical' | 'reliability' | 'interpret' | 'admin'

type Indicator = {
  id: string
  label: string
  cls: Class
  printed: string
  reads: string
  decides: string
  trap?: string
}

// The lettered margin items are the syllabus. These are the indicators themselves — every
// printed thing on a sheet that changes a decision — grouped by the kind of question they
// answer rather than by where they happen to sit round the edge.
const CLASSES: [Class, string, string][] = [
  ['identify', 'Identification', 'Which sheet is this, and is it the one everybody else is holding?'],
  ['mathematical', 'Mathematical', 'What do measurements off this sheet mean in metres, mils and degrees?'],
  ['reliability', 'Reliability', 'How much of this sheet should I believe, and how old is the belief?'],
  ['interpret', 'Interpretation', 'What does this mark mean, and in what language?'],
  ['admin', 'Administrative', 'Who made it, who may hold it, and what do I do with it afterwards?'],
]

const INDICATORS: Indicator[] = [
  { id: 'name', label: 'Sheet name', cls: 'identify', printed: SHEET.name, reads: 'The most prominent feature or settlement on the sheet, printed top and bottom.', decides: 'Which sheet to ask for over the radio. Names are spoken; numbers are misheard.' },
  { id: 'number', label: 'Sheet number', cls: 'identify', printed: `${SHEET.series} sheet ${SHEET.sheetNo}`, reads: 'The series designation and the sheet number within it.', decides: 'Which sheet to draw from stores, and the only unambiguous way to write it in an order.', trap: 'Two series can cover the same ground at the same scale with different grids. The series matters as much as the number.' },
  { id: 'edition', label: 'Edition number', cls: 'identify', printed: `Edition ${SHEET.edition}`, reads: 'How many times the sheet has been revised, and by whose authority.', decides: 'Whether your sheet and your neighbour\u2019s sheet agree. Two editions of one sheet disagree about roads, buildings and occasionally about grid.', trap: 'An older edition is not merely less current — it may be on a different datum, which shifts every grid reference on it.' },
  { id: 'adjoining', label: 'Adjoining sheets diagram', cls: 'identify', printed: 'nine-box index', reads: 'The eight sheets around this one, by number and name.', decides: 'Which sheet to pull before you walk off the edge, and which to ask a flank unit for.' },
  { id: 'scale', label: 'Scale and representative fraction', cls: 'mathematical', printed: `1:${SHEET.scale.toLocaleString()}`, reads: 'One unit on the paper is fifty thousand of the same unit on the ground.', decides: 'Every distance you measure. Also whether a 10 m grid reference is honest.' },
  { id: 'bar', label: 'Bar scales', cls: 'mathematical', printed: 'metres · kilometres · yards', reads: 'Graphic scales in several units, with the left-hand extension divided into tenths.', decides: 'Distances, without arithmetic. Check which unit you are reading before you read anything off it.', trap: 'The extension to the left of zero reads backwards. Measuring from the wrong end of it is the commonest scale error.' },
  { id: 'interval', label: 'Contour interval statement', cls: 'mathematical', printed: 'Contour interval 20 metres', reads: 'The vertical distance between successive contours, and the units.', decides: 'Every slope you read. The same spacing means a different slope on a sheet with a different interval.' },
  { id: 'declination', label: 'Declination diagram', cls: 'mathematical', printed: `GM angle ${SHEET.gridMagneticAngle}`, reads: 'The angular relationship of true, grid and magnetic north at the sheet centre, at a stated date, with an annual change.', decides: 'Every conversion between a compass bearing and a protractor bearing.', trap: 'The diagram is drawn exaggerated so it can be read. Never measure an angle off it — read the figures.' },
  { id: 'change', label: 'Annual magnetic change', cls: 'mathematical', printed: 'increasing 2\u2032 annually', reads: 'How fast the magnetic angle is moving, and in which direction.', decides: 'Whether the printed grid magnetic angle can still be used as printed. A sheet twenty years old may be most of a degree out.' },
  { id: 'grid-ref-note', label: 'Grid reference instructions', cls: 'mathematical', printed: 'worked example', reads: 'A worked example of a reference on this sheet, with the 100 km letters.', decides: 'The form your references must take, including whether letters are required.' },
  { id: 'projection', label: 'Projection, grid and datum', cls: 'mathematical', printed: `${SHEET.projection} · ${SHEET.datum}`, reads: 'How the curved earth was flattened, which grid is printed, and which figure of the earth the survey used.', decides: 'Whether your GPS and your sheet are talking about the same point. A datum mismatch is a silent error of up to a few hundred metres.', trap: 'This is the single most dangerous line in the margin, because it is the only error on the sheet that your instruments will confirm rather than contradict.' },
  { id: 'reliability', label: 'Reliability diagram', cls: 'reliability', printed: 'source panel', reads: 'Which part of the sheet came from which survey, in which year, by which method.', decides: 'How much of the detail to trust. A corner compiled from 1960s air photography is not the same product as a corner ground-surveyed last year.' },
  { id: 'date', label: 'Survey and print dates', cls: 'reliability', printed: 'surveyed 1998, revised 2016', reads: 'When the ground was looked at, as distinct from when the paper was printed.', decides: 'Whether to believe the vegetation, the buildings and the tracks — the three things that change fastest.', trap: 'A recent print date on an old survey tells you nothing about the ground. Read the survey date, not the print date.' },
  { id: 'boundary', label: 'Boundary and limits notes', cls: 'reliability', printed: 'boundary representation note', reads: 'A statement that boundaries shown are not an authority on sovereignty.', decides: 'Nothing tactical, and it is worth knowing that it decides nothing, so you do not read political meaning into a line.' },
  { id: 'legend', label: 'Legend', cls: 'interpret', printed: 'conventional signs', reads: 'The key, grouped by the four families: cultural, relief, water, vegetation.', decides: 'What every mark means. Any symbol unusual enough to need defining is defined here and nowhere else.' },
  { id: 'glossary', label: 'Glossary', cls: 'interpret', printed: 'bukit = hill · sungei = river', reads: 'Local-language generics used in the names on the sheet.', decides: 'Whether the name on the sheet is telling you what the feature is. Half the relief on a Malay-language sheet is named in the glossary before it is drawn.' },
  { id: 'elevguide', label: 'Elevation guide', cls: 'interpret', printed: 'layer tint key', reads: 'A small index map with the height bands tinted, showing the general shape of the sheet at a glance.', decides: 'Where the high ground is, before you have read a single contour.' },
  { id: 'units', label: 'Unit of measure note', cls: 'interpret', printed: 'heights in metres above mean sea level', reads: 'The units of every height on the sheet and the datum they are measured from.', decides: 'Whether a spot height of 60 means metres or feet — a difference of a factor of three.' },
  { id: 'security', label: 'Security classification', cls: 'admin', printed: 'classification band', reads: 'The handling classification, printed top and bottom so it survives folding.', decides: 'Where the sheet may be taken, how it is carried, and how it is destroyed.' },
  { id: 'credit', label: 'Producer and credit note', cls: 'admin', printed: 'compiled and printed by', reads: 'Who made it and under what authority.', decides: 'Who to go to for the next edition, and whose corrections are authoritative.' },
  { id: 'stock', label: 'Stock number and barcode', cls: 'admin', printed: 'stock no.', reads: 'The supply reference for drawing more copies.', decides: 'Whether the stores clerk can find it. Not a navigational item, and the only one on this list you can safely ignore in the field.' },
]

export function MapIndicators({ color }: { color: string }) {
  const [cls, setCls] = useState<Class>('identify')
  const [open, setOpen] = useState<string | null>(null)
  const shown = INDICATORS.filter((i) => i.cls === cls)
  const meta = CLASSES.find((c) => c[0] === cls)!

  return (
    <Card
      title="Every indicator on the sheet, by the question it answers"
      color={color}
      note="The lettered margin tour tells you where things are. This tells you what each one decides, which is the only reason to look at it. Two of them — the datum and the survey date — can make a perfectly well-read reference wrong, and neither is taught with that weight."
    >
      <Pills value={cls} options={CLASSES.map((c) => [c[0], c[1]])} onChange={setCls} label="Kind of indicator" />
      <p className="text-sm leading-relaxed" style={soft}>
        {meta[2]}
      </p>
      <div className="flex flex-col gap-2">
        {shown.map((i) => (
          <div key={i.id} className="rounded-[var(--radius)] border" style={{ borderColor: 'var(--line)', background: open === i.id ? 'var(--paper-2)' : 'transparent' }}>
            <button
              type="button"
              onClick={() => setOpen(open === i.id ? null : i.id)}
              className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left pointer-coarse:min-h-10"
              aria-expanded={open === i.id}
            >
              <span className="text-sm font-bold">{i.label}</span>
              <span className="font-mono text-[11px]" style={soft}>
                {i.printed}
              </span>
            </button>
            {open === i.id && (
              <div className="flex flex-col gap-2 px-3 pb-3">
                <div>
                  <p className="eyebrow">What it says</p>
                  <p className="mt-1 text-sm leading-relaxed">{i.reads}</p>
                </div>
                <div>
                  <p className="eyebrow">What it decides</p>
                  <p className="mt-1 text-sm leading-relaxed">{i.decides}</p>
                </div>
                {i.trap && (
                  <div className="rounded-[var(--radius)] border p-2.5" style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}>
                    <p className="text-xs font-bold" style={{ color: '#c0392b' }}>
                      The trap
                    </p>
                    <p className="mt-1 text-xs leading-relaxed" style={soft}>
                      {i.trap}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <Stat label="Indicators on a sheet" value={INDICATORS.length} />
        <Stat label="In this class" value={shown.length} tone={color} />
        <Stat label="That can invalidate a reference" value="2" tone="#c0392b" />
      </div>
    </Card>
  )
}
