import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite } from './pixel'
import { SpriteRow } from './kit'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { SeqFill } from './hundred'
import { OrderNumbers } from './twenty'
import { AskAbout, EqualGroups, GroupsView, Routes, type AskQ } from './b1b'
import { BarModel, BarProblem, Blocks3, Column, CountPacks, DivStory, MetreChart, OddEven, PlaceChart, PlaceStep, PlaceValue, SymbolCompare, TimesFamily, near, oneStep, words } from './p2'
import { DataBoard, InfoSign, Receipt, Scoreboard, ShelfLabel, ShelfRow, Signpost, Snap } from './around'

/**
 * Primary Mathematics Textbook 2A, chapters 1 to 4: Numbers to 1000,
 * Addition and Subtraction Within 1000, Length, and Multiplication and
 * Division. The book's maths in the book's order; our own people, things,
 * places and numbers, in words a Primary 2 child reads easily.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const q = (ask: string, options: (string | number)[], answer: string | number): AskQ => ({ ask, options, answer })

export const P2_CHAPTERS_A: Chapter[] = [
  chapter(1, 'Numbers to 1000', 'pp. 2–27', [
    ['opener', 'Chapter Opener', 'pp. 2–3'],
    ['count', 'Counting', 'pp. 4–10'],
    ['hto', 'Hundreds, Tens and Ones', 'pp. 11–13'],
    ['compare', 'Comparing and Ordering Numbers', 'pp. 14–19'],
    ['patterns', 'Number Patterns', 'pp. 20–21'],
    ['oddeven', 'Odd and Even Numbers', 'pp. 22–23'],
    ['around', 'Mathematics Around Us', 'p. 24'],
    ['think', 'Thinking Aloud', 'p. 25'],
    ['learnt', 'What Have I Learnt?', 'pp. 26–27'],
  ], '2A'),
  chapter(2, 'Addition and Subtraction Within 1000', 'pp. 28–71', [
    ['opener', 'Chapter Opener', 'pp. 28–29'],
    ['steps', 'Addition and Subtraction', 'pp. 30–35'],
    ['add', 'Addition Without Renaming', 'pp. 36–40'],
    ['addr', 'Addition With Renaming', 'pp. 41–49'],
    ['sub', 'Subtraction Without Renaming', 'pp. 50–54'],
    ['subr', 'Subtraction With Renaming', 'pp. 55–63'],
    ['word', 'Word Problems', 'pp. 64–68'],
    ['around', 'Mathematics Around Us', 'p. 69'],
    ['think', 'Thinking Aloud', 'p. 70'],
    ['learnt', 'What Have I Learnt?', 'p. 71'],
  ], '2A'),
  chapter(3, 'Length', 'pp. 72–85', [
    ['opener', 'Chapter Opener', 'pp. 72–73'],
    ['metres', 'Measuring Length in Metres', 'pp. 74–77'],
    ['compare', 'Comparing and Ordering Lengths', 'pp. 78–79'],
    ['word', 'Word Problems', 'pp. 80–82'],
    ['around', 'Mathematics Around Us', 'p. 83'],
    ['think', 'Thinking Aloud', 'p. 84'],
    ['learnt', 'What Have I Learnt?', 'p. 85'],
  ], '2A'),
  chapter(4, 'Multiplication and Division', 'pp. 86–103', [
    ['opener', 'Chapter Opener', 'pp. 86–87'],
    ['mult', 'Multiplication', 'pp. 88–91'],
    ['div', 'Division', 'pp. 92–93'],
    ['share', 'Equal Sharing', 'pp. 94–95'],
    ['group', 'Equal Grouping', 'pp. 96–97'],
    ['muldiv', 'Multiplication and Division', 'pp. 98–99'],
    ['around', 'Mathematics Around Us', 'p. 100'],
    ['think', 'Thinking Aloud', 'pp. 101–102'],
    ['learnt', 'What Have I Learnt?', 'p. 103'],
  ], '2A'),
]

const [C1, C2, C3, C4] = P2_CHAPTERS_A

// ===========================================================================
// Chapter 1: Numbers to 1000
// ===========================================================================

const c1: Deck[] = [
  section(C1, 'opener', 'At the craft fair, feathers come in crates of 100 and packs of 10. What can we count?', { scene: 'market', sprites: ['feather', 'stamp', 'feather'] }, [
    s('fair', 'The craft fair', 'TB 2A pp. 2–3', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Look! There are *3* crates of *100* feathers, *2* packs of *10* feathers and *4* more feathers.', show: <Blocks3 n={324} size={0.75} /> },
          { who: 'bolt', text: 'That is *300 + 20 + 4 = 324* feathers. Three hundred and twenty-four!', show: <PlaceChart n={324} /> },
          { who: 'jessie', text: 'We count big numbers in *hundreds*, *tens* and *ones*. What else can we count in hundreds?', show: <Blocks3 n={100} size={0.9} /> },
        ]}
      />
    ), ['Talk about things that come in big packs: 100 stamps, 100 paper lanterns, 100 seeds.']),
  ], 10),
  section(C1, 'count', 'Count in ones, tens and hundreds. Ten hundreds make one thousand.', { scene: 'paper', sprites: ['acorn', 'acorn', 'acorn'] }, [
    s('tens', 'Ten tens make a hundred', 'TB 2A pp. 4–6', () => (
      <Teach
        title="Ten tens make one hundred"
        scene="sky"
        guide={{ who: 'pip', text: 'Ten of these make one of those!' }}
        cards={[
          { head: '10 ones = 1 ten', body: 'Count 10 ones. Bundle them.', visual: <Blocks3 n={10} size={0.7} /> },
          { head: '10 tens = 1 hundred', body: '10, 20, 30 … 100', visual: <Blocks3 n={100} size={0.7} /> },
          { head: '10 hundreds = 1 thousand', body: '100, 200, 300 … 1000. We write it 1000.', visual: eq('1000') },
        ]}
      />
    ), ['Bundle 10 straws into a ten, then 10 tens into a hundred, if you have them.']),
    s('hundreds', 'Count in hundreds to 1000', 'TB 2A p. 6', () => <SeqFill seq={[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]} hidden={[2, 5, 8]} />),
    s('packs1', 'Hundreds and ones', 'TB 2A p. 7', () => <CountPacks h={1} t={0} o={3} sprite="acorn" unit="acorns" />, ['100, 101, 102, 103. One hundred and three.']),
    s('packs2', 'Hundreds and tens', 'TB 2A p. 7', () => <CountPacks h={1} t={4} o={0} sprite="acorn" unit="acorns" />, ['100, 110, 120, 130, 140. One hundred and forty.']),
    s('packs3', 'Hundreds, tens and ones', 'TB 2A p. 7', () => <CountPacks h={2} t={4} o={3} sprite="acorn" unit="acorns" />, ['Count the hundreds, then the tens, then the ones: 243.']),
    s('more-less', '1, 10 and 100 more or less', 'TB 2A p. 9', () => (
      <Teach
        title="More and less"
        scene="sky"
        guide={{ who: 'jessie', text: 'Only one digit changes each time!' }}
        cards={[
          { head: '1 more, 1 less', body: '1 more than 324 is 325. 1 less is 323.', visual: <PlaceChart n={325} highlight="o" /> },
          { head: '10 more, 10 less', body: '10 more than 324 is 334. 10 less is 314.', visual: <PlaceChart n={334} highlight="t" /> },
          { head: '100 more, 100 less', body: '100 more than 324 is 424. 100 less is 224.', visual: <PlaceChart n={424} highlight="h" /> },
        ]}
      />
    )),
    s('more-less-q', 'What number is it?', 'TB 2A p. 9', () => <AskAbout tag="more and less" scene="paper" intro="Start at 586." visual={<PlaceChart n={586} />} qs={[q('What is 1 more than 586?', near(587, 1), 587), q('What is 10 less than 586?', near(576, 10), 576), q('What is 100 more than 586?', near(686, 100), 686), q('What is 100 less than 586?', near(486, 100), 486)]} />),
  ]),
  section(C1, 'hto', 'A 3-digit number has hundreds, tens and ones. Each digit has a value.', { scene: 'paper', sprites: ['gem', 'gem', 'gem'] }, [
    s('blocks', 'Hundreds, tens and ones', 'TB 2A p. 11', () => (
      <Teach
        title="123 = 100 + 20 + 3"
        scene="sky"
        guide={{ who: 'bolt', text: 'Where a digit sits tells us what it is worth.' }}
        cards={[
          { head: '1 hundred', body: 'The 1 is in the hundreds place.', visual: <Blocks3 n={100} size={0.55} /> },
          { head: '2 tens', body: 'The 2 is in the tens place.', visual: <Blocks3 n={20} size={0.7} /> },
          { head: '3 ones', body: 'The 3 is in the ones place.', visual: <Blocks3 n={3} size={0.7} /> },
          { head: 'altogether', body: 'one hundred and twenty-three', visual: <PlaceChart n={123} /> },
        ]}
      />
    )),
    s('362', 'What does each digit stand for?', 'TB 2A p. 12', () => <PlaceValue n={362} />, ['The 3 stands for 300, the 6 for 60, the 2 for 2.']),
    s('words', 'Numbers in words', 'TB 2A pp. 11–12', () => <AskAbout tag="numbers in words" scene="paper" visual={<Sprite name="paintbrush" size={5} />} qs={[q('How do we write 507 in words?', ['five hundred and seven', 'five hundred and seventy', 'fifty-seven'], 'five hundred and seven'), q('Which number is “eight hundred and sixteen”?', [816, 860, 806], 816), q('Which number is “two hundred and forty”?', [240, 204, 2040], 240), q(`How do we write 999 in words?`, [words(999), words(909), words(990)], words(999))]} />),
    s('more', 'More: place value', 'TB 2A pp. 11–13 · more', () => <PlaceValue n={748} colour="#4fc35a" />),
  ]),
  section(C1, 'compare', 'Compare the hundreds, then the tens, then the ones. Use > and <.', { scene: 'paper', sprites: ['trophy', 'heart'] }, [
    s('signs', 'Greater than, smaller than', 'TB 2A pp. 14–15', () => (
      <Teach
        title="We can use > and <"
        scene="sky"
        guide={{ who: 'pip', text: 'The open side faces the greater number!' }}
        cards={[
          { head: '74 > 49', body: '74 is greater than 49.', visual: eq('74 > 49') },
          { head: '49 < 74', body: '49 is smaller than 74.', visual: eq('49 < 74') },
          { head: '= means the same', body: '35 = 35', visual: eq('35 = 35') },
        ]}
      />
    )),
    s('hundreds', 'Compare the hundreds', 'TB 2A p. 16', () => <SymbolCompare pairs={[[294, 315], [860, 567]]} />, ['3 hundreds is greater than 2 hundreds, so 315 > 294. We do not need to look at the tens.']),
    s('tens', 'Same hundreds: compare the tens', 'TB 2A p. 17', () => <SymbolCompare pairs={[[165, 157], [906, 924]]} />),
    s('ones', 'Same hundreds and tens: compare the ones', 'TB 2A p. 18', () => <SymbolCompare pairs={[[384, 387], [418, 414]]} />),
    s('order', 'Greatest, smallest, in order', 'TB 2A p. 19', () => <OrderNumbers numbers={[219, 129, 191]} begin="greatest" />, ['Compare the hundreds first. 129 and 191 both have 1 hundred: compare their tens.']),
    s('order2', 'Begin with the smallest', 'TB 2A p. 19', () => <OrderNumbers numbers={[723, 809, 812]} begin="smallest" />),
  ]),
  section(C1, 'patterns', 'Find the rule: 2 more, 3 less, 5 more… then the missing numbers.', { scene: 'rail', sprites: ['kite', 'kite'] }, [
    s('rules', 'Number patterns', 'TB 2A p. 20', () => (
      <Teach
        title="What is the rule?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Look at how the numbers change each time.' }}
        cards={[
          { head: '2 more', body: '234, 236, 238, 240', visual: eq('+2') },
          { head: '3 less', body: '210, 207, 204, 201', visual: eq('−3') },
          { head: '4 more', body: '94, 98, 102, 106', visual: eq('+4') },
          { head: '5 less', body: '435, 430, 425, 420', visual: eq('−5') },
        ]}
      />
    )),
    s('p2', '2 more', 'TB 2A p. 21', () => <SeqFill seq={[651, 653, 655, 657, 659, 661]} hidden={[4]} />),
    s('p5', '5 less', 'TB 2A p. 21', () => <SeqFill seq={[341, 336, 331, 326, 321, 316]} hidden={[2]} />),
    s('p4', '4 less', 'TB 2A p. 21', () => <SeqFill seq={[551, 547, 543, 539, 535, 531, 527, 523]} hidden={[1, 5]} />),
    s('p3', '3 more', 'TB 2A p. 21', () => <SeqFill seq={[740, 743, 746, 749, 752, 755]} hidden={[3]} />),
    s('mixed', 'A pattern of two rules', 'TB 2A p. 21', () => <AskAbout tag="number patterns" scene="paper" intro="490, 491, 495, 496, ?, 501 …" visual={eq('+1, +4, +1, +4 …')} qs={[q('What comes after 496?', [497, 500, 501], 500), q('What is the rule?', ['1 more, then 4 more', '5 more', '4 less'], '1 more, then 4 more')]} />, ['3 more and 2 more make 5 more!']),
  ]),
  section(C1, 'oddeven', 'Pair them in twos: an odd one out means an odd number.', { scene: 'park', sprites: ['mitten', 'mitten'] }, [
    s('pairs', 'Odd or even?', 'TB 2A p. 22', () => <OddEven items={[{ n: 7, sprite: 'mitten' }, { n: 8, sprite: 'mitten' }, { n: 11, sprite: 'dumpling' }, { n: 12, sprite: 'dumpling' }]} />, ['When we count in twos, an odd number has one left over.']),
    s('chart', 'Odd and even on the hundred chart', 'TB 2A p. 23', () => (
      <Teach
        title="Odd and even numbers"
        scene="sky"
        guide={{ who: 'pip', text: 'Look at the ones digit!' }}
        cards={[
          { head: 'odd', body: 'Ends in 1, 3, 5, 7 or 9: 31, 53, 487', visual: eq('1 3 5 7 9') },
          { head: 'even', body: 'Ends in 0, 2, 4, 6 or 8: 12, 110, 352', visual: eq('0 2 4 6 8') },
        ]}
      />
    )),
    s('big', 'Odd and even greater than 100', 'TB 2A p. 23', () => <AskAbout tag="odd and even" scene="paper" visual={<Sprite name="mitten" size={5} />} qs={[q('Is 245 odd or even?', ['odd', 'even'], 'odd'), q('Is 708 odd or even?', ['odd', 'even'], 'even'), q('Which is an even number?', [513, 820, 377], 820), q('Which is an odd number?', [462, 990, 139], 139)]} />),
  ]),
  section(C1, 'around', 'Three-digit numbers on real signs: an aquarium board, a ticket counter and a park signpost.', { scene: 'sea', sprites: ['whale', 'dolphin', 'octopus'] }, [
    s('aquarium', 'The board at the aquarium', 'TB 2A p. 24', () => (
      <AskAbout
        tag="mathematics around us"
        scene="sea"
        intro="This board is on the wall as you walk in."
        visual={
          <InfoSign
            title="Riverside Aquarium"
            sub="what is in the building"
            tone="blue"
            rows={[
              { label: 'sea animals', value: '846' },
              { label: 'kinds of animal', value: '312' },
              { label: 'tanks', value: '25' },
              { label: 'litres in the big tank', value: '900' },
            ]}
            note="Feeding time 2.30 pm at the big tank"
          />
        }
        qs={[
          q('How many sea animals are there?', [846, 864, 486], 846),
          q('What does the 8 in 846 stand for?', [8, 80, 800], 800),
          q('Which is greater: 846 or 312?', [846, 312], 846),
          q('What does the 3 in 312 stand for?', [3, 30, 300], 300),
          q('Which number on the board has no tens?', [900, 846, 312], 900),
        ]}
      />
    ), ['Where else do you see 3-digit numbers? Block numbers, bus numbers, prices, page numbers.']),
    s('tickets', 'At the ticket counter', 'TB 2A p. 24', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The counter keeps a tally of the tickets it has sold today."
        visual={
          <DataBoard
            title="Tickets sold today"
            sub="counter 1"
            head={['ticket', 'sold']}
            rows={[['child', '235'], ['adult', '408'], ['family', '126']]}
            foot="counted at 4 pm"
          />
        }
        qs={[
          q('How many child tickets were sold?', [235, 253, 325], 235),
          q('What does the 4 in 408 stand for?', [4, 40, 400], 400),
          q('Which number has no tens?', [408, 235, 126], 408),
          q('Which is the smallest number on the board?', [126, 235, 408], 126),
          q('Put them in order, smallest first. Which is in the middle?', [235, 126, 408], 235),
        ]}
      />
    )),
    s('signpost', 'The signpost in the park', 'TB 2A p. 24', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="Outside the aquarium, a signpost gives the distances in metres."
        visual={
          <Signpost
            arms={[
              { place: 'Dolphin pool', dist: '250 m' },
              { place: 'Turtle beach', dist: '175 m', dir: 'left' },
              { place: 'Café', dist: '90 m', tone: 'blue' },
              { place: 'Car park', dist: '430 m', dir: 'left', tone: 'blue' },
            ]}
          />
        }
        qs={[
          q('Which place is the furthest away?', ['Car park', 'Dolphin pool', 'Turtle beach'], 'Car park'),
          q('Which place is the nearest?', ['Café', 'Turtle beach', 'Dolphin pool'], 'Café'),
          q('Which distance is not a 3-digit number?', ['90 m', '175 m', '250 m'], '90 m'),
          q('What does the 1 in 175 stand for?', [1, 10, 100], 100),
          q('Is 250 greater or smaller than 430?', ['smaller', 'greater'], 'smaller'),
        ]}
      />
    )),
  ]),
  section(C1, 'think', 'Roman numerals: another way to write numbers.', { scene: 'paper', sprites: ['crown'] }, [
    s('roman', 'Roman numerals', 'TB 2A p. 25', () => (
      <Teach
        title="Roman numerals"
        scene="sky"
        guide={{ who: 'bolt', text: 'What patterns can you see?' }}
        cards={[
          { head: '1 to 10', body: 'I II III IV V VI VII VIII IX X', visual: eq('V = 5') },
          { head: 'tens', body: 'X XX XXX XL L … XC', visual: eq('L = 50') },
          { head: 'hundreds', body: 'C CC CCC CD D … CM', visual: eq('C = 100') },
        ]}
      />
    )),
    s('roman-q', 'Read the clock tower', 'TB 2A p. 25', () => <AskAbout tag="thinking aloud" scene="paper" visual={eq('I  V  X  L  C  D')} qs={[q('What is III?', [3, 30, 111], 3), q('What is XX?', [20, 2, 11], 20), q('What is CC?', [200, 2, 20], 200), q('How do you think 1000 is written?', ['M', 'CCCCCCCCCC', 'X'], 'M')]} />),
  ]),
  section(C1, 'learnt', 'Place value, comparing, patterns, odd and even: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A pp. 26–27', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Hundreds first, then tens, then ones!' }}
        cards={[
          { head: 'place value', body: '439 = 400 + 30 + 9', visual: <PlaceChart n={439} /> },
          { head: 'comparing', body: '209 < 305 · 239 < 241 · 124 < 129', visual: eq('209 < 305') },
          { head: 'patterns', body: '116, 118, 120: 2 more', visual: eq('+2') },
          { head: 'odd and even', body: '31, 53, 487 are odd. 12, 110, 352 are even.', visual: eq('odd · even') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A pp. 26–27 · review', () => <Quiz title="review" qs={[{ prompt: 'What is 600 + 40 + 7?', visual: <Blocks3 n={647} size={0.5} />, options: [647, 674, 6407], answer: 647 }, { prompt: 'Which is greater?', visual: eq('512 ? 521'), options: [512, 521], answer: 521 }, { prompt: 'What comes next? 220, 230, 240, …', visual: eq('+10'), options: [250, 241, 340], answer: 250 }, { prompt: 'Which number is odd?', visual: eq('?'), options: [314, 525, 600], answer: 525 }]} />),
  ]),
]

const c1Tries: Deck[] = [
  letsTry(C1, 1, 'count', '8', 'How many are there?', { scene: 'paper', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 1(a)', 'TB 2A p. 8', () => <CountPacks h={1} t={0} o={7} sprite="gem" unit="gems" />), s('b', 'Let’s Try 1(b)', 'TB 2A p. 8', () => <CountPacks h={2} t={3} o={0} sprite="gem" unit="gems" />), s('c', 'Let’s Try 1(c)', 'TB 2A p. 8', () => <CountPacks h={4} t={1} o={6} sprite="gem" unit="gems" />)],
    [s('m1', 'stamps', 'more', () => <CountPacks h={5} t={2} o={8} sprite="stamp" unit="stamps" />), s('m2', 'feathers', 'more', () => <CountPacks h={7} t={0} o={9} sprite="feather" unit="feathers" />)]),
  letsTry(C1, 2, 'count', '10', 'Missing numbers', { scene: 'rail', sprites: ['kite', 'kite'] },
    [s('a', 'Let’s Try 2(a)', 'TB 2A p. 10', () => <SeqFill seq={[398, 399, 400, 401, 402, 403, 404]} hidden={[3, 5]} />), s('b', 'Let’s Try 2(b)', 'TB 2A p. 10', () => <SeqFill seq={[650, 660, 670, 680, 690, 700, 710]} hidden={[4, 6]} />), s('c', 'Let’s Try 2(c)', 'TB 2A p. 10', () => <SeqFill seq={[135, 235, 335, 435, 535, 635, 735]} hidden={[0, 5]} />), s('d', 'Let’s Try 2(d)', 'TB 2A p. 10', () => <SeqFill seq={[871, 861, 851, 841, 831, 821]} hidden={[2, 3]} />)],
    [s('m1', 'count back', 'more', () => <SeqFill seq={[503, 502, 501, 500, 499, 498, 497]} hidden={[3, 4]} />)]),
  letsTry(C1, 3, 'hto', '13', 'Hundreds, tens and ones', { scene: 'paper', sprites: ['gem', 'gem'] },
    [s('a', 'Let’s Try 3', 'TB 2A p. 13', () => <PlaceValue n={975} colour="#a565f0" />)],
    [s('m1', 'another number', 'more', () => <PlaceValue n={408} colour="#ff9a2e" />)]),
  letsTry(C1, 4, 'compare', '15', 'Which sign?', { scene: 'paper', sprites: ['heart', 'heart'] },
    [s('a', 'Let’s Try 4', 'TB 2A p. 15', () => <SymbolCompare blocks={false} pairs={[[35, 32], [29, 37], [89, 90], [71, 61], [214, 304], [624, 614]]} />)],
    [s('m1', 'more pairs', 'more', () => <SymbolCompare blocks={false} pairs={[[701, 710], [356, 356], [999, 989]]} />)]),
  letsTry(C1, 5, 'compare', '19', 'Order the numbers', { scene: 'paper', sprites: ['trophy', 'trophy'] },
    [s('a', 'Let’s Try 5', 'TB 2A p. 19', () => <OrderNumbers numbers={[546, 465, 564]} begin="smallest" />)],
    [s('m1', 'greatest first', 'more', () => <OrderNumbers numbers={[308, 380, 83]} begin="greatest" />)]),
  letsTry(C1, 6, 'patterns', '21', 'What is missing?', { scene: 'rail', sprites: ['kite'] },
    [s('a', 'Let’s Try 6(a)', 'TB 2A p. 21', () => <SeqFill seq={[262, 264, 266, 268, 270, 272]} hidden={[3]} />), s('b', 'Let’s Try 6(b)', 'TB 2A p. 21', () => <SeqFill seq={[905, 900, 895, 890, 885, 880]} hidden={[2, 4]} />), s('c', 'Let’s Try 6(c)', 'TB 2A p. 21', () => <SeqFill seq={[118, 121, 124, 127, 130, 133]} hidden={[1, 4]} />)],
    [s('m1', '4 more', 'more', () => <SeqFill seq={[384, 388, 392, 396, 400, 404]} hidden={[2, 5]} />)]),
  letsTry(C1, 7, 'oddeven', '23', 'Odd and even', { scene: 'park', sprites: ['mitten'] },
    [s('a', 'Let’s Try 7', 'TB 2A p. 23', () => <OddEven items={[{ n: 9, sprite: 'popsicle' }, { n: 14, sprite: 'kite' }, { n: 15, sprite: 'whistle' }]} />)],
    [s('m1', 'big numbers', 'more', () => <AskAbout tag="odd and even" scene="paper" visual={<Sprite name="dice" size={5} />} qs={[q('Is 631 odd or even?', ['odd', 'even'], 'odd'), q('Is 954 odd or even?', ['odd', 'even'], 'even'), q('Is 1000 odd or even?', ['odd', 'even'], 'even')]} />)]),
]

const c1Tools: Deck[] = [
  tool(C1, 'p2-pv', 'Place value to 1000', 'Blocks and a place-value chart.', 'hto', 'paper', ['gem'], () => <PlaceValue n={536} />),
  tool(C1, 'p2-cmp', 'Compare with > and <', 'Pairs of 3-digit numbers.', 'compare', 'paper', ['heart'], () => <SymbolCompare pairs={[[452, 425], [610, 601], [399, 400], [777, 777]]} />),
  tool(C1, 'p2-hundreds', 'Count in hundreds', '100 to 1000.', 'count', 'rail', ['kite'], () => <SeqFill seq={[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]} hidden={[1, 4, 7]} />),
]

// ===========================================================================
// Chapter 2: Addition and Subtraction Within 1000
// ===========================================================================

const c2: Deck[] = [
  section(C2, 'opener', 'At the school fair: paper cranes and stamps. What addition and subtraction stories can you make?', { scene: 'market', sprites: ['stamp', 'kite', 'stamp'] }, [
    s('fair', 'The school fair', 'TB 2A pp. 28–29', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: 'Class 2A folded *78* paper cranes. Class 2B folded *125*. 78 + 125 = *203* paper cranes!', show: eq('78 + 125 = 203') },
          { who: 'jessie', text: 'We sold *132* stamps. The other stall sold *90*. 132 − 90 = *42*. We sold 42 more.', show: eq('132 − 90 = 42') },
          { who: 'ravi', text: 'Can you make other addition and subtraction stories?', show: row(<>{eq('? + ? = ?')}{eq('? − ? = ?')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C2, 'steps', 'Add or subtract ones, tens or hundreds: only one digit changes.', { scene: 'paper', sprites: ['paintbrush', 'paintbrush'] }, [
    s('story', 'Pages of a puzzle book', 'TB 2A pp. 30–31', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Maya, Theo and Ella read the same puzzle book. Maya read *115* pages, then *3* more: 115 + 3 = *118*.', show: <PlaceChart n={118} highlight="o" /> },
          { who: 'ravi', text: 'Theo read 115 pages, then *30* more: 115 + 30 = *145*.', show: <PlaceChart n={145} highlight="t" /> },
          { who: 'jessie', text: 'Ella read 115 pages, then *300* more: 115 + 300 = *415*.', show: <PlaceChart n={415} highlight="h" /> },
        ]}
      />
    )),
    s('a1', 'Add the ones', 'TB 2A p. 32', () => <PlaceStep a={243} b={6} />),
    s('a10', 'Add the tens', 'TB 2A p. 32', () => <PlaceStep a={415} b={50} />),
    s('a100', 'Add the hundreds', 'TB 2A p. 32', () => <PlaceStep a={247} b={200} />),
    s('s1', 'Subtract from the ones', 'TB 2A p. 35', () => <PlaceStep a={473} b={3} op="-" />),
    s('s10', 'Subtract from the tens', 'TB 2A p. 35', () => <PlaceStep a={356} b={20} op="-" />),
    s('s100', 'Subtract from the hundreds', 'TB 2A p. 35', () => <PlaceStep a={804} b={400} op="-" />),
  ]),
  section(C2, 'add', 'Add the ones, then the tens, then the hundreds.', { scene: 'paper', sprites: ['stamp', 'stamp'] }, [
    s('2digit', 'Two-digit numbers first', 'TB 2A p. 36', () => <Column a={21} b={37} story={<>Stall A sold 21 lanterns. Stall B sold 37 lanterns. <b>How many did they sell altogether?</b></>} />),
    s('112-32', 'Add the ones, tens, hundreds', 'TB 2A p. 37', () => <Column a={112} b={32} story={<>Stall A sold 112 lanterns. Stall B sold 32. <b>How many altogether?</b></>} />, ['Line up the ones under the ones!']),
    s('112-432', 'Two 3-digit numbers', 'TB 2A p. 39', () => <Column a={112} b={432} />, undefined, ['Can we start adding from the hundreds place?']),
    s('more', 'More: add without renaming', 'TB 2A pp. 36–40 · more', () => <Column renaming="no" />),
  ]),
  section(C2, 'addr', 'When a place makes 10 or more, rename: 10 ones = 1 ten, 10 tens = 1 hundred.', { scene: 'paper', sprites: ['feather', 'feather'] }, [
    s('56-29', 'Rename the ones', 'TB 2A p. 41', () => <Column a={56} b={29} story={<>Class 2A collected 56 feathers. Class 2B collected 29. <b>How many feathers altogether?</b></>} />),
    s('134-147', 'Rename the ones, 3 digits', 'TB 2A p. 42', () => <Column a={134} b={147} />, ['11 ones = 1 ten 1 one.']),
    s('134-291', 'Rename the tens', 'TB 2A p. 44', () => <Column a={134} b={291} />, ['12 tens = 1 hundred 2 tens.']),
    s('134-587', 'Rename twice', 'TB 2A pp. 46–47', () => <Column a={134} b={587} />, ['Rename the ones, then rename the tens.']),
    s('more', 'More: add with renaming', 'TB 2A pp. 41–49 · more', () => <Column renaming="yes" />),
  ]),
  section(C2, 'sub', 'Subtract the ones, then the tens, then the hundreds.', { scene: 'paper', sprites: ['acorn', 'acorn'] }, [
    s('65-32', 'Two-digit numbers first', 'TB 2A p. 50', () => <Column a={65} b={32} op="-" story={<>There were 65 kites at the shop. 32 were sold. <b>How many kites were left?</b></>} />),
    s('698-55', 'Ones, tens, hundreds', 'TB 2A p. 51', () => <Column a={698} b={55} op="-" story={<>There are 698 acorns. 55 are brown. <b>How many are not brown?</b></>} />, undefined, ['What is the link between 698 − 5, 698 − 50 and 698 − 55?']),
    s('698-455', 'Two 3-digit numbers', 'TB 2A p. 53', () => <Column a={698} b={455} op="-" />),
    s('more', 'More: subtract without renaming', 'TB 2A pp. 50–54 · more', () => <Column op="-" renaming="no" />),
  ]),
  section(C2, 'subr', 'Not enough to subtract? Rename 1 ten as 10 ones, or 1 hundred as 10 tens.', { scene: 'paper', sprites: ['paintbrush', 'paintbrush'] }, [
    s('63-27', 'Rename a ten', 'TB 2A p. 55', () => <Column a={63} b={27} op="-" story={<>A puzzle book has 63 puzzles. Wei has done 27. <b>How many puzzles are left?</b></>} />),
    s('354-136', 'Rename a ten, 3 digits', 'TB 2A p. 56', () => <Column a={354} b={136} op="-" />),
    s('354-293', 'Rename a hundred', 'TB 2A p. 58', () => <Column a={354} b={293} op="-" />, ['3 hundreds 5 tens = 2 hundreds 15 tens.']),
    s('354-196', 'Rename twice', 'TB 2A pp. 60–61', () => <Column a={354} b={196} op="-" />),
    s('800-435', 'Renaming across zeros', 'TB 2A p. 63', () => <Column a={800} b={435} op="-" />, ['No tens and no ones: rename a hundred into 10 tens, then a ten into 10 ones.']),
    s('more', 'More: subtract with renaming', 'TB 2A pp. 55–63 · more', () => <Column op="-" renaming="yes" />),
  ]),
  section(C2, 'word', 'Draw bars for the story: a longer bar has a bigger value.', { scene: 'paper', sprites: ['stamp', 'kite'] }, [
    s('bars', 'Bars stand for numbers', 'TB 2A p. 64', () => <BarProblem text="Owen has 15 stamps. Nora has 8 stamps. How many stamps do they have altogether?" model={<BarModel rows={[{ name: 'Owen', parts: [{ v: 15 }] }, { name: 'Nora', parts: [{ v: 8, tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(15, 8, '+', (n) => `They have ${n} stamps altogether.`)} />, ['A longer bar has a bigger value.']),
    s('total', 'Part and part', 'TB 2A p. 65', () => <BarProblem text="Tara has 12 blue gems. Ben has 9 red gems. How many gems altogether?" model={<BarModel rows={[{ parts: [{ v: 12, label: 'Tara' }, { v: 9, label: 'Ben', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(12, 9, '+', () => 'How many gems altogether?')} />),
    s('left', 'Taking away', 'TB 2A p. 66', () => <BarProblem text="Mrs Koh had 235 stamps. She gave 123 stamps to her pupils. How many stamps did she have left?" model={<BarModel rows={[{ parts: [{ v: 123, label: 'stamps given' }, { v: '?', w: 112, label: 'stamps left', tone: 1 }] }]} total={{ v: 235 }} />} qs={oneStep(235, 123, '-', () => 'How many stamps were left?')} />),
    s('more-than', 'How many more?', 'TB 2A p. 67', () => <BarProblem text="A shop sold 124 kites on Tuesday and 135 kites on Wednesday. How many more kites were sold on Wednesday?" model={<BarModel rows={[{ name: 'Tuesday', parts: [{ v: 124 }] }, { name: 'Wednesday', parts: [{ v: 124, tone: 1 }, { v: '?', w: 11, tone: 3 }] }]} />} qs={oneStep(135, 124, '-', () => 'How many more on Wednesday?')} />),
    s('fewer', 'Find the bigger number', 'TB 2A p. 67', () => <BarProblem text="A shop sold 463 lanterns on Thursday. That was 214 fewer than on Friday. How many lanterns were sold on Friday?" model={<BarModel rows={[{ name: 'Thursday', parts: [{ v: 463 }] }, { name: 'Friday', parts: [{ v: 463, tone: 1 }, { v: 214, tone: 3 }] }]} />} qs={oneStep(463, 214, '+', () => 'How many were sold on Friday?')} />, ['Friday is the longer bar: 463 + 214.']),
  ]),
  section(C2, 'around', 'Adding and taking away in real places: a scoreboard, a book sale and a reading log.', { scene: 'field', sprites: ['trophy', 'trophy'] }, [
    s('points', 'The sports day scoreboard', 'TB 2A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="field"
        intro="The scoreboard by the field, after the morning events."
        visual={
          <Scoreboard
            title="Sports Day · total points"
            rows={[
              { team: 'Red', score: 345, colour: '#e8423f' },
              { team: 'Blue', score: 528, colour: '#3d7be0' },
              { team: 'Green', score: 467, colour: '#4fc35a' },
              { team: 'Yellow', score: 290, colour: '#ffd23f' },
            ]}
            foot="after 9 of 12 events"
          />
        }
        qs={[
          q('How many more points does Blue have than Red?', [183, 173, 873], 183),
          q('Red and Yellow together have how many points?', [635, 535, 645], 635),
          q('Green wins 60 more points. What is its score now?', [527, 467, 537], 527),
          q('Which team is in the lead?', ['Blue', 'Green', 'Red'], 'Blue'),
          q('How many points behind Blue is Yellow?', [238, 248, 338], 238),
        ]}
      />
    ), ['Where else do we add and take away big numbers? Shops, games, scores, savings.']),
    s('sale', 'The second-hand book sale', 'TB 2A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The school sold second-hand books to raise money for the library."
        visual={
          <Receipt
            shop="BOOK SALE · HALL"
            addr="Saturday morning"
            lines={[
              { qty: 1, item: 'Books brought in', amount: '620' },
              { qty: 1, item: 'Books sold', amount: '455' },
              { qty: 1, item: 'Books left over', amount: '?' },
            ]}
            note="left-over books go to the library"
          />
        }
        qs={[
          q('How many books were left over?', [165, 175, 265], 165),
          q('If 40 more are sold in the afternoon, how many are left?', [125, 135, 205], 125),
          q('How many books were sold if 620 came in and 85 were left?', [535, 545, 705], 535),
          q('Another class brings 150 more books. How many came in altogether?', [770, 760, 670], 770),
        ]}
      />
    )),
    s('reading', 'The reading log', 'TB 2A p. 69', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Three classes keep a log of the pages they have read this term."
        visual={
          <DataBoard
            title="Pages read this term"
            sub="2 Resilience, 2 Respect, 2 Care"
            head={['class', 'pages']}
            rows={[['2 Resilience', '384'], ['2 Respect', '519'], ['2 Care', '276']]}
            foot="target for each class: 500 pages"
          />
        }
        qs={[
          q('Which class has passed the target?', ['2 Respect', '2 Resilience', '2 Care'], '2 Respect'),
          q('How many more pages does 2 Resilience need to reach 500?', [116, 126, 216], 116),
          q('How many pages have 2 Resilience and 2 Care read together?', [660, 650, 760], 660),
          q('How many more pages has 2 Respect read than 2 Care?', [243, 233, 343], 243),
        ]}
      />
    ), ['Checking against a target is subtraction with a purpose: how far still to go?']),
  ]),
  section(C2, 'think', 'Who did the subtraction correctly? Find the mistake.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('who', 'Who is correct?', 'TB 2A p. 70', () => (
      <ClaimVote
        prompt={<>Two pupils worked out <b>634 − 287</b>. Who is correct?</>}
        visual={eq('634 − 287 = ?')}
        claims={[
          { who: 'jessie', text: 'Iris: 634 − 287 = 453. I took 4 from 7 because 4 is smaller.', right: false },
          { who: 'ravi', text: 'Felix: 634 − 287 = 347. I renamed a ten and a hundred.', right: true },
        ]}
        why="We cannot take the bigger digit from the top. Rename: 634 − 287 = 347. Check: 347 + 287 = 634."
      />
    )),
    s('check', 'Is Noah correct?', 'TB 2A p. 70', () => (
      <ClaimVote
        prompt={<>Noah wrote <b>23 + 146 = 376</b>. Is he correct?</>}
        visual={eq('  23\n+146')}
        claims={[
          { who: 'bolt', text: 'No. He put the 23 under the hundreds and tens. The answer is 169.', right: true },
          { who: 'pip', text: 'Yes. 376 is right.', right: false },
        ]}
        why="Line up the ones: 3 + 6 = 9, 2 + 4 = 6, 0 + 1 = 1. 23 + 146 = 169."
      />
    )),
  ]),
  section(C2, 'learnt', 'Adding and subtracting with and without renaming: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A p. 71', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Start from the ones. Rename when you need to.' }}
        cards={[
          { head: 'add', body: '525 + 142 = 667', visual: eq('525 + 142 = 667') },
          { head: 'add and rename', body: '123 + 689 = 812', visual: eq('123 + 689 = 812') },
          { head: 'subtract', body: '356 − 124 = 232', visual: eq('356 − 124 = 232') },
          { head: 'subtract and rename', body: '634 − 489 = 145', visual: eq('634 − 489 = 145') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A p. 71 · review', () => <Quiz title="review" qs={[{ prompt: '405 + 238 = ?', visual: eq('405 + 238'), options: [643, 633, 543], answer: 643 }, { prompt: '700 − 256 = ?', visual: eq('700 − 256'), options: [444, 556, 454], answer: 444 }, { prompt: '389 + 11 = ?', visual: eq('389 + 11'), options: [390, 400, 499], answer: 400 }]} />),
  ]),
]

const c2Tries: Deck[] = [
  letsTry(C2, 1, 'steps', '32', 'Add ones, tens, hundreds', { scene: 'paper', sprites: ['paintbrush'] },
    [s('a', 'Let’s Try 1(a)', 'TB 2A p. 32', () => <PlaceStep a={362} b={7} />), s('b', 'Let’s Try 1(b)', 'TB 2A p. 32', () => <PlaceStep a={528} b={40} />), s('c', 'Let’s Try 1(c)', 'TB 2A p. 32', () => <PlaceStep a={136} b={600} />)],
    [s('m1', 'more', 'more', () => <PlaceStep a={709} b={90} />)]),
  letsTry(C2, 2, 'steps', '35', 'Subtract ones, tens, hundreds', { scene: 'paper', sprites: ['paintbrush'] },
    [s('a', 'Let’s Try 2(a)', 'TB 2A p. 35', () => <PlaceStep a={586} b={4} op="-" />), s('b', 'Let’s Try 2(b)', 'TB 2A p. 35', () => <PlaceStep a={473} b={30} op="-" />), s('c', 'Let’s Try 2(c)', 'TB 2A p. 35', () => <PlaceStep a={905} b={500} op="-" />)],
    [s('m1', 'more', 'more', () => <PlaceStep a={640} b={40} op="-" />)]),
  letsTry(C2, 3, 'add', '38', 'Add without renaming', { scene: 'paper', sprites: ['stamp'] },
    [s('a', 'Let’s Try 3(a)', 'TB 2A p. 38', () => <Column a={473} b={26} />), s('b', 'Let’s Try 3(b)', 'TB 2A p. 40', () => <Column a={531} b={346} />)],
    [s('m1', 'a new sum', 'more', () => <Column renaming="no" />)]),
  letsTry(C2, 4, 'addr', '43', 'Add with renaming', { scene: 'paper', sprites: ['feather'] },
    [s('a', 'Let’s Try 4(a)', 'TB 2A p. 43', () => <Column a={258} b={27} />), s('b', 'Let’s Try 4(b)', 'TB 2A p. 45', () => <Column a={372} b={185} />), s('c', 'Let’s Try 4(c)', 'TB 2A p. 48', () => <Column a={466} b={287} />)],
    [s('m1', 'all the way to 1000', 'more', () => <Column a={599} b={401} />), s('m2', 'a new sum', 'more', () => <Column renaming="yes" />)]),
  letsTry(C2, 5, 'sub', '52', 'Subtract without renaming', { scene: 'paper', sprites: ['acorn'] },
    [s('a', 'Let’s Try 5(a)', 'TB 2A p. 52', () => <Column a={386} b={42} op="-" />), s('b', 'Let’s Try 5(b)', 'TB 2A p. 54', () => <Column a={947} b={523} op="-" />)],
    [s('m1', 'a new one', 'more', () => <Column op="-" renaming="no" />)]),
  letsTry(C2, 6, 'subr', '57', 'Subtract with renaming', { scene: 'paper', sprites: ['paintbrush'] },
    [s('a', 'Let’s Try 6(a)', 'TB 2A p. 57', () => <Column a={672} b={48} op="-" />), s('b', 'Let’s Try 6(b)', 'TB 2A p. 59', () => <Column a={538} b={164} op="-" />), s('c', 'Let’s Try 6(c)', 'TB 2A p. 62', () => <Column a={421} b={187} op="-" />), s('d', 'Let’s Try 6(d)', 'TB 2A p. 63', () => <Column a={600} b={248} op="-" />)],
    [s('m1', 'a new one', 'more', () => <Column op="-" renaming="yes" />)]),
  letsTry(C2, 7, 'word', '65', 'Word problems', { scene: 'paper', sprites: ['kite'] },
    [s('a', 'Let’s Try 7(a)', 'TB 2A p. 65', () => <BarProblem text="Jun folded 16 paper cranes. Ruby folded 24. How many did they fold in all?" model={<BarModel rows={[{ parts: [{ v: 16, label: 'Jun' }, { v: 24, label: 'Ruby', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(16, 24, '+', () => 'How many in all?')} />), s('b', 'Let’s Try 7(b)', 'TB 2A p. 66', () => <BarProblem text="Grandpa planted 346 seeds. 125 were marigold seeds and the rest were gourd seeds. How many gourd seeds?" model={<BarModel rows={[{ parts: [{ v: 125, label: 'marigold seeds' }, { v: '?', w: 221, label: 'gourd seeds', tone: 1 }] }]} total={{ v: 346 }} />} qs={oneStep(346, 125, '-', () => 'How many gourd seeds?')} />), s('c', 'Let’s Try 7(c)', 'TB 2A p. 68', () => <BarProblem text="Rafi read 279 pages last month and 163 pages this month. How many fewer pages did he read this month?" model={<BarModel rows={[{ name: 'last month', parts: [{ v: 279 }] }, { name: 'this month', parts: [{ v: 163, tone: 1 }, { v: '?', w: 116, gap: true }] }]} />} qs={oneStep(279, 163, '-', () => 'How many fewer this month?')} />), s('d', 'Let’s Try 7(d)', 'TB 2A p. 68', () => <BarProblem text="A toy shop has 315 yo-yos. It has 157 more kites than yo-yos. How many kites are there?" model={<BarModel rows={[{ name: 'yo-yos', parts: [{ v: 315 }] }, { name: 'kites', parts: [{ v: 315, tone: 1 }, { v: 157, tone: 3 }] }]} />} qs={oneStep(315, 157, '+', () => 'How many kites?')} />)],
    [s('m1', 'more', 'more', () => <BarProblem text="A bakery made 520 pretzels and sold 386. How many pretzels were left?" model={<BarModel rows={[{ parts: [{ v: 386, label: 'pretzels sold' }, { v: '?', w: 134, label: 'pretzels left', tone: 1 }] }]} total={{ v: 520 }} />} qs={oneStep(520, 386, '-', () => 'How many were left?')} />)]),
]

const c2Tools: Deck[] = [
  tool(C2, 'p2-coladd', 'Column addition to 1000', 'Random 3-digit sums.', 'addr', 'paper', ['stamp'], () => <Column />),
  tool(C2, 'p2-colsub', 'Column subtraction to 1000', 'Random 3-digit subtractions.', 'subr', 'paper', ['acorn'], () => <Column op="-" />),
  tool(C2, 'p2-colsub0', 'Subtract across zeros', 'Renaming through 0 tens.', 'subr', 'paper', ['acorn'], () => <Column a={503} b={278} op="-" />),
]

// ===========================================================================
// Chapter 3: Length
// ===========================================================================

const c3: Deck[] = [
  section(C3, 'opener', 'The tram is longer than the canoe. The windmill is very tall. How long? How tall?', { scene: 'park', sprites: ['tram', 'rocket'] }, [
    s('park', 'Long and tall things', 'TB 2A pp. 72–73', () => (
      <Story
        scene="park"
        cast={[{ who: 'pip', x: 14 }, { who: 'jessie', x: 80, flip: true }]}
        lines={[
          { who: 'pip', text: 'The tram is *longer* than the canoe. The canoe is about *4 m* long.', show: row(<><Sprite name="tram" size={5} /><span className="lx-say">canoe: about 4 m</span></>) },
          { who: 'jessie', text: 'This stool is *less than 1 m* tall. Can you guess how tall the windmill is?', show: row(<><Sprite name="stool" size={4.4} /><span className="lx-say">less than 1 m</span></>) },
          { who: 'pip', text: 'We measure long things in *metres*.', show: row(<><Sprite name="tram" size={5} /><span className="lx-say">metres: <b>m</b></span></>) },
        ]}
      />
    )),
  ], 10),
  section(C3, 'metres', 'The metre (m): 100 cm = 1 m. Measure long and tall things with a metre ruler.', { scene: 'class', sprites: ['stool', 'locker'] }, [
    s('cm', 'Centimetres and metres', 'TB 2A pp. 74–75', () => (
      <Teach
        title="The metre"
        scene="sky"
        guide={{ who: 'bolt', text: '100 cm = 1 m. Are you taller than 1 m?' }}
        cards={[
          { head: '1 cm', body: 'about the width of your finger', visual: eq('1 cm') },
          { head: '1 m', body: 'a metre ruler is 100 cm long', visual: eq('100 cm = 1 m') },
          { head: 'm for metre', body: 'We write m for metre.', visual: eq('4 m') },
        ]}
      />
    )),
    s('kids', 'Taller or shorter than 1 m?', 'TB 2A p. 75', () => <MetreChart unit="m" max={2} items={[{ name: 'metre ruler', m: 1, colour: '#ffd23f' }, { name: 'Jessie', m: 1.2, sprite: 'jessie', colour: '#ffb3c8' }, { name: 'Kai', m: 0.9, sprite: 'ravi', colour: '#c9e7ff' }]} qs={[q('Who is taller than 1 m?', ['Jessie', 'Kai'], 'Jessie'), q('Who is shorter than 1 m?', ['Jessie', 'Kai'], 'Kai')]} />),
    s('about', 'About how many metres?', 'TB 2A pp. 76–77', () => <MetreChart tall={false} items={[{ name: 'mural', m: 3, colour: '#e3f6ff' }, { name: 'canoe', m: 4, colour: '#ffd9a0' }, { name: 'gate (tall)', m: 2, colour: '#e8b06a' }]} qs={[q('About how long is the mural?', ['3 m', '30 m', '3 cm'], '3 m'), q('About how long is the canoe?', ['4 m', '40 m', '4 cm'], '4 m'), q('About how tall is the school gate?', ['2 m', '20 m', '2 cm'], '2 m')]} />, ['With only one metre ruler, mark where it ends, then move it along.']),
  ]),
  section(C3, 'compare', 'Taller, tallest; longer, longest; how many metres more?', { scene: 'park', sprites: ['rocket', 'cactus'] }, [
    s('tall', 'Tallest to shortest', 'TB 2A p. 78', () => <MetreChart items={[{ name: 'windmill', m: 5, colour: '#ffd9a0' }, { name: 'rocket ride', m: 4, sprite: 'rocket', colour: '#ffb3b3' }, { name: 'giant cactus', m: 3, sprite: 'cactus', colour: '#b9e08a' }]} qs={[q('Which is the tallest?', ['windmill', 'rocket ride', 'giant cactus'], 'windmill'), q('How much taller is the windmill than the cactus?', ['2 m', '8 m', '3 m'], '2 m'), q('Which is the shortest?', ['windmill', 'rocket ride', 'giant cactus'], 'giant cactus')]} />, ['5 − 3 = 2. The windmill is 2 m taller than the giant cactus.']),
    s('long', 'Longest to shortest', 'TB 2A p. 79', () => <MetreChart tall={false} items={[{ name: 'tram', m: 13, colour: '#ffb3b3' }, { name: 'canoe', m: 5, colour: '#ffd9a0' }, { name: 'kayak', m: 3, colour: '#c9e7ff' }, { name: 'cable car', m: 7, colour: '#b9e08a' }]} qs={[q('How much longer is the tram than the canoe?', ['8 m', '18 m', '5 m'], '8 m'), q('How much shorter is the kayak than the cable car?', ['4 m', '10 m', '3 m'], '4 m'), q('Which is the longest?', ['tram', 'canoe', 'kayak'], 'tram'), q('Shortest to longest?', ['kayak, canoe, cable car, tram', 'tram, cable car, canoe, kayak', 'canoe, kayak, tram, cable car'], 'kayak, canoe, cable car, tram')]} />),
  ]),
  section(C3, 'word', 'Length word problems in cm and m.', { scene: 'paper', sprites: ['feather'] }, [
    s('ropes', 'Two ropes', 'TB 2A p. 80', () => <BarProblem text="Rope A is 25 cm long. Rope B is 63 cm long. What is the total length of the two ropes?" model={<BarModel unit="cm" rows={[{ parts: [{ v: 25, label: 'Rope A' }, { v: 63, label: 'Rope B', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(25, 63, '+', () => 'What is the total length?', 'cm')} />),
    s('taller', 'How much taller?', 'TB 2A p. 80', () => <BarProblem text="Leo is 129 cm tall. Felix is 141 cm tall. How much taller is Felix than Leo?" model={<BarModel unit="cm" rows={[{ name: 'Leo', parts: [{ v: 129 }] }, { name: 'Felix', parts: [{ v: 129, tone: 1 }, { v: '?', w: 12, tone: 3 }] }]} />} qs={oneStep(141, 129, '-', () => 'How much taller is Felix?', 'cm')} />),
    s('walk', 'How far altogether?', 'TB 2A p. 81', () => <BarProblem text="Anya walked 36 m from the tram stop to the school gate, then 105 m from the gate to the pool. How far did she walk?" model={<BarModel unit="m" rows={[{ parts: [{ v: 36, label: 'tram stop to school gate' }, { v: 105, label: 'school gate to pool', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(36, 105, '+', () => 'How far did she walk?', 'm')} />),
  ]),
  section(C3, 'around', 'Centimetres and metres on real labels: a sports day notice, a shop shelf and a park signpost.', { scene: 'field', sprites: ['kite', 'rocket'] }, [
    s('measure', 'Things we measure', 'TB 2A p. 83', () => (
      <Teach
        title="What is being measured?"
        scene="field"
        guide={{ who: 'jessie', text: 'Is it in cm or in m?' }}
        cards={[
          { head: 'a race path', body: '100 m for a race', visual: eq('100 m') },
          { head: 'a kite string', body: 'about 30 m long', visual: <Sprite name="kite" size={3} /> },
          { head: 'a paintbrush', body: 'about 20 cm long', visual: <Sprite name="paintbrush" size={3} /> },
        ]}
      />
    )),
    s('notice', 'The sports day notice', 'TB 2A p. 83', () => (
      <AskAbout
        tag="mathematics around us"
        scene="field"
        intro="The PE teacher pins this up by the field."
        visual={
          <InfoSign
            title="Sports Day · the races"
            sub="measured with the long tape"
            rows={[
              { label: 'sprint', value: '50 m' },
              { label: 'long race', value: '100 m' },
              { label: 'bean bag throw line', value: '8 m' },
              { label: 'length of one bean bag', value: '15 cm' },
            ]}
            note="the field is 90 m long"
          />
        }
        qs={[
          q('Which is measured in centimetres?', ['the bean bag', 'the sprint', 'the field'], 'the bean bag'),
          q('How much longer is the long race than the sprint?', [50, 150, 40], 50),
          q('Two sprints laid end to end make …', ['100 m', '50 m', '150 m'], '100 m'),
          q('Is the field long enough for the 100 m race?', ['no, it is 10 m too short', 'yes, with 10 m to spare'], 'no, it is 10 m too short'),
        ]}
      />
    )),
    s('shelf', 'Lengths on a shop shelf', 'TB 2A p. 83', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Shops print the length right on the label."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="stationery shelf" caption="Short things are in centimetres; long things are in metres." width={25}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Ruler" size="30 cm" price="$1.20" unit="plastic, clear" />
                <ShelfLabel item="Sticky tape" size="roll of 25 m" price="$2.50" unit="$0.10 per metre" />
                <ShelfLabel item="Pencil" size="18 cm" price="$0.60" unit="HB" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          q('Which is longer: the ruler or the pencil?', ['the ruler', 'the pencil'], 'the ruler'),
          q('How much longer?', ['12 cm', '48 cm', '22 cm'], '12 cm'),
          q('The tape is 25 m. How many centimetres is 1 m?', [100, 10, 1000], 100),
          q('Three rulers end to end measure …', ['90 cm', '60 cm', '9 m'], '90 cm'),
          q('Which would you measure in metres?', ['the tape', 'the pencil', 'the ruler'], 'the tape'),
        ]}
      />
    )),
    s('longer', 'Which is longer?', 'TB 2A p. 83', () => <AskAbout tag="cm or m" scene="paper" intro="Scarf A is 79 cm long. Scarf B is 2 m long." visual={eq('79 cm  ?  2 m')} qs={[q('2 m is how many cm?', [200, 20, 2], 200), q('Which scarf is longer?', ['Scarf A', 'Scarf B'], 'Scarf B'), q('How much longer is Scarf B?', ['121 cm', '21 cm', '131 cm'], '121 cm')]} />, ['Change both to the same unit: 2 m = 200 cm.']),
  ]),
  section(C3, 'think', 'Which is the shortest way to finish all the jobs?', { scene: 'park', sprites: ['heart'] }, [
    s('path', 'The shortest way', 'TB 2A p. 84', () => <Routes place="pool" routes={[{ name: 'A', colour: '#e8423f', pts: [[0, 6], [0, 0], [10, 0], [10, 3]] }, { name: 'B', colour: '#3d7be0', pts: [[0, 6], [5, 6], [5, 3], [10, 3]] }, { name: 'C', colour: '#2e8a3c', pts: [[0, 6], [10, 6], [10, 3]] }]} qs={[q('Which way is the shortest?', ['A', 'B', 'C'], 'B'), q('Which way is the longest?', ['A', 'B', 'C'], 'A')]} />, ['B is 11 squares, C is 13, A is 19. Is the shortest way always the best way?']),
  ]),
  section(C3, 'learnt', 'Metres, comparing and length word problems: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A p. 85', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: '1 m = 100 cm!' }}
        cards={[
          { head: 'metre', body: 'The metre (m) is a unit of length.', visual: eq('1 m = 100 cm') },
          { head: 'compare', body: 'The windmill is 2 m taller than the cactus.', visual: eq('5 m − 3 m = 2 m') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A p. 85 · review', () => <Quiz title="review" qs={[{ prompt: 'Which is about 2 m?', visual: <Sprite name="locker" size={4} />, options: ['a gate', 'a key', 'a feather'], answer: 'a gate' }, { prompt: '45 m + 38 m = ?', visual: eq('45 m + 38 m'), options: ['83 m', '73 m', '7 m'], answer: '83 m' }, { prompt: '300 cm is …', visual: eq('300 cm'), options: ['3 m', '30 m', '300 m'], answer: '3 m' }]} />),
  ]),
]

const c3Tries: Deck[] = [
  letsTry(C3, 1, 'metres', '76', 'About how many metres?', { scene: 'class', sprites: ['locker'] },
    [s('a', 'Let’s Try 1', 'TB 2A p. 76', () => <MetreChart tall={false} items={[{ name: 'hall', m: 8, colour: '#e3f6ff' }, { name: 'go-kart', m: 2, colour: '#e8b06a' }]} qs={[q('About how long is the hall?', ['8 m', '80 m', '8 cm'], '8 m'), q('About how long is the go-kart?', ['2 m', '20 m', '2 cm'], '2 m')]} />)],
    [s('m1', 'tall things', 'more', () => <MetreChart items={[{ name: 'lighthouse', m: 9, colour: '#ffb3b3' }, { name: 'cactus', m: 2, sprite: 'cactus', colour: '#b9e08a' }]} qs={[q('About how tall is the lighthouse?', ['9 m', '90 m', '9 cm'], '9 m')]} />)]),
  letsTry(C3, 2, 'compare', '79', 'Compare the lengths', { scene: 'paper', sprites: ['tram'] },
    [s('a', 'Let’s Try 2', 'TB 2A p. 79', () => <MetreChart tall={false} items={[{ name: 'tram', m: 14, colour: '#ffb3b3' }, { name: 'canoe', m: 6, colour: '#ffd9a0' }, { name: 'kayak', m: 4, colour: '#c9e7ff' }]} qs={[q('(a) The tram is how many metres longer than the canoe?', ['8 m', '20 m', '6 m'], '8 m'), q('(b) The kayak is how many metres shorter than the tram?', ['10 m', '18 m', '4 m'], '10 m'), q('(c) Which is the longest?', ['tram', 'canoe', 'kayak'], 'tram'), q('(d) Which is the shortest?', ['tram', 'canoe', 'kayak'], 'kayak')]} />)],
    [s('m1', 'heights', 'more', () => <MetreChart items={[{ name: 'Tower A', m: 7, colour: '#ffd9a0' }, { name: 'Tower B', m: 4, colour: '#c9e7ff' }, { name: 'Tower C', m: 6, colour: '#b9e08a' }]} qs={[q('Tallest to shortest?', ['A, C, B', 'B, C, A', 'C, A, B'], 'A, C, B')]} />)]),
  letsTry(C3, 3, 'word', '81', 'Length word problems', { scene: 'paper', sprites: ['feather'] },
    [s('a', 'Let’s Try 3(a)', 'TB 2A p. 81', () => <BarProblem text="A kite string is 73 m long. It is 65 m shorter than a sailing rope. How long is the sailing rope?" model={<BarModel unit="m" rows={[{ name: 'kite string', parts: [{ v: 73 }] }, { name: 'sailing rope', parts: [{ v: 73, tone: 1 }, { v: 65, tone: 3 }] }]} />} qs={oneStep(73, 65, '+', () => 'How long is the sailing rope?', 'm')} />), s('b', 'Let’s Try 3(b)', 'TB 2A p. 82', () => <BarProblem text="Uncle Jun is 180 cm tall. He is 9 cm taller than Grandpa. How tall is Grandpa?" model={<BarModel unit="cm" rows={[{ name: 'Uncle Jun', parts: [{ v: 180 }] }, { name: 'Grandpa', parts: [{ v: '?', w: 171, tone: 1 }, { v: 9, gap: true }] }]} />} qs={oneStep(180, 9, '-', () => 'How tall is Grandpa?', 'cm')} />)],
    [s('m1', 'more', 'more', () => <BarProblem text="A slide is 4 m long. The water slide is 27 m longer. How long is the water slide?" model={<BarModel unit="m" rows={[{ name: 'playground slide', parts: [{ v: 4 }] }, { name: 'water slide', parts: [{ v: 4, tone: 1 }, { v: 27, tone: 3 }] }]} />} qs={oneStep(4, 27, '+', () => 'How long is the water slide?', 'm')} />)]),
]

// ===========================================================================
// Chapter 4: Multiplication and Division
// ===========================================================================

const c4: Deck[] = [
  section(C4, 'opener', 'At the fun fair: kites in groups, and riders on the Ferris wheel.', { scene: 'park', sprites: ['kite', 'kite', 'kite'] }, [
    s('fun', 'At the fun fair', 'TB 2A pp. 86–87', () => (
      <Story
        scene="park"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'There are *3* groups of *4* kites. 3 × 4 = *12* kites altogether!', show: <GroupsView groups={3} each={4} sprite="kite" size={1.6} /> },
          { who: 'ravi', text: '*10* people wait for the Ferris wheel. *2* people go in each cabin. 10 ÷ 2 = *5* cabins.', show: <GroupsView groups={5} each={2} sprite="ravi" size={1.6} /> },
          { who: 'jessie', text: 'What multiplication and division stories can you make?', show: row(<>{eq('? × ? = ?')}{eq('? ÷ ? = ?')}</>) },
        ]}
      />
    )),
  ], 10),
  section(C4, 'mult', 'Repeated addition or multiplication: 2 × 5 = 5 × 2.', { scene: 'park', sprites: ['ravi', 'jessie'] }, [
    s('ride', 'The go-karts', 'TB 2A p. 88', () => <EqualGroups groups={5} each={2} sprite="ravi" holder="box" groupName="go-karts" things="riders" intro="There are 5 go-karts. There are 2 riders in each go-kart." />, ['2 + 2 + 2 + 2 + 2 = 10. 5 twos = 10. 5 × 2 = 10.']),
    s('order', 'The order does not matter', 'TB 2A p. 89', () => (
      <Teach
        title="2 × 5 = 5 × 2"
        scene="sky"
        guide={{ who: 'pip', text: 'Turn the picture round: same total!' }}
        cards={[
          { head: '5 groups of 2', body: '5 × 2 = 10', visual: <GroupsView groups={5} each={2} sprite="gem" size={1} /> },
          { head: '2 groups of 5', body: '2 × 5 = 10', visual: <GroupsView groups={2} each={5} sprite="gem" size={1} /> },
          { head: '1 group of 7', body: '1 × 7 = 7 × 1 = 7', visual: <GroupsView groups={1} each={7} sprite="gem" size={1} /> },
        ]}
      />
    )),
    s('drinks', 'How many popsicles?', 'TB 2A p. 89', () => <EqualGroups groups={6} each={2} sprite="popsicle" holder="box" groupName="packs" intro="There are 6 packs of 2 popsicles." />),
    s('hats', '8 tins, 3 whistles each', 'TB 2A p. 90', () => <EqualGroups groups={8} each={3} sprite="whistle" holder="tin" groupName="tins" things="whistles" intro="There are 8 tins. Each tin has 3 whistles." />, ['3 × 8 = 8 × 3 = 24.']),
  ]),
  section(C4, 'div', 'Divide: put into equal groups. Groups of 5, or 4 equal groups?', { scene: 'class', sprites: ['ravi', 'jessie'] }, [
    s('groups5', 'Groups of 5', 'TB 2A p. 92', () => <EqualGroups groups={4} each={5} sprite="jessie" holder="row" groupName="teams" things="children" intro="20 children make teams of 5." times={false} />, ['There are 4 teams.']),
    s('benches', '4 equal groups', 'TB 2A p. 93', () => <EqualGroups groups={4} each={5} sprite="ravi" holder="row" groupName="benches" things="children" intro="20 children sit equally on 4 benches." times={false} />, ['There are 5 children on each bench. Can you put the 20 children into other equal groups?']),
  ]),
  section(C4, 'share', 'Divide to find the number in each group: 12 ÷ 3 = 4.', { scene: 'kitchen', sprites: ['kite', 'kite'] }, [
    s('kites', 'Share 12 kites into 3 groups', 'TB 2A p. 94', () => <DivStory total={12} by={3} mode="share" sprite="kite" things="kites" intro="Divide 12 kites into 3 equal groups." />, ['12 ÷ 3 = 4: twelve divided by three equals four.']),
    s('sign', 'The division sign', 'TB 2A p. 94', () => (
      <Teach
        title="12 ÷ 3 = 4"
        scene="sky"
        guide={{ who: 'bolt', text: 'We divide to find the number in each group.' }}
        cards={[
          { head: 'share', body: '12 kites in 3 equal groups', visual: <GroupsView groups={3} each={4} sprite="kite" size={1} /> },
          { head: 'say', body: 'twelve divided by three equals four', visual: eq('12 ÷ 3 = 4') },
          { head: 'check', body: '3 groups of 4 = 12', visual: eq('3 × 4 = 12') },
        ]}
      />
    )),
    s('marbles', 'Share into 4 jars', 'TB 2A p. 95', () => <DivStory total={16} by={4} mode="share" sprite="gem" holder="jar" things="gems" intro="Put 16 gems equally into 4 jars." />),
    s('pandas', 'Share between 2', 'TB 2A p. 95', () => <DivStory total={18} by={2} mode="share" sprite="panda" things="toy pandas" intro="Divide 18 toy pandas into 2 equal groups." />),
  ]),
  section(C4, 'group', 'Divide to find the number of groups: 12 ÷ 3 = 4 groups of 3.', { scene: 'kitchen', sprites: ['kite', 'kite'] }, [
    s('kites', 'Groups of 3', 'TB 2A p. 96', () => <DivStory total={12} by={3} mode="group" sprite="kite" things="kites" intro="Divide 12 kites equally into groups of 3." />, ['We divide to find the number of groups.']),
    s('children', 'Teams of 5', 'TB 2A p. 97', () => <DivStory total={10} by={5} mode="group" sprite="jessie" holder="team" things="children" intro="Divide 10 children into teams of 5." />),
    s('pairs', 'Pairs', 'TB 2A p. 97', () => <DivStory total={12} by={2} mode="group" sprite="ravi" holder="pair" things="people" intro="Put 12 people in pairs." />),
  ]),
  section(C4, 'muldiv', 'One picture, a multiplication family and a division family.', { scene: 'kitchen', sprites: ['dumpling', 'dumpling'] }, [
    s('family', 'Make the stories', 'TB 2A p. 98', () => <TimesFamily groups={8} each={2} sprite="dumpling" things="dumplings" />, ['8 packs of 2 dumplings: 2 × 8 = 16, 8 × 2 = 16, 16 ÷ 8 = 2, 16 ÷ 2 = 8.']),
    s('balls', 'Are the children correct?', 'TB 2A p. 99', () => (
      <ClaimVote
        prompt={<>There are 10 red, 10 blue and 10 yellow gems. <b>Are the children correct?</b></>}
        visual={<GroupsView groups={3} each={10} sprite="gem" size={1.1} />}
        claims={[
          { who: 'jessie', text: '30 ÷ 3 = 10', right: true },
          { who: 'ravi', text: '3 × 10 = 30', right: true },
          { who: 'bolt', text: '10 ÷ 3 = 30', right: false },
        ]}
        why="3 groups of 10 is 30, and 30 shared into 3 groups is 10. But 10 ÷ 3 is not 30."
      />
    )),
  ]),
  section(C4, 'around', 'Equal groups on menus, labels and party plans: steamers, tins, trays and tables.', { scene: 'kitchen', sprites: ['dumpling', 'pretzel'] }, [
    s('boxes', 'How many steamers?', 'TB 2A p. 100', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Big steamers hold 4 dumplings. Small steamers hold 2." visual={<SpriteRow name="dumpling" n={20} size={1.6} wrap />} qs={[q('How many big steamers for 20 dumplings?', [4, 5, 10], 5), q('How many small steamers for 20 dumplings?', [5, 10, 20], 10), q('Which needs fewer steamers?', ['the big ones', 'the small ones'], 'the big ones')]} />),
    s('tins', 'How many pretzels?', 'TB 2A p. 100', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Each tin has 5 pretzels. There are 6 tins." visual={<GroupsView groups={6} each={5} sprite="pretzel" holder="box" size={1.1} />} qs={[q('How many pretzels altogether?', [25, 30, 11], 30), q('If 2 tins are eaten, how many pretzels are left?', [20, 25, 15], 20)]} />),
    s('menu', 'The dim sum menu', 'TB 2A p. 100', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="The stall writes how many pieces come in each basket."
        visual={
          <DataBoard
            title="Rise Dim Sum"
            sub="pieces in each basket"
            head={['basket', 'pieces', 'price']}
            rows={[
              ['Prawn dumpling', '4', '$4'],
              ['Char siew bun', '3', '$3'],
              ['Egg tart', '2', '$3'],
              ['Chee cheong fun', '5', '$5'],
            ]}
            foot="baskets are not split"
          />
        }
        qs={[
          q('How many pieces are in 3 baskets of prawn dumplings?', [12, 7, 9], 12),
          q('How many pieces are in 4 baskets of egg tarts?', [8, 6, 10], 8),
          q('5 baskets of char siew bun hold how many pieces?', [15, 8, 12], 15),
          q('A family wants 20 prawn dumplings. How many baskets?', [5, 4, 6], 5),
          q('Two baskets of chee cheong fun cost …', ['$10', '$5', '$7'], '$10'),
        ]}
      />
    )),
    s('party', 'Setting the party tables', 'TB 2A p. 100', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The class is setting out tables for the party."
        visual={
          <InfoSign
            title="Class party plan"
            sub="2 Resilience"
            tone="red"
            rows={[
              { label: 'tables', value: '6' },
              { label: 'chairs at each table', value: '5' },
              { label: 'cups in each pack', value: '10' },
              { label: 'packs of cups bought', value: '3' },
            ]}
            note="one cup for each child, please"
          />
        }
        qs={[
          q('How many chairs are there altogether?', [30, 11, 25], 30),
          q('How many cups were bought?', [30, 13, 20], 30),
          q('Is there a cup for every chair?', ['yes, exactly 30 of each', 'no, too few cups'], 'yes, exactly 30 of each'),
          q('If one more table of 5 is added, how many chairs?', [35, 30, 36], 35),
          q('How many packs of cups would 35 children need?', [4, 3, 5], 4),
        ]}
      />
    ), ['35 children need 4 packs: 3 packs is only 30, and the extra 5 still need a cup.']),
  ]),
  section(C4, 'think', 'Canoe groups and uneven piles: think it through.', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('canoes', 'Canoe groups', 'TB 2A p. 101', () => <AskAbout tag="thinking aloud" scene="sea" intro="18 children go canoeing. There are 5 canoes. Each canoe takes at most 4 children." visual={<SpriteRow name="ravi" n={18} size={1.6} wrap />} qs={[q('Can every canoe have 4 children?', ['yes', 'no, only 16 fit like that'], 'no, only 16 fit like that'), q('Which way works?', ['4, 4, 4, 3, 3', '4, 4, 4, 4, 4', '5, 5, 4, 4, 0'], '4, 4, 4, 3, 3')]} />, ['There are many ways. Try 4, 4, 4, 4, 2 too.']),
    s('uneven', 'Are the children correct?', 'TB 2A p. 102', () => (
      <ClaimVote
        prompt={<>Piles of pretzels: 5, 2, 3, 3 and 2. <b>How many pretzels altogether?</b></>}
        visual={row(<><SpriteRow name="pretzel" n={5} size={1.4} /><SpriteRow name="pretzel" n={2} size={1.4} /><SpriteRow name="pretzel" n={3} size={1.4} /><SpriteRow name="pretzel" n={3} size={1.4} /><SpriteRow name="pretzel" n={2} size={1.4} /></>)}
        claims={[
          { who: 'jessie', text: 'They are not equal groups, so I add: 5 + 2 + 3 + 3 + 2 = 15.', right: true },
          { who: 'ravi', text: 'I can move them into 3 piles of 5: 3 × 5 = 15.', right: true },
        ]}
        why="Both work! Adding works for any groups. Moving them into equal groups lets us multiply."
      />
    )),
  ]),
  section(C4, 'learnt', 'Multiplication and division: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2A p. 103', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: '5 × 3 is the same as 3 × 5!' }}
        cards={[
          { head: 'multiply', body: '3 groups of 5 dumplings: 3 × 5 = 15', visual: <GroupsView groups={3} each={5} sprite="dumpling" size={0.9} /> },
          { head: 'divide', body: '15 ÷ 3 = 5 and 15 ÷ 5 = 3', visual: eq('15 ÷ 3 = 5') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2A p. 103 · review', () => <Quiz title="review" qs={[{ prompt: '4 groups of 5 = ?', visual: <GroupsView groups={4} each={5} sprite="kite" size={0.9} />, options: [9, 20, 45], answer: 20 }, { prompt: '14 ÷ 2 = ?', visual: eq('14 ÷ 2'), options: [7, 12, 16], answer: 7 }, { prompt: 'Which is the same as 6 × 2?', visual: eq('6 × 2'), options: ['2 × 6', '6 + 2', '6 ÷ 2'], answer: '2 × 6' }]} />),
  ]),
]

const c4Tries: Deck[] = [
  letsTry(C4, 1, 'mult', '91', 'Multiplication stories', { scene: 'park', sprites: ['ravi'] },
    [s('a', 'Let’s Try 1(a)', 'TB 2A p. 91', () => <EqualGroups groups={4} each={3} sprite="jessie" holder="box" groupName="swings" things="children" intro="There are 4 swings. There are 3 children on each swing." />), s('b', 'Let’s Try 1(b)', 'TB 2A p. 91', () => <EqualGroups groups={3} each={5} sprite="ravi" holder="box" groupName="canoes" things="people" intro="There are 3 canoes. There are 5 people in each canoe." />)],
    [s('m1', 'more', 'more', () => <EqualGroups groups={7} each={2} sprite="mitten" holder="box" groupName="pairs" things="mittens" />)]),
  letsTry(C4, 2, 'share', '95', 'Share equally', { scene: 'kitchen', sprites: ['gem'] },
    [s('a', 'Let’s Try 2(a)', 'TB 2A p. 95', () => <DivStory total={16} by={4} mode="share" sprite="dice" holder="tin" things="dice" intro="Put 16 dice equally into 4 tins." />), s('b', 'Let’s Try 2(b)', 'TB 2A p. 95', () => <DivStory total={18} by={2} mode="share" sprite="koala" things="toy koalas" intro="Divide 18 toy koalas into 2 equal groups." />)],
    [s('m1', 'more', 'more', () => <DivStory total={20} by={5} mode="share" sprite="acorn" holder="jar" things="acorns" intro="Share 20 acorns into 5 jars." />)]),
  letsTry(C4, 3, 'group', '97', 'Group equally', { scene: 'class', sprites: ['jessie'] },
    [s('a', 'Let’s Try 3(a)', 'TB 2A p. 97', () => <DivStory total={10} by={5} mode="group" sprite="jessie" holder="team" things="children" intro="Divide 10 children into teams of 5." />), s('b', 'Let’s Try 3(b)', 'TB 2A p. 97', () => <DivStory total={12} by={2} mode="group" sprite="ravi" holder="pair" things="people" intro="Put 12 people in pairs." />)],
    [s('m1', 'more', 'more', () => <DivStory total={15} by={3} mode="group" sprite="whistle" holder="tin" things="whistles" intro="Put 15 whistles into tins of 3." />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'p2-family', 'Multiply and divide', 'One picture, four equations.', 'muldiv', 'kitchen', ['dumpling'], () => <TimesFamily groups={4} each={5} sprite="pretzel" things="pretzels" />),
]

export const P2_DECKS_A: Deck[] = [...c1, ...c1Tries, ...c1Tools, ...c2, ...c2Tries, ...c2Tools, ...c3, ...c3Tries, ...c4, ...c4Tries, ...c4Tools]
