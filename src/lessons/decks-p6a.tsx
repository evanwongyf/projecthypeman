import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel } from './p2'
import { opts } from './p3'
import { PercentBar, PercentGrid, RateArrows } from './p5'
import { DataBoard, RecipeCard } from './around'
import { Phone, SaleTag, UtilityBill } from './around5'
import { ReadLineGraph } from './p4'
import { ReadBarGraph } from './p3'
import { ChangeBars, ChangeTool, DivBar, FracDivTool, MixTool, RatioChain, RatioTable, UnitBars } from './p6'
import { Battery, CordialLabel, Detergent, Download, Gears, MapScale, NewsClip, Pizza, Poster, PriceNotice, Screen } from './around6'

/**
 * Primary Mathematics Textbook 6, chapters 1 to 3: Fractions (dividing),
 * Ratio and Percentage. The book's maths in the book's order; the book's
 * numbers in the Let's Try decks; our own people, shops and places.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P6_CHAPTERS_A: Chapter[] = [
  chapter(1, 'Fractions', 'pp. 1–22', [
    ['opener', 'Chapter Opener', 'p. 1'],
    ['fxw', 'Dividing a Fraction by a Whole Number', 'pp. 2–7'],
    ['wxf', 'Dividing a Whole Number by a Fraction', 'pp. 8–10'],
    ['fxf', 'Dividing a Fraction by a Fraction', 'pp. 11–13'],
    ['word', 'Word Problems', 'pp. 14–20'],
    ['around', 'Mathematics Around Us', 'p. 21'],
    ['think', 'Thinking Aloud', 'p. 21'],
    ['learnt', 'What Have I Learnt?', 'p. 22'],
  ], '6'),
  chapter(2, 'Ratio', 'pp. 23–54', [
    ['opener', 'Chapter Opener', 'p. 23'],
    ['ratio', 'Ratio', 'pp. 24–27'],
    ['equiv', 'Equivalent Ratios', 'pp. 28–33'],
    ['findeq', 'Finding Equivalent Ratios', 'pp. 34–36'],
    ['newr', 'Finding New Ratios', 'pp. 37–38'],
    ['fracr', 'Fraction and Ratio', 'pp. 39–41'],
    ['word', 'Word Problems', 'pp. 42–50'],
    ['around', 'Mathematics Around Us', 'p. 51'],
    ['think', 'Thinking Aloud', 'p. 52'],
    ['learnt', 'What Have I Learnt?', 'pp. 53–54'],
  ], '6'),
  chapter(3, 'Percentage', 'pp. 55–78', [
    ['opener', 'Chapter Opener', 'p. 55'],
    ['whole', 'Finding the Whole Given a Part and the Percentage', 'pp. 56–62'],
    ['change', 'Percentage Increase and Percentage Decrease', 'pp. 63–69'],
    ['word', 'More Word Problems', 'pp. 70–76'],
    ['around', 'Mathematics Around Us', 'p. 77'],
    ['think', 'Thinking Aloud', 'p. 77'],
    ['learnt', 'What Have I Learnt?', 'p. 78'],
  ], '6'),
]

const [C1, C2, C3] = P6_CHAPTERS_A

// ===========================================================================
// Chapter 1: Fractions
// ===========================================================================

const c1: Deck[] = [
  section(C1, 'opener', 'A pizza in quarters and half a pie between two: dividing with fractions.', { scene: 'kitchen', sprites: ['tart'] }, [
    s('pizza', 'Sharing out pizza', 'TB 6 p. 1', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'pip', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'I have *1 pizza*. Each friend gets *1/4 of the pizza*.', show: <Pizza slices={4} /> },
          { who: 'jessie', text: 'So how many quarters fit into 1 whole? *1 ÷ 1/4 = 4*. Four friends!', show: <DivBar a={[1, 1]} piece={[1, 4]} width={18} /> },
          { who: 'pip', text: 'And I have *half a pie*. I will share it equally with you.', show: <Pizza slices={2} gone={1} /> },
          { who: 'jessie', text: 'Half of a half: *1/2 ÷ 2 = 1/4* of the pie each.', show: <DivBar a={[1, 2]} share={2} width={18} /> },
        ]}
      />
    )),
  ], 10),
  section(C1, 'fxw', 'Sharing a fraction equally: dividing by 3 is the same as multiplying by 1/3.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('recap', 'Recap: multiplying fractions', 'TB 6 p. 2', () => <AskAbout tag="recap" scene="paper" intro="Multiply the numerators, multiply the denominators, then simplify." visual={eq('a/b × c/d = (a × c)/(b × d)')} qs={[w('1/3 × 5 = ?', '5/3', '1/15', '5/15'), w('What is 1/2 of 3/4?', '3/8', '3/6', '4/6'), w('1/4 × 8/3 = ?', '2/3', '8/12', '9/7')]} />),
    s('teach', 'Share a fraction', 'TB 6 pp. 3–5', () => (
      <Teach
        title="A fraction ÷ a whole number"
        scene="kitchen"
        guide={{ who: 'jessie', text: '÷ 3 is the same as × 1/3.' }}
        cards={[
          { head: '1 pie, 2 children', body: '1 ÷ 2 = 1 × 1/2 = 1/2 each.', visual: <DivBar a={[1, 1]} share={2} caption={false} width={14} /> },
          { head: 'half a pie, 2 children', body: '1/2 ÷ 2 = 1/2 × 1/2 = 1/4 each.', visual: <DivBar a={[1, 2]} share={2} caption={false} width={14} /> },
          { head: 'half a cake, 3 children', body: '1/2 ÷ 3 = 1/2 × 1/3 = 1/6 each.', visual: <DivBar a={[1, 2]} share={3} caption={false} width={14} /> },
          { head: '4/5 of a mooncake, 4 children', body: '4/5 ÷ 4 = 4/5 × 1/4 = 1/5 each.', visual: <DivBar a={[4, 5]} share={4} caption={false} width={14} /> },
        ]}
      />
    )),
    s('try', 'Share it', 'TB 6 p. 6', () => <AskAbout tag="fraction ÷ whole number" scene="kitchen" intro="Change ÷ into × 1 over the number." visual={(qi) => (qi < 2 ? <DivBar a={[2, 3]} share={4} /> : <DivBar a={[2, 3]} share={3} />)} qs={[w('2/3 of a mooncake is shared among 4 children. 2/3 ÷ 4 = 2/3 × ? ', '1/4', '4', '4/1'), w('What fraction does each child get?', '1/6', '8/3', '2/12'), w('Divide 2/3 by 3.', '2/9', '2', '6/3')]} />),
    s('tool', 'Try your own', 'TB 6 pp. 3–6', () => <FracDivTool />),
  ]),
  section(C1, 'wxf', 'How many quarters fit into 2 wholes? Dividing by a fraction is multiplying by its reciprocal.', { scene: 'kitchen', sprites: ['donut'] }, [
    s('teach', 'How many fit?', 'TB 6 pp. 8–9', () => (
      <Teach
        title="A whole number ÷ a fraction"
        scene="kitchen"
        guide={{ who: 'bolt', text: 'Flip the fraction over and multiply.' }}
        cards={[
          { head: '1 pizza, 1/4 each', body: '1 ÷ 1/4 = 1 × 4 = 4 friends.', visual: <DivBar a={[1, 1]} piece={[1, 4]} caption={false} width={14} /> },
          { head: '2 pizzas, 1/4 each', body: '2 ÷ 1/4 = 2 × 4 = 8 friends.', visual: <DivBar a={[2, 1]} piece={[1, 4]} caption={false} width={14} /> },
          { head: '4 bars, 1/3 each', body: '4 ÷ 1/3 = 4 × 3 = 12 children.', visual: <DivBar a={[4, 1]} piece={[1, 3]} caption={false} width={14} /> },
          { head: '4 bars, 2/3 each', body: '4 ÷ 2/3 = 4 × 3/2 = 6 children.', visual: <DivBar a={[4, 1]} piece={[2, 3]} caption={false} width={14} /> },
        ]}
      />
    )),
    s('rope', 'A rope cut into pieces', 'TB 6 p. 10', () => <AskAbout tag="whole number ÷ fraction" scene="park" intro="A 6 m rope is cut into pieces 3/4 m long." visual={<DivBar a={[6, 1]} piece={[3, 4]} unit=" m" />} qs={[w('Which working is right?', '6 ÷ 3/4 = 6 × 4/3', '6 ÷ 3/4 = 6 × 3/4', '6 ÷ 3/4 = 6 ÷ 4 × 3'), w('How many pieces?', '8', '4 1/2', '24'), w('Check: 8 pieces × 3/4 m = ?', '6 m', '8 m', '3 m')]} />),
    s('why', 'Why flip?', 'TB 6 p. 9', () => <AskAbout tag="why it works" scene="paper" intro="Think: how many thirds are in 1 whole?" visual={<DivBar a={[1, 1]} piece={[1, 3]} />} qs={[w('How many 1/3s fit into 1 whole?', '3', '1/3', '6'), w('So how many 1/3s fit into 4 wholes?', '12', '7', '4/3'), w('How many 2/3s fit into 4 wholes? (half as many)', '6', '12', '8')]} />),
  ]),
  section(C1, 'fxf', 'How many sixths fit into two-thirds? A fraction ÷ a fraction, with bar models.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('teach', 'Fraction ÷ fraction', 'TB 6 pp. 11–12', () => (
      <Teach
        title="A fraction ÷ a fraction"
        scene="kitchen"
        guide={{ who: 'pip', text: 'How many of these fit into that?' }}
        cards={[
          { head: '1/2 cake, pieces of 1/4', body: '1/2 ÷ 1/4 = 1/2 × 4 = 2 pieces.', visual: <DivBar a={[1, 2]} piece={[1, 4]} caption={false} width={14} /> },
          { head: '2/3 pancake, pieces of 1/6', body: '2/3 ÷ 1/6 = 2/3 × 6 = 4 pieces.', visual: <DivBar a={[2, 3]} piece={[1, 6]} caption={false} width={14} /> },
          { head: '4/5 kg peanuts, 1/10 kg packets', body: '4/5 ÷ 1/10 = 4/5 × 10 = 8 packets.', visual: <DivBar a={[4, 5]} piece={[1, 10]} caption={false} width={14} /> },
          { head: '3/4 m ribbon, 3/8 m pieces', body: '3/4 ÷ 3/8 = 3/4 × 8/3 = 2 pieces.', visual: <DivBar a={[3, 4]} piece={[3, 8]} caption={false} width={14} /> },
        ]}
      />
    )),
    s('part', 'Not a whole number of pieces', 'TB 6 p. 12', () => <AskAbout tag="fraction ÷ fraction" scene="paper" intro="Sometimes the last piece does not fit completely." visual={(qi) => (qi < 2 ? <DivBar a={[1, 5]} piece={[1, 3]} /> : <DivBar a={[3, 4]} piece={[1, 2]} />)} qs={[w('Divide 1/5 by 1/3.', '3/5', '5/3', '1/15'), w('Is 1/5 bigger or smaller than 1/3?', 'smaller, so the answer is less than 1', 'bigger, so the answer is more than 1'), w('Divide 3/4 by 1/2.', '1 1/2', '3/8', '2/3')]} />),
    s('tool', 'Try your own', 'TB 6 pp. 11–13', () => <FracDivTool />),
  ]),
  section(C1, 'word', 'Word problems with fractions: draw the model, then decide — share, or how many fit?', { scene: 'market', sprites: ['juice'] }, [
    s('pizza', 'Pizza for three', 'TB 6 p. 14', () => <AskAbout tag="word problem" scene="kitchen" intro="Farhan ate 1/4 of a pizza. Owen and Clara shared the rest equally." visual={<BarModel rows={[{ name: 'pizza', parts: [{ v: 'Farhan', w: 2 }, { v: 'Owen', w: 3 }, { v: 'Clara', w: 3 }] }]} />} qs={[w('What fraction did Owen and Clara share?', '3/4', '1/4', '2/4'), w('3/4 ÷ 2 = ?', '3/8', '3/2', '6/4'), w('What fraction of the pizza did Owen have?', '3/8', '1/8', '3/4')]} />),
    s('jugs', 'Two jugs, some bottles', 'TB 6 p. 15', () => <AskAbout tag="word problem" scene="kitchen" intro="Jug A has 1 3/4 ℓ of juice. Jug B has 2 1/4 ℓ. Each bottle holds 4/5 ℓ." visual={<DivBar a={[4, 1]} piece={[4, 5]} unit=" ℓ" />} qs={[w('How much juice altogether?', '4 ℓ', '3 ℓ', '4 1/2 ℓ'), w('4 ÷ 4/5 = 4 × ? ', '5/4', '4/5', '5'), w('How many bottles can be filled?', '5', '3 1/5', '16/5')]} />),
    s('puzzle', 'Puzzles in an hour', 'TB 6 p. 15', () => <AskAbout tag="word problem" scene="class" intro="Each puzzle takes Haziq 1/12 h. How many puzzles in 3/4 h?" visual={<DivBar a={[3, 4]} piece={[1, 12]} unit=" h" />} qs={[w('3/4 ÷ 1/12 = 3/4 × ?', '12', '1/12', '4/3'), w('How many puzzles?', '9', '1/16', '16')]} />),
    s('shirts', 'Pants and T-shirts', 'TB 6 p. 16', () => <AskAbout tag="word problem" scene="market" intro="Darius spent 2/5 of his money on a pair of pants, and 2/3 of the remainder on 6 T-shirts." visual={<BarModel rows={[{ name: 'money', parts: [{ v: 'pants', w: 6 }, { v: '6 T-shirts', w: 6 }, { v: 'left', w: 3 }] }]} />} qs={[w('What fraction was left after the pants?', '3/5', '2/5', '1/3'), w('2/3 of 3/5 = ?', '2/5', '6/8', '1/5'), w('So what fraction did each T-shirt cost? (2/5 ÷ 6)', '1/15', '1/30', '12/5')]} />),
    s('salary', 'Shared among the children', 'TB 6 p. 17', () => <AskAbout tag="word problem" scene="class" intro="Mr Pereira spends 1/4 of his salary and saves 1/12. He gives the rest to his children: each gets 1/6 of his salary." visual={<BarModel rows={[{ name: 'salary', parts: [{ v: 'spent', w: 3 }, { v: 'saved', w: 1 }, { v: '1/6', w: 2 }, { v: '1/6', w: 2 }, { v: '1/6', w: 2 }, { v: '1/6', w: 2 }] }]} />} qs={[w('1/4 + 1/12 = ?', '1/3', '2/16', '1/8'), w('What fraction is left?', '2/3', '1/3', '3/4'), w('2/3 ÷ 1/6 = ? children', '4', '1/9', '3')]} />),
    s('clips', 'Boxes of clips', 'TB 6 p. 18', () => <AskAbout tag="word problem" scene="class" intro="2/3 of the paper clips are blue, the rest green. Each blue box holds 1/12 of all the clips; each green box holds 1/9." visual={row(<><DivBar a={[2, 3]} piece={[1, 12]} caption={false} width={14} /><DivBar a={[1, 3]} piece={[1, 9]} caption={false} width={14} /></>)} qs={[w('Blue boxes: 2/3 ÷ 1/12 = ?', '8', '1/18', '6'), w('Green boxes: 1/3 ÷ 1/9 = ?', '3', '1/27', '9'), w('How many boxes altogether?', '11', '5', '24')]} />),
    s('rope', 'Rope for boxes and coasters', 'TB 6 p. 19', () => <AskAbout tag="word problem" scene="park" intro="A rope is 20 m long. Aisyah ties 8 boxes with 1/2 m each. Irfan makes coasters with 1 3/5 m each from the rest." visual={<BarModel rows={[{ name: 'rope', parts: [{ v: '8 × 1/2 m', w: 4 }, { v: 'coasters', w: 16 }] }]} total={{ v: '20 m' }} />} qs={[w('How much rope for the boxes?', '4 m', '8 1/2 m', '16 m'), w('How much rope is left?', '16 m', '12 m', '19 1/2 m'), w('16 ÷ 1 3/5 = 16 × ? ', '5/8', '8/5', '13/5'), w('How many coasters?', '10', '25 3/5', '8')]} />),
  ], 25),
  section(C1, 'around', 'Detergent capfuls, ribbons into bows, pizzas at a party, a tin of paint and laps of a track.', { scene: 'market', sprites: ['shirt'] }, [
    s('detergent', 'A capful of detergent', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="This 2-litre bottle fills about 40 capfuls." visual={<Detergent />} qs={[w('How many litres in one cap? (2 ÷ 40)', '1/20 ℓ', '20 ℓ', '1/40 ℓ'), w('1/20 ℓ is how many millilitres?', '50 ml', '20 ml', '200 ml'), w('A half-load uses 1/2 a cap. How many half-loads from a full bottle?', '80', '20', '40')]} />),
    s('bows', 'Ribbon into bows', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="market" intro="A craft shop sells 3/4 m of satin ribbon. Each gift bow needs 1/8 m." visual={<DivBar a={[3, 4]} piece={[1, 8]} unit=" m" />} qs={[w('How many bows can you tie?', '6', '3/32', '8'), w('You need 9 bows. How much more ribbon?', '3/8 m', '1/8 m', '1 1/8 m')]} />),
    s('party', 'A pizza party', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="A class orders 3 large pizzas. Each person eats 3/8 of a pizza (3 slices of 8)." visual={row(<><Pizza slices={8} size={6} /><Pizza slices={8} size={6} /><Pizza slices={8} size={6} /></>)} qs={[w('3 ÷ 3/8 = 3 × ? ', '8/3', '3/8', '8'), w('How many people can eat?', '8', '9', '1 1/8'), w('There are 10 people. How many pizzas are needed? (10 × 3/8)', '3 3/4, so order 4', '3', '2 1/2, so order 3')]} />),
    s('paint', 'A tin of paint', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="class" intro="3/4 of a tin of paint is left. One coat on a door uses 1/8 of a tin." visual={<DivBar a={[3, 4]} piece={[1, 8]} caption={false} width={20} />} qs={[w('How many doors can get one coat?', '6', '3', '8'), w('Each door needs 2 coats. How many doors now?', '3', '6', '12')]} />),
    s('track', 'Laps of the park', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="park" intro="One lap of the park connector is 2/5 km. Grace wants to run 4 km." visual={<DivBar a={[4, 1]} piece={[2, 5]} unit=" km" />} qs={[w('How many laps?', '10', '8/5', '1 3/5'), w('Her brother runs 2 km. How many laps?', '5', '4/5', '10')]} />),
    s('rice', 'Cups of rice', 'TB 6 p. 21', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Each person eats 2/3 cup of uncooked rice. There are 4 cups left in the container." visual={<RecipeCard title="Steamed rice" serves="per person" items={[{ amount: '2/3 cup', what: 'rice' }, { amount: '1 cup', what: 'water' }]} />} qs={[w('How many people can be fed?', '6', '2 2/3', '8/3'), w('With 5 cups?', '7 1/2, so 7 people', '3 1/3', '7')]} />),
  ]),
  section(C1, 'think', 'Three children divide soya bean drink into cups. Who is right?', { scene: 'class', sprites: ['juice'] }, [
    s('vote', 'Who is correct?', 'TB 6 p. 21', () => (
      <ClaimVote
        prompt={<>There are 10 ℓ of soya bean drink. It is poured into cups holding 2/5 ℓ each. How many cups?</>}
        visual={<DivBar a={[10, 1]} piece={[2, 5]} caption={false} width={24} />}
        claims={[
          { who: 'ravi', text: '10 ÷ 2/5 = 10 × 2/5 = 4', right: false },
          { who: 'jessie', text: '10 ÷ 2/5 = 10 × 5/2 = 25', right: true },
          { who: 'bolt', text: '10 ÷ 2/5 = 1/10 × 2/5 … = 4', right: false },
        ]}
        why="To divide by 2/5, multiply by its reciprocal 5/2. Each cup is less than half a litre, so there must be more than 20 cups: 25 makes sense, 4 does not."
      />
    )),
  ]),
  section(C1, 'learnt', 'Fraction ÷ whole number, whole number ÷ fraction, fraction ÷ fraction.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 22', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: 'Divide by it = multiply by its reciprocal.' }}
        cards={[
          { head: 'fraction ÷ whole number', body: '1/3 ÷ 2 = 1/3 × 1/2 = 1/6', visual: <DivBar a={[1, 3]} share={2} caption={false} width={13} /> },
          { head: 'whole number ÷ fraction', body: '1 ÷ 1/3 = 1 × 3 = 3', visual: <DivBar a={[1, 1]} piece={[1, 3]} caption={false} width={13} /> },
          { head: 'fraction ÷ fraction', body: '1/3 ÷ 1/6 = 1/3 × 6 = 2', visual: <DivBar a={[1, 3]} piece={[1, 6]} caption={false} width={13} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 p. 22 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '3/5 ÷ 3 = ?', visual: <DivBar a={[3, 5]} share={3} caption={false} width={16} />, options: ['1/5', '9/5', '3/15'], answer: '1/5' },
          { prompt: '3 ÷ 1/4 = ?', visual: <DivBar a={[3, 1]} piece={[1, 4]} caption={false} width={16} />, options: ['12', '3/4', '7'], answer: '12' },
          { prompt: '5/6 ÷ 5/12 = ?', visual: <DivBar a={[5, 6]} piece={[5, 12]} caption={false} width={16} />, options: ['2', '25/72', '1/2'], answer: '2' },
        ]}
      />
    )),
  ]),
  letsTry(C1, 1, 'fxw', '7', 'Fraction ÷ whole number', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('a', 'Divide', 'TB 6 p. 7', () => <AskAbout tag="let’s try" scene="paper" intro="Give each answer in its simplest form." visual={eq('÷ n  =  × 1/n')} qs={[w('1/3 ÷ 4 = ?', '1/12', '4/3', '1/7'), w('3/5 ÷ 6 = ?', '1/10', '18/5', '3/30'), w('5/9 ÷ 5 = ?', '1/9', '25/9', '5/45'), w('7/8 ÷ 3 = ?', '7/24', '21/8', '7/11')]} />),
    s('b', 'Cake for two', 'TB 6 p. 7', () => <AskAbout tag="let’s try" scene="kitchen" intro="1/6 of a cake is shared equally between 2 people." visual={<DivBar a={[1, 6]} share={2} caption={false} width={18} />} qs={[w('How much cake does each person get?', '1/12', '1/3', '2/6')]} />),
    s('c', 'Ribbon pieces', 'TB 6 p. 7', () => <AskAbout tag="let’s try" scene="market" intro="9/10 m of ribbon is cut equally into 6 pieces." visual={<DivBar a={[9, 10]} share={6} caption={false} width={18} />} qs={[w('How long is each piece?', '3/20 m', '27/5 m', '9/60 m')]} />),
    s('d', 'Packets of sugar', 'TB 6 p. 7', () => <AskAbout tag="let’s try" scene="kitchen" intro="3/4 kg of sugar is packed equally into 3 packets." visual={<DivBar a={[3, 4]} share={3} caption={false} width={18} />} qs={[w('What is the mass of each packet?', '1/4 kg', '9/4 kg', '3/12 kg')]} />),
  ], [
    s('m1', 'Kaya toast', '', () => <AskAbout tag="try more" scene="kitchen" intro="2/5 of a jar of kaya is shared equally among 4 slices of toast." visual={<DivBar a={[2, 5]} share={4} caption={false} width={18} />} qs={[w('What fraction of the jar is on each slice?', '1/10', '8/5', '2/20')]} />),
    s('m2', 'Garden hose', '', () => <AskAbout tag="try more" scene="garden" intro="A 5/6 m garden hose offcut is cut into 5 equal pieces." visual={<DivBar a={[5, 6]} share={5} caption={false} width={18} />} qs={[w('How long is each piece?', '1/6 m', '25/6 m', '5/30 m')]} />),
    s('m3', 'Divide', '', () => <AskAbout tag="try more" scene="paper" intro="Simplest form, please." visual={eq('÷ n  =  × 1/n')} qs={[w('4/7 ÷ 2 = ?', '2/7', '8/7', '4/14'), w('9/10 ÷ 3 = ?', '3/10', '27/10', '9/30'), w('5/8 ÷ 10 = ?', '1/16', '50/8', '5/18')]} />),
  ]),
  letsTry(C1, 2, 'wxf', '10', 'Whole number ÷ fraction', { scene: 'kitchen', sprites: ['donut'] }, [
    s('a', 'Divide', 'TB 6 p. 10', () => <AskAbout tag="let’s try" scene="paper" intro="Multiply by the reciprocal." visual={eq('÷ a/b  =  × b/a')} qs={[w('6 ÷ 1/8 = ?', '48', '6/8', '14'), w('15 ÷ 5/6 = ?', '18', '12 1/2', '25/2'), w('4 ÷ 3/5 = ?', '6 2/3', '2 2/5', '12/5'), w('5 ÷ 7/8 = ?', '5 5/7', '4 3/8', '35/8')]} />),
    s('b', 'Pizzas for the boys', 'TB 6 p. 10', () => <AskAbout tag="let’s try" scene="kitchen" intro="12 pizzas were shared equally among some boys. Each boy received 1/4 of a pizza." visual={<DivBar a={[12, 1]} piece={[1, 4]} caption={false} width={24} />} qs={[w('How many boys were there?', '48', '3', '16')]} />),
    s('c', 'Filling a container', 'TB 6 p. 10', () => <AskAbout tag="let’s try" scene="kitchen" intro="An empty container holds 6 ℓ. A bottle holds 1/4 ℓ of water." visual={<DivBar a={[6, 1]} piece={[1, 4]} caption={false} width={22} />} qs={[w('How many bottles fill the container to the brim?', '24', '1 1/2', '10')]} />),
    s('d', 'Packets of peas', 'TB 6 p. 10', () => <AskAbout tag="let’s try" scene="market" intro="12 kg of peas are packed equally. Each packet has a mass of 3/5 kg." visual={<DivBar a={[12, 1]} piece={[3, 5]} caption={false} width={24} />} qs={[w('How many packets?', '20', '7 1/5', '36/5')]} />),
  ], [
    s('m1', 'Watering pots', '', () => <AskAbout tag="try more" scene="garden" intro="A watering can holds 2 ℓ. Each pot plant needs 1/4 ℓ." visual={<DivBar a={[2, 1]} piece={[1, 4]} caption={false} width={18} />} qs={[w('How many pots can one canful water?', '8', '1/2', '6')]} />),
    s('m2', 'Episodes', '', () => <AskAbout tag="try more" scene="night" intro="Each episode of a show is 3/4 h long." visual={<DivBar a={[3, 1]} piece={[3, 4]} caption={false} width={18} />} qs={[w('How many episodes in 3 h?', '4', '2 1/4', '9/4')]} />),
    s('m3', 'Divide', '', () => <AskAbout tag="try more" scene="paper" intro="Multiply by the reciprocal." visual={eq('÷ a/b  =  × b/a')} qs={[w('9 ÷ 3/4 = ?', '12', '6 3/4', '27/4'), w('7 ÷ 2/3 = ?', '10 1/2', '4 2/3', '14/3'), w('10 ÷ 5/9 = ?', '18', '5 5/9', '50/9')]} />),
  ]),
  letsTry(C1, 3, 'fxf', '13', 'Fraction ÷ fraction', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('a', 'Divide', 'TB 6 p. 13', () => <AskAbout tag="let’s try" scene="paper" intro="Multiply by the reciprocal, then simplify." visual={eq('a/b ÷ c/d  =  a/b × d/c')} qs={[w('1/3 ÷ 1/6 = ?', '2', '1/18', '1/2'), w('2/3 ÷ 2/9 = ?', '3', '4/27', '1/3'), w('4/10 ÷ 2/5 = ?', '1', '8/50', '4/25'), w('3/4 ÷ 1/8 = ?', '6', '3/32', '1/6'), w('2/9 ÷ 1/4 = ?', '8/9', '1/18', '9/8'), w('3/4 ÷ 1/3 = ?', '2 1/4', '1/4', '4/9')]} />),
    s('b', 'Pizza for friends', 'TB 6 p. 13', () => <AskAbout tag="let’s try" scene="kitchen" intro="Elena had 2/3 of a pizza. She gave each friend 1/3 of the whole pizza." visual={<DivBar a={[2, 3]} piece={[1, 3]} caption={false} width={18} />} qs={[w('How many friends?', '2', '2/9', '3')]} />),
    s('c', 'Popcorn packets', 'TB 6 p. 13', () => <AskAbout tag="let’s try" scene="market" intro="Yusof has 5/9 kg of popcorn. Each packet has a mass of 1/9 kg." visual={<DivBar a={[5, 9]} piece={[1, 9]} caption={false} width={18} />} qs={[w('How many packets?', '5', '5/81', '9')]} />),
    s('d', 'Glasses of juice', 'TB 6 p. 13', () => <AskAbout tag="let’s try" scene="kitchen" intro="A jug has 2/5 ℓ of orange juice. Each glass gets 1/10 ℓ." visual={<DivBar a={[2, 5]} piece={[1, 10]} caption={false} width={18} />} qs={[w('How many glasses?', '4', '2/50', '5')]} />),
  ], [
    s('m1', 'Cheese cubes', '', () => <AskAbout tag="try more" scene="kitchen" intro="3/4 of a block of cheese is cut into cubes, each 1/16 of the block." visual={<DivBar a={[3, 4]} piece={[1, 16]} caption={false} width={20} />} qs={[w('How many cubes?', '12', '3/64', '4')]} />),
    s('m2', 'Sand for a model', '', () => <AskAbout tag="try more" scene="beach" intro="9/10 kg of coloured sand is put into bottles of 3/10 kg each." visual={<DivBar a={[9, 10]} piece={[3, 10]} caption={false} width={18} />} qs={[w('How many bottles?', '3', '27/100', '1/3')]} />),
    s('m3', 'Divide', '', () => <AskAbout tag="try more" scene="paper" intro="Watch out: the answer can be less than 1." visual={eq('a/b ÷ c/d  =  a/b × d/c')} qs={[w('5/6 ÷ 1/3 = ?', '2 1/2', '5/18', '2/5'), w('1/4 ÷ 1/2 = ?', '1/2', '2', '1/8'), w('7/8 ÷ 7/16 = ?', '2', '49/128', '1/2')]} />),
  ]),
  letsTry(C1, 4, 'word', '20', 'Word problems', { scene: 'market', sprites: ['juice'] }, [
    s('a', 'Chocolate for friends', 'TB 6 p. 20', () => <AskAbout tag="let’s try" scene="kitchen" intro="Kelvin ate 1/3 of his bar of chocolate. He gave the rest equally to 4 friends." visual={<DivBar a={[2, 3]} share={4} caption={false} width={18} />} qs={[w('What fraction was left?', '2/3', '1/3', '3/4'), w('What fraction did each friend get?', '1/6', '1/12', '8/3')]} />),
    s('b', 'Ribbon for bows', 'TB 6 p. 20', () => <AskAbout tag="let’s try" scene="market" intro="A ribbon was 7/8 m long. 1/2 m tied a present. The rest made 6 equal bows." visual={<BarModel rows={[{ name: 'ribbon', parts: [{ v: '1/2 m', w: 4 }, { v: '6 bows', w: 3 }] }]} total={{ v: '7/8 m' }} />} qs={[w('How much ribbon was left?', '3/8 m', '1/4 m', '5/8 m'), w('How long was each bow?', '1/16 m', '1/8 m', '9/4 m')]} />),
    s('c', 'Slices of pizza', 'TB 6 p. 20', () => <AskAbout tag="let’s try" scene="kitchen" intro="Nadia’s mother gave 1/4 of a pizza to a neighbour. She cut the rest into slices, each 3/20 of the whole pizza." visual={<DivBar a={[3, 4]} piece={[3, 20]} caption={false} width={18} />} qs={[w('How many slices?', '5', '9/80', '3')]} />),
    s('d', 'Bags of marbles', 'TB 6 p. 20', () => <AskAbout tag="let’s try" scene="toyshop" intro="3/4 of the marbles are big, the rest small. Each red bag holds 1/12 of all the marbles (big ones); each blue bag holds 1/8 (small ones)." visual={row(<><DivBar a={[3, 4]} piece={[1, 12]} caption={false} width={13} /><DivBar a={[1, 4]} piece={[1, 8]} caption={false} width={13} /></>)} qs={[w('How many red bags?', '9', '3', '1/16'), w('How many bags altogether?', '11', '9', '12')]} />),
    s('e', 'Green paint', 'TB 6 p. 20', () => <AskAbout tag="let’s try" scene="class" intro="Isaac mixed 1 1/5 ℓ of blue paint and 2 4/5 ℓ of yellow paint. He poured it equally into cups of 1/4 ℓ." visual={<DivBar a={[4, 1]} piece={[1, 4]} caption={false} width={20} />} qs={[w('How many litres of green paint?', '4 ℓ', '3 ℓ', '3 4/5 ℓ'), w('How many cups?', '16', '1', '12')]} />),
  ], [
    s('m1', 'Birthday cake', '', () => <AskAbout tag="try more" scene="kitchen" intro="At a party, 3/8 of a cake was eaten. The rest was packed into boxes, each 1/8 of the cake." visual={<DivBar a={[5, 8]} piece={[1, 8]} caption={false} width={18} />} qs={[w('What fraction was left?', '5/8', '3/8', '1/2'), w('How many boxes?', '5', '3', '40')]} />),
    s('m2', 'Pocket money', '', () => <AskAbout tag="try more" scene="market" intro="Ruth spent 1/3 of her money on a book and 1/2 of it on lunch. She shared the rest equally between 2 charity tins." visual={<BarModel rows={[{ name: 'money', parts: [{ v: 'book', w: 2 }, { v: 'lunch', w: 3 }, { v: 'tins', w: 1 }] }]} />} qs={[w('What fraction is left?', '1/6', '5/6', '1/5'), w('What fraction went into each tin?', '1/12', '1/3', '1/8')]} />),
  ]),
  tool(C1, 'p6-fracdiv', 'Dividing fractions', 'Share a fraction equally, or count how many pieces of one fraction fit into another.', 'fxf', 'kitchen', ['cupcake'], () => <FracDivTool />),
]

// ===========================================================================
// Chapter 2: Ratio
// ===========================================================================

const c2: Deck[] = [
  section(C2, 'opener', 'Sugar to flour, egg to cheese: ratio compares quantities.', { scene: 'kitchen', sprites: ['sandwich'] }, [
    s('cake', 'Cups of sugar and flour', 'TB 6 p. 23', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'ravi', x: 14 }, { who: 'pip', x: 82, flip: true }]}
        lines={[
          { who: 'ravi', text: 'For this cake I use *1 cup of sugar for 2 cups of flour*.', show: <UnitBars rows={[{ name: 'sugar', units: 1 }, { name: 'flour', units: 2 }]} unit="1 cup" /> },
          { who: 'pip', text: 'If I use *2 cups of sugar*, how many cups of flour?', show: <UnitBars rows={[{ name: 'sugar', units: 2 }, { name: 'flour', units: 4 }]} unit="1 cup" /> },
          { who: 'ravi', text: '*4 cups*. The amounts doubled, but the *ratio 1 : 2* stays the same.', show: <RatioChain heads={['sugar', 'flour']} rows={[[1, 2], [2, 4]]} ops={['× 2']} /> },
          { who: 'pip', text: 'Egg and cheese sandwiches: *8 to 4*, or *2 to 1*? Let us find out!', show: eq('8 : 4 = 2 : 1') },
        ]}
      />
    )),
  ], 10),
  section(C2, 'ratio', 'A ratio compares two or three quantities: 3 : 4 is read “3 to 4”. Order matters.', { scene: 'market', sprites: ['melon'] }, [
    s('teach', 'What is a ratio?', 'TB 6 pp. 24–26', () => (
      <Teach
        title="Ratio compares quantities"
        scene="market"
        guide={{ who: 'jessie', text: 'Say it in the same order as the words.' }}
        cards={[
          { head: '3 yellow, 4 green balloons', body: 'yellow : green = 3 : 4 · green : yellow = 4 : 3', visual: <UnitBars rows={[{ name: 'yellow', units: 3, tone: 3 }, { name: 'green', units: 4, tone: 2 }]} size={16} /> },
          { head: 'a 5 kg durian, a 2 kg papaya', body: 'durian : papaya = 5 : 2 · papaya : total = 2 : 7', visual: <UnitBars rows={[{ name: 'durian', units: 5, tone: 2 }, { name: 'papaya', units: 2, tone: 0 }]} unit="1 kg" size={16} /> },
          { head: '4 oranges, 12 pears', body: 'Put them in equal groups: 1 unit to 3 units. oranges : pears = 1 : 3', visual: <UnitBars rows={[{ name: 'oranges', units: 1 }, { name: 'pears', units: 3, tone: 2 }]} unit="4" size={16} /> },
          { head: '3 pencils, 2 erasers, 5 rulers', body: 'pencils : erasers : rulers = 3 : 2 : 5', visual: eq('3 : 2 : 5') },
        ]}
      />
    )),
    s('savings', 'Four times as much', 'TB 6 p. 26', () => <AskAbout tag="ratio" scene="class" intro="Priya’s savings are 4 times Joel’s savings." visual={<UnitBars rows={[{ name: 'Priya', units: 4 }, { name: 'Joel', units: 1, tone: 1 }]} />} qs={[w('Priya’s savings : Joel’s savings = ?', '4 : 1', '1 : 4', '4 : 5'), w('Joel’s savings : total savings = ?', '1 : 5', '1 : 4', '5 : 1'), w('Total savings : Priya’s savings = ?', '5 : 4', '4 : 5', '5 : 1')]} />),
    s('order', 'Order matters', 'TB 6 p. 24', () => <AskAbout tag="ratio" scene="kitchen" intro="A recipe uses 1 cup of sugar and 2 cups of flour." visual={<UnitBars rows={[{ name: 'sugar', units: 1 }, { name: 'flour', units: 2, tone: 3 }]} unit="1 cup" />} qs={[w('sugar : flour = ?', '1 : 2', '2 : 1', '1 : 3'), w('flour : sugar = ?', '2 : 1', '1 : 2', '3 : 1'), w('sugar : total = ?', '1 : 3', '1 : 2', '3 : 1')]} />),
  ]),
  section(C2, 'equiv', 'Equivalent ratios: group the quantities, or divide every term by a common factor.', { scene: 'kitchen', sprites: ['sandwich'] }, [
    s('teach', 'Grouping', 'TB 6 pp. 28–30', () => (
      <Teach
        title="Equivalent ratios"
        scene="kitchen"
        guide={{ who: 'pip', text: 'Divide every term by the same number.' }}
        cards={[
          { head: '8 egg, 4 cheese sandwiches', body: '8 : 4 = 4 : 2 = 2 : 1. The sandwiches did not change — only how we group them.', visual: <RatioChain heads={['egg', 'cheese']} rows={[[8, 4], [4, 2], [2, 1]]} ops={['÷ 2', '÷ 2']} /> },
          { head: '12 squares, 8 circles', body: '12 : 8 = 6 : 4 = 3 : 2. 3 : 2 is in its simplest form.', visual: <RatioChain rows={[[12, 8], [6, 4], [3, 2]]} ops={['÷ 2', '÷ 2']} /> },
          { head: '4 blue, 6 red, 12 green clips', body: '4 : 6 : 12 = 2 : 3 : 6 (common factor 2)', visual: <RatioChain rows={[[4, 6, 12], [2, 3, 6]]} ops={['÷ 2']} /> },
          { head: 'simplest form', body: 'The only common factor left is 1.', visual: eq('3 : 2 · 2 : 3 : 6') },
        ]}
      />
    )),
    s('simplify', 'Simplify', 'TB 6 pp. 31–32', () => <AskAbout tag="equivalent ratios" scene="paper" intro="Divide by the highest common factor, or in steps." visual={(qi) => [<RatioChain key={0} heads={['motorcycles', 'bicycles']} rows={[[5, 15], ['?', '?']]} ops={['÷ 5']} />, <RatioChain key={1} heads={['brown', 'yellow']} rows={[[21, 6], ['?', '?']]} ops={['÷ 3']} />, <RatioChain key={2} heads={['Wei Jie’s', 'Chloe’s']} rows={[[72, 48], [9, 6], ['?', '?']]} ops={['÷ 8', '÷ 3']} />, <RatioChain key={3} heads={['A', 'B', 'C']} rows={[[15, 24, 18], ['?', '?', '?']]} ops={['÷ 3']} />][Math.min(qi, 3)]} qs={[w('5 motorcycles, 15 bicycles. Simplest form?', '1 : 3', '3 : 1', '5 : 15'), w('21 brown buttons, 6 yellow. Simplest form?', '7 : 2', '2 : 7', '21 : 6'), w('72 stickers to 48 stickers. Simplest form?', '3 : 2', '9 : 6', '2 : 3'), w('Ribbon pieces 15 cm, 24 cm, 18 cm. A : B : C?', '5 : 8 : 6', '15 : 24 : 18', '5 : 6 : 8')]} />),
    s('ways', 'More than one way', 'TB 6 p. 32', () => <AskAbout tag="math talk" scene="paper" intro="Two ways to simplify 72 : 48." visual={row(<><RatioChain rows={[[72, 48], [9, 6], [3, 2]]} ops={['÷ 8', '÷ 3']} /><RatioChain rows={[[72, 48], [3, 2]]} ops={['÷ 24']} /></>)} qs={[w('Do both ways give the same answer?', 'Yes, 3 : 2', 'No'), w('What is the highest common factor of 72 and 48?', '24', '8', '12')]} />),
  ]),
  section(C2, 'findeq', 'Find a missing term: multiply or divide every term by the same number.', { scene: 'kitchen', sprites: ['juice'] }, [
    s('lemonade', 'Lemonade for a party', 'TB 6 p. 34', () => <AskAbout tag="equivalent ratios" scene="kitchen" intro="Mrs Kang mixes 1 glass of lemon juice with every 5 glasses of sparkling water." visual={(qi) => (qi === 0 ? <RatioTable heads={['glasses of lemon juice', 'glasses of sparkling water']} cols={[[1, 5], [2, 10], [3, 15], [4, '?']]} hi={3} /> : <RatioChain heads={['lemon', 'water']} rows={[[1, 5], [4, '?']]} ops={['× 4']} />)} qs={[w('For 4 glasses of lemon juice, how many glasses of water?', '20', '9', '8'), w('1 : 5 = 4 : ?', '20', '8', '9')]} />),
    s('missing', 'Missing terms', 'TB 6 pp. 34–35', () => <AskAbout tag="equivalent ratios" scene="paper" intro="Find what each term was multiplied or divided by." visual={(qi) => [<RatioChain key={0} rows={[[5, 20], [1, '?']]} ops={['÷ 5']} />, <RatioChain key={1} rows={[[2, 3], ['?', 18]]} ops={['× 6']} />, <RatioChain key={2} rows={[[2, 4, 5], [8, '?', 20]]} ops={['× 4']} />, <RatioChain key={3} rows={[[20, 15], ['?', 3]]} ops={['÷ 5']} />, <RatioChain key={4} rows={[[49, 21, 28], ['?', '?', 4]]} ops={['÷ 7']} />][Math.min(qi, 4)]} qs={[w('5 : 20 = 1 : ?', '4', '15', '100'), w('2 : 3 = ? : 18', '12', '17', '6'), w('2 : 4 : 5 = 8 : ? : 20', '16', '10', '7'), w('? : 3 = 20 : 15', '4', '8', '5'), w('? : ? : 4 = 49 : 21 : 28', '7 : 3', '7 : 4', '49 : 21')]} />),
    s('talk', 'Ratios and fractions', 'TB 6 p. 41', () => <AskAbout tag="math talk" scene="paper" intro="Finding a missing term works like equivalent fractions." visual={row(<>{eq('1/4 = ?/24')}{eq('1 : 4 = ? : 24')}</>)} qs={[w('1/4 = ?/24', '6', '4', '20'), w('1 : 4 = ? : 24', '6', '4', '96'), w('7 : 21 = 1 : ?', '3', '14', '7')]} />),
    s('mix', 'Mix it yourself', 'TB 6 p. 34', () => <MixTool />),
  ]),
  section(C2, 'newr', 'Two ratios share a quantity: make that quantity the same in both, then join them.', { scene: 'class', sprites: ['coin'] }, [
    s('teach', 'Join two ratios', 'TB 6 p. 37', () => (
      <Teach
        title="Finding a new ratio"
        scene="class"
        guide={{ who: 'bolt', text: 'Make the shared quantity match.' }}
        cards={[
          { head: 'Haris : Huda = 2 : 3', body: '× 3 → 6 : 9', visual: <RatioChain heads={['Haris', 'Huda']} rows={[[2, 3], [6, 9]]} ops={['× 3']} /> },
          { head: 'Haris : Nurul = 6 : 5', body: 'Haris is already 6.', visual: <RatioChain heads={['Haris', 'Nurul']} rows={[[6, 5]]} ops={[]} /> },
          { head: 'join them', body: 'Haris : Huda : Nurul = 6 : 9 : 5', visual: <UnitBars rows={[{ name: 'Haris', units: 6 }, { name: 'Huda', units: 9, tone: 1 }, { name: 'Nurul', units: 5, tone: 2 }]} size={15} /> },
          { head: 'why?', body: 'The units must be the same size in both ratios before we can put them together.', visual: eq('6 : 9 : 5') },
        ]}
      />
    )),
    s('shapes', 'Squares, triangles, circles', 'TB 6 p. 37', () => <AskAbout tag="new ratios" scene="paper" intro="squares : triangles = 1 : 4 and squares : circles = 2 : 5." visual={row(<><RatioChain heads={['squares', 'triangles']} rows={[[1, 4], [2, '?']]} ops={['× 2']} /><RatioChain heads={['squares', 'circles']} rows={[[2, 5]]} ops={[]} /></>)} qs={[w('1 : 4 = 2 : ?', '8', '5', '6'), w('squares : triangles : circles = ?', '2 : 8 : 5', '1 : 4 : 5', '2 : 4 : 5'), w('triangles : circles = ?', '8 : 5', '4 : 5', '5 : 8')]} />),
  ]),
  section(C2, 'fracr', '1/2 of something is the ratio 1 : 2. Moving between fractions and ratios.', { scene: 'market', sprites: ['bag'] }, [
    s('teach', 'Fraction and ratio', 'TB 6 p. 39', () => (
      <Teach
        title="Fraction ↔ ratio"
        scene="class"
        guide={{ who: 'jessie', text: 'The units tell you both.' }}
        cards={[
          { head: 'Vikram has 1/2 as many as Rosa', body: 'Vikram : Rosa = 1 : 2. Rosa has twice as many.', visual: <UnitBars rows={[{ name: 'Vikram', units: 1 }, { name: 'Rosa', units: 2, tone: 1 }]} size={14} /> },
          { head: 'Felix has 3/5 of Lena’s marbles', body: 'Felix : Lena = 3 : 5. Lena has 5/3 of Felix’s.', visual: <UnitBars rows={[{ name: 'Felix', units: 3 }, { name: 'Lena', units: 5, tone: 1 }]} size={14} /> },
          { head: 'Felix : total', body: '3 : 8, so Felix has 3/8 of all the marbles.', visual: <UnitBars rows={[{ name: 'Felix', units: 3 }, { name: 'Lena', units: 5, tone: 1 }]} total="8 units" size={14} /> },
        ]}
      />
    )),
    s('powder', 'Packs of washing powder', 'TB 6 p. 40', () => <AskAbout tag="fraction and ratio" scene="market" intro="Pack A is 2 kg, Pack B is 5 kg and Pack C is 10 kg." visual={<UnitBars rows={[{ name: 'Pack A', units: 2 }, { name: 'Pack B', units: 5, tone: 1 }, { name: 'Pack C', units: 10, tone: 2 }]} unit="1 kg" />} qs={[w('Pack B is what fraction of Pack C?', '1/2', '2', '5/10 kg'), w('How many times as heavy as Pack A is Pack C?', '5', '1/5', '8'), w('mass of B : mass of A = ?', '5 : 2', '2 : 5', '5 : 7'), w('Pack B is what fraction of Pack A?', '5/2', '2/5', '2/7'), w('mass of A : total mass = ?', '2 : 17', '2 : 15', '1 : 8'), w('Pack A is what fraction of the total?', '2/17', '2/15', '17/2')]} />),
  ]),
  section(C2, 'word', 'Ratio word problems: draw units, find 1 unit, then answer.', { scene: 'class', sprites: ['coin'] }, [
    s('share', 'Sharing $50', 'TB 6 p. 42', () => <AskAbout tag="word problem" scene="market" intro="Kavya and Omar share $50 in the ratio 2 : 3." visual={<UnitBars rows={[{ name: 'Kavya', units: 2 }, { name: 'Omar', units: 3, tone: 1, label: '?' }]} total="$50" />} qs={[w('How many units in all?', '5', '2', '3'), w('1 unit = ?', '$10', '$25', '$5'), w('How much does Omar have?', '$30', '$20', '$10')]} />),
    s('canteen', '12 more boys', 'TB 6 p. 42', () => <AskAbout tag="word problem" scene="class" intro="boys : girls in the canteen = 7 : 4. There are 12 more boys than girls." visual={<UnitBars rows={[{ name: 'boys', units: 7 }, { name: 'girls', units: 4, tone: 1, label: '?' }]} diff={{ a: 0, b: 1, text: '12' }} />} qs={[w('The difference is how many units?', '3', '11', '4'), w('1 unit = ?', '4', '3', '12'), w('How many girls?', '16', '28', '12')]} />),
    s('coins', 'Coins', 'TB 6 p. 43', () => <AskAbout tag="word problem" scene="class" intro="Benedict has 21 coins. That is 3/7 of the number of coins Ivy has." visual={<UnitBars rows={[{ name: 'Benedict', units: 3, label: '21' }, { name: 'Ivy', units: 7, tone: 1, label: '?' }]} />} qs={[w('1 unit = ?', '7', '3', '21'), w('How many coins does Ivy have?', '49', '9', '28'), w('How many altogether?', '70', '49', '28')]} />),
    s('mass', 'Heavier by 6.5 kg', 'TB 6 p. 44', () => <AskAbout tag="word problem" scene="field" intro="Marcus’s mass is 5/4 of Sofia’s. Marcus is 6.5 kg heavier." visual={<UnitBars rows={[{ name: 'Marcus', units: 5 }, { name: 'Sofia', units: 4, tone: 1, label: '?' }]} diff={{ a: 0, b: 1, text: '6.5 kg' }} />} qs={[w('Marcus : Sofia = ?', '5 : 4', '4 : 5', '5 : 9'), w('1 unit = ?', '6.5 kg', '1.3 kg', '26 kg'), w('Sofia’s mass?', '26 kg', '32.5 kg', '6.5 kg')]} />),
    s('tickets', 'Concert tickets', 'TB 6 p. 45', () => <AskAbout tag="word problem" scene="night" intro="adult ticket : child ticket = 5 : 3. 2 adults and 3 children paid $76." visual={<UnitBars rows={[{ name: 'adult', units: 5 }, { name: 'adult', units: 5 }, { name: 'child', units: 3, tone: 1 }, { name: 'child', units: 3, tone: 1 }, { name: 'child', units: 3, tone: 1 }]} total="$76" size={22} />} qs={[w('How many units altogether? (10 + 9)', '19', '8', '15'), w('1 unit = ?', '$4', '$19', '$9.50'), w('Price of an adult ticket?', '$20', '$12', '$38'), w('How much for the 3 child tickets?', '$36', '$12', '$24')]} />),
    s('club', 'A computer club', 'TB 6 p. 46', () => <AskAbout tag="word problem" scene="class" intro="The number of boys is 2/5 of the number of girls. There are 24 fewer boys than girls. 1/2 of the girls are in Primary 6." visual={<UnitBars rows={[{ name: 'boys', units: 2 }, { name: 'girls', units: 5, tone: 1 }]} diff={{ a: 1, b: 0, text: '24' }} />} qs={[w('girls : boys = ?', '5 : 2', '2 : 5', '5 : 7'), w('3 units = 24, so 1 unit = ?', '8', '4', '12'), w('How many girls?', '40', '20', '16'), w('How many Primary 6 girls?', '20', '40', '12')]} />),
    s('art', 'At an art exhibition', 'TB 6 p. 47', () => <AskAbout tag="word problem" scene="class" intro="adults : boys = 3 : 2. The boys are 1/4 of the girls. There are 30 boys." visual={(qi) => (qi < 2 ? row(<><RatioChain heads={['adults', 'boys']} rows={[[3, 2]]} ops={[]} /><RatioChain heads={['boys', 'girls']} rows={[[1, 4], [2, 8]]} ops={['× 2']} /></>) : <UnitBars rows={[{ name: 'adults', units: 3 }, { name: 'boys', units: 2, tone: 1, label: '30' }, { name: 'girls', units: 8, tone: 2 }]} />)} qs={[w('boys : girls = ?', '1 : 4', '4 : 1', '2 : 4'), w('adults : boys : girls = ?', '3 : 2 : 8', '3 : 2 : 4', '3 : 1 : 4'), w('1 unit = ?', '15', '10', '30'), w('How many people in all? (13 units)', '195', '130', '390')]} />),
    s('cutlery', 'A drawer of cutlery', 'TB 6 p. 48', () => <AskAbout tag="word problem" scene="kitchen" intro="spoons : forks = 4 : 5. Butter knives are 2/3 of the forks. Spoons and butter knives make 66." visual={(qi) => (qi < 1 ? row(<><RatioChain heads={['spoons', 'forks']} rows={[[4, 5], [12, 15]]} ops={['× 3']} /><RatioChain heads={['knives', 'forks']} rows={[[2, 3], [10, 15]]} ops={['× 5']} /></>) : <UnitBars rows={[{ name: 'spoons', units: 12 }, { name: 'forks', units: 15, tone: 1 }, { name: 'knives', units: 10, tone: 2 }]} size={30} />)} qs={[w('spoons : forks : butter knives = ?', '12 : 15 : 10', '4 : 5 : 2', '4 : 5 : 3'), w('12 units + 10 units = 66, so 1 unit = ?', '3', '6', '5'), w('How many butter knives?', '30', '36', '45')]} />),
    s('equal', 'A third of one is four-fifths of the other', 'TB 6 p. 49', () => <AskAbout tag="word problem" scene="class" intro="1/3 of Shu Fen’s stickers equals 4/5 of Dinesh’s stickers. Shu Fen has 28 more." visual={<UnitBars rows={[{ name: 'Shu Fen', units: 12 }, { name: 'Dinesh', units: 5, tone: 1 }]} diff={{ a: 0, b: 1, text: '28' }} />} qs={[w('Make the equal parts the same: 1/3 = 4/12 and 4/5. Shu Fen : Dinesh = ?', '12 : 5', '3 : 5', '1 : 4'), w('7 units = 28, so 1 unit = ?', '4', '7', '28'), w('How many stickers does Dinesh have?', '20', '48', '35')]} />),
    s('area', 'Areas in a square', 'TB 6 p. 44', () => <AskAbout tag="word problem" scene="paper" intro="XY cuts a square in half. Area A is 8 cm², B is 24 cm², and C is the other half." visual={eq('A + B = C')} qs={[w('Area of C?', '32 cm²', '24 cm²', '16 cm²'), w('A : B : C in simplest form?', '1 : 3 : 4', '8 : 24 : 32', '1 : 3 : 2')]} />),
  ], 30),
  section(C2, 'around', 'Buy-3-get-1 buns, health points, cordial, concrete, bike gears, TV screens and map scales.', { scene: 'market', sprites: ['juice'] }, [
    s('buns', 'Buy 3, get 1 free', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="market" intro="A bakery has this promotion. Buns are $1.40 each." visual={<Poster shop="Golden Crust Bakery" big="BUY 3 BUNS" small="GET 1 FREE" lines={['any flavour · while stocks last']} />} qs={[w('paid buns : free buns = ?', '3 : 1', '1 : 3', '3 : 4'), w('To take home 12 buns, how many do you pay for?', '9', '12', '8'), w('How much do 12 buns cost?', '$12.60', '$16.80', '$11.20'), w('What fraction of the buns is free?', '1/4', '1/3', '3/4')]} />),
    s('points', 'Health points', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="park" intro="A health app gives a $5 supermarket voucher for every 750 points." visual={<Phone app="MoveMore" sub="your points" tone="#2f8a42"><div style={{ display: 'grid', gap: '0.4em', justifyItems: 'center', padding: '0.5em' }}><b style={{ fontSize: '2em' }}>3 000</b><small>points</small><span style={{ padding: '0.3em 0.6em', background: '#fff', borderRadius: '0.4em' }}>750 points = $5 voucher</span></div></Phone>} qs={[w('points : dollars = 750 : 5 = ? : 1', '150', '750', '3750'), w('How many dollars of vouchers for 3 000 points?', '$20', '$4', '$15'), w('How many points for a $35 voucher total?', '5 250', '3 750', '4 500')]} />),
    s('cordial', 'Diluting cordial', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="The back of a bottle of rose syrup says how to mix it." visual={<CordialLabel name="Bandung Rose Syrup" syrup={1} water={4} note="Makes about 3.75 ℓ of drink" />} qs={[w('syrup : water = ?', '1 : 4', '4 : 1', '1 : 5'), w('For 3 cups of syrup, how many cups of water?', '12', '7', '15'), w('What fraction of the drink is syrup?', '1/5', '1/4', '4/5'), w('A 750 ml bottle makes how much drink? (5 parts)', '3 750 ml', '3 000 ml', '1 500 ml')]} />),
    s('concrete', 'Mixing concrete', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="field" intro="Builders mix cement : sand : stones = 1 : 2 : 3 by bucket." visual={<UnitBars rows={[{ name: 'cement', units: 1, tone: 1 }, { name: 'sand', units: 2, tone: 3 }, { name: 'stones', units: 3, tone: 0 }]} unit="1 bucket" />} qs={[w('With 4 buckets of cement, how many buckets of stones?', '12', '7', '6'), w('A mixer holds 18 buckets. How many buckets of sand?', '6', '9', '3'), w('What fraction of the mix is cement?', '1/6', '1/3', '1/5')]} />),
    s('gears', 'Bicycle gears', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="park" intro="The chain joins a 48-tooth gear at the pedals to a 16-tooth gear at the back wheel." visual={<Gears front={48} rear={16} />} qs={[w('front teeth : back teeth in simplest form?', '3 : 1', '1 : 3', '48 : 16'), w('One turn of the pedals turns the back wheel how many times?', '3', '1/3', '16'), w('With a 24-tooth back gear, front : back = ?', '2 : 1', '1 : 2', '3 : 2')]} />),
    s('screen', 'Screens', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="night" intro="Most TV screens are 16 : 9 (width : height). Old ones were 4 : 3." visual={row(<><Screen w={16} h={9} label="16 : 9" /><Screen w={4} h={3} label="4 : 3" /></>)} qs={[w('A 16 : 9 screen is 80 cm wide. How tall is it?', '45 cm', '36 cm', '53 cm'), w('A 4 : 3 photo is 12 cm wide. How tall?', '9 cm', '16 cm', '8 cm'), w('Is 1920 : 1080 the same as 16 : 9?', 'Yes (÷ 120)', 'No')]} />),
    s('map', 'A map scale', 'TB 6 p. 51', () => <AskAbout tag="mathematics around us" scene="park" intro="On this map, 1 cm stands for 200 m." visual={<MapScale places={[{ name: 'school', at: [40, 30] }, { name: 'library', at: [118, 30], colour: '#1f6fd0' }, { name: 'MRT', at: [118, 84], colour: '#2f8a42' }]} />} qs={[w('map distance : real distance = 1 cm : 200 m. 4 cm on the map is …', '800 m', '204 m', '50 m'), w('The school is 3.9 cm from the library on the map. Real distance?', '780 m', '390 m', '7 800 m'), w('A 1 km walk is how long on the map?', '5 cm', '2 cm', '50 cm')]} />),
  ]),
  section(C2, 'think', 'Sides in the ratio 1 : 3 — are the areas in the ratio 1 : 3 too?', { scene: 'class', sprites: ['block'] }, [
    s('vote', 'Do you agree?', 'TB 6 p. 52', () => (
      <ClaimVote
        prompt={<>The sides of Square A and Square B are in the ratio 1 : 3. What about their areas?</>}
        visual={row(<><UnitBars rows={[{ name: 'A', units: 1 }]} size={6} /><UnitBars rows={[{ name: 'B', units: 3 }, { name: '', units: 3 }, { name: '', units: 3 }]} size={12} /></>)}
        claims={[
          { who: 'pip', text: 'The areas are 1 : 3 too.', right: false },
          { who: 'bolt', text: 'The areas are 1 : 9.', right: true },
        ]}
        why="Square A has an area of 1 × 1 = 1 unit². Square B has 3 × 3 = 9 units². Count them: 9 of A’s squares fit in B."
      />
    )),
  ]),
  section(C2, 'learnt', 'Ratio, equivalent ratios, missing terms, joining ratios, fraction and ratio.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 pp. 53–54', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'Same factor for every term!' }}
        cards={[
          { head: 'ratio', body: 'P : Q = 3 : 8 · P : Q : R = 3 : 8 : 15', visual: eq('3 : 8 : 15') },
          { head: 'equivalent ratios', body: '4 : 12 = 2 : 6 = 1 : 3', visual: <RatioChain rows={[[4, 12], [2, 6], [1, 3]]} ops={['÷ 2', '÷ 2']} /> },
          { head: 'missing terms', body: '7 : 4 = 28 : 16 · 1 : 5 = 3 : 15', visual: <RatioChain rows={[[7, 4], [28, 16]]} ops={['× 4']} /> },
          { head: 'new ratios', body: 'A : B = 1 : 2, B : C = 3 : 4 → A : B : C = 3 : 6 : 8', visual: eq('3 : 6 : 8') },
          { head: 'fraction and ratio', body: 'Tim saves 2/3 of what Ivy saves → 2 : 3', visual: <UnitBars rows={[{ name: 'Tim', units: 2 }, { name: 'Ivy', units: 3, tone: 1 }]} size={12} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 pp. 53–54 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Simplify 18 : 24.', visual: eq('18 : 24'), options: ['3 : 4', '9 : 12', '4 : 3'], answer: '3 : 4' },
          { prompt: '3 : 5 = ? : 35', visual: eq('3 : 5 = ? : 35'), options: ['21', '33', '7'], answer: '21' },
          { prompt: 'A : B = 2 : 3, B : C = 4 : 5. A : B : C = ?', visual: eq('A : B = 2 : 3 · B : C = 4 : 5'), options: ['8 : 12 : 15', '2 : 3 : 5', '8 : 3 : 5'], answer: '8 : 12 : 15' },
        ]}
      />
    )),
  ]),
  letsTry(C2, 1, 'ratio', '27', 'Ratio', { scene: 'market', sprites: ['melon'] }, [
    s('a', 'Buttons', 'TB 6 p. 27', () => <AskAbout tag="let’s try" scene="class" intro="There are 4 green buttons and 5 red buttons." visual={<UnitBars rows={[{ name: 'green', units: 4, tone: 2 }, { name: 'red', units: 5, tone: 4 }]} />} qs={[w('green : red = ?', '4 : 5', '5 : 4', '4 : 9'), w('red : green = ?', '5 : 4', '4 : 5', '5 : 9'), w('red : total = ?', '5 : 9', '4 : 9', '9 : 5')]} />),
    s('b', 'Ribbons', 'TB 6 p. 27', () => <AskAbout tag="let’s try" scene="market" intro="A blue ribbon is 8 m long and a red ribbon is 3 m long." visual={<UnitBars rows={[{ name: 'blue', units: 8, tone: 1 }, { name: 'red', units: 3, tone: 4 }]} unit="1 m" />} qs={[w('blue : red = ?', '8 : 3', '3 : 8', '8 : 11'), w('red : blue = ?', '3 : 8', '8 : 3', '3 : 11')]} />),
    s('c', 'Fruit in boxes', 'TB 6 p. 27', () => <AskAbout tag="let’s try" scene="market" intro="2 fruits go in each box: 5 boxes of pears and 3 boxes of mangoes." visual={<UnitBars rows={[{ name: 'pears', units: 5, tone: 2 }, { name: 'mangoes', units: 3, tone: 0 }]} unit="2" />} qs={[w('pears : mangoes = ?', '5 : 3', '10 : 3', '3 : 5')]} />),
    s('d', 'Pets', 'TB 6 p. 27', () => <AskAbout tag="let’s try" scene="farm" intro="There are 6 hamsters, 5 rabbits and 8 dogs." visual={eq('6 + 5 + 8 = 19')} qs={[w('hamsters : rabbits : dogs = ?', '6 : 5 : 8', '8 : 5 : 6', '6 : 5 : 19'), w('dogs : hamsters : total = ?', '8 : 6 : 19', '8 : 6 : 11', '6 : 8 : 19')]} />),
  ], [
    s('m1', 'At the hawker centre', '', () => <AskAbout tag="try more" scene="market" intro="A table has 3 bowls of laksa, 4 plates of chicken rice and 2 cups of sugarcane juice." visual={eq('3 + 4 + 2 = 9')} qs={[w('laksa : chicken rice = ?', '3 : 4', '4 : 3', '3 : 9'), w('juice : total = ?', '2 : 9', '2 : 7', '9 : 2'), w('chicken rice : juice : laksa = ?', '4 : 2 : 3', '3 : 4 : 2', '4 : 3 : 2')]} />),
    s('m2', 'Ages', '', () => <AskAbout tag="try more" scene="class" intro="A father is 3 times as old as his son." visual={<UnitBars rows={[{ name: 'father', units: 3 }, { name: 'son', units: 1, tone: 1 }]} />} qs={[w('son : father = ?', '1 : 3', '3 : 1', '1 : 4'), w('father : total = ?', '3 : 4', '3 : 1', '4 : 3')]} />),
  ]),
  letsTry(C2, 2, 'equiv', '33', 'Equivalent ratios', { scene: 'kitchen', sprites: ['sandwich'] }, [
    s('a', 'Marbles', 'TB 6 p. 33', () => <AskAbout tag="let’s try" scene="toyshop" intro="8 blue marbles and 16 red marbles." visual={<RatioChain heads={['blue', 'red']} rows={[[8, 16], ['?', '?']]} ops={['÷ 8']} />} qs={[w('blue : red in simplest form?', '1 : 2', '2 : 1', '8 : 16')]} />),
    s('b', 'Equivalent ratios', 'TB 6 p. 33', () => <AskAbout tag="let’s try" scene="paper" intro="Divide every term by the same number." visual={eq('÷ common factor')} qs={[w('10 : 15 = 2 : ?', '3', '5', '7'), w('12 : 27 = ? : 9', '4', '3', '6')]} />),
    s('c', 'Simplest form', 'TB 6 p. 33', () => <AskAbout tag="let’s try" scene="paper" intro="Write each ratio in its simplest form." visual={eq('simplest form')} qs={[w('36 : 8 = ?', '9 : 2', '18 : 4', '4 : 1'), w('24 : 18 = ?', '4 : 3', '8 : 6', '3 : 4'), w('4 : 6 : 30 = ?', '2 : 3 : 15', '2 : 3 : 10', '4 : 6 : 15'), w('10 : 25 : 40 = ?', '2 : 5 : 8', '2 : 5 : 10', '1 : 5 : 8')]} />),
    s('e', 'Stickers', 'TB 6 p. 33', () => <AskAbout tag="let’s try" scene="class" intro="Clara has 36 stickers and Aiden has 44." visual={<RatioChain heads={['Clara', 'Aiden']} rows={[[36, 44], ['?', '?']]} ops={['÷ 4']} />} qs={[w('Clara : Aiden = ?', '9 : 11', '11 : 9', '36 : 44')]} />),
    s('f', 'Spent and saved', 'TB 6 p. 33', () => <AskAbout tag="let’s try" scene="market" intro="Ethan had $2. He spent 70 cents and saved the rest. Change to cents first!" visual={<UnitBars rows={[{ name: 'spent', units: 7 }, { name: 'saved', units: 13, tone: 1 }]} unit="10¢" size={30} />} qs={[w('How much did he save, in cents?', '130', '70', '200'), w('spent : saved = ?', '7 : 13', '7 : 20', '70 : 2')]} />),
  ], [
    s('m1', 'Simplest form', '', () => <AskAbout tag="try more" scene="paper" intro="Write each in its simplest form." visual={eq('÷ HCF')} qs={[w('45 : 60 = ?', '3 : 4', '9 : 12', '4 : 3'), w('14 : 21 : 35 = ?', '2 : 3 : 5', '7 : 3 : 5', '2 : 3 : 7'), w('1 m : 40 cm = ?', '5 : 2', '1 : 40', '25 : 1')]} />),
    s('m2', 'Class of 40', '', () => <AskAbout tag="try more" scene="class" intro="A class of 40 has 18 boys." visual={eq('40 − 18 = 22 girls')} qs={[w('boys : girls = ?', '9 : 11', '18 : 40', '11 : 9'), w('girls : total = ?', '11 : 20', '22 : 18', '11 : 9')]} />),
  ]),
  letsTry(C2, 3, 'findeq', '36', 'Finding equivalent ratios', { scene: 'kitchen', sprites: ['tart'] }, [
    s('a', 'Missing number', 'TB 6 p. 36', () => <AskAbout tag="let’s try" scene="paper" intro="Find the missing number." visual={eq('× or ÷ every term')} qs={[w('3 : 7 = 12 : ?', '28', '16', '21'), w('2 : 5 = 12 : ?', '30', '15', '60'), w('4 : 9 = 20 : ?', '45', '25', '36')]} />),
    s('b', 'Three terms', 'TB 6 p. 36', () => <AskAbout tag="let’s try" scene="paper" intro="Find the missing numbers." visual={eq('× or ÷ every term')} qs={[w('5 : 3 : 4 = 30 : 18 : ?', '24', '20', '29'), w('8 : 2 : 3 = 32 : ? : 12', '8', '6', '26'), w('32 : 16 : 24 = 4 : ? : 3', '2', '4', '8'), w('8 : 9 : 11 = 24 : 27 : ?', '33', '30', '22')]} />),
    s('c', 'Boxes of tarts', 'TB 6 p. 36', () => <AskAbout tag="let’s try" scene="kitchen" intro="Each box has 6 strawberry tarts and 4 lemon tarts." visual={<RatioTable heads={['strawberry tarts', 'lemon tarts']} cols={[[6, 4], [12, 8], [18, '?'], [24, 16], ['?', 20]]} />} qs={[w('18 strawberry tarts. How many lemon tarts?', '12', '16', '14'), w('20 lemon tarts. How many strawberry tarts?', '30', '26', '24'), w('36 strawberry and 24 lemon tarts. How many boxes?', '6', '10', '5')]} />),
  ], [
    s('m1', 'Pancakes', '', () => <AskAbout tag="try more" scene="kitchen" intro="This recipe serves 4. You want to serve 6." visual={<RecipeCard title="Fluffy pancakes" serves="4" items={[{ amount: '2', what: 'eggs' }, { amount: '300 ml', what: 'milk' }, { amount: '200 g', what: 'flour' }]} />} qs={[w('4 : 6 = 2 : 3. How many eggs?', '3', '4', '6'), w('How much milk?', '450 ml', '600 ml', '400 ml'), w('How much flour?', '300 g', '250 g', '400 g')]} />),
    s('m2', 'Missing terms', '', () => <AskAbout tag="try more" scene="paper" intro="Find the missing number." visual={eq('× or ÷ every term')} qs={[w('6 : 11 = ? : 55', '30', '50', '11'), w('? : 8 : 3 = 35 : 56 : 21', '5', '7', '35')]} />),
  ]),
  letsTry(C2, 4, 'newr', '38', 'Finding new ratios', { scene: 'class', sprites: ['coin'] }, [
    s('a', 'Stickers', 'TB 6 p. 38', () => <AskAbout tag="let’s try" scene="class" intro="Harith : Tasha = 3 : 2. Harith : Jun = 4 : 3." visual={row(<><RatioChain heads={['Harith', 'Tasha']} rows={[[3, 2], [12, 8]]} ops={['× 4']} /><RatioChain heads={['Harith', 'Jun']} rows={[[4, 3], [12, 9]]} ops={['× 3']} /></>)} qs={[w('Harith : Tasha : Jun = ?', '12 : 8 : 9', '3 : 2 : 3', '12 : 2 : 3')]} />),
    s('b', 'A garden', 'TB 6 p. 38', () => <AskAbout tag="let’s try" scene="garden" intro="roses : orchids = 4 : 5. orchids : hibiscus = 3 : 4." visual={eq('make the orchids match: 15')} qs={[w('roses : orchids : hibiscus = ?', '12 : 15 : 20', '4 : 5 : 4', '4 : 15 : 4')]} />),
    s('c', 'Buns', 'TB 6 p. 38', () => <AskAbout tag="let’s try" scene="kitchen" intro="raisin : tuna = 2 : 1. raisin : kaya = 5 : 3." visual={eq('make the raisin buns match: 10')} qs={[w('tuna : kaya = ?', '5 : 6', '1 : 3', '6 : 5')]} />),
    s('d', 'Letters', 'TB 6 p. 38', () => <AskAbout tag="let’s try" scene="paper" intro="Make the shared letter the same." visual={eq('J : K = 5 : 6 · L : K = 2 : 3')} qs={[w('J : L : K = ?', '5 : 4 : 6', '5 : 2 : 6', '5 : 6 : 4'), w('P : Q = 2 : 5 and R : Q = 1 : 4. P : Q : R = ?', '8 : 20 : 5', '2 : 5 : 1', '8 : 5 : 20')]} />),
  ], [
    s('m1', 'Fruit stall', '', () => <AskAbout tag="try more" scene="market" intro="apples : pears = 5 : 2. pears : oranges = 3 : 4." visual={eq('make the pears match')} qs={[w('apples : pears : oranges = ?', '15 : 6 : 8', '5 : 2 : 4', '5 : 6 : 8')]} />),
    s('m2', 'Savings', '', () => <AskAbout tag="try more" scene="class" intro="Tim : Ana = 3 : 4. Ana : Wen = 6 : 7." visual={eq('make Ana match: 12')} qs={[w('Tim : Ana : Wen = ?', '9 : 12 : 14', '3 : 4 : 7', '9 : 6 : 7')]} />),
  ]),
  letsTry(C2, 5, 'fracr', '41', 'Fraction and ratio', { scene: 'market', sprites: ['bag'] }, [
    s('a', 'Parcels', 'TB 6 p. 41', () => <AskAbout tag="let’s try" scene="market" intro="Parcel A : Parcel B = 4 : 5 by mass." visual={<UnitBars rows={[{ name: 'Parcel A', units: 4 }, { name: 'Parcel B', units: 5, tone: 1 }]} />} qs={[w('A as a fraction of B?', '4/5', '5/4', '4/9'), w('B as a fraction of A?', '5/4', '4/5', '5/9')]} />),
    s('b', 'Two jugs', 'TB 6 p. 41', () => <AskAbout tag="let’s try" scene="kitchen" intro="The water in Jug X is 11/12 of the water in Jug Y." visual={<UnitBars rows={[{ name: 'Jug X', units: 11 }, { name: 'Jug Y', units: 12, tone: 1 }]} size={30} />} qs={[w('Y : X = ?', '12 : 11', '11 : 12', '12 : 23'), w('X as a fraction of the total?', '11/23', '11/12', '12/23'), w('Y as a fraction of X?', '12/11', '11/12', '23/11'), w('total : X = ?', '23 : 11', '11 : 23', '23 : 12')]} />),
    s('c', 'Ribbons', 'TB 6 p. 41', () => <AskAbout tag="let’s try" scene="market" intro="Pink 36 cm, red 42 cm, blue 14 cm." visual={<DataBoard title="Ribbons" head={['colour', 'length']} rows={[['pink', '36 cm'], ['red', '42 cm'], ['blue', '14 cm']]} />} qs={[w('Pink as a fraction of red, simplest form?', '6/7', '7/6', '36/42'), w('red : blue in simplest form?', '3 : 1', '1 : 3', '42 : 14'), w('blue : pink = ?', '7 : 18', '18 : 7', '14 : 36')]} />),
  ], [
    s('m1', 'Water bottles', '', () => <AskAbout tag="try more" scene="park" intro="Bottle P holds 3/8 of what Bottle Q holds." visual={<UnitBars rows={[{ name: 'P', units: 3 }, { name: 'Q', units: 8, tone: 1 }]} />} qs={[w('P : Q = ?', '3 : 8', '8 : 3', '3 : 11'), w('Q : total = ?', '8 : 11', '8 : 3', '11 : 8'), w('P as a fraction of the total?', '3/11', '3/8', '8/11')]} />),
  ]),
  letsTry(C2, 6, 'word', '50', 'Ratio word problems', { scene: 'class', sprites: ['coin'] }, [
    s('a', 'A workshop', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="class" intro="90 children are at a workshop. boys : girls = 3 : 7." visual={<UnitBars rows={[{ name: 'boys', units: 3 }, { name: 'girls', units: 7, tone: 1 }]} total="90" />} qs={[w('How many boys?', '27', '30', '9'), w('How many girls?', '63', '60', '70')]} />),
    s('b', 'Sharing money', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="market" intro="Hui Min and Arjun share some money in the ratio 5 : 3. Arjun gets $60 less." visual={<UnitBars rows={[{ name: 'Hui Min', units: 5 }, { name: 'Arjun', units: 3, tone: 1, label: '?' }]} diff={{ a: 0, b: 1, text: '$60' }} />} qs={[w('1 unit = ?', '$30', '$20', '$12'), w('How much did Arjun get?', '$90', '$150', '$60')]} />),
    s('c', 'Heights', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="class" intro="Bryan’s height is 7/6 of Jun’s. Bryan is 140 cm tall." visual={<UnitBars rows={[{ name: 'Bryan', units: 7, label: '140 cm' }, { name: 'Jun', units: 6, tone: 1, label: '?' }]} />} qs={[w('Bryan : Jun = ?', '7 : 6', '6 : 7', '7 : 13'), w('How tall is Jun?', '120 cm', '163 cm', '20 cm')]} />),
    s('d', 'Balloons', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="park" intro="Green balloons are 4/9 of red ones. There are 35 more red balloons." visual={<UnitBars rows={[{ name: 'red', units: 9, tone: 4 }, { name: 'green', units: 4, tone: 2 }]} diff={{ a: 0, b: 1, text: '35' }} />} qs={[w('red : green = ?', '9 : 4', '4 : 9', '9 : 13'), w('How many balloons altogether?', '91', '63', '35')]} />),
    s('e', 'Overlapping shapes', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="paper" intro="A square and a rectangle overlap. Part A is the square only, B the overlap, C the rectangle only. square : B = 5 : 3 and B : rectangle = 2 : 9." visual={eq('A = square − B · C = rectangle − B')} qs={[w('From square : B = 5 : 3, A : B = ?', '2 : 3', '5 : 3', '5 : 8'), w('From B : rectangle = 2 : 9, B : C = ?', '2 : 7', '2 : 9', '2 : 11'), w('A : B : C = ?', '4 : 6 : 21', '2 : 3 : 7', '10 : 6 : 27')]} />),
    s('f', 'Savings', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="class" intro="1/2 of Lena’s savings equals 3/4 of Omar’s savings. Omar saves $64." visual={<UnitBars rows={[{ name: 'Lena', units: 6 }, { name: 'Omar', units: 4, tone: 1, label: '$64' }]} />} qs={[w('Lena : Omar in simplest form?', '3 : 2', '2 : 3', '1 : 3'), w('How much does Lena save?', '$96', '$128', '$42.67')]} />),
    s('g', 'A community club', 'TB 6 p. 50', () => <AskAbout tag="let’s try" scene="park" intro="men : women = 3 : 4. Women are 3/5 of the children. There are 126 adults." visual={eq('women: 4 and 3 → make them 12')} qs={[w('men : women : children = ?', '9 : 12 : 20', '3 : 4 : 5', '3 : 12 : 20'), w('How many children?', '120', '126', '180')]} />),
  ], [
    s('m1', 'Library books', '', () => <AskAbout tag="try more" scene="class" intro="A library shelf has fiction : non-fiction = 5 : 3. There are 48 more fiction books." visual={<UnitBars rows={[{ name: 'fiction', units: 5 }, { name: 'non-fiction', units: 3, tone: 1 }]} diff={{ a: 0, b: 1, text: '48' }} />} qs={[w('How many books in all?', '192', '120', '96')]} />),
    s('m2', 'School funfair', '', () => <AskAbout tag="try more" scene="park" intro="Adult coupons : child coupons cost 4 : 3. 3 adults and 4 children paid $72." visual={eq('3 × 4 units + 4 × 3 units = 24 units')} qs={[w('1 unit = ?', '$3', '$4', '$6'), w('Price of a child coupon?', '$9', '$12', '$3')]} />),
  ]),
  tool(C2, 'p6-mix', 'Mixing in a ratio', 'Mix drinks, paint or concrete in a ratio, then make more batches.', 'findeq', 'kitchen', ['juice'], () => <MixTool />),
]

// ===========================================================================
// Chapter 3: Percentage
// ===========================================================================

const c3: Deck[] = [
  section(C3, 'opener', 'A tray of 5 medals: give one away, and the number goes down by 20%.', { scene: 'class', sprites: ['trophy'] }, [
    s('medals', 'Medals on a tray', 'TB 6 p. 55', () => (
      <Story
        scene="class"
        cast={[{ who: 'bolt', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'bolt', text: 'There are *5 medals* on the tray. We are giving *1 medal* away.', show: <ChangeBars before={5} after={4} names={['before', 'after']} /> },
          { who: 'jessie', text: '1 out of 5 is *1/5 = 20%*. The number of medals *decreases by 20%*.', show: <PercentBar segs={[{ pct: 20, label: 'given away' }, { pct: 80, label: 'left', colour: '#cfe8b6' }]} /> },
          { who: 'bolt', text: 'And if we *add 2 medals* to the 5?', show: <ChangeBars before={5} after={7} names={['before', 'after']} /> },
          { who: 'jessie', text: '2 out of 5 = *40% increase*. Always compare with what we had *at first*.', show: eq('2/5 × 100% = 40%') },
        ]}
      />
    )),
  ], 10),
  section(C3, 'whole', 'You know a part and its percentage: find 1%, then 100%.', { scene: 'market', sprites: ['coin'] }, [
    s('recap', 'Recap: percentages', 'TB 6 pp. 56–57', () => <AskAbout tag="recap" scene="paper" intro="1% means 1 out of 100." visual={(qi) => (qi < 2 ? <PercentGrid shaded={qi === 0 ? 43 : 22} /> : <SaleTag item="T-shirt" was="$40" off="20% OFF" />)} qs={[w('What percentage is shaded?', '43%', '57%', '4.3%'), w('11 out of 50 parts shaded. What percentage?', '22%', '11%', '50%'), w('20% off $40. What do you pay?', '$32', '$8', '$20'), w('$30 bag plus 9% GST?', '$32.70', '$39', '$2.70'), w('$1000 at 2% interest a year. After 1 year?', '$1020', '$1200', '$1002'), w('200 g as a percentage of 800 g?', '25%', '40%', '4%')]} />),
    s('teach', 'From a part to the whole', 'TB 6 pp. 58–59', () => (
      <Teach
        title="Finding the whole"
        scene="class"
        guide={{ who: 'pip', text: 'Go down to 1%, then up to 100%.' }}
        cards={[
          { head: '20% of the seats = 80', body: '1% = 80 ÷ 20 = 4 · 100% = 4 × 100 = 400 seats', visual: <RateArrows heads={['percentage', 'seats']} rows={[['20%', '80'], ['1%', '4'], ['100%', '400']]} ops={['÷ 20', '× 100']} /> },
          { head: 'spent $240, 70% left', body: 'spent = 30%. 30% = $240 → 1% = $8 → 100% = $800', visual: <PercentBar segs={[{ pct: 30, label: 'spent', value: '$240' }, { pct: 70, label: 'left', colour: '#cfe8b6' }]} width={18} /> },
          { head: '10% of a number is 5', body: '100% is 10 times as much: 5 × 10 = 50', visual: <RateArrows rows={[['10%', '5'], ['100%', '50']]} ops={['× 10']} /> },
        ]}
      />
    )),
    s('tv', 'Before the discount', 'TB 6 p. 60', () => <AskAbout tag="finding the whole" scene="market" intro="TVs are 20% off. Rosa paid $600 after the discount." visual={<PercentBar segs={[{ pct: 80, label: 'price paid', value: '$600', colour: '#cfe8b6' }, { pct: 20, label: 'discount' }]} />} qs={[w('$600 is what percentage of the usual price?', '80%', '20%', '120%'), w('1% = ?', '$7.50', '$6', '$30'), w('What was the usual price?', '$750', '$720', '$480')]} />),
    s('buttons', '48 more red buttons', 'TB 6 p. 60', () => <AskAbout tag="finding the whole" scene="class" intro="45% of the buttons are blue, the rest red. There are 48 more red buttons than blue." visual={<PercentBar segs={[{ pct: 45, label: 'blue', colour: '#3f81e8' }, { pct: 55, label: 'red', colour: '#ff8cb6' }]} />} qs={[w('What percentage are red?', '55%', '45%', '10%'), w('The difference is what percentage?', '10%', '55%', '100%'), w('How many buttons altogether?', '480', '4 800', '96')]} />),
    s('concert', 'Adults, girls and boys', 'TB 6 p. 61', () => <AskAbout tag="finding the whole" scene="night" intro="At a concert, 2/5 of the audience were adults, 25% were girls, and 70 were boys." visual={<PercentBar segs={[{ pct: 40, label: 'adults' }, { pct: 25, label: 'girls', colour: '#ff8cb6' }, { pct: 35, label: 'boys', value: '70', colour: '#3f81e8' }]} />} qs={[w('2/5 = ?%', '40%', '25%', '20%'), w('What percentage were boys?', '35%', '60%', '75%'), w('How many people altogether?', '200', '245', '350')]} />),
    s('talk', 'Same discount, same price?', 'TB 6 p. 61', () => <ClaimVote prompt={<>Shop A and Shop B both give 10% off the same shampoo. Do two customers pay the same?</>} visual={row(<><SaleTag item="Shop A" was="$12.90" off="10% OFF" /><SaleTag item="Shop B" was="$11.50" off="10% OFF" tone="#2f6fd8" /></>)} claims={[{ who: 'ravi', text: 'Yes, 10% off is 10% off.', right: false }, { who: 'pip', text: 'Only if the usual prices are the same.', right: true }]} why="10% of a bigger price is a bigger discount. Here Shop A takes off $1.29 and Shop B $1.15: you pay $11.61 and $10.35." />),
  ]),
  section(C3, 'change', 'Percentage increase or decrease = change ÷ amount at first × 100%.', { scene: 'market', sprites: ['cupcake'] }, [
    s('teach', 'Increase and decrease', 'TB 6 pp. 63–65', () => (
      <Teach
        title="Percentage change"
        scene="class"
        guide={{ who: 'bolt', text: 'Divide by what you had AT FIRST.' }}
        cards={[
          { head: '80 buns → 120 buns', body: 'increase 40. 40/80 × 100% = 50% increase', visual: <ChangeBars before={80} after={120} names={['Monday', 'Tuesday']} width={16} /> },
          { head: '280 members → 70 members', body: 'decrease 210. 210/280 × 100% = 75% decrease', visual: <ChangeBars before={280} after={70} names={['last year', 'this year']} width={16} /> },
          { head: '1374 → 1825 bottles', body: 'increase 451. 451/1374 × 100% ≈ 32.8%', visual: <ChangeBars before={1374} after={1825} names={['Jan', 'Feb']} width={16} /> },
        ]}
      />
    )),
    s('new', 'Find the new amount', 'TB 6 pp. 66–67', () => <AskAbout tag="percentage change" scene="class" intro="Work out the change first, or go straight to the new percentage." visual={(qi) => (qi < 2 ? <ChangeBars before={2200} after={2420} labels={{ after: '?' }} names={['last year', 'this year']} /> : <ChangeBars before={160} after={192} labels={{ before: '?', after: '?', change: '$32', pct: '20%' }} names={['before', 'after']} />)} qs={[w('Savings of $2200 increase by 10%. The increase is …', '$220', '$22', '$2420'), w('Savings this year?', '$2420', '$2210', '$2000'), w('A racket price goes up by 20%: that is $32. Price before?', '$160', '$192', '$64'), w('Price after the increase?', '$192', '$160', '$224')]} />),
    s('back', 'Find the amount at first', 'TB 6 p. 67', () => <AskAbout tag="percentage change" scene="field" intro="At a basketball match, some spectators left. The number went down by 30% to 210." visual={<ChangeBars before={300} after={210} labels={{ before: '?', after: '210' }} names={['at the start', 'later']} />} qs={[w('210 is what percentage of the start?', '70%', '30%', '130%'), w('1% = ?', '3', '7', '2.1'), w('How many spectators at the start?', '300', '273', '240')]} />),
    s('graph', 'Phones sold', 'TB 6 p. 68', () => <ReadLineGraph graph={{ title: 'Sale of Mobile Phones', cats: ['2020', '2021', '2022', '2023', '2024'], values: [300, 400, 560, 620, 500], step: 100, max: 700, axis: 'Number of mobile phones', catAxis: 'Year' }} intro="Read the graph." focus={[[1, 2], [1, 2], 4]} qs={[w('Increase from 2021 to 2022?', '160', '560', '40'), w('Percentage increase from 2021 to 2022?', '40%', '160%', '28.6%'), w('From 2024 to 2025 sales fell by 150. Percentage decrease?', '30%', '15%', '25%')]} />),
    s('tool', 'Change it yourself', 'TB 6 pp. 63–68', () => <ChangeTool />),
  ]),
  section(C3, 'word', 'Harder percentage problems: units, remainders and percentages of percentages.', { scene: 'market', sprites: ['cupcake'] }, [
    s('spent', 'Same amount spent', 'TB 6 p. 70', () => <AskAbout tag="word problem" scene="market" intro="Yan Ting spent 20% of her money, and Nadia spent 25% of hers. They spent the same amount and had $700 left in total." visual={<UnitBars rows={[{ name: 'Yan Ting', units: 5, label: '' }, { name: 'Nadia', units: 4, tone: 1 }]} partial={{ row: 1, units: 1, text: 'spent: 1 unit each' }} />} qs={[w('20% = 1/5 and 25% = 1/4. Units left altogether? (4 + 3)', '7', '9', '2'), w('1 unit = ?', '$100', '$70', '$140'), w('How much did they have at first? (9 units)', '$900', '$700', '$1600')]} />),
    s('muffins', 'Muffins and cupcakes', 'TB 6 p. 71', () => <AskAbout tag="word problem" scene="kitchen" intro="A bakery had 40 muffins and some cupcakes. It sold 6 muffins and 20% of the cupcakes. 50 were left." visual={<PercentBar whole="cupcakes" segs={[{ pct: 20, label: 'sold' }, { pct: 80, label: 'left', value: '?', colour: '#cfe8b6' }]} />} qs={[w('Muffins left?', '34', '46', '6'), w('Cupcakes left?', '16', '10', '44'), w('80% = 16, so how many cupcakes at first?', '20', '80', '12.8')]} />),
    s('stickers', 'Two-fifths and 45%', 'TB 6 p. 72', () => <AskAbout tag="word problem" scene="class" intro="Kelvin has 135 stickers. 2/5 of Kelvin’s stickers equals 45% of Huda’s." visual={<RateArrows heads={['percentage', 'stickers']} rows={[['45%', '54'], ['5%', '6'], ['100%', '120']]} ops={['÷ 9', '× 20']} />} qs={[w('2/5 of 135 = ?', '54', '27', '81'), w('45% of Huda’s stickers is 54. 5% = ?', '6', '9', '12'), w('How many stickers does Huda have?', '120', '240', '135')]} />),
    s('apples', 'Sold in the morning and afternoon', 'TB 6 p. 73', () => <AskAbout tag="word problem" scene="market" intro="A fruit seller sold 25% of the apples in the morning and 1/6 of the rest in the afternoon. 35 were left." visual={<BarModel rows={[{ name: 'apples', parts: [{ v: 'morning', w: 2 }, { v: 'afternoon', w: 1 }, { v: '35 left', w: 5 }] }]} />} qs={[w('25% = 1/4. If the morning is 2 units, the rest is …', '6 units', '4 units', '8 units'), w('5 units = 35, so 1 unit = ?', '7', '5', '35'), w('How many apples were sold? (3 units)', '21', '56', '14')]} />),
    s('tarts', 'Tarts at a fundraiser', 'TB 6 p. 74', () => <AskAbout tag="word problem" scene="park" intro="Mdm Siew sold 150 fruit tarts; 25% of the tarts sold were cheese tarts. She sold 40% of all she baked." visual={(qi) => (qi < 2 ? <PercentBar whole="tarts sold" segs={[{ pct: 75, label: 'fruit', value: '150' }, { pct: 25, label: 'cheese', colour: '#ffd23f' }]} /> : <PercentBar whole="tarts baked" segs={[{ pct: 40, label: 'sold', value: '200' }, { pct: 60, label: 'not sold', colour: '#cfe8b6' }]} />)} qs={[w('150 fruit tarts are what percentage of those sold?', '75%', '25%', '40%'), w('How many tarts were sold?', '200', '187.5', '600'), w('How many tarts did she bake?', '500', '800', '280')]} />),
    s('round', 'A percentage of a percentage', 'TB 6 p. 75', () => <AskAbout tag="word problem" scene="class" intro="20% of the buttons are red, the rest blue. 70% of the blue ones are square; the other 60 blue ones are round." visual={<PercentBar segs={[{ pct: 20, label: 'red', colour: '#ff8cb6' }, { pct: 56, label: 'blue square', colour: '#3f81e8' }, { pct: 24, label: 'blue round', value: '60', colour: '#9fd0ff' }]} />} qs={[w('What percentage are blue?', '80%', '70%', '20%'), w('70% of 80% = ?', '56%', '50%', '10%'), w('Blue round buttons are what percentage?', '24%', '30%', '10%'), w('How many buttons in all?', '250', '200', '300')]} />),
  ], 30),
  section(C3, 'around', 'Less waste, a phone battery, a download, a hawker price notice, a smaller chocolate bar and an electricity bill.', { scene: 'market', sprites: ['coin'] }, [
    s('waste', 'Less waste', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="park" intro="A news report on waste." visual={<NewsClip date="2024" headline="Waste generated falls 7%" body="Singapore generated about 6.86 million tonnes of waste in 2023, down from 7.39 million tonnes in 2022." source="Figures as reported in The Straits Times; this clipping is our own." />} qs={[w('How much less waste, in million tonnes?', '0.53', '0.7', '1.53'), w('0.53 ÷ 7.39 × 100% ≈ ?', '7%', '0.53%', '93%'), w('Is “7% lower” good news for the environment?', 'Yes, less waste', 'No, more waste')]} />),
    s('battery', 'Battery left', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="night" intro="A full charge lasts this phone about 20 hours." visual={row(<><Battery pct={35} left="about 7 h left" /><Battery pct={80} /></>)} qs={[w('35% of 20 h = ?', '7 h', '3.5 h', '13 h'), w('At 80%, about how long is left?', '16 h', '8 h', '4 h'), w('From 80% down to 35%: what percentage of a full charge was used?', '45%', '56%', '35%')]} />),
    s('download', 'A download', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="class" intro="A game update is downloading." visual={<Download name="Island Racers update" done={360} total={800} />} qs={[w('What percentage is done?', '45%', '36%', '55%'), w('How many MB are left?', '440 MB', '360 MB', '400 MB'), w('It downloads 40 MB a minute. Minutes to finish?', '11', '9', '20')]} />),
    s('prices', 'New prices at the stall', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="market" intro="A drinks stall puts up this notice." visual={<PriceNotice stall="Ah Seng Drinks Stall" from="1 March" items={[{ item: 'kopi', old: 1.2, now: 1.4 }, { item: 'teh tarik', old: 1.6, now: 1.8 }, { item: 'barley', old: 2, now: 2.2 }]} />} qs={[w('Barley goes up by $0.20. Percentage increase?', '10%', '20%', '9%'), w('Teh tarik: $0.20 more on $1.60. Percentage increase?', '12.5%', '20%', '11.1%'), w('Kopi: percentage increase, to 1 decimal place?', '16.7%', '14.3%', '20%'), w('Same $0.20 rise — why are the percentages different?', 'The prices at first are different', 'They are the same')]} />),
    s('choc', 'A smaller bar', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="market" intro="A chocolate bar used to be 200 g. Now it is 180 g, at the same price of $3.60." visual={<ChangeBars before={200} after={180} names={['last year', 'this year']} labels={{ before: '200 g', after: '180 g', change: '−20 g' }} />} qs={[w('Percentage decrease in mass?', '10%', '20%', '11.1%'), w('Price per 100 g last year?', '$1.80', '$2.00', '$3.60'), w('Price per 100 g now?', '$2.00', '$1.80', '$1.62'), w('Percentage increase in the price per 100 g, to 1 decimal place?', '11.1%', '10%', '20%')]} />),
    s('bill', 'An electricity bill', 'TB 6 p. 77', () => <AskAbout tag="mathematics around us" scene="class" intro="This month the family used 272 kWh. Last month they used 320 kWh." visual={<UtilityBill name="Koh Family" acct="8812-3301" period="1 Jun – 30 Jun" rows={[{ item: 'Electricity', usage: '272 kWh', rate: '$0.30 / kWh', amount: 81.6 }]} />} qs={[w('Decrease in kWh?', '48', '72', '592'), w('Percentage decrease?', '15%', '17.6%', '48%'), w('Next month they want another 10% less than 272 kWh. Target?', '244.8 kWh', '262 kWh', '231.2 kWh')]} />),
  ]),
  section(C3, 'think', 'Up 10%, then down 10%: back where you started?', { scene: 'space', sprites: ['star'] }, [
    s('vote', 'Is she correct?', 'TB 6 p. 77', () => (
      <ClaimVote
        prompt={<>A game score starts at 200 points. After round 1 it goes up by 10%. After round 2 it goes down by 10%.</>}
        visual={row(<><ChangeBars before={200} after={220} names={['start', 'round 1']} width={14} /><ChangeBars before={220} after={198} names={['round 1', 'round 2']} width={14} /></>)}
        claims={[
          { who: 'jessie', text: 'Up 10% and down 10% cancel out: 200 points.', right: false },
          { who: 'ravi', text: '200 → 220 → 198 points.', right: true },
        ]}
        why="The 10% decrease is 10% of 220, not of 200. 10% of 220 = 22, so 220 − 22 = 198."
      />
    )),
  ]),
  section(C3, 'learnt', 'Finding the whole, percentage increase and percentage decrease.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 6 p. 78', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'pip', text: 'Always compare with the amount at first.' }}
        cards={[
          { head: 'finding the whole', body: '40% = 80 beads → 1% = 2 → 100% = 200 beads', visual: <RateArrows rows={[['40%', '80'], ['1%', '2'], ['100%', '200']]} ops={['÷ 40', '× 100']} /> },
          { head: 'percentage increase', body: '50 → 60 members: 10/50 × 100% = 20%', visual: <ChangeBars before={50} after={60} names={['last year', 'this year']} width={14} /> },
          { head: 'percentage decrease', body: '50 fewer = 20% decrease → 100% = 250 packets', visual: <RateArrows rows={[['20%', '50'], ['100%', '250']]} ops={['× 5']} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 6 p. 78 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '15% of a number is 45. What is the number?', visual: <PercentBar segs={[{ pct: 15, label: '45' }, { pct: 85, label: '', colour: '#cfe8b6' }]} width={18} />, options: ['300', '675', '30'], answer: '300' },
          { prompt: '$60 → $75. Percentage increase?', visual: <ChangeBars before={60} after={75} width={16} />, options: ['25%', '15%', '20%'], answer: '25%' },
          { prompt: 'After a 40% discount a bag costs $48. Usual price?', visual: <SaleTag item="bag" was="?" off="40% OFF" now="$48" />, options: ['$80', '$67.20', '$120'], answer: '$80' },
        ]}
      />
    )),
  ]),
  letsTry(C3, 1, 'whole', '62', 'Finding the whole', { scene: 'market', sprites: ['coin'] }, [
    s('a', 'Red paper clips', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="class" intro="5% of Grace’s paper clips are red. She has 10 red ones." visual={<RateArrows rows={[['5%', '10'], ['100%', '?']]} ops={['× 20']} />} qs={[w('How many paper clips altogether?', '200', '50', '500')]} />),
    s('b', 'A number', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="paper" intro="20% of a number is 120." visual={<PercentBar segs={[{ pct: 20, label: '120' }, { pct: 80, label: '', colour: '#cfe8b6' }]} />} qs={[w('What is the number?', '600', '24', '144')]} />),
    s('c', 'Buns left', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="kitchen" intro="After selling 60 buns, a baker had 25% of her buns left." visual={<PercentBar segs={[{ pct: 75, label: 'sold', value: '60' }, { pct: 25, label: 'left', colour: '#cfe8b6' }]} />} qs={[w('How many buns at first?', '80', '240', '75')]} />),
    s('d', 'A laptop', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="market" intro="Farah bought a laptop for $1050 after a 30% discount." visual={<SaleTag item="laptop" was="?" off="30% OFF" now="$1050" />} qs={[w('What was the price before the discount?', '$1500', '$1365', '$3500')]} />),
    s('e', 'A race', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="park" intro="Dinesh has done 35% of his race after running 14 km." visual={<PercentBar segs={[{ pct: 35, label: 'run', value: '14 km' }, { pct: 65, label: 'still to run', colour: '#cfe8b6' }]} />} qs={[w('How long is the race?', '40 km', '49 km', '4.9 km'), w('How much further must he run?', '26 km', '35 km', '21 km')]} />),
    s('f', 'Buttons in a box', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="class" intro="3/4 of the buttons are yellow, 20% are red, and 35 are blue." visual={<PercentBar segs={[{ pct: 75, label: 'yellow', colour: '#ffd23f' }, { pct: 20, label: 'red', colour: '#ff8cb6' }, { pct: 5, label: '', value: '35', colour: '#3f81e8' }]} />} qs={[w('What percentage are blue?', '5%', '15%', '25%'), w('How many buttons in the box?', '700', '175', '350')]} />),
    s('g', 'A school camp', 'TB 6 p. 62', () => <AskAbout tag="let’s try" scene="field" intro="60% of the students at a camp are girls. There are 32 fewer boys than girls." visual={<PercentBar segs={[{ pct: 60, label: 'girls', colour: '#ff8cb6' }, { pct: 40, label: 'boys', colour: '#3f81e8' }]} />} qs={[w('The difference is what percentage?', '20%', '40%', '60%'), w('How many students?', '160', '80', '53')]} />),
  ], [
    s('m1', 'Phone storage', '', () => <AskAbout tag="try more" scene="class" intro="Photos take up 18 GB. That is 15% of the phone’s storage." visual={<RateArrows rows={[['15%', '18 GB'], ['5%', '6 GB'], ['100%', '?']]} ops={['÷ 3', '× 20']} />} qs={[w('How much storage does the phone have?', '120 GB', '270 GB', '27 GB')]} />),
    s('m2', 'Sale shoes', '', () => <AskAbout tag="try more" scene="market" intro="Running shoes are 35% off. Tara paid $78." visual={<SaleTag item="running shoes" was="?" off="35% OFF" now="$78" />} qs={[w('$78 is what percentage of the usual price?', '65%', '35%', '135%'), w('Usual price?', '$120', '$105.30', '$222.86')]} />),
  ]),
  letsTry(C3, 2, 'change', '69', 'Percentage increase and decrease', { scene: 'market', sprites: ['cupcake'] }, [
    s('a', 'A quiz score', 'TB 6 p. 69', () => <AskAbout tag="let’s try" scene="class" intro="Ivy scored 25 points. A bonus question gave her 12 more." visual={<ChangeBars before={25} after={37} />} qs={[w('Percentage increase?', '48%', '12%', '32.4%')]} />),
    s('b', 'Pay rise', 'TB 6 p. 69', () => <AskAbout tag="let’s try" scene="class" intro="Mr Rahim earned $80 000 last year and $98 000 this year." visual={<ChangeBars before={80000} after={98000} names={['last year', 'this year']} />} qs={[w('Percentage increase?', '22.5%', '18%', '18.4%')]} />),
    s('c', 'Phones in April', 'TB 6 p. 69', () => <AskAbout tag="let’s try" scene="market" intro="A shop sold 60 phones in March. Sales fell by 15% in April." visual={<ChangeBars before={60} after={51} labels={{ after: '?' }} names={['March', 'April']} />} qs={[w('How many phones in April?', '51', '45', '9')]} />),
    s('d', 'Library books', 'TB 6 p. 69', () => <ReadBarGraph graph={{ title: 'Books Borrowed by Students', cats: ['Jan', 'Feb', 'Mar'], series: [{ name: 'books', colour: '#3f81e8', values: [100, 120, 60] }], step: 20, max: 160, axis: 'Number of books', catAxis: 'Month' }} intro="Read the bar graph." focus={[{ cat: 2 }, { cat: 2 }]} qs={[w('Decrease from February to March?', '60', '120', '40'), w('Percentage decrease?', '50%', '60%', '100%')]} />),
    s('e', 'A blouse', 'TB 6 p. 69', () => <AskAbout tag="let’s try" scene="market" intro="A blouse’s price fell by 25%. That was $9." visual={<ChangeBars before={36} after={27} labels={{ before: '?', after: '?', change: '$9', pct: '25%' }} />} qs={[w('Price before?', '$36', '$27', '$45'), w('Price after?', '$27', '$36', '$18')]} />),
    s('f', 'More stickers', 'TB 6 p. 69', () => <AskAbout tag="let’s try" scene="class" intro="Kai had 250 stickers. After a gift, he had 40% more." visual={<ChangeBars before={250} after={350} labels={{ after: '?' }} />} qs={[w('How many stickers in the end?', '350', '290', '100')]} />),
  ], [
    s('m1', 'Bus passengers', '', () => <AskAbout tag="try more" scene="rail" intro="A bus had 48 passengers. At the interchange, 36 got off." visual={<ChangeBars before={48} after={12} />} qs={[w('Percentage decrease?', '75%', '36%', '25%')]} />),
    s('m2', 'Rent', '', () => <AskAbout tag="try more" scene="class" intro="A shop’s rent of $3 200 a month goes up by 6%." visual={<ChangeBars before={3200} after={3392} labels={{ after: '?' }} />} qs={[w('New rent?', '$3 392', '$3 206', '$3 520')]} />),
  ]),
  letsTry(C3, 3, 'word', '76', 'More word problems', { scene: 'market', sprites: ['coin'] }, [
    s('a', 'Spending in July', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="market" intro="Omar spent $600 in June. In July his spending fell by 20%." visual={<ChangeBars before={600} after={480} labels={{ after: '?' }} names={['June', 'July']} />} qs={[w('How much in July?', '$480', '$580', '$120')]} />),
    s('b', 'Paper clips', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="class" intro="100 yellow clips. 30% are green. There are 20 more red than green." visual={<PercentBar segs={[{ pct: 30, label: 'green', colour: '#4fc35a' }, { pct: 30, label: 'red = green', colour: '#ff8cb6' }, { pct: 40, label: 'yellow + 20 extra red', colour: '#ffd23f' }]} />} qs={[w('Red and green make 60% plus 20 clips. So 40% = 100 + 20 = ?', '120', '100', '80'), w('How many clips in all?', '300', '250', '333')]} />),
    s('c', 'Same amount spent', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="market" intro="Aiden spent 30% of his money; Rosa spent 60% of hers. They spent the same amount and had $144 left in total." visual={eq('30% = 3/10 · 60% = 3/5 = 6/10')} qs={[w('If each spent 6 units, Aiden had 20 units and Rosa 10 units. Units left?', '18', '30', '12'), w('How much did they have at first?', '$240', '$144', '$360')]} />),
    s('d', 'At the zoo', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="farm" intro="75 adults and some children were at the zoo. 25 adults and 30% of the children left. 260 people remained." visual={eq('50 adults + 70% of the children = 260')} qs={[w('70% of the children = ?', '210', '235', '182'), w('How many children in the morning?', '300', '210', '371')]} />),
    s('e', 'Beads', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="toyshop" intro="3/7 of Sofia’s beads equals 30% of Nora’s. Sofia has 140 beads." visual={eq('3/7 × 140 = 30% of Nora’s')} qs={[w('3/7 of 140 = ?', '60', '20', '42'), w('How many beads does Nora have?', '200', '180', '600')]} />),
    s('f', 'Cookies', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="kitchen" intro="Chloe ate 20% of her cookies and gave 1/5 of the rest to a neighbour. 96 were left." visual={<BarModel rows={[{ name: 'cookies', parts: [{ v: 'ate', w: 5 }, { v: 'gave', w: 4 }, { v: '96 left', w: 16 }] }]} />} qs={[w('How many cookies did she bake?', '150', '120', '144')]} />),
    s('g', 'Yellow clips', 'TB 6 p. 76', () => <AskAbout tag="let’s try" scene="class" intro="40% of the clips are white, the rest yellow. 25% of the yellow ones are large; 180 small yellow ones." visual={<PercentBar segs={[{ pct: 40, label: 'white', colour: '#e7eaf1' }, { pct: 15, label: 'large yellow', colour: '#ffb000' }, { pct: 45, label: 'small yellow', value: '180', colour: '#ffd23f' }]} />} qs={[w('Small yellow clips are what percentage?', '45%', '75%', '60%'), w('How many clips in all?', '400', '240', '300')]} />),
  ], [
    s('m1', 'A sale', '', () => <AskAbout tag="try more" scene="market" intro="A shop sold 30% of its stock of 600 umbrellas on Monday and 25% of the rest on Tuesday." visual={eq('600 → 30% sold → 25% of the rest sold')} qs={[w('How many were left after Monday?', '420', '180', '450'), w('How many were left after Tuesday?', '315', '270', '105')]} />),
  ]),
  tool(C3, 'p6-change', 'Percentage change', 'Increase or decrease an amount by a percentage, or work back to the amount at first.', 'change', 'market', ['coin'], () => <ChangeTool />),
]

export const P6_DECKS_A: Deck[] = [...c1, ...c2, ...c3]
