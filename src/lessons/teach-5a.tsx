import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { LDiv, Table, Word } from './teach-vis'
import { BarModel } from './p2'
import { Chain, FracArea, ShareWholes } from './p5'
import { Box, Cubes, Fig, Views, cuboidCubes, triSpec, type Cube, type FigSpec } from './p5g'
import { IsoDraw, isoBox } from './p4b'

/** Teaching slides for Textbook 5A. */

const fig = (spec: FigSpec, size = 14) => <Fig spec={spec} size={size * 1.5} />
const PLACES = ['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O']
const STEP: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0], [0, 0, 1], [0, 1, 1], [1, 0, 1]]
const ACUTE = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })
const RELATED = triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], related: true, grid: true, w: 12, h: 10 })
const OBTUSE = triSpec([[2, 2], [4, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], foot: 'D', w: 12, h: 10 })
const RIGHT = triSpec([[1, 1], [1, 9], [10, 9]], { names: ['C', 'A', 'B'], base: [1, 2], w: 12, h: 10 })

export const TEACH_5A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: whole numbers
  'tb5a-c1-numbers': [
    ex('n-mil', 'Numbers to 10 million', [
      ['*10 hundred thousands make 1 million*: 1 000 000. A million has *six zeros*.', <Eq key="a">10 × 100 000 = 1 000 000</Eq>],
      ['Nothing new is happening: ten of one place has always made one of the next.', <Word key="b" colour="#3d7be0">ten of these make one of those</Word>],
      ['Count in millions: 1 000 000, 2 000 000 … *10 000 000* (ten million).', <Eq key="c" size={0.8}>10 × 1 000 000 = 10 000 000</Eq>],
      ['A 7-digit number has places up to *millions*: 3 452 160.', <Table key="d" head={PLACES} rows={[[3, 4, 5, 2, 1, 6, 0]]} />],
      ['Values: 3 000 000 + 400 000 + 50 000 + 2000 + 100 + 60.', <Eq key="e" size={0.65}>3 000 000 + 400 000 + 50 000 + 2000 + 100 + 60</Eq>],
      ['In words, read each *group of three*: three million, four hundred and fifty-two thousand, one hundred and sixty.', <Word key="f">three million · 452 thousand · 160</Word>],
    ], {
      notes: [
        'Reading big numbers is a grouping skill, not a counting skill. Cover all but one group of three with your hand and the number becomes easy, because each group is read as an ordinary three-digit number.',
        'Write the spaces. 3452160 is almost unreadable; 3 452 160 reads itself.',
      ],
      ask: ['How many thousands make a million?', 'Which group of three shall we read first?', 'What is the 4 worth in 3 452 160?'],
    }),
    exReal('n-real', 'Where millions turn up', [
      ['Singapore’s population is about 6 million. That is a 7-digit number.', <Eq key="a">≈ 6 000 000</Eq>],
      ['A city’s water use, a country’s budget, the views on a video: all millions.', <Word key="b">6 000 000 views</Word>],
      ['Big numbers are usually *rounded* when reported, because the exact digit hardly matters.', <Eq key="c">6 037 211 ≈ 6 million</Eq>],
      ['But in a bank account or a census, every digit counts, so the zeros must all be there.', <Table key="d" head={PLACES} rows={[[2, 0, 4, 0, 0, 0, 9]]} />],
      ['Knowing the places lets you say instantly whether a number is thousands or millions.', <Word key="e" colour="#3d7be0">count the groups of three</Word>],
    ], { scene: 'rail', ask: ['Would you report a crowd as 6 037 211 or about 6 million? Why?'] }),
    wk('n-wk', 'Words to numerals', 'Write *two million, forty thousand and nine* in numerals.', [
      ['two million → 2 000 000', 'So there are 6 more digits to come.'],
      ['forty thousand → 40 000', 'No hundred thousands, so a 0 there.'],
      ['nine → 9', 'No thousands, hundreds or tens: zeros.'],
      [<Table key="a" head={PLACES} rows={[[2, 0, 4, 0, 0, 0, 9]]} />, 'Fill the chart, then read it off.'],
    ], '2 040 009'),
    wo('n-wo', 'Groups of three digits', ['two million, forty thousand and nine = 240 009', <Eq key="w">240 009?</Eq>], ['= 2 040 009', <Eq key="r">2 040 009</Eq>], 'After the millions digit there must be 6 more digits: 3 for the thousands and 3 for the ones. Use the place-value chart and the zeros look after themselves.'),
    rem('n-rem', 'Big numbers', [
      ['1 million', '1 000 000 = 1000 thousands'],
      ['groups of three', 'millions · thousands · ones'],
      ['value', 'in 3 452 160 the 4 is worth 400 000'],
      ['zeros', 'hold every empty place'],
      ['reading', 'read each group of three on its own'],
    ]),
    chk('n-chk', [
      ['What is the value of 7 in 6 703 215?', '700 000'],
      ['Write 5 000 000 + 30 000 + 8 as a number.', '5 030 008'],
      ['Write 8 090 500 in words.', 'eight million, ninety thousand, five hundred'],
      ['How many thousands are there in 4 000 000?', '4000'],
      ['Which is greater: 3 099 000 or 3 100 000?', '3 100 000'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: whole numbers (2)
  'tb5a-c2-mul10': [
    ex('m10-how', 'Multiplying by 10, 100 and 1000', [
      ['× 10: every digit moves *1 place to the left*. 3 ones become 3 tens: 3 × 10 = *30*.', <Chain key="a" start="3" steps={[['× 10', '30']]} />],
      ['Each digit becomes worth ten times as much, so the whole number does too.', <Word key="b" colour="#3d7be0">each digit, ten times its worth</Word>],
      ['× 100: digits move *2 places* left, because × 100 is × 10 twice. × 1000: *3 places*.', <Chain key="c" start="3" steps={[['× 100', '300']]} />],
      ['245 × 10 = 2450, 245 × 100 = 24 500, 245 × 1000 = 245 000.', <Chain key="d" start="245" steps={[['× 10', '2450'], ['× 10', '24 500'], ['× 10', '245 000']]} />],
      ['Zeros fill the empty places on the right. They are a *result*, not the method.', <Word key="e">× 10 → 1 place · × 100 → 2 · × 1000 → 3</Word>],
    ], {
      notes: ['Say “the digits move”, never “add a zero”. The zero-adding rule collapses the moment decimals arrive in 5B, and a class that learned the shift survives that.'],
      ask: ['Why does × 100 move two places?', 'What happens to the value of each digit?', 'Why is “add a zero” a bad way to say it?'],
    }),
    chk('m10-chk', [
      ['67 × 100 = ?', '6700'],
      ['408 × 1000 = ?', '408 000'],
      ['? × 10 = 5930', '593'],
      ['90 × 100 = ?', '9000'],
      ['How many places left do the digits move for × 1000?', '3'],
    ]),
  ],
  'tb5a-c2-multens': [
    ex('mt-how', 'Multiplying by tens, hundreds and thousands', [
      ['*Split the multiplier*: 400 = 4 × 100. So 36 × 400 = 36 × 4 × 100.', <Eq key="a">36 × 400 = 36 × 4 × 100</Eq>],
      ['We may do a multiplication in any order we like, so we choose the easy order.', <Word key="b" colour="#3d7be0">easy part last</Word>],
      ['36 × 4 = 144, then × 100 = *14 400*.', <Chain key="c" start="36" steps={[['× 4', '144'], ['× 100', '14 400']]} />],
      ['The same trick makes *estimating* easy: 487 × 32 ≈ 500 × 30 = *15 000*.', <Eq key="d">500 × 30 = 15 000</Eq>],
      ['Estimate first, calculate second, then compare. A wild difference means a slip.', <Word key="e">estimate · calculate · compare</Word>],
    ], { ask: ['How would you split 6000?', 'Estimate 487 × 32 before we work it out.'] }),
    chk('mt-chk', [
      ['52 × 30 = ?', '1560'],
      ['18 × 600 = ?', '10 800'],
      ['7 × 8000 = ?', '56 000'],
      ['Estimate 214 × 48.', 'about 10 000'],
      ['25 × 400 = ?', '10 000'],
    ]),
  ],
  'tb5a-c2-div10': [
    ex('d10-how', 'Dividing by 10, 100 and 1000', [
      ['÷ 10: every digit moves *1 place to the right*. 32 000 ÷ 10 = *3200*.', <Chain key="a" start="32 000" steps={[['÷ 10', '3200']]} />],
      ['Each digit becomes worth a tenth as much, so the number is ten times smaller.', <Word key="b" colour="#3d7be0">a tenth of its worth</Word>],
      ['÷ 100: 2 places. ÷ 1000: 3 places.', <Chain key="c" start="32 000" steps={[['÷ 10', '3200'], ['÷ 10', '320'], ['÷ 10', '32']]} />],
      ['Dividing *undoes* multiplying, so it moves the digits the other way.', <Eq key="d">32 × 1000 = 32 000 ↔ 32 000 ÷ 1000 = 32</Eq>],
      ['And if there are not enough digits? Then the answer runs past the point: 32 ÷ 100 = 0.32.', <Eq key="e">32 ÷ 100 = 0.32</Eq>],
    ], { notes: ['The last beat looks forward to 5B. Mention it and move on; the point is that the shift keeps working, while “take away a zero” does not.'], ask: ['What is 7 ÷ 10?', 'Why do we not say “take off a zero”?'] }),
    chk('d10-chk', [
      ['8400 ÷ 100 = ?', '84'],
      ['750 000 ÷ 1000 = ?', '750'],
      ['? ÷ 10 = 406', '4060'],
      ['6000 ÷ 100 = ?', '60'],
      ['Which is bigger: 500 ÷ 10 or 500 ÷ 100?', '500 ÷ 10'],
    ]),
  ],
  'tb5a-c2-divtens': [
    ex('dt-how', 'Dividing by tens, hundreds and thousands', [
      ['Split the divisor, as we split the multiplier: 60 = 10 × 6.', <Eq key="a">4800 ÷ 60 = 4800 ÷ 10 ÷ 6</Eq>],
      ['4800 ÷ 10 = 480, then 480 ÷ 6 = *80*.', <Chain key="b" start="4800" steps={[['÷ 10', '480'], ['÷ 6', '80']]} />],
      ['72 000 ÷ 900: divide by 100, then by 9. 720 ÷ 9 = *80*.', <Chain key="c" start="72 000" steps={[['÷ 100', '720'], ['÷ 9', '80']]} />],
      ['Do the easy division first and the hard one becomes a table fact.', <Word key="d" colour="#3d7be0">shift first, then the table</Word>],
      ['*Check by multiplying back*: 80 × 900 = 72 000 ✓', <Eq key="e">80 × 900 = 72 000 ✓</Eq>],
    ], { ask: ['How would you split ÷ 800?', 'Check your answer by multiplying back.'] }),
    chk('dt-chk', [
      ['5600 ÷ 70 = ?', '80'],
      ['24 000 ÷ 300 = ?', '80'],
      ['63 000 ÷ 9000 = ?', '7'],
      ['4200 ÷ 60 = ?', '70'],
      ['Check: does 90 × 400 = 36 000?', 'yes'],
    ]),
  ],
  'tb5a-c2-order': [
    ex('oo-how', 'Order of operations', [
      ['When a line has several operations, we need *one agreed order*, or different people get different answers.', <Eq key="a">20 − 12 ÷ 4 × 2</Eq>],
      ['*× and ÷ first*, working *from left to right*: 12 ÷ 4 = 3, then 3 × 2 = 6.', <Eq key="b">20 − 3 × 2 = 20 − 6</Eq>],
      ['*Then + and −*, from left to right: 20 − 6 = *14*.', <Eq key="c">= 14</Eq>],
      ['Only + and −? Still left to right: 50 − 20 + 5 = 30 + 5 = *35*, not 50 − 25.', <Eq key="d">50 − 20 + 5 = 35</Eq>],
      ['Only × and ÷? Left to right again: 24 ÷ 4 × 2 = 6 × 2 = *12*, not 24 ÷ 8.', <Eq key="e">24 ÷ 4 × 2 = 12</Eq>],
      ['So: × and ÷ outrank + and −, and otherwise *left to right* settles it.', <Word key="f">× ÷ first · then + − · left to right</Word>],
    ], {
      notes: [
        'The two “only” beats are where the real errors live. Children happily do 50 − 20 + 5 as 50 − 25, because they think + binds tighter. It does not: equal rank means left to right.',
        'Set 12 − 4 + 3 and 12 − (4 + 3) side by side and let the different answers make the case for brackets.',
      ],
      ask: ['Which comes first here, and why?', 'Does + come before −?', 'Work 24 ÷ 4 × 2 aloud, step by step.'],
    }),
    exWhy('oo-why', 'Why we need a rule at all', [
      ['Two people work out 2 + 3 × 4 and get 20 and 14.', <Eq key="a">2 + 3 × 4 = 20? 14?</Eq>],
      ['Both followed a sensible plan: one went left to right, one multiplied first.', <Col key="b"><Eq size={0.85}>(2 + 3) × 4 = 20</Eq><Eq size={0.85}>2 + (3 × 4) = 14</Eq></Col>],
      ['Mathematics cannot have two answers to one line, so the world agreed on one order.', <Word key="c" colour="#3d7be0">an agreement, not a law of nature</Word>],
      ['The agreement is: *× and ÷ before + and −*. So 2 + 3 × 4 = *14*.', <Eq key="d">= 14</Eq>],
      ['And when you want the other meaning, you say so with *brackets*.', <Eq key="e">(2 + 3) × 4 = 20</Eq>],
    ], { ask: ['Which answer is right, and who decides?', 'How would you write the other meaning?'] }),
    wo('oo-wo', 'Multiply and divide before adding and subtracting', ['20 − 12 ÷ 4 × 2 = 8 ÷ 4 × 2 = 4', <Eq key="w">4?</Eq>], ['20 − 12 ÷ 4 × 2 = 20 − 6 = 14', <Eq key="r">14</Eq>], 'Doing 20 − 12 first breaks the rule: ÷ and × come before −. The subtraction waits until the end.'),
    chk('oo-chk', [
      ['8 + 6 × 5 = ?', '38'],
      ['36 ÷ 4 − 2 × 3 = ?', '3'],
      ['45 − 15 + 10 = ?', '40'],
      ['30 ÷ 5 × 3 = ?', '18'],
      ['100 − 4 × 5 + 10 = ?', '90'],
    ]),
  ],
  'tb5a-c2-brackets': [
    ex('br-how', 'Brackets first', [
      ['*Brackets* change the order: work out what is inside them *first*.', <Eq key="a">(20 − 12) ÷ 4 × 2</Eq>],
      ['(20 − 12) = 8, then 8 ÷ 4 × 2 = 2 × 2 = *4*.', <Eq key="b">8 ÷ 4 × 2 = 4</Eq>],
      ['Compare with the same line without brackets, which gave 14. The brackets matter.', <Col key="c"><Eq size={0.85}>20 − 12 ÷ 4 × 2 = 14</Eq><Eq size={0.85}>(20 − 12) ÷ 4 × 2 = 4</Eq></Col>],
      ['The full order: *brackets*, then *× and ÷* (left to right), then *+ and −* (left to right).', <Word key="d">( ) → × ÷ → + −</Word>],
      ['Brackets let a two-step problem fit on one line: 3 pens at $2 and a book at $7, shared by 2.', <Eq key="e">(3 × 2 + 7) ÷ 2</Eq>],
      ['Inside the brackets the rules still apply: 3 × 2 = 6 before the + 7. So the answer is *$6.50*.', <Eq key="f">(6 + 7) ÷ 2 = 6.5</Eq>],
    ], {
      notes: ['Brackets are not an extra rule but a way of overriding the usual one. Ask the class to write a line that needs them, then one that does not.'],
      ask: ['What do we do inside the brackets first?', 'Where would brackets change this answer?', 'Write 20 shared by 4 then doubled, in one line.'],
    }),
    chk('br-chk', [
      ['(8 + 6) × 5 = ?', '70'],
      ['48 ÷ (4 + 2) = ?', '8'],
      ['100 − (25 + 15) × 2 = ?', '20'],
      ['(36 − 6) ÷ (2 + 3) = ?', '6'],
      ['Put brackets in 2 + 6 × 4 to make 32.', '(2 + 6) × 4'],
    ]),
  ],
  'tb5a-c2-word': [
    wk('bw-wk', 'Big numbers in a story', 'A factory made 24 600 toys in 6 days, the same number each day. It packs the toys in boxes of 20. How many boxes does it fill each day?', [
      ['24 600 ÷ 6 = 4100 toys a day', 'Step 1: one day — find one unit first.'],
      ['4100 ÷ 20 = 410 boxes', 'Step 2: ÷ 10, then ÷ 2.'],
      ['Check: 410 × 20 × 6 = 49 200? No — 410 × 20 = 8200, × 6 = 49 200.', 'That is twice 24 600, so re-read: 4100 ÷ 20 = 205.'],
      ['205 boxes a day. Check: 205 × 20 = 4100 ✓, 4100 × 6 = 24 600 ✓', 'The check caught the slip.'],
    ], 'It fills 205 boxes each day.'),
    tw('bw-tw', 'Two ways to plan a two-step problem', '24 600 toys in 6 days, packed in boxes of 20. How many boxes each day?',
      ['Find one day first', [<Eq key="a1">24 600 ÷ 6 = 4100</Eq>, <Eq key="a2">4100 ÷ 20 = 205</Eq>, <Cap key="a3">Day first, then boxes.</Cap>]],
      ['Find all the boxes first', [<Eq key="b1">24 600 ÷ 20 = 1230</Eq>, <Eq key="b2">1230 ÷ 6 = 205</Eq>, <Cap key="b3">Boxes first, then days.</Cap>]],
      'Either order works, because dividing by 6 and by 20 can be done in any order. Choose whichever gives the easier numbers — and the two routes check each other.'),
    rem('w2-rem', 'Whole numbers', [
      ['× 10, 100, 1000', 'digits move left'],
      ['÷ 10, 100, 1000', 'digits move right'],
      ['split', '× 400 is × 4 then × 100'],
      ['order', '( ) → × ÷ → + −, left to right'],
      ['units', 'find 1 unit, then answer'],
    ]),
    chk('bw-chk', [
      ['A stadium has 45 rows of 300 seats. How many seats?', '13 500'],
      ['$84 000 is shared equally among 400 workers. How much does each get?', '$210'],
      ['8 crates hold 240 tins each. The tins are repacked in boxes of 30. How many boxes?', '64'],
      ['A tank holds 36 000 ml. How many 400 ml bottles can it fill?', '90'],
      ['A machine makes 1200 parts an hour. How many in 8 hours, packed in 50s?', '192 boxes'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: fractions and division
  'tb5a-c3-fracdiv': [
    ex('fd-how', 'Division gives a fraction', [
      ['Share *1* tart among *3* children: each gets *1/3*. So 1 ÷ 3 = 1/3.', <ShareWholes key="a" a={1} b={3} />],
      ['Share *2* pizzas among *3* people. Cut each into thirds, and give each person one third of each.', <ShareWholes key="b" a={2} b={3} />],
      ['Each person has 2 of the thirds: *2/3*.', <Eq key="c">2 ÷ 3 = 2/3</Eq>],
      ['So *a ÷ b = a/b*. A fraction is a division waiting to be done.', <Word key="d" colour="#3d7be0">a fraction is a division</Word>],
      ['That is why the line in 2/3 does the same job as the ÷ sign.', <Eq key="e">2/3 = 2 ÷ 3</Eq>],
      ['When the answer is more than 1, write a mixed number: 5 ÷ 4 = 5/4 = *1 1/4*.', <ShareWholes key="f" a={5} b={4} size={3.4} />],
    ], {
      notes: [
        'This is one of the most useful ideas in the whole of P5. “A fraction is a division” explains fraction-to-decimal conversion, division with remainders written as fractions, and ratio work later on.',
        'Do the pizza sharing physically with paper circles. Each person collecting one third from each pizza is the picture that makes 2 ÷ 3 = 2/3 obvious.',
      ],
      ask: ['Share 3 cakes among 4. How much each?', 'Why does the fraction line mean divide?', 'Is 7 ÷ 2 more or less than 1? How do you know before dividing?'],
    }),
    wo('fd-wo', 'The divided number goes on top', ['2 ÷ 3 = 3/2', <Eq key="w">3/2?</Eq>], ['2 ÷ 3 = 2/3', <Eq key="r">2/3</Eq>], '2 things shared among 3 people gives each less than one whole thing, so the answer must be less than 1. 3/2 is more than 1.'),
    chk('fd-chk', [
      ['3 ÷ 5 = ?', '3/5'],
      ['7 ÷ 2 = ?', '3 1/2'],
      ['4 ℓ of juice is shared among 5 friends. How much does each get?', '4/5 ℓ'],
      ['9 ÷ 4 = ?', '2 1/4'],
      ['3 cakes are shared among 8 children. How much does each get?', '3/8 of a cake'],
    ]),
  ],
  'tb5a-c3-fracdec': [
    ex('fe-how', 'Fractions as decimals', [
      ['One way: make the denominator *10, 100 or 1000*. 3/4 = 75/100 = *0.75*.', <Eq key="a">3/4 = 75/100 = 0.75</Eq>],
      ['That only works when the denominator divides into 10, 100 or 1000.', <Word key="b" colour="#e8423f">not always possible</Word>],
      ['The way that always works: *divide*, because a fraction is a division. 3/8 = 3 ÷ 8.', <LDiv key="c" by={8} n="3.000" q="0.   " />],
      ['Write 3 as 3.000, then divide: 30 tenths ÷ 8 = 3 r 6; 60 ÷ 8 = 7 r 4; 40 ÷ 8 = 5.', <LDiv key="d" by={8} n="3.000" q="0.375" lines={['2 4  ', '---  ', '  60 ', '  56 ', '  -- ', '   40', '   40', '   --', '    0']} size={0.65} />],
      ['So 3/8 = *0.375*, the same answer the other method would give.', <Eq key="e">3/8 = 0.375</Eq>],
      ['Some never end: 2/3 = 0.666… Round as asked: *0.67* to 2 decimal places.', <Eq key="f">2/3 ≈ 0.67</Eq>],
    ], {
      notes: ['Equivalent fractions are quicker when they work; division always works. Children should know both and choose.'],
      ask: ['Can 1/3 be written over 10, 100 or 1000? Try it.', 'Which method would you use for 7/8? And for 5/6?'],
    }),
    tw('fe-tw', 'Two ways to make a decimal', 'Write 7/20 as a decimal.',
      ['Equivalent fraction', [<Eq key="a1">7/20 = 35/100</Eq>, <Eq key="a2">= 0.35</Eq>, <Cap key="a3">× 5 top and bottom.</Cap>]],
      ['Divide', [<Eq key="b1">7 ÷ 20 = 0.35</Eq>, <Eq key="b2">7.00 ÷ 20</Eq>, <Cap key="b3">Long division; always works.</Cap>]],
      'When the denominator divides into 100 — 2, 4, 5, 10, 20, 25, 50 — the equivalent fraction is faster. For 3, 6, 7 and 9 it cannot be done, so divide.'),
    chk('fe-chk', [
      ['2/5 as a decimal?', '0.4'],
      ['7/8 as a decimal?', '0.875'],
      ['5/6 to 2 decimal places?', '0.83'],
      ['1 3/4 as a decimal?', '1.75'],
      ['Which is greater: 3/8 or 0.4?', '0.4', '3/8 = 0.375.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: four operations of fractions
  'tb5a-c4-addsub': [
    ex('ms-how', 'Adding and subtracting mixed numbers', [
      ['*Add the wholes*, then the fractions, with a common denominator.', <Eq key="a">2 1/2 + 1 2/3 = 3 + 3/6 + 4/6</Eq>],
      ['3/6 + 4/6 = 7/6, which is more than a whole: 7/6 = 1 1/6.', <Eq key="b">7/6 = 1 1/6</Eq>],
      ['So 3 + 1 1/6 = *4 1/6*. Always check whether the fraction part has grown past 1.', <Eq key="c">= 4 1/6</Eq>],
      ['Subtracting: 4 1/4 − 1 2/3 = 4 3/12 − 1 8/12. But 3/12 is less than 8/12.', <Eq key="d">4 3/12 − 1 8/12</Eq>],
      ['So *rename one whole* as 12/12: 4 3/12 becomes 3 15/12.', <Eq key="e">4 3/12 = 3 15/12</Eq>],
      ['Now subtract: 3 15/12 − 1 8/12 = *2 7/12*. The same renaming as in column subtraction.', <Eq key="f">= 2 7/12</Eq>],
    ], {
      notes: ['Name the connection to column subtraction out loud. Borrowing a ten and borrowing a whole are the same move, and children who see that stop panicking.'],
      ask: ['Has the fraction part gone past 1?', 'Is the first fraction big enough to subtract from?', 'What does one whole become in twelfths?'],
    }),
    wo('ms-wo', 'Rename a whole, do not swap', ['4 1/4 − 1 2/3: take 1/4 from 2/3 → 3 5/12', <Eq key="w">3 5/12?</Eq>], ['Rename: 3 15/12 − 1 8/12 = 2 7/12', <Eq key="r">2 7/12</Eq>], 'Always take the second fraction from the first. If the first is too small, rename one whole — never turn the subtraction round.'),
    chk('ms-chk', [
      ['1 3/4 + 2 1/2 = ?', '4 1/4'],
      ['5 1/3 − 2 5/6 = ?', '2 1/2'],
      ['3 − 1 3/8 = ?', '1 5/8'],
      ['2 2/5 + 1 3/4 = ?', '4 3/20'],
      ['4 1/6 − 1 1/2 = ?', '2 2/3'],
    ]),
  ],
  'tb5a-c4-wordas': [
    wk('wa-wk', 'Mixed numbers in a story', 'Omar’s bag has a mass of 2 3/4 kg. Mira’s bag is 1 5/6 kg lighter. What is the total mass of the two bags?', [
      [<BarModel key="a" unit="kg" rows={[{ name: 'Omar', parts: [{ v: 11, label: '2 3/4 kg' }] }, { name: 'Mira', parts: [{ v: 3.67, label: '?', tone: 1 }, { v: 7.33, label: '1 5/6 kg', tone: 2 }] }]} />, 'Draw it: “lighter” means a shorter bar.'],
      ['Mira: 2 3/4 − 1 5/6 = 2 9/12 − 1 10/12 = 1 21/12 − 1 10/12 = 11/12 kg', 'Step 1. Rename one whole.'],
      ['Total: 2 3/4 + 11/12 = 2 9/12 + 11/12 = 2 20/12 = 3 2/3 kg', 'Step 2. Simplify 8/12 to 2/3.'],
      ['Check: is 3 2/3 kg sensible? Two bags, one under 3 kg and one about 1 kg ✓', ''],
    ], 'The total mass is 3 2/3 kg.'),
    chk('wa-chk', [
      ['A ribbon is 4 1/2 m. 1 3/4 m is cut off. How much is left?', '2 3/4 m'],
      ['Felix ran 2 2/5 km and walked 1 1/2 km. How far did he go?', '3 9/10 km'],
      ['A jug holds 2 1/4 ℓ. 5/6 ℓ is poured out. How much is left?', '1 5/12 ℓ'],
      ['Two parcels weigh 1 1/2 kg and 2 3/8 kg. What is the difference?', '7/8 kg'],
    ]),
  ],
  'tb5a-c4-fxw': [
    ex('fw-how', 'A fraction times a whole number', [
      ['3/4 × 12 means *3/4 of 12*. Cut 12 into 4 equal parts and take 3 of them.', <BarModel key="a" rows={[{ parts: [3, 3, 3, 3].map((v, i) => ({ v, label: '3', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: 12 }} />],
      ['12 ÷ 4 = 3, then 3 × 3 = *9*. Divide by the bottom, multiply by the top.', <Eq key="b">12 ÷ 4 × 3 = 9</Eq>],
      ['Or *multiply the numerator*: 3/4 × 12 = (3 × 12)/4 = 36/4 = *9*. Same answer.', <Eq key="c">3/4 × 12 = 36/4 = 9</Eq>],
      ['*Cancel first* to keep the numbers small: the 4 below goes into the 12 above, 3 times.', <Eq key="d">3/1 × 3 = 9</Eq>],
      ['The answer need not be a whole number: 2/5 × 7 = 14/5 = *2 4/5*.', <Eq key="e">2/5 × 7 = 2 4/5</Eq>],
      ['And it is always *less* than the whole number, because we take only part of it.', <Word key="f" colour="#3d7be0">part of it, so smaller</Word>],
    ], {
      notes: ['Cancelling before multiplying is a habit worth insisting on now. In P6, with bigger numbers, children who multiply first drown.'],
      ask: ['Which number do we divide by?', 'Can you cancel before multiplying?', 'Will the answer be bigger or smaller than 7?'],
    }),
    chk('fw-chk', [
      ['2/3 × 18 = ?', '12'],
      ['5/8 × 24 = ?', '15'],
      ['3/4 × 5 = ?', '3 3/4'],
      ['4/9 × 27 = ?', '12'],
      ['5/6 of 48 pupils are present. How many are present?', '40'],
    ]),
  ],
  'tb5a-c4-fxf': [
    ex('ff-how', 'A fraction of a fraction', [
      ['2/3 × 3/4 means *2/3 of 3/4*. Shade 3/4 of a square in columns.', <FracArea key="a" a={[2, 3]} b={[3, 4]} show="cols" />],
      ['Now take 2/3 of that, cutting the other way. Look at the *overlap*.', <FracArea key="b" a={[2, 3]} b={[3, 4]} />],
      ['The square is in 12 parts and 6 are doubly shaded: *6/12 = 1/2*.', <Eq key="c">6/12 = 1/2</Eq>],
      ['The picture shows why the rule works: 3 × 4 parts in all, 2 × 3 of them shaded.', <Eq key="d">2/3 × 3/4 = (2 × 3)/(3 × 4)</Eq>],
      ['So *multiply the numerators, multiply the denominators*. 6/12 = 1/2.', <Eq key="e">= 6/12 = 1/2</Eq>],
      ['*Cancel first*: the 3s cancel, and 2 and 4 share a 2, leaving 1/2 straight away.', <Eq key="f">2/3 × 3/4 = 1/2</Eq>],
    ], {
      notes: ['The area model is the proof, not an illustration. Draw it once slowly and the multiply-across rule stops being arbitrary.'],
      ask: ['Where is the overlap?', 'How many parts is the square in now, and why?', 'Will the answer be bigger or smaller than 3/4?'],
    }),
    exWhy('ff-why', 'Why multiplying can make things smaller', [
      ['With whole numbers, multiplying makes things bigger. With fractions it often does not.', <Eq key="a">1/2 × 1/2 = 1/4</Eq>],
      ['Because *× a fraction less than 1* means taking a *part* of something.', <Word key="b" colour="#3d7be0">× means “of”</Word>],
      ['Half of a half is a quarter, so the answer is smaller than both.', <FracArea key="c" a={[1, 2]} b={[1, 2]} />],
      ['× 1 leaves it unchanged, × more than 1 makes it bigger, × less than 1 makes it smaller.', <Table key="d" head={['multiply by', 'result']} rows={[['less than 1', 'smaller'], ['1', 'the same'], ['more than 1', 'bigger']]} />],
      ['So use that as a check: 3/5 × 20 must be less than 20, and 1 1/2 × 20 must be more.', <Word key="e">use it to check every answer</Word>],
    ], { ask: ['Is 2/3 × 9 more or less than 9?', 'What about 1 1/4 × 9?'] }),
    wo('ff-wo', 'Multiply across, not across the cross', ['2/3 × 3/4 = 5/7', <Eq key="w">5/7?</Eq>], ['2/3 × 3/4 = 6/12 = 1/2', <Eq key="r">1/2</Eq>], 'Adding the tops and bottoms is the addition mistake in disguise. A fraction of a fraction is smaller than both, and 5/7 is bigger than 2/3.'),
    chk('ff-chk', [
      ['1/2 × 1/3 = ?', '1/6'],
      ['3/5 × 5/6 = ?', '1/2'],
      ['4/9 × 3/8 = ?', '1/6'],
      ['2/3 × 6/7 = ?', '4/7'],
      ['Is 3/4 × 2/5 bigger or smaller than 2/5?', 'smaller'],
    ]),
  ],
  'tb5a-c4-mxw': [
    ex('mw-how', 'A mixed number times a whole number', [
      ['2 1/3 × 4. Make it an *improper fraction* first: 2 1/3 = 7/3.', <Eq key="a">2 1/3 = 7/3</Eq>],
      ['7/3 × 4 = 28/3 = *9 1/3*.', <Eq key="b">7/3 × 4 = 28/3 = 9 1/3</Eq>],
      ['Or *split the mixed number*: 2 × 4 = 8 and 1/3 × 4 = 1 1/3.', <Eq key="c">8 + 1 1/3</Eq>],
      ['8 + 1 1/3 = *9 1/3*: the two methods agree, which is the check.', <Eq key="d">= 9 1/3 ✓</Eq>],
      ['Estimate first: 2 1/3 is a bit more than 2, so expect a bit more than 8.', <Word key="e" colour="#3d7be0">a bit more than 8</Word>],
    ], { ask: ['Estimate before you start.', 'Which method do you prefer, and why?'] }),
    chk('mw-chk', [
      ['1 1/2 × 6 = ?', '9'],
      ['3 2/5 × 5 = ?', '17'],
      ['2 3/4 × 3 = ?', '8 1/4'],
      ['1 1/6 × 4 = ?', '4 2/3'],
      ['Estimate 4 7/8 × 6.', 'about 30'],
    ]),
  ],
  'tb5a-c4-word': [
    wk('fwd-rem', 'A fraction of the remainder', 'Faris had $120. He spent 1/3 of it on shoes and 1/4 of the remainder on a book. How much money did he have left?', [
      ['Shoes: 1/3 × $120 = $40', ''],
      ['Remainder: $120 − $40 = $80', 'The phrase “the remainder” means what is left.'],
      ['Book: 1/4 × $80 = $20', '1/4 of the remainder, not of $120.'],
      ['Left: $80 − $20 = $60', 'Check: 40 + 20 + 60 = 120 ✓'],
    ], 'He had $60 left.'),
    wk('fwd-whole', 'Finding the whole from a part', '3/5 of a number is 24. What is the number?', [
      [<BarModel key="a" rows={[{ parts: [8, 8, 8, 8, 8].map((v, i) => ({ v, label: i < 3 ? '' : '?', tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} total={{ v: '?' }} />, '5 units in all; 3 of them are 24.'],
      ['3 units = 24 → 1 unit = 8', 'Find one unit first. Always.'],
      ['5 units = 5 × 8 = 40', ''],
      ['Check: 3/5 × 40 = 24 ✓', ''],
    ], 'The number is 40.'),
    tw('fwd-tw', 'Two ways through “a fraction of the remainder”', 'Faris spent 1/3 of $120, then 1/4 of the remainder.',
      ['Step by step', [<Eq key="a1">1/3 × 120 = 40</Eq>, <Eq key="a2">120 − 40 = 80</Eq>, <Eq key="a3">1/4 × 80 = 20</Eq>, <Cap key="a4">Left: $60.</Cap>]],
      ['In units', [<Eq key="b1">3 units = $120</Eq>, <Eq key="b2">remainder = 2 units</Eq>, <Eq key="b3">left = 3/4 of 2 units</Eq>, <Cap key="b4">= 1 1/2 units = $60.</Cap>]],
      'Step by step is safer while the fractions are simple. The unit method is faster and is what P6 ratio work is built on, so it is worth practising now.'),
    rem('fo-rem', 'Fractions', [
      ['fraction = division', 'a ÷ b = a/b'],
      ['mixed ±', 'wholes, then fractions; rename a whole'],
      ['× whole', 'divide by the bottom, times the top; cancel first'],
      ['× fraction', 'tops × tops, bottoms × bottoms'],
      ['× less than 1', 'the answer gets smaller'],
      ['remainder', 'a fraction of what is left, not of the whole'],
    ]),
    chk('fwd-chk', [
      ['Hana had 60 beads. She used 2/5 of them, then 1/2 of the remainder. How many are left?', '18'],
      ['2/7 of the pupils are girls. There are 30 boys. How many pupils are there?', '42'],
      ['3/4 of a number is 27. What is the number?', '36'],
      ['Ravi read 1/3 of a book, then 1/2 of the remainder. What fraction is left?', '1/3'],
      ['Mei spent 2/5 of her money and had $36 left. How much had she at first?', '$60'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: area of a triangle
  'tb5a-c5-bh': [
    ex('bh-what', 'Base and height of a triangle', [
      ['*Any* side of a triangle can be the *base*. Here AB is the base.', fig(ACUTE)],
      ['The *height* goes from the *opposite corner* to the base, at a *right angle*: CD ⊥ AB.', fig(ACUTE)],
      ['So base and height come as a *pair*: choose a base and the height follows.', <Word key="c" colour="#3d7be0">a base and its height</Word>],
      ['In an *obtuse-angled* triangle the height can land *outside*, so we extend the base to meet it.', fig(OBTUSE)],
      ['In a *right-angled* triangle the two sides at the right angle are already a base and its height.', fig(RIGHT)],
      ['Every triangle has three base-and-height pairs, and all three give the same area.', <Word key="f">three pairs, one area</Word>],
    ], {
      notes: [
        'Give out a cut-out triangle and a set square and ask for all three heights. Children who have drawn them stop treating “the height” as a single fixed line.',
        'The obtuse case is the one that is examined. Draw the extension of the base as a dotted line so it is clearly not part of the triangle.',
      ],
      ask: ['Which side is the base here?', 'What angle must the height make with it?', 'Can a height lie outside the triangle?'],
    }),
    wo('bh-wo', 'The height is not the slanting side', ['The height of the triangle is AC', fig(ACUTE, 9)], ['The height is CD, perpendicular to AB', fig(ACUTE, 9)], 'The height must meet the base at a right angle. A slanting side is always longer than the height, so using it makes the area too big.'),
    chk('bh-chk', [
      ['What angle does the height make with the base?', 'a right angle (90°)'],
      ['Can the height be outside the triangle?', 'yes, in an obtuse-angled triangle'],
      ['How many base-and-height pairs has a triangle?', '3'],
      ['In a right-angled triangle, which sides can be the base and height?', 'the two sides at the right angle'],
      ['If the base is BC, from which corner does the height come?', 'A, the opposite corner'],
    ]),
  ],
  'tb5a-c5-area': [
    ex('ta-how', 'Area of a triangle', [
      ['Draw the *related rectangle*: same base, same height.', fig(RELATED)],
      ['The two small triangles outside fit exactly over the one inside.', fig(RELATED)],
      ['So the triangle is *half* the rectangle, whose area is base × height.', <Eq key="c">Area = 1/2 × b × h</Eq>],
      ['Base 8 cm, height 5 cm: 1/2 × 8 × 5 = *20 cm²*.', <Eq key="d">1/2 × 8 × 5 = 20 cm²</Eq>],
      ['Halve whichever number halves easily: 1/2 of 8 is 4, then 4 × 5 = 20.', <Word key="e" colour="#3d7be0">halve the easy one</Word>],
      ['It works for every triangle, including obtuse ones, because the halving argument does not depend on the shape.', fig(OBTUSE)],
    ], {
      notes: [
        'Cut the related rectangle out of paper and fold the two outside triangles onto the inside one. That one demonstration replaces a lot of telling.',
        'Insist on cm² in the answer. Area units are the commonest lost mark in this chapter.',
      ],
      ask: ['What is the area of the rectangle around it?', 'So what is the triangle’s area?', 'Which number is easier to halve here?'],
    }),
    wk('ta-wk', 'An obtuse-angled triangle', 'A triangle has a base of 6 cm. Its height, which falls outside the triangle, is 7 cm. Find its area.', [
      ['Area = 1/2 × 6 × 7', 'The formula works for every triangle.'],
      ['= 1/2 × 42 = 21', 'Or 1/2 of 6 is 3, then 3 × 7 = 21.'],
      ['Units: an area, so cm²', ''],
    ], 'The area is 21 cm².', fig(OBTUSE)),
    wk('ta-wk2', 'Working backwards', 'A triangle has an area of 30 cm² and a base of 12 cm. Find its height.', [
      ['1/2 × 12 × h = 30', 'Put what you know into the formula.'],
      ['6 × h = 30', '1/2 × 12 = 6.'],
      ['h = 30 ÷ 6 = 5', ''],
      ['Check: 1/2 × 12 × 5 = 30 ✓', ''],
    ], 'The height is 5 cm.'),
    chk('ta-chk', [
      ['Base 10 m, height 4 m. Area?', '20 m²'],
      ['Base 9 cm, height 6 cm. Area?', '27 cm²'],
      ['A triangle has area 30 cm² and base 12 cm. What is its height?', '5 cm'],
      ['Base 7 cm, height 8 cm. Area?', '28 cm²'],
      ['A triangle has area 48 m² and height 8 m. What is its base?', '12 m'],
    ]),
  ],
  'tb5a-c5-composite': [
    ex('tc-how', 'Composite figures', [
      ['*Split* a figure into rectangles and triangles, find each area, then *add*.', <Word key="a">rectangle + triangle</Word>],
      ['A house shape: a rectangle 8 cm by 5 cm, with a roof triangle of base 8 cm and height 3 cm.', <Col key="b"><Eq size={0.85}>8 × 5 = 40</Eq><Eq size={0.85}>1/2 × 8 × 3 = 12</Eq></Col>],
      ['Total: 40 + 12 = *52 cm²*.', <Eq key="c">40 + 12 = 52 cm²</Eq>],
      ['Or *take away*: a shaded triangle inside a 10 × 6 rectangle, with two white triangles cut off.', <Eq key="d">60 − 15 − 15 = 30 cm²</Eq>],
      ['Label every piece as you go, and keep a list. Lost pieces are the usual error.', <Word key="e" colour="#e8423f">label and list</Word>],
      ['Then ask whether the total is sensible: it must be less than the whole rectangle.', <Word key="f">is it sensible?</Word>],
    ], {
      notes: ['Make the class decide where to cut before any arithmetic. Two different cuts giving the same area is the most convincing check there is.'],
      ask: ['Where would you cut it, and why there?', 'Could you get it by taking away instead?', 'Is your total less than the whole rectangle?'],
    }),
    tw('tc-tw', 'Two ways at a shaded triangle', 'A triangle is shaded inside a 10 cm by 6 cm rectangle, with its apex on the top edge.',
      ['Formula', [<Eq key="a1">1/2 × 10 × 6</Eq>, <Eq key="a2">= 30 cm²</Eq>, <Cap key="a3">Base and height straight off the rectangle.</Cap>]],
      ['Take away', [<Eq key="b1">rectangle = 60</Eq>, <Eq key="b2">two white triangles = 15 + 15</Eq>, <Eq key="b3">60 − 30 = 30 cm²</Eq>]],
      'The formula is quicker when the base and height are given. Taking away is the one to reach for when the shaded part has an awkward shape — and here it proves the formula.'),
    rem('tr-rem', 'Triangles', [
      ['base', 'any side you choose'],
      ['height', '⊥ to that base, from the opposite corner'],
      ['area', '1/2 × base × height'],
      ['obtuse', 'the height may fall outside'],
      ['composite', 'split and add, or take away'],
      ['units', 'always cm² or m²'],
    ]),
    chk('tc-chk', [
      ['A square of side 6 cm has a triangle of base 6 cm and height 4 cm on top. Total area?', '48 cm²'],
      ['A 10 cm by 8 cm rectangle has a triangle of base 10 cm and height 8 cm shaded. What area is unshaded?', '40 cm²'],
      ['A figure is a 7 cm by 4 cm rectangle with a triangle of base 4 cm and height 3 cm cut off. Area?', '22 cm²'],
      ['Two triangles, each base 5 cm and height 6 cm, are joined. Total area?', '30 cm²'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: volume
  'tb5a-c6-cubic': [
    ex('cu-what', 'Volume in unit cubes', [
      ['*Volume* is the amount of *space* a solid takes up.', <Cubes key="a" cubes={cuboidCubes(3, 2, 2)} size={9} />],
      ['Length is measured in units, area in squares, and volume in *cubes*.', <Word key="b" colour="#3d7be0">units · squares · cubes</Word>],
      ['This cuboid is 3 by 2 by 2: *12 unit cubes*.', <Cubes key="c" cubes={cuboidCubes(3, 2, 2)} size={9} />],
      ['Count the *hidden* cubes too. This solid has 9, though not all can be seen.', <Cubes key="d" cubes={STEP} size={9} />],
      ['Count in *layers*: 6 in the bottom layer and 6 in the top makes 12.', <Row key="e"><Cubes cubes={cuboidCubes(3, 2, 1)} size={6} /><Cubes cubes={cuboidCubes(3, 2, 2)} size={6} /></Row>],
      ['Layers are the idea the formula will come from, so count that way from the start.', <Word key="f">a layer at a time</Word>],
    ], {
      notes: ['Use real cubes. Children consistently undercount hidden cubes from a drawing, and building the solid settles it.'],
      ask: ['How many cubes can you not see?', 'How many in one layer?', 'How many layers?'],
    }),
    chk('cu-chk', [
      ['How many unit cubes in a 4 by 3 by 2 cuboid?', '24'],
      ['Two solids are made of 10 and 12 cubes. Which has the greater volume?', 'the one with 12'],
      ['A solid has 5 cubes in each layer and 4 layers. How many cubes?', '20'],
      ['Why must you count hidden cubes?', 'They take up space too.'],
    ]),
  ],
  'tb5a-c6-cm3': [
    ex('cm-what', 'Cubic centimetres and cubic metres', [
      ['A cube with 1 cm edges has a volume of *1 cubic centimetre*, *1 cm³*, about a sugar cube.', <Box key="a" l={1} b={1} h={1} labels={['1 cm', '1 cm', '1 cm']} size={6} />],
      ['The little 3 says *three directions*: length, breadth and height.', <Word key="b" colour="#3d7be0">cm² is flat, cm³ is solid</Word>],
      ['A cube with 1 m edges has a volume of *1 m³*: rooms, tanks and lorries are measured in these.', <Box key="c" l={1} b={1} h={1} labels={['1 m', '1 m', '1 m']} size={7} colour="#a9d8ff" />],
      ['1 m³ is a *lot* of cm³: 100 × 100 × 100 = 1 000 000 cm³.', <Eq key="d">1 m³ = 1 000 000 cm³</Eq>],
      ['Choose the unit to fit the thing: a dice in cm³, a classroom in m³.', <Table key="e" head={['thing', 'unit']} rows={[['dice', 'cm³'], ['lunch box', 'cm³'], ['room', 'm³'], ['swimming pool', 'm³']]} />],
    ], {
      notes: ['Make a 1 m³ frame from metre rules or rolled newspaper and stand a child inside it. The size of a cubic metre is otherwise never believed.'],
      ask: ['What does the little 3 mean?', 'Would you measure a bus in cm³ or m³?', 'Is 1 m³ bigger than 1000 cm³?'],
    }),
    chk('cm-chk', [
      ['Would you measure a shoebox in cm³ or m³?', 'cm³'],
      ['What does 5 m³ mean?', 'the space of 5 cubes with 1 m edges'],
      ['Which is larger: 1 m³ or 100 000 cm³?', '1 m³'],
      ['What is the difference between cm² and cm³?', 'cm² measures area; cm³ measures volume'],
    ]),
  ],
  'tb5a-c6-iso': [
    ex('is-how', 'Drawing cubes and cuboids', [
      ['On *isometric dot paper*, vertical edges stay *vertical*; the others slant along the dots.', <IsoDraw key="a" {...isoBox(1, 1, 1)} size={8} />],
      ['Draw the front face first, then the slanting edges, then the back edges you can see.', <IsoDraw key="b" {...isoBox(2, 2, 2)} size={10} />],
      ['Keep parallel edges parallel: that is what makes it look solid.', <Word key="c" colour="#3d7be0">parallel stays parallel</Word>],
      ['A 4 by 2 by 3 cuboid: count 4 dots along, 2 back and 3 up.', <IsoDraw key="d" {...isoBox(4, 2, 3)} size={12} />],
      ['Then check your drawing by counting the cubes in it: 4 × 2 × 3 = 24.', <Eq key="e">4 × 2 × 3 = 24</Eq>],
    ], { ask: ['Which edges stay vertical?', 'How many cubes in your drawing?'] }),
    chk('is-chk', [
      ['On isometric paper, which edges stay straight up and down?', 'the vertical edges'],
      ['How many cubes in a 3 by 3 by 2 cuboid?', '18'],
      ['Why keep the slanting edges parallel?', 'Otherwise the drawing does not look solid.'],
    ]),
  ],
  'tb5a-c6-views': [
    ex('vw-how', 'Top, front and side views', [
      ['A solid looks different from different directions.', <Cubes key="a" cubes={STEP} size={9} />],
      ['The *top view* is what you see looking down, the *front view* from the front, the *side view* from the side.', <Views key="b" cubes={STEP} />],
      ['Each view is drawn on a square grid: one square for each cube face you can see.', <Views key="c" cubes={STEP} which={['top']} />],
      ['A view shows *shape*, not depth, so it cannot tell you how many cubes there are.', <Word key="d" colour="#e8423f">shape, not depth</Word>],
      ['That is why two different solids can share a front view, and why engineers draw all three.', <Word key="e">three views together</Word>],
    ], { notes: ['Build a solid behind a screen, show only the three views, and ask the class to rebuild it. The ambiguity is the lesson.'], ask: ['Which view are we drawing?', 'Could another solid give this same view?'] }),
    chk('vw-chk', [
      ['A cube is seen from the top. What shape is the view?', 'a square'],
      ['Can two different solids have the same front view?', 'yes'],
      ['Why do engineers draw three views?', 'One view does not show depth.'],
      ['A 3 by 2 by 4 cuboid: what is its top view?', 'a 3 by 2 rectangle'],
    ]),
  ],
  'tb5a-c6-cuboid': [
    ex('vc-how', 'Volume of a cuboid', [
      ['5 cubes along, 3 rows back: the bottom layer holds 5 × 3 = 15 cubes.', <Box key="a" l={5} b={3} h={1} labels={['5 cm', '3 cm', '1 cm']} grid />],
      ['That is just the *area* of the base, counted in squares.', <Eq key="b">5 × 3 = 15</Eq>],
      ['4 layers high: 15 × 4 = 60 cubes.', <Box key="c" l={5} b={3} h={4} labels={['5 cm', '3 cm', '4 cm']} grid />],
      ['So *Volume = length × breadth × height*: 5 × 3 × 4 = *60 cm³*.', <Eq key="d">V = l × b × h = 60 cm³</Eq>],
      ['Or *base area × height*, which is the same thing said in two steps.', <Eq key="e">V = base area × height</Eq>],
      ['A cube has equal edges: 4 × 4 × 4 = *64 cm³*.', <Box key="f" l={4} b={4} h={4} labels={['4 cm', '4 cm', '4 cm']} colour="#ffd23f" />],
    ], {
      notes: ['Deriving the formula from layers takes five minutes and removes the need to memorise it. Count one layer, then multiply by the number of layers.'],
      ask: ['How many cubes in one layer?', 'How many layers?', 'What does l × b give on its own?'],
    }),
    wk('vc-wk', 'Finding an edge', 'A cuboid has a volume of 120 cm³. Its length is 6 cm and its breadth is 4 cm. Find its height.', [
      ['6 × 4 × h = 120', 'Put what you know into the formula.'],
      ['24 × h = 120', 'The base area is 24 cm².'],
      ['h = 120 ÷ 24 = 5', ''],
      ['Check: 6 × 4 × 5 = 120 ✓', ''],
    ], 'The height is 5 cm.'),
    chk('vc-chk', [
      ['Volume of a 7 cm by 3 cm by 2 cm cuboid?', '42 cm³'],
      ['Volume of a cube with 5 m edges?', '125 m³'],
      ['A cube has a volume of 27 cm³. How long is each edge?', '3 cm'],
      ['A cuboid has base area 36 cm² and height 5 cm. Volume?', '180 cm³'],
      ['A cuboid of volume 96 cm³ is 8 cm long and 3 cm high. What is its breadth?', '4 cm'],
    ]),
  ],
  'tb5a-c6-liquid': [
    ex('lq-how', 'Volume of liquids', [
      ['*1 ℓ = 1000 ml = 1000 cm³*. A 10 cm cube holds exactly 1 litre.', <Box key="a" l={10} b={10} h={10} labels={['10 cm', '10 cm', '10 cm']} glass water={10} size={8} />],
      ['Check it: 10 × 10 × 10 = 1000 cm³, and that is 1 litre.', <Eq key="b">10 × 10 × 10 = 1000</Eq>],
      ['So *1 ml = 1 cm³*: the same space, under two names.', <Eq key="c">1 ml = 1 cm³</Eq>],
      ['A tank 30 cm by 20 cm with water 15 cm deep: 30 × 20 × 15 = 9000 cm³ = *9 ℓ*.', <Box key="d" l={30} b={20} h={20} labels={['30 cm', '20 cm', '20 cm']} glass water={15} size={10} />],
      ['Use the *water’s* height, not the tank’s. That is the commonest slip here.', <Word key="e" colour="#e8423f">the water’s depth</Word>],
    ], {
      notes: ['Pour a litre into a 10 cm cube and let the class watch it fill exactly. The equivalence is then a fact they have seen, not one they were told.'],
      ask: ['How many cm³ in a litre?', 'Which height do we use, the tank’s or the water’s?', 'How do you change cm³ to litres?'],
    }),
    wo('lq-wo', '1000 cm³ make 1 litre', ['9000 cm³ = 90 ℓ', <Eq key="w">90 ℓ?</Eq>], ['9000 cm³ = 9000 ml = 9 ℓ', <Eq key="r">9 ℓ</Eq>], 'Divide by 1000, not 100, when changing cm³ or ml into litres. Nine litres is about four large bottles, which is a sensible amount for that tank; ninety is not.'),
    chk('lq-chk', [
      ['2500 cm³ = ? ℓ', '2.5 ℓ'],
      ['3.2 ℓ = ? cm³', '3200 cm³'],
      ['A box 10 cm by 10 cm by 5 cm is full of water. How many ml?', '500 ml'],
      ['How many litres in 15 000 cm³?', '15 ℓ'],
      ['A 20 cm by 20 cm tank has water 10 cm deep. How many litres?', '4 ℓ'],
    ]),
  ],
  'tb5a-c6-word': [
    wk('vw2-wk', 'A tank being filled', 'A tank 40 cm long, 25 cm wide and 30 cm high has water 18 cm deep. (a) How much water is in it, in litres? (b) How much more water is needed to fill it?', [
      [<Box key="a" l={40} b={25} h={30} labels={['40 cm', '25 cm', '30 cm']} glass water={18} size={10} />, 'Draw it and mark both heights.'],
      ['(a) 40 × 25 × 18 = 18 000 cm³ = 18 ℓ', 'Use the water’s height, not the tank’s.'],
      ['(b) Space left is 30 − 18 = 12 cm deep', 'The empty part is a cuboid too.'],
      ['40 × 25 × 12 = 12 000 cm³ = 12 ℓ', 'Check: 18 + 12 = 30 ℓ, and 40 × 25 × 30 = 30 000 cm³ ✓'],
    ], '(a) 18 ℓ  (b) 12 ℓ'),
    tw('vw2-tw', 'Two ways to the space left', 'The tank above is 30 cm high with water 18 cm deep. How much more will it hold?',
      ['The empty cuboid', [<Eq key="a1">30 − 18 = 12 cm</Eq>, <Eq key="a2">40 × 25 × 12</Eq>, <Eq key="a3">= 12 ℓ</Eq>]],
      ['Full minus water', [<Eq key="b1">40 × 25 × 30 = 30 ℓ</Eq>, <Eq key="b2">30 − 18 = 12 ℓ</Eq>, <Cap key="b3">Whole tank, take the water away.</Cap>]],
      'Both are short. The empty-cuboid method uses smaller numbers; the full-minus-water method gives you the tank’s capacity as well, which later parts of a question often need.'),
    rem('vo-rem', 'Volume', [
      ['volume', 'the space a solid takes up'],
      ['cuboid', 'l × b × h, or base area × height'],
      ['cube', 'edge × edge × edge'],
      ['liquid', '1 ℓ = 1000 cm³; 1 ml = 1 cm³'],
      ['tanks', 'use the water’s depth, not the tank’s height'],
    ]),
    chk('vw2-chk', [
      ['A tank 50 cm by 20 cm by 30 cm is half full. How many litres of water?', '15 ℓ'],
      ['Water fills a 20 cm by 10 cm by 10 cm box. How many ml is that?', '2000 ml'],
      ['A tank 30 cm by 30 cm has water 20 cm deep. How many litres?', '18 ℓ'],
      ['A tank holds 24 ℓ when full and has 9 ℓ in it. How many more litres will it hold?', '15 ℓ'],
      ['A 40 cm by 20 cm tank is 25 cm high. 12 ℓ is poured in. How deep is the water?', '15 cm'],
    ]),
  ],
}
