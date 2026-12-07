import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { PicGraph, Table } from './teach-vis'
import { Container, Solid } from './p2'
import { ShapeSvg } from './shapes'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, LitreJug, Pattern, Tally } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 2B, chapters 12 to 14, as comic strips: volume,
 * picture graphs and tally charts, and shapes and patterns.
 */

const R = '#e8423f'
const G = '#2f8a42'

const SNACKS: [string, number][] = [['bun', 6], ['tart', 4], ['donut', 8]]

/** A tally chart: each row's tally marks and how many. */
const TallyRows = ({ rows }: { rows: [string, number][] }) => (
  <Table head={['fruit', 'tally', 'number']} rows={rows.map(([k, n]) => [k, <Tally key={k} n={n} size={0.8} />, String(n)])} />
)

const Tri = () => <ShapeSvg kind="triangle" size={3} colour={R} />
const Cir = () => <ShapeSvg kind="circle" size={3} />
const Sq = () => <ShapeSvg kind="square" size={3} colour={G} />

export const TEACH_2B2: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 12: volume
  'tb2b-c12-volume': [
    learn('v-what', 'What is volume?', [
      ['kai', '*Volume* is how much liquid a container holds.', <Container key="a" v={{ name: 'jug', shape: 'flask', fill: 0.7 }} size={6} />, null, { top: true }],
      ['jessie', 'Pour each into same-sized cups and count.', <Row key="b" gap={0.6}><Container v={{ name: 'vase · 4 cups', shape: 'vase', fill: 0.8 }} size={5} /><Container v={{ name: 'teapot · 6 cups', shape: 'teapot', fill: 0.8 }} size={5} /></Row>, null, { top: true, left: true, wide: true }],
      ['pip', 'The teapot holds *2 cups more*.', <Eq key="c">6 − 4 = 2</Eq>],
    ], { intro: 'Compare volumes by pouring into *same-sized* cups.' }),
    oops('v-wo', 'Taller does not mean more', [
      ['bolt', 'The vase is taller, so it holds more!', <Row key="a" gap={0.6}><Container v={{ name: 'tall vase', shape: 'vase', fill: 0.9 }} size={6} /><Container v={{ name: 'wide barrel', shape: 'barrel', fill: 0.9 }} size={5} /></Row>, 'wrong', { wide: true }],
      ['pip', 'Pour and count: the barrel holds more.', <Row key="b" gap={0.6}><Stack gap={0.2}><Cap>vase</Cap><Eq>5 cups</Eq></Stack><Stack gap={0.2}><Cap>barrel</Cap><Eq>9 cups</Eq></Stack></Row>, 'right', { left: true }],
    ], { intro: 'Do not guess from the shape. *Pour and count*.' }),
    quiz('v-chk', [
      ['A bottle fills 7 cups. A jug fills 4 cups. Which holds more?', ['the bottle', 'the jug'], 0, '7 cups or 4 cups?'],
      ['How many more cups does the bottle hold?', ['3', '11', '4'], 0, '7 − 4.'],
    ]),
  ],
  'tb2b-c12-litres': [
    learn('l-what', 'Litres', [
      ['kai', 'We measure volume in *litres (ℓ)*.', <LitreJug key="a" l={1} max={2} name="1 ℓ" />, null, { top: true }],
      ['jessie', 'Read the mark at the *top of the water*.', <LitreJug key="b" l={3} max={5} />, null, { top: true, left: true }],
      ['pip', 'It shows *3 ℓ*.', <Eq key="c" size={1.2}>3 ℓ</Eq>],
    ], { intro: 'A big carton of milk holds about *1 litre*.' }),
    oops('l-wo', 'Read at the top of the water', [
      ['bolt', 'The jug says 5 ℓ at the top!', <Scrawl key="a" note="that is the jug’s size">5 ℓ</Scrawl>, 'wrong'],
      ['pip', 'The water comes up to *2 ℓ*.', <LitreJug key="b" l={2} max={5} />, 'right', { left: true }],
    ], { intro: 'Read the mark at the *top of the liquid*, at eye level.' }),
    quiz('l-chk', [
      ['How much water is in the jug?', ['4 ℓ', '3 ℓ', '5 ℓ'], 0, 'Read the top of the water.', <LitreJug key="a" l={4} max={5} />],
      ['How much water is in the jug?', ['2 ℓ', '1 ℓ', '3 ℓ'], 1, 'Read the top of the water.', <LitreJug key="b" l={1} max={5} />],
    ]),
  ],
  'tb2b-c12-compare': [
    learn('vc-how', 'Comparing volumes in litres', [
      ['kai', 'Which holds more?', <Row key="a" gap={0.6}><LitreJug l={4} max={5} name="A" /><LitreJug l={2} max={5} name="B" colour="#ffc98a" /></Row>, null, { top: true, wide: true }],
      ['pip', 'A, by 4 − 2 = *2 ℓ*.', <Eq key="b">4 ℓ − 2 ℓ = 2 ℓ</Eq>, null, { left: true }],
    ], { intro: 'In litres, just *compare the numbers*.' }),
    quiz('vc-chk', [
      ['Which is more?', ['12 ℓ', '8 ℓ'], 0, 'Compare the numbers.'],
      ['Order from the least: 9 ℓ, 3 ℓ, 6 ℓ', ['3 ℓ, 6 ℓ, 9 ℓ', '9 ℓ, 6 ℓ, 3 ℓ'], 0, 'Least first.'],
    ]),
  ],
  'tb2b-c12-wordas': [
    example('vs-wk', 'Volume: add and subtract', 'A tank had 245 ℓ of water. Isaac added 38 ℓ. Then 120 ℓ was used. How much water is in the tank now?', [
      ['kai', 'Added: 245 + 38 = 283.', <Eq key="a">245 ℓ + 38 ℓ = 283 ℓ</Eq>, null, { top: true }],
      ['bolt', 'Used: 283 − 120 = 163.', <BarBox key="b" rows={[{ parts: [{ v: 120, label: '120 ℓ', tone: 1 }, { v: 163, label: '?', tone: 3 }] }]} total={{ v: '283 ℓ' }} />, null, { top: true, left: true, wide: true }],
    ], { payoff: <span>There are <b>163 ℓ</b> of water now.</span> }),
    oops('vs-wo', 'Keep the unit', [
      ['bolt', 'The answer is 163.', <Scrawl key="a" note="163 what?">163</Scrawl>, 'wrong'],
      ['pip', 'Write the unit: *163 ℓ*.', <Eq key="b">163 ℓ</Eq>, 'right', { left: true }],
    ], { intro: 'Always write *ℓ* in a volume answer.' }),
    quiz('vs-chk', [
      ['A pail has 8 ℓ. A tub has 15 ℓ. Total?', ['23 ℓ', '7 ℓ', '13 ℓ'], 0, 'Total: add.'],
    ]),
  ],
  'tb2b-c12-wordmd': [
    example('vm-wk', 'Volume: multiply and divide', '4 pails each hold 5 ℓ. All the water is poured equally into 2 tanks. How much is in each tank?', [
      ['kai', 'Water: 4 × 5 = 20 ℓ.', <Row key="a" gap={0.3}>{[0, 1, 2, 3].map((i) => <LitreJug key={i} l={5} max={5} />)}</Row>, null, { top: true, wide: true }],
      ['pip', 'Each tank: 20 ÷ 2 = *10 ℓ*.', <Eq key="b">20 ℓ ÷ 2 = 10 ℓ</Eq>, null, { left: true }],
    ], { payoff: <span>Each tank has <b>10 ℓ</b>.</span> }),
    cheat('vm-rem', 'Volume', [
      [<LitreJug key="a" l={3} max={5} />, 'Read the *top of the liquid*'],
      [<Eq key="b" size={0.9}>12 ℓ &gt; 8 ℓ</Eq>, 'Compare the numbers'],
      [<Eq key="c" size={0.8}>4 × 5 ℓ = 20 ℓ</Eq>, 'Write ℓ in every answer'],
    ], 'Litres: ℓ!'),
    quiz('vm-chk', [
      ['3 bottles hold 2 ℓ each. Total?', ['5 ℓ', '6 ℓ', '32 ℓ'], 1, '3 × 2.'],
      ['18 ℓ shared equally into 3 pails. Each?', ['6 ℓ', '15 ℓ', '21 ℓ'], 0, '18 ÷ 3.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: graphs
  'tb2b-c13-making': [
    learn('pg-key', 'Picture graphs with a key', [
      ['kai', 'Read the *key* first!', <PicGraph key="a" title="Snacks sold" icon="bun" per={2} unit="snack" rows={SNACKS} />, null, { top: true, wide: true }],
      ['pip', 'Each picture is *2*. 4 donut pictures: *8*.', <PicGraph key="b" title="Snacks sold" icon="bun" per={2} unit="snack" rows={SNACKS} hi={2} />, null, { left: true, wide: true }],
    ], { intro: 'In a picture graph, one picture can stand for *more than one*.' }),
    oops('pg-wo', 'Read the key first', [
      ['bolt', '3 bun pictures. 3 buns sold!', <PicGraph key="a" title="Snacks sold" icon="bun" per={2} unit="snack" rows={SNACKS} hi={0} />, 'wrong', { wide: true }],
      ['pip', 'Each is 2: 3 × 2 = *6* buns.', <Eq key="b">3 × 2 = 6</Eq>, 'right', { left: true }],
    ], { intro: 'Count the pictures, then use the *key*.' }),
    quiz('pg-chk', [
      ['How many tarts were sold?', ['2', '4', '8'], 1, 'Each picture is 2.', <PicGraph key="a" title="Snacks sold" icon="bun" per={2} unit="snack" rows={SNACKS} />],
      ['How many more donuts than tarts?', ['4', '2', '12'], 0, '8 − 4.'],
    ]),
  ],
  'tb2b-c13-tally': [
    learn('t-how', 'Tally marks', [
      ['kai', 'Make a mark for each one you count.', <Tally key="a" n={4} size={1.4} />, null, { top: true }],
      ['jessie', 'The *5th* mark crosses the four.', <Tally key="b" n={5} size={1.4} />, null, { top: true, left: true }],
      ['pip', 'Count in fives: 5, 10, then 11, 12.', <Tally key="c" n={12} size={1.2} />],
    ], { intro: '*Tally marks* help us count quickly, in bundles of *5*.', payoff: <span>12 = two bundles of 5 and 2 more</span> }),
    learn('t-chart', 'Tally charts', [
      ['bolt', 'Our class voted for fruits.', <TallyRows key="a" rows={[['apple', 7], ['pear', 5], ['grapes', 9]]} />, null, { top: true, wide: true }],
      ['kai', 'Grapes got the most: *9*.', <Eq key="b">9 &gt; 7 &gt; 5</Eq>, null, { left: true }],
    ], { intro: 'A *tally chart* shows the counts. Write the number too.' }),
    oops('t-wo', 'The fifth mark crosses', [
      ['bolt', 'Five lines in a row: 5!', <Row key="a" gap={0}><Tally n={4} size={1.2} /><Tally n={1} size={1.2} /></Row>, 'wrong'],
      ['pip', 'The 5th mark *crosses* the four.', <Tally key="b" n={5} size={1.4} />, 'right', { left: true }],
    ], { intro: 'Bundle every *5* with a line across.' }),
    quiz('t-chk', [
      ['What number is this?', ['8', '13', '3'], 0, 'One bundle of 5, and 3 more.', <Tally key="a" n={8} size={1.2} />],
      ['What number is this?', ['15', '10', '14'], 2, 'Two bundles of 5, and 4 more.', <Tally key="b" n={14} size={1} />],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: shapes and patterns
  'tb2b-c14-patterns': [
    learn('sp-what', 'Shape patterns', [
      ['kai', 'What repeats?', <Pattern key="a" items={[<Cir key="1" />, <Tri key="2" />, <Tri key="3" />, <Cir key="4" />, <Tri key="5" />, <Tri key="6" />]} ask={0} />, null, { top: true, wide: true }],
      ['pip', 'Circle, triangle, triangle. Again and again!', <Pattern key="b" items={[<Cir key="1" />, <Tri key="2" />, <Tri key="3" />]} ask={0} />, null, { left: true }],
    ], { intro: 'Find the part that *repeats*. Then continue it.' }),
    example('sp-wk', 'What comes next?', 'circle, triangle, triangle, circle, triangle, triangle, circle, ?', [
      ['kai', 'The repeat: circle, triangle, triangle.', <Pattern key="a" items={[<Cir key="1" />, <Tri key="2" />, <Tri key="3" />, <Cir key="4" />, <Tri key="5" />, <Tri key="6" />, <Cir key="7" />]} />, null, { top: true, wide: true }],
      ['pip', 'After a circle comes a *triangle*.', <Tri key="b" />, null, { left: true }],
    ], { payoff: <span>The next shape is a <b>triangle</b>.</span> }),
    quiz('sp-chk', [
      ['What comes next?', ['circle', 'square', 'triangle'], 1, 'Find the repeat.', <Pattern key="a" items={[<Sq key="1" />, <Cir key="2" />, <Sq key="3" />, <Cir key="4" />, <Sq key="5" />, <Cir key="6" />]} />],
      ['What comes next?', ['triangle', 'square'], 0, 'Square, triangle, triangle …', <Pattern key="b" items={[<Sq key="1" />, <Tri key="2" />, <Tri key="3" />, <Sq key="4" />, <Tri key="5" />]} />],
    ]),
  ],
  'tb2b-c14-solids': [
    learn('so-names', '3-D shapes', [
      ['kai', 'A *cube*: all faces are squares.', <Solid key="a" kind="cube" size={5} />, null, { top: true }],
      ['jessie', 'A *cuboid*: like a box.', <Solid key="b" kind="cuboid" size={5} colour="#ffc98a" />, null, { top: true, left: true }],
      ['pip', 'A *cylinder*, a *cone* and a *sphere*.', <Row key="c" gap={0.4}><Solid kind="cylinder" size={3.6} colour="#9be39b" /><Solid kind="cone" size={3.6} colour="#ff9fb8" /><Solid kind="sphere" size={3.6} colour="#c9b6ff" /></Row>, null, { top: true, wide: true }],
    ], { intro: '*3-D shapes* are solid. We can hold them.' }),
    oops('so-wo', 'Cube or cuboid?', [
      ['bolt', 'Any box is a cube!', <Solid key="a" kind="cuboid" size={5} colour="#ffc98a" />, 'wrong'],
      ['pip', 'A cube’s faces are *all squares*. This is a *cuboid*.', <Row key="b" gap={0.4}><Solid kind="cube" size={4} /><Solid kind="cuboid" size={4} colour="#ffc98a" /></Row>, 'right', { left: true }],
    ], { intro: 'Every cube is a box shape, but only *equal* square faces make a cube.' }),
    match('so-match', 'Solids and names', [
      [<Solid key="a" kind="cylinder" size={2.6} colour="#9be39b" />, 'cylinder'],
      [<Solid key="b" kind="cone" size={2.6} colour="#ff9fb8" />, 'cone'],
      [<Solid key="c" kind="sphere" size={2.6} colour="#c9b6ff" />, 'sphere'],
      [<Solid key="d" kind="cube" size={2.6} />, 'cube'],
    ], [2, 0, 3, 1], 'Name each solid.', 'Look at the faces.'),
    quiz('so-chk', [
      ['Name this shape.', ['cone', 'cylinder', 'sphere'], 1, 'Two flat circles and a curved face.', <Solid key="a" kind="cylinder" size={4} colour="#9be39b" />],
      ['A ball is a …', ['cube', 'sphere', 'cone'], 1, 'Round all over.'],
    ]),
  ],
  'tb2b-c14-know': [
    learn('sk-faces', 'Flat and curved faces', [
      ['kai', 'A cube has *6 flat faces*.', <Solid key="a" kind="cube" size={5} />, null, { top: true }],
      ['jessie', 'A sphere has *1 curved face*. It rolls!', <Solid key="b" kind="sphere" size={5} colour="#c9b6ff" />, null, { top: true, left: true }],
      ['pip', 'A cylinder has both: it rolls *and* stacks.', <Solid key="c" kind="cylinder" size={5} colour="#9be39b" />],
    ], { intro: 'Flat faces let a solid *stack*. Curved faces let it *roll*.' }),
    cheat('sk-rem', '3-D shapes', [
      [<Solid key="a" kind="cube" size={3.4} />, '*cube*: 6 flat faces'],
      [<Solid key="b" kind="cylinder" size={3.4} colour="#9be39b" />, '*cylinder*: 2 flat, 1 curved'],
      [<Solid key="c" kind="cone" size={3.4} colour="#ff9fb8" />, '*cone*: 1 flat, 1 curved'],
      [<Solid key="d" kind="sphere" size={3.4} colour="#c9b6ff" />, '*sphere*: 1 curved'],
    ], 'Roll or stack?'),
    quiz('sk-chk', [
      ['Which shape can roll?', ['cube', 'cuboid', 'sphere'], 2, 'It has a curved face.'],
      ['How many flat faces does a cone have?', ['0', '1', '2'], 1, 'Look at the bottom.'],
    ]),
  ],
  'tb2b-c14-build': [
    learn('sb-count', 'Counting shapes in a model', [
      ['kai', 'This robot is made of solids. Which ones?', <Stack key="a" gap={0}><Solid kind="sphere" size={2.6} colour="#c9b6ff" /><Solid kind="cube" size={3.4} /><Row gap={0.4}><Solid kind="cylinder" size={2.4} colour="#9be39b" /><Solid kind="cylinder" size={2.4} colour="#9be39b" /></Row></Stack>, null, { top: true }],
      ['pip', '1 sphere, 1 cube, 2 cylinders.', <Table key="b" head={['solid', 'how many']} rows={[['sphere', '1'], ['cube', '1'], ['cylinder', '2']]} />, null, { left: true }],
    ], { intro: 'Count each kind of solid in a model, *one kind at a time*.' }),
    quiz('sb-chk', [
      ['How many cylinders?', ['1', '2', '3'], 1, 'Count the cylinders only.', <Row key="a" gap={0.4}><Solid kind="cylinder" size={2.6} colour="#9be39b" /><Solid kind="cube" size={2.6} /><Solid kind="cylinder" size={2.6} colour="#9be39b" /></Row>],
    ]),
  ],
  'tb2b-c14-solidpat': [
    example('s3-wk', 'Patterns with solids', 'cube, cylinder, cylinder, cube, cylinder, cylinder, cube, ?, ?', [
      ['kai', 'The repeat: cube, cylinder, cylinder.', <Pattern key="a" ask={2} items={['cube', 'cylinder', 'cylinder', 'cube', 'cylinder', 'cylinder', 'cube'].map((k, i) => <Solid key={i} kind={k as 'cube'} size={2.6} colour={k === 'cube' ? undefined : '#9be39b'} />)} />, null, { top: true, wide: true }],
      ['pip', 'After a cube: *cylinder, cylinder*.', <Row key="b" gap={0.4}><Solid kind="cylinder" size={3} colour="#9be39b" /><Solid kind="cylinder" size={3} colour="#9be39b" /></Row>, null, { left: true }],
    ], { payoff: <span>The next two are <b>cylinder, cylinder</b>.</span> }),
    truefalse('s3-tf', 'Is it true?', [
      ['In cone, sphere, cone, sphere, the next is a cone.', true, 'Cone and sphere take turns.'],
      ['A cube has a curved face.', false, 'All 6 faces of a cube are flat.'],
    ]),
    quiz('s3-chk', [
      ['What comes next? sphere, cone, cone, sphere, cone, ?', ['sphere', 'cone', 'cube'], 1, 'The repeat is sphere, cone, cone.'],
    ]),
  ],
}

