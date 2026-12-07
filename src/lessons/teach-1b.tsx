import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { Dots, Groups, Vert } from './teach-vis'
import { ClockFace, CashRow } from './b1b'
import { Sprite } from './pixel'
import { Blocks, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { BarBox, CmRuler, NumLine } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 1B as comic strips: adding and subtracting
 * within 100, length, multiplying, dividing, time and money.
 */

const R = '#e8423f'
const G = '#2f8a42'

/** A straight line, a curve, or a half circle with both. */
const Line = ({ kind }: { kind: 'straight' | 'curve' | 'both' }) => (
  <svg viewBox="0 0 200 110" style={{ width: '12em' }}>
    {kind === 'straight' && <line x1={10} y1={55} x2={190} y2={55} stroke="#1d2238" strokeWidth={7} strokeLinecap="round" />}
    {kind === 'curve' && <path d="M10,90 Q100,-30 190,90" fill="none" stroke={R} strokeWidth={7} strokeLinecap="round" />}
    {kind === 'both' && (
      <g strokeWidth={7} strokeLinecap="round" fill="#cfe6ff">
        <path d="M14,100 A86,86 0 0 1 186,100" stroke={R} />
        <line x1={14} y1={100} x2={186} y2={100} stroke="#1d2238" />
      </g>
    )}
  </svg>
)

/** A clock; the minute numbers round the outside need room, so it is padded to keep them inside the panel. */
const Clock = ({ h, m, fives }: { h: number; m: number; fives?: boolean }) => (
  <div style={{ padding: '1.4em' }}>
    <ClockFace h={h} m={m} size={11} fives={fives} />
  </div>
)

export const TEACH_1B: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 10: adding and subtracting within 100
  'tb1b-c10-add': [
    learn('ad-pv', 'Adding tens and ones', [
      ['kai', '43 + 6. Show both with blocks.', <Blocks key="a" t={4} o={3 + 6} places={2} />, null, { top: true }],
      ['jessie', 'Add the *ones* first: 3 + 6 = 9.', <Vert key="b" rows={['43', '6']} op="+" ans=" 9" hi={0} />, null, { top: true, left: true }],
      ['pip', 'Then the tens: 4 tens. *49*!', <Vert key="c" rows={['43', '6']} op="+" ans="49" hi={1} />],
    ], { intro: 'Line up the *ones* under the ones. Add the *ones first*, then the tens.', payoff: <span>43 + 6 = 49</span> }),
    example('ad-wk', 'Add in columns', '32 + 25 = ?', [
      ['kai', 'Ones under ones, tens under tens.', <Vert key="a" rows={['32', '25']} op="+" ans="" />, null, { top: true }],
      ['bolt', 'Ones: 2 + 5 = 7.', <Vert key="b" rows={['32', '25']} op="+" ans=" 7" hi={0} />, null, { top: true, left: true }],
      ['pip', 'Tens: 3 + 2 = 5. The answer is *57*.', <Vert key="c" rows={['32', '25']} op="+" ans="57" hi={1} />],
    ], { payoff: <span>32 + 25 = 57</span> }),
    oops('ad-wo', 'Line up the ones', [
      ['bolt', '43 + 6 = 103?', <Scrawl key="a" note="6 put under the tens">43 + 60</Scrawl>, 'wrong'],
      ['pip', '6 is 6 *ones*. Put it under the 3.', <Vert key="b" rows={['43', '6']} op="+" ans="49" hi={0} />, 'right', { left: true }],
    ], { intro: 'A 1-digit number goes in the *ones* column.' }),
    quiz('ad-chk', [
      ['54 + 3 = ?', ['84', '57', '58'], 1, 'Add the ones: 4 + 3.'],
      ['21 + 36 = ?', ['57', '47', '56'], 0, 'Ones: 1 + 6. Tens: 2 + 3.'],
      ['70 + 20 = ?', ['72', '90', '9'], 1, '7 tens + 2 tens.'],
    ]),
  ],
  'tb1b-c10-addr': [
    learn('ar-what', 'When the ones make a ten', [
      ['kai', '38 + 46. Ones: 8 + 6 = 14!', <Blocks key="a" t={7} o={14} places={2} />, null, { top: true }],
      ['jessie', '14 ones = 1 ten 4 ones. Write 4, *carry 1*.', <Vert key="b" rows={['38', '46']} op="+" carry="1 " ans=" 4" hi={0} />, null, { top: true, left: true }],
      ['pip', 'Tens: 3 + 4 + 1 = 8. *84*!', <Vert key="c" rows={['38', '46']} op="+" carry="1 " ans="84" hi={1} />],
    ], { intro: '10 ones make *1 ten*. Carry the ten to the tens column.', payoff: <span>38 + 46 = 84</span> }),
    example('ar-wk', 'Add with renaming', '57 + 29 = ?', [
      ['bolt', 'Ones: 7 + 9 = 16. Write 6, carry 1.', <Vert key="a" rows={['57', '29']} op="+" carry="1 " ans=" 6" hi={0} />, null, { top: true }],
      ['kai', 'Tens: 5 + 2 + 1 = 8.', <Vert key="b" rows={['57', '29']} op="+" carry="1 " ans="86" hi={1} />, null, { top: true, left: true }],
    ], { payoff: <span>57 + 29 = 86</span> }),
    oops('ar-wo', 'Do not forget the carried ten', [
      ['bolt', '38 + 46 = 74', <Scrawl key="a" note="forgot the 1 ten">74</Scrawl>, 'wrong'],
      ['pip', 'Add the carried ten: 3 + 4 + 1 = *8*.', <Vert key="b" rows={['38', '46']} op="+" carry="1 " ans="84" hi={1} />, 'right', { left: true }],
    ], { intro: 'Write the carried ten *above* the tens, and add it.' }),
    truefalse('ar-tf', 'Is it true?', [
      ['26 + 18 = 44', true, '6 + 8 = 14. Carry 1: 2 + 1 + 1 = 4.'],
      ['45 + 35 = 70', false, 'Carry the ten: 4 + 3 + 1 = 8. So 80.'],
      ['12 ones = 1 ten and 2 ones.', true, '10 ones make 1 ten.'],
    ]),
    quiz('ar-chk', [
      ['48 + 25 = ?', ['63', '73', '613'], 1, '8 + 5 = 13. Carry 1.'],
      ['36 + 36 = ?', ['72', '62', '612'], 0, '6 + 6 = 12. Carry 1.'],
      ['19 + 41 = ?', ['50', '60', '510'], 1, '9 + 1 = 10. Carry 1.'],
    ]),
  ],
  'tb1b-c10-three': [
    learn('th-how', 'Adding three numbers', [
      ['kai', '8 + 5 + 2. Look for a *10*!', <Row key="a" gap={0.5}><Eq>8</Eq><Cap>+</Cap><Eq>5</Eq><Cap>+</Cap><Eq>2</Eq></Row>, null, { top: true }],
      ['pip', '8 + 2 = 10. Then 10 + 5 = *15*.', <Stack key="b" gap={0.3}><Eq>8 + 2 = 10</Eq><Eq>10 + 5 = 15</Eq></Stack>, null, { left: true }],
    ], { intro: 'Add *any two* first. Making a 10 is quickest.', payoff: <span>8 + 5 + 2 = 15</span> }),
    example('th-wk', 'Three numbers', 'Aisha has 7 red beads, 6 blue beads and 3 green beads. How many beads altogether?', [
      ['kai', '7 + 6 + 3. Which two make 10?', <Dots key="a" parts={[[7, R], [6, '#3d7be0'], [3, G]]} cols={8} />, null, { top: true }],
      ['bolt', '7 + 3 = 10.', <Eq key="b">7 + 3 = 10</Eq>, null, { left: true }],
      ['pip', '10 + 6 = *16* beads.', <Eq key="c">10 + 6 = 16</Eq>],
    ], { payoff: <span>Aisha has <b>16</b> beads.</span> }),
    quiz('th-chk', [
      ['4 + 9 + 6 = ?', ['19', '29', '18'], 0, '4 + 6 = 10 first.'],
      ['5 + 7 + 5 = ?', ['17', '12', '15'], 0, '5 + 5 = 10 first.'],
      ['2 + 3 + 8 = ?', ['11', '13', '12'], 1, '2 + 8 = 10 first.'],
    ]),
  ],
  'tb1b-c10-sub': [
    learn('sb-pv', 'Subtracting tens and ones', [
      ['kai', '76 − 4. Line up the ones.', <Blocks key="a" t={7} o={6} places={2} />, null, { top: true }],
      ['jessie', 'Ones first: 6 − 4 = 2.', <Vert key="b" rows={['76', '4']} op="−" ans=" 2" hi={0} />, null, { top: true, left: true }],
      ['pip', 'Tens: 7 − 0 = 7. *72*!', <Vert key="c" rows={['76', '4']} op="−" ans="72" hi={1} />],
    ], { intro: 'Subtract the *ones first*, then the tens.', payoff: <span>76 − 4 = 72</span> }),
    example('sb-wk', 'Subtract in columns', '58 − 23 = ?', [
      ['bolt', 'Ones: 8 − 3 = 5.', <Vert key="a" rows={['58', '23']} op="−" ans=" 5" hi={0} />, null, { top: true }],
      ['kai', 'Tens: 5 − 2 = 3. *35*.', <Vert key="b" rows={['58', '23']} op="−" ans="35" hi={1} />, null, { top: true, left: true }],
      ['pip', 'Check by adding: 35 + 23 = 58 ✓', <Eq key="c">35 + 23 = 58</Eq>],
    ], { payoff: <span>58 − 23 = 35</span> }),
    quiz('sb-chk', [
      ['68 − 5 = ?', ['63', '18', '13'], 0, 'Ones: 8 − 5.'],
      ['97 − 42 = ?', ['55', '45', '65'], 0, 'Ones: 7 − 2. Tens: 9 − 4.'],
      ['80 − 30 = ?', ['50', '5', '77'], 0, '8 tens − 3 tens.'],
    ]),
  ],
  'tb1b-c10-subr': [
    learn('sr-what', 'Not enough ones', [
      ['kai', '52 − 17. 2 ones − 7 ones? Not enough!', <Blocks key="a" t={5} o={2} places={2} />, null, { top: true }],
      ['jessie', 'Change *1 ten* into 10 ones. Now 4 tens, 12 ones.', <Vert key="b" rows={['52', '17']} op="−" over={['4', '12']} strike="xx" ans="" />, null, { top: true, left: true }],
      ['pip', '12 − 7 = 5. 4 − 1 = 3. *35*!', <Vert key="c" rows={['52', '17']} op="−" over={['4', '12']} strike="xx" ans="35" />],
    ], { intro: 'Not enough ones? *Rename* 1 ten as 10 ones.', payoff: <span>52 − 17 = 35</span> }),
    example('sr-wk', 'Subtract with renaming', '60 − 34 = ?', [
      ['bolt', '0 ones − 4? Rename 1 ten: 5 tens, 10 ones.', <Vert key="a" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="" />, null, { top: true }],
      ['kai', '10 − 4 = 6. 5 − 3 = 2.', <Vert key="b" rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="26" />, null, { top: true, left: true }],
      ['pip', 'Check: 26 + 34 = 60 ✓', <Eq key="c">26 + 34 = 60</Eq>],
    ], { payoff: <span>60 − 34 = 26</span> }),
    oops('sr-wo', 'Do not swap the digits', [
      ['bolt', '52 − 17: 7 − 2 = 5. So 45!', <Scrawl key="a" note="took 2 from 7">45</Scrawl>, 'wrong'],
      ['pip', 'Rename first: 12 − 7 = 5. *35*.', <Vert key="b" rows={['52', '17']} op="−" over={['4', '12']} strike="xx" ans="35" />, 'right', { left: true }],
    ], { intro: 'Always take the *bottom* digit from the *top* digit.' }),
    truefalse('sr-tf', 'Is it true?', [
      ['43 − 18 = 25', true, 'Rename: 13 − 8 = 5, 3 − 1 = 2.'],
      ['70 − 25 = 55', false, 'Rename: 10 − 5 = 5, 6 − 2 = 4. So 45.'],
      ['1 ten = 10 ones.', true, 'That is why we can rename.'],
    ]),
    quiz('sr-chk', [
      ['41 − 16 = ?', ['35', '25', '33'], 1, 'Rename: 11 − 6.'],
      ['80 − 47 = ?', ['33', '43', '47'], 0, 'Rename: 10 − 7.'],
      ['62 − 38 = ?', ['36', '24', '34'], 1, 'Rename: 12 − 8.'],
    ]),
  ],
  'tb1b-c10-word': [
    learn('wp-read', 'Solving word problems', [
      ['kai', 'Read the story. What do we know?', <BarBox key="a" rows={[{ name: 'boys', parts: [{ v: 35, label: '35' }] }, { name: 'girls', parts: [{ v: 28, label: '28', tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['pip', '*Altogether*? Add. *How many more*? Subtract.', <Row key="b" gap={0.6}><Eq>+</Eq><Eq>−</Eq></Row>, null, { left: true }],
    ], { intro: 'Read, *draw*, decide: add or subtract, then *check*.' }),
    example('wp-wk1', 'Find the total', 'There are 35 boys and 28 girls in the hall. How many children are there?', [
      ['kai', '*How many children*: put the two together.', <BarBox key="a" rows={[{ parts: [{ v: 35, label: '35' }, { v: 28, label: '28', tone: 1 }] }]} total={{ v: '?' }} />, null, { top: true, wide: true }],
      ['pip', '35 + 28 = *63*.', <Vert key="b" rows={['35', '28']} op="+" carry="1 " ans="63" />, null, { left: true }],
    ], { payoff: <span>There are <b>63</b> children.</span> }),
    example('wp-wk2', 'How many more?', 'Owen read 52 pages. Hana read 37 pages. How many more pages did Owen read?', [
      ['kai', 'Compare the bars. Find the gap.', <BarBox key="a" rows={[{ name: 'Owen', parts: [{ v: 37, label: '37' }, { v: 15, label: '?', tone: 3 }] }, { name: 'Hana', parts: [{ v: 37, label: '37', tone: 1 }] }]} />, null, { top: true, wide: true }],
      ['pip', '52 − 37 = *15*.', <Vert key="b" rows={['52', '37']} op="−" over={['4', '12']} strike="xx" ans="15" />, null, { left: true }],
    ], { payoff: <span>Owen read <b>15</b> more pages.</span> }),
    quiz('wp-chk', [
      ['A shop has 46 red balloons and 29 blue ones. How many balloons altogether?', ['75', '65', '17'], 0, 'Altogether: add.'],
      ['Mia has 64 stickers. She gives away 25. How many are left?', ['39', '49', '89'], 0, 'Left: subtract.'],
      ['Ali has 50 marbles. Ben has 32. How many more does Ali have?', ['82', '18', '28'], 1, 'How many more: subtract.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 11: length
  'tb1b-c11-measure': [
    learn('ln-units', 'Measuring length', [
      ['kai', 'How long is the pencil? Use cubes!', <Row key="a" gap={0.2}><Sprite name="pencil" size={5} /></Row>, null, { top: true }],
      ['jessie', 'No gaps, no overlaps: about *6 cubes* long.', <Stack key="b" gap={0.2}><Sprite name="pencil" size={5} /><Row gap={0}>{[0, 1, 2, 3, 4, 5].map((i) => <Sprite key={i} name="block" size={1.6} />)}</Row></Stack>, null, { top: true, left: true }],
      ['pip', 'Everyone uses the same unit: the *centimetre (cm)*.', <CmRuler key="c" len={8} obj={6} label="pencil" />],
    ], { intro: '*Length* is how long something is. We measure it in *centimetres (cm)*.' }),
    example('ln-wk', 'Read a ruler', 'How long is the ribbon?', [
      ['kai', 'Line one end up with *0*.', <CmRuler key="a" len={10} obj={9} label="ribbon" colour="#ff8cb6" />, null, { top: true, wide: true }],
      ['pip', 'The other end is at 9. It is *9 cm* long.', <Eq key="b">9 cm</Eq>, null, { left: true }],
    ], { payoff: <span>The ribbon is <b>9 cm</b> long.</span> }),
    oops('ln-wo', 'Start at 0', [
      ['bolt', 'The key ends at 8, so it is 8 cm!', <CmRuler key="a" len={10} obj={6} start={2} label="key" />, 'wrong', { wide: true }],
      ['pip', 'It starts at 2. 8 − 2 = *6 cm*.', <Eq key="b">8 − 2 = 6 cm</Eq>, 'right', { left: true }],
    ], { intro: 'Not at 0? Take the *start* from the *end*.' }),
    quiz('ln-chk', [
      ['How long is the strip?', ['5 cm', '6 cm', '4 cm'], 0, 'One end is at 0.', <CmRuler key="a" len={8} obj={5} />],
      ['A strip starts at 3 and ends at 10. How long is it?', ['10 cm', '13 cm', '7 cm'], 2, '10 − 3.'],
      ['What do we write for centimetre?', ['c', 'cm', 'm'], 1, 'Two letters.'],
    ]),
  ],
  'tb1b-c11-compare': [
    learn('lc-how', 'Comparing lengths', [
      ['kai', 'Which rope is *longer*? Start at the same line.', <Stack key="a" gap={0.3}><CmRuler len={10} obj={9} label="A" /><CmRuler len={10} obj={6} label="B" colour="#9fd0ff" /></Stack>, null, { top: true, wide: true }],
      ['pip', 'A is longer, by 9 − 6 = *3 cm*.', <Eq key="b">9 − 6 = 3 cm</Eq>, null, { left: true }],
    ], { intro: 'Line things up at *one end*, or measure each one.', payoff: <span>long · longer · longest &nbsp; short · shorter · shortest</span> }),
    truefalse('lc-tf', 'Is it true?', [
      ['14 cm is longer than 9 cm.', true, '14 is greater than 9.'],
      ['12 cm is shorter than 8 cm.', false, '12 cm is longer than 8 cm.'],
      ['The tallest is the one that is the most tall.', true, 'tall, taller, tallest.'],
    ]),
    quiz('lc-chk', [
      ['Which is the *shortest*?', ['11 cm', '6 cm', '13 cm'], 1, 'Find the smallest number.'],
      ['How much longer is 14 cm than 9 cm?', ['5 cm', '23 cm', '6 cm'], 0, '14 − 9.'],
    ]),
  ],
  'tb1b-c11-curves': [
    learn('cv-what', 'Straight lines and curves', [
      ['kai', 'A *straight line* does not bend.', <Line key="a" kind="straight" />, null, { top: true }],
      ['jessie', 'A *curve* bends.', <Line key="b" kind="curve" />, null, { top: true, left: true }],
      ['pip', 'A half circle has *both*!', <Line key="c" kind="both" />],
    ], { intro: 'Lines can be *straight* or *curved*.' }),
    quiz('cv-chk', [
      ['Is this straight or curved?', ['straight', 'curved'], 1, 'Does it bend?', <Line key="a" kind="curve" />],
      ['Which tool helps us draw a straight line?', ['a ruler', 'a cup', 'a coin'], 0, 'It has a straight edge.'],
      ['How many straight lines does a half circle have?', ['0', '1', '2'], 1, 'Look at the flat side.', <Line key="c" kind="both" />],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 12: multiplication
  'tb1b-c12-ready': [
    learn('rd-skip', 'Counting in twos, fives and tens', [
      ['kai', 'Count socks in *twos*: 2, 4, 6, 8, 10.', <Groups key="a" g={5} each={2} sprite="sock" size={0.8} />, null, { top: true, wide: true }],
      ['jessie', 'Count in *fives*: 5, 10, 15, 20.', <NumLine key="b" from={0} to={20} every={5} jumps={[0, 1, 2, 3].map((k) => ({ from: 5 * k, to: 5 * k + 5, text: '+5' }))} />, null, { top: true, left: true }],
      ['pip', 'Count in *tens*: 10, 20, 30, 40.', <Blocks key="c" t={4} places={2} />],
    ], { intro: '*Skip counting* is faster than counting one by one.' }),
    quiz('rd-chk', [
      ['Count in twos: 2, 4, 6, ?', ['7', '8', '10'], 1, 'Add 2.'],
      ['Count in fives: 15, 20, 25, ?', ['26', '30', '35'], 1, 'Add 5.'],
      ['Count in tens: 40, 50, 60, ?', ['61', '70', '80'], 1, 'Add 10.'],
    ]),
  ],
  'tb1b-c12-groups': [
    learn('eg-what', 'Equal groups', [
      ['kai', 'Every plate has the *same number*.', <Groups key="a" g={3} each={4} sprite="cupcake" size={0.8} />, null, { top: true, wide: true }],
      ['jessie', 'These are *not* equal groups.', <Row key="b" gap={0.6}><Dots n={4} cols={2} /><Dots n={1} cols={2} /><Dots n={3} cols={2} /></Row>, null, { top: true, left: true }],
      ['pip', '3 groups of 4: 4 + 4 + 4 = *12*.', <Groups key="c" g={3} each={4} label size={0.8} />],
    ], { intro: '*Equal groups* have the same number in each group.', payoff: <span>3 groups of 4 = 12</span> }),
    example('eg-wk', 'How many altogether?', 'There are 5 plates with 3 cupcakes on each. How many cupcakes are there?', [
      ['kai', '5 equal groups of 3.', <Groups key="a" g={5} each={3} sprite="cupcake" size={0.7} />, null, { top: true, wide: true }],
      ['pip', 'Count in threes: 3, 6, 9, 12, *15*.', <NumLine key="b" from={0} to={15} every={3} jumps={[0, 1, 2, 3, 4].map((k) => ({ from: 3 * k, to: 3 * k + 3, text: '+3' }))} />, null, { left: true }],
    ], { payoff: <span>5 groups of 3 = <b>15</b> cupcakes</span> }),
    quiz('eg-chk', [
      ['How many altogether?', ['8', '6', '9'], 0, '4 groups of 2.', <Groups key="a" g={4} each={2} size={0.7} />],
      ['Are these equal groups?', ['yes', 'no'], 1, 'Count each group.', <Row key="b" gap={0.6}><Dots n={3} cols={3} /><Dots n={3} cols={3} /><Dots n={2} cols={3} /></Row>],
      ['2 groups of 5 = ?', ['7', '10', '25'], 1, 'Count in fives.'],
    ]),
  ],
  'tb1b-c12-stories': [
    learn('ml-what', 'Multiplying', [
      ['kai', '3 cars, 4 wheels each.', <Groups key="a" g={3} each={4} size={0.8} />, null, { top: true }],
      ['jessie', '3 groups of 4. We write *3 × 4*.', <Eq key="b">3 × 4</Eq>, null, { left: true }],
      ['pip', 'Add 4 three times: *3 × 4 = 12*.', <Eq key="c">3 × 4 = 12</Eq>],
    ], { intro: '*×* means *groups of*. We say *times*.', payoff: <span>3 times 4 equals 12</span> }),
    example('ml-wk', 'A multiplication story', 'Each car has 4 wheels. How many wheels do 3 cars have?', [
      ['kai', 'Equal groups of 4. Multiply!', <Row key="a" gap={0.4}><Sprite name="car" size={3} /><Sprite name="car" size={3} /><Sprite name="car" size={3} /></Row>, null, { top: true }],
      ['pip', '3 × 4 = *12* wheels.', <Groups key="b" g={3} each={4} label size={0.7} />, null, { left: true }],
    ], { payoff: <span>3 cars have <b>12</b> wheels.</span> }),
    oops('ml-wo', '× is not +', [
      ['bolt', '3 × 4 = 7', <Scrawl key="a" note="added 3 and 4">3 × 4 = 7</Scrawl>, 'wrong'],
      ['pip', '3 groups of 4 = *12*.', <Groups key="b" g={3} each={4} size={0.7} />, 'right', { left: true }],
    ], { intro: '3 × 4 means *4 added 3 times*.' }),
    match('ml-match', 'Groups and number sentences', [
      [<Groups key="a" g={2} each={5} size={0.4} />, '2 × 5 = 10'],
      [<Groups key="b" g={5} each={2} size={0.4} />, '5 × 2 = 10'],
      [<Groups key="c" g={3} each={3} size={0.4} />, '3 × 3 = 9'],
      [<Groups key="d" g={4} each={1} size={0.4} />, '4 × 1 = 4'],
    ], [2, 0, 3, 1], 'How many groups? How many in each?', 'First count the groups, then how many in each.'),
    quiz('ml-chk', [
      ['2 groups of 6 = ?', ['8', '12', '26'], 1, '6 + 6.'],
      ['Which means 5 + 5 + 5?', ['5 × 3', '3 × 5', '5 + 3'], 1, '3 groups of 5.'],
      ['4 × 2 = ?', ['6', '8', '42'], 1, '4 groups of 2.'],
    ]),
  ],
  'tb1b-c12-word': [
    example('mw-wk', 'Multiplication word problem', 'Yuna buys 5 packets of stickers. Each packet has 10 stickers. How many stickers does she buy?', [
      ['kai', '5 equal groups of 10.', <Blocks key="a" t={5} places={2} />, null, { top: true }],
      ['bolt', 'Count in tens: 10, 20, 30, 40, 50.', <NumLine key="b" from={0} to={50} step={10} jumps={[0, 1, 2, 3, 4].map((k) => ({ from: 10 * k, to: 10 * k + 10, text: '+10' }))} />, null, { left: true }],
      ['pip', '5 × 10 = *50* stickers.', <Eq key="c">5 × 10 = 50</Eq>],
    ], { payoff: <span>Yuna buys <b>50</b> stickers.</span> }),
    quiz('mw-chk', [
      ['A spider has 8 legs. How many legs do 2 spiders have?', ['10', '16', '6'], 1, '2 groups of 8.'],
      ['There are 4 boxes of 5 crayons. How many crayons?', ['9', '20', '45'], 1, 'Count in fives 4 times.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 13: division
  'tb1b-c13-share': [
    learn('sh-what', 'Sharing equally', [
      ['kai', 'Share 12 sweets *equally* with 3 friends.', <Dots key="a" n={12} cols={6} />, null, { top: true }],
      ['jessie', 'Give one each, round and round.', <Groups key="b" g={3} each={4} size={0.8} />, null, { top: true, left: true }],
      ['pip', 'Each friend gets *4*. *12 ÷ 3 = 4*.', <Eq key="c">12 ÷ 3 = 4</Eq>],
    ], { intro: '*Sharing equally*: everyone gets the *same number*.', payoff: <span>12 shared by 3 = 4 each</span> }),
    quiz('sh-chk', [
      ['10 cookies shared equally by 2. How many each?', ['5', '8', '12'], 0, 'Give one each until none are left.'],
      ['Is this shared equally?', ['yes', 'no'], 1, 'Count each group.', <Row key="b" gap={0.6}><Dots n={3} cols={3} /><Dots n={4} cols={4} /></Row>],
    ]),
  ],
  'tb1b-c13-group': [
    learn('gp-what', 'Putting into equal groups', [
      ['kai', '12 eggs. Put *3* in each box.', <Dots key="a" n={12} cols={6} />, null, { top: true }],
      ['jessie', 'Make groups of 3 until none are left.', <Groups key="b" g={4} each={3} sprite="egg" size={0.7} />, null, { top: true, left: true }],
      ['pip', 'We need *4* boxes. 12 ÷ 3 = 4.', <Eq key="c">12 ÷ 3 = 4</Eq>],
    ], { intro: 'Know how many *in each group*? Find how many *groups*.' }),
    cheat('gp-rem', 'Two kinds of dividing', [
      [<Groups key="a" g={3} each={4} size={0.6} />, '*Sharing*: how many in each group?'],
      [<Groups key="b" g={4} each={3} size={0.6} />, '*Grouping*: how many groups?'],
      [<Eq key="c" size={0.9}>12 ÷ 3 = 4</Eq>, '÷ means *divide*'],
    ], 'Both kinds use ÷!'),
    quiz('gp-chk', [
      ['15 apples, 5 in each bag. How many bags?', ['3', '5', '10'], 0, 'Count in fives to 15.'],
      ['8 socks in pairs. How many pairs?', ['2', '4', '6'], 1, 'A pair is 2.'],
    ]),
  ],
  'tb1b-c13-stories': [
    example('ds-wk', 'A division story', 'Theo has 16 marbles. He puts them equally into 4 bags. How many marbles are in each bag?', [
      ['kai', 'Share 16 equally into 4 bags.', <Dots key="a" n={16} cols={8} />, null, { top: true }],
      ['bolt', 'One into each bag, again and again.', <Groups key="b" g={4} each={4} sprite="marble" size={0.6} />, null, { left: true }],
      ['pip', '16 ÷ 4 = *4* marbles each.', <Eq key="c">16 ÷ 4 = 4</Eq>],
    ], { payoff: <span>There are <b>4</b> marbles in each bag.</span> }),
    oops('ds-wo', 'Equal means equal', [
      ['bolt', '10 shared by 2: 6 and 4!', <Row key="a" gap={0.6}><Dots n={6} cols={3} /><Dots n={4} cols={2} /></Row>, 'wrong'],
      ['pip', 'Equal shares: *5 and 5*.', <Groups key="b" g={2} each={5} size={0.7} />, 'right', { left: true }],
    ], { intro: 'In equal sharing, every group has the *same number*.' }),
    quiz('ds-chk', [
      ['20 stickers shared equally by 4 children. How many each?', ['4', '5', '16'], 1, '4 groups. How many in each?'],
      ['6 ÷ 2 = ?', ['3', '4', '8'], 0, 'Share 6 into 2 groups.'],
    ]),
  ],
  'tb1b-c13-word': [
    example('dw-wk', 'Division word problem', '35 cookies are packed in bags of 5. How many bags are there?', [
      ['kai', 'Groups of 5. How many groups?', <Groups key="a" g={7} each={5} sprite="biscuit" size={0.5} />, null, { top: true, wide: true }],
      ['pip', 'Count in fives to 35: *7* bags.', <NumLine key="b" from={0} to={35} every={5} jumps={[0, 1, 2, 3, 4, 5, 6].map((k) => ({ from: 5 * k, to: 5 * k + 5 }))} />, null, { left: true }],
    ], { payoff: <span>35 ÷ 5 = <b>7</b> bags</span> }),
    quiz('dw-chk', [
      ['18 chairs in rows of 2. How many rows?', ['9', '16', '20'], 0, 'Count in twos to 18.'],
      ['40 pencils in boxes of 10. How many boxes?', ['4', '30', '50'], 0, 'Count in tens to 40.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 14: time
  'tb1b-c14-hour': [
    learn('ck-hands', 'O’clock and half past', [
      ['kai', '*Short hand*: hour. *Long hand*: minutes.', <Clock key="a" h={3} m={0} />, null, { top: true }],
      ['jessie', 'Long hand on *12*: it is *3 o’clock*.', <Clock key="b" h={3} m={0} />, null, { left: true }],
      ['pip', 'Long hand on *6*: *half past 3*.', <Clock key="c" h={3} m={30} />],
    ], { intro: 'The *long hand* tells o’clock or half past. The *short hand* tells the hour.', payoff: <span>3 o’clock · half past 3 (3.30)</span> }),
    oops('ck-wo', 'Half past: the hour it passed', [
      ['bolt', 'The short hand is near 4. Half past 4!', <Clock key="a" h={3} m={30} />, 'wrong'],
      ['pip', 'It has *passed 3*, not reached 4: *half past 3*.', <Clock key="b" h={3} m={30} />, 'right', { left: true }],
    ], { intro: 'At half past, the hour hand is *between* two numbers.' }),
    quiz('ck-chk', [
      ['What time is it?', ['8 o’clock', '12 o’clock', 'half past 8'], 0, 'Where does the long hand point?', <Clock key="a" h={8} m={0} />],
      ['What time is it?', ['half past 6', 'half past 5', '6 o’clock'], 1, 'Which number has the short hand passed?', <Clock key="b" h={5} m={30} />],
    ]),
  ],
  'tb1b-c14-five': [
    learn('fv-how', 'Time to 5 minutes', [
      ['kai', 'From one number to the next is *5 minutes*.', <Clock key="a" h={2} m={5} fives />, null, { top: true }],
      ['jessie', 'Count the long hand in fives: 5, 10, 15, 20.', <Clock key="b" h={2} m={20} fives />, null, { top: true, left: true }],
      ['pip', 'Past 2, and 20 minutes: *2.20*.', <Eq key="c" size={1.2}>2.20</Eq>],
    ], { intro: 'Write the hour, a dot, then the *minutes*: 2.20.', payoff: <span>5 minutes past 2 is written 2.05</span> }),
    example('fv-wk', 'Read the time', 'What time does the clock show?', [
      ['kai', 'The short hand has passed *7*.', <Clock key="a" h={7} m={40} fives />, null, { top: true }],
      ['pip', 'Long hand at 8: 8 fives = *40*. It is 7.40.', <Eq key="b" size={1.2}>7.40</Eq>, null, { left: true }],
    ], { payoff: <span>7.40: forty minutes past seven</span> }),
    oops('fv-wo', 'Each number is 5 minutes', [
      ['bolt', 'Long hand at 4. It is 2.04!', <Scrawl key="a" note="each number is 5 minutes">2.04</Scrawl>, 'wrong'],
      ['pip', '4 fives = 20. It is *2.20*.', <Clock key="b" h={2} m={20} fives />, 'right', { left: true }],
    ], { intro: 'For the long hand, each number means *5 minutes*.' }),
    quiz('fv-chk', [
      ['What time is it?', ['10.03', '10.15', '3.10'], 1, 'Count the long hand in fives.', <Clock key="a" h={10} m={15} fives />],
      ['At 6.45, where is the long hand?', ['at 6', 'at 9', 'at 4'], 1, '45 is 9 fives.'],
      ['How many minutes in 1 hour?', ['10', '60', '100'], 1, 'Once round the clock.'],
    ]),
  ],
  'tb1b-c14-ampm': [
    learn('ap-what', 'a.m. and p.m.', [
      ['kai', '7 o’clock comes *twice* a day!', <Row key="a" gap={1}><Sprite name="sun" size={4} /><Sprite name="star" size={4} /></Row>, null, { top: true }],
      ['jessie', '*a.m.*: midnight to noon. The morning.', <Stack key="b" gap={0.3}><Sprite name="sun" size={3.6} /><Eq>7.00 a.m.</Eq></Stack>, null, { left: true }],
      ['pip', '*p.m.*: noon to midnight. Afternoon and night.', <Stack key="c" gap={0.3}><Sprite name="star" size={3.6} /><Eq>7.00 p.m.</Eq></Stack>],
    ], { intro: '*a.m.* is before noon. *p.m.* is after noon.' }),
    truefalse('ap-tf', 'Is it true?', [
      ['Breakfast at 7.00 is 7.00 a.m.', true, 'Breakfast is in the morning.'],
      ['Lunch at 12.30 is 12.30 a.m.', false, 'It is after noon: 12.30 p.m.'],
      ['Bedtime at 9.00 at night is 9.00 p.m.', true, 'Night is after noon.'],
    ]),
    quiz('ap-chk', [
      ['School starts at 7.30 in the morning. Write it.', ['7.30 a.m.', '7.30 p.m.'], 0, 'Morning is before noon.'],
      ['Dinner at 7.00 in the evening. Write it.', ['7.00 a.m.', '7.00 p.m.'], 1, 'Evening is after noon.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 15: money
  'tb1b-c15-count': [
    learn('my-coins', 'Coins and notes', [
      ['kai', 'Our coins. *¢* means cents.', <CashRow key="a" cs={[5, 10, 20, 50, 100]} />, null, { top: true, wide: true }],
      ['jessie', 'Our notes. *$* means dollars.', <CashRow key="b" cs={[200, 500, 1000]} />, null, { top: true, left: true }],
      ['pip', '*100 cents = $1*.', <Eq key="c">100¢ = $1</Eq>],
    ], { intro: 'We count money in *cents (¢)* and *dollars ($)*.' }),
    example('my-wk', 'Count the money', 'How much money is there?', [
      ['kai', 'Start with the coin worth the *most*.', <CashRow key="a" cs={[50, 20, 20, 5]} />, null, { top: true }],
      ['pip', 'Count on: 50¢, 70¢, 90¢, *95¢*.', <NumLine key="b" from={50} to={100} every={10} jumps={[{ from: 50, to: 70, text: '+20' }, { from: 70, to: 90, text: '+20' }, { from: 90, to: 95, text: '+5' }]} marks={[{ v: 95, text: '95', colour: G }]} />, null, { left: true }],
    ], { payoff: <span>There is <b>95¢</b>.</span> }),
    quiz('my-chk', [
      ['How much is this?', ['80¢', '30¢', '70¢'], 0, '50¢, 70¢, 80¢.', <CashRow key="a" cs={[50, 20, 10]} />],
      ['How much is this?', ['$17', '$8', '$15'], 0, '$10, $15, $17.', <CashRow key="b" cs={[1000, 500, 200]} />],
      ['How many cents make $1?', ['10', '100', '50'], 1, '100¢ = $1.'],
    ]),
  ],
  'tb1b-c15-exchange': [
    learn('xc-what', 'Exchanging money', [
      ['kai', '$1 can be two 50¢ coins.', <Row key="a" gap={0.5}><CashRow cs={[100]} /><Cap>=</Cap><CashRow cs={[50, 50]} /></Row>, null, { top: true }],
      ['jessie', 'Or five 20¢ coins!', <CashRow key="b" cs={[20, 20, 20, 20, 20]} />, null, { top: true, left: true, wide: true }],
      ['pip', '$10 is two $5 notes.', <Row key="c" gap={0.5}><CashRow cs={[1000]} /><Cap>=</Cap><CashRow cs={[500, 500]} /></Row>, null, { wide: true }],
    ], { intro: 'When we exchange, the *amount* stays the same.' }),
    quiz('xc-chk', [
      ['How many 10¢ coins make 50¢?', ['5', '10', '2'], 0, 'Count in tens to 50.'],
      ['How many $2 notes make $10?', ['2', '5', '8'], 1, 'Count in twos to 10.'],
    ]),
  ],
  'tb1b-c15-compare': [
    learn('mc-how', 'Comparing amounts', [
      ['kai', 'Who has more? Count each first.', <Stack key="a" gap={0.4}><CashRow cs={[50, 20]} /><CashRow cs={[20, 20, 20, 10]} /></Stack>, null, { top: true }],
      ['jessie', '70¢ and 70¢. The *same*!', <Eq key="b">70¢ = 70¢</Eq>, null, { left: true }],
      ['pip', 'The ball costs less. It is *cheaper*.', <Row key="c" gap={0.6}><Stack gap={0.2}><Sprite name="teddy" size={3.4} /><Eq size={0.8}>$8</Eq></Stack><Stack gap={0.2}><Sprite name="ball" size={3.4} /><Eq size={0.8}>$5</Eq></Stack></Row>],
    ], { intro: '*Count* each amount, then compare.' }),
    oops('mc-wo', 'More coins is not more money', [
      ['bolt', '5 coins beat 2 coins!', <Stack key="a" gap={0.4}><CashRow cs={[10, 10, 10, 10, 10]} /><CashRow cs={[100, 100]} /></Stack>, 'wrong'],
      ['pip', '50¢ is less than $2. *$2 is more*.', <Eq key="b">50¢ &lt; $2</Eq>, 'right', { left: true }],
    ], { intro: 'Count the *value*, not the number of coins.' }),
    quiz('mc-chk', [
      ['Which is more?', ['$2', '90¢'], 0, '$2 is 200¢.'],
      ['A book costs $6. A game costs $9. Which is cheaper?', ['the book', 'the game'], 0, 'Cheaper costs less.'],
    ]),
  ],
  'tb1b-c15-addsub': [
    learn('ms-how', 'Adding and subtracting money', [
      ['kai', 'Add cents like numbers.', <Eq key="a">30¢ + 45¢ = 75¢</Eq>, null, { top: true }],
      ['jessie', 'Pay $10 for a $7 toy. The *change*?', <Row key="b" gap={0.5}><CashRow cs={[1000]} /><Cap>− $7</Cap></Row>, null, { top: true, left: true }],
      ['pip', '$10 − $7 = *$3* change.', <CashRow key="c" cs={[200, 100]} />],
    ], { intro: 'Add for a *total*. Subtract for *change* or what is *left*.', payoff: <span>Write ¢ or $ in every answer.</span> }),
    example('ms-wk', 'How much altogether?', 'A pen costs 65¢. An eraser costs 30¢. How much do they cost altogether?', [
      ['kai', '*Altogether*: add.', <Row key="a" gap={0.6}><Stack gap={0.2}><Sprite name="pencil" size={3} /><Eq size={0.8}>65¢</Eq></Stack><Stack gap={0.2}><Sprite name="block" size={3} /><Eq size={0.8}>30¢</Eq></Stack></Row>, null, { top: true }],
      ['pip', '65 + 30 = *95*. 95¢!', <Vert key="b" rows={['65', '30']} op="+" ans="95" />, null, { left: true }],
    ], { payoff: <span>They cost <b>95¢</b> altogether.</span> }),
    quiz('ms-chk', [
      ['$15 + $4 = ?', ['$19', '$11', '$55'], 0, 'Add like numbers.'],
      ['Owen has 90¢. He spends 40¢. How much is left?', ['50¢', '130¢', '40¢'], 0, 'Left: subtract.'],
      ['A cap costs $8. Nora pays $10. Her change?', ['$18', '$2', '$3'], 1, '$10 − $8.'],
    ]),
  ],
}
