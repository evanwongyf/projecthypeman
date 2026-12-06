import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, rem, wk, wo } from './teach'
import { B10, Groups, LDiv, NLine, PV, Table, Vert, Word } from './teach-vis'
import { BarModel } from './p2'
import { BarGraph } from './p3'
import { CashRow } from './b1b'
import { tableTeach } from './teach-tables'

/** Teaching slides for Textbook 3A. */

const TH = ['Thousands', 'Hundreds', 'Tens', 'Ones']
const T6 = tableTeach(6)
const T7 = tableTeach(7)
const T8 = tableTeach(8)
const T9 = tableTeach(9)
const BLUE = '#3d7be0'
const ORANGE = '#ff9a2e'

export const TEACH_3A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers to 10 000
  'tb3a-c1-count': [
    ex('c-th', 'Counting in thousands', [
      ['*10 hundreds make 1 thousand*. A thousand is a big cube made of 10 flats.', <Row key="a"><B10 h={10} size={0.5} /><Cap>=</Cap><B10 th={1} size={0.7} /></Row>],
      ['Count in thousands: 1000, 2000, 3000 … 9000, *10 000*. Ten thousands make *ten thousand*.', <B10 key="b" th={5} size={0.6} />],
      ['To count a big set, start with the *biggest* blocks: 3 thousands, 2 hundreds, 4 tens, 5 ones.', <B10 key="c" th={3} h={2} t={4} o={5} size={0.55} />],
      ['Count on: 1000, 2000, *3000*, 3100, *3200*, 3210, 3220, 3230, *3240*, 3241 … *3245*.', <Eq key="d" size={0.8}>3000 → 3200 → 3240 → 3245</Eq>],
      ['Counting on past a thousand: 2997, 2998, 2999, *3000*. 9 hundreds, 9 tens and 9 ones + 1 makes the next thousand.', <NLine key="e" from={2995} to={3003} jumps={[{ from: 2998, to: 2999 }, { from: 2999, to: 3000, colour: '#e8423f' }]} />],
    ]),
    wo('c-wo', 'Every place needs a digit', ['4 thousands and 6 tens = 460', <Eq key="w">460?</Eq>], ['4 thousands, 0 hundreds, 6 tens, 0 ones = 4060', <PV key="r" heads={TH} digits={[4, 0, 6, 0]} size={0.7} />], 'With no hundreds and no ones, we still write 0 in those places. 460 is only four hundred and sixty.'),
    rem('c-rem', 'Counting to 10 000', [['10 hundreds', '= 1 thousand'], ['10 thousands', '= 10 000'], ['biggest first', 'count thousands, then hundreds, tens, ones']]),
    chk('c-chk', [['What comes after 4999?', '5000'], ['Count in hundreds: 7800, 7900, ?', '8000'], ['How many thousands make 10 000?', '10'], ['What number is 6 thousands, 3 tens and 2 ones?', '6032']]),
  ],
  'tb3a-c1-thto': [
    ex('p-pv', 'Thousands, hundreds, tens and ones', [
      ['A 4-digit number has *four places*: thousands, hundreds, tens and ones.', <PV key="a" heads={TH} digits={[4, 3, 6, 2]} size={0.8} />],
      ['Each digit’s *value* depends on its place: in 4362, the 4 is worth *4000*, the 3 is worth *300*, the 6 is worth *60*, the 2 is worth *2*.', <PV key="b" heads={TH} digits={[4, 3, 6, 2]} values={['4000', '300', '60', '2']} size={0.8} />],
      ['So 4362 = 4000 + 300 + 60 + 2. This is the *expanded form*.', <Eq key="c" size={0.85}>4362 = 4000 + 300 + 60 + 2</Eq>],
      ['In words: *four thousand, three hundred and sixty-two*. Say the thousands, then the hundreds, then "and" the rest.', <Word key="d">four thousand, three hundred and sixty-two</Word>],
      ['*Zero* holds a place: 5030 is five thousand and thirty: 5 thousands, *0 hundreds*, 3 tens, *0 ones*.', <PV key="e" heads={TH} digits={[5, 0, 3, 0]} size={0.8} hi={1} />],
    ]),
    wk('p-wk', 'Words to numbers', 'Write *seven thousand and fifty* in numerals.', [
      [<PV key="a" heads={TH} digits={['7', '', '', '']} size={0.8} />, 'Seven thousand: 7 in the thousands place.'],
      ['No hundreds: 0 in the hundreds place.', ''],
      [<PV key="c" heads={TH} digits={[7, 0, 5, 0]} size={0.8} />, 'Fifty is 5 tens and 0 ones.'],
    ], '7050'),
    wo('p-wo', 'Do not write the thousand as 1000', ['seven thousand and fifty = 700050', <Eq key="w">700050?</Eq>], ['seven thousand and fifty = 7050', <Eq key="r">7050</Eq>], 'Each digit takes one place. 7 thousands is the digit 7 in the thousands place, not "7000" written in front.'),
    rem('p-rem', 'Place value', [['four places', 'thousands, hundreds, tens, ones'], ['value', 'in 4362 the 3 is worth 300'], ['expanded form', '4000 + 300 + 60 + 2'], ['zero', 'holds an empty place: 5030']]),
    chk('p-chk', [['What is the value of 8 in 2814?', '800'], ['Write 6000 + 400 + 9 as a number.', '6409', 'No tens: 0 in the tens place.'], ['Write 3507 in words.', 'three thousand, five hundred and seven'], ['Which digit is in the thousands place in 9126?', '9']]),
  ],
  'tb3a-c1-compare': [
    ex('cp-how', 'Comparing 4-digit numbers', [
      ['First, count the digits: a 4-digit number is always greater than a 3-digit number. *1001 > 999*.', <Eq key="a">1001 &gt; 999</Eq>],
      ['Same number of digits? Compare from the *left*: thousands first. 4352 and 4325 both have 4 thousands, 3 hundreds.', <Table key="b" head={['', 'Th', 'H', 'T', 'O']} rows={[['4352', 4, 3, 5, 2], ['4325', 4, 3, 2, 5]]} />],
      ['Then the tens: 5 tens > 2 tens. So *4352 > 4325*. We can stop: the ones do not matter.', <Eq key="c">4352 &gt; 4325</Eq>],
      ['On a number line, the number further *right* is greater.', <NLine key="d" from={4300} to={4360} step={10} marks={[{ v: 4325, text: '4325', colour: BLUE }, { v: 4352, text: '4352', colour: '#e8423f' }]} />],
      ['To *order* a list, compare them all place by place: 3091, 3109, 3190, 3901.', <Eq key="e" size={0.85}>3091 &lt; 3109 &lt; 3190 &lt; 3901</Eq>],
    ]),
    wo('cp-wo', 'Compare from the left, not the right', ['2899 > 3010 because 9 > 0', <Eq key="w">2899 &gt; 3010?</Eq>], ['3010 > 2899: 3 thousands > 2 thousands', <Eq key="r">3010 &gt; 2899</Eq>], 'The left digit is worth the most. Compare the thousands first.'),
    chk('cp-chk', [['Which is greater: 6705 or 6750?', '6750', 'Same thousands and hundreds; 5 tens > 0 tens.'], ['Fill in > or <: 8999 ? 9001', '<'], ['Order from the greatest: 5420, 5042, 5402', '5420, 5402, 5042']]),
  ],
  'tb3a-c1-patterns': [
    ex('pt-how', 'Number patterns', [
      ['Adding *1, 10, 100 or 1000* changes one digit. 3456 + 1000 = *4456*: only the thousands digit changes.', <Table key="a" head={['', 'Th', 'H', 'T', 'O']} rows={[['3456', 3, 4, 5, 6], ['+ 1000', 4, 4, 5, 6], ['+ 100', 3, 5, 5, 6], ['+ 10', 3, 4, 6, 6]]} />],
      ['When a digit passes 9, we *rename*: 3950 + 100 = *4050*. 9 hundreds + 1 hundred = 10 hundreds = 1 thousand.', <Eq key="b">3950 + 100 = 4050</Eq>],
      ['To find a rule, look at the change between two numbers: 2405, 2505, 2605 … each is *100 more*.', <NLine key="c" from={2400} to={2700} step={100} jumps={[{ from: 2405, to: 2505, text: '+100' }, { from: 2505, to: 2605, text: '+100' }]} />],
      ['Check the rule on *every* pair before using it.', <Word key="d">Find the change → check it → continue</Word>],
    ]),
    wk('pt-wk', 'Missing numbers', '8320, 7320, ?, 5320, 4320', [
      ['8320 − 7320 = 1000', 'The numbers get smaller.'],
      ['The rule: subtract 1000.', 'Check: 5320 − 4320 = 1000. ✓'],
      ['7320 − 1000 = 6320', ''],
    ], 'The missing number is 6320.'),
    wo('pt-wo', 'Rename when a place passes 9', ['4990 + 10 = 49100', <Eq key="w">49100?</Eq>], ['4990 + 10 = 5000', <Eq key="r">5000</Eq>], '9 tens + 1 ten = 10 tens = 1 hundred. Then 9 hundreds + 1 hundred = 1 thousand.'),
    chk('pt-chk', [['100 more than 6943?', '7043'], ['1000 less than 5208?', '4208'], ['What comes next: 1250, 1260, 1270, ?', '1280']]),
  ],

  // ---------------------------------------------------------------- Ch 2: addition and subtraction
  'tb3a-c2-sumdiff': [
    ex('sd-what', 'Sum and difference', [
      ['The *sum* is the total when we add. The sum of 2450 and 1300 is 2450 + 1300 = *3750*.', <BarModel key="a" rows={[{ parts: [{ v: 2450, label: '2450' }, { v: 1300, label: '1300', tone: 1 }] }]} total={{ v: 'sum ?' }} />],
      ['The *difference* is how much more one number is than another. Subtract the smaller from the greater.', <BarModel key="b" rows={[{ name: 'A', parts: [{ v: 1300, label: '1300' }, { v: 1150, label: 'difference', tone: 3 }] }, { name: 'B', parts: [{ v: 1300, label: '1300', tone: 1 }] }]} />],
      ['The difference between 2450 and 1300 is 2450 − 1300 = *1150*.', <Eq key="c">2450 − 1300 = 1150</Eq>],
      ['Addition and subtraction are a *family*: if 2450 + 1300 = 3750, then 3750 − 1300 = 2450.', <Col key="d"><Eq size={0.8}>2450 + 1300 = 3750</Eq><Eq size={0.8}>3750 − 1300 = 2450</Eq></Col>],
    ]),
    chk('sd-chk', [['Find the sum of 3200 and 1450.', '4650'], ['Find the difference between 5000 and 3800.', '1200'], ['The sum of two numbers is 900. One is 350. What is the other?', '550']]),
  ],
  'tb3a-c2-add': [
    ex('ad-col', 'Adding 4-digit numbers', [
      ['Line up the places: *ones under ones, tens under tens*… Add the *ones first*.', <Vert key="a" rows={['2456', '3678']} op="+" size={0.9} />],
      ['Ones: 6 + 8 = *14*. Write 4, rename 10 ones as *1 ten*.', <Vert key="b" rows={['2456', '3678']} op="+" carry="  1 " ans="   4" size={0.9} hi={0} />],
      ['Tens: 5 + 7 + 1 = *13*. Write 3, rename 10 tens as *1 hundred*.', <Vert key="c" rows={['2456', '3678']} op="+" carry=" 11 " ans="  34" size={0.9} hi={1} />],
      ['Hundreds: 4 + 6 + 1 = *11*. Write 1, rename as *1 thousand*.', <Vert key="d" rows={['2456', '3678']} op="+" carry="111 " ans=" 134" size={0.9} hi={2} />],
      ['Thousands: 2 + 3 + 1 = *6*. So 2456 + 3678 = *6134*.', <Vert key="e" rows={['2456', '3678']} op="+" carry="111 " ans="6134" size={0.9} hi={3} />],
      ['*Estimate* to check: 2500 + 3700 = 6200. 6134 is close. ✓', <Eq key="f">2500 + 3700 = 6200</Eq>],
    ]),
    wk('ad-wk', 'Add with renaming', '3405 + 2789 = ?', [
      [<Vert key="a" rows={['3405', '2789']} op="+" carry="  1 " ans="   4" size={0.9} />, 'Ones: 5 + 9 = 14. Write 4, carry 1.'],
      [<Vert key="b" rows={['3405', '2789']} op="+" carry="  1 " ans="  94" size={0.9} />, 'Tens: 0 + 8 + 1 = 9.'],
      [<Vert key="c" rows={['3405', '2789']} op="+" carry="1 1 " ans=" 194" size={0.9} />, 'Hundreds: 4 + 7 = 11. Write 1, carry 1.'],
      [<Vert key="d" rows={['3405', '2789']} op="+" carry="1 1 " ans="6194" size={0.9} />, 'Thousands: 3 + 2 + 1 = 6.'],
    ], '3405 + 2789 = 6194'),
    wo('ad-wo', 'Add the renamed digit', [<Vert key="w" rows={['2456', '3678']} op="+" ans="5024" size={0.8} />, 'Forgot to carry: 5024'], [<Vert key="r" rows={['2456', '3678']} op="+" carry="111 " ans="6134" size={0.8} />, 'Carried each 10: 6134'], 'When a place makes 10 or more, the 10 moves to the next place. Add it there.'),
    rem('ad-rem', 'Adding in columns', [['line up', 'ones under ones'], ['right to left', 'ones, tens, hundreds, thousands'], ['rename', '10 in a place → 1 in the next'], ['estimate', 'round, add, compare']]),
    chk('ad-chk', [['1263 + 4521 = ?', '5784'], ['4568 + 1432 = ?', '6000', 'Every place makes 10!'], ['2907 + 3695 = ?', '6602']]),
  ],
  'tb3a-c2-sub': [
    ex('sb-col', 'Subtracting 4-digit numbers', [
      ['5342 − 1768. Ones: 2 − 8? Not enough. *Rename 1 ten* as 10 ones: 3 tens 12 ones. 12 − 8 = *4*.', <Vert key="a" rows={['5342', '1768']} op="−" over={[' ', ' ', '3', '12']} strike="  xx" ans="   4" size={0.9} />],
      ['Tens: 3 − 6? Not enough. *Rename 1 hundred* as 10 tens: 2 hundreds 13 tens. 13 − 6 = *7*.', <Vert key="b" rows={['5342', '1768']} op="−" over={[' ', '2', '13', '12']} strike=" xxx" ans="  74" size={0.9} />],
      ['Hundreds: 2 − 7? Not enough. *Rename 1 thousand* as 10 hundreds: 4 thousands 12 hundreds. 12 − 7 = *5*.', <Vert key="c" rows={['5342', '1768']} op="−" over={['4', '12', '13', '12']} strike="xxxx" ans=" 574" size={0.9} />],
      ['Thousands: 4 − 1 = *3*. 5342 − 1768 = *3574*.', <Vert key="d" rows={['5342', '1768']} op="−" over={['4', '12', '13', '12']} strike="xxxx" ans="3574" size={0.9} />],
      ['*Check* by adding: 3574 + 1768 = 5342. ✓', <Eq key="e">3574 + 1768 = 5342 ✓</Eq>],
    ]),
    ex('sb-zero', 'Subtracting across zeros', [
      ['6000 − 2345. There are no hundreds, tens or ones to rename from yet.', <Vert key="a" rows={['6000', '2345']} op="−" size={0.9} />],
      ['Rename 1 thousand as 10 hundreds: *5 thousands 10 hundreds*.', <Vert key="b" rows={['6000', '2345']} op="−" over={['5', '10', ' ', ' ']} strike="xx  " size={0.9} />],
      ['Rename 1 hundred as 10 tens, then 1 ten as 10 ones: *5 thousands, 9 hundreds, 9 tens, 10 ones*.', <Vert key="c" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" size={0.9} />],
      ['Now subtract: 10 − 5 = 5, 9 − 4 = 5, 9 − 3 = 6, 5 − 2 = 3. Answer *3655*.', <Vert key="d" rows={['6000', '2345']} op="−" over={['5', '9', '9', '10']} strike="xxxx" ans="3655" size={0.9} />],
      ['A shortcut to remember: 6000 is *599 tens and 10 ones*: 6000 = 5990 + 10.', <Eq key="e">6000 = 5990 + 10</Eq>],
    ]),
    wo('sb-wo', 'Do not take the smaller digit from the bigger', [<Vert key="w" rows={['4352', '1528']} op="−" ans="3236" size={0.8} />, '8 − 2 = 6 in the ones: 3236'], [<Vert key="r" rows={['4352', '1528']} op="−" over={['3', '13', '4', '12']} strike="xxxx" ans="2824" size={0.8} />, 'Rename, then 12 − 8: 2824'], 'Always take the bottom digit from the top digit. If the top is smaller, rename first.'),
    rem('sb-rem', 'Subtracting in columns', [['top − bottom', 'in every column'], ['not enough?', 'rename 1 from the next place'], ['zeros', 'rename across them, one place at a time'], ['check', 'answer + bottom number = top number']]),
    chk('sb-chk', [['7205 − 3482 = ?', '3723'], ['8000 − 1256 = ?', '6744'], ['4613 − 2950 = ?', '1663', 'Check: 1663 + 2950 = 4613.']]),
  ],
  'tb3a-c2-mental': [
    ex('mn-how', 'Mental strategies', [
      ['*Add tens, then ones*: 46 + 38 → 46 + 30 = 76 → 76 + 8 = *84*.', <NLine key="a" from={40} to={90} step={5} jumps={[{ from: 46, to: 76, text: '+30' }, { from: 76, to: 84, text: '+8' }]} />],
      ['*Round and adjust*: 46 + 39 → 46 + 40 = 86, but we added 1 too many → 86 − 1 = *85*.', <Eq key="b">46 + 39 = 46 + 40 − 1 = 85</Eq>],
      ['*Subtract tens, then ones*: 83 − 27 → 83 − 20 = 63 → 63 − 7 = *56*.', <NLine key="c" from={50} to={90} step={5} jumps={[{ from: 83, to: 63, text: '−20' }, { from: 63, to: 56, text: '−7' }]} />],
      ['*Round and adjust* to subtract: 72 − 29 → 72 − 30 = 42. We took 1 too many, so *add 1 back*: *43*.', <Eq key="d">72 − 29 = 72 − 30 + 1 = 43</Eq>],
      ['*Make 100*: 100 − 37 → count up: 37 → 40 is 3, 40 → 100 is 60. So *63*.', <NLine key="e" from={30} to={100} step={10} jumps={[{ from: 37, to: 40, text: '3' }, { from: 40, to: 100, text: '60' }]} />],
    ]),
    wo('mn-wo', 'Adjust the right way', ['72 − 29 = 72 − 30 − 1 = 41', <Eq key="w">41?</Eq>], ['72 − 29 = 72 − 30 + 1 = 43', <Eq key="r">43</Eq>], 'Taking away 30 takes away 1 more than 29. Give that 1 back.'),
    chk('mn-chk', [['57 + 26 = ?', '83'], ['65 + 29 = ?', '94', '65 + 30 − 1.'], ['91 − 48 = ?', '43', '91 − 50 + 2.'], ['100 − 64 = ?', '36']]),
  ],

  // ---------------------------------------------------------------- Ch 3: money
  'tb3a-c3-makeup': [
    ex('mk-how', 'Making up an amount', [
      ['How much more to make *$1*? Count on from the cents: 65¢ → 70¢ is 5¢, 70¢ → $1 is 30¢. So *35¢*.', <NLine key="a" from={60} to={100} step={10} jumps={[{ from: 65, to: 70, text: '5¢' }, { from: 70, to: 100, text: '30¢' }]} />],
      ['Pairs that make $1: 65¢ + 35¢, 20¢ + 80¢, 45¢ + 55¢. The tens make 90¢ and the ones make 10¢.', <Table key="b" head={['have', 'need']} rows={[['65¢', '35¢'], ['20¢', '80¢'], ['45¢', '55¢']]} />],
      ['To make *$10*: $6.40 → $7 is 60¢, $7 → $10 is $3. So *$3.60*.', <Eq key="c">$6.40 + $3.60 = $10</Eq>],
      ['To make *$100*: $43.75 → $44 is 25¢, $44 → $50 is $6, $50 → $100 is $50. So *$56.25*.', <Eq key="d">$43.75 + $56.25 = $100</Eq>],
    ]),
    chk('mk-chk', [['How much more to make $1? 28¢', '72¢'], ['How much more to make $10? $2.15', '$7.85', '$2.15 → $3 is 85¢, $3 → $10 is $7.'], ['How much more to make $100? $61.50', '$38.50']]),
  ],
  'tb3a-c3-add': [
    ex('ma-how', 'Adding money', [
      ['*Way 1*: add dollars, then cents. $3.45 + $2.80 → $5 and 125¢. 125¢ = $1.25, so *$6.25*.', <Eq key="a">$3.45 + $2.80 = $6.25</Eq>],
      ['*Way 2*: line up the *dots* and add in columns, like whole numbers.', <Vert key="b" rows={['3.45', '2.80']} op="+" size={0.9} />],
      ['Cents: 5 + 0 = 5. 4 + 8 = 12 tens of cents: write 2, carry 1 to the dollars.', <Vert key="c" rows={['3.45', '2.80']} op="+" carry="1   " ans=" .25" size={0.9} />],
      ['Dollars: 3 + 2 + 1 = 6. Bring the dot straight down: *$6.25*.', <Vert key="d" rows={['3.45', '2.80']} op="+" carry="1   " ans="6.25" size={0.9} />],
    ]),
    wk('ma-wk', 'Add in columns', '$27.65 + $14.50 = ?', [
      [<Vert key="a" rows={['27.65', '14.50']} op="+" size={0.85} />, 'Line up the dots.'],
      [<Vert key="b" rows={['27.65', '14.50']} op="+" carry=" 1   " ans="  .15" size={0.85} />, 'Cents: 5 + 0 = 5; 6 + 5 = 11: write 1, carry 1.'],
      [<Vert key="c" rows={['27.65', '14.50']} op="+" carry="11   " ans="42.15" size={0.85} />, 'Dollars: 7 + 4 + 1 = 12: write 2, carry 1. 2 + 1 + 1 = 4.'],
    ], '$27.65 + $14.50 = $42.15'),
    wo('ma-wo', 'Line up the dots', ['$5.40 + $12 = $5.52', <Vert key="w" rows={['5.40', '12']} op="+" ans="5.52" size={0.8} />], ['$5.40 + $12.00 = $17.40', <Vert key="r" rows={[' 5.40', '12.00']} op="+" ans="17.40" size={0.8} />], '$12 is 12 dollars, so it goes in the dollars columns. Write it as $12.00.'),
    chk('ma-chk', [['$4.35 + $2.40 = ?', '$6.75'], ['$8.75 + $3.60 = ?', '$12.35'], ['$19.90 + $0.25 = ?', '$20.15']]),
  ],
  'tb3a-c3-sub': [
    ex('ms-how', 'Subtracting money', [
      ['Line up the dots. $8.20 − $2.75. Cents column: 0 − 5? Not enough. *Rename 10¢ as ten 1¢*: 1 and 10. 10 − 5 = *5*.', <Vert key="a" rows={['8.20', '2.75']} op="−" over={[' ', ' ', '1', '10']} strike="  xx" ans="   5" size={0.9} />],
      ['Ten-cents column: 1 − 7? Not enough. *Rename $1 as ten 10¢*: 7 dollars and 11 ten-cents. 11 − 7 = *4*.', <Vert key="b" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans=" .45" size={0.9} />],
      ['Dollars: 7 − 2 = 5. *$5.45*.', <Vert key="c" rows={['8.20', '2.75']} op="−" over={['7', ' ', '11', '10']} strike="x xx" ans="5.45" size={0.9} />],
      ['From a whole number of dollars: $10 − $3.65. Write $10 as *$10.00*, then rename across the zeros.', <Vert key="d" rows={['10.00', '3.65']} op="−" over={['0', '9', ' ', '9', '10']} strike="xx xx" ans=" 6.35" size={0.85} />],
      ['Or *count up*: $3.65 → $4 is 35¢, $4 → $10 is $6. *$6.35*.', <Eq key="e">$3.65 → $4 → $10 = $6.35</Eq>],
    ]),
    wo('ms-wo', 'Write the cents of a whole dollar', ['$5 − $1.25 = $4.25', <Eq key="w">$4.25?</Eq>], ['$5.00 − $1.25 = $3.75', <Eq key="r">$3.75</Eq>], '$5 is $5.00. The 25¢ must come out of one of the dollars, so the dollars go down by 2, not 1.'),
    chk('ms-chk', [['$7.80 − $2.50 = ?', '$5.30'], ['$6.15 − $3.40 = ?', '$2.75'], ['$20 − $8.45 = ?', '$11.55']]),
  ],
  'tb3a-c3-word': [
    wk('mw-wk', 'Total cost and change', 'Mira buys a bag for $24.90 and a cap for $8.65. She pays with a $50 note. How much change does she get?', [
      [<BarModel key="a" unit="$" rows={[{ parts: [{ v: 24.9, label: '$24.90' }, { v: 8.65, label: '$8.65', tone: 1 }, { v: 16.45, label: 'change ?', tone: 3 }] }]} total={{ v: '$50' }} />, ''],
      ['$24.90 + $8.65 = $33.55', 'Step 1: the total cost.'],
      ['$50.00 − $33.55 = $16.45', 'Step 2: the change.'],
      ['Check: $33.55 + $16.45 = $50.00 ✓', ''],
    ], 'She gets $16.45 change.'),
    ex('mw-kinds', 'Kinds of money problems', [
      ['*Total cost*: add the prices.', <CashRow key="a" cs={[1000, 500, 100, 50]} size={0.8} />],
      ['*Change*: what you paid − the total cost.', <Eq key="b">change = paid − cost</Eq>],
      ['*How much more*: the greater amount − the smaller amount. Joel has $15.50, Ivy has $9.85: Joel has $15.50 − $9.85 = *$5.65* more.', <BarModel key="c" unit="$" rows={[{ name: 'Joel', parts: [{ v: 9.85, label: '$9.85' }, { v: 5.65, label: '?', tone: 3 }] }, { name: 'Ivy', parts: [{ v: 9.85, label: '$9.85', tone: 1 }] }]} />],
      ['*Enough money?* Compare what you have with the cost.', <Eq key="d">$20 &gt; $18.40 ✓</Eq>],
    ]),
    rem('mw-rem', 'Money', [['line up the dots', 'and write $12 as $12.00'], ['100¢ = $1', 'rename like tens and ones'], ['count up', 'for change and making up'], ['check', 'add back the change']]),
    chk('mw-chk', [['A book costs $12.45 and a pen costs $3.80. What is the total?', '$16.25'], ['Haziq pays $20 for a $13.65 meal. What is his change?', '$6.35'], ['Elena has $25. A game costs $31.50. How much more does she need?', '$6.50']]),
  ],

  // ---------------------------------------------------------------- Ch 4: tables of 6, 7, 8, 9
  'tb3a-c4-t6': T6.table,
  'tb3a-c4-md6': [...T6.more, ...T6.md],
  'tb3a-c4-t7': T7.table,
  'tb3a-c4-md7': [...T7.more, ...T7.md],
  'tb3a-c4-t8': T8.table,
  'tb3a-c4-md8': [...T8.more, ...T8.md],
  'tb3a-c4-t9': T9.table,
  'tb3a-c4-md9': [...T9.more, ...T9.md],
  'tb3a-c4-word': [
    ex('u-units', 'Drawing units', [
      ['A *unit* is one equal box in a bar model. Each unit stands for the *same* number.', <BarModel key="a" rows={[{ parts: [1, 1, 1, 1].map(() => ({ v: 1, label: '6' })) }]} total={{ v: '?' }} />],
      ['4 bags of 6 oranges: *4 units* of 6. 4 × 6 = *24*.', <Eq key="b">4 × 6 = 24</Eq>],
      ['*Times as many*: Isaac has 6 times as many stickers as Sofia. Sofia has 1 unit; Isaac has *6 units*.', <BarModel key="c" rows={[{ name: 'Sofia', parts: [{ v: 1, label: '4' }] }, { name: 'Isaac', parts: [1, 1, 1, 1, 1, 1].map(() => ({ v: 1, label: '4', tone: 1 as const })) }]} />],
      ['Sofia has 4. Isaac has 6 × 4 = *24*. Together they have 7 units: 7 × 4 = *28*.', <Col key="d"><Eq size={0.85}>Isaac: 6 × 4 = 24</Eq><Eq size={0.85}>Together: 7 × 4 = 28</Eq></Col>],
      ['If we know the *total*, divide to find 1 unit: 7 units = 56 → 1 unit = 56 ÷ 7 = *8*.', <Eq key="e">56 ÷ 7 = 8</Eq>],
    ]),
    wk('u-wk', 'Times as many', 'Felix has 3 times as many marbles as Haziq. Haziq has 9 marbles. (a) How many marbles does Felix have? (b) How many marbles do they have altogether?', [
      [<BarModel key="a" rows={[{ name: 'Haziq', parts: [{ v: 1, label: '9' }] }, { name: 'Felix', parts: [1, 1, 1].map(() => ({ v: 1, label: '9', tone: 1 as const })) }]} total={{ v: '?' }} />, 'Haziq: 1 unit. Felix: 3 units.'],
      ['(a) 3 × 9 = 27', '3 units of 9.'],
      ['(b) 4 units: 4 × 9 = 36', 'Or 9 + 27 = 36.'],
    ], '(a) 27 marbles  (b) 36 marbles'),
    wo('u-wo', '“Times as many” means multiply', ['3 times as many as 9: 9 + 3 = 12', <Eq key="w">12?</Eq>], ['3 times as many as 9: 3 × 9 = 27', <Eq key="r">27</Eq>], '“3 more than” adds 3. “3 times as many” makes 3 equal units.'),
    chk('u-chk', [['A box holds 8 pens. How many pens in 7 boxes?', '56'], ['Nurul has 5 stamps. Omar has 4 times as many. How many does Omar have?', '20'], ['63 cards are shared equally among 9 children. How many each?', '7']]),
  ],

  // ---------------------------------------------------------------- Ch 5: multiplication and division
  'tb3a-c5-mult': [
    ex('ml-tens', 'Multiplying tens and hundreds', [
      ['3 × 4 ones = 12 ones. 3 × 4 *tens* = 12 tens = *120*. 3 × 4 *hundreds* = 12 hundreds = *1200*.', <Col key="a"><Eq size={0.8}>3 × 4 = 12</Eq><Eq size={0.8}>3 × 40 = 120</Eq><Eq size={0.8}>3 × 400 = 1200</Eq></Col>],
      ['Use the table fact, then say the place: 6 × 70 → 6 × 7 = 42 → 42 tens = *420*.', <Eq key="b">6 × 70 = 420</Eq>],
    ]),
    ex('ml-col', 'Multiplying in columns', [
      ['46 × 3. Multiply the *ones*: 6 × 3 = *18*. Write 8, carry *1 ten*.', <Vert key="a" rows={['46', '3']} op="×" carry=" 1 " ans="  8" size={0.9} />],
      ['Multiply the *tens*: 4 × 3 = 12, *add the 1* carried: 13 tens. 46 × 3 = *138*.', <Vert key="b" rows={['46', '3']} op="×" carry=" 1 " ans="138" size={0.9} />],
      ['It is the same as 40 × 3 + 6 × 3 = 120 + 18 = 138.', <Eq key="c">120 + 18 = 138</Eq>],
      ['3-digit: 247 × 4. Ones 7 × 4 = 28 (carry 2). Tens 4 × 4 + 2 = 18 (carry 1). Hundreds 2 × 4 + 1 = 9. *988*.', <Vert key="d" rows={['247', '4']} op="×" carry="12 " ans="988" size={0.9} />],
    ]),
    wk('ml-wk', 'Multiply a 3-digit number', '365 × 6 = ?', [
      [<Vert key="a" rows={['365', '6']} op="×" carry="  3 " ans="   0" size={0.9} />, 'Ones: 5 × 6 = 30. Write 0, carry 3.'],
      [<Vert key="b" rows={['365', '6']} op="×" carry=" 33 " ans="  90" size={0.9} />, 'Tens: 6 × 6 = 36, + 3 = 39. Write 9, carry 3.'],
      [<Vert key="c" rows={['365', '6']} op="×" carry=" 33 " ans="2190" size={0.9} />, 'Hundreds: 3 × 6 = 18, + 3 = 21.'],
      ['Estimate: 400 × 6 = 2400. 2190 is reasonable.', ''],
    ], '365 × 6 = 2190'),
    wo('ml-wo', 'Add the carried number after multiplying', [<Vert key="w" rows={['46', '3']} op="×" ans="128" size={0.8} />, 'Forgot the carried 1: 128'], [<Vert key="r" rows={['46', '3']} op="×" carry=" 1 " ans="138" size={0.8} />, '4 × 3 = 12, + 1 = 13: 138'], 'Multiply first, then add the carried number. Do not multiply the carried number.'),
    rem('ml-rem', 'Multiplying', [['ones first', 'then tens, then hundreds'], ['carry', 'write the ones, carry the tens'], ['multiply, then add', 'the carried number is added'], ['estimate', 'round to check']]),
    chk('ml-chk', [['52 × 4 = ?', '208'], ['129 × 5 = ?', '645'], ['306 × 7 = ?', '2142', '0 × 7 + 4 carried = 4.']]),
  ],
  'tb3a-c5-div': [
    ex('dv-how', 'Dividing tens and ones', [
      ['69 ÷ 3. Share the *tens* first: 6 tens ÷ 3 = *2 tens*. Then the ones: 9 ÷ 3 = *3*. So *23*.', <B10 key="a" t={6} o={9} size={0.6} />],
      ['72 ÷ 3. Tens: 7 tens ÷ 3 = 2 tens, with *1 ten left*.', <LDiv key="b" by={3} n="72" q="2 " lines={['6 ', '- ', '1 ']} />],
      ['*Rename* the ten left as 10 ones: 10 + 2 = *12 ones*. 12 ÷ 3 = *4*.', <LDiv key="c" by={3} n="72" q="24" lines={['6 ', '- ', '12', '12', '--', ' 0']} />],
      ['So 72 ÷ 3 = *24*. Check: 24 × 3 = 72. ✓', <Eq key="d">24 × 3 = 72 ✓</Eq>],
    ]),
    ex('dv-3', 'Dividing a 3-digit number', [
      ['852 ÷ 4. Hundreds: 8 ÷ 4 = *2*. Write 2 above the 8.', <LDiv key="a" by={4} n="852" q="2  " lines={['8  ', '-  ', '0  ']} />],
      ['Tens: 5 ÷ 4 = *1*, with 1 ten left.', <LDiv key="b" by={4} n="852" q="21 " lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 1 ']} />],
      ['Rename 1 ten as 10 ones: 12 ones ÷ 4 = *3*.', <LDiv key="c" by={4} n="852" q="213" lines={['8  ', '-  ', ' 5 ', ' 4 ', ' - ', ' 12', ' 12', ' --', '  0']} />],
      ['Hundreds left over are renamed too: 536 ÷ 4 → 5 hundreds ÷ 4 = 1, *1 hundred left* = 10 tens. 13 tens ÷ 4 = 3, 1 ten left. 16 ones ÷ 4 = 4. *134*.', <LDiv key="d" by={4} n="536" q="134" lines={['4  ', '-  ', '13 ', '12 ', '-- ', ' 16', ' 16', ' --', '  0']} />],
      ['If the first digit is *smaller* than the divisor, write nothing above it and use two digits: 245 ÷ 7 → 24 tens ÷ 7 = 3, 3 tens left. 35 ÷ 7 = 5. *35*.', <LDiv key="e" by={7} n="245" q=" 35" lines={['21 ', '-- ', ' 35', ' 35', ' --', '  0']} />],
    ]),
    wo('dv-wo', 'Write the zero in the answer', [<LDiv key="w" by={6} n="618" q=" 13" />, '618 ÷ 6 = 13'], [<LDiv key="r" by={6} n="618" q="103" />, '618 ÷ 6 = 103'], '1 ten cannot be shared by 6, so the tens digit is 0. Without it, the answer is 10 times too small. Check: 13 × 6 = 78, not 618.'),
    rem('dv-rem', 'Dividing', [['start left', 'hundreds, then tens, then ones'], ['what is left', 'rename it into the next place'], ['zero', 'write 0 when a place cannot be shared'], ['check', 'quotient × divisor = dividend']]),
    chk('dv-chk', [['84 ÷ 4 = ?', '21'], ['96 ÷ 4 = ?', '24'], ['738 ÷ 6 = ?', '123', 'Check: 123 × 6 = 738.']]),
  ],
  'tb3a-c5-rem': [
    ex('r-what', 'Remainders', [
      ['Share 14 cookies among 4 children: each gets *3*, and *2 are left*.', <Groups key="a" g={4} each={3} extra={2} sprite="biscuit" />],
      ['We write *14 ÷ 4 = 3 R 2*. 3 is the *quotient*. 2 is the *remainder*.', <Eq key="b">14 ÷ 4 = 3 R 2</Eq>],
      ['The remainder must be *smaller than the divisor*. If 4 or more were left, each child could get one more.', <Word key="c">remainder &lt; divisor</Word>],
      ['Long division: 437 ÷ 5. 4 ÷ 5 is not possible, so 43 tens ÷ 5 = 8, with 3 tens left. 37 ones ÷ 5 = 7, with *2 left*.', <LDiv key="d" by={5} n="437" q=" 87" lines={['40 ', '-- ', ' 37', ' 35', ' --', '  2']} />],
      ['Check: *quotient × divisor + remainder = dividend*: 87 × 5 + 2 = 435 + 2 = 437. ✓', <Eq key="e" size={0.85}>87 × 5 + 2 = 437 ✓</Eq>],
    ]),
    wk('r-wk', 'What does the remainder mean?', '30 children go on a trip. Each car takes 4 children. How many cars are needed?', [
      ['30 ÷ 4 = 7 R 2', '7 full cars, 2 children left.'],
      ['The 2 children still need a car.', 'So we need 1 more car.'],
      ['7 + 1 = 8', ''],
    ], '8 cars are needed.'),
    wo('r-wo', 'The remainder must be smaller than the divisor', ['17 ÷ 3 = 4 R 5', <Groups key="w" g={3} each={4} extra={5} size={0.6} />], ['17 ÷ 3 = 5 R 2', <Groups key="r" g={3} each={5} extra={2} size={0.6} />], '5 left over is enough for each group to get one more. Keep sharing until fewer than 3 are left.'),
    chk('r-chk', [['29 ÷ 4 = ?', '7 R 1'], ['100 ÷ 7 = ?', '14 R 2', '14 × 7 = 98.'], ['52 children make teams of 6. How many full teams? How many are left?', '8 teams, 4 left']]),
  ],

  // ---------------------------------------------------------------- Ch 6: word problems
  'tb3a-c6-addsub': [
    ex('ws-plan', 'Solving word problems', [
      ['*Read* the problem. What do we know? What must we find?', <Word key="a">Read · Draw · Plan · Solve · Check</Word>],
      ['*Draw* a bar model. A shop sold 1245 books on Saturday and 368 fewer on Sunday. How many books in all?', <BarModel key="b" rows={[{ name: 'Sat', parts: [{ v: 1245, label: '1245' }] }, { name: 'Sun', parts: [{ v: 877, label: '?', tone: 1 }, { v: 368, label: '368', tone: 2 }] }]} />],
      ['*Plan* the steps: first find Sunday, then the total.', <Col key="c"><Eq size={0.8}>Sun: 1245 − 368 = 877</Eq><Eq size={0.8}>Total: 1245 + 877 = 2122</Eq></Col>],
      ['*Check*: does the answer make sense? 2122 is less than 2 × 1245 = 2490, as it should be.', <Eq key="d">2122 &lt; 2490 ✓</Eq>],
    ]),
    wk('ws-back', 'Working backwards', 'Theo had some stickers. He gave away 125 stickers and then bought 240 more. Now he has 610 stickers. How many stickers did he have at first?', [
      ['start → − 125 → + 240 → 610', 'Write what happened, in order.'],
      ['610 − 240 = 370', 'Undo the last step: he bought 240, so take it away.'],
      ['370 + 125 = 495', 'Undo the first step: he gave away 125, so add it back.'],
      ['Check: 495 − 125 = 370; 370 + 240 = 610 ✓', ''],
    ], 'He had 495 stickers at first.'),
    wo('ws-wo', 'Undo with the opposite operation', ['gave away 125: 370 − 125 = 245', <Eq key="w">245?</Eq>], ['gave away 125: undo by adding: 370 + 125 = 495', <Eq key="r">495</Eq>], 'Working backwards, each step is undone: giving away is undone by adding, buying is undone by subtracting.'),
    chk('ws-chk', [['A library had 2350 books. It lent out 870 and got back 415. How many books are there now?', '1895', '2350 − 870 = 1480; 1480 + 415 = 1895.'], ['After spending $45 and getting $30, Yuna has $100. How much did she have at first?', '$115', '100 − 30 = 70; 70 + 45 = 115.']]),
  ],
  'tb3a-c6-four': [
    ex('wf-ops', 'Choosing the operation', [
      ['*Add*: putting together, total, altogether, more than.', <Word key="a">+ total · altogether</Word>],
      ['*Subtract*: left, difference, how many more, fewer than.', <Word key="b" colour="#e8423f">− left · difference</Word>],
      ['*Multiply*: equal groups, each, times as many.', <Word key="c" colour={BLUE}>× equal groups · times as many</Word>],
      ['*Divide*: share equally, how many groups, 1 unit.', <Word key="d" colour={ORANGE}>÷ share · how many groups</Word>],
      ['Words help, but always *picture* what happens. Draw it.', <Groups key="e" g={4} each={8} sprite="pencil" size={0.6} />],
    ]),
    wk('wf-wk', 'Units', 'Ivy’s ribbon is 3 times as long as Omar’s ribbon. Their ribbons are 96 cm long altogether. How long is Ivy’s ribbon?', [
      [<BarModel key="a" unit="cm" rows={[{ name: 'Omar', parts: [{ v: 1, label: '1 unit' }] }, { name: 'Ivy', parts: [1, 1, 1].map(() => ({ v: 1, label: '1 unit', tone: 1 as const })) }]} total={{ v: '96 cm' }} />, 'Omar: 1 unit. Ivy: 3 units.'],
      ['1 + 3 = 4 units', 'Altogether: 4 units.'],
      ['4 units = 96 cm, so 1 unit = 96 ÷ 4 = 24 cm', ''],
      ['Ivy: 3 × 24 = 72 cm', 'Check: 72 + 24 = 96 ✓'],
    ], 'Ivy’s ribbon is 72 cm long.'),
    wo('wf-wo', 'Count all the units', ['3 units = 96, 1 unit = 32', <Eq key="w">96 ÷ 3?</Eq>], ['3 + 1 = 4 units = 96, 1 unit = 24', <Eq key="r">96 ÷ 4 = 24</Eq>], 'The total covers Omar’s unit too. Count every unit in the model.'),
    rem('wf-rem', 'Word problems', [['read and draw', 'a bar model shows the story'], ['units', 'equal boxes; find 1 unit first'], ['backwards', 'undo each step in reverse'], ['check', 'put the answer back in the story']]),
    chk('wf-chk', [['Kavya buys 4 boxes of 8 pencils. She shares them equally among 2 friends. How many pencils does each friend get?', '16', '4 × 8 = 32; 32 ÷ 2 = 16.'], ['A bag of rice weighs 5 kg. A shop has 9 bags and sells 4. How many kilograms are left?', '25 kg', '9 − 4 = 5 bags; 5 × 5 = 25.']]),
  ],

  // ---------------------------------------------------------------- Ch 7: bar graphs
  'tb3a-c7-bars': [
    ex('bg-read', 'Reading bar graphs', [
      ['A *bar graph* uses bars to show how many. The *taller* the bar, the more.', <BarGraph key="a" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" />],
      ['Look at the *scale* first. Here each line on the axis is *5 more*: 0, 5, 10, 15.', <BarGraph key="b" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" focus={{ cat: 2 }} />],
      ['A bar that stops *between* lines needs careful reading: Nora’s bar is between 10 and 15, at *12*.', <BarGraph key="c" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" focus={{ cat: 0 }} />],
      ['Bars can lie *down* too. Read them along the bottom axis.', <BarGraph key="d" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" horizontal />],
      ['A *double bar graph* compares two sets side by side. The *key* says which colour is which.', <BarGraph key="e" title="Fruit sold" cats={['Mon', 'Tue', 'Wed']} series={[{ name: 'apples', colour: '#e8423f', values: [30, 45, 25] }, { name: 'pears', colour: '#45b864', values: [20, 35, 40] }]} step={10} axis="Number sold" catAxis="Day" />],
    ]),
    wk('bg-wk', 'Answering questions from a bar graph', 'Use the graph. (a) Who read the most books? (b) How many more books did Aisha read than Owen? (c) How many books did they read altogether?', [
      [<BarGraph key="a" title="Books read this month" cats={['Nora', 'Owen', 'Aisha', 'Yuna']} series={[{ name: 'books', colour: BLUE, values: [12, 8, 15, 10] }]} step={5} axis="Number of books" catAxis="Pupil" />, 'Read each bar: 12, 8, 15, 10.'],
      ['(a) The tallest bar: Aisha', ''],
      ['(b) 15 − 8 = 7', '“How many more” → subtract.'],
      ['(c) 12 + 8 + 15 + 10 = 45', '“Altogether” → add.'],
    ], '(a) Aisha  (b) 7  (c) 45'),
    wo('bg-wo', 'Read the scale', ['Each line is 1: Aisha read 3 books', <Eq key="w">3?</Eq>], ['Each line is 5: Aisha read 15 books', <Eq key="r">15</Eq>], 'Count by the scale, not by the lines.'),
    rem('bg-rem', 'Bar graphs', [['title', 'what the graph is about'], ['scale', 'how much each line stands for'], ['key', 'which colour is which'], ['questions', 'most, fewest, how many more, altogether']]),
    chk('bg-chk', [['On a scale of 10, a bar stops halfway between 30 and 40. What does it show?', '35'], ['On the fruit graph, on which day were more pears than apples sold?', 'Wednesday', '40 pears, 25 apples.'], ['How many fruit were sold on Tuesday?', '80', '45 + 35.']]),
  ],
}
