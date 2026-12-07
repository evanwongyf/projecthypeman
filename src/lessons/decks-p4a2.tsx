import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { opts } from './p3'
import { DataTable, DotSet, FracAddSub2, FracCompare, FracLine, FracOfSet, FracOfSetName, FracOrderX, FracStrip, MixImp, Pies } from './p4'
import { AngleOnProtractor, AngleSense, CornerSplit, DrawAngle, GridComplete, LetteredShape, MeasureAngle, NameAngle, NamedAngle, Quad, UnknownAngle } from './p4b'

/**
 * Primary Mathematics Textbook 4A, chapters 5 to 8: Fractions (I) and (II),
 * Angles, and Rectangles and Squares. The book's maths and numbers; our own
 * people, things and stories.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P4_CHAPTERS_A2: Chapter[] = [
  chapter(5, 'Fractions (I)', 'pp. 83–98', [
    ['opener', 'Chapter Opener', 'p. 83'],
    ['mixed', 'Mixed Numbers', 'pp. 84–86'],
    ['improper', 'Improper Fractions', 'pp. 87–88'],
    ['convert', 'Mixed Numbers and Improper Fractions', 'pp. 89–91'],
    ['compare', 'Comparing and Ordering Fractions', 'pp. 92–94'],
    ['around', 'Mathematics Around Us', 'p. 95'],
    ['think', 'Thinking Aloud', 'p. 95'],
    ['learnt', 'What Have I Learnt?', 'pp. 96–98'],
  ], '4A'),
  chapter(6, 'Fractions (II)', 'pp. 99–118', [
    ['opener', 'Chapter Opener', 'p. 99'],
    ['addsub', 'Addition and Subtraction', 'pp. 100–106'],
    ['word1', 'Word Problems', 'pp. 107–108'],
    ['set', 'Fraction of a Set', 'pp. 108–111'],
    ['word2', 'Word Problems', 'pp. 112–115'],
    ['around', 'Mathematics Around Us', 'p. 115'],
    ['think', 'Thinking Aloud', 'pp. 116–117'],
    ['learnt', 'What Have I Learnt?', 'p. 118'],
  ], '4A'),
  chapter(7, 'Angles', 'pp. 119–132', [
    ['opener', 'Chapter Opener', 'p. 119'],
    ['naming', 'Naming Angles', 'pp. 120–122'],
    ['measure', 'Measuring Angles', 'pp. 123–127'],
    ['drawing', 'Drawing Angles', 'pp. 128–129'],
    ['around', 'Mathematics Around Us', 'p. 130'],
    ['think', 'Thinking Aloud', 'p. 130'],
    ['learnt', 'What Have I Learnt?', 'pp. 131–132'],
  ], '4A'),
  chapter(8, 'Rectangles and Squares', 'pp. 133–146', [
    ['opener', 'Chapter Opener', 'p. 133'],
    ['properties', 'Properties of Rectangles and Squares', 'pp. 134–137'],
    ['drawing', 'Drawing Rectangles and Squares', 'pp. 138–143'],
    ['around', 'Mathematics Around Us', 'p. 144'],
    ['think', 'Thinking Aloud', 'p. 145'],
    ['learnt', 'What Have I Learnt?', 'p. 146'],
  ], '4A'),
]

const [C5, C6, C7, C8] = P4_CHAPTERS_A2

// ===========================================================================
// Chapter 5: Fractions (I)
// ===========================================================================

const c5: Deck[] = [
  section(C5, 'opener', 'Pizzas cut into quarters at a party: more than one whole pizza, and some left over. How do we write that?', { scene: 'kitchen', sprites: ['melon', 'melon'] }, [
    s('party', 'Pizza party', 'TB 4A p. 83', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'bolt', x: 16 }, { who: 'jessie', x: 80, flip: true }]}
        lines={[
          { who: 'bolt', text: 'After the party there is *1 whole pizza* and *3 quarters* of another one left.', show: <Pies f={[7, 4]} /> },
          { who: 'jessie', text: 'We write that as *1 3/4*: a whole number and a fraction. It is a *mixed number*.', show: eq('1 + 3/4 = 1 3/4') },
          { who: 'bolt', text: 'Or I count the quarters: 4 + 3 = *7 quarters*, so *7/4*. The numerator is bigger than the denominator!', show: <FracLine to={2} d={4} points={[{ f: [7, 4], label: '1 3/4 = 7/4' }]} tickLabels="improper" /> },
          { who: 'jessie', text: 'That is an *improper fraction*. Same amount of pizza, two ways to write it.', show: eq('1 3/4 = 7/4') },
        ]}
      />
    ), ['Where do we see more than one whole? Cups of flour in a recipe, hours of a movie, kilometres run.']),
  ], 10),
  section(C5, 'mixed', 'A mixed number is a whole number and a proper fraction. Put mixed numbers on a number line; simplify the fraction part.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('recap', 'Recap: fractions of a whole', 'TB 4A p. 84', () => <AskAbout tag="recap" scene="kitchen" visual={<FracStrip f={[3, 4]} label="3/4" />} qs={[w('What fraction is shaded?', '3/4', '1/4', '4/3'), w('Which is equal to 2/4?', '1/2', '2/8', '4/2'), w('Which is greater, 2/3 or 2/5?', '2/3', '2/5')]} />),
    s('teach', 'Mixed numbers', 'TB 4A pp. 84–85', () => (
      <Teach
        title="Whole and part together"
        scene="sky"
        guide={{ who: 'pip', text: 'Read 3 5/8 as “three and five-eighths”.' }}
        cards={[
          { head: '1 3/4', body: '1 whole and 3 quarters. “One and three-quarters.”', visual: <Pies f={[7, 4]} /> },
          { head: '3 5/8', body: '3 wholes and 5 eighths.', visual: <Pies f={[29, 8]} size={3} /> },
          { head: '2 1/2 on a number line', body: '2 1/2 is halfway between 2 and 3.', visual: <FracLine to={3} d={2} points={[{ f: [5, 2], label: '2 1/2' }]} /> },
          { head: 'simplest form', body: '3 4/10 = 3 2/5: simplify only the fraction part.', visual: eq('3 4/10 = 3 2/5') },
        ]}
      />
    )),
    s('line', 'On a number line', 'TB 4A p. 86', () => <AskAbout tag="mixed numbers" scene="paper" visual={<FracLine to={3} d={5} points={[{ f: [8, 5], label: 'A' }, { f: [13, 5], label: 'B', colour: '#3f81e8' }]} />} qs={[w('What mixed number does A show?', '1 3/5', '1 2/5', '3/5'), w('What mixed number does B show?', '2 3/5', '3 3/5', '2 2/5'), w('How many fifths from A to B?', 5, 3, 10)]} />),
    s('simplify', 'Simplest form', 'TB 4A p. 86 · more', () => <AskAbout tag="simplest form" scene="paper" visual={<Pies f={[18, 8]} size={3} />} qs={[w('2 2/8 in its simplest form is …', '2 1/4', '1 1/4', '2 2/4'), w('4 6/9 in its simplest form is …', '4 2/3', '4 1/3', '2 2/3'), w('1 5/10 in its simplest form is …', '1 1/2', '1 1/5', '5/10')]} />),
  ]),
  section(C5, 'improper', 'An improper fraction has a numerator equal to or greater than its denominator: 4/4 is 1, 7/4 is more than 1.', { scene: 'kitchen', sprites: ['melon'] }, [
    s('teach', 'Halves, quarters and fifths', 'TB 4A p. 87', () => (
      <Teach
        title="Counting more than a whole"
        scene="sky"
        guide={{ who: 'ravi', text: 'Keep counting the pieces past one whole.' }}
        cards={[
          { head: '3 halves = 3/2', body: '2 halves make 1 whole; 1 more half.', visual: <Pies f={[3, 2]} /> },
          { head: '5 quarters = 5/4', body: 'The numerator 5 is greater than the denominator 4.', visual: <Pies f={[5, 4]} /> },
          { head: '7 fifths = 7/5', body: 'On a number line, 7/5 is beyond 1.', visual: <FracLine to={2} d={5} points={[{ f: [7, 5], label: '7/5' }]} tickLabels="improper" /> },
          { head: 'equal to 1', body: '2/2, 4/4, 5/5 are improper fractions that equal 1.', visual: eq('5/5 = 1') },
        ]}
      />
    )),
    s('simplify', '12/8 = 3/2', 'TB 4A p. 88', () => <AskAbout tag="improper fractions" scene="paper" visual={<FracLine to={2} d={8} points={[{ f: [12, 8], label: '12/8' }]} tickLabels="improper" />} qs={[w('12/8 in its simplest form is …', '3/2', '6/4', '4/3'), w('Which of these is an improper fraction?', '9/7', '7/9', '1 2/7'), w('10/5 is equal to …', 2, '1/2', 5)]} />, ['Divide the numerator and denominator by the same number, 4.']),
  ]),
  section(C5, 'convert', 'Change a mixed number to an improper fraction by counting pieces, and back by making wholes.', { scene: 'kitchen', sprites: ['tart'] }, [
    s('teach', 'Changing forms', 'TB 4A pp. 89–90', () => (
      <Teach
        title="1 3/5 = 8/5"
        scene="sky"
        guide={{ who: 'jessie', text: 'Every 5 fifths make 1 whole.' }}
        cards={[
          { head: 'mixed → improper', body: '1 whole = 5 fifths. 5 fifths + 3 fifths = 8 fifths. So 1 3/5 = 8/5.', visual: <Pies f={[8, 5]} /> },
          { head: '2 1/6 = 13/6', body: '2 wholes = 12 sixths; 12 + 1 = 13 sixths.', visual: <Pies f={[13, 6]} /> },
          { head: 'improper → mixed', body: '11/4: 8 quarters make 2 wholes; 3 quarters are left. 11/4 = 2 3/4.', visual: <Pies f={[11, 4]} /> },
          { head: 'then simplify', body: '10/8 = 1 2/8 = 1 1/4', visual: eq('10/8 = 1 1/4') },
        ]}
      />
    )),
    s('toImp', 'Mixed to improper', 'TB 4A p. 89', () => <MixImp items={[{ f: [8, 5], to: 'improper' }, { f: [13, 6], to: 'improper' }, { f: [31, 9], to: 'improper' }]} />),
    s('toMix', 'Improper to mixed', 'TB 4A p. 90', () => <MixImp items={[{ f: [8, 7], to: 'mixed' }, { f: [11, 4], to: 'mixed' }, { f: [10, 8], to: 'mixed' }]} />),
  ]),
  section(C5, 'compare', 'Compare and order fractions: make the denominators the same, or compare with 1 first.', { scene: 'paper', sprites: ['heart'] }, [
    s('unlike', '3/4 and 2/3', 'TB 4A p. 92', () => (
      <Teach
        title="Make the denominators the same"
        scene="sky"
        guide={{ who: 'bolt', text: 'Twelfths fit both quarters and thirds!' }}
        cards={[
          { head: 'find a common denominator', body: '3/4 = 9/12 and 2/3 = 8/12', visual: row(<><FracStrip f={[9, 12]} width={12} label="3/4 = 9/12" /><FracStrip f={[8, 12]} width={12} colour="#78e4f5" label="2/3 = 8/12" /></>) },
          { head: 'compare the numerators', body: '9/12 > 8/12, so 3/4 > 2/3.', visual: eq('3/4 > 2/3') },
          { head: 'compare with 1', body: '1 1/2 and 1 3/4: both have 1 whole. Compare 1/2 and 3/4.', visual: <FracLine to={2} d={4} points={[{ f: [6, 4], label: '1 1/2' }, { f: [7, 4], label: '1 3/4', colour: '#3f81e8' }]} /> },
        ]}
      />
    )),
    s('pairs', 'Compare', 'TB 4A pp. 92–93', () => <FracCompare pairs={[[[3, 4], [2, 3]], [[3, 2], [7, 4]], [[4, 3], [7, 5]], [[13, 8], [6, 4]]]} />),
    s('order1', 'Order three', 'TB 4A p. 92', () => <FracOrderX fracs={[[6, 7], [2, 9], [1, 2]]} begin="greatest" intro="Compare each with 1/2 first." />),
    s('order2', 'Order mixed and improper', 'TB 4A p. 94', () => <FracOrderX fracs={[[3, 2], [4, 3], [7, 6]]} />, ['1 1/2, 4/3 and 1 1/6: all between 1 and 2. Compare 1/2, 1/3 and 1/6.']),
  ]),
  section(C5, 'around', 'Recipes, sewing and sharing: mixed numbers and improper fractions in daily life.', { scene: 'kitchen', sprites: ['cupcake', 'egg'] }, [
    s('recipe', 'Doubling a recipe', 'TB 4A p. 95', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="A banana-cake recipe uses 3/4 cup of sugar, 1 1/2 cups of flour and 1/2 cup of milk." visual={<DataTable head={['Ingredient', 'Cups']} rows={[['Sugar', '3/4'], ['Flour', '1 1/2'], ['Milk', '1/2']]} />} qs={[w('Ms Lim has only a 1/4-cup scoop. How many scoops of sugar?', 3, 4, 2), w('How many 1/4-cup scoops of flour?', 6, 5, 3), w('Which ingredient needs the most?', 'flour', 'sugar', 'milk')]} />, ['1 1/2 = 6/4: changing a mixed number to quarters tells us how many scoops.']),
    s('ribbon', 'Cutting ribbons', 'TB 4A p. 95 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="A craft club cuts ribbon into pieces of 1/3 m." visual={<FracLine to={3} d={3} points={[{ f: [8, 3], label: '2 2/3 m' }]} tickLabels="improper" />} qs={[w('How many pieces from 2 2/3 m?', 8, 6, 9), w('Which is longer: 11/4 m or 2 2/3 m?', '11/4 m', '2 2/3 m'), w('7/3 m written as a mixed number is …', '2 1/3 m', '1 4/3 m', '3 1/2 m')]} />),
    s('run', 'Running laps', 'TB 4A p. 95 · more', () => <AskAbout tag="mathematics around us" scene="park" intro="A park loop is 1/4 km. Ben runs 9 loops; Mei runs 2 1/2 km." visual={<FracLine to={3} d={4} points={[{ f: [9, 4], label: 'Ben' }, { f: [10, 4], label: 'Mei', colour: '#3f81e8' }]} />} qs={[w('How far does Ben run?', '2 1/4 km', '9/4 m', '2 3/4 km'), w('Who runs farther?', 'Mei', 'Ben'), w('How many more loops must Ben run to match Mei?', 1, 2, 3)]} />),
  ]),
  section(C5, 'think', 'A short cut for mixed numbers that only sometimes works.', { scene: 'paper', sprites: ['dice'] }, [
    s('shortcut', 'Who is right?', 'TB 4A p. 95', () => <ClaimVote prompt={<>To change a mixed number to an improper fraction, just put the whole number in front of the numerator?</>} visual={row(<>{eq('4 7/10 = 47/10 ?')}{eq('5 1/2 = 51/2 ?')}</>)} claims={[{ who: 'pip', text: '4 7/10 = 47/10 is right, so the trick always works.', right: false }, { who: 'jessie', text: 'It only works for tenths. 5 1/2 is 11/2, not 51/2.', right: true }]} why="4 wholes = 40 tenths, so 4 7/10 = 47/10. But 5 wholes = 10 halves, so 5 1/2 = 11/2. Multiply the whole number by the denominator, then add the numerator." />),
  ]),
  section(C5, 'learnt', 'Mixed numbers, improper fractions, changing forms, comparing and ordering: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A pp. 96–98', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'ravi', text: 'Same amount, different names.' }}
        cards={[
          { head: 'improper → mixed', body: '20/8 = 2 4/8 = 2 1/2', visual: <Pies f={[20, 8]} size={3} /> },
          { head: 'mixed → improper', body: '2 4/6 = 2 2/3 = 8/3', visual: eq('2 4/6 = 8/3') },
          { head: 'compare', body: '8/5 = 1 3/5 and 1 3/5 < 1 3/4, so 8/5 < 1 3/4.', visual: eq('8/5 < 1 3/4') },
          { head: 'order', body: '11/12, 1 1/5, 1 5/6: in increasing order.', visual: eq('11/12 < 1 1/5 < 1 5/6') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 98 · review', () => <Quiz title="review" qs={[{ prompt: 'Express 1 5/7 as an improper fraction.', visual: <Pies f={[12, 7]} size={3} />, options: ['12/7', '15/7', '6/7'], answer: '12/7' }, { prompt: 'Express 21/9 as a mixed number in its simplest form.', visual: eq('21/9'), options: ['2 1/3', '2 3/9', '3 1/2'], answer: '2 1/3' }, { prompt: 'Which is greater?', visual: eq('17/4 ? 21/5'), options: ['17/4', '21/5'], answer: '17/4' }, { prompt: 'Which is the smallest?', visual: eq('3/2, 6/5, 1 3/10'), options: ['6/5', '3/2', '1 3/10'], answer: '6/5' }]} />),
  ]),
]

const c5Tries: Deck[] = [
  letsTry(C5, 1, 'mixed', '86', 'Mixed numbers', { scene: 'kitchen', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 1', 'TB 4A p. 86', () => <AskAbout tag="mixed numbers" scene="kitchen" visual={(qi) => <Pies f={[[9, 4], [17, 6], [7, 3]][Math.min(qi, 2)] as [number, number]} size={3} />} qs={[w('What mixed number is shown?', '2 1/4', '1 1/4', '9/4 wholes'), w('What mixed number is shown?', '2 5/6', '2 1/6', '3 5/6'), w('What mixed number is shown?', '2 1/3', '1 2/3', '3 1/3')]} />)],
    [s('m1', 'number line', 'more', () => <AskAbout tag="mixed numbers" scene="paper" visual={<FracLine to={4} d={4} points={[{ f: [11, 4], label: 'P' }, { f: [14, 4], label: 'Q', colour: '#3f81e8' }]} />} qs={[w('What is P?', '2 3/4', '3 3/4', '2 1/4'), w('What is Q in its simplest form?', '3 1/2', '3 2/4', '2 1/2')]} />)]),
  letsTry(C5, 2, 'improper', '88', 'Improper fractions', { scene: 'kitchen', sprites: ['melon'] },
    [s('a', 'Let’s Try 2', 'TB 4A p. 88', () => <AskAbout tag="improper fractions" scene="kitchen" visual={(qi) => <Pies f={[[5, 3], [9, 4], [6, 4]][Math.min(qi, 2)] as [number, number]} size={3} />} qs={[w('Write as an improper fraction.', '5/3', '3/5', '2/3'), w('Write as an improper fraction.', '9/4', '4/9', '5/4'), w('Write as an improper fraction in its simplest form.', '3/2', '6/4', '2/3')]} />)],
    [s('m1', 'which is improper?', 'more', () => <AskAbout tag="improper fractions" scene="paper" visual={eq('8/9 · 9/8 · 1 1/8')} qs={[w('Which is an improper fraction?', '9/8', '8/9', '1 1/8')]} />)]),
  letsTry(C5, 3, 'convert', '91', 'Change the form', { scene: 'kitchen', sprites: ['tart'] },
    [s('a', 'Let’s Try 3', 'TB 4A p. 91', () => <MixImp items={[{ f: [12, 7], to: 'improper' }, { f: [9, 4], to: 'improper' }, { f: [21, 9], to: 'mixed' }]} />)],
    [s('m1', 'more', 'more', () => <MixImp items={[{ f: [23, 5], to: 'improper' }, { f: [30, 8], to: 'mixed' }]} />)]),
  letsTry(C5, 4, 'compare', '94', 'Compare and order', { scene: 'paper', sprites: ['heart'] },
    [s('a', 'Let’s Try 4(a)', 'TB 4A p. 94', () => <FracCompare pairs={[[[17, 4], [21, 5]], [[14, 4], [10, 3]]]} />), s('b', 'Let’s Try 4(b)', 'TB 4A p. 94', () => <FracOrderX fracs={[[5, 6], [20, 6], [8, 3]]} />), s('c', 'Let’s Try 4(c)', 'TB 4A p. 94', () => <FracOrderX fracs={[[9, 4], [23, 9], [4, 6]]} begin="greatest" />)],
    [s('m1', 'more', 'more', () => <FracCompare pairs={[[[7, 3], [9, 4]], [[11, 10], [6, 5]]]} />)]),
]

const c5Tools: Deck[] = [
  tool(C5, 'p4-miximp', 'Mixed and improper', 'Change between mixed numbers and improper fractions with pies.', 'convert', 'kitchen', ['tart'], () => <MixImp items={[{ f: [11, 3], to: 'improper' }, { f: [17, 5], to: 'mixed' }, { f: [19, 6], to: 'improper' }, { f: [22, 8], to: 'mixed' }]} />),
]

// ===========================================================================
// Chapter 6: Fractions (II)
// ===========================================================================

const c6: Deck[] = [
  section(C6, 'opener', 'Two bags of rice, half a jug of juice, a 2/3-hour bus ride: adding and subtracting fractions with different denominators.', { scene: 'market', sprites: ['bag', 'juice'] }, [
    s('shop', 'At the market', 'TB 4A p. 99', () => (
      <Story
        scene="market"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I bought *4/5 kg* of beans and *1/2 kg* of peas. How heavy is that together?', show: row(<><FracStrip f={[4, 5]} width={12} label="4/5 kg" /><FracStrip f={[1, 2]} width={12} colour="#78e4f5" label="1/2 kg" /></>) },
          { who: 'ravi', text: 'Fifths and halves do not match. Change both to *tenths*: 8/10 and 5/10.', show: eq('4/5 = 8/10 · 1/2 = 5/10') },
          { who: 'jessie', text: '*8/10 + 5/10 = 13/10 = 1 3/10 kg*. More than 1 kg!', show: <FracLine to={2} d={10} points={[{ f: [13, 10], label: '1 3/10' }]} /> },
        ]}
      />
    )),
  ], 10),
  section(C6, 'addsub', 'Add and subtract fractions with different denominators: rename to a common denominator first.', { scene: 'paper', sprites: ['tart'] }, [
    s('recap', 'Recap: related denominators', 'TB 4A p. 100', () => <FracAddSub2 intro="One denominator is a multiple of the other." items={[{ a: [1, 5], b: [7, 10], op: '+' }, { a: [5, 6], b: [1, 3], op: '-' }, { a: [3, 8], b: [1, 4], op: '+' }]} />),
    s('teach', '1/2 + 1/3', 'TB 4A p. 101', () => (
      <Teach
        title="Halves and thirds become sixths"
        scene="sky"
        guide={{ who: 'pip', text: '6 is the first common multiple of 2 and 3.' }}
        cards={[
          { head: 'rename', body: '1/2 = 3/6 and 1/3 = 2/6', visual: row(<><FracStrip f={[3, 6]} width={12} label="1/2 = 3/6" /><FracStrip f={[2, 6]} width={12} colour="#78e4f5" label="1/3 = 2/6" /></>) },
          { head: 'add', body: '3/6 + 2/6 = 5/6', visual: <FracStrip f={[5, 6]} width={16} label="5/6" /> },
          { head: 'more than 1', body: '3/4 + 5/12 = 9/12 + 5/12 = 14/12 = 1 2/12 = 1 1/6', visual: eq('3/4 + 5/12 = 1 1/6') },
          { head: 'neither divides the other', body: '1/4 + 5/6 = 3/12 + 10/12 = 13/12 = 1 1/12', visual: eq('1/4 + 5/6 = 1 1/12') },
        ]}
      />
    )),
    s('add', 'Add', 'TB 4A pp. 101–103', () => <FracAddSub2 items={[{ a: [1, 2], b: [1, 3], op: '+' }, { a: [3, 4], b: [5, 12], op: '+' }, { a: [1, 4], b: [5, 6], op: '+' }]} />),
    s('sub', 'Subtract', 'TB 4A pp. 104–105', () => <FracAddSub2 items={[{ a: [4, 5], b: [1, 2], op: '-' }, { a: [3, 4], b: [3, 10], op: '-' }]} />),
    s('whole', 'From a whole number', 'TB 4A p. 105', () => (
      <Teach
        title="2 − 3/8"
        scene="sky"
        guide={{ who: 'ravi', text: 'Change 1 whole into eighths.' }}
        cards={[
          { head: 'split one whole', body: '2 = 1 + 8/8', visual: <Pies f={[16, 8]} size={3} /> },
          { head: 'take away', body: '8/8 − 3/8 = 5/8, so 2 − 3/8 = 1 5/8.', visual: eq('2 − 3/8 = 1 5/8') },
          { head: 'another', body: '4 − 5/9 = 3 + 9/9 − 5/9 = 3 4/9', visual: eq('4 − 5/9 = 3 4/9') },
        ]}
      />
    )),
    s('wholeQ', 'Your turn', 'TB 4A p. 106', () => <FracAddSub2 items={[{ a: [2, 1], b: [3, 8], op: '-' }, { a: [4, 1], b: [5, 9], op: '-' }, { a: [3, 1], b: [2, 7], op: '-' }]} />),
  ]),
  section(C6, 'word1', 'Word problems with fractions of a kilogram, litre, metre and hour.', { scene: 'kitchen', sprites: ['bag'] }, [
    s('boxes', 'Two boxes', 'TB 4A p. 107', () => <FracAddSub2 intro="Box A has a mass of 4/5 kg. Box B has a mass of 1/2 kg. Find the total mass." items={[{ a: [4, 5], b: [1, 2], op: '+', unit: 'kg' }]} />),
    s('milk', 'Milk left', 'TB 4A p. 107', () => <FracAddSub2 intro="There was 3/4 ℓ of milk in a jug. Ming drank 7/10 ℓ. How much milk was left?" items={[{ a: [3, 4], b: [7, 10], op: '-', unit: 'ℓ' }]} />),
    s('string', 'Cutting string', 'TB 4A p. 107', () => <FracAddSub2 intro="Mrs Koh had 7 m of string. She used 4/5 m to tie a parcel. How much was left?" items={[{ a: [7, 1], b: [4, 5], op: '-', unit: 'm' }]} />),
    s('bus', 'Bus or car?', 'TB 4A p. 108', () => <BarProblem text="A bus ride to the zoo takes 2/3 h. A car takes 1/2 h less. How long does the car take?" model={<BarModel rows={[{ name: 'bus ride', parts: [{ v: '2/3 h', w: 4 }] }, { name: 'car ride', parts: [{ v: '?', w: 1, tone: 1 }, { v: '1/2 h', w: 3, tone: 3 }] }]} />} qs={[w('2/3 − 1/2 = ?', '1/6 h', '1/2 h', '1/3 h')]} />),
  ]),
  section(C6, 'set', 'A fraction of a set: put the set into equal groups. Find n/d of a number using units.', { scene: 'kitchen', sprites: ['cupcake', 'apple'] }, [
    s('name', 'What fraction?', 'TB 4A pp. 108–109', () => <FracOfSetName items={[{ total: 12, marked: 3, things: 'cupcakes' }, { total: 15, marked: 10, things: 'buttons' }]} />, ['3/12: put 12 into 4 groups of 3; 1 group is coloured: 1/4.']),
    s('teach', '5/6 of 24', 'TB 4A p. 110', () => (
      <Teach
        title="Find 5/6 of 24"
        scene="sky"
        guide={{ who: 'bolt', text: 'Divide by the denominator, multiply by the numerator.' }}
        cards={[
          { head: '6 equal groups', body: '24 ÷ 6 = 4: 1 unit = 4', visual: <DotSet total={24} marked={20} groups={6} colour="#ff8cb6" /> },
          { head: 'take 5 groups', body: '5 units = 5 × 4 = 20', visual: eq('5/6 × 24 = 20') },
          { head: 'or multiply first', body: '5/6 × 24 = (5 × 24)/6 = 120/6 = 20', visual: eq('120 ÷ 6 = 20') },
        ]}
      />
    )),
    s('24', '5/6 of 24', 'TB 4A p. 110', () => <FracOfSet total={24} f={[5, 6]} sprite="cupcake" things="cupcakes" />),
    s('21', '2/7 of 21', 'TB 4A p. 110', () => <FracOfSet total={21} f={[2, 7]} sprite="apple" things="apples" />),
    s('28', '3/4 of 28', 'TB 4A p. 111', () => <FracOfSet total={28} f={[3, 4]} sprite="egg" things="eggs" />),
  ]),
  section(C6, 'word2', 'Word problems with a fraction of a set: spent, sold, the rest, and working backwards.', { scene: 'market', sprites: ['coin', 'bag'] }, [
    s('spent', 'Spending', 'TB 4A p. 112', () => <BarProblem text="Kai had $48. He spent 5/8 of it on a pair of shoes. How much did the shoes cost?" model={<BarModel rows={[{ parts: [...Array(8).keys()].map((i) => ({ v: '', w: 1, tone: (i < 5 ? 1 : 0) as 0 | 1 })) }]} braces={[{ from: 0, to: 4, v: '?' }]} total={{ v: '$48' }} />} qs={[w('1 unit = $48 ÷ 8 = ?', '$6', '$8', '$5'), w('5 units = ?', '$30', '$18', '$40')]} />),
    s('red', 'Red buttons', 'TB 4A p. 112', () => <FracOfSet total={72} f={[4, 9]} things="buttons" scene="class" intro="A box has 72 buttons. 4/9 of them are red. How many red buttons are there?" />),
    s('baked', 'Working backwards', 'TB 4A p. 113', () => <BarProblem text="A baker sold 3/5 of her tarts. She sold 27 tarts. How many tarts did she bake?" model={<BarModel rows={[{ parts: [...Array(5).keys()].map((i) => ({ v: '', w: 1, tone: (i < 3 ? 1 : 0) as 0 | 1 })) }]} braces={[{ from: 0, to: 2, v: '27' }]} total={{ v: '?' }} />} qs={[w('3 units = 27. 1 unit = ?', 9, 3, 27), w('5 units = ?', 45, 36, 15)]} />, ['We know a part; find the whole.']),
    s('marbles', 'The rest', 'TB 4A p. 114', () => <BarProblem text="There are 120 marbles. 1/6 of them are red and the rest are blue. How many blue marbles are there?" model={<BarModel rows={[{ parts: [{ v: 'red', w: 1, tone: 3 }, ...[...Array(5).keys()].map(() => ({ v: '', w: 1, tone: 1 as const }))] }]} braces={[{ from: 1, to: 5, v: '?' }]} total={{ v: '120' }} />} qs={[w('How many red marbles?', 20, 24, 6), w('How many blue marbles?', 100, 96, 20), w('What fraction of the marbles are blue?', '5/6', '1/6', '1/5')]} />),
  ]),
  section(C6, 'around', 'Sale discounts, a pocket-money plan and a fruit platter: fractions of amounts all around us.', { scene: 'market', sprites: ['coin', 'bag'] }, [
    s('sale', 'A sale', 'TB 4A p. 115', () => <AskAbout tag="mathematics around us" scene="market" intro="A shop takes 1/4 off every price during a sale." visual={<BarModel rows={[{ name: 'usual price', parts: [{ v: '$20', w: 1, tone: 3, label: '1/4 off' }, { v: '', w: 3, tone: 1, label: 'you pay' }] }]} total={{ v: '$80' }} />} qs={[w('A bag usually costs $80. How much is taken off?', '$20', '$25', '$60'), w('How much do you pay?', '$60', '$20', '$75'), w('A cap usually costs $16. How much do you pay?', '$12', '$4', '$14')]} />),
    s('allowance', 'Planning pocket money', 'TB 4A p. 115 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="Hui Min gets $40 a month. She saves 2/5 and spends 1/4 on books." visual={<BarModel rows={[{ name: 'pocket money', parts: [...Array(20).keys()].map((i) => ({ v: '', w: 1, tone: (i < 8 ? 1 : i < 13 ? 2 : 0) as 0 | 1 | 2 })) }]} total={{ v: '$40' }} />} qs={[w('How much does she save?', '$16', '$8', '$10'), w('How much on books?', '$10', '$4', '$16'), w('What fraction of the money is left?', '7/20', '3/9', '13/20')]} />, ['2/5 + 1/4 = 8/20 + 5/20 = 13/20; 1 − 13/20 = 7/20.']),
    s('class', 'Class survey', 'TB 4A p. 115 · more', () => <FracOfSet total={36} f={[5, 9]} things="pupils" scene="class" intro="5/9 of the 36 pupils in a class walk to school. How many walk?" />),
  ]),
  section(C6, 'think', 'Enough pies for everyone? Rounding up when sharing.', { scene: 'kitchen', sprites: ['tart'] }, [
    s('pies', 'How many pies?', 'TB 4A p. 116', () => <AskAbout tag="thinking aloud" scene="kitchen" intro="Each of 17 friends at a party eats 1/4 of a pie." visual={<Pies f={[17, 4]} size={2.6} />} qs={[w('How many quarters are eaten?', 17, 4, 21), w('17/4 pies = ?', '4 1/4', '4 3/4', '3 1/4'), w('How many whole pies must be bought?', 5, 4, 17)]} />, ['4 pies are not enough: one friend would get nothing.']),
    s('claim', 'Who is right?', 'TB 4A p. 117', () => <ClaimVote prompt={<>Is 1/2 + 1/3 = 2/5?</>} visual={row(<><FracStrip f={[1, 2]} width={10} label="1/2" /><FracStrip f={[1, 3]} width={10} colour="#78e4f5" label="1/3" /></>)} claims={[{ who: 'bolt', text: 'Add the tops, add the bottoms: 2/5.', right: false }, { who: 'jessie', text: '2/5 is less than 1/2, so it can’t be right. It is 5/6.', right: true }]} why="Adding 1/3 to 1/2 must give more than 1/2. Rename to sixths: 3/6 + 2/6 = 5/6." />),
  ]),
  section(C6, 'learnt', 'Adding and subtracting unlike fractions, and fractions of a set: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A p. 118', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'pip', text: 'Same denominator first!' }}
        cards={[
          { head: 'add', body: '1/3 + 4/7 = 7/21 + 12/21 = 19/21 · 2/9 + 5/6 = 1 1/18', visual: eq('1/3 + 4/7 = 19/21') },
          { head: 'subtract', body: '3/4 − 1/3 = 5/12 · 6 − 3/7 = 5 4/7', visual: eq('6 − 3/7 = 5 4/7') },
          { head: 'fraction of a set', body: '2/9 of 54: 54 ÷ 9 = 6; 2 × 6 = 12', visual: <DotSet total={18} marked={4} groups={9} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 118 · review', () => <Quiz title="review" qs={[{ prompt: '1/2 + 1/7 = ?', visual: eq('7/14 + 2/14'), options: ['9/14', '2/9', '1/7'], answer: '9/14' }, { prompt: '3/8 + 2/3 = ?', visual: eq('9/24 + 16/24'), options: ['1 1/24', '5/11', '25/48'], answer: '1 1/24' }, { prompt: '5 − 4/7 = ?', visual: eq('4 + 7/7 − 4/7'), options: ['4 3/7', '1/7', '5 3/7'], answer: '4 3/7' }, { prompt: '4/7 of 63 = ?', visual: eq('63 ÷ 7 × 4'), options: [36, 9, 27], answer: 36 }]} />),
  ]),
]

const c6Tries: Deck[] = [
  letsTry(C6, 1, 'addsub', '103', 'Add', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 1', 'TB 4A p. 103', () => <FracAddSub2 items={[{ a: [1, 2], b: [1, 7], op: '+' }, { a: [2, 9], b: [5, 6], op: '+' }, { a: [3, 8], b: [2, 3], op: '+' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub2 items={[{ a: [2, 5], b: [3, 4], op: '+' }, { a: [1, 6], b: [4, 9], op: '+' }]} />)]),
  letsTry(C6, 2, 'addsub', '106', 'Subtract', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 2', 'TB 4A p. 106', () => <FracAddSub2 items={[{ a: [3, 4], b: [1, 3], op: '-' }, { a: [5, 1], b: [4, 7], op: '-' }, { a: [5, 6], b: [3, 8], op: '-' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub2 items={[{ a: [7, 10], b: [1, 4], op: '-' }, { a: [3, 1], b: [5, 6], op: '-' }]} />)]),
  letsTry(C6, 3, 'word1', '108', 'Word problems', { scene: 'kitchen', sprites: ['bag'] },
    [s('a', 'Let’s Try 3(a)', 'TB 4A p. 108', () => <FracAddSub2 intro="Mr Tan had 5 kg of rice. He cooked 7/10 kg. How much rice was left?" items={[{ a: [5, 1], b: [7, 10], op: '-', unit: 'kg' }]} />), s('b', 'Let’s Try 3(b)', 'TB 4A p. 108', () => <FracAddSub2 intro="A cycling race takes 5/6 h; the run after it takes 1/3 h. How long is the whole race?" items={[{ a: [5, 6], b: [1, 3], op: '+', unit: 'h' }]} />)],
    [s('m1', 'paint', 'more', () => <FracAddSub2 intro="A painter used 3/4 ℓ of blue paint and 2/3 ℓ of white paint. How much paint in all?" items={[{ a: [3, 4], b: [2, 3], op: '+', unit: 'ℓ' }]} />)]),
  letsTry(C6, 4, 'word1', '108', 'Two steps', { scene: 'park', sprites: ['juice'] },
    [s('a', 'Let’s Try 4', 'TB 4A p. 108', () => <BarProblem text="Nadia jogged 5/6 km. She walked 1/5 km less than she jogged. How far did she go altogether?" model={<BarModel rows={[{ name: 'jogged', parts: [{ v: '5/6 km', w: 25 }] }, { name: 'walked', parts: [{ v: '?', w: 19, tone: 1 }, { v: '1/5 km', w: 6, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('How far did she walk?', '19/30 km', '1 1/30 km', '2/3 km'), w('How far altogether?', '1 7/15 km', '1 1/30 km', '25/30 km')]} />)],
    [s('m1', 'bags', 'more', () => <BarProblem text="Bag P has a mass of 3/5 kg. Bag Q is 1/4 kg heavier than Bag P. What is the total mass of both bags?" model={<BarModel rows={[{ name: 'Bag P', parts: [{ v: '3/5 kg', w: 12 }] }, { name: 'Bag Q', parts: [{ v: '3/5 kg', w: 12, tone: 1 }, { v: '1/4 kg', w: 5, tone: 3 }] }]} total={{ v: '?' }} />} qs={[w('Mass of Bag Q?', '17/20 kg', '4/9 kg', '7/20 kg'), w('Total mass?', '1 9/20 kg', '1 1/5 kg', '29/40 kg')]} />)]),
  letsTry(C6, 5, 'set', '111', 'Fraction of a set', { scene: 'kitchen', sprites: ['cupcake'] },
    [s('a', 'Let’s Try 5(a)', 'TB 4A p. 111', () => <FracOfSet total={40} f={[4, 5]} sprite="star" things="stars" scene="paper" />), s('b', 'Let’s Try 5(b)', 'TB 4A p. 111', () => <FracOfSet total={63} f={[4, 7]} things="pencils" scene="class" />)],
    [s('m1', 'name it', 'more', () => <FracOfSetName items={[{ total: 20, marked: 8, things: 'balloons' }, { total: 18, marked: 12, things: 'stickers' }]} />)]),
  letsTry(C6, 6, 'word2', '115', 'Word problems', { scene: 'class', sprites: ['bag'] },
    [s('a', 'Let’s Try 6(a)', 'TB 4A p. 115', () => <BarProblem text="A tailor had 30 m of cloth. She used 2/5 of it to make bags. How much cloth did she use?" model={<BarModel rows={[{ parts: [...Array(5).keys()].map((i) => ({ v: '', w: 1, tone: (i < 2 ? 1 : 0) as 0 | 1 })) }]} braces={[{ from: 0, to: 1, v: '?' }]} total={{ v: '30 m' }} />} qs={[w('1 unit = ?', '6 m', '5 m', '15 m'), w('2 units = ?', '12 m', '18 m', '6 m')]} />), s('b', 'Let’s Try 6(b)', 'TB 4A p. 115', () => <BarProblem text="4/7 of the children in a club are boys. There are 32 boys. How many children are in the club?" model={<BarModel rows={[{ parts: [...Array(7).keys()].map((i) => ({ v: '', w: 1, tone: (i < 4 ? 1 : 0) as 0 | 1, label: i === 1 ? 'boys' : undefined })) }]} braces={[{ from: 0, to: 3, v: '32' }]} total={{ v: '?' }} />} qs={[w('4 units = 32. 1 unit = ?', 8, 4, 32), w('7 units = ?', 56, 24, 28)]} />)],
    [s('m1', 'the rest', 'more', () => <BarProblem text="A library has 450 books on a shelf. 2/9 are comics and the rest are storybooks. How many storybooks are there?" model={<BarModel rows={[{ parts: [...Array(9).keys()].map((i) => ({ v: '', w: 1, tone: (i < 2 ? 3 : 1) as 1 | 3 })) }]} braces={[{ from: 2, to: 8, v: '?' }]} total={{ v: '450' }} />} qs={[w('How many comics?', 100, 50, 90), w('How many storybooks?', 350, 400, 250)]} />)]),
]

const c6Tools: Deck[] = [
  tool(C6, 'p4-fracadd', 'Add and subtract fractions', 'Unlike denominators, with strips.', 'addsub', 'paper', ['tart'], () => <FracAddSub2 items={[{ a: [2, 3], b: [1, 4], op: '+' }, { a: [5, 6], b: [3, 4], op: '+' }, { a: [7, 8], b: [1, 6], op: '-' }, { a: [3, 1], b: [3, 5], op: '-' }]} />),
  tool(C6, 'p4-fracset', 'Fraction of a set', 'Put a set into equal groups.', 'set', 'kitchen', ['cupcake'], () => <FracOfSet total={30} f={[3, 5]} sprite="cupcake" things="cupcakes" />),
]

// ===========================================================================
// Chapter 7: Angles
// ===========================================================================

const c7: Deck[] = [
  section(C7, 'opener', 'A climbing wall, a door opening, the hands of a clock: angles are everywhere. How big is an angle, and how do we measure it?', { scene: 'park', sprites: ['bell', 'kite'] }, [
    s('wall', 'At the climbing wall', 'TB 4A p. 119', () => (
      <Story
        scene="park"
        cast={[{ who: 'ravi', x: 16 }, { who: 'pip', x: 80, flip: true }]}
        lines={[
          { who: 'ravi', text: 'This climbing wall leans out. The coach says it makes an angle of about *110°* with the floor.', show: <NamedAngle deg={110} letters={['P', 'Q', 'R']} showDeg /> },
          { who: 'pip', text: 'We measure angles in *degrees* (°), with a *protractor*.', show: <AngleOnProtractor deg={110} /> },
          { who: 'ravi', text: 'A right angle is *90°*. Less than 90° is smaller than a right angle; more than 90° is bigger.', show: row(<><NamedAngle deg={50} showDeg /><NamedAngle deg={90} showDeg /><NamedAngle deg={135} showDeg /></>) },
        ]}
      />
    )),
  ], 10),
  section(C7, 'naming', 'Name an angle with three letters, the vertex in the middle, or with one letter inside it.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', '∠ABC', 'TB 4A pp. 120–121', () => (
      <Teach
        title="Naming angles"
        scene="sky"
        guide={{ who: 'jessie', text: 'The vertex always goes in the middle!' }}
        cards={[
          { head: '∠ABC or ∠CBA', body: 'The two arms BA and BC meet at the vertex B.', visual: <NamedAngle deg={60} letters={['A', 'B', 'C']} /> },
          { head: 'one letter', body: 'We can also call it ∠w, with w written inside the angle.', visual: <NamedAngle deg={60} letters={['A', 'B', 'C']} mark="w" /> },
          { head: 'in a figure', body: 'In triangle XYZ, the angle at Y is ∠XYZ = ∠h.', visual: <LetteredShape pts={[[0, 0], [8, 6], [14, 0]]} letters={['X', 'Y', 'Z']} markAt={1} mark="h" /> },
        ]}
      />
    )),
    s('name', 'Name the angle', 'TB 4A p. 122', () => <NameAngle items={[{ deg: 70, letters: ['D', 'E', 'G'], mark: 't' }, { deg: 120, rot: 30, letters: ['P', 'Q', 'R'], mark: 'f' }, { deg: 45, rot: -20, letters: ['K', 'M', 'N'], mark: 'e' }]} />),
  ]),
  section(C7, 'measure', 'Measure with a protractor: base line on one arm, centre on the vertex, read the scale that starts at 0 on that arm.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Using a protractor', 'TB 4A pp. 123–124', () => (
      <Teach
        title="Three steps to measure"
        scene="sky"
        guide={{ who: 'bolt', text: 'Start at 0 on the arm you line up!' }}
        cards={[
          { head: '1 · centre on the vertex', body: 'Put the centre of the base line on the vertex E.', visual: <AngleOnProtractor deg={90} letters={['D', 'E', 'F']} /> },
          { head: '2 · base line on an arm', body: 'Line up one arm with the base line. Which scale starts at 0 there?', visual: <AngleOnProtractor deg={50} letters={['A', 'B', 'C']} /> },
          { head: '3 · read the scale', body: 'Read where the other arm crosses that scale. ∠ABC = 50°, not 130°.', visual: <AngleOnProtractor deg={50} fromLeft letters={['A', 'B', 'C']} /> },
          { head: 'rotated angles', body: 'Turn the protractor to fit the angle. ∠DEF = 62°.', visual: <AngleOnProtractor deg={62} rot={25} letters={['D', 'E', 'F']} /> },
          { head: 'short arms', body: 'If an arm is too short to reach the scale, extend it with a ruler first.', visual: <AngleOnProtractor deg={135} letters={['P', 'Q', 'R']} /> },
        ]}
      />
    )),
    s('measure', 'Measure', 'TB 4A pp. 125–126', () => <MeasureAngle items={[{ deg: 90, letters: ['D', 'E', 'F'] }, { deg: 50, letters: ['A', 'B', 'C'], scaleQ: true }, { deg: 62, rot: 25, letters: ['D', 'E', 'F'] }, { deg: 135, fromLeft: true, letters: ['P', 'Q', 'R'], scaleQ: true }]} />),
    s('sense', 'Estimate first', 'TB 4A p. 127 · more', () => <AngleSense items={[{ deg: 35, what: 'a laptop screen almost closed' }, { deg: 90, what: 'the corner of a book' }, { deg: 150, what: 'a fan opened wide' }, { deg: 120, rot: 20, what: 'the hands of a clock at 4 o’clock' }]} />, ['An estimate helps us pick the right scale.']),
  ]),
  section(C7, 'drawing', 'Draw an angle: draw one arm, mark the vertex, line up the protractor, mark the degrees, join.', { scene: 'paper', sprites: ['pencil'] }, [
    s('teach', 'Draw ∠ABC = 40°', 'TB 4A p. 128', () => (
      <Teach
        title="Drawing an angle"
        scene="sky"
        guide={{ who: 'ravi', text: 'Use the scale that starts at 0 on your arm.' }}
        cards={[
          { head: '1 · draw an arm', body: 'Draw BC with a ruler. B is the vertex.', visual: <AngleOnProtractor deg={0} protractor={false} letters={['A', 'B', 'C']} /> },
          { head: '2 · place the protractor', body: 'Centre on B, base line along BC.', visual: <AngleOnProtractor deg={0} letters={['A', 'B', 'C']} /> },
          { head: '3 · mark 40°', body: 'Mark a dot at 40° on the scale that starts at 0 on BC.', visual: <AngleOnProtractor deg={40} letters={['A', 'B', 'C']} /> },
          { head: '4 · join', body: 'Remove the protractor; join B to the dot. Label A.', visual: <NamedAngle deg={40} letters={['A', 'B', 'C']} showDeg /> },
        ]}
      />
    )),
    s('draw', 'Draw', 'TB 4A pp. 128–129', () => <DrawAngle targets={[{ deg: 40, letters: ['A', 'B', 'C'] }, { deg: 125, letters: ['X', 'Y', 'Z'], fromLeft: true }, { deg: 75 }]} />),
  ]),
  section(C7, 'around', 'Ramps, ladders, scissors and clock hands: why angles matter.', { scene: 'park', sprites: ['bell', 'bus'] }, [
    s('ramp', 'Safe ramps and ladders', 'TB 4A p. 130', () => <AskAbout tag="mathematics around us" scene="park" intro="A wheelchair ramp must be gentle. A ladder leaning on a wall is safest at about 75° to the ground." visual={row(<><NamedAngle deg={8} showDeg /><NamedAngle deg={75} showDeg /></>)} qs={[w('Which angle is better for a wheelchair ramp?', '5°', '45°', '80°'), w('A ladder at 30° to the ground is …', 'likely to slide, too flat', 'just right', 'too steep'), w('Is 75° smaller or bigger than a right angle?', 'smaller', 'bigger')]} />),
    s('bell', 'Clock hands', 'TB 4A p. 130 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="In 1 hour the minute hand turns all the way round: 360°. Between two numbers on a clock is 30°." visual={<NamedAngle deg={90} rot={0} letters={['12', 'centre', '3']} showDeg />} qs={[w('What is the angle between the hands at 3 o’clock?', '90°', '30°', '180°'), w('At 2 o’clock?', '60°', '30°', '120°'), w('At 6 o’clock?', '180°', '90°', '360°')]} />),
    s('sport', 'Angles in sport', 'TB 4A p. 130 · more', () => <AngleSense items={[{ deg: 45, what: 'the best angle to throw a ball far' }, { deg: 100, what: 'a footballer’s knee as they kick' }, { deg: 170, what: 'a gymnast’s legs in a split leap' }]} />),
  ]),
  section(C7, 'think', 'Which scale? The same arms can read 110° or 70°.', { scene: 'paper', sprites: ['dice'] }, [
    s('which', 'Who is right?', 'TB 4A p. 130', () => <ClaimVote prompt={<>Measure ∠JKL. One pupil says 110°, another says 70°.</>} visual={<AngleOnProtractor deg={110} fromLeft letters={['J', 'K', 'L']} />} claims={[{ who: 'bolt', text: '70°: I read the inner scale.', right: false }, { who: 'pip', text: '110°: it is bigger than a right angle, and the scale starting at 0 on KL says 110.', right: true }]} why="∠JKL is clearly greater than a right angle, so it cannot be 70°. Start from the 0 on the arm you lined up." />),
  ]),
  section(C7, 'learnt', 'Naming, measuring and drawing angles: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A pp. 131–132', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'jessie', text: 'Estimate, line up, read from 0.' }}
        cards={[
          { head: 'naming', body: '∠PQR: the vertex Q is in the middle.', visual: <NamedAngle deg={70} letters={['P', 'Q', 'R']} /> },
          { head: 'measuring', body: 'Units: degrees (°). A right angle is 90°.', visual: <AngleOnProtractor deg={135} letters={['P', 'Q', 'R']} /> },
          { head: 'drawing', body: 'Draw 35° and 150°: arm, protractor, mark, join.', visual: row(<><NamedAngle deg={35} showDeg /><NamedAngle deg={150} showDeg /></>) },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 132 · review', () => <Quiz title="review" qs={[{ prompt: 'What is the vertex of ∠STU?', visual: <NamedAngle deg={55} letters={['S', 'T', 'U']} />, options: ['T', 'S', 'U'], answer: 'T' }, { prompt: 'What is the size of this angle?', visual: <AngleOnProtractor deg={145} letters={['S', 'R', 'T']} />, options: ['145°', '35°', '135°'], answer: '145°' }, { prompt: 'Which angle is bigger than a right angle?', visual: eq('35° · 90° · 105°'), options: ['105°', '35°', '90°'], answer: '105°' }]} />),
  ]),
]

const c7Tries: Deck[] = [
  letsTry(C7, 1, 'naming', '122', 'Name the angles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 1', 'TB 4A p. 122', () => <NameAngle items={[{ deg: 65, letters: ['P', 'Q', 'R'], mark: 'f' }, { deg: 110, rot: 15, letters: ['K', 'M', 'N'], mark: 'e' }, { deg: 40, rot: -30, letters: ['W', 'X', 'Y'], mark: 'g' }]} />)],
    [s('m1', 'in a shape', 'more', () => <AskAbout tag="naming angles" scene="paper" visual={<LetteredShape pts={[[0, 0], [3, 7], [12, 7], [15, 0]]} letters={['A', 'B', 'C', 'D']} markAt={2} mark="k" />} qs={[w('Name ∠k with 3 letters.', '∠BCD', '∠CDA', '∠ABC'), w('What is the vertex of ∠k?', 'C', 'B', 'D')]} />)]),
  letsTry(C7, 2, 'measure', '127', 'Measure the angles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 2(a)', 'TB 4A p. 127', () => <MeasureAngle items={[{ deg: 145, letters: ['S', 'R', 'T'], scaleQ: true }, { deg: 35, fromLeft: true, letters: ['Q', 'R', 'T'] }]} />), s('b', 'Let’s Try 2(b)', 'TB 4A p. 127', () => <MeasureAngle items={[{ deg: 80, rot: 20, letters: ['K', 'L', 'M'] }, { deg: 115, rot: -15, letters: ['N', 'O', 'P'] }, { deg: 25, rot: 40 }, { deg: 160, fromLeft: true }]} />)],
    [s('m1', 'more', 'more', () => <MeasureAngle items={[{ deg: 72 }, { deg: 98, fromLeft: true }]} />)]),
  letsTry(C7, 3, 'drawing', '129', 'Draw the angles', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 3', 'TB 4A p. 129', () => <DrawAngle targets={[{ deg: 65 }, { deg: 140, fromLeft: true }, { deg: 15 }, { deg: 90 }]} />)],
    [s('m1', 'more', 'more', () => <DrawAngle targets={[{ deg: 35 }, { deg: 150 }]} />)]),
]

const c7Tools: Deck[] = [
  tool(C7, 'p4-protractor', 'Protractor', 'Measure angles: line up, read from 0.', 'measure', 'paper', ['pencil'], () => <MeasureAngle items={[{ deg: 48 }, { deg: 127, fromLeft: true }, { deg: 83, rot: 30 }, { deg: 156 }]} />),
  tool(C7, 'p4-drawangle', 'Draw an angle', 'Drag the arm to the target size.', 'drawing', 'paper', ['pencil'], () => <DrawAngle targets={[{ deg: 55 }, { deg: 110 }, { deg: 165, fromLeft: true }]} />),
]

// ===========================================================================
// Chapter 8: Rectangles and Squares
// ===========================================================================

const c8: Deck[] = [
  section(C8, 'opener', 'Floor tiles, windows, a chessboard, a football pitch: rectangles and squares are everywhere. What makes them special?', { scene: 'class', sprites: ['book', 'star'] }, [
    s('tiles', 'A tiled floor', 'TB 4A p. 133', () => (
      <Story
        scene="class"
        cast={[{ who: 'jessie', x: 16 }, { who: 'bolt', x: 80, flip: true }]}
        lines={[
          { who: 'jessie', text: 'Every tile on this floor is a *square*. All 4 sides are equal.', show: <Quad kind="square" marks={['sides']} /> },
          { who: 'bolt', text: 'The door is a *rectangle*: opposite sides are equal.', show: <Quad kind="rectangle" marks={['sides']} /> },
          { who: 'jessie', text: 'And every corner of both is a *right angle*. That is why tiles fit together with no gaps!', show: <Quad kind="square" marks={['angles']} /> },
        ]}
      />
    )),
  ], 10),
  section(C8, 'properties', 'Squares and rectangles: equal sides, right angles, parallel and perpendicular sides. Use them to find unknown angles.', { scene: 'paper', sprites: ['book'] }, [
    s('teach', 'Properties', 'TB 4A pp. 134–135', () => (
      <Teach
        title="What do we know?"
        scene="sky"
        guide={{ who: 'pip', text: 'A square is a special rectangle!' }}
        cards={[
          { head: 'square: sides', body: 'All 4 sides are equal: AB = BC = CD = DA.', visual: <Quad kind="square" marks={['sides']} /> },
          { head: 'square: angles', body: 'All 4 angles are right angles. 4 pairs of perpendicular sides.', visual: <Quad kind="square" marks={['angles']} /> },
          { head: 'square: parallel', body: '2 pairs of parallel sides: AB ∥ DC, AD ∥ BC.', visual: <Quad kind="square" marks={['parallel']} /> },
          { head: 'rectangle', body: 'Opposite sides are equal and parallel. All 4 angles are right angles.', visual: <Quad kind="rectangle" letters={['P', 'Q', 'R', 'S']} marks={['sides', 'angles', 'parallel']} /> },
        ]}
      />
    )),
    s('check', 'True or false?', 'TB 4A p. 135', () => <AskAbout tag="properties" scene="paper" visual={row(<><Quad kind="square" marks={['sides', 'angles']} w={150} /><Quad kind="rectangle" letters={['P', 'Q', 'R', 'S']} marks={['sides', 'angles']} w={200} /></>)} qs={[w('Every square is a rectangle.', 'True', 'False'), w('Every rectangle is a square.', 'False', 'True'), w('A rectangle has how many pairs of parallel sides?', 2, 4, 1), w('A square has how many right angles?', 4, 2, 1)]} />),
    s('unknown', 'Unknown angles', 'TB 4A pp. 136–137', () => (
      <Teach
        title="Corners are 90°"
        scene="sky"
        guide={{ who: 'ravi', text: 'The two parts of a corner add up to 90°.' }}
        cards={[
          { head: 'split a corner', body: 'ABCD is a square. ∠y = 90° − 25° = 65°.', visual: <CornerSplit kind="square" given={25} unknown="y" /> },
          { head: 'in a rectangle', body: 'PQRS is a rectangle. ∠b = 90° − 15° = 75°.', visual: <CornerSplit kind="rectangle" given={15} unknown="b" letters={['P', 'Q', 'R', 'S']} part="side" /> },
        ]}
      />
    )),
    s('find', 'Find the angle', 'TB 4A p. 137', () => <UnknownAngle items={[{ kind: 'square', given: 25, unknown: 'y' }, { kind: 'rectangle', given: 15, unknown: 'b', part: 'side', letters: ['P', 'Q', 'R', 'S'] }]} />),
  ]),
  section(C8, 'drawing', 'Draw squares and rectangles on square grids, and with a ruler, set square and protractor.', { scene: 'paper', sprites: ['pencil'] }, [
    s('grid', 'On a grid', 'TB 4A p. 138', () => <GridComplete given={[[2, 1], [4, 1], [4, 3]]} names={['A', 'B', 'C', 'D']} answer={[2, 3]} what="square ABCD" />, ['Each side is 2 units long.']),
    s('tilt', 'A tilted square', 'TB 4A p. 139', () => <GridComplete given={[[2, 2], [5, 1], [6, 4]]} names={['E', 'F', 'G', 'H']} answer={[3, 5]} what="square EFGH" />, ['From E to F: 3 right, 1 up. From F to G: 1 right, 3 down. So from G to H: 3 left, 1 down.']),
    s('rect', 'Rectangle WXYZ', 'TB 4A p. 140', () => <GridComplete given={[[1, 1], [5, 1], [5, 4]]} names={['W', 'X', 'Y', 'Z']} answer={[1, 4]} what="rectangle WXYZ" />),
    s('rect2', 'A tilted rectangle', 'TB 4A p. 141', () => <GridComplete given={[[3, 1], [7, 5], [5, 7]]} names={['P', 'Q', 'R', 'S']} answer={[1, 3]} what="rectangle PQRS" />, ['Q to R is 2 left, 2 down; so P to S is also 2 left, 2 down.']),
    s('tools', 'With a set square and protractor', 'TB 4A pp. 142–143', () => (
      <Teach
        title="Draw a square of side 4 cm"
        scene="sky"
        guide={{ who: 'jessie', text: 'Every corner must be exactly 90°.' }}
        cards={[
          { head: '1 · one side', body: 'Draw AB = 4 cm with a ruler.', visual: <AngleOnProtractor deg={0} protractor={false} letters={['', 'A', 'B']} /> },
          { head: '2 · a right angle', body: 'Use a set square (or protractor at 90°) at B. Draw BC = 4 cm.', visual: <AngleOnProtractor deg={90} letters={['C', 'B', 'A']} /> },
          { head: '3 · repeat', body: 'Draw a right angle at C and CD = 4 cm. Join D to A.', visual: <Quad kind="square" marks={['sides', 'angles']} /> },
          { head: 'a rectangle', body: 'Rectangle 3 cm by 2 cm: the same steps with sides 3 cm, 2 cm, 3 cm, 2 cm.', visual: <Quad kind="rectangle" marks={['sides', 'angles']} /> },
        ]}
      />
    )),
  ]),
  section(C8, 'around', 'Courts, screens, paper sizes and tiles: rectangles and squares at work.', { scene: 'park', sprites: ['trophy', 'book'] }, [
    s('court', 'A badminton court', 'TB 4A p. 144', () => <AskAbout tag="mathematics around us" scene="park" intro="A badminton court is a rectangle 13 m long and 6 m wide. Lines are painted parallel and perpendicular to each other." visual={<Quad kind="rectangle" letters={['A', 'B', 'C', 'D']} marks={['sides', 'angles']} w={260} />} qs={[w('How long is the opposite side to the 13 m side?', '13 m', '6 m', '19 m'), w('What angle does the side line make with the end line?', '90°', '45°', '180°'), w('Is a badminton court a square?', 'No: its sides are not all equal', 'Yes')]} />),
    s('tiles', 'Tiling a floor', 'TB 4A p. 144 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="Square tiles fit with no gaps because each corner is 90°: four corners meet to make a full turn." visual={<Quad kind="square" marks={['angles']} w={150} />} qs={[w('How many corners of square tiles meet at one point?', 4, 3, 6), w('4 × 90° = ?', '360°', '180°', '90°'), w('Could rectangle tiles also fit with no gaps?', 'Yes', 'No')]} />),
    s('frame', 'Is it really a rectangle?', 'TB 4A p. 144 · more', () => <AskAbout tag="mathematics around us" scene="class" intro="A carpenter checks a door frame: the two long sides are 2 m each, the short sides 80 cm each. One corner measures 88°." visual={<Quad kind="rectangle" marks={['sides', 'angles']} w={260} />} qs={[w('Is the frame a rectangle?', 'No: every corner of a rectangle must be 90°', 'Yes: opposite sides are equal'), w('How far off is the corner?', '2°', '8°', '12°')]} />, ['Equal opposite sides are not enough; the angles matter too.']),
  ]),
  section(C8, 'think', 'Count every square and rectangle in a picture.', { scene: 'paper', sprites: ['dice'] }, [
    s('count', 'How many squares?', 'TB 4A p. 145', () => <AskAbout tag="thinking aloud" scene="paper" intro="A big square is split into a 2 by 2 grid of small squares." visual={<svg viewBox="-4 -4 108 108" style={{ width: '9em' }}><rect x="0" y="0" width="100" height="100" fill="#ffe9a8" stroke="#1d2238" strokeWidth="3" /><line x1="50" y1="0" x2="50" y2="100" stroke="#1d2238" strokeWidth="3" /><line x1="0" y1="50" x2="100" y2="50" stroke="#1d2238" strokeWidth="3" /></svg>} qs={[w('How many small squares?', 4, 1, 5), w('How many squares altogether, including the big one?', 5, 4, 8), w('How many rectangles that are not squares (1 by 2 or 2 by 1)?', 4, 2, 6)]} />),
    s('claim', 'Who is right?', 'TB 4A p. 145', () => <ClaimVote prompt={<>A figure has 4 right angles. Must it be a square?</>} visual={row(<><Quad kind="rectangle" marks={['angles']} w={200} /></>)} claims={[{ who: 'ravi', text: 'Yes: 4 right angles means square.', right: false }, { who: 'jessie', text: 'No: it could be a rectangle with sides of different lengths.', right: true }]} why="A square needs 4 right angles AND 4 equal sides." />),
  ]),
  section(C8, 'learnt', 'Properties of rectangles and squares, unknown angles and drawing: a summary and a review.', { scene: 'space', sprites: ['trophy', 'star'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 4A p. 146', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Sides, angles, parallel lines.' }}
        cards={[
          { head: 'square', body: '4 equal sides, 4 right angles, 2 pairs of parallel sides.', visual: <Quad kind="square" marks={['sides', 'angles']} /> },
          { head: 'rectangle', body: 'Opposite sides equal and parallel, 4 right angles.', visual: <Quad kind="rectangle" marks={['sides', 'angles']} /> },
          { head: 'unknown angles', body: '33° + 57° = 90° · 50° + 40° = 90°', visual: <CornerSplit kind="square" given={33} unknown="57°" /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 4A p. 146 · review', () => <Quiz title="review" qs={[{ prompt: 'ABCD is a square. Find ∠a.', visual: <CornerSplit kind="square" given={45} unknown="a" />, options: ['45°', '90°', '135°'], answer: '45°' }, { prompt: 'PQRS is a rectangle. Find ∠c.', visual: <CornerSplit kind="rectangle" given={40} unknown="c" letters={['P', 'Q', 'R', 'S']} />, options: ['50°', '40°', '140°'], answer: '50°' }, { prompt: 'How many pairs of perpendicular sides does a rectangle have?', visual: <Quad kind="rectangle" marks={['angles']} />, options: [4, 2, 1], answer: 4 }]} />),
  ]),
]

const c8Tries: Deck[] = [
  letsTry(C8, 1, 'properties', '135', 'Properties', { scene: 'paper', sprites: ['book'] },
    [s('a', 'Let’s Try 1', 'TB 4A p. 135', () => <AskAbout tag="properties" scene="paper" visual={<Quad kind="rectangle" letters={['E', 'F', 'G', 'H']} marks={['sides', 'angles', 'parallel']} />} qs={[w('EFGH is a rectangle. EF = 6 cm. What is HG?', '6 cm', '3 cm', '12 cm'), w('Which side is parallel to EH?', 'FG', 'EF', 'HG'), w('What is ∠EFG?', '90°', '45°', '180°')]} />)],
    [s('m1', 'square', 'more', () => <AskAbout tag="properties" scene="paper" visual={<Quad kind="square" letters={['K', 'L', 'M', 'N']} marks={['sides']} />} qs={[w('KLMN is a square with KL = 5 cm. What is LM?', '5 cm', '10 cm', '20 cm'), w('What is the total length of all 4 sides?', '20 cm', '10 cm', '25 cm')]} />)]),
  letsTry(C8, 2, 'properties', '137', 'Unknown angles', { scene: 'paper', sprites: ['book'] },
    [s('a', 'Let’s Try 2', 'TB 4A p. 137', () => <UnknownAngle items={[{ kind: 'square', given: 45, unknown: 'a' }, { kind: 'rectangle', given: 40, unknown: 'c', letters: ['P', 'Q', 'R', 'S'] }]} />)],
    [s('m1', 'more', 'more', () => <UnknownAngle items={[{ kind: 'rectangle', given: 28, unknown: 'm', part: 'side' }, { kind: 'square', given: 61, unknown: 'n' }]} />)]),
  letsTry(C8, 3, 'drawing', '141', 'Complete on a grid', { scene: 'paper', sprites: ['pencil'] },
    [s('a', 'Let’s Try 3(a)', 'TB 4A p. 141', () => <GridComplete given={[[1, 2], [4, 2], [4, 5]]} names={['J', 'K', 'L', 'M']} answer={[1, 5]} what="square JKLM" />), s('b', 'Let’s Try 3(b)', 'TB 4A p. 141', () => <GridComplete given={[[2, 1], [8, 1], [8, 4]]} names={['A', 'B', 'C', 'D']} answer={[2, 4]} what="rectangle ABCD" />)],
    [s('m1', 'tilted', 'more', () => <GridComplete given={[[3, 1], [5, 3], [3, 5]]} names={['P', 'Q', 'R', 'S']} answer={[1, 3]} what="square PQRS" />)]),
]

const c8Tools: Deck[] = [
  tool(C8, 'p4-gridsq', 'Complete a square or rectangle', 'Tap the missing corner on a grid.', 'drawing', 'paper', ['pencil'], () => <GridComplete given={[[2, 3], [5, 1], [7, 4]]} names={['A', 'B', 'C', 'D']} answer={[4, 6]} what="square ABCD" />),
]

export const P4_DECKS_A2: Deck[] = [...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c6Tools, ...c7, ...c7Tries, ...c7Tools, ...c8, ...c8Tries, ...c8Tools]
