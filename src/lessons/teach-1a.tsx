import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Frames, NLine, PV, PicGraph, Table, Things, Word } from './teach-vis'
import { ShapeSvg } from './shapes'
import { Sprite } from './pixel'

/**
 * Teaching slides for Textbook 1A. Each section explains the idea step by
 * step, works examples with the reasoning, shows a common mistake, sums up and
 * checks understanding, before the section's activities.
 */

export const TEACH_1A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1
  'tb1a-c1-count': [
    ex('count-how', 'How to count', [
      ['We count to find out *how many*. Look at these apples.', <Things key="a" n={7} sprite="apple" cols={7} />],
      ['Touch each apple *once* and say one number for each: 1, 2, 3, 4, 5, 6, 7.', <Things key="b" n={7} sprite="apple" cols={7} />],
      ['Never skip an apple, and never count one twice. Moving each one as you count helps.', <Things key="c" n={7} sprite="apple" cols={7} />],
      ['The *last number* we say tells us how many there are. There are *7* apples.', <Col key="d"><Things n={7} sprite="apple" cols={7} /><Eq>7</Eq></Col>],
      ['It does not matter where we start or how they are arranged. 7 apples in a ring are still 7.', <Row key="e"><Things n={7} sprite="apple" cols={4} /><Eq>7</Eq></Row>],
    ]),
    ex('count-zero', 'Numbers 0 to 10', [
      ['Every number has a *numeral* (the number we write) and a *word*.', <Table key="a" head={['numeral', 'word']} rows={[['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five']]} />],
      ['And the numbers 6 to 10.', <Table key="b" head={['numeral', 'word']} rows={[['6', 'six'], ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten']]} />],
      ['When there is *nothing* to count, we say *zero* and write *0*.', <Col key="c"><div style={{ width: '8em', height: '5em', border: '0.15em dashed #8a93b0', borderRadius: '0.5em' }} /><Cap>an empty plate: 0 cupcakes</Cap></Col>],
      ['A *ten frame* shows numbers clearly. 5 fills the top row; 10 fills the whole frame.', <Col key="d"><Frames n={5} /><Frames n={10} /></Col>],
      ['8 is 5 and 3 more. We can see it at a glance without counting one by one.', <Frames key="e" n={8} />],
    ]),
    wk('count-wk', 'Count and write', 'How many ducks are there? Write the numeral and the word.', [
      ['Count: 1, 2, 3, 4, 5, 6, 7, 8, 9', 'Touch each duck once.', <Things key="a" n={9} sprite="duck" cols={5} />],
      ['The last number said is 9.', 'So there are 9 ducks.'],
      ['Numeral: 9     Word: nine', 'Write the numeral and the word.'],
    ], '9 ducks (nine)', <Things n={9} sprite="duck" cols={5} />),
    wo('count-wo', 'Count each thing once', ['1, 2, 3, 4, 5, 6 … counted one star twice: 6', <Things key="w" n={5} sprite="star" cols={5} />], ['1, 2, 3, 4, 5: touch and move each star once', <Things key="r" n={5} sprite="star" cols={5} />], 'If we count a thing twice, or skip one, we get the wrong number. Point to or move each thing as you count it.'),
    rem('count-rem', 'Counting to 10', [
      ['Count once', 'Say one number for each thing. Do not skip any or count any twice.'],
      ['The last number', 'The last number you say tells you how many.'],
      ['Zero', '0 means none. There is nothing to count.', <Eq key="z">0</Eq>],
    ]),
    chk('count-chk', [
      ['How many fish?', '6', 'Count 1, 2, 3, 4, 5, 6. The last number is 6.', <Things key="a" n={6} sprite="fish" cols={6} />],
      ['Write 8 in words.', 'eight', undefined, <Eq key="b">8</Eq>],
      ['How many counters are in the ten frame?', '7', '5 in the top row and 2 more: 7.', <Frames key="c" n={7} />],
      ['How many cupcakes are on an empty plate?', '0 (zero)', 'There is nothing to count.'],
    ]),
  ],
  'tb1a-c1-compare': [
    ex('cmp-match', 'Comparing by matching', [
      ['To compare two groups, *match them one to one*.', <Col key="a"><Things n={5} sprite="cupcake" cols={5} /><Things n={3} sprite="cup" cols={5} /></Col>],
      ['Each cupcake gets one cup. 2 cupcakes have no cup. So there are *more* cupcakes than cups.', <Col key="b"><Things n={5} sprite="cupcake" cols={5} /><Things n={3} sprite="cup" cols={5} /></Col>],
      ['There are *fewer* cups than cupcakes. 3 is *less than* 5.', <Row key="c"><Eq>3</Eq><Cap>is less than</Cap><Eq>5</Eq></Row>],
      ['When every thing has a partner and none is left over, the groups are *the same*. The numbers are *equal*.', <Col key="d"><Things n={4} sprite="cat" cols={4} /><Things n={4} sprite="ball" cols={4} /></Col>],
    ]),
    ex('cmp-count', 'Comparing numbers', [
      ['We can also *count* both groups and compare the numbers.', <Row key="a"><Col><Dots n={6} /><Cap>6</Cap></Col><Col><Dots n={4} colour="#3d7be0" /><Cap>4</Cap></Col></Row>],
      ['6 is *greater than* 4. 6 comes *after* 4 when we count.', <NLine key="b" from={0} to={10} marks={[{ v: 4, text: '4', colour: '#3d7be0' }, { v: 6, text: '6' }]} />],
      ['4 is *less than* 6. 4 comes *before* 6 when we count.', <NLine key="c" from={0} to={10} marks={[{ v: 4, text: '4', colour: '#3d7be0' }, { v: 6, text: '6' }]} />],
      ['*1 more than* 6 is 7: the next number. *1 less than* 6 is 5: the number just before.', <NLine key="d" from={0} to={10} jumps={[{ from: 6, to: 7, text: '1 more' }, { from: 6, to: 5, text: '1 less' }]} />],
    ]),
    wk('cmp-wk', 'Which is greater?', 'Nora has 8 stickers. Owen has 5 stickers. Who has more?', [
      ['Match them one to one.', '5 pairs, and Nora has 3 without partners.', <Col key="a"><Dots n={8} cols={8} /><Dots n={5} cols={8} colour="#3d7be0" /></Col>],
      ['8 is greater than 5.', '8 comes after 5 when we count.'],
    ], 'Nora has more stickers.'),
    wo('cmp-wo', 'Bigger pictures are not more', ['3 elephants are more than 5 bees, because they are bigger.', <Col key="w"><Things n={3} sprite="elephant" cols={5} /><Things n={5} sprite="bee" cols={5} size={0.6} /></Col>], ['5 bees are more than 3 elephants: 5 is greater than 3.', <Col key="r"><Things n={3} sprite="elephant" cols={5} /><Things n={5} sprite="bee" cols={5} size={0.6} /></Col>], 'How many depends on the number of things, not how big they are or how much space they take up.'),
    rem('cmp-rem', 'Comparing', [
      ['more / greater than', 'The group with things left over has more. 7 is greater than 4.'],
      ['fewer / less than', 'The other group has fewer. 4 is less than 7.'],
      ['the same / equal', 'Every thing has a partner, none left over.'],
      ['1 more, 1 less', '1 more is the next number; 1 less is the number before.'],
    ]),
    chk('cmp-chk', [
      ['Which is greater, 9 or 6?', '9', '9 comes after 6 when we count.'],
      ['What is 1 more than 7?', '8'],
      ['What is 1 less than 4?', '3'],
      ['Are there more pears or more bananas?', 'more bananas', '6 bananas, 4 pears: 6 is greater than 4.', <Col key="d"><Things n={4} sprite="pear" cols={6} /><Things n={6} sprite="banana" cols={6} /></Col>],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2
  'tb1a-c2-bonds': [
    ex('bond-what', 'Parts and whole', [
      ['Here are 7 balloons: 4 red and 3 blue.', <Dots key="a" parts={[[4, '#e8423f'], [3, '#3d7be0']]} cols={7} />],
      ['The 7 balloons are the *whole*. The red ones and the blue ones are the *parts*.', <Dots key="b" parts={[[4, '#e8423f'], [3, '#3d7be0']]} cols={7} />],
      ['4 and 3 make 7. We show this with a *number bond*.', <Bond key="c" whole={7} a={4} b={3} />],
      ['The whole goes at the top. The two parts go below, joined to the whole.', <Bond key="d" whole={7} a={4} b={3} hi="whole" />],
      ['The parts can swap places: 3 and 4 also make 7.', <Row key="e"><Bond whole={7} a={4} b={3} size={0.8} /><Bond whole={7} a={3} b={4} size={0.8} /></Row>],
    ]),
    ex('bond-all', 'All the ways to make a number', [
      ['How many ways can we split 5 into two parts? Start with 5 and 0.', <Bond key="a" whole={5} a={5} b={0} />],
      ['Move one counter at a time: 4 and 1, 3 and 2, 2 and 3, 1 and 4, 0 and 5.', <Col key="b" gap={0.4}><Dots parts={[[4, '#e8423f'], [1, '#3d7be0']]} /><Dots parts={[[3, '#e8423f'], [2, '#3d7be0']]} /><Dots parts={[[2, '#e8423f'], [3, '#3d7be0']]} /><Dots parts={[[1, '#e8423f'], [4, '#3d7be0']]} /></Col>],
      ['Number bonds of *10* are very useful: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.', <Table key="c" head={['part', 'part', 'whole']} rows={[[1, 9, 10], [2, 8, 10], [3, 7, 10], [4, 6, 10], [5, 5, 10]]} />],
      ['A ten frame shows bonds of 10: the filled squares and the empty squares make 10.', <Col key="d"><Frames n={6} /><Cap>6 filled and 4 empty: 6 and 4 make 10</Cap></Col>],
    ]),
    wk('bond-wk', 'Find the missing part', '9 is made of 6 and what number?', [
      ['Draw the bond: 9 is the whole, 6 is one part.', 'The missing part is ?.', <Bond key="a" whole={9} a={6} b="?" hi="b" />],
      ['Count on from 6 to 9: 7, 8, 9. That is 3 more.', 'Or use counters: 9 counters, cover 6, 3 are left.', <Dots key="b" parts={[[6, '#e8423f'], [3, '#3d7be0']]} cols={9} />],
      ['6 and 3 make 9.', 'Check: 6 + 3 = 9.'],
    ], 'The missing part is 3.'),
    wo('bond-wo', 'The whole is the biggest number', ['Whole on top: 3, parts 5 and 8', <Bond key="w" whole={3} a={5} b={8} />], ['Whole on top: 8, parts 5 and 3', <Bond key="r" whole={8} a={5} b={3} />], 'The whole is made of both parts, so it is the biggest number in the bond. Each part is smaller than (or equal to) the whole.'),
    rem('bond-rem', 'Number bonds', [
      ['whole', 'All of the things together. It goes at the top.'],
      ['parts', 'The two groups that make the whole.'],
      ['bonds of 10', '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5', <Frames key="f" n={7} />],
    ]),
    chk('bond-chk', [
      ['8 is made of 5 and ?', '3', '5, then 6, 7, 8: 3 more.', <Bond key="a" whole={8} a={5} b="?" />],
      ['10 is made of 4 and ?', '6', 'A bond of 10.', <Frames key="b" n={4} />],
      ['What is the whole?', '7', '2 and 5 make 7.', <Bond key="c" whole="?" a={2} b={5} />],
      ['Write two ways to make 6.', 'For example 1 and 5, 2 and 4, 3 and 3', 'Any two parts that make 6.'],
    ]),
  ],
  'tb1a-c2-stories': [
    ex('add-what', 'What adding means', [
      ['4 children are on the swing. 3 more come. How many now?', <Things key="a" parts={[[4, 'ravi'], [3, 'jessie']]} cols={7} />],
      ['We *put the two groups together*. That is *addition*.', <Dots key="b" parts={[[4, '#e8423f'], [3, '#3d7be0']]} cols={7} />],
      ['We write it as *4 + 3 = 7*. We say "4 plus 3 equals 7".', <Eq key="c">4 + 3 = 7</Eq>],
      ['*+* means add, or put together. *=* means "is the same as".', <Row key="d"><Word>+ plus</Word><Word colour="#3d7be0">= equals</Word></Row>],
      ['The number bond shows the same thing: the parts 4 and 3 make the whole 7.', <Bond key="e" whole={7} a={4} b={3} />],
    ]),
    ex('add-ways', 'Ways to add', [
      ['*Count all*: count every counter, 1 to 7.', <Dots key="a" parts={[[4, '#e8423f'], [3, '#3d7be0']]} cols={7} />],
      ['*Count on*: start at the bigger number and count on. 4 … 5, 6, 7.', <NLine key="b" from={0} to={10} jumps={[{ from: 4, to: 5 }, { from: 5, to: 6 }, { from: 6, to: 7 }]} marks={[{ v: 4, text: 'start' }]} />],
      ['Start with the *bigger* number: 2 + 6, start at 6 and count on 2: 7, 8.', <NLine key="c" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} marks={[{ v: 6, text: 'start' }]} />],
      ['*Use a number bond* you know: 5 and 4 make 9, so 5 + 4 = 9.', <Bond key="d" whole={9} a={5} b={4} />],
      ['Adding *0* changes nothing: 6 + 0 = 6.', <Eq key="e">6 + 0 = 6</Eq>],
    ]),
    wk('add-wk', 'An addition story', 'There are 5 fish in a tank. Theo puts in 4 more fish. How many fish are in the tank now?', [
      ['5 fish, and 4 more are put in.', 'Putting together: we add.', <Things key="a" parts={[[5, 'fish'], [4, 'fish']]} cols={9} />],
      ['5 + 4 = ?', 'Write the number sentence.'],
      ['Count on from 5: 6, 7, 8, 9.', 'Start at the bigger number.'],
      ['5 + 4 = 9', 'Check with the bond: 5 and 4 make 9.'],
    ], 'There are 9 fish in the tank now.'),
    wo('add-wo', 'Count on from the next number', ['5 + 3: 5, 6, 7 … so 7', <NLine key="w" from={0} to={10} marks={[{ v: 7, text: '7?' }]} />], ['5 + 3: start at 5, then say 6, 7, 8 … so 8', <NLine key="r" from={0} to={10} jumps={[{ from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }]} />], 'When we count on, we start from the first number and count the jumps: 3 more numbers after 5. Do not count 5 again.'),
    rem('add-rem', 'Addition', [
      ['add / plus', 'Putting groups together. Sign: +'],
      ['equals', '= means is the same as.'],
      ['count on', 'Start at the bigger number and count on.'],
      ['story to sentence', 'More come, put together, altogether: add.'],
    ]),
    chk('add-chk', [
      ['3 + 4 = ?', '7', 'Start at 4 and count on 3: 5, 6, 7.'],
      ['6 + 2 = ?', '8'],
      ['Hana has 2 red beads and 7 blue beads. How many beads does she have altogether?', '9 beads', '2 + 7 = 9. Start at 7: 8, 9.'],
      ['0 + 8 = ?', '8', 'Adding 0 changes nothing.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3
  'tb1a-c3-bonds': [
    ex('sbond-what', 'Taking a part away', [
      ['Here are 8 counters. This is the whole.', <Dots key="a" n={8} cols={8} />],
      ['If 3 are taken away, which part is left?', <Dots key="b" n={8} cols={8} cross={3} />],
      ['The bond shows it: 8 is made of 3 and 5. Take away 3, and 5 is left.', <Bond key="c" whole={8} a={3} b={5} hi="b" />],
      ['So subtraction is finding a *missing part*: we know the whole and one part.', <Bond key="d" whole={8} a={3} b="?" hi="b" />],
    ]),
    wk('sbond-wk', 'Use a bond to subtract', '10 − 4 = ?', [
      ['10 is the whole, 4 is a part.', 'Think: 4 and what make 10?', <Bond key="a" whole={10} a={4} b="?" />],
      ['4 and 6 make 10.', 'A bond of 10.', <Frames key="b" n={10} cross={4} />],
      ['10 − 4 = 6', ''],
    ], '10 − 4 = 6'),
    rem('sbond-rem', 'Bonds help us subtract', [
      ['whole − part = part', '9 − 2 = 7, because 2 and 7 make 9.', <Bond key="b" whole={9} a={2} b={7} />],
      ['know your bonds', 'The bonds of numbers to 10 make subtracting quick.'],
    ]),
    chk('sbond-chk', [
      ['7 − 3 = ?', '4', '3 and 4 make 7.', <Bond key="a" whole={7} a={3} b="?" />],
      ['10 − 8 = ?', '2', '8 and 2 make 10.'],
      ['9 − 5 = ?', '4'],
    ]),
  ],
  'tb1a-c3-stories': [
    ex('sub-what', 'What subtracting means', [
      ['There are 9 birds on a branch. 4 fly away. How many are left?', <Things key="a" n={9} sprite="duck" cols={9} />],
      ['We *take away* the 4 that fly away.', <Things key="b" n={9} sprite="duck" cols={9} cross={4} />],
      ['We write *9 − 4 = 5*. We say "9 minus 4 equals 5".', <Eq key="c">9 − 4 = 5</Eq>],
      ['*−* means subtract, take away, or minus.', <Word key="d" colour="#e8423f">− minus</Word>],
      ['Subtraction also *compares*: 7 boys and 4 girls. How many more boys? 7 − 4 = 3.', <Col key="e"><Dots n={7} cols={7} colour="#3d7be0" /><Dots n={4} cols={7} /></Col>],
    ]),
    ex('sub-ways', 'Ways to subtract', [
      ['*Take away* and count what is left.', <Dots key="a" n={8} cols={8} cross={3} />],
      ['*Count back* on a number line: 8 − 3, start at 8 and jump back 3: 7, 6, 5.', <NLine key="b" from={0} to={10} jumps={[{ from: 8, to: 7 }, { from: 7, to: 6 }, { from: 6, to: 5 }]} />],
      ['*Count on* from the smaller number: 8 − 6, from 6 count on to 8: 7, 8. That is 2.', <NLine key="c" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} />],
      ['Counting back is quick when we take away a *small* number. Counting on is quick when the numbers are *close*.', <Row key="d"><Eq>9 − 2</Eq><Eq>9 − 7</Eq></Row>],
      ['Subtracting *0* leaves the number the same. Subtracting a number from *itself* leaves 0.', <Col key="e"><Eq>6 − 0 = 6</Eq><Eq>6 − 6 = 0</Eq></Col>],
    ]),
    wk('sub-wk', 'A subtraction story', 'Faris had 10 crayons. He gave 3 to Yuna. How many crayons does he have left?', [
      ['10 crayons; 3 are given away.', 'Giving away: take away, so we subtract.', <Things key="a" n={10} sprite="crayon" cols={10} cross={3} />],
      ['10 − 3 = ?', 'Write the number sentence.'],
      ['Count back 3 from 10: 9, 8, 7.', ''],
      ['10 − 3 = 7', 'Check: 7 + 3 = 10.'],
    ], 'Faris has 7 crayons left.'),
    wo('sub-wo', 'The bigger number comes first', ['3 − 8 = 5', <Eq key="w">3 − 8</Eq>], ['8 − 3 = 5', <Eq key="r">8 − 3</Eq>], 'We take away from the whole, so the whole (the bigger number) comes first. We cannot take 8 away from 3.'),
    rem('sub-rem', 'Subtraction', [
      ['take away', 'Some go away, are eaten, given away, fly off: subtract.'],
      ['how many more / fewer', 'Comparing two groups: subtract.'],
      ['count back', 'Start at the whole and count back.'],
      ['check', 'Add the answer back: 7 + 3 = 10.'],
    ]),
    chk('sub-chk', [
      ['9 − 3 = ?', '6', 'Count back 3 from 9: 8, 7, 6.'],
      ['10 − 9 = ?', '1', 'Count on from 9 to 10: 1.'],
      ['Arjun has 6 pears and Zhiwei has 2. How many more pears does Arjun have?', '4 more', '6 − 2 = 4.', <Col key="c"><Things n={6} sprite="pear" cols={6} /><Things n={2} sprite="pear" cols={6} /></Col>],
      ['5 − 5 = ?', '0'],
    ]),
  ],
  'tb1a-c3-family': [
    ex('fam-what', 'A family of facts', [
      ['3, 5 and 8 belong together: 3 and 5 make 8.', <Bond key="a" whole={8} a={3} b={5} />],
      ['They give *two addition facts*: 3 + 5 = 8 and 5 + 3 = 8.', <Col key="b"><Eq>3 + 5 = 8</Eq><Eq>5 + 3 = 8</Eq></Col>],
      ['And *two subtraction facts*: 8 − 3 = 5 and 8 − 5 = 3.', <Col key="c"><Eq>8 − 3 = 5</Eq><Eq>8 − 5 = 3</Eq></Col>],
      ['These four facts are a *family of facts*. Know one, and you know all four.', <Table key="d" head={['+', '−']} rows={[['3 + 5 = 8', '8 − 3 = 5'], ['5 + 3 = 8', '8 − 5 = 3']]} />],
      ['So we can *check* a subtraction by adding: 8 − 3 = 5, and 5 + 3 = 8. ✓', <Eq key="e">5 + 3 = 8 ✓</Eq>],
    ]),
    wk('fam-wk', 'Write the family', 'Write the family of facts for 2, 7 and 9.', [
      ['The whole is 9; the parts are 2 and 7.', 'The biggest number is the whole.', <Bond key="a" whole={9} a={2} b={7} />],
      ['2 + 7 = 9 and 7 + 2 = 9', 'Two addition facts.'],
      ['9 − 2 = 7 and 9 − 7 = 2', 'Two subtraction facts: always start with the whole.'],
    ], '2 + 7 = 9, 7 + 2 = 9, 9 − 2 = 7, 9 − 7 = 2'),
    wo('fam-wo', 'Subtraction starts with the whole', ['2 − 9 = 7', <Bond key="w" whole={9} a={2} b={7} />], ['9 − 2 = 7', <Bond key="r" whole={9} a={2} b={7} />], 'In a subtraction fact the whole comes first. Addition facts can swap the parts; subtraction facts cannot swap the whole and a part.'),
    rem('fam-rem', 'Family of facts', [['three numbers', 'Two parts and a whole: 3, 5, 8.'], ['four facts', '3 + 5 = 8, 5 + 3 = 8, 8 − 3 = 5, 8 − 5 = 3'], ['check', 'Use addition to check subtraction.']]),
    chk('fam-chk', [
      ['4 + 6 = 10. What is 10 − 6?', '4', 'Same family: 4, 6 and 10.'],
      ['Which fact is not in the family of 3, 4 and 7? 3 + 4 = 7, 7 − 4 = 3, 4 − 3 = 1', '4 − 3 = 1', 'The family only uses 3, 4 and 7.'],
      ['Write the family of facts for 1, 9 and 10.', '1 + 9 = 10, 9 + 1 = 10, 10 − 1 = 9, 10 − 9 = 1'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4
  'tb1a-c4-common': [
    ex('shape-names', 'Four common shapes', [
      ['A *circle* is perfectly round. It has no straight sides and no corners.', <ShapeSvg key="a" kind="circle" size={9} />],
      ['A *triangle* has *3 straight sides* and *3 corners*.', <ShapeSvg key="b" kind="triangle" size={9} colour="#e8423f" />],
      ['A *square* has *4 straight sides* that are all the *same length*, and 4 corners.', <ShapeSvg key="c" kind="square" size={9} colour="#2f8a42" />],
      ['A *rectangle* has *4 straight sides* and 4 corners. The opposite sides are the same length.', <ShapeSvg key="d" kind="rectangle" size={9} colour="#ffb020" />],
      ['Shapes are all around us: a clock face (circle), a window (square or rectangle), a road sign (triangle).', <Row key="e"><ShapeSvg kind="circle" size={4} /><ShapeSvg kind="square" size={4} colour="#2f8a42" /><ShapeSvg kind="triangle" size={4} colour="#e8423f" /><ShapeSvg kind="rectangle" size={4} colour="#ffb020" /></Row>],
    ]),
    wo('shape-wo', 'Turning a shape does not change it', ['A turned square is a new shape.', <ShapeSvg key="w" kind="square" size={6} rot={45} colour="#2f8a42" />], ['A turned square is still a square: 4 equal sides, 4 corners.', <ShapeSvg key="r" kind="square" size={6} rot={45} colour="#2f8a42" />], 'The name of a shape depends on its sides and corners, not on which way it is turned, its size or its colour.'),
    rem('shape-rem', 'Shapes', [['circle', 'round, no sides, no corners'], ['triangle', '3 sides, 3 corners'], ['square', '4 equal sides'], ['rectangle', '4 sides, opposite sides equal']]),
    chk('shape-chk', [
      ['How many sides does a triangle have?', '3', undefined, <ShapeSvg key="a" kind="triangle" size={6} colour="#e8423f" />],
      ['Name this shape.', 'rectangle', '4 sides, 4 corners, opposite sides the same length.', <ShapeSvg key="b" kind="rectangle" size={6} colour="#ffb020" />],
      ['Which shape has no corners?', 'circle'],
    ]),
  ],
  'tb1a-c4-know': [
    ex('know-parts', 'Sides and corners', [
      ['A *side* is a straight edge of a shape.', <ShapeSvg key="a" kind="triangle" size={9} colour="#e8423f" marks={{ sides: 3 }} />],
      ['A *corner* is where two sides meet.', <ShapeSvg key="b" kind="triangle" size={9} colour="#e8423f" marks={{ vertices: 3 }} />],
      ['Count the sides and corners to name a shape. A square: 4 sides, 4 corners.', <ShapeSvg key="c" kind="square" size={9} colour="#2f8a42" marks={{ sides: 4, vertices: 4 }} />],
      ['A circle has a *curved* edge. It has 0 sides and 0 corners.', <ShapeSvg key="d" kind="circle" size={9} />],
    ]),
    rem('know-rem', 'Know the shapes', [
      ['circle', '0 sides, 0 corners', <ShapeSvg key="a" kind="circle" size={4} />],
      ['triangle', '3 sides, 3 corners', <ShapeSvg key="b" kind="triangle" size={4} colour="#e8423f" />],
      ['square', '4 equal sides, 4 corners', <ShapeSvg key="c" kind="square" size={4} colour="#2f8a42" />],
      ['rectangle', '4 sides, 4 corners, opposite sides equal', <ShapeSvg key="d" kind="rectangle" size={4} colour="#ffb020" />],
    ]),
    chk('know-chk', [
      ['How many corners does a rectangle have?', '4'],
      ['I have 3 sides and 3 corners. What am I?', 'a triangle'],
      ['How is a square different from a rectangle?', 'All 4 sides of a square are the same length.'],
    ]),
  ],
  'tb1a-c4-group': [
    ex('group-how', 'Sorting shapes', [
      ['We can *sort* shapes into groups by what is the same about them.', <Row key="a"><ShapeSvg kind="circle" size={3.5} /><ShapeSvg kind="triangle" size={3.5} colour="#e8423f" /><ShapeSvg kind="square" size={3.5} colour="#e8423f" /><ShapeSvg kind="circle" size={3.5} colour="#2f8a42" /><ShapeSvg kind="rectangle" size={3.5} /></Row>],
      ['Sort by *shape*: all the circles together, all the triangles together …', <Row key="b"><ShapeSvg kind="circle" size={3.5} /><ShapeSvg kind="circle" size={3.5} colour="#2f8a42" /></Row>],
      ['Sort by *colour*: all the red shapes together.', <Row key="c"><ShapeSvg kind="triangle" size={3.5} colour="#e8423f" /><ShapeSvg kind="square" size={3.5} colour="#e8423f" /></Row>],
      ['Sort by *size*: big shapes and small shapes. Always say *how* you sorted.', <Row key="d"><ShapeSvg kind="square" size={6} colour="#2f8a42" /><ShapeSvg kind="square" size={2.5} colour="#2f8a42" /></Row>],
    ]),
    rem('group-rem', 'Sorting', [['sort by', 'shape, colour, size or number of sides'], ['say how', 'Tell how the groups were made.']]),
    chk('group-chk', [
      ['These shapes are in one group. How were they sorted?', 'by shape: they are all triangles', undefined, <Row key="a"><ShapeSvg kind="triangle" size={3} colour="#e8423f" /><ShapeSvg kind="triangle" size={4} colour="#3d7be0" /><ShapeSvg kind="triangle" size={2.5} colour="#2f8a42" /></Row>],
      ['Give another way to sort a set of shapes.', 'by colour, by size, or by the number of sides'],
    ]),
  ],
  'tb1a-c4-halfq': [
    ex('hq-what', 'Half circles and quarter circles', [
      ['Cut a circle into *2 equal* parts. Each part is a *half circle*.', <Row key="a"><ShapeSvg kind="circle" size={6} /><ShapeSvg kind="half" size={6} /></Row>],
      ['Cut it into *4 equal* parts. Each part is a *quarter circle*.', <Row key="b"><ShapeSvg kind="quarter" size={5} /><ShapeSvg kind="quarter" size={5} rot={90} /></Row>],
      ['2 half circles make a whole circle. 4 quarter circles make a whole circle.', <Row key="c"><ShapeSvg kind="half" size={5} /><ShapeSvg kind="half" size={5} rot={180} /></Row>],
      ['A half circle has *1 straight side* and *1 curved side*. A quarter circle has *2 straight sides* and *1 curved side*.', <Row key="d"><ShapeSvg kind="half" size={5} /><ShapeSvg kind="quarter" size={5} /></Row>],
    ]),
    rem('hq-rem', 'Half and quarter circles', [['half circle', '2 equal parts make a circle'], ['quarter circle', '4 equal parts make a circle']]),
    chk('hq-chk', [
      ['How many quarter circles make a whole circle?', '4'],
      ['How many straight sides does a half circle have?', '1', undefined, <ShapeSvg key="b" kind="half" size={5} />],
    ]),
  ],
  'tb1a-c4-form': [
    ex('form-how', 'Making shapes from shapes', [
      ['Two *triangles* can make a *square*.', <Row key="a"><ShapeSvg kind="triangle" size={4} colour="#e8423f" /><Cap>+</Cap><ShapeSvg kind="triangle" size={4} colour="#e8423f" rot={180} /><Cap>→</Cap><ShapeSvg kind="square" size={4} colour="#e8423f" /></Row>],
      ['Two *squares* side by side make a *rectangle*.', <Row key="b"><ShapeSvg kind="square" size={4} colour="#2f8a42" /><ShapeSvg kind="square" size={4} colour="#2f8a42" /><Cap>→</Cap><ShapeSvg kind="rectangle" size={5} colour="#2f8a42" /></Row>],
      ['Two *half circles* make a *circle*.', <Row key="c"><ShapeSvg kind="half" size={4} /><ShapeSvg kind="half" size={4} rot={180} /><Cap>→</Cap><ShapeSvg kind="circle" size={4} /></Row>],
      ['We can also make pictures, like a house: a triangle on top of a square.', <Col key="d" gap={0}><ShapeSvg kind="triangle" size={5} colour="#e8423f" /><ShapeSvg kind="square" size={5} colour="#ffb020" /></Col>],
    ]),
    rem('form-rem', 'Forming shapes', [['2 triangles', 'can make a square'], ['2 squares', 'can make a rectangle'], ['2 half circles', 'make a circle']]),
    chk('form-chk', [
      ['Two squares are put side by side. What shape do they make?', 'a rectangle'],
      ['What two shapes make this house?', 'a triangle and a square', undefined, <Col key="b" gap={0}><ShapeSvg kind="triangle" size={4} colour="#e8423f" /><ShapeSvg kind="square" size={4} colour="#ffb020" /></Col>],
    ]),
  ],
  'tb1a-c4-copy': [
    ex('copy-how', 'Copying a figure on dot paper', [
      ['To copy a figure, look at where each corner sits on the dots.', <Arr key="a" r={4} c={5} colour="#c9cfe0" />],
      ['Start at one corner. Count how many dots *across* and *up or down* to the next corner.', <Arr key="b" r={4} c={5} colour="#c9cfe0" />],
      ['Join the dots with straight lines, one side at a time, then check each side again.', <Arr key="c" r={4} c={5} colour="#c9cfe0" />],
    ]),
    rem('copy-rem', 'Copying figures', [['corners', 'Find where each corner is.'], ['count dots', 'Across and up or down, then join.']]),
    chk('copy-chk', [['When copying a figure on dot paper, what do we count?', 'the dots across and up or down between corners']]),
  ],

  // ---------------------------------------------------------------- Ch 5
  'tb1a-c5-naming': [
    ex('ord-what', 'First, second, third …', [
      ['Numbers can tell *how many*: 5 children. They can also tell *position*: who is 1st, 2nd, 3rd.', <Things key="a" parts={[[1, 'pip'], [1, 'bolt'], [1, 'jessie'], [1, 'ravi'], [1, 'duck']]} cols={5} />],
      ['Words for position are *ordinal numbers*: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th).', <Table key="b" head={['1st', '2nd', '3rd', '4th', '5th']} rows={[['first', 'second', 'third', 'fourth', 'fifth']]} />],
      ['Then sixth (6th), seventh (7th), eighth (8th), ninth (9th), tenth (10th).', <Table key="c" head={['6th', '7th', '8th', '9th', '10th']} rows={[['sixth', 'seventh', 'eighth', 'ninth', 'tenth']]} />],
      ['Always check *where we start counting from*: from the left, from the right, from the front or from the top.', <Things key="d" n={6} sprite="car" cols={6} />],
      ['The 2nd car from the left is the 5th car from the right, when there are 6 cars.', <Things key="e" n={6} sprite="car" cols={6} />],
    ]),
    ex('ord-pos', 'Words for position', [
      ['*Before* and *after*: in a queue, the person before you is in front of you.', <Things key="a" parts={[[1, 'ravi'], [1, 'pip'], [1, 'jessie']]} cols={3} />],
      ['*Between*: the one in the middle of two others.', <Things key="b" parts={[[1, 'ravi'], [1, 'pip'], [1, 'jessie']]} cols={3} />],
      ['*Left* and *right*: hold up your hands. The hand that writes is not always the right hand, so check!', <Row key="c"><Cap>left</Cap><Cap>right</Cap></Row>],
      ['*Top*, *bottom*, *above* and *below* tell positions going up and down, like shelves or floors.', <Col key="d" gap={0.3}><Sprite name="teddy" size={3} /><Sprite name="ball" size={3} /><Sprite name="book" size={3} /></Col>],
    ]),
    wk('ord-wk', 'Who is where?', 'In a race, the runners finish in this order: Nora, Owen, Aisha, Yuna, Faris. Who is 3rd? Who is just after Yuna?', [
      ['Count from the first to finish: 1st Nora, 2nd Owen, 3rd Aisha.', 'Position counts from the start of the order.'],
      ['Yuna is 4th. Just after Yuna is the 5th: Faris.', '"After" means the next one in the order.'],
    ], 'Aisha is 3rd. Faris comes just after Yuna.'),
    wo('ord-wo', '"3rd" is one thing, "3" is three things', ['Colour the 3rd star: colours 3 stars', <Things key="w" n={5} sprite="star" cols={5} />], ['Colour the 3rd star: colours only the star in 3rd place', <Things key="r" n={5} sprite="star" cols={5} />], '"3 stars" means how many. "The 3rd star" means one star, in the third position.'),
    rem('ord-rem', 'Position', [['ordinal numbers', '1st, 2nd, 3rd, 4th … tell position'], ['start point', 'Check where to count from.'], ['before, after, between', 'words for places in a line']]),
    chk('ord-chk', [
      ['Which word means the 8th?', 'eighth'],
      ['There are 7 houses. The red house is 2nd from the left. What is it from the right?', '6th', '7 houses: positions from the right count the other way. 7 − 2 + 1 = 6.'],
      ['Elena is between Hana and Theo. Hana is 1st. What position is Elena?', '2nd'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6
  'tb1a-c6-count': [
    ex('t20-ten', 'Ten and some more', [
      ['When we count past 10, we make a *ten* first, then count the ones left over.', <Frames key="a" n={10} n2={3} />],
      ['13 is *1 ten and 3 ones*. 10 and 3 make 13.', <Row key="b"><Frames n={10} n2={3} /><Bond whole={13} a={10} b={3} size={0.7} /></Row>],
      ['The numbers 11 to 20: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.', <Table key="c" head={['11', '12', '13', '14', '15', '16', '17', '18', '19', '20']} rows={[['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']]} />],
      ['*20* is 2 tens and 0 ones: two full ten frames.', <Frames key="d" n={20} />],
      ['In a place-value chart, the *tens* digit tells how many tens, the *ones* digit how many ones.', <PV key="e" heads={['Tens', 'Ones']} digits={[1, 6]} values={['1 ten = 10', '6 ones = 6']} />],
    ]),
    wk('t20-wk', 'Count a big group', 'How many crayons are there?', [
      ['Make a group of 10 first.', 'Circle 10 crayons.', <Things key="a" n={14} sprite="crayon" cols={7} />],
      ['10 and 4 more.', 'Count the ones left over: 4.'],
      ['1 ten and 4 ones = 14', 'Write it: fourteen.'],
    ], 'There are 14 crayons.'),
    wo('t20-wo', 'Write the tens digit first', ['Seventeen: write 71', <Eq key="w">71</Eq>], ['Seventeen: 1 ten, 7 ones: 17', <PV key="r" heads={['Tens', 'Ones']} digits={[1, 7]} />], 'We hear "seven" first in seventeen, but the 1 ten is written first. The tens digit is on the left.'),
    rem('t20-rem', 'Numbers to 20', [['ten and ones', '13 = 1 ten and 3 ones'], ['tens digit first', 'seventeen is written 17']]),
    chk('t20-chk', [
      ['1 ten and 8 ones make ?', '18', undefined, <Frames key="a" n={10} n2={8} />],
      ['How many tens and ones are in 15?', '1 ten and 5 ones'],
      ['Write nineteen as a numeral.', '19'],
      ['What number is 2 tens and 0 ones?', '20'],
    ]),
  ],
  'tb1a-c6-compare': [
    ex('c20-tens', 'Compare the tens, then the ones', [
      ['Which is greater, 14 or 17? Both have *1 ten*.', <Col key="a"><Frames n={10} n2={4} /><Frames n={10} n2={7} /></Col>],
      ['Compare the ones: 7 ones is more than 4 ones. So *17 is greater than 14*.', <PV key="b" heads={['Tens', 'Ones']} digits={[1, 7]} hi={1} />],
      ['Compare 9 and 12: 12 has a ten, 9 has no tens. *12 is greater*.', <Col key="c"><Frames n={9} frames={2} /><Frames n={10} n2={2} /></Col>],
      ['On a number line, numbers *further right* are greater.', <NLine key="d" from={0} to={20} every={2} marks={[{ v: 9, text: '9' }, { v: 12, text: '12', colour: '#3d7be0' }]} />],
    ]),
    ex('c20-order', 'Ordering numbers', [
      ['To *order* 16, 11 and 19 from the *smallest*: find the smallest first.', <Row key="a"><Eq>16</Eq><Eq>11</Eq><Eq>19</Eq></Row>],
      ['All have 1 ten, so compare the ones: 1, 6, 9.', <Table key="b" head={['number', 'tens', 'ones']} rows={[['16', 1, 6], ['11', 1, 1], ['19', 1, 9]]} />],
      ['Smallest to greatest: *11, 16, 19*.', <NLine key="c" from={10} to={20} marks={[{ v: 11, text: '11' }, { v: 16, text: '16' }, { v: 19, text: '19' }]} />],
      ['*Number patterns*: 12, 14, 16, 18: each number is 2 more than the one before.', <NLine key="d" from={10} to={20} jumps={[{ from: 12, to: 14, text: '+2' }, { from: 14, to: 16, text: '+2' }, { from: 16, to: 18, text: '+2' }]} />],
    ]),
    wo('c20-wo', 'Check the order the question asks for', ['Order from greatest: 11, 16, 19', <Eq key="w">11, 16, 19</Eq>], ['Order from greatest: 19, 16, 11', <Eq key="r">19, 16, 11</Eq>], 'Read whether the question says "from the smallest" or "from the greatest" before writing the order.'),
    rem('c20-rem', 'Comparing to 20', [['tens first', 'then compare the ones'], ['order', 'smallest to greatest or greatest to smallest']]),
    chk('c20-chk', [
      ['Which is smaller, 18 or 13?', '13', 'Both have 1 ten; 3 ones is fewer than 8.'],
      ['Order from the smallest: 20, 15, 17', '15, 17, 20'],
      ['What comes next: 11, 13, 15, ?', '17', 'Each is 2 more.'],
      ['What is 1 more than 19?', '20'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7
  'tb1a-c7-add': [
    ex('m-add-ten', 'Making ten to add', [
      ['8 + 5: we want to fill a ten frame first.', <Frames key="a" n={8} n2={5} frames={2} />],
      ['8 needs *2 more* to make 10. Split 5 into *2 and 3*.', <Bond key="b" whole={5} a={2} b={3} />],
      ['8 + 2 = 10. Then 10 + 3 = 13.', <Frames key="c" n={10} n2={3} />],
      ['So *8 + 5 = 13*. This is the *make 10* method.', <Eq key="d">8 + 5 = 13</Eq>],
    ]),
    ex('m-add-other', 'Other ways to add', [
      ['*Count on* from the greater number: 9 + 3, start at 9: 10, 11, 12.', <NLine key="a" from={5} to={15} jumps={[{ from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 12 }]} />],
      ['*Add the ones*: 12 + 5. 12 is 10 and 2. 2 + 5 = 7. 10 + 7 = 17.', <Row key="b"><Bond whole={12} a={10} b={2} size={0.7} /><Eq>2 + 5 = 7 → 17</Eq></Row>],
      ['*Doubles*: 6 + 6 = 12. *Doubles plus 1*: 6 + 7 = 13 (one more than 6 + 6).', <Col key="c"><Eq>6 + 6 = 12</Eq><Eq>6 + 7 = 13</Eq></Col>],
    ]),
    wk('m-add-wk', 'Make ten', '7 + 6 = ?', [
      ['7 needs 3 more to make 10.', 'Think: 7 and 3 make 10.'],
      ['Split 6 into 3 and 3.', '', <Bond key="a" whole={6} a={3} b={3} />],
      ['7 + 3 = 10', 'Make the ten.'],
      ['10 + 3 = 13', 'Add what is left.'],
    ], '7 + 6 = 13', <Frames n={7} n2={6} frames={2} />),
    rem('m-add-rem', 'Adding within 20', [
      ['make 10', 'Fill up to 10 first, then add the rest.'],
      ['count on', 'Start at the greater number.'],
      ['add the ones', '13 + 4: 3 + 4 = 7, so 17.'],
      ['doubles', '5 + 5 = 10, 5 + 6 = 11'],
    ]),
    chk('m-add-chk', [
      ['9 + 4 = ?', '13', '9 + 1 = 10, then 10 + 3 = 13.'],
      ['14 + 5 = ?', '19', '4 + 5 = 9, so 19.'],
      ['8 + 8 = ?', '16', 'A double.'],
      ['6 + 7 = ?', '13'],
    ]),
  ],
  'tb1a-c7-sub': [
    ex('m-sub-ten', 'Subtracting from ten', [
      ['14 − 6: there are only 4 ones, not enough to take away 6.', <Frames key="a" n={10} n2={4} />],
      ['Split 14 into *10 and 4*.', <Bond key="b" whole={14} a={10} b={4} />],
      ['Take 6 from the ten: 10 − 6 = 4.', <Frames key="c" n={10} n2={4} cross={0} />],
      ['Add the 4 ones back: 4 + 4 = 8. So *14 − 6 = 8*.', <Eq key="d">14 − 6 = 8</Eq>],
    ]),
    ex('m-sub-other', 'Other ways to subtract', [
      ['*Subtract the ones*: 17 − 3. 7 − 3 = 4, so 17 − 3 = 14.', <Row key="a"><Bond whole={17} a={10} b={7} size={0.7} /><Eq>7 − 3 = 4 → 14</Eq></Row>],
      ['*Count back* a small number: 12 − 2: 11, 10.', <NLine key="b" from={5} to={15} jumps={[{ from: 12, to: 11 }, { from: 11, to: 10 }]} />],
      ['*Count on* when the numbers are close: 15 − 13: from 13 to 15 is 2.', <NLine key="c" from={10} to={20} jumps={[{ from: 13, to: 14 }, { from: 14, to: 15 }]} />],
      ['*Take away in two steps*: 13 − 5. 13 − 3 = 10, then 10 − 2 = 8.', <NLine key="d" from={5} to={15} jumps={[{ from: 13, to: 10, text: '−3' }, { from: 10, to: 8, text: '−2' }]} />],
    ]),
    wk('m-sub-wk', 'Subtract from ten', '15 − 7 = ?', [
      ['15 is 10 and 5.', 'There are not enough ones to take 7.', <Bond key="a" whole={15} a={10} b={5} />],
      ['10 − 7 = 3', 'Take 7 from the ten.'],
      ['3 + 5 = 8', 'Put the ones back.'],
    ], '15 − 7 = 8'),
    wo('m-sub-wo', 'Do not swap the ones digits', ['13 − 6: 6 − 3 = 3, so 13', <Eq key="w">13 − 6 = 13?</Eq>], ['13 − 6: 10 − 6 = 4, 4 + 3 = 7', <Eq key="r">13 − 6 = 7</Eq>], 'We must take 6 from 13, not 3 from 6. When there are not enough ones, take from the ten.'),
    rem('m-sub-rem', 'Subtracting within 20', [['take from 10', '14 − 6: 10 − 6 = 4, 4 + 4 = 8'], ['ones only', '17 − 3: 7 − 3 = 4, so 14'], ['count back / on', 'back for small numbers, on for close numbers']]),
    chk('m-sub-chk', [
      ['12 − 5 = ?', '7', '10 − 5 = 5, 5 + 2 = 7.'],
      ['18 − 4 = ?', '14', '8 − 4 = 4.'],
      ['16 − 9 = ?', '7'],
      ['20 − 10 = ?', '10'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8
  'tb1a-c8-graphs': [
    ex('pg-what', 'Reading a picture graph', [
      ['A *picture graph* uses pictures to show how many.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['Each picture stands for *1* child here. Always read the *key*.', <PicGraph key="b" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['Count the pictures in a row to find how many: 6 children like pears.', <PicGraph key="c" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" hi={2} />],
      ['The *longest* row is the *most*. The *shortest* row is the *fewest*.', <PicGraph key="d" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" hi={1} />],
      ['We can compare: 6 − 3 = 3 more children like pears than bananas. Total: 5 + 3 + 6 = 14.', <Eq key="e">5 + 3 + 6 = 14</Eq>],
    ]),
    wk('pg-wk', 'Answer questions from a graph', 'The graph shows pets. How many more cats than dogs are there?', [
      ['Cats: 7. Dogs: 4.', 'Count each row.', <PicGraph key="a" title="Our pets" icon="cat" rows={[['cats', 7], ['dogs', 4], ['fish', 2]]} unit="pet" />],
      ['7 − 4 = 3', '"How many more" means subtract.'],
    ], '3 more cats than dogs'),
    wo('pg-wo', 'Line up the pictures', ['Pictures spread out look like more', <Col key="w"><Row gap={2.5}><Sprite name="star" size={2} /><Sprite name="star" size={2} /><Sprite name="star" size={2} /></Row><Row gap={0.2}><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /></Row></Col>], ['Pictures lined up neatly are easy to compare', <Col key="r"><Row gap={0.2}><Sprite name="star" size={2} /><Sprite name="star" size={2} /><Sprite name="star" size={2} /></Row><Row gap={0.2}><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /></Row></Col>], 'In a picture graph each picture takes the same space and starts at the same line, so the longer row really has more.'),
    rem('pg-rem', 'Picture graphs', [['key', 'Read what one picture stands for.'], ['most / fewest', 'the longest and shortest rows'], ['compare', 'how many more: subtract']]),
    chk('pg-chk', [
      ['Which fruit is liked the most?', 'pear', 'Its row is the longest: 6.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['How many children like apples?', '5'],
      ['How many children are there altogether?', '14', '5 + 3 + 6 = 14.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9
  'tb1a-c9-count': [
    ex('h-tens', 'Counting in tens', [
      ['To count many things, make *groups of ten*.', <B10 key="a" t={3} o={4} />],
      ['Count the tens: 10, 20, 30. Then the ones: 31, 32, 33, 34.', <B10 key="b" t={3} o={4} />],
      ['34 is *3 tens and 4 ones*.', <PV key="c" heads={['Tens', 'Ones']} digits={[3, 4]} values={['30', '4']} />],
      ['The tens: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred.', <Table key="d" head={['10', '20', '30', '40', '50', '60', '70', '80', '90', '100']} rows={[['ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'one hundred']]} />],
      ['*10 tens make 100*. 100 is one hundred.', <B10 key="e" t={10} />],
    ]),
    ex('h-words', 'Reading and writing numbers to 100', [
      ['Say the tens, then the ones: 47 is *forty-seven*.', <PV key="a" heads={['Tens', 'Ones']} digits={[4, 7]} />],
      ['The tens digit shows its value: in 47, the 4 is worth *40*, the 7 is worth *7*.', <Bond key="b" whole={47} a={40} b={7} />],
      ['A 0 in the ones place means no ones: 60 is *sixty*, 6 tens and 0 ones.', <B10 key="c" t={6} />],
      ['Watch the spelling: f-o-r-t-y (no u), n-i-n-e-t-y, f-i-f-t-y.', <Row key="d"><Word>forty</Word><Word>fifty</Word><Word>ninety</Word></Row>],
    ]),
    wk('h-wk', 'Tens and ones', 'How many tens and ones are in 82? Write it in words.', [
      ['8 tens and 2 ones.', 'The left digit is the tens.', <B10 key="a" t={8} o={2} size={0.8} />],
      ['82 = 80 + 2', ''],
      ['eighty-two', 'Tens word, a hyphen, then the ones word.'],
    ], '8 tens 2 ones; eighty-two'),
    wo('h-wo', 'Place value, not just digits', ['5 tens 3 ones is 35', <Eq key="w">35?</Eq>], ['5 tens 3 ones is 53', <PV key="r" heads={['Tens', 'Ones']} digits={[5, 3]} />], 'Tens go on the left, ones on the right. 53 and 35 are different numbers.'),
    rem('h-rem', 'Numbers to 100', [['tens and ones', '47 = 4 tens 7 ones = 40 + 7'], ['10 tens = 100', 'one hundred']]),
    chk('h-chk', [
      ['What number is 7 tens and 6 ones?', '76'],
      ['Write sixty-nine as a numeral.', '69'],
      ['What is the value of the 9 in 94?', '90', 'It is in the tens place.'],
      ['How many tens make 100?', '10'],
    ]),
  ],
  'tb1a-c9-patterns': [
    ex('pat-what', 'Number patterns', [
      ['In a *number pattern*, numbers change by the *same amount* each time.', <Eq key="a">20, 30, 40, 50</Eq>],
      ['20, 30, 40, 50: each number is *10 more*. The next is 60.', <NLine key="b" from={0} to={100} step={10} jumps={[{ from: 20, to: 30, text: '+10' }, { from: 30, to: 40, text: '+10' }, { from: 40, to: 50, text: '+10' }]} />],
      ['45, 43, 41, 39: each number is *2 less*. The next is 37.', <NLine key="c" from={35} to={45} jumps={[{ from: 45, to: 43, text: '−2' }, { from: 43, to: 41, text: '−2' }, { from: 41, to: 39, text: '−2' }]} />],
      ['To find the rule, look at how much each number *changes* from the one before.', <Eq key="d">+? or −?</Eq>],
      ['On a *hundred square*, moving right is 1 more, moving down is 10 more.', <Table key="e" head={['31', '32', '33', '34']} rows={[[41, 42, 43, 44], [51, 52, 53, 54]]} />],
    ]),
    wk('pat-wk', 'Find the missing number', '64, 69, ?, 79, 84', [
      ['69 − 64 = 5', 'Find the change between two numbers next to each other.'],
      ['Each number is 5 more.', 'Check: 84 − 79 = 5.'],
      ['69 + 5 = 74', ''],
    ], 'The missing number is 74.'),
    rem('pat-rem', 'Number patterns', [['find the rule', 'How much does each number change?'], ['use the rule', 'Add or subtract it to find the next number.']]),
    chk('pat-chk', [
      ['What comes next: 15, 20, 25, 30, ?', '35'],
      ['What comes next: 90, 80, 70, ?', '60'],
      ['What is the rule: 52, 54, 56, 58?', 'add 2 each time'],
    ]),
  ],
  'tb1a-c9-compare': [
    ex('h-cmp', 'Comparing numbers to 100', [
      ['Compare 46 and 39. Look at the *tens* first.', <Col key="a"><B10 t={4} o={6} size={0.7} /><B10 t={3} o={9} size={0.7} /></Col>],
      ['4 tens is more than 3 tens, so *46 is greater than 39*, even though 9 ones is more than 6 ones.', <Table key="b" head={['', 'tens', 'ones']} rows={[['46', 4, 6], ['39', 3, 9]]} />],
      ['If the tens are the same, compare the *ones*: 58 and 54: 8 > 4, so 58 is greater.', <Table key="c" head={['', 'tens', 'ones']} rows={[['58', 5, 8], ['54', 5, 4]]} />],
      ['*10 more* changes the tens digit: 10 more than 46 is 56. *10 less* is 36.', <NLine key="d" from={30} to={60} every={5} jumps={[{ from: 46, to: 56, text: '+10' }, { from: 46, to: 36, text: '−10' }]} />],
      ['To *order* numbers, compare them in pairs, then write them from the smallest or the greatest.', <Eq key="e">39, 46, 54, 58</Eq>],
    ]),
    wo('h-cmp-wo', 'Compare tens before ones', ['29 is greater than 31, because 9 is greater than 1', <Eq key="w">29 &gt; 31?</Eq>], ['31 is greater than 29: 3 tens is more than 2 tens', <Eq key="r">31 &gt; 29</Eq>], 'The tens are worth more than the ones, so we always compare the tens first.'),
    rem('h-cmp-rem', 'Comparing to 100', [['tens first', 'More tens means greater.'], ['same tens?', 'Compare the ones.'], ['10 more / less', 'changes the tens digit by 1']]),
    chk('h-cmp-chk', [
      ['Which is greater, 72 or 68?', '72', '7 tens is more than 6 tens.'],
      ['What is 10 more than 85?', '95'],
      ['What is 1 less than 60?', '59'],
      ['Order from the greatest: 41, 14, 44', '44, 41, 14'],
    ]),
  ],
}

