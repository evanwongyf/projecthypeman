import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { AreaBuilder, AreaPerim, Beaker, ClockSec, Clock24, Convert, GridFigure, KgDial, RectAP, ReadBeaker, Stopwatch, Tape, TimeLine, TimeProblem, compound, opts, rectCells, t24 } from './p3'
import { DataBoard, DepartureBoard, FLAT_PLAN, FloorPlan, InfoSign, PlanAsk, SCHOOL_PLAN, Snap } from './around'

/**
 * Primary Mathematics Textbook 3B, chapters 11 to 13: Length, Mass and
 * Volume (km and m, kg and g, ℓ and ml, word problems), Area and Perimeter,
 * and Time (seconds, the 24-hour clock, starting and finishing times). The
 * book's maths and numbers; our own people, places and things.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })
const m = (h: number, min: number) => h * 60 + min

/** Read a kilogram scale. */
function ReadKg({ items, intro }: { items: { g: number; what: string; sprite?: Parameters<typeof KgDial>[0]['sprite']; max?: number }[]; intro?: string }) {
  return (
    <AskAbout
      tag="mass in kg and g"
      scene="market"
      intro={intro ?? 'Each small mark is 100 g. Count on from the last whole kilogram.'}
      qs={items.map((it) => w(`What is the mass of the ${it.what}?`, compound(it.g, 'kg-g'), compound(it.g + 100, 'kg-g'), compound(Math.max(100, it.g - 100), 'kg-g')))}
      visual={(qi) => {
        const it = items[Math.min(qi, items.length - 1)]
        return <KgDial grams={it.g} maxKg={it.max ?? 5} sprite={it.sprite} />
      }}
    />
  )
}

/** Read a tape in centimetres, answer in m and cm. */
function ReadTape({ cm, what }: { cm: number; what: string }) {
  return <AskAbout tag="length in m and cm" scene="paper" intro={`One end of the ${what} is at 0 on the tape. The other end is at the arrow.`} visual={<Tape cm={cm} />} qs={[w(`How long is the ${what} in centimetres?`, `${cm} cm`, `${cm + 10} cm`, `${cm - 1} cm`), w('Write it in metres and centimetres.', compound(cm, 'm-cm'), compound(cm + 100, 'm-cm'), `${Math.floor(cm / 100)} m ${Math.floor((cm % 100) / 10)} cm`)]} />
}

export const P3_CHAPTERS_B2: Chapter[] = [
  chapter(11, 'Length, Mass and Volume', 'pp. 46–79', [
    ['opener', 'Chapter Opener', 'pp. 46–47'],
    ['mcm', 'Measuring Length in Metres and Centimetres', 'pp. 48–49'],
    ['kmm', 'Measuring Length in Kilometres and Metres', 'pp. 50–51'],
    ['around1', 'Mathematics Around Us: Length', 'p. 52'],
    ['think1', 'Thinking Aloud: Length', 'p. 53'],
    ['kgg', 'Measuring Mass in Kilograms and Grams', 'pp. 54–58'],
    ['around2', 'Mathematics Around Us: Mass', 'p. 59'],
    ['think2', 'Thinking Aloud: Mass', 'p. 60'],
    ['ml', 'Measuring Volume in Millilitres', 'pp. 61–64'],
    ['lml', 'Measuring Volume in Litres and Millilitres', 'pp. 65–67'],
    ['around3', 'Mathematics Around Us: Volume', 'p. 68'],
    ['think3', 'Thinking Aloud: Volume', 'p. 69'],
    ['word', 'Word Problems', 'pp. 70–77'],
    ['learnt', 'What Have I Learnt?', 'pp. 78–79'],
  ], '3B'),
  chapter(12, 'Area and Perimeter', 'pp. 80–101', [
    ['opener', 'Chapter Opener', 'pp. 80–81'],
    ['units', 'Area in Square Units', 'pp. 82–84'],
    ['cm2', 'Area in Square Centimetres', 'p. 85'],
    ['m2', 'Area in Square Metres', 'pp. 86–87'],
    ['pcm', 'Perimeter in Centimetres', 'pp. 88–90'],
    ['pm', 'Perimeter in Metres', 'pp. 91–92'],
    ['rect', 'Area and Perimeter of Squares and Rectangles', 'pp. 93–97'],
    ['around', 'Mathematics Around Us', 'p. 98'],
    ['think', 'Thinking Aloud', 'p. 99'],
    ['learnt', 'What Have I Learnt?', 'pp. 100–101'],
  ], '3B'),
  chapter(13, 'Time', 'pp. 102–113', [
    ['opener', 'Chapter Opener', 'pp. 102–103'],
    ['sec', 'Time in Seconds', 'pp. 104–105'],
    ['h24', '24-hour Clock', 'pp. 106–107'],
    ['dur', 'Starting Time, Finishing Time and Duration', 'pp. 108–110'],
    ['around', 'Mathematics Around Us', 'p. 111'],
    ['think', 'Thinking Aloud', 'p. 112'],
    ['learnt', 'What Have I Learnt?', 'p. 113'],
  ], '3B'),
]

const [C11, C12, C13] = P3_CHAPTERS_B2

// ===========================================================================
// Chapter 11: Length, Mass and Volume
// ===========================================================================

const c11: Deck[] = [
  section(C11, 'opener', 'A trip to the reservoir: how far, how heavy, how much water?', { scene: 'park', sprites: ['bag', 'juice'] }, [
    s('trip', 'The reservoir walk', 'TB 3B pp. 46–47', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The trail round the reservoir is *2 km 400 m* long. That is *2400 m*!', show: eq('1 km = 1000 m') },
          { who: 'ravi', text: 'My bag has a mass of *1 kg 400 g*. My thermos holds *750 ml*.', show: row(<><KgDial grams={1400} maxKg={3} /><Beaker ml={750} /></>) },
          { who: 'jessie', text: 'We will measure in *km and m*, *kg and g*, *ℓ and ml*, and change from one to the other.', show: row(<>{eq('km · m')}{eq('kg · g')}{eq('ℓ · ml')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C11, 'mcm', '100 centimetres make 1 metre. Write lengths in m and cm, or in cm.', { scene: 'paper', sprites: ['pencil'] }, [
    s('what', '1 m = 100 cm', 'TB 3B p. 48', () => (
      <Teach
        title="Metres and centimetres"
        scene="sky"
        guide={{ who: 'pip', text: '100 cm make 1 m.' }}
        cards={[
          { head: '126 cm', body: '100 cm + 26 cm = 1 m 26 cm', visual: <Tape cm={126} /> },
          { head: '3 m 20 cm', body: '300 cm + 20 cm = 320 cm', visual: eq('3 m 20 cm = 320 cm') },
        ]}
      />
    )),
    s('tape', 'Read the tape', 'TB 3B p. 48', () => <ReadTape cm={126} what="streamer" />),
    s('convert', 'Convert', 'TB 3B p. 49', () => <Convert items={[{ v: 320, u: 'm-cm', dir: 'toSmall' }, { v: 310, u: 'm-cm', dir: 'toSmall' }, { v: 974, u: 'm-cm', dir: 'toBig' }, { v: 105, u: 'm-cm', dir: 'toBig' }]} />, ['3 m 10 cm is 310 cm, not 3010 cm.']),
  ]),
  section(C11, 'kmm', '1000 metres make 1 kilometre. Long distances are measured in km.', { scene: 'rail', sprites: ['bus', 'tram'] }, [
    s('what', '1 km = 1000 m', 'TB 3B p. 50', () => (
      <Teach
        title="Kilometres and metres"
        scene="sky"
        guide={{ who: 'bolt', text: 'About 12 minutes of walking is 1 km.' }}
        cards={[
          { head: '1 km', body: '1 km = 1000 m: about 10 football fields end to end.', visual: eq('1 km = 1000 m') },
          { head: '1600 m', body: '1000 m + 600 m = 1 km 600 m', visual: eq('1600 m = 1 km 600 m') },
          { head: '2 km 400 m', body: '2000 m + 400 m = 2400 m', visual: eq('2 km 400 m = 2400 m') },
        ]}
      />
    )),
    s('convert', 'Convert', 'TB 3B pp. 50–51', () => <Convert items={[{ v: 1600, u: 'km-m', dir: 'toBig' }, { v: 2400, u: 'km-m', dir: 'toSmall' }, { v: 2090, u: 'km-m', dir: 'toSmall' }, { v: 6008, u: 'km-m', dir: 'toBig' }]} />, ['2 km 90 m = 2090 m. Mind the zero!']),
    s('which', 'km, m or cm?', 'TB 3B p. 51', () => <AskAbout tag="choose a unit" scene="rail" visual={row(<><Sprite name="bus" size={3.4} /><Sprite name="pencil" size={3.4} /><Sprite name="tree" size={3.4} /></>)} qs={[w('The distance from Jurong to Changi is about 35 …', 'km', 'm', 'cm'), w('The length of a pencil is about 15 …', 'cm', 'm', 'km'), w('The height of a tall tree is about 20 …', 'm', 'km', 'cm')]} />),
  ]),
  section(C11, 'around1', 'Distances on a cycling map.', { scene: 'park', sprites: ['car'] }, [
    s('map', 'Park connector', 'TB 3B p. 52', () => <AskAbout tag="mathematics around us" scene="park" intro="A park connector sign: Bishan Park 1 km 200 m · Toa Payoh 850 m · Kallang Riverside 3 km 50 m." visual={row(<><Sprite name="car" size={3.4} /><Sprite name="tree" size={3.4} /></>)} qs={[w('How far is Bishan Park in metres?', '1200 m', '1020 m', '120 m'), w('Which place is nearest?', 'Toa Payoh', 'Bishan Park', 'Kallang Riverside'), w('3 km 50 m = ?', '3050 m', '3500 m', '350 m')]} />),
  ]),
  section(C11, 'think1', 'Who walked further?', { scene: 'park', sprites: ['jessie'] }, [
    s('further', 'Thinking aloud', 'TB 3B p. 53', () => <ClaimVote prompt={<>Farah walked <b>1 km 80 m</b>. Dev walked <b>1800 m</b>. Who walked further?</>} visual={row(<>{eq('1 km 80 m')}{eq('1800 m')}</>)} claims={[{ who: 'pip', text: 'Farah: 1 km 80 m has more numbers.', right: false }, { who: 'jessie', text: 'Dev: 1 km 80 m is only 1080 m.', right: true }]} why="Change both to metres: 1080 m < 1800 m, so Dev walked further." />),
  ]),
  section(C11, 'kgg', '1000 grams make 1 kilogram. Read scales marked in 100 g.', { scene: 'market', sprites: ['melon', 'bag'] }, [
    s('what', '1 kg = 1000 g', 'TB 3B p. 54', () => (
      <Teach
        title="Kilograms and grams"
        scene="sky"
        guide={{ who: 'jessie', text: 'Each small mark on this scale is 100 g.' }}
        cards={[
          { head: '1 kg 400 g', body: '1000 g + 400 g = 1400 g', visual: <KgDial grams={1400} maxKg={3} sprite="melon" /> },
          { head: '2150 g', body: '2000 g + 150 g = 2 kg 150 g', visual: eq('2150 g = 2 kg 150 g') },
        ]}
      />
    )),
    s('read', 'Read the scale', 'TB 3B pp. 55–56', () => <ReadKg items={[{ g: 1400, what: 'melon', sprite: 'melon' }, { g: 2700, what: 'bag of rice', sprite: 'bag' }, { g: 4200, what: 'pumpkin', sprite: 'pumpkin' }]} />),
    s('convert', 'Convert', 'TB 3B pp. 57–58', () => <Convert items={[{ v: 2700, u: 'kg-g', dir: 'toSmall' }, { v: 4074, u: 'kg-g', dir: 'toBig' }, { v: 5128, u: 'kg-g', dir: 'toBig' }, { v: 3060, u: 'kg-g', dir: 'toSmall' }]} />),
  ]),
  section(C11, 'around2', 'Mass on food labels.', { scene: 'market', sprites: ['bread'] }, [
    s('labels', 'Food labels', 'TB 3B p. 59', () => <AskAbout tag="mathematics around us" scene="market" intro="Labels: flour 1 kg 500 g · sugar 750 g · rice 5 kg." visual={row(<><Sprite name="bread" size={3.4} /><Sprite name="bag" size={3.4} /></>)} qs={[w('What is the mass of the flour in grams?', '1500 g', '1050 g', '150 g'), w('How much heavier is the flour than the sugar?', '750 g', '250 g', '1 kg 250 g'), w('Which is heaviest?', 'rice', 'flour', 'sugar')]} />),
  ]),
  section(C11, 'think2', 'Is 1 kg of feathers lighter than 1 kg of stones?', { scene: 'market', sprites: ['feather'] }, [
    s('feathers', 'Thinking aloud', 'TB 3B p. 60', () => <ClaimVote prompt={<>Which is heavier: <b>1 kg of feathers</b> or <b>1 kg of coins</b>?</>} visual={row(<><Sprite name="feather" size={4} /><Sprite name="coin" size={4} /></>)} claims={[{ who: 'pip', text: 'The coins, they are heavy!', right: false }, { who: 'ravi', text: 'Neither: both are 1 kg. The feathers take up more space.', right: true }]} why="1 kg is 1 kg. The bag of feathers is just much bigger." />),
  ]),
  section(C11, 'ml', 'Measure small amounts of liquid in millilitres. Read the markings carefully.', { scene: 'kitchen', sprites: ['cup', 'juice'] }, [
    s('what', 'Millilitres', 'TB 3B p. 61', () => (
      <Teach
        title="Millilitres"
        scene="sky"
        guide={{ who: 'bolt', text: 'What does each mark stand for?' }}
        cards={[
          { head: 'a teaspoon', body: 'about 5 ml', visual: eq('5 ml') },
          { head: 'a cup', body: 'about 250 ml', visual: <Beaker ml={250} max={500} major={100} minor={50} /> },
          { head: 'a big jug', body: 'up to 1000 ml', visual: <Beaker ml={800} /> },
        ]}
      />
    )),
    s('read', 'Read the beakers', 'TB 3B pp. 62–64', () => <ReadBeaker items={[{ ml: 650, what: 'water' }, { ml: 70, max: 100, major: 10, minor: 5, what: 'juice', colour: '#ffb547' }, { ml: 85, max: 100, major: 10, minor: 5, what: 'syrup', colour: '#e8423f' }, { ml: 7, max: 10, major: 1, minor: 1, what: 'medicine', colour: '#a565f0' }]} />, ['Count the marks between two numbers to find what each one stands for.']),
  ]),
  section(C11, 'lml', '1000 millilitres make 1 litre.', { scene: 'kitchen', sprites: ['juice', 'juice'] }, [
    s('what', '1 ℓ = 1000 ml', 'TB 3B p. 65', () => (
      <Teach
        title="Litres and millilitres"
        scene="sky"
        guide={{ who: 'pip', text: '1000 ml fill 1 litre.' }}
        cards={[
          { head: '3200 ml', body: '3000 ml + 200 ml = 3 ℓ 200 ml', visual: eq('3200 ml = 3 ℓ 200 ml') },
          { head: '2 ℓ 160 ml', body: '2000 ml + 160 ml = 2160 ml', visual: eq('2 ℓ 160 ml = 2160 ml') },
        ]}
      />
    )),
    s('convert', 'Convert', 'TB 3B pp. 66–67', () => <Convert items={[{ v: 3200, u: 'l-ml', dir: 'toBig' }, { v: 9655, u: 'l-ml', dir: 'toSmall' }, { v: 4750, u: 'l-ml', dir: 'toBig' }, { v: 2160, u: 'l-ml', dir: 'toSmall' }]} />),
  ]),
  section(C11, 'around3', 'How much water do we use?', { scene: 'kitchen', sprites: ['cup'] }, [
    s('water', 'Using water', 'TB 3B p. 68', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="A 5-minute shower uses about 45 ℓ. A tap left running for 1 minute uses about 6 ℓ." visual={row(<><Sprite name="cup" size={3.4} /><Beaker ml={900} /></>)} qs={[w('How much water does a tap running for 5 minutes use?', '30 ℓ', '11 ℓ', '50 ℓ'), w('Shorter showers save water. A 3-minute shower uses 27 ℓ. How much is saved?', '18 ℓ', '27 ℓ', '72 ℓ')]} />, ['How can we save water at home and in school?']),
  ]),
  section(C11, 'think3', 'Same bottle, different shape?', { scene: 'kitchen', sprites: ['juice'] }, [
    s('shape', 'Thinking aloud', 'TB 3B p. 69', () => <ClaimVote prompt={<>500 ml of juice is poured from a tall thin glass into a wide bowl. <b>Is there less juice now?</b></>} visual={row(<><Beaker ml={500} /><Sprite name="cup" size={4} /></>)} claims={[{ who: 'pip', text: 'Yes: it is lower in the bowl.', right: false }, { who: 'jessie', text: 'No: it is still 500 ml. It is just spread out.', right: true }]} why="Pouring does not change the volume, only the shape and the height." />),
  ]),
  section(C11, 'word', 'Word problems with length, mass and volume, often in two steps.', { scene: 'paper', sprites: ['bag', 'juice'] }, [
    s('streamer', 'Length', 'TB 3B p. 70', () => <BarProblem text="A red streamer is 240 cm long. A blue streamer is 120 cm longer. What is the total length in m?" model={<BarModel rows={[{ name: 'red streamer', parts: [{ v: '240 cm', w: 240 }] }, { name: 'blue streamer', parts: [{ v: '240 cm', w: 240, tone: 1 }, { v: '120 cm', w: 120, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('How long is the blue streamer?', '360 cm', '120 cm', '480 cm'), w('What is the total length?', '6 m', '60 m', '4 m 80 cm')]} />),
    s('flask', 'Mass', 'TB 3B p. 71', () => <BarProblem text="A lunchbox has a mass of 450 g. What is the mass of 3 such lunchboxes? Give it in kg and g." model={<BarModel rows={[{ parts: [{ v: '450 g', w: 450 }, { v: '450 g', w: 450 }, { v: '450 g', w: 450 }] }]} total={{ v: '?' }} />} qs={[w('What is the total mass?', '1 kg 350 g', '1 kg 35 g', '1350 kg')]} />),
    s('juice', 'Volume', 'TB 3B p. 72', () => <BarProblem text="Marcus drank 520 ml of water in the morning and 485 ml in the afternoon. How much did he drink in ℓ and ml?" model={<BarModel rows={[{ parts: [{ v: '520 ml', w: 520, label: 'morning' }, { v: '485 ml', w: 485, tone: 1, label: 'afternoon' }] }]} total={{ v: '?' }} />} qs={[w('How much did he drink?', '1 ℓ 5 ml', '1 ℓ 50 ml', '10 ℓ 5 ml')]} />),
    s('compare', 'Compare totals', 'TB 3B p. 73', () => <BarProblem text="Tank A has 900 ml and 1400 ml poured in. Tank B has 2130 ml. Which tank has more water, and by how much?" model={<BarModel rows={[{ name: 'Tank A', parts: [{ v: '900 ml', w: 900 }, { v: '1400 ml', w: 1400, tone: 1 }] }, { name: 'Tank B', parts: [{ v: '2130 ml', w: 2130, tone: 2 }, { v: '?', w: 170, gap: true }] }]} />} qs={[w('How much water is in Tank A?', '2300 ml', '2030 ml', '500 ml'), w('How much more is in Tank A?', '170 ml', '270 ml', '1170 ml')]} />),
    s('half', 'Half of it', 'TB 3B p. 74', () => <BarProblem text="A bag of nuts is 600 g. Hui Min uses half of it, then adds the rest to a 1750 g bag. What is the mass of the big bag now?" model={<BarModel rows={[{ parts: [{ v: '300 g', w: 300, label: 'used' }, { v: '300 g', w: 300, tone: 1, label: 'rest' }] }]} total={{ v: '600 g' }} />} qs={[w('How much is left from the small bag?', '300 g', '600 g', '150 g'), w('What is the mass of the big bag now?', '2 kg 50 g', '2 kg 500 g', '2 kg 350 g')]} />),
    s('pour', 'Pour out twice', 'TB 3B p. 75', () => <BarProblem text="A jug has 3 ℓ of juice. 350 ml and then 725 ml are poured out. How much juice is left?" model={<BarModel rows={[{ parts: [{ v: '350 ml', w: 350, tone: 3 }, { v: '725 ml', w: 725, tone: 2 }, { v: '?', w: 1925, label: 'left' }] }]} total={{ v: '3 ℓ' }} />} qs={[w('How much was poured out?', '1075 ml', '375 ml', '1 ℓ 75 ml only'), w('How much is left?', '1 ℓ 925 ml', '1 ℓ 25 ml', '2 ℓ 925 ml')]} />),
    s('share', 'Share what is left', 'TB 3B p. 76', () => <BarProblem text="Mdm Goh has 1200 g of flour. She uses 300 g, then packs the rest equally into 4 bags. What is the mass of each bag?" model={<BarModel rows={[{ parts: [{ v: '300 g', w: 300, tone: 3, label: 'used' }, { v: '?', w: 225 }, { v: '?', w: 225 }, { v: '?', w: 225 }, { v: '?', w: 225 }] }]} total={{ v: '1200 g' }} />} qs={[w('How much flour is packed?', '900 g', '1500 g', '300 g'), w('What is the mass of each bag?', '225 g', '300 g', '375 g')]} />),
    s('ride', 'Distances', 'TB 3B p. 77', () => <BarProblem text="Coach Rosli cycled 36 km on Saturday. On Sunday he cycled a third of that. How much further did he cycle on Saturday?" model={<BarModel rows={[{ name: 'Saturday', parts: [{ v: '12', w: 12 }, { v: '12', w: 12 }, { v: '12', w: 12 }] }, { name: 'Sunday', parts: [{ v: '?', w: 12, tone: 1 }] }]} />} qs={[w('How far on Sunday?', '12 km', '108 km', '33 km'), w('How much further on Saturday?', '24 km', '12 km', '48 km')]} />),
  ]),
  section(C11, 'learnt', 'Length, mass and volume in compound units: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B pp. 78–79', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Change to the same unit, then calculate.' }}
        cards={[
          { head: 'length', body: '1 m = 100 cm · 1 km = 1000 m', visual: eq('2 km 90 m = 2090 m') },
          { head: 'mass', body: '1 kg = 1000 g', visual: eq('4074 g = 4 kg 74 g') },
          { head: 'volume', body: '1 ℓ = 1000 ml', visual: eq('9 ℓ 655 ml = 9655 ml') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B pp. 78–79 · review', () => <Quiz title="review" qs={[{ prompt: '3 m 10 cm = ? cm', visual: eq('3 m 10 cm'), options: [310, 3010, 31], answer: 310 }, { prompt: '6008 m = ?', visual: eq('6008 m'), options: ['6 km 8 m', '6 km 80 m', '60 km 8 m'], answer: '6 km 8 m' }, { prompt: 'Read the scale.', visual: <KgDial grams={2700} maxKg={5} />, options: ['2 kg 700 g', '2 kg 70 g', '3 kg 700 g'], answer: '2 kg 700 g' }, { prompt: '800 g × 2 = ?', visual: eq('800 g × 2'), options: ['1 kg 600 g', '1 kg 60 g', '16 kg'], answer: '1 kg 600 g' }]} />),
  ]),
]

const c11Tries: Deck[] = [
  letsTry(C11, 1, 'mcm', '48', 'Metres and centimetres', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 1', 'TB 3B p. 48', () => <ReadTape cm={145} what="scarf" />)],
    [s('m1', 'skipping rope', 'more', () => <ReadTape cm={208} what="skipping rope" />)]),
  letsTry(C11, 2, 'kmm', '51', 'Kilometres and metres', { scene: 'rail', sprites: ['bus'] },
    [s('a', 'Let’s Try 2', 'TB 3B p. 51', () => <Convert items={[{ v: 310, u: 'm-cm', dir: 'toSmall' }, { v: 974, u: 'm-cm', dir: 'toBig' }, { v: 2090, u: 'km-m', dir: 'toSmall' }, { v: 6008, u: 'km-m', dir: 'toBig' }]} />)],
    [s('m1', 'more', 'more', () => <Convert items={[{ v: 4500, u: 'km-m', dir: 'toBig' }, { v: 1030, u: 'km-m', dir: 'toSmall' }]} />)]),
  letsTry(C11, 3, 'kgg', '54', 'Read the scale', { scene: 'market', sprites: ['melon'] },
    [s('a', 'Let’s Try 3', 'TB 3B p. 54', () => <ReadKg items={[{ g: 1400, what: 'pineapple', sprite: 'melon' }, { g: 3600, what: 'watermelon', sprite: 'melon' }]} />)],
    [s('m1', 'more', 'more', () => <ReadKg items={[{ g: 2300, what: 'bag of oranges', sprite: 'orange' }]} />)]),
  letsTry(C11, 4, 'kgg', '56', 'Kilograms and grams', { scene: 'market', sprites: ['bag'] },
    [s('a', 'Let’s Try 4', 'TB 3B p. 56', () => <Convert items={[{ v: 2150, u: 'kg-g', dir: 'toBig' }, { v: 2700, u: 'kg-g', dir: 'toSmall' }]} />)],
    [s('m1', 'more', 'more', () => <Convert items={[{ v: 1085, u: 'kg-g', dir: 'toBig' }]} />)]),
  letsTry(C11, 5, 'kgg', '58', 'Convert mass', { scene: 'market', sprites: ['bag'] },
    [s('a', 'Let’s Try 5', 'TB 3B p. 58', () => <Convert items={[{ v: 4074, u: 'kg-g', dir: 'toBig' }, { v: 4200, u: 'kg-g', dir: 'toSmall' }, { v: 5128, u: 'kg-g', dir: 'toBig' }]} />)],
    [s('m1', 'more', 'more', () => <Convert items={[{ v: 7006, u: 'kg-g', dir: 'toSmall' }]} />)]),
  letsTry(C11, 6, 'ml', '61', 'Millilitres', { scene: 'kitchen', sprites: ['cup'] },
    [s('a', 'Let’s Try 6', 'TB 3B p. 61', () => <ReadBeaker items={[{ ml: 300, what: 'water' }, { ml: 850, what: 'soup', colour: '#ffb547' }]} />)],
    [s('m1', 'more', 'more', () => <ReadBeaker items={[{ ml: 45, max: 100, major: 10, minor: 5, what: 'milk', colour: '#f2f2f2' }]} />)]),
  letsTry(C11, 7, 'lml', '65', 'Litres and millilitres', { scene: 'kitchen', sprites: ['juice'] },
    [s('a', 'Let’s Try 7', 'TB 3B p. 65', () => <Convert items={[{ v: 3200, u: 'l-ml', dir: 'toBig' }, { v: 2160, u: 'l-ml', dir: 'toSmall' }]} />)],
    [s('m1', 'more', 'more', () => <Convert items={[{ v: 1050, u: 'l-ml', dir: 'toBig' }]} />)]),
  letsTry(C11, 8, 'lml', '67', 'Convert volume', { scene: 'kitchen', sprites: ['juice'] },
    [s('a', 'Let’s Try 8', 'TB 3B p. 67', () => <Convert items={[{ v: 9655, u: 'l-ml', dir: 'toSmall' }, { v: 4750, u: 'l-ml', dir: 'toBig' }]} />)],
    [s('m1', 'more', 'more', () => <Convert items={[{ v: 6020, u: 'l-ml', dir: 'toSmall' }]} />)]),
  letsTry(C11, 9, 'word', '70', 'Word problems', { scene: 'paper', sprites: ['bag'] },
    [
      s('a', 'Let’s Try 9(a)', 'TB 3B p. 70', () => <BarProblem text="A box of books has a mass of 500 g. What is the mass of 3 boxes and an 1800 g bag together?" model={<BarModel rows={[{ parts: [{ v: '500 g', w: 500 }, { v: '500 g', w: 500 }, { v: '500 g', w: 500 }, { v: '1800 g', w: 1800, tone: 1, label: 'bag' }] }]} total={{ v: '?' }} />} qs={[w('What is the total mass?', '3 kg 300 g', '2 kg 300 g', '3 kg 30 g')]} />),
      s('b', 'Let’s Try 9(b)', 'TB 3B p. 70', () => <BarProblem text="A bag of sugar is 800 g. How heavy are 2 bags?" model={<BarModel rows={[{ parts: [{ v: '800 g', w: 800 }, { v: '800 g', w: 800 }] }]} total={{ v: '?' }} />} qs={[w('How heavy are 2 bags?', '1 kg 600 g', '1 kg 60 g', '16 kg')]} />),
    ],
    [s('m1', 'more', 'more', () => <BarProblem text="Nadia ran 1 km 250 m. Wei Jie ran 650 m more. How far did Wei Jie run?" model={<BarModel rows={[{ name: 'Nadia', parts: [{ v: '1250 m', w: 1250 }] }, { name: 'Wei Jie', parts: [{ v: '1250 m', w: 1250, tone: 1 }, { v: '650 m', w: 650, tone: 3 }] }]} />} qs={[w('How far did Wei Jie run?', '1 km 900 m', '1 km 600 m', '600 m')]} />)]),
]

const c11Tools: Deck[] = [
  tool(C11, 'p3-kg', 'Kilogram scale', 'Read in kg and g.', 'kgg', 'market', ['melon'], () => <ReadKg items={[{ g: 3500, what: 'box', sprite: 'bag' }, { g: 1900, what: 'pumpkin', sprite: 'pumpkin' }]} />),
  tool(C11, 'p3-ml', 'Measuring beaker', 'Read in ml.', 'ml', 'kitchen', ['cup'], () => <ReadBeaker items={[{ ml: 450, what: 'water' }, { ml: 35, max: 100, major: 10, minor: 5, what: 'juice', colour: '#ffb547' }]} />),
  tool(C11, 'p3-convert', 'Convert measures', 'km, m, cm, kg, g, ℓ, ml.', 'word', 'paper', ['bag'], () => <Convert items={[{ v: 1450, u: 'km-m', dir: 'toBig' }, { v: 2306, u: 'kg-g', dir: 'toBig' }, { v: 3075, u: 'l-ml', dir: 'toSmall' }, { v: 407, u: 'm-cm', dir: 'toBig' }]} />),
]

// ===========================================================================
// Chapter 12: Area and Perimeter
// ===========================================================================

const L_SHAPE = [...rectCells(2, 3, 1, 1), ...rectCells(2, 1, 3, 3)]
const STEP = [...rectCells(1, 3, 1, 1), ...rectCells(1, 2, 2, 2), ...rectCells(1, 1, 3, 3)]
const HALVES: Parameters<typeof GridFigure>[0]['cells'] = [[1, 1], [2, 1], [1, 2], [2, 2], [3, 1, 'tl'], [3, 2, 'tl'], [1, 3, 'tl'], [2, 3, 'tl']]

const c12: Deck[] = [
  section(C12, 'opener', 'Tiles on a floor, a fence round a garden: how much space, how far round?', { scene: 'garden', sprites: ['tulip', 'brick'] }, [
    s('garden', 'The class garden', 'TB 3B pp. 80–81', () => (
      <Story
        scene="garden"
        cast={[{ who: 'ravi', x: 16 }, { who: 'pip', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Our garden bed is covered with *12* square tiles. That is its *area*.', show: <GridFigure cells={rectCells(4, 3)} cols={4} rows={3} /> },
          { who: 'pip', text: 'The fence goes all the way round. Its length is the *perimeter*: 4 + 3 + 4 + 3 = *14* units.', show: eq('4 + 3 + 4 + 3 = 14') },
          { who: 'ravi', text: 'We will measure area in *square units*, *cm²* and *m²*, and perimeter in *cm* and *m*.', show: row(<>{eq('cm²')}{eq('m²')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C12, 'units', 'Area is the amount of space a flat figure covers. Count the square units.', { scene: 'paper', sprites: ['brick'] }, [
    s('what', 'Area', 'TB 3B p. 82', () => (
      <Teach
        title="Area in square units"
        scene="sky"
        guide={{ who: 'jessie', text: 'Same squares, different shapes, same area!' }}
        cards={[
          { head: '6 square units', body: 'A 3 by 2 rectangle covers 6 squares.', visual: <GridFigure cells={rectCells(3, 2, 1, 1)} cols={5} rows={4} /> },
          { head: '6 square units too', body: 'An L-shape can cover 6 squares as well.', visual: <GridFigure cells={rectCells(1, 4, 1, 0).concat(rectCells(2, 1, 2, 3))} cols={5} rows={4} colour="#78e4f5" /> },
          { head: 'half squares', body: 'Two half squares make one square.', visual: <GridFigure cells={[[1, 1], [2, 1, 'tl'], [1, 2, 'tl']]} cols={4} rows={4} colour="#b7e86a" /> },
        ]}
      />
    )),
    s('count', 'Count the squares', 'TB 3B pp. 83–84', () => <AreaPerim ask="area" figures={[{ name: 'A', cells: L_SHAPE, cols: 6, rows: 5 }, { name: 'B', cells: STEP, cols: 5, rows: 5, colour: '#78e4f5' }, { name: 'C', cells: HALVES, cols: 5, rows: 5, colour: '#b7e86a' }]} />),
  ]),
  section(C12, 'cm2', 'A square with sides of 1 cm has an area of 1 square centimetre, 1 cm².', { scene: 'paper', sprites: ['sticker'] }, [
    s('what', 'Square centimetres', 'TB 3B p. 85', () => (
      <Teach
        title="1 cm²"
        scene="sky"
        guide={{ who: 'bolt', text: 'About the size of a fingernail.' }}
        cards={[
          { head: '1 cm²', body: 'A 1 cm by 1 cm square.', visual: <GridFigure cells={[[0, 0]]} cols={1} rows={1} size={0.8} /> },
          { head: 'read it', body: '8 cm² is read as “8 square centimetres”.', visual: <GridFigure cells={rectCells(4, 2)} cols={4} rows={2} unit="1 cm by 1 cm" /> },
        ]}
      />
    )),
    s('count', 'Area in cm²', 'TB 3B p. 85', () => <AreaPerim ask="area" unit="cm" figures={[{ name: 'P', cells: rectCells(5, 2, 1, 1), cols: 7, rows: 4 }, { name: 'Q', cells: L_SHAPE, cols: 6, rows: 5, colour: '#a565f0' }]} />),
  ]),
  section(C12, 'm2', 'Bigger areas, like floors and fields, are measured in square metres, m².', { scene: 'field', sprites: ['soccer'] }, [
    s('what', 'Square metres', 'TB 3B p. 86', () => (
      <Teach
        title="1 m²"
        scene="sky"
        guide={{ who: 'pip', text: 'Four children can stand on 1 m²!' }}
        cards={[
          { head: '1 m²', body: 'A square with sides of 1 m.', visual: eq('1 m × 1 m') },
          { head: 'which unit?', body: 'A sticker in cm². A classroom floor in m².', visual: row(<><Sprite name="sticker" size={2.6} /><Sprite name="desk" size={3.4} /></>) },
        ]}
      />
    )),
    s('which', 'cm² or m²?', 'TB 3B p. 87', () => <AskAbout tag="choose a unit" scene="field" visual={row(<><Sprite name="book" size={3} /><Sprite name="soccer" size={3} /></>)} qs={[w('The area of a book cover is about 600 …', 'cm²', 'm²'), w('The area of a basketball court is about 400 …', 'm²', 'cm²'), w('The area of a sticker is about 6 …', 'cm²', 'm²')]} />),
    s('count', 'Area in m²', 'TB 3B p. 87', () => <AreaPerim ask="area" unit="m" figures={[{ name: 'R', cells: rectCells(6, 3, 1, 1), cols: 8, rows: 5, colour: '#b7e86a' }]} />),
  ]),
  section(C12, 'pcm', 'Perimeter is the total length round a figure. Add all the sides.', { scene: 'paper', sprites: ['pencil'] }, [
    s('what', 'Perimeter', 'TB 3B p. 88', () => (
      <Teach
        title="Perimeter"
        scene="sky"
        guide={{ who: 'jessie', text: 'Walk all the way round and count.' }}
        cards={[
          { head: 'go round', body: 'Start at a corner. Count every side until you are back.', visual: <GridFigure cells={rectCells(4, 2, 1, 1)} cols={6} rows={4} /> },
          { head: 'add the sides', body: '4 + 2 + 4 + 2 = 12 cm', visual: eq('12 cm') },
        ]}
      />
    )),
    s('grid', 'Perimeter on a grid', 'TB 3B pp. 89–90', () => <AreaPerim ask="perimeter" unit="cm" figures={[{ name: 'A', cells: rectCells(4, 2, 1, 1), cols: 6, rows: 4 }, { name: 'B', cells: L_SHAPE, cols: 6, rows: 5, colour: '#78e4f5' }, { name: 'C', cells: STEP, cols: 5, rows: 5, colour: '#a565f0' }]} />, ['An L-shape and a rectangle can have the same perimeter.']),
    s('sides', 'Add the sides', 'TB 3B p. 90', () => <AskAbout tag="perimeter" scene="paper" visual={<svg viewBox="0 0 220 150" width="260"><polygon points="20,130 200,130 160,20 60,20" fill="#ffd9a0" stroke="#1d2238" strokeWidth="3" /><text x="110" y="148" textAnchor="middle" fontWeight="800">9 cm</text><text x="110" y="14" textAnchor="middle" fontWeight="800">5 cm</text><text x="20" y="74" fontWeight="800">6 cm</text><text x="184" y="74" fontWeight="800">6 cm</text></svg>} qs={[w('What is the perimeter of the figure?', '26 cm', '20 cm', '27 cm')]} />),
  ]),
  section(C12, 'pm', 'Measure longer perimeters in metres: a garden, a field, a room.', { scene: 'field', sprites: ['tree'] }, [
    s('field', 'Round the field', 'TB 3B p. 91', () => <AskAbout tag="perimeter" scene="field" intro="A field is 7 m long and 5 m wide." visual={<RectAPPic l={7} b={5} unit="m" />} qs={[w('What is the perimeter of the field?', '24 m', '12 m', '35 m'), w('A fence goes round twice. How much fencing?', '48 m', '24 m', '70 m')]} />),
    s('grid', 'Perimeter in m', 'TB 3B p. 92', () => <AreaPerim ask="perimeter" unit="m" figures={[{ name: 'D', cells: [...rectCells(5, 2, 1, 1), ...rectCells(2, 2, 1, 3)], cols: 7, rows: 6, colour: '#b7e86a' }]} />),
  ]),
  section(C12, 'rect', 'Area of a rectangle = length × breadth. Perimeter = the sum of all four sides.', { scene: 'paper', sprites: ['book'] }, [
    s('area', 'Area by multiplying', 'TB 3B p. 93', () => (
      <Teach
        title="Area = length × breadth"
        scene="sky"
        guide={{ who: 'bolt', text: 'Rows times columns: no need to count one by one.' }}
        cards={[
          { head: '5 rows of 4', body: '4 × 5 = 20 squares', visual: <GridFigure cells={rectCells(4, 5)} cols={4} rows={5} size={0.7} /> },
          { head: 'a square', body: '5 cm × 5 cm = 25 cm²', visual: eq('5 × 5 = 25') },
          { head: 'perimeter', body: '5 + 5 + 5 + 5 = 20 cm, or 4 × 5', visual: eq('4 × 5 = 20') },
        ]}
      />
    )),
    s('find', 'Find area and perimeter', 'TB 3B pp. 94–95', () => <RectAP items={[{ l: 5, b: 5, unit: 'cm' }, { l: 8, b: 2, unit: 'm' }]} />),
    s('same', 'Same area, different perimeter', 'TB 3B p. 96', () => <RectAP items={[{ l: 6, b: 6, unit: 'cm', what: 'the square' }, { l: 9, b: 4, unit: 'cm', what: 'the rectangle' }]} />, ['Both have area 36 cm². Their perimeters are 24 cm and 26 cm.']),
    s('builder', 'Build a figure', 'TB 3B p. 97', () => <AreaBuilder />, ['Make a figure with area 8 square units. What is the smallest perimeter you can make?']),
  ]),
  section(C12, 'around', 'Area and perimeter of things you can put your hands on: a bookmark, a classroom floor, a flat, a hall.', { scene: 'class', sprites: ['coin'] }, [
    s('note', 'A bookmark and a coaster', 'TB 3B p. 98', () => <RectAP items={[{ l: 13, b: 6, unit: 'cm', what: 'the bookmark' }, { l: 10, b: 10, unit: 'cm', what: 'the square coaster' }]} />, ['Measure a book cover, your desk or a tile and work out its area.']),
    s('flat', 'How big is the flat?', 'TB 3B p. 98', () => (
      <PlanAsk
        plan={FLAT_PLAN}
        title="Blk 101 Mango Road, #05-12"
        kicker="floor plan · 12 m by 8 m"
        caption="An estate agent puts the length and the breadth on every plan."
        intro="A plan is drawn to scale, so you can work the sizes out."
        tag="mathematics around us"
        qs={[
          { ...w('What is the area of the whole flat?', '96 m²', '20 m²', '40 m²') },
          { ...w('What is the perimeter of the whole flat?', '40 m', '96 m', '20 m') },
          { ...w('The living room is 6 m by 4 m. Its area is …', '24 m²', '10 m²', '20 m²'), trace: ['AB', 'DA'] },
          { ...w('Skirting board goes all the way round the living room. How many metres?', '20 m', '24 m', '10 m') },
          { ...w('Which is bigger: a 6 m by 4 m living room, or a 5 m by 5 m one?', 'the 5 m by 5 m one', 'the 6 m by 4 m one', 'they are the same'),
          },
        ]}
      />
    ), ['Same perimeter, different area: 6 × 4 = 24 and 5 × 5 = 25, but both have a perimeter of 20 m.']),
    s('classroom', 'Tiles on the classroom floor', 'TB 3B p. 98', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The caretaker's note about re-tiling the Primary 3 rooms."
        visual={
          <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            <InfoSign
              title="Re-tiling Level 3"
              sub="caretaker's note"
              tone="brown"
              rows={[
                { label: 'classroom length', value: '9 m' },
                { label: 'classroom breadth', value: '7 m' },
                { label: 'tile size', value: '1 m by 1 m' },
                { label: 'rooms to do', value: '2' },
              ]}
              note="spare tiles in the store room"
              posts={false}
            />
            <Snap title="Level 3 block" kicker="floor plan" width={20}>
              <FloorPlan {...SCHOOL_PLAN} />
            </Snap>
          </div>
        }
        qs={[
          w('How many tiles does one classroom need?', 63, 56, 72),
          w('What is the perimeter of one classroom?', '32 m', '63 m', '16 m'),
          w('How many tiles for both classrooms?', 126, 116, 130),
          w('Skirting goes round both rooms. How many metres?', '64 m', '32 m', '126 m'),
          w('A 10 m by 7 m art room needs how many more tiles than a classroom?', 7, 9, 3),
        ]}
      />
    )),
    s('hall', 'The hall and the court', 'TB 3B p. 98', () => (
      <AskAbout
        tag="mathematics around us"
        scene="field"
        intro="Two rectangles marked out at school."
        visual={
          <DataBoard
            title="Measured with the long tape"
            sub="Thursday, by the PE teacher"
            head={['place', 'length', 'breadth']}
            rows={[
              ['school hall', '25 m', '16 m'],
              ['basketball court', '20 m', '12 m'],
              ['sandpit', '6 m', '4 m'],
            ]}
            foot="all of them are rectangles"
          />
        }
        qs={[
          w('What is the area of the hall?', '400 m²', '41 m²', '82 m²'),
          w('What is the perimeter of the basketball court?', '64 m', '240 m', '32 m'),
          w('How much bigger is the hall than the court, in area?', '160 m²', '140 m²', '180 m²'),
          w('The sandpit is edged with wood. How many metres of wood?', '20 m', '24 m', '10 m'),
          w('How many sandpits would fit inside the court, by area?', 10, 8, 12),
        ]}
      />
    ), ['Area is covered space, perimeter is the walk round the edge. Ask which one each question wants.']),
  ]),
  section(C12, 'think', 'Two 2 m square mats side by side: what happens to area and perimeter?', { scene: 'class', sprites: ['cushion'] }, [
    s('rugs', 'Thinking aloud', 'TB 3B p. 99', () => <ClaimVote prompt={<>Two square play mats with sides of 2 m are put side by side. <b>Is the new perimeter 2 × 8 m = 16 m?</b></>} visual={<GridFigure cells={rectCells(4, 2)} cols={4} rows={2} unit="1 m by 1 m" />} claims={[{ who: 'pip', text: 'Yes: 8 m + 8 m.', right: false }, { who: 'ravi', text: 'No: the sides that touch are inside now. It is 4 + 2 + 4 + 2 = 12 m.', right: true }]} why="The area doubles to 8 m², but the perimeter is 12 m: the two touching sides are no longer on the outside." />),
    s('heart', 'Estimate an area', 'TB 3B p. 99', () => <AskAbout tag="estimate" scene="paper" intro="Count the whole squares, then put part squares together." visual={<GridFigure cells={[[1, 0, 'br'], [2, 0], [4, 0], [5, 0, 'bl'], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [4, 3], [3, 4]]} cols={7} rows={5} colour="#ff8cb6" />} qs={[w('About how many square units does the heart cover?', 'about 19', 'about 10', 'about 35')]} />),
  ]),
  section(C12, 'learnt', 'Area and perimeter: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B pp. 100–101', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Area is inside. Perimeter is round the edge.' }}
        cards={[
          { head: 'area', body: 'in square units, cm² or m²', visual: <GridFigure cells={rectCells(3, 2)} cols={3} rows={2} size={0.7} /> },
          { head: 'rectangle', body: 'area = length × breadth', visual: eq('8 m × 2 m = 16 m²') },
          { head: 'perimeter', body: 'add all the sides', visual: eq('8 + 2 + 8 + 2 = 20 m') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B pp. 100–101 · review', () => <Quiz title="review" qs={[{ prompt: 'Area of a 7 cm by 3 cm rectangle?', visual: <GridFigure cells={rectCells(7, 3)} cols={7} rows={3} size={0.6} />, options: ['21 cm²', '20 cm²', '10 cm²'], answer: '21 cm²' }, { prompt: 'Perimeter of a square with 9 m sides?', visual: eq('9 m'), options: ['36 m', '81 m', '18 m'], answer: '36 m' }, { prompt: 'Which unit for the area of a field?', visual: <Sprite name="soccer" size={4} />, options: ['m²', 'cm²', 'm'], answer: 'm²' }]} />),
  ]),
]

/** A plain labelled rectangle picture (no questions). */
function RectAPPic({ l, b, unit }: { l: number; b: number; unit: string }) {
  const k = 18 / Math.max(l, b)
  return (
    <div className="lx-rectap">
      <div className="lx-rectap-box" style={{ width: `${l * k}em`, height: `${b * k}em` }}>
        <span className="is-top">
          {l} {unit}
        </span>
        <span className="is-side">
          {b} {unit}
        </span>
      </div>
    </div>
  )
}

const c12Tries: Deck[] = [
  letsTry(C12, 1, 'units', '84', 'Area in square units', { scene: 'paper', sprites: ['brick'] },
    [s('a', 'Let’s Try 1', 'TB 3B p. 84', () => <AreaPerim ask="area" figures={[{ name: 'A', cells: rectCells(4, 2, 1, 1), cols: 6, rows: 4 }, { name: 'B', cells: L_SHAPE, cols: 6, rows: 5, colour: '#78e4f5' }, { name: 'C', cells: HALVES, cols: 5, rows: 5, colour: '#b7e86a' }]} />)],
    [s('m1', 'more', 'more', () => <AreaPerim ask="area" figures={[{ name: 'D', cells: [...rectCells(3, 3, 1, 1), [4, 2, 'tl'], [4, 3, 'tl']], cols: 6, rows: 5 }]} />)]),
  letsTry(C12, 2, 'm2', '87', 'cm² and m²', { scene: 'paper', sprites: ['brick'] },
    [s('a', 'Let’s Try 2', 'TB 3B p. 87', () => <AreaPerim ask="area" unit="cm" figures={[{ name: 'E', cells: rectCells(3, 4, 1, 0), cols: 5, rows: 5 }, { name: 'F', cells: STEP, cols: 5, rows: 5, colour: '#a565f0' }]} />)],
    [s('m1', 'floor', 'more', () => <AreaPerim ask="area" unit="m" figures={[{ name: 'G', cells: [...rectCells(4, 2, 1, 1), ...rectCells(2, 2, 3, 3)], cols: 6, rows: 6, colour: '#b7e86a' }]} />)]),
  letsTry(C12, 3, 'pm', '92', 'Perimeter', { scene: 'field', sprites: ['tree'] },
    [s('a', 'Let’s Try 3', 'TB 3B p. 92', () => <AreaPerim ask="perimeter" unit="cm" figures={[{ name: 'H', cells: rectCells(5, 1, 1, 2), cols: 7, rows: 5 }, { name: 'J', cells: L_SHAPE, cols: 6, rows: 5, colour: '#78e4f5' }]} />)],
    [s('m1', 'more', 'more', () => <AreaPerim ask="both" unit="m" figures={[{ name: 'K', cells: rectCells(3, 3, 1, 1), cols: 5, rows: 5 }]} />)]),
  letsTry(C12, 4, 'rect', '97', 'Squares and rectangles', { scene: 'paper', sprites: ['book'] },
    [s('a', 'Let’s Try 4', 'TB 3B p. 97', () => <RectAP items={[{ l: 7, b: 5, unit: 'm', what: 'the field' }, { l: 10, b: 10, unit: 'cm', what: 'the coaster' }, { l: 12, b: 3, unit: 'cm', what: 'the bookmark' }]} />)],
    [s('m1', 'more', 'more', () => <RectAP items={[{ l: 4, b: 4, unit: 'm', what: 'the room' }]} />)]),
]

const c12Tools: Deck[] = [
  tool(C12, 'p3-area', 'Area and perimeter builder', 'Tap squares; watch both change.', 'rect', 'paper', ['brick'], () => <AreaBuilder />),
  tool(C12, 'p3-rectap', 'Rectangles: area and perimeter', 'length × breadth, and round the edge.', 'rect', 'paper', ['book'], () => <RectAP items={[{ l: 6, b: 4, unit: 'cm' }, { l: 9, b: 9, unit: 'm' }]} />),
]

// ===========================================================================
// Chapter 13: Time
// ===========================================================================

const c13: Deck[] = [
  section(C13, 'opener', 'A sports day timetable: seconds for races, a 24-hour clock for the programme.', { scene: 'field', sprites: ['trophy', 'whistle'] }, [
    s('sports', 'Sports day', 'TB 3B pp. 102–103', () => (
      <Story
        scene="field"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I ran 50 m in *9 seconds*! Short times are measured in seconds.', show: <ClockSec h={0} m={0} s={9} size={9} /> },
          { who: 'bolt', text: 'The programme says the relay starts at *14 30*. That is the *24-hour clock* for 2:30 pm.', show: <div className="lx-digital"><span>14 30</span></div> },
          { who: 'jessie', text: 'It ends at *15 15*. How long does it last? We will find durations too.', show: <TimeLine start={m(14, 30)} end={m(15, 15)} /> },
        ]}
      />
    )),
  ], 10),
  section(C13, 'sec', '60 seconds make 1 minute. The thin, fast hand is the second hand.', { scene: 'field', sprites: ['whistle'] }, [
    s('recap', 'Hours and minutes', 'TB 3B p. 104', () => <AskAbout tag="time" scene="class" visual={eq('1 h = 60 min')} qs={[w('1 h 35 min = ? min', '95 min', '135 min', '85 min'), w('112 min = ?', '1 h 52 min', '1 h 12 min', '11 h 2 min'), w('How long from 4:15 to 6:00?', '1 h 45 min', '2 h 15 min', '1 h 15 min')]} />),
    s('what', 'Seconds', 'TB 3B p. 104', () => (
      <Teach
        title="Seconds"
        scene="sky"
        guide={{ who: 'pip', text: 'Say “one thousand and one” for about one second.' }}
        cards={[
          { head: 'second hand', body: 'It goes round once every minute.', visual: <ClockSec h={3} m={0} s={20} size={8} /> },
          { head: '60 s = 1 min', body: 'We write s for seconds.', visual: eq('60 s = 1 min') },
        ]}
      />
    )),
    s('stopwatch', 'Time it', 'TB 3B p. 105', () => <Stopwatch />),
    s('which', 'Seconds, minutes or hours?', 'TB 3B p. 105', () => <AskAbout tag="time" scene="field" visual={<Sprite name="whistle" size={4} />} qs={[w('Brushing your teeth takes about 2 …', 'minutes', 'seconds', 'hours'), w('A sneeze takes about 1 …', 'second', 'minute', 'hour'), w('A school day lasts about 6 …', 'hours', 'minutes', 'seconds')]} />),
  ]),
  section(C13, 'h24', 'The 24-hour clock counts the hours from midnight, 00 00, to 23 59.', { scene: 'night', sprites: ['star'] }, [
    s('what', 'The 24-hour clock', 'TB 3B p. 106', () => (
      <Teach
        title="24-hour clock"
        scene="sky"
        guide={{ who: 'bolt', text: 'No am or pm needed!' }}
        cards={[
          { head: 'morning', body: '8:00 am is 08 00, read “zero eight hundred hours”.', visual: <div className="lx-digital"><span>08 00</span></div> },
          { head: 'afternoon', body: '2:30 pm: add 12 to the hour. 14 30.', visual: <div className="lx-digital"><span>14 30</span></div> },
          { head: 'night', body: '10:15 pm is 22 15.', visual: <div className="lx-digital"><span>22 15</span></div> },
          { head: 'midnight', body: '12:00 am is 00 00.', visual: <div className="lx-digital"><span>00 00</span></div> },
        ]}
      />
    )),
    s('to24', 'Change to the 24-hour clock', 'TB 3B p. 106', () => <Clock24 items={[{ h: 7, m: 50, to: '24' }, { h: 16, m: 5, to: '24' }, { h: 0, m: 0, to: '24' }, { h: 12, m: 30, to: '24' }]} />),
    s('to12', 'Change to the 12-hour clock', 'TB 3B p. 107', () => <Clock24 items={[{ h: 8, m: 45, to: '12' }, { h: 22, m: 50, to: '12' }, { h: 13, m: 5, to: '12' }]} />),
  ]),
  section(C13, 'dur', 'Find the finishing time, the starting time or the duration with a timeline.', { scene: 'class', sprites: ['book'] }, [
    s('end', 'Finishing time', 'TB 3B p. 108', () => <TimeProblem items={[{ text: 'A lesson starts at 11 25 and lasts 45 min. When does it end?', start: [11, 25], mins: 45, find: 'end' }]} />, ['11 25 → 12 00 is 35 min. 10 more min: 12 10.']),
    s('start', 'Starting time', 'TB 3B p. 109', () => <TimeProblem items={[{ text: 'Rui En baked for 1 h 10 min and then decorated for 55 min. She finished at 15 45. When did she start?', start: [13, 40], mins: 125, find: 'start' }]} />, ['Count back from the finishing time.']),
    s('duration', 'Duration', 'TB 3B p. 110', () => <TimeProblem items={[{ text: 'A concert runs from 10 35 to 13 10. How long is it?', start: [10, 35], mins: m(13, 10) - m(10, 35), find: 'duration' }, { text: 'A party runs from 19 30 to 23 15. How long is it?', start: [19, 30], mins: m(23, 15) - m(19, 30), find: 'duration' }]} />),
  ]),
  section(C13, 'around', 'The 24-hour clock lives on boards: a station, an airport, a cinema and a swimming pool.', { scene: 'rail', sprites: ['tram'] }, [
    s('station', 'The departure board', 'TB 3B p. 111', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="Every time on this board is written the 24-hour way."
        visual={
          <DepartureBoard
            title="Riverside · departures"
            now="19 08"
            cols={['to', 'departs', 'platform']}
            rows={[
              ['Nutmeg Rise', '19 25', '1'],
              ['Pandan Park', '20 40', '2'],
              ['Hill Garden', '21 55', '1'],
              ['Nutmeg Rise', '23 15', '2 last'],
            ]}
            foot="sunset today 19 08 · last train 23 15"
          />
        }
        qs={[
          w('What is 23 15 in the 12-hour clock?', '11:15 pm', '11:15 am', '3:15 pm'),
          w('What is 19 25 in the 12-hour clock?', '7:25 pm', '9:25 pm', '7:25 am'),
          w('How long is it from now (19 08) to the last train?', '4 h 7 min', '4 h 53 min', '3 h 7 min'),
          w('How long between the 20 40 train and the 21 55 train?', '1 h 15 min', '1 h 25 min', '1 h 5 min'),
          w('You arrive at 20 50. How long until the next train?', '1 h 5 min', '55 min', '1 h 15 min'),
        ]}
      />
    ), ['Where do you see the 24-hour clock? Stations, airports, bus stops, hospital appointment cards.']),
    s('cinema', 'Show times', 'TB 3B p. 111', () => (
      <AskAbout
        tag="mathematics around us"
        scene="night"
        intro="The cinema prints its times the 24-hour way so there is no mixing up morning and evening."
        visual={
          <DataBoard
            title="Riverside Cinema · today"
            sub="screen 2"
            head={['film', 'starts', 'runs for', 'ends']}
            rows={[
              ['Sea Dragons', '13 30', '1 h 50 min', '15 20'],
              ['Kite Runner', '16 05', '2 h 10 min', '?'],
              ['Night Market', '19 40', '1 h 35 min', '?'],
            ]}
            foot="please be seated 10 minutes before the start"
          />
        }
        qs={[
          w('When does Kite Runner end?', '18 15', '18 05', '17 15'),
          w('When does Night Market end?', '21 15', '21 25', '20 15'),
          w('How long is the gap between the end of Sea Dragons and the start of Kite Runner?', '45 min', '35 min', '1 h 5 min'),
          w('Be seated 10 min early for Night Market: when should you sit down?', '19 30', '19 50', '19 35'),
          w('What is 19 40 in the 12-hour clock?', '7:40 pm', '9:40 pm', '7:40 am'),
        ]}
      />
    )),
    s('pool', 'Opening hours at the pool', 'TB 3B p. 111', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The notice on the gate of the swimming complex."
        visual={
          <InfoSign
            title="Rise Swimming Complex"
            sub="opening hours"
            tone="blue"
            rows={[
              { label: 'Monday to Friday', value: '06 30 – 21 30' },
              { label: 'Saturday and Sunday', value: '08 00 – 22 00' },
              { label: 'lane swimming only', value: '06 30 – 08 00' },
              { label: 'pool cleaning (closed)', value: '12 00 – 13 00' },
            ]}
            note="last entry 30 minutes before closing"
          />
        }
        qs={[
          w('How long is the pool open on a Monday, before taking cleaning off?', '15 h', '14 h', '16 h'),
          w('Cleaning closes it for an hour. How long is it really open on a Monday?', '14 h', '15 h', '13 h'),
          w('How long is lane swimming in the morning?', '1 h 30 min', '2 h', '1 h'),
          w('What is the last entry time on a Saturday?', '21 30', '22 00', '21 00'),
          w('What is 21 30 in the 12-hour clock?', '9:30 pm', '11:30 pm', '9:30 am'),
        ]}
      />
    ), ['Durations that cross noon are easier if you jump to 12 00 first, then carry on.']),
  ]),
  section(C13, 'think', 'Late night: a show that crosses midnight.', { scene: 'night', sprites: ['star'] }, [
    s('midnight', 'Thinking aloud', 'TB 3B p. 112', () => <TimeProblem items={[{ text: 'A movie starts at 22 05. Ads run for 30 min, then the movie lasts 2 h 15 min. When does it end?', start: [22, 5], mins: 30 + 135, find: 'end' }, { text: 'Mr Rahman’s flight left at 21 40 after a 40 min check-in and a 1 h 35 min wait. When did he arrive at the airport?', start: [19, 25], mins: 135, find: 'start' }]} />, ['After 23 59 comes 00 00 of the next day.']),
    s('vote', 'Who is right?', 'TB 3B p. 112', () => <ClaimVote prompt={<>From <b>18 50</b> to <b>19 20</b> — how long?</>} visual={<TimeLine start={m(18, 50)} end={m(19, 20)} />} claims={[{ who: 'pip', text: '19 20 − 18 50 = 70 min.', right: false }, { who: 'jessie', text: '10 min to 19 00, then 20 min: 30 min.', right: true }]} why="Time is not counted in hundreds: there are 60 minutes in an hour, so jump to the hour first." />),
  ]),
  section(C13, 'learnt', 'Seconds, the 24-hour clock and durations: a review.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 3B p. 113', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Jump to the next hour first.' }}
        cards={[
          { head: 'seconds', body: '60 s = 1 min', visual: <ClockSec h={10} m={10} s={45} size={7} /> },
          { head: '24-hour clock', body: '4:05 pm = 16 05 · 12:00 am = 00 00', visual: eq('16 05') },
          { head: 'duration', body: '10 35 to 13 10 is 2 h 35 min.', visual: <TimeLine start={m(10, 35)} end={m(13, 10)} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 3B p. 113 · review', () => <Quiz title="review" qs={[{ prompt: '3 min = ? s', visual: eq('1 min = 60 s'), options: [180, 300, 120], answer: 180 }, { prompt: '9:20 pm in the 24-hour clock?', visual: eq('9:20 pm'), options: ['21 20', '09 20', '19 20'], answer: '21 20' }, { prompt: '15 40 + 1 h 30 min = ?', visual: eq(t24(15, 40)), options: ['17 10', '16 70', '17 00'], answer: '17 10' }]} />),
  ]),
]

const c13Tries: Deck[] = [
  letsTry(C13, 1, 'h24', '107', '24-hour clock', { scene: 'night', sprites: ['star'] },
    [s('a', 'Let’s Try 1(a)', 'TB 3B p. 107', () => <Clock24 items={[{ h: 7, m: 50, to: '24' }, { h: 16, m: 5, to: '24' }]} />), s('b', 'Let’s Try 1(b)', 'TB 3B p. 107', () => <Clock24 items={[{ h: 8, m: 45, to: '12' }, { h: 22, m: 50, to: '12' }, { h: 0, m: 0, to: '12' }]} />)],
    [s('m1', 'more', 'more', () => <Clock24 items={[{ h: 18, m: 35, to: '12' }, { h: 11, m: 5, to: '24' }]} />)]),
  letsTry(C13, 2, 'dur', '110', 'Start, finish, duration', { scene: 'class', sprites: ['book'] },
    [s('a', 'Let’s Try 2', 'TB 3B p. 110', () => <TimeProblem items={[{ text: 'A swim class starts at 10 35 and ends at 13 10. How long is it?', start: [10, 35], mins: 155, find: 'duration' }, { text: 'Zara reads from 19 30 to 23 15 on a holiday. How long does she read?', start: [19, 30], mins: 225, find: 'duration' }, { text: 'A play starts at 18 50 and lasts 30 min. When does it end?', start: [18, 50], mins: 30, find: 'end' }]} />)],
    [s('m1', 'more', 'more', () => <TimeProblem items={[{ text: 'A bus ride takes 1 h 25 min and arrives at 09 10. When did it leave?', start: [7, 45], mins: 85, find: 'start' }]} />)]),
]

const c13Tools: Deck[] = [
  tool(C13, 'p3-stopwatch', 'Stopwatch', 'Time it in seconds.', 'sec', 'field', ['whistle'], () => <Stopwatch />),
  tool(C13, 'p3-24h', '24-hour clock', '12-hour and 24-hour times.', 'h24', 'night', ['star'], () => <Clock24 items={[{ h: 6, m: 15, to: '24' }, { h: 13, m: 45, to: '12' }, { h: 21, m: 0, to: '24' }, { h: 23, m: 59, to: '12' }]} />),
]

export const P3_DECKS_B2: Deck[] = [...c11, ...c11Tries, ...c11Tools, ...c12, ...c12Tries, ...c12Tools, ...c13, ...c13Tries, ...c13Tools]
