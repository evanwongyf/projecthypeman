import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row } from './teach'
import { Bond, Dots, Frames, Things } from './teach-vis'
import { ShapeSvg } from './shapes'
import { Sprite } from './pixel'
import { Scrawl, Stack, cheat, example, learn, match, oops, quiz, truefalse } from './teach-comic'
import { NumLine, PairUp } from './teach-comic-pics'

/**
 * Teaching slides for Textbook 1A, chapters 1 to 5, as comic strips: the
 * picture explains, one short line per panel. Chapters 6 to 9 are in
 * teach-1a2.tsx.
 */

const R = '#e8423f'
const B = '#3d7be0'
const G = '#2f8a42'
const Y = '#ffb020'

/** A number bond and its number sentence side by side. */
const BondEq = ({ whole, a, b, eq }: { whole: number | string; a: number | string; b: number | string; eq: string }) => (
  <Row gap={1}>
    <Bond whole={whole} a={a} b={b} size={0.9} />
    <Eq size={0.9}>{eq}</Eq>
  </Row>
)

export const TEACH_1A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 10
  'tb1a-c1-count': [
    learn('n-count', 'How to count', [
      ['kai', 'How many apples are there?', <Things key="a" n={7} sprite="apple" cols={4} />, null, { top: true }],
      ['pip', 'Touch each apple *once*. Say one number each.', <NumLine key="b" from={0} to={7} jumps={[0, 1, 2, 3, 4, 5, 6].map((k) => ({ from: k, to: k + 1 }))} />, null, { top: true, left: true }],
      ['bolt', 'The *last number* tells how many: *7*!', <Row key="c" gap={1}><Things n={7} sprite="apple" cols={4} /><Eq>7</Eq></Row>],
    ], { intro: 'Count each thing *once*. The last number you say is *how many*.', payoff: <span>1, 2, 3, 4, 5, 6, <b>7</b> apples</span>, notes: ['Model touching and moving each apple as you count.'] }),
    learn('n-zero', 'Numerals, words and zero', [
      ['jessie', 'Every number has a *numeral* and a *word*.', <Stack key="a" gap={0.3}><Eq>7</Eq><Cap>seven</Cap></Stack>, null, { top: true }],
      ['kai', 'An empty plate. How many cupcakes?', <Col key="b"><div style={{ width: '8em', height: '5em', border: '0.18em dashed #8a93b0', borderRadius: '50%' }} /></Col>, null, { top: true, left: true }],
      ['pip', 'Nothing at all is *zero*. We write *0*.', <Eq key="c" size={1.4}>0</Eq>],
    ], { intro: 'We write numbers as *numerals* (7) and as *words* (seven).', payoff: <span>0 zero · 1 one · 2 two · 3 three · 4 four · 5 five</span> }),
    learn('n-frame', 'The ten frame', [
      ['bolt', 'A ten frame has *2 rows of 5*.', <Frames key="a" n={10} />, null, { top: true }],
      ['jessie', 'A full row and 3 more. That is *8*!', <Frames key="b" n={8} />, null, { left: true }],
      ['kai', 'How many empty squares? *2*. 8 and 2 make 10.', <Frames key="c" n={8} />],
    ], { intro: 'A *ten frame* lets us see a number without counting one by one.', payoff: <span>5 and 3 more = 8</span> }),
    example('n-wk', 'Count and write', 'How many ducks are there? Write the numeral and the word.', [
      ['kai', 'Touch each duck once as you count.', <Things key="a" n={9} sprite="duck" cols={5} />, null, { top: true }],
      ['pip', '1, 2, 3 … 9. The last number is 9.', <NumLine key="b" from={0} to={10} marks={[{ v: 9, text: '9', colour: G }]} jumps={[{ from: 0, to: 9, text: '9 ducks' }]} />, null, { left: true }],
      ['bolt', 'Numeral *9*. Word *nine*.', <Stack key="c" gap={0.3}><Eq size={1.2}>9</Eq><Cap>nine</Cap></Stack>],
    ], { payoff: <span>There are <b>9</b> (nine) ducks.</span> }),
    oops('n-wo', 'Count each thing once', [
      ['bolt', 'I counted 6 stars!', <Scrawl key="a" note="one star counted twice">6</Scrawl>, 'wrong'],
      ['pip', 'Touch and move each star once: *5* stars.', <Things key="b" n={5} sprite="star" cols={5} />, 'right', { left: true }],
    ], { intro: 'Do not *skip* a thing or count it *twice*.' }),
    truefalse('n-tf', 'Is it true?', [
      ['The last number we say tells how many.', true, 'Count 1, 2, 3, 4. There are 4.'],
      ['0 means there is nothing.', true, 'An empty plate has 0 cupcakes.'],
      ['This ten frame shows 6.', false, 'A full row of 5 and 2 more is 7.', <Frames key="c" n={7} />],
      ['Moving the apples changes how many there are.', false, 'Moving does not change the number.'],
    ]),
    match('n-match', 'Numerals and words', [
      ['3', 'three'],
      ['8', 'eight'],
      ['6', 'six'],
      ['10', 'ten'],
    ], [2, 0, 3, 1], 'Match each numeral to its word.', 'Say each number out loud.'),
    quiz('n-chk', [
      ['How many fish?', ['5', '6', '7', '8'], 1, 'Touch each fish once.', <Things key="a" n={6} sprite="fish" cols={6} />],
      ['How many counters?', ['7', '5', '8', '2'], 0, 'A full row of 5, and 2 more.', <Frames key="b" n={7} />],
      ['Which is *eight*?', ['6', '3', '8', '9'], 2, 'Count up: six, seven, eight.'],
      ['How many cupcakes on an empty plate?', ['1', '0', '10'], 1, 'Nothing at all is zero.'],
    ]),
  ],
  'tb1a-c1-compare': [
    learn('cm-match', 'Comparing by matching', [
      ['kai', 'Are there more cupcakes or more cups?', <Stack key="a"><Things n={5} sprite="cupcake" cols={5} /><Things n={3} sprite="cup" cols={5} /></Stack>, null, { top: true }],
      ['pip', 'Match them *one to one*. 2 cupcakes have no cup!', <PairUp key="b" a="cupcake" b="cup" na={5} nb={3} />, null, { left: true }],
      ['bolt', 'There are *more* cupcakes. There are *fewer* cups.', <Row key="c" gap={0.6}><Eq>5</Eq><Cap>is more than</Cap><Eq>3</Eq></Row>],
    ], { intro: 'Match one to one. The group with some *left over* has *more*.', payoff: <span>5 cupcakes are more than 3 cups</span> }),
    learn('cm-same', 'The same number', [
      ['jessie', 'Every cat has a ball. None are left over.', <PairUp key="a" a="cat" b="ball" na={4} nb={4} />, null, { top: true }],
      ['kai', 'The groups are *the same*. 4 is *equal* to 4.', <Row key="b" gap={0.6}><Eq>4</Eq><Cap>=</Cap><Eq>4</Eq></Row>, null, { left: true }],
    ], { intro: 'When every thing has a partner, the numbers are *equal*.' }),
    learn('cm-line', 'Greater, less, 1 more, 1 less', [
      ['bolt', '6 comes *after* 4. 6 is *greater than* 4.', <NumLine key="a" from={0} to={10} marks={[{ v: 4, text: '4', colour: B }, { v: 6, text: '6', colour: R }]} />, null, { top: true }],
      ['pip', '*1 more* than 6 is the next number: 7.', <NumLine key="b" from={0} to={10} jumps={[{ from: 6, to: 7, text: '+1', colour: G }]} marks={[{ v: 7, text: '7', colour: G }]} />, null, { top: true, left: true }],
      ['kai', '*1 less* than 6 is the number before: 5.', <NumLine key="c" from={0} to={10} jumps={[{ from: 6, to: 5, text: '−1', colour: R }]} marks={[{ v: 5, text: '5', colour: R }]} />, null, { top: true }],
    ], { intro: 'Numbers further along the number line are *greater*.', payoff: <span>1 less than 6 is 5 · 1 more than 6 is 7</span> }),
    oops('cm-wo', 'Bigger is not more', [
      ['bolt', 'Elephants are bigger, so 3 elephants are more!', <Stack key="a"><Things n={3} sprite="elephant" cols={5} /><Things n={5} sprite="bee" cols={5} size={0.6} /></Stack>, 'wrong'],
      ['pip', 'Match them. 2 bees are left over: *5 bees are more*.', <PairUp key="b" a="elephant" b="bee" na={3} nb={5} />, 'right', { left: true }],
    ], { intro: 'Count the things. Their *size* does not matter.' }),
    truefalse('cm-tf', 'Is it true?', [
      ['9 is greater than 6.', true, '9 comes after 6 when we count.'],
      ['1 more than 7 is 6.', false, '1 more is the next number: 8.'],
      ['There are fewer pears than bananas.', true, 'Match them: 2 bananas are left over.', <PairUp key="c" a="pear" b="banana" na={4} nb={6} size={2} />],
      ['1 less than 4 is 3.', true, '3 comes just before 4.'],
    ]),
    quiz('cm-chk', [
      ['Which is *greater*?', ['9', '6'], 0, '9 comes after 6 when we count.'],
      ['1 more than 7 = ?', ['6', '8', '9'], 1, 'Say the next number.'],
      ['1 less than 4 = ?', ['5', '2', '3'], 2, 'Say the number before.'],
      ['Which group has *more*?', ['owls', 'kites', 'the same'], 1, 'Match them one to one.', <PairUp key="d" a="owl" b="kite" na={3} nb={5} size={2} />],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: number bonds
  'tb1a-c2-bonds': [
    learn('b-what', 'Parts and whole', [
      ['kai', '7 balloons: 4 red and 3 blue.', <Dots key="a" parts={[[4, R], [3, B]]} cols={7} />, null, { top: true }],
      ['jessie', 'The red and blue groups are the *parts*.', <Stack key="b"><Dots parts={[[4, R]]} cols={4} /><Dots parts={[[3, B]]} cols={3} /></Stack>, null, { left: true }],
      ['pip', 'Together they make the *whole*. This is a *number bond*.', <Bond key="c" whole={7} a={4} b={3} hi="whole" />],
    ], { intro: 'Two *parts* make a *whole*. The whole goes at the top.', payoff: <span>4 and 3 make 7</span> }),
    learn('b-all', 'All the ways to make 5', [
      ['bolt', 'Move one counter at a time across.', <Stack key="a" gap={0.4}><Dots parts={[[5, R]]} cols={5} /><Dots parts={[[4, R], [1, B]]} cols={5} /><Dots parts={[[3, R], [2, B]]} cols={5} /></Stack>, null, { top: true }],
      ['kai', 'Each way is a bond of 5.', <Row key="b" gap={0.6}><Bond whole={5} a={5} b={0} size={0.6} /><Bond whole={5} a={4} b={1} size={0.6} /><Bond whole={5} a={3} b={2} size={0.6} /></Row>, null, { left: true, wide: true }],
    ], { intro: 'A number can be split into two parts in *many ways*.', payoff: <span>5 and 0 · 4 and 1 · 3 and 2 · 2 and 3 · 1 and 4 · 0 and 5</span> }),
    learn('b-ten', 'Bonds of 10', [
      ['jessie', '6 squares are full. How many are empty?', <Frames key="a" n={6} />, null, { top: true }],
      ['pip', '*4* are empty. 6 and 4 make 10!', <Bond key="b" whole={10} a={6} b={4} hi="b" />, null, { left: true }],
    ], { intro: 'The full and empty squares of a ten frame make *10*.', payoff: <span>1 and 9 · 2 and 8 · 3 and 7 · 4 and 6 · 5 and 5</span> }),
    example('b-wk', 'Find the missing part', '9 is made of 6 and what number?', [
      ['kai', '9 is the whole. 6 is one part.', <Bond key="a" whole={9} a={6} b="?" hi="b" />, null, { top: true }],
      ['bolt', 'Count on from 6 to 9: 7, 8, 9.', <NumLine key="b" from={5} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }, { from: 8, to: 9 }]} />, null, { left: true }],
      ['pip', 'That is 3 jumps. The missing part is *3*.', <Bond key="c" whole={9} a={6} b={3} hi="b" />],
    ], { payoff: <span>6 and <b>3</b> make 9</span> }),
    oops('b-wo', 'The whole is the biggest', [
      ['bolt', 'Whole 3, parts 5 and 8.', <Bond key="a" whole={3} a={5} b={8} />, 'wrong'],
      ['pip', 'The whole holds both parts. It goes on top: *8*.', <Bond key="b" whole={8} a={5} b={3} hi="whole" />, 'right', { left: true }],
    ], { intro: 'Both parts are *inside* the whole, so the whole is the biggest number.' }),
    match('b-match', 'Bonds of 10', [
      ['2', '8'],
      ['7', '3'],
      ['4', '6'],
      ['9', '1'],
    ], [1, 3, 0, 2], 'Each pair makes 10.', 'Use a ten frame.'),
    quiz('b-chk', [
      ['8 is made of 5 and ?', ['2', '3', '13'], 1, 'Count on from 5 to 8.', <Bond key="a" whole={8} a={5} b="?" />],
      ['10 is made of 4 and ?', ['6', '5', '4'], 0, 'Count the empty squares.', <Frames key="b" n={4} />],
      ['What is the whole?', ['3', '7', '10'], 1, '2 and 5 make ?', <Bond key="c" whole="?" a={2} b={5} />],
      ['Which is *not* a bond of 6?', ['2 and 4', '3 and 3', '5 and 2'], 2, '5 and 2 make 7.'],
    ]),
  ],
  'tb1a-c2-stories': [
    learn('a-what', 'What adding means', [
      ['kai', '4 friends play. 3 more come. How many now?', <Things key="a" parts={[[4, 'ravi'], [3, 'jessie']]} cols={7} />, null, { top: true }],
      ['pip', 'Put the groups *together*. That is *addition*.', <Bond key="b" whole={7} a={4} b={3} />, null, { left: true }],
      ['bolt', 'We write *4 + 3 = 7*.', <Eq key="c" size={1.1}>4 + 3 = 7</Eq>],
    ], { intro: '*+* means add. *=* means is the same as.', payoff: <span>4 plus 3 equals 7</span> }),
    learn('a-on', 'Count on from the bigger number', [
      ['jessie', '2 + 6. Start at the *bigger* number, 6.', <NumLine key="a" from={0} to={10} marks={[{ v: 6, text: 'start', colour: B }]} />, null, { top: true }],
      ['kai', 'Count on 2: 7, 8.', <NumLine key="b" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} marks={[{ v: 8, text: '8', colour: G }]} />, null, { top: true, left: true }],
      ['pip', 'Adding *0* changes nothing.', <Eq key="c">6 + 0 = 6</Eq>],
    ], { intro: '*Count on* from the bigger number. It is quicker!', payoff: <span>2 + 6 = 8</span> }),
    example('a-wk', 'An addition story', 'There are 5 fish in a tank. Theo puts in 4 more. How many fish are there now?', [
      ['kai', 'More fish are put in. We *add*.', <Things key="a" parts={[[5, 'fish'], [4, 'fish']]} cols={9} />, null, { top: true }],
      ['bolt', 'Start at 5. Count on 4: 6, 7, 8, 9.', <NumLine key="b" from={0} to={10} jumps={[5, 6, 7, 8].map((k) => ({ from: k, to: k + 1 }))} />, null, { left: true }],
      ['pip', '5 + 4 = 9. There are *9* fish.', <Eq key="c">5 + 4 = 9</Eq>],
    ], { payoff: <span>There are <b>9</b> fish in the tank now.</span> }),
    oops('a-wo', 'Do not count the start twice', [
      ['bolt', '5 + 3: 5, 6, 7. So 7!', <Scrawl key="a" note="counted 5 again">5 + 3 = 7</Scrawl>, 'wrong'],
      ['pip', 'Start *at* 5. Count 3 jumps: 6, 7, 8.', <NumLine key="b" from={0} to={10} jumps={[{ from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }]} marks={[{ v: 8, text: '8', colour: G }]} />, 'right', { left: true }],
    ], { intro: 'Count the *jumps* after the first number.' }),
    truefalse('a-tf', 'Is it true?', [
      ['3 + 4 = 7', true, 'Start at 4 and count on 3: 5, 6, 7.'],
      ['6 + 0 = 0', false, 'Adding 0 changes nothing: 6 + 0 = 6.'],
      ['2 + 7 is the same as 7 + 2.', true, 'The parts can swap. Both make 9.'],
      ['5 + 2 = 8', false, 'Start at 5. Count on 2: 6, 7.'],
    ]),
    quiz('a-chk', [
      ['3 + 4 = ?', ['6', '7', '8'], 1, 'Start at 4. Count on 3.'],
      ['6 + 2 = ?', ['8', '4', '9'], 0, 'Start at 6. Count on 2.'],
      ['Hana has 2 red beads and 7 blue beads. How many altogether?', ['5', '9', '10'], 1, 'Start at 7. Count on 2.'],
      ['0 + 8 = ?', ['0', '9', '8'], 2, 'Adding 0 changes nothing.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: subtraction
  'tb1a-c3-bonds': [
    learn('sb-what', 'Taking a part away', [
      ['kai', '8 counters. Take away 3.', <Dots key="a" n={8} cols={8} cross={3} />, null, { top: true }],
      ['pip', '8 is made of 3 and 5. *5* are left.', <Bond key="b" whole={8} a={3} b={5} hi="b" />, null, { left: true }],
      ['bolt', 'We write *8 − 3 = 5*.', <Eq key="c">8 − 3 = 5</Eq>],
    ], { intro: 'Subtracting finds the *missing part*: whole − part = part.', payoff: <span>whole − part = part</span> }),
    example('sb-wk', 'Use a bond to subtract', '10 − 4 = ?', [
      ['jessie', '10 is the whole. 4 is a part.', <Bond key="a" whole={10} a={4} b="?" hi="b" />, null, { top: true }],
      ['kai', '4 and what make 10? Look at the ten frame.', <Frames key="b" n={10} cross={4} />, null, { top: true, left: true }],
      ['pip', '4 and 6 make 10. So 10 − 4 = *6*.', <Bond key="c" whole={10} a={4} b={6} hi="b" />],
    ], { payoff: <span>10 − 4 = 6</span> }),
    truefalse('sb-tf', 'Is it true?', [
      ['9 − 2 = 7, because 2 and 7 make 9.', true, 'Whole 9, parts 2 and 7.', <Bond key="a" whole={9} a={2} b={7} size={0.7} />],
      ['7 − 3 = 5', false, '3 and 4 make 7. So 7 − 3 = 4.'],
      ['10 − 8 = 2', true, '8 and 2 make 10.'],
    ]),
    quiz('sb-chk', [
      ['7 − 3 = ?', ['4', '3', '10'], 0, '3 and what make 7?', <Bond key="a" whole={7} a={3} b="?" />],
      ['10 − 8 = ?', ['3', '2', '18'], 1, '8 and what make 10?'],
      ['9 − 5 = ?', ['5', '14', '4'], 2, '5 and what make 9?'],
    ]),
  ],
  'tb1a-c3-stories': [
    learn('s-what', 'What subtracting means', [
      ['kai', '9 ducks swim. 4 swim away. How many are left?', <Things key="a" n={9} sprite="duck" cols={9} />, null, { top: true }],
      ['jessie', 'Cross out the 4 that swim away.', <Things key="b" n={9} sprite="duck" cols={9} cross={4} />, null, { top: true, left: true }],
      ['pip', '*9 − 4 = 5*. 5 ducks are left.', <Eq key="c">9 − 4 = 5</Eq>],
    ], { intro: '*−* means subtract or take away. We say *minus*.', payoff: <span>9 minus 4 equals 5</span> }),
    learn('s-ways', 'Count back or count on', [
      ['bolt', '8 − 3. Start at 8 and jump *back* 3.', <NumLine key="a" from={0} to={10} jumps={[{ from: 8, to: 7 }, { from: 7, to: 6 }, { from: 6, to: 5 }]} marks={[{ v: 5, text: '5', colour: G }]} />, null, { top: true }],
      ['kai', '8 − 6. The numbers are close. Count *on* from 6.', <NumLine key="b" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} marks={[{ v: 6, text: '6', colour: B }]} />, null, { top: true, left: true }],
      ['pip', '2 jumps from 6 to 8. So 8 − 6 = *2*.', <Eq key="c">8 − 6 = 2</Eq>],
    ], { intro: 'Count *back* for a small number. Count *on* when the numbers are close.', payoff: <span>8 − 3 = 5 · 8 − 6 = 2</span> }),
    learn('s-cmp', 'How many more?', [
      ['jessie', '7 boys and 4 girls. How many *more* boys?', <PairUp key="a" a="ravi" b="jessie" na={7} nb={4} size={2.2} />, null, { top: true }],
      ['pip', '3 boys have no partner. *7 − 4 = 3*.', <Eq key="b">7 − 4 = 3</Eq>, null, { left: true }],
    ], { intro: 'Subtract to *compare*: how many more, how many fewer.' }),
    example('s-wk', 'A subtraction story', 'Faris had 10 crayons. He gave 3 to Yuna. How many does he have left?', [
      ['kai', 'He gives some away. We *subtract*.', <Things key="a" n={10} sprite="crayon" cols={10} cross={3} />, null, { top: true }],
      ['bolt', 'Count back 3 from 10: 9, 8, 7.', <NumLine key="b" from={0} to={10} jumps={[{ from: 10, to: 9 }, { from: 9, to: 8 }, { from: 8, to: 7 }]} />, null, { left: true }],
      ['pip', '10 − 3 = 7. Check: 7 + 3 = 10.', <Eq key="c">10 − 3 = 7</Eq>],
    ], { payoff: <span>Faris has <b>7</b> crayons left.</span> }),
    oops('s-wo', 'The whole comes first', [
      ['bolt', '3 − 8 = 5', <Scrawl key="a" note="cannot take 8 from 3">3 − 8</Scrawl>, 'wrong'],
      ['pip', 'Take away from the whole: *8 − 3 = 5*.', <Bond key="b" whole={8} a={3} b={5} hi="whole" />, 'right', { left: true }],
    ], { intro: 'In subtraction, the *whole* is written first.' }),
    truefalse('s-tf', 'Is it true?', [
      ['9 − 3 = 6', true, 'Count back 3 from 9: 8, 7, 6.'],
      ['6 − 6 = 6', false, 'Take all 6 away: 0 are left.'],
      ['6 − 0 = 6', true, 'Taking away nothing leaves 6.'],
      ['10 − 9 = 19', false, 'Count on from 9 to 10: 1 jump.'],
    ]),
    quiz('s-chk', [
      ['9 − 3 = ?', ['6', '5', '12'], 0, 'Count back 3 from 9.'],
      ['10 − 9 = ?', ['9', '1', '19'], 1, 'Count on from 9 to 10.'],
      ['Arjun has 6 pears. Zhiwei has 2. How many more does Arjun have?', ['8', '3', '4'], 2, 'Match them. How many are left over?', <PairUp key="c" a="pear" b="pear" na={6} nb={2} size={2} />],
      ['5 − 5 = ?', ['0', '5', '10'], 0, 'Take them all away.'],
    ]),
  ],
  'tb1a-c3-family': [
    learn('f-what', 'A family of facts', [
      ['kai', '3, 5 and 8 belong together.', <Bond key="a" whole={8} a={3} b={5} />, null, { top: true }],
      ['jessie', 'Two adding facts: the parts can swap.', <Stack key="b" gap={0.3}><Eq size={0.9}>3 + 5 = 8</Eq><Eq size={0.9}>5 + 3 = 8</Eq></Stack>, null, { left: true }],
      ['pip', 'Two subtracting facts: start with the whole.', <Stack key="c" gap={0.3}><Eq size={0.9}>8 − 3 = 5</Eq><Eq size={0.9}>8 − 5 = 3</Eq></Stack>],
    ], { intro: 'Three numbers make *four facts*: a *family of facts*.', payoff: <span>Check a subtraction by adding: 5 + 3 = 8 ✓</span> }),
    example('f-wk', 'Write the family', 'Write the family of facts for 2, 7 and 9.', [
      ['bolt', 'The biggest number, 9, is the whole.', <Bond key="a" whole={9} a={2} b={7} hi="whole" />, null, { top: true }],
      ['kai', 'Add the parts both ways.', <Stack key="b" gap={0.3}><Eq size={0.9}>2 + 7 = 9</Eq><Eq size={0.9}>7 + 2 = 9</Eq></Stack>, null, { left: true }],
      ['pip', 'Take each part from the whole.', <Stack key="c" gap={0.3}><Eq size={0.9}>9 − 2 = 7</Eq><Eq size={0.9}>9 − 7 = 2</Eq></Stack>],
    ]),
    oops('f-wo', 'Subtraction starts with the whole', [
      ['bolt', '2 − 9 = 7', <Scrawl key="a" note="swapped the whole">2 − 9 = 7</Scrawl>, 'wrong'],
      ['pip', 'The whole goes first: *9 − 2 = 7*.', <BondEq key="b" whole={9} a={2} b={7} eq="9 − 2 = 7" />, 'right', { left: true, wide: true }],
    ], { intro: 'Adding facts can swap. Subtracting facts *cannot*.' }),
    truefalse('f-tf', 'Is it true?', [
      ['4 + 6 = 10, so 10 − 6 = 4.', true, 'Same family: 4, 6 and 10.'],
      ['4 − 3 = 1 is in the family of 3, 4 and 7.', false, 'The family uses only 3, 4 and 7.'],
      ['5 + 2 = 7 and 2 + 5 = 7 are in the same family.', true, 'The parts swap places.'],
    ]),
    quiz('f-chk', [
      ['4 + 6 = 10. So 10 − 6 = ?', ['4', '6', '16'], 0, 'Same three numbers.'],
      ['Which fact is in the family of 1, 9 and 10?', ['9 − 1 = 8', '10 − 9 = 1', '1 + 10 = 11'], 1, 'Use only 1, 9 and 10.'],
      ['Which is the whole in 3, 4 and 7?', ['3', '4', '7'], 2, 'The whole is the biggest.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: shapes
  'tb1a-c4-common': [
    learn('sh-round', 'Circles and triangles', [
      ['kai', 'A *circle* is round. No straight sides, no corners.', <ShapeSvg key="a" kind="circle" size={8} />, null, { top: true }],
      ['pip', 'A *triangle* has *3* sides and *3* corners.', <ShapeSvg key="b" kind="triangle" size={8} colour={R} marks={{ sides: 3, vertices: 3 }} />, null, { top: true, left: true }],
    ], { intro: 'We name a shape by its *sides* and *corners*.' }),
    learn('sh-four', 'Squares and rectangles', [
      ['jessie', 'A *square* has 4 sides, all the *same length*.', <ShapeSvg key="a" kind="square" size={8} colour={G} marks={{ sides: 4 }} />, null, { top: true }],
      ['bolt', 'A *rectangle* has 4 sides. Opposite sides match.', <ShapeSvg key="b" kind="rectangle" size={8} colour={Y} marks={{ sides: 4 }} />, null, { top: true, left: true }],
      ['kai', 'Shapes are all around us!', <Row key="c" gap={0.8}><Sprite name="orange" size={4} /><Sprite name="block" size={4} /><Sprite name="book" size={4} /></Row>],
    ], { intro: 'Squares and rectangles both have *4 sides* and *4 corners*.' }),
    oops('sh-wo', 'Turning does not change a shape', [
      ['bolt', 'This turned square is a new shape!', <ShapeSvg key="a" kind="square" size={6} rot={45} colour={G} />, 'wrong'],
      ['pip', 'Still 4 equal sides. It is still a *square*.', <ShapeSvg key="b" kind="square" size={6} rot={45} colour={G} marks={{ sides: 4 }} />, 'right', { left: true }],
    ], { intro: 'Turning, size and colour do not change a shape’s *name*.' }),
    match('sh-match', 'Shapes and names', [
      [<ShapeSvg key="a" kind="triangle" size={3} colour={R} />, 'triangle'],
      [<ShapeSvg key="b" kind="circle" size={3} />, 'circle'],
      [<ShapeSvg key="c" kind="rectangle" size={3} colour={Y} />, 'rectangle'],
      [<ShapeSvg key="d" kind="square" size={3} colour={G} />, 'square'],
    ], [2, 3, 0, 1], 'Count the sides.', 'Count the sides and corners.'),
    quiz('sh-chk', [
      ['How many sides?', ['2', '3', '4'], 1, 'Count each straight side.', <ShapeSvg key="a" kind="triangle" size={6} colour={R} />],
      ['Name this shape.', ['square', 'rectangle', 'triangle'], 1, 'Are all 4 sides the same length?', <ShapeSvg key="b" kind="rectangle" size={6} colour={Y} />],
      ['Which shape has *no* corners?', ['circle', 'square', 'triangle'], 0, 'Which one is round?'],
    ]),
  ],
  'tb1a-c4-know': [
    learn('k-parts', 'Sides and corners', [
      ['kai', 'A *side* is a straight edge.', <ShapeSvg key="a" kind="triangle" size={8} colour={R} marks={{ sides: 3 }} />, null, { top: true }],
      ['jessie', 'A *corner* is where two sides meet.', <ShapeSvg key="b" kind="triangle" size={8} colour={R} marks={{ vertices: 3 }} />, null, { top: true, left: true }],
      ['pip', 'A circle has a *curved* edge: 0 sides, 0 corners.', <ShapeSvg key="c" kind="circle" size={8} />],
    ], { intro: 'Count the *sides* and *corners* to know a shape.' }),
    cheat('k-rem', 'Know the shapes', [
      [<ShapeSvg key="a" kind="circle" size={5} />, '*circle*: 0 sides, 0 corners'],
      [<ShapeSvg key="b" kind="triangle" size={5} colour={R} />, '*triangle*: 3 sides, 3 corners'],
      [<ShapeSvg key="c" kind="square" size={5} colour={G} />, '*square*: 4 equal sides'],
      [<ShapeSvg key="d" kind="rectangle" size={5} colour={Y} />, '*rectangle*: opposite sides equal'],
    ], 'Count sides and corners to name a shape!'),
    truefalse('k-tf', 'Is it true?', [
      ['A rectangle has 4 corners.', true, '4 sides meet at 4 corners.'],
      ['A circle has 1 side.', false, 'A circle has a curved edge: 0 sides.'],
      ['All 4 sides of a square are the same length.', true, 'That is what makes it a square.'],
    ]),
    quiz('k-chk', [
      ['I have 3 sides and 3 corners. What am I?', ['square', 'triangle', 'circle'], 1, 'Which shape has 3 sides?'],
      ['How many corners does a rectangle have?', ['3', '4', '0'], 1, 'Count where the sides meet.'],
      ['How many corners?', ['5', '4', '3'], 1, 'Count where the sides meet.', <ShapeSvg key="c" kind="square" size={6} colour={G} />],
    ]),
  ],
  'tb1a-c4-group': [
    learn('g-how', 'Sorting shapes', [
      ['kai', 'How can we sort these shapes?', <Row key="a" gap={0.5}><ShapeSvg kind="circle" size={3.2} /><ShapeSvg kind="triangle" size={3.2} colour={R} /><ShapeSvg kind="square" size={3.2} colour={R} /><ShapeSvg kind="circle" size={3.2} colour={G} /><ShapeSvg kind="triangle" size={3.2} colour={G} /></Row>, null, { top: true, wide: true }],
      ['jessie', 'By *shape*: circles here, triangles there.', <Stack key="b"><Row gap={0.5}><ShapeSvg kind="circle" size={3} /><ShapeSvg kind="circle" size={3} colour={G} /></Row><Row gap={0.5}><ShapeSvg kind="triangle" size={3} colour={R} /><ShapeSvg kind="triangle" size={3} colour={G} /></Row></Stack>, null, { left: true }],
      ['pip', 'Or by *colour*: all the red ones together.', <Row key="c" gap={0.5}><ShapeSvg kind="triangle" size={3} colour={R} /><ShapeSvg kind="square" size={3} colour={R} /></Row>],
    ], { intro: 'Sort by *shape*, *colour* or *size*. Always say *how* you sorted.' }),
    truefalse('g-tf', 'Is it true?', [
      ['These are sorted by shape.', true, 'They are all triangles.', <Row key="a" gap={0.4}><ShapeSvg kind="triangle" size={3} colour={R} /><ShapeSvg kind="triangle" size={4} colour={B} /><ShapeSvg kind="triangle" size={2.5} colour={G} /></Row>],
      ['These are sorted by colour.', false, 'The colours are different. They are all circles.', <Row key="b" gap={0.4}><ShapeSvg kind="circle" size={3} colour={R} /><ShapeSvg kind="circle" size={3} colour={B} /></Row>],
    ]),
    quiz('g-chk', [
      ['How were these sorted?', ['by shape', 'by colour', 'by size'], 1, 'What is the same about them?', <Row key="a" gap={0.4}><ShapeSvg kind="square" size={3} colour={G} /><ShapeSvg kind="circle" size={3} colour={G} /><ShapeSvg kind="triangle" size={3} colour={G} /></Row>],
      ['How were these sorted?', ['by colour', 'by size', 'by shape'], 1, 'Look at how big they are.', <Row key="b" gap={0.4}><ShapeSvg kind="square" size={1.8} colour={R} /><ShapeSvg kind="circle" size={1.8} colour={B} /><ShapeSvg kind="triangle" size={1.8} colour={Y} /></Row>],
    ]),
  ],
  'tb1a-c4-halfq': [
    learn('hq-what', 'Half circles and quarter circles', [
      ['kai', 'Cut a circle into *2 equal* parts.', <Row key="a" gap={0.6}><ShapeSvg kind="half" size={5} /><ShapeSvg kind="half" size={5} rot={180} /></Row>, null, { top: true }],
      ['pip', 'Each part is a *half circle*.', <ShapeSvg key="b" kind="half" size={6} />, null, { left: true }],
      ['jessie', '*4 equal* parts? Each is a *quarter circle*.', <Row key="c" gap={0.3}><ShapeSvg kind="quarter" size={4} /><ShapeSvg kind="quarter" size={4} rot={90} /><ShapeSvg kind="quarter" size={4} rot={180} /><ShapeSvg kind="quarter" size={4} rot={270} /></Row>, null, { top: true }],
    ], { intro: '2 half circles or 4 quarter circles make a *whole circle*.' }),
    truefalse('hq-tf', 'Is it true?', [
      ['4 quarter circles make a whole circle.', true, '4 equal parts make the whole.'],
      ['A half circle has 2 straight sides.', false, '1 straight side and 1 curved side.', <ShapeSvg key="b" kind="half" size={5} />],
      ['A quarter circle has 2 straight sides.', true, '2 straight sides and 1 curved side.', <ShapeSvg key="c" kind="quarter" size={5} />],
    ]),
    quiz('hq-chk', [
      ['How many half circles make a circle?', ['2', '4', '1'], 0, 'Halves are 2 equal parts.'],
      ['Name this shape.', ['half circle', 'quarter circle', 'triangle'], 1, 'Is it 1 of 2 parts or 1 of 4?', <ShapeSvg key="b" kind="quarter" size={5} />],
    ]),
  ],
  'tb1a-c4-form': [
    learn('fm-how', 'Making shapes from shapes', [
      ['kai', 'Two *triangles* can make a *square*.', <Row key="a" gap={0.4}><ShapeSvg kind="triangle" size={3.5} colour={R} /><Cap>+</Cap><ShapeSvg kind="triangle" size={3.5} colour={R} rot={180} /><Cap>→</Cap><ShapeSvg kind="square" size={3.5} colour={R} /></Row>, null, { top: true, wide: true }],
      ['jessie', 'Two *squares* make a *rectangle*.', <Row key="b" gap={0.4}><ShapeSvg kind="square" size={3.5} colour={G} /><ShapeSvg kind="square" size={3.5} colour={G} /><Cap>→</Cap><ShapeSvg kind="rectangle" size={4.5} colour={G} /></Row>, null, { top: true, left: true, wide: true }],
      ['pip', 'A triangle on a square makes a *house*!', <Stack key="c" gap={0}><ShapeSvg kind="triangle" size={5} colour={R} /><ShapeSvg kind="square" size={5} colour={Y} /></Stack>],
    ], { intro: 'Put shapes together to make *new shapes* and pictures.' }),
    quiz('fm-chk', [
      ['Two squares side by side make a …', ['triangle', 'rectangle', 'circle'], 1, 'The new shape is long.'],
      ['Two half circles make a …', ['circle', 'square', 'quarter circle'], 0, 'Put the curved sides outside.'],
      ['Which shapes make this house?', ['circle and square', 'triangle and square', '2 triangles'], 1, 'Look at the roof and the walls.', <Stack key="c" gap={0}><ShapeSvg kind="triangle" size={4} colour={R} /><ShapeSvg kind="square" size={4} colour={Y} /></Stack>],
    ]),
  ],
  'tb1a-c4-copy': [
    learn('cp-how', 'Copying on dot paper', [
      ['kai', 'Find where each *corner* sits on the dots.', <DotShape key="a" pts={[[0, 3], [3, 3], [3, 0]]} />, null, { top: true }],
      ['jessie', 'Count dots *across* and *up* to the next corner.', <DotShape key="b" pts={[[0, 3], [3, 3], [3, 0]]} count />, null, { top: true, left: true }],
      ['pip', 'Join the dots with straight lines. Check each side!', <DotShape key="c" pts={[[0, 3], [3, 3], [3, 0]]} closed />],
    ], { intro: 'To copy a figure, *count the dots* between its corners.' }),
    quiz('cp-chk', [
      ['How many dots across is the bottom side?', ['2', '3', '4'], 1, 'Count the jumps between dots.', <DotShape key="a" pts={[[0, 3], [3, 3], [3, 0]]} closed />],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: ordinal numbers
  'tb1a-c5-naming': [
    learn('o-what', 'First, second, third', [
      ['kai', 'Who is *1st* in the race?', <Row key="a" gap={0.4}><Sprite name="pip" size={3.6} /><Sprite name="bolt" size={3.6} /><Sprite name="jessie" size={3.6} /><Sprite name="ravi" size={3.6} /></Row>, null, { top: true, wide: true }],
      ['pip', 'I am 1st! Bolt is 2nd, Jessie is 3rd.', <OrdRow key="b" sprites={['pip', 'bolt', 'jessie', 'ravi']} />, null, { left: true, wide: true }],
    ], { intro: '*Ordinal numbers* tell position: 1st, 2nd, 3rd, 4th …', payoff: <span>1st first · 2nd second · 3rd third · 4th fourth · 5th fifth</span> }),
    learn('o-from', 'Where do we start?', [
      ['jessie', 'Which car is *2nd from the left*?', <OrdRow key="a" sprites={['car', 'car', 'car', 'car', 'car']} hi={1} />, null, { top: true, wide: true }],
      ['bolt', 'From the *right*, the same car is *4th*!', <OrdRow key="b" sprites={['car', 'car', 'car', 'car', 'car']} hi={1} right />, null, { top: true, left: true, wide: true }],
    ], { intro: 'Always check where to *start counting from*.' }),
    learn('o-words', 'Before, after, between', [
      ['kai', 'Pip is *between* Ravi and Jessie.', <OrdRow key="a" sprites={['ravi', 'pip', 'jessie']} hi={1} plain />, null, { top: true }],
      ['pip', 'The ball is *above* the book, *below* the teddy.', <Stack key="b" gap={0.2}><Sprite name="teddy" size={3} /><Sprite name="ball" size={3} /><Sprite name="book" size={3} /></Stack>, null, { left: true }],
    ], { intro: '*before, after, between, above, below, left, right* tell where things are.' }),
    oops('o-wo', '3rd is one thing', [
      ['bolt', 'Colour the 3rd star. I coloured 3!', <OrdRow key="a" sprites={['star', 'star', 'star', 'star', 'star']} hi={[0, 1, 2]} plain />, 'wrong', { wide: true }],
      ['pip', '*The 3rd* is just one star, in 3rd place.', <OrdRow key="b" sprites={['star', 'star', 'star', 'star', 'star']} hi={2} />, 'right', { left: true, wide: true }],
    ], { intro: '*3 stars* is how many. *The 3rd star* is one star.' }),
    match('o-match', 'Ordinal numbers', [
      ['1st', 'first'],
      ['2nd', 'second'],
      ['3rd', 'third'],
      ['8th', 'eighth'],
    ], [3, 2, 0, 1], 'Match each to its word.', 'Say them in order: first, second …'),
    quiz('o-chk', [
      ['Who is *3rd* from the left?', ['Pip', 'Jessie', 'Ravi'], 1, 'Count 1st, 2nd, 3rd from the left.', <OrdRow key="a" sprites={['pip', 'bolt', 'jessie', 'ravi']} plain />],
      ['5 cars. The red car is 2nd from the left. What is it from the right?', ['2nd', '3rd', '4th'], 2, 'Count from the other end.', <OrdRow key="b" sprites={['car', 'car', 'car', 'car', 'car']} hi={1} plain />],
      ['Which word means *8th*?', ['eight', 'eighth', 'eighteen'], 1, 'Position words end in -th.'],
    ]),
  ],
}

/** A row of things in a line, each numbered 1st, 2nd …; hi rings one (or several). right counts from the right. plain hides the numbers. */
function OrdRow({ sprites, hi, right, plain }: { sprites: Parameters<typeof Sprite>[0]['name'][]; hi?: number | number[]; right?: boolean; plain?: boolean }) {
  const his = hi === undefined ? [] : Array.isArray(hi) ? hi : [hi]
  const ord = (k: number) => `${k}${k === 1 ? 'st' : k === 2 ? 'nd' : k === 3 ? 'rd' : 'th'}`
  return (
    <div style={{ display: 'flex', gap: '0.4em', alignItems: 'flex-end' }}>
      {sprites.map((s, i) => {
        const on = his.includes(i)
        const k = right ? sprites.length - i : i + 1
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2em' }}>
            <span style={{ padding: '0.15em', borderRadius: '0.5em', outline: on ? '0.18em solid #e8423f' : 'none', background: on ? '#ffe4e3' : 'transparent' }}>
              <Sprite name={s} size={3.2} />
            </span>
            {!plain && <b style={{ fontSize: '1.2em', color: on ? '#e8423f' : '#1d2238' }}>{ord(k)}</b>}
          </div>
        )
      })}
    </div>
  )
}

/** A figure drawn on dot paper, 5 by 4 dots. count shows the jumps along the first side; closed joins the last corner back. */
function DotShape({ pts, count, closed }: { pts: [number, number][]; count?: boolean; closed?: boolean }) {
  const u = 50
  const path = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x * u + 20} ${y * u + 20}`).join(' ') + (closed ? ' Z' : '')
  return (
    <svg viewBox="0 0 240 215" style={{ width: '12em' }}>
      {[...Array(5)].map((_, x) => [...Array(4)].map((__, y) => <circle key={`${x}-${y}`} cx={x * u + 20} cy={y * u + 20} r={5} fill="#8a93b0" />))}
      <path d={path} fill={closed ? '#ffd8a8' : 'none'} stroke="#e8423f" strokeWidth={5} strokeLinejoin="round" />
      {pts.map(([x, y], i) => <circle key={i} cx={x * u + 20} cy={y * u + 20} r={9} fill="#3d7be0" />)}
      {count && [1, 2, 3].map((k) => <text key={k} x={(k - 0.5) * u + 20} y={3 * u + 48} fontSize={26} fontWeight={800} textAnchor="middle" fill="#3d7be0">{k}</text>)}
    </svg>
  )
}
