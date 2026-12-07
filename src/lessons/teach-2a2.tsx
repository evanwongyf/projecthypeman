import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { B10, Groups, Vert } from './teach-vis'
import { Dial } from './p2'
import { ClockFace } from './b1b'
import { Sprite } from './pixel'
import { Blocks, Scrawl, example, learn, oops, quiz, truefalse } from './teach-comic'
import { Balance, BarBox, NumLine, TimeBar } from './teach-comic-pics'
import { comicTables } from './teach-comic-tables'

/**
 * Teaching slides for Textbook 2A, chapters 5 to 7, as comic strips: the
 * tables of 2, 5 and 10, mass, and time.
 */

const G = '#2f8a42'
const T2 = comicTables(2)
const T5 = comicTables(5)
const T10 = comicTables(10)

/** A clock; the minute numbers round the outside need room, so it is padded to keep them inside the panel. */
const Clock = ({ h, m }: { h: number; m: number }) => (
  <div style={{ padding: '1.4em' }}>
    <ClockFace h={h} m={m} size={11} fives />
  </div>
)

export const TEACH_2A2: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 5: tables of 2, 5 and 10
  'tb2a-c5-count': [
    learn('sk-how', 'Skip counting to multiply', [
      ['kai', '3 × 5: count *three 5s*.', <NumLine key="a" from={0} to={20} every={5} jumps={[0, 1, 2].map((k) => ({ from: 5 * k, to: 5 * k + 5, text: '+5' }))} marks={[{ v: 15, text: '15', colour: G }]} />, null, { top: true }],
      ['pip', '6 × 10: count six 10s. *60*!', <Blocks key="b" t={6} places={2} />, null, { left: true }],
    ], { intro: '*Skip count* in equal jumps to multiply.', payoff: <span>3 × 5 = 15 · 6 × 10 = 60</span> }),
    quiz('sk-chk', [
      ['Count in 5s to find 4 × 5.', ['9', '20', '45'], 1, '5, 10, 15, …'],
      ['Count in 2s to find 7 × 2.', ['14', '9', '72'], 0, '2, 4, 6, …'],
    ]),
  ],
  'tb2a-c5-t2': T2.table,
  'tb2a-c5-more2': T2.more,
  'tb2a-c5-double': [
    learn('db-what', 'Doubling', [
      ['kai', 'Double means *2 times* as many.', <Groups key="a" g={2} each={4} size={0.8} />, null, { top: true }],
      ['pip', 'Double 4 is 4 + 4 = *8*.', <Eq key="b">2 × 4 = 8</Eq>, null, { left: true }],
      ['bolt', 'Double 30? 3 tens and 3 tens: *60*.', <Row key="c" gap={0.6}><B10 t={3} size={0.8} /><Cap>+</Cap><B10 t={3} size={0.8} /></Row>, null, { top: true, wide: true }],
    ], { intro: 'To *double*, add a number to itself.', payoff: <span>double 4 = 8 · double 30 = 60</span> }),
    quiz('db-chk', [
      ['Double 7 = ?', ['9', '14', '77'], 1, '7 + 7.'],
      ['Double 50 = ?', ['100', '52', '25'], 0, '50 + 50.'],
    ]),
  ],
  'tb2a-c5-md2': T2.div,
  'tb2a-c5-t5': T5.table,
  'tb2a-c5-more5': T5.more,
  'tb2a-c5-md5': T5.div,
  'tb2a-c5-t10': T10.table,
  'tb2a-c5-more10': T10.more,
  'tb2a-c5-md10': T10.div,

  // ---------------------------------------------------------------- Ch 6: mass
  'tb2a-c6-mass': [
    learn('ms-what', 'What is mass?', [
      ['kai', '*Mass* is how heavy something is.', <Row key="a" gap={0.6}><Sprite name="melon" size={5} /><Sprite name="cherry" size={3} /></Row>, null, { top: true }],
      ['jessie', 'The *heavier* side of a balance goes *down*.', <Balance key="b" left="melon" right="cherry" tilt={1} />, null, { top: true, left: true }],
      ['pip', 'Level? The masses are *equal*.', <Balance key="c" left="apple" right="apple" tilt={0} />],
    ], { intro: 'Use a *balance* to compare masses: heavier, lighter, as heavy as.' }),
    oops('ms-wo', 'Bigger is not always heavier', [
      ['bolt', 'The balloon is bigger, so it is heavier!', <Row key="a" gap={0.6}><Sprite name="balloon" size={5} /><Sprite name="egg" size={3} /></Row>, 'wrong'],
      ['pip', 'The balance shows the egg is *heavier*.', <Balance key="b" left="balloon" right="egg" tilt={-1} />, 'right', { left: true }],
    ], { intro: 'Size does not tell mass. *Weigh* it to find out.' }),
    quiz('ms-chk', [
      ['Which is heavier?', ['the pumpkin', 'the apple'], 0, 'The heavier side goes down.', <Balance key="a" left="pumpkin" right="apple" tilt={1} />],
      ['On a balance, the lighter side goes …', ['up', 'down'], 0, 'The heavier side goes down.'],
    ]),
  ],
  'tb2a-c6-kg': [
    learn('kg-what', 'Kilograms', [
      ['kai', 'Heavy things are measured in *kilograms (kg)*.', <Row key="a" gap={0.4}><Sprite name="melon" size={4} /><Sprite name="pumpkin" size={4} /></Row>, null, { top: true }],
      ['pip', 'Read where the pointer points: *3 kg*.', <Dial key="b" value={3} max={5} unit="kg" sprite="pumpkin" />, null, { left: true }],
    ], { intro: 'We write *kg* for kilograms.' }),
    quiz('kg-chk', [
      ['What does the scale show?', ['4 kg', '5 kg', '3 kg'], 0, 'Where does the pointer point?', <Dial key="a" value={4} max={5} unit="kg" />],
      ['Weigh a dog in …', ['kg', 'g'], 0, 'A dog is heavy.'],
    ]),
  ],
  'tb2a-c6-g': [
    learn('gm-what', 'Grams', [
      ['kai', 'Light things are measured in *grams (g)*.', <Row key="a" gap={0.4}><Sprite name="apple" size={3.6} /><Sprite name="pencil" size={3.6} /></Row>, null, { top: true }],
      ['jessie', 'What is *each small mark* worth? Here, 10 g.', <Dial key="b" value={350} max={500} unit="g" />, null, { top: true, left: true }],
      ['pip', '300 g and 5 marks of 10 g: *350 g*.', <Dial key="c" value={350} max={500} unit="g" sprite="apple" />],
    ], { intro: 'We write *g* for grams. Find what each mark is worth.' }),
    oops('gm-wo', 'What is each mark worth?', [
      ['bolt', '5 marks after 300. So 305 g!', <Scrawl key="a" note="each mark is 10 g">305 g</Scrawl>, 'wrong'],
      ['pip', 'Each mark is 10 g: *350 g*.', <Dial key="b" value={350} max={500} unit="g" />, 'right', { left: true }],
    ], { intro: 'Marks are *not always* worth 1.' }),
    quiz('gm-chk', [
      ['Weigh a strawberry in …', ['g', 'kg'], 0, 'A strawberry is light.'],
      ['What does the scale show?', ['250 g', '205 g', '300 g'], 0, 'Each small mark is 10 g.', <Dial key="b" value={250} max={500} unit="g" />],
    ]),
  ],
  'tb2a-c6-compare': [
    learn('mc-how', 'Comparing masses', [
      ['kai', 'Which is heavier: 450 g or 300 g?', <BarBox key="a" unit="g" rows={[{ name: 'book', parts: [{ v: 450 }] }, { name: 'orange', parts: [{ v: 300, tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['pip', 'The book, by 450 − 300 = *150 g*.', <Eq key="b">450 g − 300 g = 150 g</Eq>, null, { left: true }],
    ], { intro: 'Compare masses in the *same unit*.' }),
    quiz('mc-chk', [
      ['Which is heavier?', ['8 kg', '6 kg'], 0, 'Compare the numbers.'],
      ['A box is 15 kg. A bag is 9 kg. How much lighter is the bag?', ['6 kg', '24 kg', '9 kg'], 0, '15 − 9.'],
    ]),
  ],
  'tb2a-c6-wordas': [
    example('mw-wk', 'Mass: add and subtract', 'A bag of flour is 750 g. Nurul uses 280 g. How much flour is left?', [
      ['kai', 'Uses some: take away.', <BarBox key="a" unit="g" rows={[{ parts: [{ v: 280, label: '280 g' }, { v: 470, label: '?', tone: 3 }] }]} total={{ v: '750 g' }} />, null, { top: true, wide: true }],
      ['pip', '750 − 280 = *470*.', <Vert key="b" rows={['750', '280']} op="−" over={['6', '15', '']} strike="xx " ans="470" />, null, { left: true }],
    ], { payoff: <span><b>470 g</b> of flour is left.</span> }),
    quiz('mw-chk', [
      ['A melon is 2 kg. A pineapple is 3 kg. Total mass?', ['5 kg', '1 kg', '6 kg'], 0, 'Total: add.'],
      ['A box with a toy is 600 g. The box is 150 g. Mass of the toy?', ['450 g', '750 g', '550 g'], 0, 'Take away the box.'],
    ]),
  ],
  'tb2a-c6-wordmd': [
    example('mm-wk', 'Mass: multiply', 'Each bag of sugar is 2 kg. What is the mass of 5 bags?', [
      ['kai', '5 equal groups of 2 kg.', <Groups key="a" g={5} each={2} size={0.7} />, null, { top: true }],
      ['pip', '5 × 2 = *10*. 10 kg!', <Eq key="b">5 × 2 kg = 10 kg</Eq>, null, { left: true }],
    ], { payoff: <span>5 bags have a mass of <b>10 kg</b>.</span> }),
    example('mm-wk2', 'Mass: divide', '40 kg of rice is packed equally into 10 bags. What is the mass of each bag?', [
      ['kai', 'Share 40 kg into 10 equal bags.', <Blocks key="a" t={4} places={2} />, null, { top: true }],
      ['pip', '40 ÷ 10 = *4*. Check: 10 × 4 = 40.', <Eq key="b">40 kg ÷ 10 = 4 kg</Eq>, null, { left: true }],
    ], { payoff: <span>Each bag is <b>4 kg</b>.</span> }),
    quiz('mm-chk', [
      ['One brick is 3 kg. Mass of 4 bricks?', ['7 kg', '12 kg', '1 kg'], 1, '4 groups of 3.'],
      ['20 kg of potatoes in 5 equal bags. Mass of each?', ['4 kg', '15 kg', '100 kg'], 0, '20 ÷ 5.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: time
  'tb2a-c7-minute': [
    learn('tm-min', 'Time to the minute', [
      ['kai', 'Each *small mark* is 1 minute.', <Clock key="a" h={4} m={0} />, null, { top: true }],
      ['jessie', 'Count 5, 10, 15, 20 … then 21, 22, 23.', <Clock key="b" h={4} m={23} />, null, { top: true, left: true }],
      ['pip', 'It is *4.23*: 23 minutes past 4.', <Eq key="c" size={1.2}>4.23</Eq>],
    ], { intro: 'Count the long hand in *fives*, then in *ones*.' }),
    learn('tm-q', 'Past and to', [
      ['bolt', '15 minutes past is *quarter past*.', <Clock key="a" h={7} m={15} />, null, { top: true }],
      ['kai', 'At 7.45 it is *quarter to 8*.', <Clock key="b" h={7} m={45} />, null, { left: true }],
      ['pip', '4.50 is *10 minutes to 5*.', <Clock key="c" h={4} m={50} />],
    ], { intro: 'After the half hour, we can say minutes *to* the next hour.' }),
    oops('tm-wo', 'Which hour?', [
      ['bolt', 'Hour hand near 6. It is 6.52!', <Clock key="a" h={5} m={52} />, 'wrong'],
      ['pip', 'It has *passed 5*, not 6. It is *5.52*.', <Eq key="b" size={1.2}>5.52</Eq>, 'right', { left: true }],
    ], { intro: 'Read the number the hour hand has *passed*.' }),
    quiz('tm-chk', [
      ['What time is it?', ['9.38', '8.38', '7.45'], 0, 'Count fives, then ones.', <Clock key="a" h={9} m={38} />],
      ['*Quarter to 3* is …', ['3.15', '2.45', '3.45'], 1, '15 minutes before 3.'],
    ]),
  ],
  'tb2a-c7-hm': [
    learn('du-what', 'How long does it take?', [
      ['kai', 'From 3.00 to 5.00?', <Row key="a" gap={0.5}><ClockFace h={3} m={0} size={7} /><Cap>→</Cap><ClockFace h={5} m={0} size={7} /></Row>, null, { top: true, wide: true }],
      ['pip', 'Count the hours: *2 h*.', <TimeBar key="b" start={180} end={300} dots />, null, { left: true }],
    ], { intro: '*Duration* is how much time passes from start to end.' }),
    example('du-wk', 'Hours and minutes', 'A show starts at 2.15 and ends at 4.45. How long is it?', [
      ['kai', '2.15 to 4.15 is *2 h*.', <TimeBar key="a" start={135} end={255} dots />, null, { top: true }],
      ['bolt', '4.15 to 4.45 is *30 min*.', <TimeBar key="b" start={255} end={285} dots />, null, { top: true, left: true }],
    ], { payoff: <span>The show is <b>2 h 30 min</b> long.</span> }),
    quiz('du-chk', [
      ['A film: 6.00 to 8.00. How long?', ['2 h', '8 h', '14 h'], 0, 'Count the hours.'],
      ['A lesson: 10.10 to 10.55. How long?', ['45 min', '55 min', '1 h'], 0, 'Count the minutes.'],
    ]),
  ],
  'tb2a-c7-convert': [
    learn('cv-how', 'Hours and minutes', [
      ['kai', '*1 h = 60 min*: once round the clock.', <Clock key="a" h={3} m={0} />, null, { top: true }],
      ['jessie', '1 h 15 min = 60 + 15 = *75 min*.', <Eq key="b">1 h 15 min = 75 min</Eq>, null, { left: true }],
      ['pip', '90 min = 60 + 30 = *1 h 30 min*.', <Eq key="c">90 min = 1 h 30 min</Eq>, null, { top: true }],
    ], { intro: 'Change hours to minutes, or take *60 minutes* out as an hour.' }),
    oops('cv-wo', 'An hour is 60 minutes', [
      ['bolt', '100 min = 1 h', <Scrawl key="a" note="not 100">100 min = 1 h</Scrawl>, 'wrong'],
      ['pip', '100 = 60 + 40. *1 h 40 min*.', <Eq key="b">100 min = 1 h 40 min</Eq>, 'right', { left: true }],
    ], { intro: 'Time does not work in hundreds.' }),
    truefalse('cv-tf', 'Is it true?', [
      ['2 h = 120 min', true, '60 + 60 = 120.'],
      ['70 min = 1 h 70 min', false, '70 = 60 + 10: 1 h 10 min.'],
      ['1 h is longer than 50 min.', true, '1 h is 60 min.'],
    ]),
    quiz('cv-chk', [
      ['1 h 20 min = ? min', ['120', '80', '70'], 1, '60 + 20.'],
      ['70 min = ?', ['1 h 10 min', '7 h', '1 h 70 min'], 0, 'Take out 60 min.'],
    ]),
  ],
}

