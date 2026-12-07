import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { opts } from './p3'
import { MixImp, PVChart, PVDiscs, sp } from './p4'
import { DecDiv, FracToDec, SeqAsk } from './p4b'
import { BrokenCalc, Chain, OpOrder, ShareWholes, ShiftChart, SignFill, words7 } from './p5'
import { DataBoard, InfoSign, Receipt } from './around'
import { FuelGauge, Meter, PackLabel, Phone, Pump, StorageBar, VideoList, WalletCart, cash } from './around5'

/**
 * Primary Mathematics Textbook 5A, chapters 1 to 3: Numbers to 10 Million,
 * Four Operations of Whole Numbers, and Fraction and Division. The book's
 * maths in the book's order, the book's numbers in the Let's Try decks; our
 * own people, places, prices and stories everywhere else.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>

/** A question whose options are the answer and some likely mistakes, shuffled. */
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

/** A number for an answer: spaced when it is big, kept exact when it is a decimal. */
const fmt = (x: number) => (Number.isInteger(x) ? sp(x) : String(Math.round(x * 1000) / 1000))

/** A calculation question; the wrong answers default to the usual slip of one zero too many or too few. */
const cq = (e: string, ans: number, ...wrong: number[]): AskQ => w(`${e} = ?`, fmt(ans), ...(wrong.length ? wrong : [ans * 10, ans % 10 === 0 ? ans / 10 : ans * 100]).map(fmt))

/** The same number with two digits swapped, a zero lost and a zero gained: the slips children make. */
function slips(n: number): string[] {
  const t = String(n)
  const out: string[] = []
  for (let i = t.length - 2; i >= 1; i--)
    if (t[i] !== t[i + 1]) {
      out.push(sp(Number(t.slice(0, i) + t[i + 1] + t[i] + t.slice(i + 2))))
      break
    }
  const z = t.indexOf('0', 1)
  out.push(z > 0 ? sp(Number(t.slice(0, z) + t.slice(z + 1))) : sp(n * 10))
  return out
}

const numQ = (n: number) => w(<>Write in numerals: <i>{words7(n)}</i></>, sp(n), ...slips(n))
const wordQ = (n: number) => {
  const t = String(n)
  const z = t.indexOf('0', 1)
  const other = z > 0 ? Number(t.slice(0, z) + t.slice(z + 1)) : n * 10
  return w(`How do we write ${sp(n)} in words?`, words7(n), words7(other), words7(Number(slips(n)[0].replace(/\s/g, ''))))
}

export const P5_CHAPTERS_A: Chapter[] = [
  chapter(1, 'Numbers to 10 Million', 'pp. 1–8', [
    ['opener', 'Chapter Opener', 'p. 1'],
    ['numbers', 'Numbers to 10 Million', 'pp. 2–6'],
    ['around', 'Mathematics Around Us', 'p. 7'],
    ['think', 'Thinking Aloud', 'p. 8'],
    ['learnt', 'What Have I Learnt?', 'p. 8'],
  ], '5A'),
  chapter(2, 'Four Operations of Whole Numbers', 'pp. 9–38', [
    ['opener', 'Chapter Opener', 'p. 9'],
    ['mul10', 'Multiplying by 10, 100 and 1000', 'pp. 10–13'],
    ['multens', 'Multiplying by Tens, Hundreds and Thousands', 'pp. 14–15'],
    ['div10', 'Dividing by 10, 100 and 1000', 'pp. 16–19'],
    ['divtens', 'Dividing by Tens, Hundreds and Thousands', 'pp. 20–21'],
    ['order', 'Order of Operations', 'pp. 22–26'],
    ['brackets', 'Order of Operations with Use of Brackets', 'pp. 27–28'],
    ['word', 'Word Problems', 'pp. 29–36'],
    ['around', 'Mathematics Around Us', 'p. 37'],
    ['think', 'Thinking Aloud', 'p. 37'],
    ['learnt', 'What Have I Learnt?', 'p. 38'],
  ], '5A'),
  chapter(3, 'Fraction and Division', 'pp. 39–48', [
    ['opener', 'Chapter Opener', 'p. 39'],
    ['fracdiv', 'Division of Whole Numbers as Fractions', 'pp. 40–43'],
    ['fracdec', 'Expressing Fractions as Decimals', 'pp. 44–46'],
    ['around', 'Mathematics Around Us', 'p. 47'],
    ['think', 'Thinking Aloud', 'p. 48'],
    ['learnt', 'What Have I Learnt?', 'p. 48'],
  ], '5A'),
]

const [C1, C2, C3] = P5_CHAPTERS_A

const P7 = [6, 5, 4, 3, 2, 1, 0]
const P6 = [5, 4, 3, 2, 1, 0]

// ===========================================================================
// Chapter 1: Numbers to 10 Million
// ===========================================================================

const VIDEOS = [
  { title: 'Fractions in 5 minutes', by: 'Maths with Mei', views: 1_284_503, ago: '2 years ago', hue: 20, mins: '5:12' },
  { title: 'Our school band plays at the Esplanade', by: 'Nutmeg Rise Primary', views: 721_346, ago: '8 months ago', hue: 200, mins: '7:48' },
  { title: 'How to fold a paper crane', by: 'Paper Pals', views: 3_964_127, ago: '4 years ago', hue: 120, mins: '3:05' },
  { title: 'Kueh lapis, layer by layer', by: 'Aunty Rosnah Cooks', views: 2_360_500, ago: '1 year ago', hue: 320, mins: '11:30' },
]

const c1: Deck[] = [
  section(C1, 'opener', 'A video app shows how many people watched each video: some have millions of views. How do we read numbers this big?', { scene: 'class', sprites: ['star', 'trophy'] }, [
    s('views', 'How many views?', 'TB 5A p. 1', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Our school band’s video has *721 346* views!', show: <Phone app="ClipTube" sub="trending in your area" tone="#e8423f">{<VideoList items={VIDEOS.slice(0, 2)} />}</Phone> },
          { who: 'ravi', text: 'That is seven hundred and twenty-one *thousand*. But the paper crane video has *3 964 127*. That has *seven* digits!', show: <PVChart n={3964127} places={P7} /> },
          { who: 'jessie', text: 'The 3 is in a new place: the *millions* place. Three million, nine hundred and sixty-four thousand, one hundred and twenty-seven.', show: eq('3 964 127') },
          { who: 'ravi', text: 'Which video has the most views? Let’s learn to read, write and compare numbers up to *10 million*.', show: <Phone app="ClipTube" sub="most watched" tone="#e8423f">{<VideoList items={VIDEOS} />}</Phone> },
        ]}
      />
    ), ['Ask: where have you seen numbers in the millions? Video views, the population of a country, the price of a house, the number of trees in a park.']),
    s('which', 'Which has the most?', 'TB 5A p. 1', () => (
      <AskAbout
        tag="numbers around us"
        scene="class"
        intro="Read the views on each video."
        visual={<Phone app="ClipTube" sub="most watched" tone="#e8423f">{<VideoList items={VIDEOS} />}</Phone>}
        qs={[
          w('Which video has the most views?', 'How to fold a paper crane', 'Kueh lapis, layer by layer', 'Fractions in 5 minutes'),
          w('Which video has the fewest views?', 'Our school band plays at the Esplanade', 'Fractions in 5 minutes', 'Kueh lapis, layer by layer'),
          w('How many digits are there in 2 360 500?', 7, 6, 8),
          w('Which number is more than 1 million?', '1 284 503', '721 346', '999 999'),
        ]}
      />
    )),
  ], 10),
  section(C1, 'numbers', 'Count in hundred thousands and millions, read and write numbers to 10 million, and say what each digit is worth.', { scene: 'paper', sprites: ['coin', 'gem'] }, [
    s('recap', 'Recap: 5-digit numbers', 'TB 5A p. 2', () => (
      <AskAbout tag="recap" scene="paper" intro="The number discs show a number." visual={<PVDiscs n={53462} places={[4, 3, 2, 1, 0]} size={0.75} />} qs={[w('What is the number?', '53 462', '5 3462', '35 462'), w('Which digit is in the thousands place?', 3, 5, 4), w('What is the value of the digit 5?', '50 000', '5000', '5'), w('How do we read it?', 'fifty-three thousand, four hundred and sixty-two', 'five thousand, three hundred and forty-six', 'fifty-three thousand and four hundred')]} />
    ), ['Recap from P4: ten thousands, thousands, hundreds, tens and ones. 10 ten thousands make 1 hundred thousand.']),
    s('hth', 'Hundred thousands', 'TB 5A pp. 2–3', () => (
      <Teach
        title="10 ten thousands = 1 hundred thousand"
        scene="sky"
        guide={{ who: 'pip', text: 'Ten of one disc always make one of the next!' }}
        cards={[
          { head: 'count in ten thousands', body: '10 000, 20 000, … 90 000, 100 000. Ten ten thousands make one hundred thousand.', visual: eq('10 × 10 000 = 100 000') },
          { head: 'a 6-digit number', body: '7 hundred thousands, 2 ten thousands, 1 thousand, 3 hundreds, 4 tens, 6 ones.', visual: <PVDiscs n={721346} places={P6} size={0.55} /> },
          { head: 'in the chart', body: 'The digit 7 is in the hundred thousands place. Its value is 700 000.', visual: <PVChart n={721346} places={P6} highlight={5} /> },
          { head: 'in words', body: 'seven hundred and twenty-one thousand, three hundred and forty-six', visual: eq('721 346') },
        ]}
      />
    )),
    s('721', 'The band’s video', 'TB 5A p. 3', () => (
      <AskAbout
        tag="place value"
        scene="paper"
        intro="The band’s video has 721 346 views."
        visual={<PVChart n={721346} places={P6} />}
        qs={[
          w('Which digit is in the hundred thousands place?', 7, 2, 1),
          w('What is the value of the digit 2?', '20 000', '2000', '200 000'),
          w('700 000 + 20 000 + 1000 + 300 + ? + 6 = 721 346', 40, 4, 400),
          w('What is 10 more views than 721 346?', '721 356', '721 446', '731 346'),
          w('What is 100 000 more views?', '821 346', '731 346', '722 346'),
        ]}
      />
    )),
    s('tomillion', 'Count to 1 million', 'TB 5A p. 4', () => <SeqAsk tag="count in hundred thousands" intro="Count on in hundred thousands." items={[{ seq: ['100 000', '200 000', '300 000', '400 000', '500 000', '600 000'], blank: 4, wrong: ['410 000', '5 000 000'] }, { seq: ['700 000', '800 000', '900 000', '1 000 000'], blank: 3, wrong: ['100 000 000', '910 000'], rule: '10 hundred thousands make 1 million' }]} />),
    s('million', 'One million', 'TB 5A p. 4', () => (
      <Teach
        title="One million"
        scene="space"
        guide={{ who: 'bolt', text: 'A million has 7 digits: a 1 and six zeros.' }}
        cards={[
          { head: '10 hundred thousands', body: '10 hundred thousands = 1000 thousands = 1 000 000. We read it as one million.', visual: eq('10 × 100 000 = 1 000 000') },
          { head: '7 digits', body: 'The gaps between the hundreds and thousands, and between the hundred thousands and millions, help us read it.', visual: <PVChart n={1000000} places={P7} highlight={6} /> },
          { head: 'how big is a million?', body: 'If you counted one number every second without stopping, a million would take you more than 11 days!', visual: eq('1 000 000 s ≈ 11½ days') },
          { head: 'a 7-digit number', body: 'three million, nine hundred and sixty-four thousand, one hundred and twenty-seven', visual: <PVChart n={3964127} places={P7} /> },
        ]}
      />
    ), ['Ask: a million seconds is about 11½ days. How long would a million minutes be? (Nearly 2 years!)']),
    s('crane', 'The paper crane video', 'TB 5A p. 5', () => (
      <AskAbout
        tag="place value"
        scene="paper"
        intro="The paper crane video has 3 964 127 views."
        visual={<PVChart n={3964127} places={P7} />}
        qs={[
          w('Which digit is in the millions place?', 3, 9, 6),
          w('What is the value of the digit 9?', '900 000', '90 000', '9 000 000'),
          w('In which place is the digit 6?', 'ten thousands', 'thousands', 'hundred thousands'),
          w('3 000 000 + 900 000 + 60 000 + 4000 + 100 + 20 + 7 = ?', '3 964 127', '3 694 127', '396 4127'),
          w('How many more views to reach 4 000 000?', '35 873', '36 873', '1 035 873'),
        ]}
      />
    )),
    s('tenmillion', 'Count to 10 million', 'TB 5A p. 5', () => <SeqAsk tag="count in millions" intro="Count on in millions." items={[{ seq: ['1 000 000', '2 000 000', '3 000 000', '4 000 000', '5 000 000', '6 000 000'], blank: 3, wrong: ['400 000', '3 100 000'] }, { seq: ['7 000 000', '8 000 000', '9 000 000', '10 000 000'], blank: 3, wrong: ['1 000 000 000', '9 100 000'], rule: '10 millions make 10 million: an 8-digit number' }]} />),
    s('tenm', 'Ten million', 'TB 5A p. 5', () => (
      <AskAbout
        tag="ten million"
        scene="space"
        intro="Ten million in a place-value chart."
        visual={<PVChart n={10000000} places={[7, 6, 5, 4, 3, 2, 1, 0]} highlight={7} />}
        qs={[w('How many digits are in 10 million?', 8, 7, 10), w('How many millions make 10 million?', 10, 100, 1000), w('Which is the greatest?', '10 000 000', '9 999 999', '1 000 000'), w('What is 1 less than 10 000 000?', '9 999 999', '999 999', '9 999 990')]}
      />
    )),
    s('discs', 'Number discs to numerals', 'TB 5A p. 6', () => (
      <AskAbout tag="numbers to 10 million" scene="paper" intro="The discs show a number." visual={<PVDiscs n={4057132} places={P7} size={0.48} />} qs={[w('What is the number?', '4 057 132', '4 571 320', '457 132'), w('Which place has no discs?', 'hundred thousands', 'ten thousands', 'tens'), w('What is the value of the digit 5?', '50 000', '5000', '500 000'), wordQ(4057132)]} />
    ), ['An empty column needs a 0 so every other digit stays in its place.']),
    s('write', 'Words and numerals', 'TB 5A p. 6', () => <AskAbout tag="words and numerals" scene="paper" intro="Watch for the zeros." visual={eq('M · HTh TTh Th · H T O')} qs={[numQ(5100207), numQ(9230364), wordQ(2360500), wordQ(1503080), numQ(8703100)]} />),
    s('value', 'What is the digit worth?', 'TB 5A p. 6 · more', () => (
      <AskAbout
        tag="value of a digit"
        scene="paper"
        intro="The same digit is worth different amounts in different places."
        visual={<PVChart n={7770770} places={P7} />}
        qs={[
          w('In 7 770 770, what is the value of the 7 in the millions place?', '7 000 000', '700 000', '7000'),
          w('What is the value of the 7 in the ten thousands place?', '70 000', '7000', '700 000'),
          w('The 7 in the hundred thousands place is how many times the 7 in the ten thousands place?', 10, 100, 1000),
          w('What is the value of the last 7?', 70, 7, 700),
        ]}
      />
    )),
  ], 25),
  section(C1, 'around', 'Big numbers live on video apps, property listings, tree-planting boards and visitor counts.', { scene: 'park', sprites: ['tree', 'star'] }, [
    s('trees', 'A million trees', 'TB 5A p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="A town council put up this board at the park."
        visual={row(
          <>
            <InfoSign
              title="Plant a Million: Riverside"
              sub="community tree-planting drive · 2020 to 2030"
              rows={[
                { label: 'target', value: '1 000 000 trees' },
                { label: 'planted so far', value: '638 215 trees' },
                { label: 'planted this year', value: '84 560 trees' },
                { label: 'volunteers', value: '12 407' },
              ]}
              note="updated on the first day of every month"
            />
            <Meter pct={64} label="progress" />
          </>
        )}
        qs={[
          w('How many trees have been planted so far?', 'six hundred and thirty-eight thousand, two hundred and fifteen', 'six million, three hundred and eighty-two thousand and fifteen', 'sixty-three thousand, eight hundred and twenty-one'),
          w('About how many hundred thousand trees is that?', 'about 600 000', 'about 700 000', 'about 6 000 000'),
          w('How many more trees are needed to reach the target?', '361 785', '362 785', '438 215'),
          w('What is the value of the digit 3 in 638 215?', '30 000', '3000', '300 000'),
          w('How many trees had been planted before this year?', '553 655', '722 775', '554 655'),
        ]}
      />
    ), ['Why would a town plant trees? Shade, cleaner air, cooler streets, homes for birds.']),
    s('flats', 'Flats for sale', 'TB 5A p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="A property agent’s window shows these prices."
        visual={
          <DataBoard
            title="Riverside Realty · homes for sale"
            sub="prices in dollars"
            head={['home', 'size', 'price']}
            rows={[
              ['3-room flat, Mango Road', '68 m²', '$468 000'],
              ['4-room flat, Pandan Park', '92 m²', '$712 500'],
              ['5-room flat, Hill Garden', '112 m²', '$1 085 000'],
              ['terrace house, Jasmine Close', '220 m²', '$3 650 000'],
              ['bungalow, Orchid Rise', '480 m²', '$9 280 000'],
            ]}
            foot="viewing by appointment · prices before fees"
          />
        }
        qs={[
          w('Which home costs more than 1 million dollars but less than 2 million?', '5-room flat, Hill Garden', '4-room flat, Pandan Park', 'terrace house, Jasmine Close'),
          w('How do we read the price of the bungalow?', 'nine million, two hundred and eighty thousand dollars', 'nine hundred and twenty-eight thousand dollars', 'ninety-two million, eight hundred thousand dollars'),
          w('In $3 650 000, what is the digit 6 worth?', '$600 000', '$60 000', '$6 000 000'),
          w('Arrange the three flats from the cheapest. Which comes second?', 'the 4-room flat', 'the 3-room flat', 'the 5-room flat'),
          w('Which price has a 0 in the hundred thousands place?', '$1 085 000', '$712 500', '$468 000'),
        ]}
      />
    )),
    s('visitors', 'Visitors to the gardens', 'TB 5A p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="The gardens count every visitor at the gates."
        visual={
          <DataBoard
            title="Visitors to Riverside Gardens"
            sub="counted at the three gates"
            head={['year', 'visitors']}
            rows={[
              ['2021', '2 845 130'],
              ['2022', '4 120 906'],
              ['2023', '4 609 278'],
              ['2024', '4 690 512'],
            ]}
            foot="the gardens reopened fully in 2022"
          />
        }
        qs={[
          w('In which year were there the fewest visitors?', '2021', '2022', '2024'),
          w('Which two years had numbers close to each other?', '2023 and 2024', '2021 and 2022', '2022 and 2024'),
          w('In 4 690 512, which digit is in the hundred thousands place?', 6, 9, 4),
          w('Which number has a 0 in the ten thousands place?', '4 609 278', '4 690 512', '4 120 906'),
          w('About how many million visitors came in 2022?', 'about 4 million', 'about 41 million', 'about 400 000'),
        ]}
      />
    )),
    s('channel', 'A channel’s numbers', 'TB 5A p. 7', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="A cooking channel’s page."
        visual={row(
          <>
            <Phone app="Aunty Rosnah Cooks" sub="channel · 1.2 million subscribers" tone="#a03fc0">
              <VideoList items={[VIDEOS[3], { title: 'Curry puffs for beginners', by: 'Aunty Rosnah Cooks', views: 5_046_900, ago: '3 years ago', hue: 40, mins: '9:02' }, { title: 'Ondeh-ondeh party', by: 'Aunty Rosnah Cooks', views: 980_015, ago: '5 months ago', hue: 140, mins: '6:44' }]} />
            </Phone>
          </>
        )}
        qs={[
          w('Which video passed 5 million views?', 'Curry puffs for beginners', 'Kueh lapis, layer by layer', 'Ondeh-ondeh party'),
          w('How many more views does the ondeh-ondeh video need to reach 1 million?', '19 985', '20 985', '19 015'),
          w('What is 5 046 900 in words?', 'five million, forty-six thousand and nine hundred', 'five million, four hundred and sixty thousand and nine hundred', 'fifty million, forty-six thousand and nine hundred'),
          w('1.2 million subscribers is the same as …', '1 200 000', '120 000', '12 000 000'),
        ]}
      />
    ), ['Video sites often write 1.2M for 1 200 000. We will learn more about decimals of a million later.']),
  ]),
  section(C1, 'think', 'A calculator with stickers on some keys: can you still make the number?', { scene: 'class', sprites: ['dice'] }, [
    s('calc1', 'The broken calculator', 'TB 5A p. 8', () => <BrokenCalc targets={[10864, 62558]} broken={['1', '2', '7', '9']} />, ['One way: 4864 + 6000 = 10 864. Another: 5864 + 5000. For 62 558: 4000 + 58 558, or 66 558 − 4000.']),
    s('vote', 'Who is right?', 'TB 5A p. 8', () => <ClaimVote prompt={<>How do we write <b>four million, fifty thousand and three hundred</b>?</>} visual={<PVChart n={4050300} places={P7} />} claims={[{ who: 'pip', text: '4 50 300', right: false }, { who: 'jessie', text: '4 050 300', right: true }]} why="There are no hundred thousands, so a 0 holds that place: 4 050 300 has 7 digits." />),
  ]),
  section(C1, 'learnt', 'Numbers to 10 million: place value, reading and writing.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A p. 8', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'ravi', text: 'Read in groups of three from the left.' }}
        cards={[
          { head: '10 hundred thousands = 1 million', body: '1 000 000 has 7 digits.', visual: eq('1 000 000') },
          { head: 'the place-value chart', body: 'millions, hundred thousands, ten thousands, thousands, hundreds, tens, ones', visual: <PVChart n={4673258} places={P7} /> },
          { head: 'in words', body: 'four million, six hundred and seventy-three thousand, two hundred and fifty-eight', visual: eq('4 673 258') },
          { head: 'ten million', body: '10 millions = 10 000 000, an 8-digit number.', visual: eq('10 000 000') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 8 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'What is the value of the digit 6 in 4 673 258?', visual: <PVChart n={4673258} places={P7} highlight={5} />, options: ['600 000', '60 000', '6 000 000'], answer: '600 000' },
          { prompt: 'Which is seven million and seventy thousand?', visual: eq('7 · · · · · ·'), options: ['7 070 000', '7 700 000', '7 007 000'], answer: '7 070 000' },
          { prompt: 'What comes next? 6 400 000, 6 500 000, 6 600 000, …', visual: eq('+ 100 000'), options: ['6 700 000', '7 600 000', '6 610 000'], answer: '6 700 000' },
          { prompt: 'Which is the greatest?', visual: eq('?'), options: ['2 001 000', '2 000 999', '1 999 999'], answer: '2 001 000' },
        ]}
      />
    )),
  ]),
]

const c1Tries: Deck[] = [
  letsTry(C1, 1, 'numbers', '3', 'Numerals and words', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1(a)', 'TB 5A p. 3', () => <AskAbout tag="numerals" scene="paper" intro="Write in numerals." visual={<PVChart n={314967} places={P6} blank={P6} />} qs={[numQ(314967), numQ(822504)]} />), s('b', 'Let’s Try 1(b)', 'TB 5A p. 3', () => <AskAbout tag="words" scene="paper" intro="Write in words." visual={<PVChart n={750040} places={P6} />} qs={[wordQ(750040), wordQ(645279)]} />)],
    [s('m1', 'mixed', 'more', () => <AskAbout tag="numerals and words" scene="paper" intro="Watch the zeros." visual={eq('HTh TTh Th · H T O')} qs={[numQ(906050), wordQ(480302), numQ(110011), wordQ(999999)]} />)]),
  letsTry(C1, 2, 'numbers', '6', 'Numbers to 10 million', { scene: 'paper', sprites: ['gem'] },
    [
      s('a', 'Let’s Try 2(a)', 'TB 5A p. 6', () => <AskAbout tag="number discs" scene="paper" intro="What number do the discs show?" visual={<PVDiscs n={4057132} places={P7} size={0.48} />} qs={[w('What is the number?', '4 057 132', '4 571 320', '4 507 132')]} />),
      s('b', 'Let’s Try 2(b)', 'TB 5A p. 6', () => <AskAbout tag="numerals" scene="paper" intro="Write in numerals." visual={<PVChart n={5100207} places={P7} blank={P7} />} qs={[numQ(5100207), numQ(9230364), numQ(8703100)]} />),
      s('c', 'Let’s Try 2(c)', 'TB 5A p. 6', () => <AskAbout tag="words" scene="paper" intro="Write in words." visual={<PVChart n={3491724} places={P7} />} qs={[wordQ(2360500), wordQ(3491724), wordQ(1503080)]} />),
    ],
    [s('m1', 'values', 'more', () => <AskAbout tag="value of a digit" scene="paper" intro="Look at 8 216 435." visual={<PVChart n={8216435} places={P7} />} qs={[w('What is the value of the 8?', '8 000 000', '800 000', '80 000'), w('Which digit is in the ten thousands place?', 1, 2, 6), w('What is 8 216 435 + 100 000?', '8 316 435', '8 226 435', '9 216 435'), numQ(6004020)]} />)]),
]

const c1Tools: Deck[] = [
  tool(C1, 'p5-brokencalc', 'Broken calculator', 'Make a number when some keys do not work.', 'think', 'paper', ['dice'], () => <BrokenCalc targets={[10864, 62558, 250000, 1000000]} broken={['1', '2', '7', '9']} />),
]

// ===========================================================================
// Chapter 2: Four Operations of Whole Numbers
// ===========================================================================

const c2: Deck[] = [
  section(C2, 'opener', 'Three mangoes and two watermelons in an e-wallet cart: is there enough money? Working out a total needs the right order.', { scene: 'market', sprites: ['mango', 'melon'] }, [
    s('cart', 'Enough to pay?', 'TB 5A p. 9', () => (
      <Story
        scene="market"
        cast={[{ who: 'ravi', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'ravi', text: 'I want *3 mangoes* at $2 each and *2 watermelons* at $6 each. My wallet has *$20*.', show: <Phone app="FreshMart" sub="e-wallet checkout" tone="#2f8a42">{<WalletCart balance={20} shop="Fruit stall #01-14" items={[{ name: 'mango', qty: 3, each: 2 }, { name: 'watermelon', qty: 2, each: 6 }]} />}</Phone> },
          { who: 'jessie', text: 'Mangoes: 3 × $2 = $6. Watermelons: 2 × $6 = $12. Altogether *$18*.', show: eq('3 × 2 + 2 × 6 = 6 + 12 = 18') },
          { who: 'ravi', text: 'But if I go from left to right I get 3 × 2 = 6, + 2 = 8, × 6 = 48. That is wrong!', show: eq('3 × 2 + 2 × 6 ≠ 48') },
          { who: 'jessie', text: 'So there are *rules* for which part to work out first. We will learn them in this chapter, with multiplying and dividing by 10, 100 and 1000.', show: eq('× and ÷ before + and −') },
        ]}
      />
    ), ['Ask: what would you buy with the $2 left?']),
  ], 10),
  section(C2, 'mul10', 'Multiply by 10, 100 and 1000: the product is 10, 100 or 1000 times as much, and the digits move.', { scene: 'paper', sprites: ['coin'] }, [
    s('recap', 'Recap', 'TB 5A p. 10', () => <AskAbout tag="recap" scene="paper" intro="Multiply and divide." visual={eq('23 × 3 · 356 × 5 · 91 ÷ 7')} qs={[cq('23 × 3', 69, 66, 96), cq('356 × 5', 1780, 1580, 1750), cq('2247 × 3', 6741, 6721, 6641), cq('91 ÷ 7', 13, 12, 17)]} />),
    s('ones', '1 × 10, 3 × 10', 'TB 5A p. 11', () => (
      <Teach
        title="Multiplying by 10, 100 and 1000"
        scene="sky"
        guide={{ who: 'bolt', text: 'Since 1 × 10 = 10, 3 × 10 is 3 tens: 30.' }}
        cards={[
          { head: '× 10', body: '3 ones become 3 tens.', visual: <Chain start="3" steps={[['× 10', '30']]} /> },
          { head: '× 100', body: '3 ones become 3 hundreds.', visual: <Chain start="3" steps={[['× 100', '300']]} /> },
          { head: '× 1000', body: '3 ones become 3 thousands.', visual: <Chain start="3" steps={[['× 1000', '3000']]} /> },
          { head: 'bigger numbers too', body: '12 × 10 = 120, 12 × 100 = 1200, 12 × 1000 = 12 000.', visual: <Chain start="245" steps={[['× 10', '2450'], ['× 10', '24 500'], ['× 10', '245 000']]} /> },
        ]}
      />
    )),
    s('shift', 'Watch the digits move', 'TB 5A p. 12', () => <ShiftChart start="245" presets={['3', '12', '245', '4992', '27']} intro={<>Multiply 245 by 10, then by 100, then by 1000. Where do the digits go?</>} />, ['Each digit moves 1, 2 or 3 places to the left. The empty places are filled with zeros.']),
    s('pattern', 'What is the pattern?', 'TB 5A p. 13', () => (
      <AskAbout
        tag="math talk"
        scene="paper"
        intro="3 × 10 = 30 · 3 × 100 = 300 · 3 × 1000 = 3000 · 245 × 1000 = 245 000"
        visual={<PVChart n={245000} places={P6} />}
        qs={[
          w('When we multiply a whole number by 100, we …', 'put 2 zeros at the end', 'put 1 zero at the end', 'take 2 zeros away'),
          w('The product of 12 × 1000 is how many times 12?', 1000, 100, 10),
          w('3 × 1000 is the same as …', '3 × 10 × 10 × 10', '3 × 10 × 3', '3 + 1000'),
          w('Which is NOT the same as 48 × 100?', '48 × 10 + 10', '48 × 10 × 10', '480 × 10'),
        ]}
      />
    ), ['Kai’s rule: 3 × 100 is the same as 3 × 10 × 10. Jessie’s: 3 × 1000 is the same as 3 × 10 × 10 × 10. Ask for other ways: 30 × 100, 300 × 10.']),
    s('vote', 'Who is right?', 'TB 5A p. 13', () => <ClaimVote prompt={<>What is <b>3000 × 1000</b>?</>} visual={eq('3000 × 1000')} claims={[{ who: 'pip', text: 'Put 3 zeros on the end: 3 000 000.', right: true }, { who: 'bolt', text: '3000 has zeros already, so it stays 3000.', right: false }]} why="Every digit moves 3 places to the left: 3 thousands × 1000 = 3 millions = 3 000 000." />),
  ]),
  section(C2, 'multens', 'Multiply by 20, 600 or 8000: split them into a 1-digit number times 10, 100 or 1000.', { scene: 'paper', sprites: ['star'] }, [
    s('split', 'Split the tens', 'TB 5A p. 14', () => (
      <Teach
        title="Multiplying by tens, hundreds and thousands"
        scene="sky"
        guide={{ who: 'jessie', text: '20 is the same as 2 × 10.' }}
        cards={[
          { head: '43 × 20', body: '= 43 × 2 × 10 = 86 × 10 = 860', visual: <Chain start="43" steps={[['× 2', '86'], ['× 10', '860']]} /> },
          { head: '134 × 60', body: '= 134 × 6 × 10 = 804 × 10 = 8040. Or 134 × 10 × 6 = 1340 × 6.', visual: <Chain start="134" steps={[['× 6', '804'], ['× 10', '8040']]} /> },
          { head: '68 × 400', body: '= 68 × 4 × 100 = 272 × 100 = 27 200', visual: <Chain start="68" steps={[['× 4', '272'], ['× 100', '27 200']]} /> },
          { head: '26 × 8000', body: '= 26 × 8 × 1000 = 208 × 1000 = 208 000', visual: <Chain start="26" steps={[['× 8', '208'], ['× 1000', '208 000']]} /> },
        ]}
      />
    )),
    s('try', 'Find the product', 'TB 5A pp. 14–15', () => <AskAbout tag="multiply by tens" scene="paper" intro="Split, multiply, then put on the zeros." visual={<Chain start="314" steps={[['× 6', '1884'], ['× 100', '188 400']]} />} qs={[cq('314 × 600', 188400, 18840, 1884000), cq('3000 × 53', 159000, 15900, 1590000), cq('134 × 60', 8040, 804, 80400), cq('45 × 70', 3150, 315, 2850)]} />),
    s('story', 'The school fun fair', 'TB 5A p. 15 · more', () => (
      <AskAbout
        tag="multiply by tens"
        scene="market"
        intro="The fun fair committee orders supplies."
        visual={<Receipt shop="Party Wholesale Pte Ltd" addr="Blk 21 Kallang Way · invoice 2087" lines={[{ qty: 40, item: 'packs of balloons', each: '$12', amount: '?' }, { qty: 300, item: 'paper cups (packs)', each: '$3', amount: '?' }]} note="free delivery for orders above $1000" />}
        qs={[w('How much are 40 packs of balloons at $12?', '$480', '$48', '$4800'), w('How much are 300 packs of cups at $3?', '$900', '$90', '$9000'), w('Do they get free delivery?', 'Yes: $480 + $900 = $1380', 'No, it is under $1000', 'Yes, it is $9480'), w('60 classes each get 25 balloons. How many balloons?', '1500', '150', '15 000')]}
      />
    )),
  ]),
  section(C2, 'div10', 'Divide by 10, 100 and 1000: the quotient is 10, 100 or 1000 times smaller, and the digits move right.', { scene: 'paper', sprites: ['gem'] }, [
    s('teach', 'Dividing by 10, 100 and 1000', 'TB 5A pp. 16–17', () => (
      <Teach
        title="Dividing by 10, 100 and 1000"
        scene="sky"
        guide={{ who: 'pip', text: 'Check with multiplying: 200 × 10 = 2000.' }}
        cards={[
          { head: '÷ 10', body: '2000 ÷ 10 = 200. One zero comes off.', visual: <Chain start="2000" steps={[['÷ 10', '200']]} /> },
          { head: '÷ 100', body: '2000 ÷ 100 = 20. Two zeros come off.', visual: <Chain start="2000" steps={[['÷ 100', '20']]} /> },
          { head: '÷ 1000', body: '2000 ÷ 1000 = 2. Three zeros come off.', visual: <Chain start="2000" steps={[['÷ 1000', '2']]} /> },
          { head: '32 000', body: '÷ 10 = 3200 · ÷ 100 = 320 · ÷ 1000 = 32', visual: <Chain start="32 000" steps={[['÷ 10', '3200'], ['÷ 10', '320'], ['÷ 10', '32']]} /> },
        ]}
      />
    )),
    s('shift', 'Watch the digits move back', 'TB 5A p. 18', () => <ShiftChart start="32 000" presets={['2000', '32 000', '590 000', '142 000', '5900']} intro={<>Divide 32 000 by 10, by 100 and by 1000. Which way do the digits go?</>} />),
    s('quot', 'What are the quotients?', 'TB 5A p. 18', () => <AskAbout tag="divide by 10, 100, 1000" scene="paper" intro="Find each quotient." visual={eq('590 ÷ 10 · 5900 ÷ 100 · 59 000 ÷ 1000')} qs={[cq('590 ÷ 10', 59, 5900, 590), cq('5900 ÷ 100', 59, 590, 5), cq('59 000 ÷ 1000', 59, 590, 5900), w('Why are all three answers 59?', 'Each number has been divided by its own number of zeros', 'They are all the same number', 'Dividing does not change a number')]} />),
    s('vote', 'Three ways', 'TB 5A p. 19', () => (
      <AskAbout
        tag="math talk"
        scene="class"
        intro="Three children divide 580 000 by 1000 in different ways."
        visual={
          <div style={{ display: 'grid', gap: '0.3em' }}>
            {eq('Pip: 580 000 ÷ 10 ÷ 10 ÷ 10')}
            {eq('Jessie: 580 000 ÷ 100 ÷ 10')}
            {eq('Kai: 580 000 ÷ 10 ÷ 100')}
          </div>
        }
        qs={[w('Whose way is correct?', 'all three', 'only Pip', 'only Jessie'), w('What is 580 000 ÷ 1000?', 580, 5800, 58), w('Why do they all work?', 'Each one divides by 1000 in total', 'Order never matters in maths', 'They all start with 580 000')]}
      />
    )),
  ]),
  section(C2, 'divtens', 'Divide by 20, 600 or 3000: divide by 10, 100 or 1000 first, then by the 1-digit number.', { scene: 'paper', sprites: ['gem'] }, [
    s('teach', 'Dividing by tens, hundreds and thousands', 'TB 5A pp. 20–21', () => (
      <Teach
        title="Divide by tens, hundreds and thousands"
        scene="sky"
        guide={{ who: 'ravi', text: '60 = 6 tens. Divide by 10, then by 6.' }}
        cards={[
          { head: '60 ÷ 20', body: '= 60 ÷ 10 ÷ 2 = 6 ÷ 2 = 3', visual: <Chain start="60" steps={[['÷ 10', '6'], ['÷ 2', '3']]} /> },
          { head: '540 ÷ 60', body: '= 540 ÷ 10 ÷ 6 = 54 ÷ 6 = 9. Or ÷ 6 first: 90, then ÷ 10.', visual: <Chain start="540" steps={[['÷ 10', '54'], ['÷ 6', '9']]} /> },
          { head: '4800 ÷ 600', body: '= 4800 ÷ 100 ÷ 6 = 48 ÷ 6 = 8', visual: <Chain start="4800" steps={[['÷ 100', '48'], ['÷ 6', '8']]} /> },
          { head: '21 000 ÷ 3000', body: '= 21 000 ÷ 1000 ÷ 3 = 21 ÷ 3 = 7', visual: <Chain start="21 000" steps={[['÷ 1000', '21'], ['÷ 3', '7']]} /> },
        ]}
      />
    )),
    s('try', 'Divide', 'TB 5A p. 21', () => <AskAbout tag="divide by tens" scene="paper" intro="Take off the zeros first, then divide." visual={<Chain start="77 000" steps={[['÷ 100', '770'], ['÷ 7', '110']]} />} qs={[cq('2400 ÷ 80', 30, 300, 3), cq('77 000 ÷ 700', 110, 11, 1100), cq('36 000 ÷ 400', 90, 9, 900), cq('4500 ÷ 50', 90, 9, 900)]} />),
    s('story', 'Packing the donations', 'TB 5A p. 21 · more', () => <BarProblem scene="market" text="A food bank receives 4800 cans. It packs them into boxes of 40 cans. How many boxes?" model={<BarModel rows={[{ name: 'all the cans', parts: [{ v: 40, w: 4 }, { v: 40, w: 4 }, { v: '…', w: 8 }, { v: 40, w: 4 }] }]} total={{ v: '4800 cans' }} />} qs={[w('Which division do we need?', '4800 ÷ 40', '4800 × 40', '40 ÷ 4800'), w('4800 ÷ 40 = 4800 ÷ 10 ÷ 4 = 480 ÷ 4 = ?', 120, 12, 1200), w('How many boxes of 40 cans?', 120, 12, 192)]} />),
  ]),
  section(C2, 'order', 'Several operations in one line: × and ÷ first, from left to right; then + and −, from left to right.', { scene: 'paper', sprites: ['marble', 'apple'] }, [
    s('marbles', 'Left to right', 'TB 5A pp. 22–23', () => (
      <Story
        scene="class"
        cast={[{ who: 'pip', x: 14 }, { who: 'bolt', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'I had *10* marbles. I bought *3* more and gave away *6*.', show: eq('10 + 3 − 6') },
          { who: 'bolt', text: 'With only + and −, we work *from left to right*: 10 + 3 = 13, then 13 − 6 = *7*.', show: eq('10 + 3 − 6 = 13 − 6 = 7') },
          { who: 'pip', text: 'A stall had *50* papayas, sold *20*, then got *15* more: 50 − 20 + 15.', show: eq('50 − 20 + 15 = 30 + 15 = 45') },
          { who: 'bolt', text: 'If we added first we would get 50 − 35 = 15. That is wrong! *Left to right*.', show: eq('16 − 12 + 45 − 21 = 4 + 45 − 21 = 28') },
        ]}
      />
    )),
    s('lr', 'Add and subtract', 'TB 5A p. 23', () => <OpOrder items={['25 + 32 − 17', '16 − 12 + 45 − 21', '92 − 45 + 66 − 20']} />, ['Underline the operation you work on first, then rewrite the line.']),
    s('muldiv', 'Multiply and divide', 'TB 5A pp. 24–25', () => (
      <Teach
        title="Only × and ÷? Left to right."
        scene="sky"
        guide={{ who: 'jessie', text: 'Underline the one you do first.' }}
        cards={[
          { head: 'packed then sold', body: '12 papayas in 3 boxes; 2 boxes sold: 12 ÷ 3 × 2 = 4 × 2 = 8', visual: eq('12 ÷ 3 × 2 = 8') },
          { head: 'bags into boxes', body: '5 bags of 6 oranges into 3 boxes: 5 × 6 ÷ 3 = 30 ÷ 3 = 10', visual: eq('5 × 6 ÷ 3 = 10') },
          { head: 'not right to left!', body: '24 ÷ 8 × 2 = 3 × 2 = 6, not 24 ÷ 16.', visual: eq('24 ÷ 8 × 2 = 6') },
          { head: 'longer lines', body: '72 ÷ 9 × 3 ÷ 6 = 8 × 3 ÷ 6 = 24 ÷ 6 = 4', visual: eq('72 ÷ 9 × 3 ÷ 6 = 4') },
        ]}
      />
    )),
    s('md', 'Tap the order', 'TB 5A p. 25', () => <OpOrder items={['24 ÷ 8 × 2', '8 × 30 ÷ 6 × 5', '72 ÷ 9 × 3 ÷ 6']} />),
    s('mixed', 'All four operations', 'TB 5A pp. 25–26', () => (
      <Teach
        title="Rules for the order of operations"
        scene="sky"
        guide={{ who: 'bolt', text: 'First × and ÷, left to right. Then + and −, left to right.' }}
        cards={[
          { head: 'stickers', body: '40 stickers and 3 packs of 20: 40 + 3 × 20 = 40 + 60 = 100', visual: eq('40 + 3 × 20 = 100') },
          { head: '80 ÷ 10 − 3 × 2', body: '= 8 − 6 = 2', visual: eq('80 ÷ 10 − 3 × 2 = 2') },
          { head: '90 − 30 × 8 ÷ 4', body: '= 90 − 240 ÷ 4 = 90 − 60 = 30', visual: eq('90 − 30 × 8 ÷ 4 = 30') },
          { head: '60 − 15 + 12 ÷ 3 × 5', body: '= 60 − 15 + 4 × 5 = 60 − 15 + 20 = 65', visual: eq('= 65') },
        ]}
      />
    )),
    s('mix', 'Tap the order', 'TB 5A p. 26', () => <OpOrder items={['80 ÷ 10 − 3 × 2', '90 − 30 × 8 ÷ 4', '50 × 8 + 15 ÷ 3', '60 − 15 + 12 ÷ 3 × 5']} />),
    s('signs', 'Which signs?', 'TB 5A p. 26', () => <SignFill items={[{ nums: [5, 3, 4], target: 19 }, { nums: [42, 14, 7], target: 40 }, { nums: [24, 3, 5, 4], target: 28 }, { nums: [16, 10, 2, 5], target: 20 }]} />, ['Check with a calculator: it uses the same order of operations.']),
  ], 25),
  section(C2, 'brackets', 'Brackets come first: work out what is inside them before anything else.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('cupcakes', 'Brackets show what comes first', 'TB 5A p. 27', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I baked *16* cupcakes, gave away *4*, and packed the rest equally into *2* boxes.', show: eq('16 − 4 ÷ 2 ?') },
          { who: 'ravi', text: 'Without brackets, ÷ comes first: 16 − 2 = 14. That is not what happened!', show: eq('16 − 4 ÷ 2 = 14 ✗') },
          { who: 'jessie', text: 'We take away first, so we put it in *brackets*: (16 − 4) ÷ 2 = 12 ÷ 2 = *6*.', show: eq('(16 − 4) ÷ 2 = 6') },
          { who: 'ravi', text: '*Brackets first*, then × and ÷, then + and −.', show: eq('( )  →  × ÷  →  + −') },
        ]}
      />
    )),
    s('fruit', 'A fruit-stall bill', 'TB 5A p. 27', () => (
      <AskAbout
        tag="brackets"
        scene="market"
        intro="Uncle Hock buys fruit for his shop."
        visual={<Receipt shop="Pasir Panjang Fruit Wholesale" addr="stall 18 · cash sale" lines={[{ qty: 8, item: 'watermelons', each: '$6', amount: '$48' }, { qty: 7, item: 'pineapples', each: '$5', amount: '$35' }, { qty: 3, item: 'pineapples (small)', each: '$4', amount: '$12' }]} total="?" paid="$100" change="?" />}
        qs={[w('Which expression gives the total?', '(8 × 6) + (7 × 5) + (10 − 7) × 4', '8 × 6 + 7 × 5 + 10 − 7 × 4', '(8 + 6) × (7 + 5) × 4'), w('What is the total?', '$95', '$83', '$107'), w('He pays with $100. How much change?', '$5', '$15', '$17'), w('Which expression gives his change?', '100 − (8 × 6) − 7 × 5 − (10 − 7) × 4', '100 − 8 × 6 + 7 × 5', '(100 − 8) × 6')]}
      />
    ), ['He bought 10 pineapples: 7 big ones at $5 and the rest at $4. The rest is 10 − 7 = 3.']),
    s('tap', 'Tap the order', 'TB 5A p. 28', () => <OpOrder items={['6 × (10 − 3)', '32 ÷ (2 + 6)', '(88 − 3) ÷ (15 ÷ 3)', '12 × (7 − 5) ÷ 6 − 3']} />, ['Check on a calculator: AC, 6 × ( 1 0 − 3 ) =.']),
    s('vote', 'Same numbers, different answers', 'TB 5A p. 28', () => <ClaimVote prompt={<>Are <b>18 + 5 × 2</b> and <b>(18 + 5) × 2</b> the same?</>} visual={eq('18 + 5 × 2   ·   (18 + 5) × 2')} claims={[{ who: 'pip', text: 'Yes, they have the same numbers and signs.', right: false }, { who: 'jessie', text: 'No: 18 + 10 = 28, but 23 × 2 = 46.', right: true }]} why="Brackets change the order, so they can change the answer." />),
  ]),
  section(C2, 'word', 'Word problems with big numbers: draw a model, find one unit, then answer.', { scene: 'market', sprites: ['bag', 'coin'] }, [
    s('kaya', 'Cartons of kaya', 'TB 5A p. 29', () => <BarProblem scene="market" text="A factory packs 40 jars of kaya in a carton and sells each jar for $33. How much money does it receive from 18 cartons?" model={<BarModel unit="$" rows={[{ name: '1 carton', parts: [{ v: '40 × $33', w: 1 }] }, { name: '18 cartons', parts: [{ v: '?', w: 18 }] }]} />} qs={[w('How much is 1 carton worth?', '$1320', '$132', '$73'), w('How much are 18 cartons worth?', '$23 760', '$2376', '$1338'), w('Is the answer reasonable? 40 × $30 × 20 is about …', '$24 000', '$2400', '$240 000')]} />),
    s('laptop', 'Paying by instalments', 'TB 5A p. 29', () => <BarProblem scene="class" text="Ms Ong buys a laptop. She pays $480 first, then $73 a month for 12 months. How much does the laptop cost?" model={<BarModel unit="$" rows={[{ name: 'laptop', parts: [{ v: 480, w: 8 }, { v: 73, w: 2 }, { v: 73, w: 2 }, { v: '…', w: 3 }, { v: 73, w: 2 }] }]} total={{ v: '?' }} />} qs={[w('How much are the 12 monthly payments?', '$876', '$730', '$85'), w('How much does the laptop cost?', '$1356', '$1256', '$553'), w('Which single line works?', '$73 × 12 + $480', '($73 + $480) × 12', '$480 × 12 + $73')]} />),
    s('beads', 'Beads into bags', 'TB 5A p. 30', () => <BarProblem scene="market" text="A craft shop had 28 bags of 200 beads. It sold 600 beads and packed the rest into bags of 40. How many bags of 40?" model={<BarModel rows={[{ name: 'all beads', parts: [{ v: 'sold 600', w: 3 }, { v: 'bags of 40', w: 22 }] }]} total={{ v: '28 × 200' }} />} qs={[w('How many beads at first?', '5600', '560', '228'), w('How many beads are left after selling 600?', '5000', '5600', '4400'), w('How many bags of 40?', '125', '140', '12 500'), w('5000 ÷ 40 without a calculator: 5000 ÷ 10 ÷ 4 = ?', '125', '1250', '200')]} />),
    s('money', 'Before and after', 'TB 5A p. 31', () => <BarProblem scene="class" text="Mei had $60 more than Arjun. Then Arjun gave Mei $80. Now Mei has twice as much money as Arjun. How much did Mei have at first?" model={<BarModel unit="$" rows={[{ name: 'Mei after', parts: [{ v: '1 unit', w: 6 }, { v: '1 unit', w: 6 }] }, { name: 'Arjun after', parts: [{ v: '1 unit', w: 6 }] }]} />} qs={[w('After the gift, how much more has Mei than Arjun?', '$60 + $80 + $80 = $220', '$60', '$140'), w('That difference is 1 unit. What is 1 unit?', '$220', '$140', '$110'), w('How much did Mei have at first?', '$360', '$440', '$300'), w('Check: Arjun had $300. 300 − 80 = 220 and 360 + 80 = 440. Is 440 twice 220?', 'Yes', 'No')]} />, ['Another way: Mei now has 2 units = $440, and had $80 less at first: $360.']),
    s('plates', 'Plates and bowls', 'TB 5A p. 32', () => <BarProblem scene="kitchen" text="Mdm Kalsom paid $70 for 4 identical plates and 2 identical bowls. A plate cost 3 times as much as a bowl. How much did one plate cost?" model={<BarModel unit="$" rows={[{ name: 'plates', parts: [{ v: '3 units', w: 3 }, { v: '3 units', w: 3 }, { v: '3 units', w: 3 }, { v: '3 units', w: 3 }] }, { name: 'bowls', parts: [{ v: '1 unit', w: 1 }, { v: '1 unit', w: 1 }] }]} total={{ v: '$70' }} />} qs={[w('How many units for 4 plates and 2 bowls?', 14, 6, 12), w('What is 1 unit (one bowl)?', '$5', '$7', '$14'), w('How much did one plate cost?', '$15', '$5', '$21')]} />),
    s('clips', 'Hair clips', 'TB 5A p. 33', () => <BarProblem scene="market" text="Nadia and Hui Min had 1500 hair clips altogether. Nadia and Priya had 650 altogether. Hui Min had 6 times as many as Priya. How many did Nadia have?" model={<BarModel rows={[{ name: 'Nadia and Hui Min', parts: [{ v: 'Nadia', w: 5 }, { v: '6 units', w: 12 }] }, { name: 'Nadia and Priya', parts: [{ v: 'Nadia', w: 5 }, { v: '1 unit', w: 2 }] }]} />} qs={[w('Nadia is in both totals. What does 1500 − 650 show?', '6 units − 1 unit = 5 units', 'Nadia’s clips', '6 units'), w('What is 1 unit (Priya’s clips)?', '170', '850', '130'), w('How many did Nadia have?', '480', '1020', '650')]} />),
    s('files', 'Same at first', 'TB 5A p. 34', () => <BarProblem scene="class" text="Ethan and Zara had the same number of files. Ethan sold 60 and Zara sold 24. Then Zara had 4 times as many as Ethan. How many files did they have altogether at first?" model={<BarModel rows={[{ name: 'Ethan at first', parts: [{ v: '1 unit', w: 2 }, { v: 'sold 60', w: 10 }] }, { name: 'Zara at first', parts: [{ v: '4 units', w: 8 }, { v: 'sold 24', w: 4 }] }]} />} qs={[w('What does 60 − 24 = 36 show?', '3 units', '1 unit', '4 units'), w('What is 1 unit?', 12, 36, 9), w('How many did each have at first?', 72, 84, 60), w('How many altogether at first?', 144, 72, 120)]} />),
    s('packets', 'Three packets', 'TB 5A p. 35', () => <BarProblem scene="class" text="1526 pens are in packets A, B and C. B has twice as many as C, and A has twice as many as B. How many more pens are in A than in C?" model={<BarModel rows={[{ name: 'Packet A', parts: [{ v: '1 unit' }, { v: '1 unit' }, { v: '1 unit' }, { v: '1 unit' }] }, { name: 'Packet B', parts: [{ v: '1 unit' }, { v: '1 unit' }] }, { name: 'Packet C', parts: [{ v: '1 unit' }] }]} total={{ v: 1526 }} />} qs={[w('How many units altogether?', 7, 6, 4), w('What is 1 unit?', 218, 254, 381), w('How many more pens in A than C?', 654, 872, 436)]} />),
  ], 30),
  section(C2, 'around', 'Phones store photos in MB and GB, bulk orders multiply by hundreds, and a cart total needs the order of operations.', { scene: 'class', sprites: ['star'] }, [
    s('storage', 'Is my phone full?', 'TB 5A p. 37', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Storage is measured in megabytes (MB) and gigabytes (GB). 1 GB is about 1000 MB."
        visual={row(
          <Phone app="Settings" sub="storage" tone="#5a6274">
            <StorageBar total={64} parts={[{ name: 'photos', gb: 18, colour: '#ff9a2e' }, { name: 'videos', gb: 22, colour: '#3f81e8' }, { name: 'apps', gb: 9, colour: '#4fc35a' }, { name: 'system', gb: 6, colour: '#9aa3b5' }]} />
          </Phone>
        )}
        qs={[
          w('About how many MB is 64 GB?', '64 000 MB', '6400 MB', '640 000 MB'),
          w('How many GB are free?', '9 GB', '19 GB', '55 GB'),
          w('About how many MB are free?', '9000 MB', '900 MB', '90 000 MB'),
          w('A photo takes about 3 MB. About how many photos fit in 9000 MB?', '3000', '300', '27 000'),
          w('A video takes about 300 MB. About how many fit in 9000 MB?', '30', '300', '3'),
        ]}
      />
    )),
    s('cards', 'Memory cards', 'TB 5A p. 37', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Memory cards on a shop shelf."
        visual={row(
          <>
            <PackLabel name="microSD card" size="64 GB" price="$12" note="up to 16 000 photos" tone="#1f4f8f" />
            <PackLabel name="microSD card" size="128 GB" price="$19" note="up to ? photos" tone="#a03fc0" />
            <PackLabel name="microSD card" size="256 GB" price="$34" tone="#2f8a42" />
          </>
        )}
        qs={[
          w('About how many MB is 128 GB?', '128 000 MB', '12 800 MB', '1 280 000 MB'),
          w('16 000 photos fit on 64 GB. About how many fit on 128 GB?', '32 000', '16 000', '160 000'),
          w('64 000 MB ÷ 16 000 photos = ? MB per photo', 4, 40, 400),
          w('How much do 20 of the 128 GB cards cost?', '$380', '$38', '$3800'),
        ]}
      />
    )),
    s('cart', 'A grocery cart', 'TB 5A p. 37', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Kai’s family orders groceries for the week."
        visual={<Phone app="FreshMart" sub="your cart" tone="#2f8a42">{<WalletCart balance={50} shop="FreshMart delivery" items={[{ name: 'loaves of bread', qty: 2, each: 3 }, { name: 'cartons of milk', qty: 4, each: 4 }, { name: 'bag of rice', qty: 1, each: 14 }]} />}</Phone>}
        qs={[w('Which expression gives the total?', '2 × 3 + 4 × 4 + 14', '(2 + 3) × (4 + 4) + 14', '2 × 3 + 4 × (4 + 14)'), w('What is the total?', '$36', '$54', '$78'), w('How much is left in the wallet?', '$14', '$4', '$24'), w('Delivery costs $5 under $40. Do they pay it?', 'Yes: $36 is under $40', 'No')]}
      />
    )),
    s('concert', 'Concert tickets', 'TB 5A p. 37', () => (
      <AskAbout
        tag="mathematics around us"
        scene="night"
        intro="The ticketing website shows sales for a three-night concert."
        visual={<DataBoard title="Starlight Concert · ticket sales" sub="Riverside Arena" head={['category', 'price', 'tickets sold']} rows={[['Cat 1', '$180', '3000'], ['Cat 2', '$120', '6000'], ['Cat 3', '$80', '9000']]} foot="12 000 seats each night · 3 nights" />}
        qs={[w('How much money did Cat 1 tickets bring in?', '$540 000', '$54 000', '$5 400 000'), w('How much did Cat 3 tickets bring in?', '$720 000', '$72 000', '$7 200 000'), w('How many seats are there over 3 nights?', '36 000', '3600', '15 000'), w('How many seats are not sold yet?', '18 000', '27 000', '9000')]}
      />
    )),
  ]),
  section(C2, 'think', 'Divide and multiply from the left.', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Who is correct?', 'TB 5A p. 37', () => <ClaimVote prompt={<>Work out <b>90 ÷ 3 × 2</b>.</>} visual={eq('90 ÷ 3 × 2')} claims={[{ who: 'ravi', text: '90 ÷ 3 = 30, then 30 × 2 = 60.', right: true }, { who: 'jessie', text: '3 × 2 = 6 first, then 90 ÷ 6 = 15.', right: false }]} why="When there are only × and ÷, work from the left." />),
    s('vote2', 'Brackets or not?', 'TB 5A p. 37 · more', () => <ClaimVote prompt={<>Do we need brackets? <b>40 + 3 × 20</b> for 40 stickers and 3 packs of 20.</>} visual={eq('40 + 3 × 20')} claims={[{ who: 'pip', text: 'No: × comes first anyway, so it is 40 + 60 = 100.', right: true }, { who: 'bolt', text: 'Yes: without brackets it is 43 × 20 = 860.', right: false }]} why="× and ÷ are done before + and −, so no brackets are needed. Brackets would not be wrong, just not needed." />),
  ]),
  section(C2, 'learnt', '× and ÷ by 10, 100, 1000 and by tens; the order of operations.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A p. 38', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'pip', text: 'Brackets, then × ÷, then + −.' }}
        cards={[
          { head: '× and ÷ by 10, 100, 1000', body: '12 × 1000 = 12 000 · 73 000 ÷ 100 = 730', visual: <Chain start="12" steps={[['× 1000', '12 000']]} /> },
          { head: 'by tens, hundreds, thousands', body: '33 × 200 = 33 × 2 × 100 = 6600 · 84 000 ÷ 200 = 840 ÷ 2 = 420', visual: <Chain start="84 000" steps={[['÷ 100', '840'], ['÷ 2', '420']]} /> },
          { head: 'the order of operations', body: 'brackets first; then × and ÷ from the left; then + and − from the left', visual: eq('( ) → × ÷ → + −') },
          { head: 'an example', body: '12 × (7 − 5) ÷ 6 − 3 = 12 × 2 ÷ 6 − 3 = 24 ÷ 6 − 3 = 4 − 3 = 1', visual: eq('= 1') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 38 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '650 × 400 = ?', visual: <Chain start="650" steps={[['× 4', '?'], ['× 100', '?']]} />, options: ['260 000', '26 000', '2 600 000'], answer: '260 000' },
          { prompt: '63 000 ÷ 900 = ?', visual: <Chain start="63 000" steps={[['÷ 100', '?'], ['÷ 9', '?']]} />, options: ['70', '700', '7'], answer: '70' },
          { prompt: '20 − 12 ÷ 4 × 3 = ?', visual: eq('20 − 12 ÷ 4 × 3'), options: [11, 6, 1], answer: 11 },
          { prompt: '(20 − 12) ÷ 4 × 3 = ?', visual: eq('(20 − 12) ÷ 4 × 3'), options: [6, 11, 24], answer: 6 },
        ]}
      />
    )),
  ]),
]

const c2Tries: Deck[] = [
  letsTry(C2, 1, 'mul10', '13', 'Multiply by 10, 100 and 1000', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 1', 'TB 5A p. 13', () => <AskAbout tag="multiply" scene="paper" intro="Multiply." visual={eq('× 10 · × 100 · × 1000')} qs={[cq('14 × 10', 140), cq('728 × 10', 7280), cq('10 × 8990', 89900), cq('27 × 100', 2700), cq('100 × 4992', 499200), cq('165 × 1000', 165000)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="multiply" scene="paper" intro="Multiply." visual={eq('× 10 · × 100 · × 1000')} qs={[cq('306 × 100', 30600), cq('1000 × 45', 45000), cq('9999 × 10', 99990), cq('580 × 1000', 580000)]} />)]),
  letsTry(C2, 2, 'multens', '15', 'Multiply by tens, hundreds, thousands', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB 5A p. 15', () => <AskAbout tag="multiply" scene="paper" intro="Multiply." visual={<Chain start="13" steps={[['× 3', '39'], ['× 10', '390']]} />} qs={[cq('13 × 30', 390), cq('55 × 200', 11000), cq('300 × 227', 68100), cq('5000 × 45', 225000), cq('40 × 492', 19680, 1968, 196800), cq('7000 × 38', 266000)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="multiply" scene="paper" intro="Multiply." visual={eq('split, multiply, add the zeros')} qs={[cq('24 × 50', 1200), cq('125 × 800', 100000), cq('9000 × 12', 108000), cq('63 × 70', 4410)]} />)]),
  letsTry(C2, 3, 'div10', '19', 'Divide by 10, 100 and 1000', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 3', 'TB 5A p. 19', () => <AskAbout tag="divide" scene="paper" intro="Divide." visual={eq('÷ 10 · ÷ 100 · ÷ 1000')} qs={[cq('330 ÷ 10', 33, 330, 3), cq('2700 ÷ 10', 270, 27, 2700), cq('35 000 ÷ 10', 3500, 350, 35000), cq('28 300 ÷ 100', 283, 2830, 28), cq('5000 ÷ 100', 50, 500, 5), cq('94 000 ÷ 1000', 94, 940, 9400), cq('561 000 ÷ 1000', 561, 5610, 56), cq('142 000 ÷ 100', 1420, 142, 14200)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="divide" scene="paper" intro="Divide." visual={eq('÷ 10 · ÷ 100 · ÷ 1000')} qs={[cq('4 060 000 ÷ 1000', 4060, 406, 40600), cq('80 000 ÷ 100', 800, 80, 8000), cq('7 500 000 ÷ 10', 750000, 75000, 7500000)]} />)]),
  letsTry(C2, 4, 'divtens', '21', 'Divide by tens, hundreds, thousands', { scene: 'paper', sprites: ['gem'] },
    [s('a', 'Let’s Try 4', 'TB 5A p. 21', () => <AskAbout tag="divide" scene="paper" intro="Divide." visual={<Chain start="280" steps={[['÷ 10', '28'], ['÷ 4', '7']]} />} qs={[cq('90 ÷ 30', 3, 30, 1), cq('280 ÷ 40', 7, 70, 12), cq('4200 ÷ 700', 6, 60, 600), cq('56 000 ÷ 800', 70, 7, 700), cq('72 000 ÷ 9000', 8, 80, 800), cq('75 000 ÷ 5000', 15, 150, 1500)]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="divide" scene="paper" intro="Divide." visual={eq('take off the zeros, then divide')} qs={[cq('3600 ÷ 90', 40, 4, 400), cq('480 000 ÷ 600', 800, 80, 8000), cq('45 000 ÷ 5000', 9, 90, 900)]} />)]),
  letsTry(C2, 5, 'order', '23', 'Add and subtract', { scene: 'paper', sprites: ['marble'] },
    [s('a', 'Let’s Try 5', 'TB 5A p. 23', () => <AskAbout tag="left to right" scene="paper" intro="Find the value." visual={eq('+ and − : left to right')} qs={[cq('55 + 16 + 27', 98, 88, 108), cq('80 − 32 − 38', 10, 86, 6), cq('92 − 45 + 66 − 20', 93, 1, 47), cq('58 + 39 − 21 − 44', 32, 120, 54)]} />)],
    [s('m1', 'tap', 'more', () => <OpOrder items={['100 − 37 + 18', '64 + 26 − 50 + 9']} />)]),
  letsTry(C2, 6, 'order', '25', 'Multiply and divide', { scene: 'paper', sprites: ['apple'] },
    [s('a', 'Let’s Try 6', 'TB 5A p. 25', () => <AskAbout tag="left to right" scene="paper" intro="Find the value." visual={eq('× and ÷ : left to right')} qs={[cq('7 × 4 ÷ 7', 4, 1, 28), cq('120 ÷ 10 × 6', 72, 2, 720), cq('40 ÷ 5 × 8 ÷ 2', 32, 1, 64), cq('6 × 8 ÷ 4 ÷ 3', 4, 16, 36)]} />)],
    [s('m1', 'tap', 'more', () => <OpOrder items={['36 ÷ 4 × 3', '200 ÷ 5 ÷ 2 × 3']} />)]),
  letsTry(C2, 7, 'order', '26', 'All four operations', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 7', 'TB 5A p. 26', () => <AskAbout tag="order of operations" scene="paper" intro="Find the value." visual={eq('× ÷ first, then + −')} qs={[cq('7 × 9 − 3 × 3', 54, 180, 60), cq('8 + 4 × 3 ÷ 2', 14, 18, 20), cq('48 − 40 ÷ 4 × 3', 18, 6, 38), cq('39 ÷ 3 − 2 × 5 + 1', 4, 56, 2)]} />)],
    [s('m1', 'tap', 'more', () => <OpOrder items={['5 + 6 × 4 − 10 ÷ 2', '100 − 8 × 9 + 36 ÷ 6']} />)]),
  letsTry(C2, 8, 'brackets', '28', 'With brackets', { scene: 'paper', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 8', 'TB 5A p. 28', () => <AskAbout tag="brackets" scene="paper" intro="Find the value. Check with a calculator." visual={eq('( ) first')} qs={[cq('4 × (6 + 5)', 44, 29, 34), cq('18 + (13 − 8) × 2', 28, 46, 33), cq('(70 + 20) × (6 − 4)', 180, 116, 210), cq('(30 − 14) ÷ 2 + (5 + 9)', 22, 15, 30)]} />)],
    [s('m1', 'tap', 'more', () => <OpOrder items={['(45 − 5) ÷ (2 × 4)', '3 × (12 + 8) − 25 ÷ 5']} />)]),
  letsTry(C2, 9, 'word', '36', 'Word problems', { scene: 'market', sprites: ['coin'] },
    [
      s('a', 'Let’s Try 9(a)–(c)', 'TB 5A p. 36', () => <AskAbout tag="word problems" scene="class" intro="Solve." visual={eq('model → 1 unit → answer')} qs={[w('A class paid $7000 for a programme. Each student paid $50 a month for 4 months. How many students?', 35, 140, 28), w('A fridge costs $1099. Pay $309 first, then the same amount each month for 5 months. How much each month?', '$158', '$220', '$281'), w('30 boxes of 16 cookies and another 100 cookies are packed into 20 equal bags. How many in each bag?', 29, 24, 5)]} />),
      s('b', 'Let’s Try 9(d)–(f)', 'TB 5A p. 36', () => <AskAbout tag="word problems" scene="class" intro="Draw a model for each." visual={<BarModel rows={[{ name: 'first', parts: [{ v: '1 unit' }, { v: '1 unit' }] }, { name: 'second', parts: [{ v: '1 unit' }] }]} />} qs={[w('Wei had 22 fewer stickers than Omar. Wei gave Omar 35. Now Omar has 5 times as many as Wei. How many did Wei have at first?', 58, 23, 92), w('Three players scored 3400 points. B scored 516 fewer than A, and 3 times as many as C. How many did A score?', 1752, 1236, 412), w('Tasha and Ana saved $3440. Lin and Ana saved $4680. Lin saved 5 times as much as Tasha. How much did Ana save?', '$3130', '$310', '$1550')]} />),
    ],
    [s('m1', 'more', 'more', () => <BarProblem scene="market" text="A bakery made 3600 buns. It sold 1080 in the morning and packed the rest into bags of 30. How many bags?" model={<BarModel rows={[{ name: 'buns', parts: [{ v: 'sold 1080', w: 3 }, { v: 'bags of 30', w: 7 }] }]} total={{ v: 3600 }} />} qs={[w('How many buns are left?', 2520, 4680, 2600), w('How many bags of 30?', 84, 120, 36)]} />)]),
]

const c2Tools: Deck[] = [
  tool(C2, 'p5-shift-whole', 'Digits on the move', 'Multiply and divide whole numbers by 10, 100 and 1000 and watch the digits slide.', 'mul10', 'paper', ['coin'], () => <ShiftChart start="245" presets={['3', '12', '245', '2000', '32 000', '590 000']} />),
  tool(C2, 'p5-oporder', 'Order of operations', 'Tap the operation to do first, step by step.', 'order', 'paper', ['star'], () => <OpOrder items={['10 + 3 − 6', '12 ÷ 3 × 2', '40 + 3 × 20', '60 − 15 + 12 ÷ 3 × 5', '(16 − 4) ÷ 2', '12 × (7 − 5) ÷ 6 − 3', '(88 − 3) ÷ (15 ÷ 3)']} />),
  tool(C2, 'p5-signs', 'Which signs?', 'Fill in +, −, × or ÷ to make the sentence true.', 'order', 'paper', ['dice'], () => <SignFill items={[{ nums: [5, 3, 4], target: 19 }, { nums: [42, 14, 7], target: 40 }, { nums: [24, 3, 5, 4], target: 28 }, { nums: [6, 6, 6], target: 42 }, { nums: [8, 4, 2, 1], target: 17 }]} />),
]

// ===========================================================================
// Chapter 3: Fraction and Division
// ===========================================================================

const c3: Deck[] = [
  section(C3, 'opener', 'Pouring 1 litre of milk into 4 cups, sharing a bar of chocolate among 3, sharing 2 pizzas among 3: division gives fractions.', { scene: 'kitchen', sprites: ['cup', 'choc'] }, [
    s('share', 'Sharing equally', 'TB 5A p. 39', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 14 }, { who: 'pip', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I pour *1 ℓ* of milk equally into *4* cups. Each cup has *1/4 ℓ*.', show: <ShareWholes a={1} b={4} /> },
          { who: 'pip', text: 'We share one bar of chocolate among the *three* of us. Each gets *1/3* of the bar.', show: <ShareWholes a={1} b={3} colour="#8b5a2b" /> },
          { who: 'jessie', text: 'What about *2* pizzas shared among *3* people? Is it more or less than half a pizza each?', show: <ShareWholes a={2} b={3} label={false} /> },
          { who: 'pip', text: 'Cut each pizza into 3. Each person gets one piece from each pizza: *2/3* of a pizza. So 2 ÷ 3 = 2/3!', show: <ShareWholes a={2} b={3} /> },
        ]}
      />
    )),
  ], 10),
  section(C3, 'fracdiv', 'Dividing a whole number by a whole number gives a fraction: 2 ÷ 3 = 2/3, 5 ÷ 4 = 1 1/4.', { scene: 'kitchen', sprites: ['melon', 'tart'] }, [
    s('recap', 'Recap', 'TB 5A p. 40', () => <MixImp items={[{ f: [9, 7], to: 'mixed' }, { f: [17, 3], to: 'mixed' }, { f: [20, 6], to: 'mixed', simplify: true }, { f: [5, 4], to: 'improper' }, { f: [13, 5], to: 'improper' }]} intro="Recap from P4." />),
    s('one', '1 ÷ 3', 'TB 5A p. 41', () => (
      <Teach
        title="Division as a fraction"
        scene="sky"
        guide={{ who: 'pip', text: 'The number being shared goes on top.' }}
        cards={[
          { head: '1 ÷ 3', body: 'One tart for 3 children: cut it into 3 equal pieces. Each gets 1/3.', visual: <ShareWholes a={1} b={3} size={3.6} /> },
          { head: '2 ÷ 3', body: 'Two tarts for 3 children: each gets one piece from each tart, 2/3 of a tart.', visual: <ShareWholes a={2} b={3} size={3.4} /> },
          { head: '5 ÷ 4', body: 'Five cakes for 4 children: each gets 5/4 = 1 1/4 cakes.', visual: <ShareWholes a={5} b={4} size={2.5} /> },
          { head: 'the rule', body: 'a ÷ b = a/b. The numerator is what is shared; the denominator is how many share it.', visual: eq('a ÷ b = a/b') },
        ]}
      />
    )),
    s('cakes', 'Five cakes, four children', 'TB 5A p. 42', () => (
      <AskAbout
        tag="fraction and division"
        scene="kitchen"
        intro="5 cakes are shared equally among 4 children."
        visual={<ShareWholes a={5} b={4} size={3.2} />}
        qs={[
          w('What fraction of a cake does each child get?', '5/4', '4/5', '1/4'),
          w('As a mixed number, that is …', '1 1/4', '1 4/5', '5 1/4'),
          w('Why is it more than 1 whole?', 'There are more cakes than children', 'There are more children than cakes', 'Each cake is cut into 5'),
          w('3 cakes are shared among 4 children. How much does each get?', '3/4', '4/3', '1 1/3'),
        ]}
      />
    ), ['4 equal parts make a whole. Each child gets 1 whole cake and 1 quarter of the last one.']),
    s('flasks', 'Water into flasks', 'TB 5A p. 43', () => (
      <AskAbout
        tag="fraction and division"
        scene="kitchen"
        intro="6 ℓ of water is poured equally into 8 flasks."
        visual={<ShareWholes a={6} b={8} size={2.6} colour="#3f81e8" />}
        qs={[w('How much water is in each flask?', '3/4 ℓ', '1 1/3 ℓ', '2/8 ℓ'), w('6 ÷ 8 = 6/8. In simplest form that is …', '3/4', '6/8', '2/3'), w('7 m of string is cut into 4 equal pieces. How long is each piece?', '1 3/4 m', '4/7 m', '1 1/4 m'), w('4 pizzas shared among 7 children: each gets …', '4/7 of a pizza', '7/4 of a pizza', '1 3/4 pizzas')]}
      />
    )),
    s('notice', 'What do you notice?', 'TB 5A p. 43', () => <ClaimVote prompt={<>When is the answer to a ÷ b <b>more than 1</b>?</>} visual={row(<><ShareWholes a={2} b={5} size={2.4} /><ShareWholes a={7} b={4} size={2.2} /></>)} claims={[{ who: 'jessie', text: 'When the number shared (the numerator) is bigger than the number of people.', right: true }, { who: 'bolt', text: 'Always: dividing makes the answer bigger.', right: false }]} why="When the numerator is greater than the denominator, the answer is a whole number or a mixed number. When it is smaller, the answer is a proper fraction." />),
  ]),
  section(C3, 'fracdec', 'Write a fraction as a decimal: make the denominator 10 or 100, or divide the numerator by the denominator.', { scene: 'paper', sprites: ['coin'] }, [
    s('recap', 'Recap', 'TB 5A p. 44', () => <FracToDec items={[{ f: [3, 100] }, { f: [26, 100] }, { f: [2, 5] }, { f: [7, 20] }, { f: [1, 4] }]} />),
    s('teach', 'Two ways', 'TB 5A p. 45', () => (
      <Teach
        title="A fraction as a decimal"
        scene="sky"
        guide={{ who: 'bolt', text: 'A fraction is a division waiting to be done!' }}
        cards={[
          { head: 'equivalent fraction', body: '3/5 = 6/10 = 0.6', visual: eq('3 ÷ 5 = 3/5 = 6/10 = 0.6') },
          { head: 'long division', body: '3 ÷ 5: put a decimal point and a 0. 30 tenths ÷ 5 = 6 tenths.', visual: eq('3.0 ÷ 5 = 0.6') },
          { head: '9 ÷ 4', body: '9/4 = 2 1/4 = 2 + 25/100 = 2.25', visual: eq('9 ÷ 4 = 2.25') },
          { head: 'when it never ends', body: '5/6 = 0.8333… We round it: 0.8 to 1 decimal place, 0.83 to 2 decimal places.', visual: eq('5 ÷ 6 ≈ 0.83') },
        ]}
      />
    )),
    s('flour', 'Flour for five', 'TB 5A p. 45', () => <DecDiv a="3" b={5} story={<>A 3-kg packet of flour is shared equally among 5 people. How much does each get, as a decimal?</>} />),
    s('rope', 'Cutting a rope', 'TB 5A p. 45', () => <DecDiv a="9" b={4} story={<>A rope 9 m long is cut into 4 equal pieces. How long is each piece?</>} />),
    s('round', 'Round it', 'TB 5A p. 46', () => <DecDiv a="5" b={6} round={2} story={<>Write 5/6 as a decimal, correct to 2 decimal places.</>} />, ['Divide to one place more than you need, then round. 0.833 is 0.83 to 2 decimal places, and 0.8 to 1 decimal place.']),
    s('practice', 'Fractions to decimals', 'TB 5A p. 46', () => <AskAbout tag="fractions as decimals" scene="paper" intro="Express as a decimal." visual={eq('n ÷ d')} qs={[w('1 ÷ 4 = ?', '0.25', '0.4', '1.4'), w('6 ÷ 5 = ?', '1.2', '0.83', '6.5'), w('2/3 to 1 decimal place', '0.7', '0.6', '0.67'), w('5/9 to 2 decimal places', '0.56', '0.55', '0.59')]} />),
  ]),
  section(C3, 'around', 'Fractions on a fuel gauge, decimals on the pump, and bills split among friends.', { scene: 'rail', sprites: ['car'] }, [
    s('gauge', 'Is the tank three-quarters full?', 'TB 5A p. 47', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="Cars leaving for Malaysia by the causeway must have at least a 3/4 full tank. The gauge shows fractions; the pump shows decimals."
        visual={row(
          <>
            <FuelGauge level={0.5} />
            <Pump price={2.86} grade="95" />
          </>
        )}
        qs={[
          w('What fraction of the tank does the gauge show?', '1/2', '1/4', '3/4'),
          w('Is it full enough to drive across?', 'No, it must be at least 3/4 full', 'Yes', 'Only if it is a short trip'),
          w('The tank holds 48 ℓ. How many litres are in it now?', '24 ℓ', '12 ℓ', '36 ℓ'),
          w('How many litres to make it 3/4 full?', '12 ℓ', '24 ℓ', '36 ℓ'),
          w('3/4 as a decimal is …', '0.75', '0.34', '0.25'),
        ]}
      />
    ), ['3/4 of 48 = 36 ℓ. There are 24 ℓ in it, so 12 ℓ more.']),
    s('pump', 'At the pump', 'TB 5A p. 47', () => (
      <AskAbout
        tag="mathematics around us"
        scene="rail"
        intro="The driver puts in 12 litres. The pump counts the litres and the dollars in decimals."
        visual={row(
          <>
            <Pump amount="34.32" litres="12.00" price={2.86} grade="95" />
            <FuelGauge level={0.75} />
          </>
        )}
        qs={[w('How much did the petrol cost?', '$34.32', '$12.00', '$2.86'), w('What does $2.86 / litre mean?', 'each litre costs $2.86', 'the tank holds 2.86 litres', '2.86 litres cost $1'), w('Where is the needle now?', 'at 3/4', 'at F', 'at 1/2'), w('Two friends share the cost equally. How much does each pay?', '$17.16', '$17.32', '$16.16')]}
      />
    )),
    s('bill', 'Splitting the bill', 'TB 5A p. 47', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Four friends share a $50 dinner bill equally."
        visual={<Receipt shop="Kopi & Toast @ Riverside" addr="table 6 · 4 pax" lines={[{ qty: 1, item: 'set dinner for four', amount: '$50.00' }]} total="$50.00" note="split equally among 4" />}
        qs={[w('Each pays 50 ÷ 4 = 50/4 dollars. As a mixed number that is …', '12 1/2', '12 1/4', '4 1/2'), w('As money, each pays …', '$12.50', '$12.40', '$12.05'), w('If 3 friends shared it instead, each would pay about …', '$16.67', '$16.33', '$17.50'), w('Why do we round $16.666… to $16.67?', 'there are no coins smaller than 1 cent', 'it looks nicer', 'it is exact')]}
      />
    )),
    s('soya', 'Soya milk for the class', 'TB 5A p. 47', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="The class has 2-litre bottles of soya milk for a party."
        visual={row(
          <>
            <PackLabel name="soya bean milk" size="2 ℓ" price={cash(3.2)} tone="#c78b2c" note="less sugar" />
            <ShareWholes a={2} b={8} size={3} colour="#e8c27a" />
          </>
        )}
        qs={[w('One bottle is poured equally into 8 cups. How much in each cup?', '1/4 ℓ', '1/8 ℓ', '4 ℓ'), w('As a decimal, that is …', '0.25 ℓ', '0.4 ℓ', '0.8 ℓ'), w('3 bottles are shared among 8 cups. How much in each?', '3/4 ℓ', '8/3 ℓ', '1/4 ℓ'), w('A bottle costs $3.20. What is the cost of one cup out of 8?', '$0.40', '$0.32', '$0.80')]}
      />
    )),
  ]),
  section(C3, 'think', 'Which numbers fit in the box?', { scene: 'class', sprites: ['dice'] }, [
    s('box', 'What could go in the box?', 'TB 5A p. 48', () => <AskAbout tag="thinking aloud" scene="class" intro="Only whole numbers, not 0." visual={eq('□/10 < 0.75     ·     5/□ > 0.5')} qs={[w('□/10 < 0.75. Which numbers work?', '1 to 7', '1 to 8', '8 and 9'), w('Why does 8 not work?', '8/10 = 0.8, which is more than 0.75', '8 is even', '8/10 = 0.08'), w('5/□ > 0.5. Which numbers work?', '1 to 9', '1 to 10', '10 and more'), w('Why does 10 not work?', '5/10 = 0.5, which is not more than 0.5', '10 is too big to divide', '5/10 = 5')]} />),
    s('vote', 'Who is right?', 'TB 5A p. 48 · more', () => <ClaimVote prompt={<>Is <b>3 ÷ 4</b> the same as <b>4 ÷ 3</b>?</>} visual={row(<><ShareWholes a={3} b={4} size={2.6} /><ShareWholes a={4} b={3} size={2.6} /></>)} claims={[{ who: 'pip', text: 'Yes, both use 3 and 4.', right: false }, { who: 'jessie', text: 'No: 3/4 is less than 1, but 4/3 = 1 1/3.', right: true }]} why="The number being shared is the numerator. Swapping them changes the answer." />),
  ]),
  section(C3, 'learnt', 'Division as fractions, and fractions as decimals.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A p. 48', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'a ÷ b = a/b' }}
        cards={[
          { head: 'division as a fraction', body: '2 ÷ 5 = 2/5', visual: <ShareWholes a={2} b={5} size={2.6} /> },
          { head: 'more than one whole', body: '5 ÷ 2 = 5/2 = 2 1/2 = 2.5', visual: eq('5 ÷ 2 = 2.5') },
          { head: 'fraction to decimal', body: '2/9 = 2 ÷ 9 = 0.222… ≈ 0.22 (to 2 decimal places)', visual: eq('2/9 ≈ 0.22') },
          { head: 'equivalent fractions', body: '7/20 = 35/100 = 0.35', visual: eq('7/20 = 0.35') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 48 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '7 ÷ 9 = ?', visual: eq('7 ÷ 9'), options: ['7/9', '9/7', '1 2/7'], answer: '7/9' },
          { prompt: '11 ÷ 4 as a mixed number', visual: <ShareWholes a={11} b={4} size={1.6} label={false} />, options: ['2 3/4', '4/11', '3 1/4'], answer: '2 3/4' },
          { prompt: '3/8 as a decimal', visual: eq('3 ÷ 8'), options: ['0.375', '0.38', '2.67'], answer: '0.375' },
          { prompt: '4/7 to 2 decimal places', visual: eq('4 ÷ 7 = 0.571…'), options: ['0.57', '0.58', '0.47'], answer: '0.57' },
        ]}
      />
    )),
  ]),
]

const c3Tries: Deck[] = [
  letsTry(C3, 1, 'fracdiv', '43', 'Division as fractions', { scene: 'kitchen', sprites: ['melon'] },
    [s('a', 'Let’s Try 1', 'TB 5A p. 43', () => <AskAbout tag="fraction and division" scene="kitchen" intro="Give each answer in simplest form." visual={<ShareWholes a={4} b={7} size={2.4} />} qs={[w('4 ÷ 6 = ?', '2/3', '4/6', '1 1/2'), w('3 ÷ 9 = ?', '1/3', '3', '3/9'), w('13 ÷ 5 = ?', '2 3/5', '3 2/5', '5/13'), w('23 ÷ 6 = ?', '3 5/6', '3 1/6', '6/23'), w('4 pizzas shared equally among 7 children. Each gets …', '4/7 of a pizza', '7/4 of a pizza', '1 3/4 pizzas'), w('7 m of string cut into 4 equal pieces. Each piece is …', '1 3/4 m', '4/7 m', '1 1/4 m')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="fraction and division" scene="kitchen" intro="Share equally." visual={<ShareWholes a={3} b={8} size={2.4} />} qs={[w('3 tarts among 8 children: each gets …', '3/8', '8/3', '2 2/3'), w('10 ℓ of juice into 4 jugs: each has …', '2 1/2 ℓ', '2/5 ℓ', '2 1/4 ℓ'), w('15 ÷ 20 = ?', '3/4', '1 1/3', '4/3')]} />)]),
  letsTry(C3, 2, 'fracdec', '46', 'Fractions as decimals', { scene: 'paper', sprites: ['coin'] },
    [s('a', 'Let’s Try 2', 'TB 5A p. 46', () => <AskAbout tag="fractions as decimals" scene="paper" intro="Express as a decimal." visual={eq('n ÷ d')} qs={[w('4/5 = ?', '0.8', '0.45', '1.25'), w('6/8 = ?', '0.75', '0.68', '1.33'), w('2/3 to 1 decimal place', '0.7', '0.6', '0.67'), w('13/7 to 1 decimal place', '1.9', '1.8', '1.86'), w('5/9 to 2 decimal places', '0.56', '0.55', '0.6'), w('17/6 to 2 decimal places', '2.83', '2.84', '2.8')]} />)],
    [s('m1', 'divide', 'more', () => <DecDiv a="7" b={8} story={<>Write 7/8 as a decimal.</>} />), s('m2', 'round', 'more', () => <DecDiv a="4" b={7} round={2} story={<>Write 4/7 as a decimal, correct to 2 decimal places.</>} />)]),
]

const c3Tools: Deck[] = [
  tool(C3, 'p5-fracdec', 'Fraction to decimal', 'Divide the numerator by the denominator, digit by digit.', 'fracdec', 'paper', ['coin'], () => <DecDiv round={2} />),
]

export const P5_DECKS_A: Deck[] = [...c1, ...c1Tries, ...c1Tools, ...c2, ...c2Tries, ...c2Tools, ...c3, ...c3Tries, ...c3Tools]
