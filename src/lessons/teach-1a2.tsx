import type { SlideDef } from './decks'
import { Cap, Eq, Row } from './teach'
import { Bond, Frames, PicGraph, Things } from './teach-vis'
import { BigNum, Blocks, Expand, PlaceChart, Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { NumLine } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 1A, chapters 6 to 9, as comic strips: numbers
 * to 20, adding and subtracting within 20, picture graphs, numbers to 100.
 */

const R = '#e8423f'
const B = '#3d7be0'
const G = '#2f8a42'

/** Two numbers on tens-and-ones charts, one above the other, for comparing. */
const Two = ({ a, b, hi, glow }: { a: string; b: string; hi?: number; glow?: number[] }) => (
  <Stack gap={0.5}>
    <PlaceChart digits={a.split('').map(Number)} abbr hi={hi} glow={glow} size={0.85} />
    <PlaceChart digits={b.split('').map(Number)} abbr hi={hi} glow={glow} size={0.85} />
  </Stack>
)

const FRUIT: [string, number][] = [['apple', 5], ['banana', 3], ['pear', 6]]
const PETS: [string, number][] = [['cats', 7], ['dogs', 4], ['fish', 2]]

export const TEACH_1A2: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 6: numbers to 20
  'tb1a-c6-count': [
    learn('t-ten', 'Ten and some more', [
      ['kai', 'Past 10? Fill a *ten frame* first.', <Frames key="a" n={10} n2={3} />, null, { top: true }],
      ['pip', '1 ten and 3 ones make *13*.', <Bond key="b" whole={13} a={10} b={3} />, null, { left: true }],
      ['bolt', 'Tens on the left, ones on the right.', <PlaceChart key="c" digits={[1, 3]} values />],
    ], { intro: '11 to 19 are *1 ten* and some *ones*.', payoff: <span>13 = 1 ten and 3 ones = 10 + 3</span> }),
    learn('t-twenty', 'Up to twenty', [
      ['jessie', 'Two full ten frames. How many?', <Frames key="a" n={20} />, null, { top: true }],
      ['kai', '*2 tens* and *0 ones* is *20*.', <PlaceChart key="b" digits={[2, 0]} glow={[1]} />, null, { left: true }],
    ], { intro: '*20* is two tens. We say *twenty*.', payoff: <span>eleven, twelve, thirteen … nineteen, twenty</span> }),
    example('t-wk', 'Count a big group', 'How many crayons are there?', [
      ['kai', 'Make a group of *10* first.', <Things key="a" n={14} sprite="crayon" cols={7} />, null, { top: true }],
      ['bolt', '10, and 4 more: 11, 12, 13, 14.', <Frames key="b" n={10} n2={4} />, null, { left: true }],
      ['pip', '1 ten and 4 ones: *14*, fourteen.', <PlaceChart key="c" digits={[1, 4]} />],
    ], { payoff: <span>There are <b>14</b> crayons.</span> }),
    oops('t-wo', 'Write the tens digit first', [
      ['bolt', 'I hear “seven” first. Seventeen is 71!', <Scrawl key="a" note="digits swapped">71</Scrawl>, 'wrong'],
      ['pip', 'Seventeen is 1 ten and 7 ones: *17*.', <PlaceChart key="b" digits={[1, 7]} hi={0} />, 'right', { left: true }],
    ], { intro: 'The *tens* digit is always written on the *left*.' }),
    match('t-match', 'Numerals and words', [
      ['12', 'twelve'],
      ['15', 'fifteen'],
      ['19', 'nineteen'],
      ['20', 'twenty'],
    ], [3, 0, 2, 1], 'Match each number to its word.', 'Say the number out loud.'),
    quiz('t-chk', [
      ['How many?', ['17', '18', '8'], 1, '1 full ten and how many more?', <Frames key="a" n={10} n2={8} />],
      ['15 is ? ten and ? ones.', ['1 ten, 5 ones', '5 tens, 1 one', '15 tens'], 0, 'The left digit is the tens.'],
      ['Write *nineteen*.', ['91', '19', '9'], 1, '1 ten and 9 ones.'],
    ]),
  ],
  'tb1a-c6-compare': [
    learn('c-tens', 'Compare tens, then ones', [
      ['kai', 'Which is greater, 14 or 17?', <Two key="a" a="14" b="17" />, null, { top: true }],
      ['jessie', 'Both have *1 ten*. Look at the ones.', <Two key="b" a="14" b="17" glow={[0]} />, null, { top: true, left: true }],
      ['pip', '7 ones > 4 ones. *17 is greater*.', <Two key="c" a="14" b="17" hi={1} />],
    ], { intro: 'Compare the *tens* first. If they are the same, compare the *ones*.', payoff: <span>17 is greater than 14</span> }),
    learn('c-order', 'Ordering and patterns', [
      ['bolt', 'Order 16, 11, 19, from the *smallest*.', <NumLine key="a" from={10} to={20} marks={[{ v: 11, text: '11', colour: B }, { v: 16, text: '16', colour: G }, { v: 19, text: '19', colour: R }]} />, null, { top: true }],
      ['kai', '12, 14, 16, 18: each is *2 more*.', <NumLine key="b" from={10} to={20} jumps={[{ from: 12, to: 14, text: '+2' }, { from: 14, to: 16, text: '+2' }, { from: 16, to: 18, text: '+2' }]} />, null, { top: true, left: true }],
    ], { intro: 'Smaller numbers are further *left* on the number line.', payoff: <span>smallest → greatest: 11, 16, 19</span> }),
    oops('c-wo', 'Read the question', [
      ['bolt', 'Order from the *greatest*: 11, 16, 19.', <Scrawl key="a" note="that is smallest first">11, 16, 19</Scrawl>, 'wrong'],
      ['pip', 'Greatest first: *19, 16, 11*.', <Eq key="b">19, 16, 11</Eq>, 'right', { left: true }],
    ], { intro: 'Check: *smallest* first, or *greatest* first?' }),
    truefalse('c-tf', 'Is it true?', [
      ['13 is smaller than 18.', true, 'Same tens. 3 ones < 8 ones.'],
      ['9 is greater than 12.', false, '12 has a ten. 9 has no tens.'],
      ['The next number in 11, 13, 15 is 17.', true, 'Each number is 2 more.'],
      ['1 more than 19 is 110.', false, '1 more than 19 is 20.'],
    ]),
    quiz('c-chk', [
      ['Which is *smaller*?', ['18', '13'], 1, 'Same tens. Compare the ones.'],
      ['Order from the smallest: 20, 15, 17', ['15, 17, 20', '20, 17, 15', '17, 15, 20'], 0, 'Find the smallest first.'],
      ['What comes next? 11, 13, 15, ?', ['16', '17', '18'], 1, 'Each number is 2 more.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: adding and subtracting within 20
  'tb1a-c7-add': [
    learn('ad-ten', 'Make 10 to add', [
      ['kai', '8 + 5. Fill the ten frame first!', <Frames key="a" n={8} n2={5} frames={2} />, null, { top: true }],
      ['jessie', '8 needs *2 more*. Split 5 into 2 and 3.', <Bond key="b" whole={5} a={2} b={3} hi="a" />, null, { top: true, left: true }],
      ['pip', '8 + 2 = 10. Then 10 + 3 = *13*.', <Frames key="c" n={10} n2={3} />],
    ], { intro: 'The *make 10* method: fill up to 10, then add the rest.', payoff: <span>8 + 5 = 8 + 2 + 3 = 10 + 3 = 13</span> }),
    learn('ad-other', 'Doubles and adding ones', [
      ['bolt', '*Doubles*: 6 + 6 = 12.', <Row key="a" gap={0.4}><Frames n={6} /><Frames n={6} /></Row>, null, { top: true }],
      ['kai', '6 + 7 is *one more*: 13.', <Eq key="b">6 + 7 = 13</Eq>, null, { left: true }],
      ['pip', '12 + 5: 2 + 5 = 7, so *17*.', <Bond key="c" whole={12} a={10} b={2} hi="b" />, null, { top: true }],
    ], { intro: 'Use facts you *know* to add quickly.', payoff: <span>6 + 6 = 12 · 6 + 7 = 13 · 12 + 5 = 17</span> }),
    example('ad-wk', 'Make 10', '7 + 6 = ?', [
      ['kai', '7 needs *3* more to make 10.', <Frames key="a" n={7} n2={6} frames={2} />, null, { top: true }],
      ['bolt', 'Split 6 into 3 and 3.', <Bond key="b" whole={6} a={3} b={3} hi="a" />, null, { left: true }],
      ['pip', '7 + 3 = 10. 10 + 3 = *13*.', <Frames key="c" n={10} n2={3} />],
    ], { payoff: <span>7 + 6 = 13</span> }),
    cheat('ad-rem', 'Adding within 20', [
      [<Frames key="a" n={10} n2={3} />, '*Make 10*, then add the rest'],
      [<NumLine key="b" from={8} to={13} jumps={[{ from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 12 }]} />, '*Count on* from the greater number'],
      [<Eq key="c" size={0.9}>5 + 5 = 10</Eq>, '*Doubles* and doubles plus 1'],
    ], 'Pick the quickest way!'),
    truefalse('ad-tf', 'Is it true?', [
      ['9 + 4 = 13', true, '9 + 1 = 10, then 10 + 3 = 13.'],
      ['8 + 8 = 15', false, 'A double: 8 + 8 = 16.'],
      ['14 + 5 = 19', true, '4 + 5 = 9, so 19.'],
    ]),
    quiz('ad-chk', [
      ['9 + 4 = ?', ['12', '13', '14'], 1, '9 needs 1 to make 10.'],
      ['14 + 5 = ?', ['19', '18', '91'], 0, 'Add the ones: 4 + 5.'],
      ['8 + 8 = ?', ['16', '18', '88'], 0, 'A double.'],
      ['6 + 7 = ?', ['12', '13', '14'], 1, 'Double 6, and one more.'],
    ]),
  ],
  'tb1a-c7-sub': [
    learn('su-ten', 'Subtract from the ten', [
      ['kai', '14 − 6. Only 4 ones. Not enough!', <Frames key="a" n={10} n2={4} />, null, { top: true }],
      ['jessie', 'Split 14 into *10 and 4*.', <Bond key="b" whole={14} a={10} b={4} hi="a" />, null, { top: true, left: true }],
      ['pip', '10 − 6 = 4. Then 4 + 4 = *8*.', <Frames key="c" n={10} n2={4} cross={6} crossAt={4} />],
    ], { intro: 'Not enough ones? Take away from the *ten*.', payoff: <span>14 − 6: 10 − 6 = 4, 4 + 4 = 8</span> }),
    learn('su-other', 'Other ways to subtract', [
      ['bolt', '17 − 3: take from the ones. 7 − 3 = 4.', <Bond key="a" whole={17} a={10} b={7} hi="b" />, null, { top: true }],
      ['kai', 'So 17 − 3 = *14*.', <Eq key="b">17 − 3 = 14</Eq>, null, { left: true }],
      ['pip', '15 − 13: close numbers. Count on 2!', <NumLine key="c" from={10} to={16} jumps={[{ from: 13, to: 14 }, { from: 14, to: 15 }]} />, null, { top: true }],
    ], { intro: 'Enough ones? Just subtract the *ones*.' }),
    example('su-wk', 'Subtract from the ten', '15 − 7 = ?', [
      ['kai', '5 ones is not enough to take 7.', <Bond key="a" whole={15} a={10} b={5} />, null, { top: true }],
      ['bolt', 'Take 7 from the ten: 10 − 7 = 3.', <Frames key="b" n={10} n2={5} cross={7} crossAt={3} />, null, { left: true }],
      ['pip', 'Add the ones back: 3 + 5 = *8*.', <Eq key="c">3 + 5 = 8</Eq>],
    ], { payoff: <span>15 − 7 = 8</span> }),
    oops('su-wo', 'Do not swap the ones', [
      ['bolt', '13 − 6: 6 − 3 = 3. So 13!', <Scrawl key="a" note="took 3 from 6">13 − 6 = 13</Scrawl>, 'wrong'],
      ['pip', '10 − 6 = 4, and 4 + 3 = *7*.', <Frames key="b" n={10} n2={3} cross={6} crossAt={4} />, 'right', { left: true }],
    ], { intro: 'We take 6 *from* 13. We do not take 3 from 6.' }),
    truefalse('su-tf', 'Is it true?', [
      ['12 − 5 = 7', true, '10 − 5 = 5, and 5 + 2 = 7.'],
      ['18 − 4 = 12', false, '8 − 4 = 4, so 14.'],
      ['16 − 9 = 7', true, '10 − 9 = 1, and 1 + 6 = 7.'],
    ]),
    quiz('su-chk', [
      ['12 − 5 = ?', ['7', '8', '3'], 0, '10 − 5, then add the 2.'],
      ['18 − 4 = ?', ['12', '14', '22'], 1, 'Take from the ones: 8 − 4.'],
      ['16 − 9 = ?', ['6', '7', '13'], 1, '10 − 9, then add the 6.'],
      ['20 − 10 = ?', ['0', '10', '30'], 1, '2 tens take away 1 ten.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: picture graphs
  'tb1a-c8-graphs': [
    learn('pg-read', 'Reading a picture graph', [
      ['kai', 'Which fruit do we like best?', <PicGraph key="a" title="Fruits we like" icon="apple" rows={FRUIT} unit="child" />, null, { top: true, wide: true }],
      ['pip', 'Each picture is *1 child*. Count each row.', <PicGraph key="b" title="Fruits we like" icon="apple" rows={FRUIT} unit="child" hi={2} />, null, { left: true, wide: true }],
    ], { intro: 'A *picture graph* uses pictures to show *how many*.', payoff: <span>pear: 6 children, the most</span> }),
    learn('pg-cmp', 'Most, fewest, how many more', [
      ['jessie', 'The *shortest* row is the *fewest*: banana.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={FRUIT} unit="child" hi={1} />, null, { top: true, wide: true }],
      ['bolt', 'How many more like pears than bananas?', <Eq key="b">6 − 3 = 3</Eq>, null, { left: true }],
    ], { intro: 'Compare the rows. *How many more* means subtract.', payoff: <span>3 more children like pears than bananas</span> }),
    example('pg-wk', 'Questions from a graph', 'How many more cats than dogs are there?', [
      ['kai', 'Count the cats and the dogs.', <PicGraph key="a" title="Our pets" icon="cat" rows={PETS} unit="pet" />, null, { top: true, wide: true }],
      ['pip', '7 cats, 4 dogs. 7 − 4 = *3*.', <Eq key="b">7 − 4 = 3</Eq>, null, { left: true }],
    ], { payoff: <span>There are <b>3</b> more cats than dogs.</span> }),
    truefalse('pg-tf', 'Is it true?', [
      ['5 children like apples.', true, 'Count the apple row: 5.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={FRUIT} unit="child" />],
      ['Banana is liked the most.', false, 'The banana row is the shortest. Pear is the most.'],
      ['There are 14 children altogether.', true, '5 + 3 + 6 = 14.'],
    ]),
    quiz('pg-chk', [
      ['Which pet is the *fewest*?', ['cats', 'dogs', 'fish'], 2, 'Find the shortest row.', <PicGraph key="a" title="Our pets" icon="cat" rows={PETS} unit="pet" />],
      ['How many pets are there altogether?', ['11', '13', '7'], 1, '7 + 4 + 2.'],
      ['How many fewer fish than dogs?', ['2', '6', '4'], 0, '4 − 2.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: numbers to 100
  'tb1a-c9-count': [
    learn('h-tens', 'Counting in tens', [
      ['kai', 'Lots of cubes! Make *groups of ten*.', <Blocks key="a" t={3} o={4} places={2} />, null, { top: true }],
      ['jessie', 'Count the tens: 10, 20, 30. Then 31, 32, 33, 34.', <NumLine key="b" from={0} to={40} step={10} jumps={[{ from: 0, to: 10 }, { from: 10, to: 20 }, { from: 20, to: 30 }, { from: 30, to: 34, text: '+4' }]} marks={[{ v: 34, text: '34', colour: G }]} />, null, { top: true, left: true }],
      ['pip', '3 tens and 4 ones is *34*.', <PlaceChart key="c" digits={[3, 4]} values />],
    ], { intro: 'Count the *tens* first, then the *ones*.', payoff: <span>10 tens make 100: one hundred</span> }),
    learn('h-words', 'Reading and writing to 100', [
      ['bolt', 'Say the tens, then the ones.', <BigNum key="a" n="47" point={0} label="tens" size={1.3} />, null, { top: true }],
      ['kai', 'The 4 is worth *40*. The 7 is worth *7*.', <Expand key="b" n="47" />, null, { left: true }],
      ['pip', '47 is *forty-seven*. Mind the hyphen!', <Stack key="c" gap={0.3}><Eq>47</Eq><Cap>forty-seven</Cap></Stack>],
    ], { intro: 'The *tens digit* is on the left. Its value is tens.', payoff: <span>forty · fifty · sixty · seventy · eighty · ninety</span> }),
    example('h-wk', 'Tens and ones', 'How many tens and ones are in 82? Write it in words.', [
      ['kai', 'The left digit is the tens: *8 tens*.', <Blocks key="a" t={8} o={2} places={2} />, null, { top: true }],
      ['bolt', '82 = 80 + 2', <Expand key="b" n="82" />, null, { left: true }],
      ['pip', 'Tens word, a hyphen, the ones word.', <Cap key="c">eighty-two</Cap>],
    ], { payoff: <span>82 = 8 tens 2 ones = <b>eighty-two</b></span> }),
    oops('h-wo', 'Tens on the left', [
      ['bolt', '5 tens and 3 ones is 35.', <Scrawl key="a" note="digits swapped">35</Scrawl>, 'wrong'],
      ['pip', 'Tens go on the left: *53*.', <PlaceChart key="b" digits={[5, 3]} hi={0} />, 'right', { left: true }],
    ], { intro: '53 and 35 are *different* numbers.' }),
    match('h-match', 'Numbers and words', [
      ['64', 'sixty-four'],
      ['46', 'forty-six'],
      ['60', 'sixty'],
      ['14', 'fourteen'],
    ], [1, 3, 0, 2], 'Watch which digit is the tens.', 'The tens word comes first.'),
    quiz('h-chk', [
      ['7 tens and 6 ones = ?', ['67', '76', '13'], 1, 'Tens digit on the left.'],
      ['Write *sixty-nine*.', ['96', '609', '69'], 2, '6 tens, 9 ones.'],
      ['What is the value of the 9?', ['9', '90', '94'], 1, 'Which place is the 9 in?', <BigNum key="c" n="94" point={0} size={0.9} />],
      ['How many tens make 100?', ['10', '100', '1'], 0, 'Count in tens to 100.'],
    ]),
  ],
  'tb1a-c9-patterns': [
    learn('np-rule', 'Number patterns', [
      ['kai', '20, 30, 40, 50. What changes?', <NumLine key="a" from={0} to={70} step={10} jumps={[{ from: 20, to: 30, text: '+10' }, { from: 30, to: 40, text: '+10' }, { from: 40, to: 50, text: '+10' }]} />, null, { top: true }],
      ['pip', 'Each is *10 more*. Next is *60*.', <Eq key="b">50 + 10 = 60</Eq>, null, { left: true }],
      ['bolt', '45, 43, 41: each is *2 less*.', <NumLine key="c" from={36} to={46} jumps={[{ from: 45, to: 43, text: '−2', colour: R }, { from: 43, to: 41, text: '−2', colour: R }, { from: 41, to: 39, text: '−2', colour: R }]} />, null, { top: true }],
    ], { intro: 'In a pattern, the numbers change by the *same amount* each time.', payoff: <span>Find the rule, then use it.</span> }),
    example('np-wk', 'Find the missing number', '64, 69, ?, 79, 84', [
      ['kai', 'How much from 64 to 69?', <NumLine key="a" from={60} to={85} every={5} jumps={[{ from: 64, to: 69, text: '+5' }]} />, null, { top: true }],
      ['bolt', 'Check: 79 to 84 is also +5.', <NumLine key="b" from={60} to={85} every={5} jumps={[{ from: 79, to: 84, text: '+5' }]} />, null, { left: true }],
      ['pip', '69 + 5 = *74*.', <NumLine key="c" from={60} to={85} every={5} jumps={[{ from: 69, to: 74, text: '+5', colour: G }]} marks={[{ v: 74, text: '74', colour: G }]} />],
    ], { payoff: <span>64, 69, <b>74</b>, 79, 84</span> }),
    truefalse('np-tf', 'Is it true?', [
      ['15, 20, 25, 30: the next number is 35.', true, 'Each number is 5 more.'],
      ['90, 80, 70: the next number is 80.', false, 'Each is 10 less: 60.'],
      ['52, 54, 56, 58: the rule is add 2.', true, 'Each number is 2 more.'],
    ]),
    quiz('np-chk', [
      ['What comes next? 15, 20, 25, 30, ?', ['31', '35', '40'], 1, 'Each is 5 more.'],
      ['What comes next? 90, 80, 70, ?', ['60', '69', '80'], 0, 'Each is 10 less.'],
      ['What is the rule? 52, 54, 56, 58', ['add 1', 'add 2', 'take away 2'], 1, 'How much does each number change?'],
    ]),
  ],
  'tb1a-c9-compare': [
    learn('hc-tens', 'Compare the tens first', [
      ['kai', 'Which is greater: 46 or 39?', <Two key="a" a="46" b="39" />, null, { top: true }],
      ['pip', '4 tens > 3 tens. *46 is greater*!', <Two key="b" a="46" b="39" hi={0} />, null, { left: true }],
      ['bolt', 'Same tens? Compare the ones: 58 > 54.', <Two key="c" a="58" b="54" hi={1} />],
    ], { intro: 'Tens are worth more than ones. Compare the *tens* first.', payoff: <span>46 &gt; 39 · 58 &gt; 54</span> }),
    learn('hc-ten', '10 more and 10 less', [
      ['jessie', '10 more than 46? The tens digit goes up.', <NumLine key="a" from={30} to={60} every={10} jumps={[{ from: 46, to: 56, text: '+10' }]} marks={[{ v: 56, text: '56', colour: G }]} />, null, { top: true }],
      ['kai', '10 less than 46 is *36*.', <NumLine key="b" from={30} to={60} every={10} jumps={[{ from: 46, to: 36, text: '−10', colour: R }]} marks={[{ v: 36, text: '36', colour: R }]} />, null, { left: true }],
    ], { intro: '10 more or 10 less changes only the *tens digit*.' }),
    oops('hc-wo', 'Tens before ones', [
      ['bolt', '9 > 1, so 29 > 31!', <Scrawl key="a" note="looked at the ones first">29 &gt; 31</Scrawl>, 'wrong'],
      ['pip', '3 tens > 2 tens. *31 > 29*.', <Two key="b" a="31" b="29" hi={0} />, 'right', { left: true }],
    ], { intro: 'Always compare the *tens* before the ones.' }),
    truefalse('hc-tf', 'Is it true?', [
      ['72 is greater than 68.', true, '7 tens > 6 tens.'],
      ['10 more than 85 is 86.', false, '10 more changes the tens: 95.'],
      ['1 less than 60 is 59.', true, '59 comes just before 60.'],
    ]),
    quiz('hc-chk', [
      ['Which is *greater*?', ['72', '68'], 0, 'Compare the tens.'],
      ['10 more than 85 = ?', ['86', '95', '185'], 1, 'The tens digit goes up by 1.'],
      ['Order from the greatest: 41, 14, 44', ['44, 41, 14', '14, 41, 44', '41, 44, 14'], 0, 'Tens first, then ones.'],
    ]),
  ],
}
