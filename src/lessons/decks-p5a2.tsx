import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Story, Teach } from './scenes'
import { Quiz } from './comparing'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem } from './p2'
import { Beaker, opts } from './p3'
import { FracAddSub2, FracStrip, Pies } from './p4'
import { FracArea, FracAreaTool } from './p5'
import { ApexSlide, Box, CuboidBuild, Cubes, Fig, Views, cuboidCubes, triSpec, viewCount, viewsOf, type Cube, type FigSpec, type P } from './p5g'
import { DataBoard, RecipeCard, Receipt } from './around'
import { Gable, Kite, PackLabel, SailBoat, WaterLabel } from './around5'

/**
 * Primary Mathematics Textbook 5A, chapters 4 to 6: Four Operations of
 * Fractions, Area of Triangle, and Volume. The book's maths in the book's
 * order; the book's numbers in the Let's Try decks; our own people and
 * places.
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1em', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: ReactNode) => <div className="lx-eq">{text}</div>
const w = (ask: ReactNode, answer: string | number, ...wrong: (string | number)[]): AskQ => ({ ask, options: opts(answer, ...wrong), answer })

export const P5_CHAPTERS_A2: Chapter[] = [
  chapter(4, 'Four Operations of Fractions', 'pp. 49–76', [
    ['opener', 'Chapter Opener', 'p. 49'],
    ['addsub', 'Addition and Subtraction of Mixed Numbers', 'pp. 50–55'],
    ['wordas', 'Word Problems (Addition and Subtraction)', 'p. 56'],
    ['fxw', 'Multiplying a Fraction and a Whole Number', 'pp. 57–60'],
    ['fxf', 'Multiplying Two Fractions', 'pp. 61–64'],
    ['mxw', 'Multiplying a Mixed Number and a Whole Number', 'p. 65'],
    ['word', 'Word Problems', 'pp. 66–73'],
    ['around', 'Mathematics Around Us', 'p. 74'],
    ['think', 'Thinking Aloud', 'p. 74'],
    ['learnt', 'What Have I Learnt?', 'pp. 75–76'],
  ], '5A'),
  chapter(5, 'Area of Triangle', 'pp. 77–92', [
    ['opener', 'Chapter Opener', 'p. 77'],
    ['bh', 'Base and Height of a Triangle', 'pp. 78–81'],
    ['area', 'Area of Triangle', 'pp. 82–86'],
    ['composite', 'Area of Composite Figures', 'pp. 87–90'],
    ['around', 'Mathematics Around Us', 'p. 91'],
    ['think', 'Thinking Aloud', 'p. 91'],
    ['learnt', 'What Have I Learnt?', 'p. 92'],
  ], '5A'),
  chapter(6, 'Volume', 'pp. 93–118', [
    ['opener', 'Chapter Opener', 'p. 93'],
    ['cubic', 'Volume of Solids in Cubic Units', 'pp. 94–97'],
    ['cm3', 'Volume of Solids in Cubic Centimetres and Cubic Metres', 'pp. 98–100'],
    ['iso', 'Drawing Cubes and Cuboids on Isometric Grids', 'pp. 101–102'],
    ['views', 'Drawing Different Views of Solids on Square Grids', 'pp. 103–104'],
    ['cuboid', 'Volume of Cubes and Cuboids', 'pp. 105–107'],
    ['liquid', 'Volume of Liquids', 'pp. 108–109'],
    ['word', 'Word Problems', 'pp. 110–115'],
    ['around', 'Mathematics Around Us', 'p. 116'],
    ['think', 'Thinking Aloud', 'p. 117'],
    ['learnt', 'What Have I Learnt?', 'p. 118'],
  ], '5A'),
]

const [C4, C5, C6] = P5_CHAPTERS_A2

// ===========================================================================
// Chapter 4: Four Operations of Fractions
// ===========================================================================

const c4: Deck[] = [
  section(C4, 'opener', 'One and a half apple pies is 3 halves; 2/5 of the doughnuts are chocolate; and half of those get eaten. What fraction is left?', { scene: 'kitchen', sprites: ['tart', 'donut'] }, [
    s('pies', 'Pies and doughnuts', 'TB 5A p. 49', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 14 }, { who: 'ravi', x: 82, flip: true }]}
        lines={[
          { who: 'jessie', text: 'I have *1 1/2* apple pies. That is *3 halves*.', show: <Pies f={[3, 2]} size={4} /> },
          { who: 'ravi', text: 'There are 10 doughnuts. *2/5* of them are chocolate: that is 4 doughnuts.', show: <FracArea a={[1, 1]} b={[2, 5]} show="cols" size={9} /> },
          { who: 'jessie', text: 'If I eat *half* of the chocolate ones, I eat *1/2 of 2/5* of the box.', show: <FracArea a={[1, 2]} b={[2, 5]} size={9} /> },
          { who: 'ravi', text: '1/2 of 2/5 is *1/5*. So 4/5 of the doughnuts are left. We need to *add, subtract and multiply* fractions!', show: eq('1/2 × 2/5 = 2/10 = 1/5') },
        ]}
      />
    )),
  ], 10),
  section(C4, 'addsub', 'Add and subtract mixed numbers: the wholes, then the fractions with a common denominator; rename a whole when you need to.', { scene: 'paper', sprites: ['tart'] }, [
    s('recap', 'Recap: unlike fractions', 'TB 5A p. 50', () => <FracAddSub2 items={[{ a: [2, 3], b: [1, 5], op: '+' }, { a: [5, 6], b: [3, 4], op: '-' }, { a: [1, 8], b: [9, 10], op: '+', unit: 'ℓ' }, { a: [3, 4], b: [1, 5], op: '-', unit: 'm' }]} intro="Make the denominators the same first." />, ['The first common multiple of 4 and 6 is 12: 5/6 = 10/12 and 3/4 = 9/12.']),
    s('potatoes', 'Potatoes for curry', 'TB 5A p. 51', () => <BarProblem scene="kitchen" text="Mdm Fauziah bought 1 kg of potatoes. She used 2/5 kg for chicken curry and gave her neighbour 1/10 kg. How much was left?" model={<BarModel rows={[{ name: 'potatoes', parts: [{ v: '2/5 kg', w: 4 }, { v: '1/10 kg', w: 1 }, { v: '?', w: 5 }] }]} total={{ v: '1 kg' }} />} qs={[w('1 − 2/5 = ?', '3/5', '1/5', '2/5'), w('3/5 − 1/10 = ?', '1/2', '2/5', '1/5'), w('How much was left?', '1/2 kg', '3/10 kg', '1/5 kg')]} />),
    s('add', 'Adding mixed numbers', 'TB 5A pp. 52–53', () => (
      <Teach
        title="Add the wholes, then the fractions"
        scene="sky"
        guide={{ who: 'pip', text: 'A mixed number is a whole number and a fraction.' }}
        cards={[
          { head: '1 1/2 + 1 1/3', body: 'Wholes: 1 + 1 = 2. Fractions: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.', visual: eq('= 2 5/6') },
          { head: 'with pictures', body: 'one and a half pies and one and a third pies', visual: row(<><Pies f={[3, 2]} size={2.6} /><Pies f={[4, 3]} size={2.6} colour="#78e4f5" /></>) },
          { head: '1 3/4 + 2 5/12', body: '3 3/4 + 5/12 = 3 9/12 + 5/12 = 3 14/12 = 4 2/12', visual: eq('= 4 1/6') },
          { head: 'too many twelfths', body: '14/12 is more than 1 whole: 14/12 = 1 2/12. Add that whole to the 3.', visual: eq('3 14/12 = 4 2/12') },
        ]}
      />
    )),
    s('addtry', 'Add', 'TB 5A p. 53', () => <FracAddSub2 items={[{ a: [3, 2], b: [4, 3], op: '+' }, { a: [7, 4], b: [29, 12], op: '+' }, { a: [12, 5], b: [17, 4], op: '+' }]} intro="Add. Give the answer as a mixed number in its simplest form." />),
    s('sub', 'Subtracting mixed numbers', 'TB 5A pp. 54–55', () => (
      <Teach
        title="Subtract the wholes, then the fractions"
        scene="sky"
        guide={{ who: 'bolt', text: 'Not enough eighths? Rename a whole!' }}
        cards={[
          { head: '2 1/2 − 1 2/5', body: 'Wholes: 2 − 1 = 1. Fractions: 5/10 − 4/10 = 1/10.', visual: eq('= 1 1/10') },
          { head: '3 1/4 − 1 5/8', body: '3 1/4 − 1 = 2 1/4 = 2 2/8. But 2/8 − 5/8? Not enough eighths.', visual: eq('2 2/8 − 5/8 = ?') },
          { head: 'rename', body: '2 2/8 = 1 + 8/8 + 2/8 = 1 10/8', visual: eq('2 2/8 = 1 10/8') },
          { head: 'then subtract', body: '1 10/8 − 5/8 = 1 5/8', visual: eq('3 1/4 − 1 5/8 = 1 5/8') },
        ]}
      />
    )),
    s('subtry', 'Subtract', 'TB 5A p. 55', () => <FracAddSub2 items={[{ a: [5, 2], b: [7, 5], op: '-' }, { a: [13, 4], b: [13, 8], op: '-' }, { a: [5, 1], b: [10, 7], op: '-' }]} intro="Subtract. Rename a whole if you need to." />, ['Check each answer with a calculator that does fractions, or by adding back.']),
  ], 25),
  section(C4, 'wordas', 'Word problems with mixed numbers: draw the bars, then add or subtract.', { scene: 'market', sprites: ['bag'] }, [
    s('boxes', 'Three boxes', 'TB 5A p. 56', () => <BarProblem scene="market" text="Box X has a mass of 8 1/2 kg. It is 2 2/5 kg lighter than Box Y. Box Y is 1 1/4 kg heavier than Box Z. What is the mass of Box Z?" model={<BarModel rows={[{ name: 'Box X', parts: [{ v: '8 1/2 kg', w: 17 }] }, { name: 'Box Y', parts: [{ v: '8 1/2 kg', w: 17, tone: 1 }, { v: '2 2/5 kg', w: 5, tone: 3 }] }, { name: 'Box Z', parts: [{ v: '?', w: 19.5, tone: 2 }, { v: '1 1/4 kg', w: 2.5, gap: true }] }]} />} qs={[w('What is the mass of Box Y?', '10 9/10 kg', '6 1/10 kg', '10 3/7 kg'), w('Box Z = Box Y − 1 1/4 kg. What is the mass of Box Z?', '9 13/20 kg', '12 3/20 kg', '9 8/20 kg'), w('Which box is the heaviest?', 'Box Y', 'Box Z', 'Box X')]} />),
    s('flask', 'Water in a flask', 'TB 5A p. 56', () => <BarProblem scene="class" text="A flask had some water. Zara drank 1 3/8 ℓ, then poured in 1 3/4 ℓ. There was 4 ℓ in the flask then. How much water was there at first?" model={<BarModel rows={[{ name: 'now', parts: [{ v: 'at first − 1 3/8', w: 8 }, { v: '+1 3/4', w: 6 }] }]} total={{ v: '4 ℓ' }} />} qs={[w('Before she poured in water, how much was there?', '2 1/4 ℓ', '5 3/4 ℓ', '2 3/4 ℓ'), w('How much was there at first?', '3 5/8 ℓ', '3 3/8 ℓ', '4 3/8 ℓ'), w('Check: 3 5/8 − 1 3/8 + 1 3/4 = ?', '4', '3 1/2', '4 1/4')]} />, ['Work backwards: undo the pouring in, then undo the drinking.']),
  ]),
  section(C4, 'fxw', 'A fraction of a whole number, and a fraction times a whole number: multiply the numerator, or cancel first.', { scene: 'kitchen', sprites: ['donut', 'cup'] }, [
    s('recap', 'Recap: 3/4 of 12', 'TB 5A p. 57', () => <BarProblem scene="paper" text="What is 3/4 of 12? A pole is 15 m long and 2/5 of it is painted red. How long is the red part?" model={<BarModel rows={[{ name: '12', parts: [{ v: 3 }, { v: 3 }, { v: 3 }, { v: '?', w: 3 }] }, { name: 'pole', parts: [{ v: '', w: 3, tone: 1 }, { v: '', w: 3, tone: 1 }, { v: '', w: 3, tone: 0 }, { v: '', w: 3, tone: 0 }, { v: '', w: 3, tone: 0 }] }]} braces={[{ row: 1, from: 0, to: 1, v: '?', side: 'above' }]} total={{ v: '15 m', row: 1 }} />} qs={[w('4 units = 12, so 1 unit = ?', 3, 4, 9), w('3/4 of 12 = ?', 9, 3, 16), w('5 units = 15 m, so 2 units = ?', '6 m', '3 m', '9 m')]} />),
    s('doughnuts', 'Two ways', 'TB 5A p. 58', () => (
      <Teach
        title="2/5 of 10"
        scene="sky"
        guide={{ who: 'jessie', text: '“of” means multiply.' }}
        cards={[
          { head: 'multiply the numerator', body: '2/5 × 10 = (2 × 10)/5 = 20/5 = 4', visual: eq('2/5 × 10 = 20/5 = 4') },
          { head: 'cancel first', body: '5 goes into 10 twice: 2/5 × 10 = 2 × 2 = 4', visual: eq('2/5 × 10 = 2 × 2 = 4') },
          { head: 'with a model', body: '5 units = 10, so 1 unit = 2, and 2 units = 4', visual: <BarModel rows={[{ name: '10 doughnuts', parts: [{ v: 2, tone: 1 }, { v: 2, tone: 1 }, { v: 2 }, { v: 2 }, { v: 2 }] }]} /> },
          { head: 'the order does not matter', body: '2/5 × 12 has the same value as 12 × 2/5, just like 4 × 3 = 3 × 4.', visual: eq('12 × 2/5 = 24/5 = 4 4/5') },
        ]}
      />
    )),
    s('glasses', 'Glasses into a jug', 'TB 5A p. 59', () => <AskAbout tag="fraction × whole number" scene="kitchen" intro="12 glasses each hold 2/5 ℓ of water. All of it is poured into a jug." visual={<FracStrip f={[24, 5]} width={22} label="12 × 2/5 ℓ" />} qs={[w('Which multiplication do we need?', '2/5 × 12', '2/5 + 12', '12 ÷ 2/5'), w('2/5 × 12 = ?', '24/5', '2/60', '14/5'), w('How much water is in the jug?', '4 4/5 ℓ', '4 2/5 ℓ', '5 4/5 ℓ')]} />),
    s('improper', 'Improper fraction × whole number', 'TB 5A p. 60', () => <AskAbout tag="fraction × whole number" scene="paper" intro="Multiply. Cancel when you can." visual={eq('3/2 × 2 = 3   ·   4/3 × 7 = 28/3')} qs={[w('3/2 × 2 = ?', 3, '6/4', '3/4'), w('4/3 × 7 = ?', '9 1/3', '28/21', '4/21'), w('5/2 × 4 = ?', 10, '20/8', '5/8'), w('8/5 × 6 = ?', '9 3/5', '48/30', '8 3/5')]} />),
  ]),
  section(C4, 'fxf', 'A fraction of a fraction: multiply the numerators and multiply the denominators; cancel first to keep numbers small.', { scene: 'kitchen', sprites: ['melon'] }, [
    s('pizza', 'A third of a half', 'TB 5A p. 61', () => (
      <AskAbout
        tag="fraction × fraction"
        scene="kitchen"
        intro="Mei had 1/2 of a pizza. She gave 1/3 of it to a friend."
        visual={(qi) => (qi === 0 ? <FracArea a={[1, 3]} b={[1, 2]} show="cols" size={10} /> : <FracArea a={[1, 3]} b={[1, 2]} size={10} />)}
        qs={[w('What fraction of the whole pizza is the half she had?', '1/2', '1/3', '1/6'), w('1/3 of 1/2 is how many of the small parts out of 6?', '1 out of 6', '1 out of 5', '2 out of 6'), w('How much of the pizza did she give away?', '1/6', '1/5', '2/3'), w('Is 1/3 of 1/2 the same as 1/2 of 1/3?', 'Yes, both are 1/6', 'No')]}
      />
    ), ['Multiply the numerators, then multiply the denominators: 1 × 1 / 3 × 2 = 1/6.']),
    s('area', 'The area model', 'TB 5A p. 62', () => <FracAreaTool />, ['Try 1/4 × 5/6: the dark part is 5 out of 24.']),
    s('cancel', 'Cancel first', 'TB 5A pp. 62–63', () => (
      <Teach
        title="Multiplying two fractions"
        scene="sky"
        guide={{ who: 'bolt', text: 'Cancelling keeps the numbers small.' }}
        cards={[
          { head: '1/4 × 5/6', body: '= (1 × 5)/(4 × 6) = 5/24', visual: <FracArea a={[1, 4]} b={[5, 6]} size={7} /> },
          { head: '1/5 × 5/7', body: 'Cancel the 5s: 1/1 × 1/7 = 1/7', visual: eq('1/5 × 5/7 = 1/7') },
          { head: '3/4 × 8/7', body: '4 goes into 8 twice: 3/1 × 2/7 = 6/7', visual: eq('3/4 × 8/7 = 6/7') },
          { head: '6/4 × 8/3', body: '3 into 6 = 2, 4 into 8 = 2: 2 × 2 = 4', visual: eq('6/4 × 8/3 = 4') },
        ]}
      />
    )),
    s('talk', 'Less than 1 or more?', 'TB 5A p. 64', () => <AskAbout tag="math talk" scene="paper" intro="Look at the size of each product." visual={eq('2/3 × 1/5   ·   1/4 × 5/2   ·   4/4 × 3/3')} qs={[w('Two proper fractions multiplied give …', 'always less than 1', 'always more than 1', 'exactly 1'), w('1/4 × 5/2 = ?', '5/8', '1 1/4', '6/6'), w('24/5 × 1/2 = ?', '2 2/5', '12/10', '24/10'), w('5/4 × 3/2 = ?', '1 7/8', '15/6', '8/6')]} />, ['Proper × proper is less than 1. Proper × improper can be less or more. Improper × improper is 1 or more.']),
  ]),
  section(C4, 'mxw', 'A mixed number times a whole number: make it an improper fraction first.', { scene: 'kitchen', sprites: ['tart'] }, [
    s('pies', 'Pies for three children', 'TB 5A p. 65', () => <AskAbout tag="mixed number × whole number" scene="kitchen" intro="Mdm Kwek gives each of her 3 children 1 1/2 pies." visual={row(<><Pies f={[3, 2]} size={2.8} /><Pies f={[3, 2]} size={2.8} /><Pies f={[3, 2]} size={2.8} /></>)} qs={[w('1 1/2 as an improper fraction is …', '3/2', '2/3', '11/2'), w('3/2 × 3 = ?', '9/2', '9/6', '3/6'), w('How many pies altogether?', '4 1/2', '3 1/2', '4 1/3'), w('Another way: 3 × 1 + 3 × 1/2 = ?', '4 1/2', '3 1/2', '6')]} />),
    s('rope', 'Four ropes', 'TB 5A p. 65', () => <AskAbout tag="mixed number × whole number" scene="market" intro="A piece of rope is 2 1/5 m long." visual={<BarModel rows={[{ name: '4 ropes', parts: [{ v: '2 1/5 m' }, { v: '2 1/5 m' }, { v: '2 1/5 m' }, { v: '2 1/5 m' }] }]} total={{ v: '?' }} />} qs={[w('2 1/5 = ?', '11/5', '12/5', '7/5'), w('What is the total length of 4 such ropes?', '8 4/5 m', '8 1/5 m', '8 4/20 m'), w('6 × 1 2/9 = ?', '7 1/3', '6 2/9', '7 2/9')]} />),
  ]),
  section(C4, 'word', 'Fraction word problems: a fraction of a set, a fraction of a remainder, and finding the whole from a part.', { scene: 'class', sprites: ['star', 'bag'] }, [
    s('concert', 'Adults and children', 'TB 5A p. 66', () => <BarProblem scene="night" text="There are 150 people at a concert. 2/3 of them are adults and the rest are children." model={<BarModel rows={[{ name: 'people', parts: [{ v: 'adults', w: 1, tone: 1 }, { v: 'adults', w: 1, tone: 1 }, { v: 'children', w: 1 }] }]} total={{ v: 150 }} />} qs={[w('What is 1 unit?', 50, 75, 100), w('How many adults?', 100, 50, 75), w('How many children?', 50, 100, 75)]} />),
    s('flour', 'A third of the flour', 'TB 5A p. 66', () => <BarProblem scene="kitchen" text="Mdm Kalsom had 3/4 kg of flour. She used 1/3 of it to bake a cake." model={<BarModel rows={[{ name: 'flour', parts: [{ v: 'used', w: 1, tone: 1 }, { v: '', w: 1 }, { v: '', w: 1 }] }]} total={{ v: '3/4 kg' }} />} qs={[w('How much flour did she use?', '1/4 kg', '1/3 kg', '1/12 kg'), w('How much was left?', '1/2 kg', '1/4 kg', '2/3 kg')]} />),
    s('glasses', 'Girls who wear glasses', 'TB 5A p. 67', () => <BarProblem scene="class" text="There are 480 pupils in a hall. 3/5 of them are girls. 1/4 of the girls wear glasses. How many girls wear glasses?" model={<BarModel rows={[{ name: 'pupils', parts: [{ v: 'girls', w: 3, tone: 1 }, { v: 'boys', w: 2 }] }, { name: 'girls', parts: [{ v: 'glasses', w: 1, tone: 2 }, { v: '', w: 3, tone: 1 }] }]} total={{ v: 480, row: 0 }} />} qs={[w('How many girls are there?', 288, 192, 96), w('How many girls wear glasses?', 72, 120, 96), w('Another way: 1/4 × 3/5 = ? of all pupils', '3/20', '4/9', '3/9'), w('3/20 of 480 = ?', 72, 96, 60)]} />),
    s('money', 'A fraction of what is left', 'TB 5A p. 68', () => <BarProblem scene="market" text="Farhan spent 1/4 of his money on transport and 1/3 of the remainder on food. What fraction of his money did he spend on food?" model={<BarModel rows={[{ name: 'money', parts: [{ v: 'transport', w: 1, tone: 1 }, { v: 'food', w: 1, tone: 2 }, { v: '', w: 1 }, { v: '', w: 1 }] }]} />} qs={[w('What fraction was left after transport?', '3/4', '1/4', '2/3'), w('1/3 of 3/4 = ?', '1/4', '1/12', '1/7'), w('What fraction did he spend on food?', '1/4', '1/3', '1/12')]} />, ['In the model, 1/3 of the 3 remaining quarters is 1 quarter.']),
    s('carnival', 'Prizes at the carnival', 'TB 5A p. 69', () => <BarProblem scene="park" text="3/8 of the visitors to a carnival were adults; the rest were children. 1/3 of the adults and 4/5 of the children won a prize. 50 visitors won prizes. How many visitors were there?" model={<BarModel rows={[{ name: 'adults', parts: [{ v: 'won', w: 1, tone: 1 }, { v: '', w: 1 }, { v: '', w: 1 }] }, { name: 'children', parts: [{ v: 'won', w: 1, tone: 1 }, { v: 'won', w: 1, tone: 1 }, { v: 'won', w: 1, tone: 1 }, { v: 'won', w: 1, tone: 1 }, { v: '', w: 1 }] }]} />} qs={[w('Adults are 3 units and children 5 units. How many units won a prize?', 5, 8, 4), w('5 units = 50, so 1 unit = ?', 10, 5, 50), w('How many visitors were there?', 80, 50, 130)]} />),
    s('buttons', 'Buttons of four colours', 'TB 5A p. 70', () => <BarProblem scene="class" text="1/4 of a box of buttons were red and 1/3 were blue. 1/5 of the rest were green and the others white. There were 36 more white than green buttons." model={<BarModel rows={[{ name: 'buttons', parts: [{ v: 'red', w: 3 }, { v: 'blue', w: 4 }, { v: 'green', w: 1, tone: 1 }, { v: 'white', w: 4, tone: 2 }] }]} />} qs={[w('1/4 + 1/3 = ?', '7/12', '2/7', '5/12'), w('What fraction were green?', '1/12', '1/5', '5/12'), w('White − green = 3 units = 36. How many buttons altogether?', 144, 108, 180)]} />),
    s('crate', 'Fruit in a crate', 'TB 5A p. 71', () => <BarProblem scene="market" text="3/7 of the fruit in a crate were apples. 5/8 of the rest were pears and the others oranges. There were 42 more pears than oranges. How many fruits were there?" model={<BarModel rows={[{ name: 'crate', parts: [{ v: 'apples', w: 6 }, { v: 'pears', w: 5, tone: 1 }, { v: 'oranges', w: 3, tone: 2 }] }]} />} qs={[w('Cut each seventh into 2: how many units are there now?', 14, 7, 8), w('Pears − oranges = 5 − 3 = 2 units = 42. 1 unit = ?', 21, 42, 14), w('How many fruits?', 294, 147, 336)]} />, ['The units must all be the same size, so the 4 sevenths left are split into 8 equal parts.']),
    s('group', 'Swim, jog or cycle', 'TB 5A p. 72', () => <BarProblem scene="park" text="In a group, 18 children like to swim, 3/7 of the rest like to jog and the others like to cycle. 1/4 of the group like to cycle. How many children are there?" model={<BarModel rows={[{ name: 'group', parts: [{ v: 'swim 18', w: 9 }, { v: 'jog', w: 3, tone: 1 }, { v: 'cycle', w: 4, tone: 2 }] }]} />} qs={[w('Cycle is 4 units and is 1/4 of the group. How many units in the group?', 16, 12, 7), w('Swimmers are 16 − 7 = 9 units = 18. 1 unit = ?', 2, 9, 18), w('How many children?', 32, 36, 28)]} />),
  ], 30),
  section(C4, 'around', 'Fractions in a recipe, an estate survey, a fabric shop and a phone data plan.', { scene: 'kitchen', sprites: ['cupcake'] }, [
    s('estate', 'Our estate in numbers', 'TB 5A p. 74', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="A residents’ newsletter reports these fractions."
        visual={<DataBoard title="Nutmeg Rise: our estate in numbers" sub="residents’ committee survey" head={['fact', 'fraction']} rows={[['residents who live in flats', '4/5'], ['of those, aged 65 and above', '1/6'], ['of those, who walk to the market', '2/3'], ['residents with a pet', '3/10']]} foot="about 9000 residents took part" />}
        qs={[w('What fraction of all residents live in flats and are 65 or above?', '2/15', '4/30', '5/11'), w('About how many residents is that, out of 9000?', 1200, 1500, 2000), w('What fraction of all residents are 65+, live in flats and walk to the market?', '4/45', '2/9', '7/30'), w('How many residents have a pet?', 2700, 3000, 900)]}
      />
    ), ['1/6 of 4/5 = 4/30 = 2/15. 2/15 of 9000 = 1200.']),
    s('recipe', 'Scaling a recipe', 'TB 5A p. 74', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="Jessie wants to make 1 1/2 times this recipe for the class party."
        visual={<RecipeCard title="Pandan chiffon cake" serves="makes 1 cake · serves 8" items={[{ amount: '1 1/4 cups', what: 'cake flour' }, { amount: '3/4 cup', what: 'sugar' }, { amount: '1/2 cup', what: 'coconut milk' }, { amount: '2 2/3 tbsp', what: 'pandan juice' }, { amount: '6', what: 'eggs' }]} />}
        qs={[w('How much flour for 1 1/2 times the recipe?', '1 7/8 cups', '1 3/4 cups', '2 1/4 cups'), w('How much sugar?', '1 1/8 cups', '1 1/4 cups', '3/8 cup'), w('How many eggs?', 9, 8, 12), w('How much pandan juice?', '4 tbsp', '3 1/3 tbsp', '4 2/3 tbsp')]}
      />
    )),
    s('fabric', 'At the fabric shop', 'TB 5A p. 74', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="A tailor buys cloth by the metre for costumes."
        visual={<Receipt shop="Arab Street Textiles" addr="cut to order · no returns on cut cloth" lines={[{ item: 'batik cotton', amount: '2 3/4 m', note: '$8 per metre' }, { item: 'silk lining', amount: '1 5/8 m', note: '$12 per metre' }]} total="?" note="all lengths cut to the nearest 1/8 m" />}
        qs={[w('How many metres of cloth altogether?', '4 3/8 m', '3 8/12 m', '4 1/4 m'), w('How much more batik than lining?', '1 1/8 m', '1 2/8 m', '1 3/8 m'), w('What does the batik cost? 2 3/4 × $8', '$22', '$16 3/4', '$24'), w('What does the lining cost? 1 5/8 × $12', '$19.50', '$17.50', '$12 5/8')]}
      />
    )),
    s('data', 'Mobile data', 'TB 5A p. 74', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="A family shares 20 GB of mobile data a month."
        visual={<DataBoard title="Family data plan · June" sub="20 GB shared" head={['who', 'used']} rows={[['Mum', '2/5 of the data'], ['Dad', '1/4 of the data'], ['Kai', '1/2 of what was left after Mum and Dad']]} foot="unused data does not roll over" />}
        qs={[w('What fraction did Mum and Dad use together?', '13/20', '2/9', '3/5'), w('What fraction was left after them?', '7/20', '7/9', '1/3'), w('What fraction did Kai use?', '7/40', '7/20', '1/2'), w('How many GB did Kai use?', '3 1/2 GB', '7 GB', '10 GB')]}
      />
    )),
  ]),
  section(C4, 'think', 'Can you cancel before making an improper fraction?', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Do you agree?', 'TB 5A p. 74', () => <ClaimVote prompt={<>Kai worked out <b>2 1/3 × 6</b> like this: cancel the 3 and the 6, then 2 × 2 = 4.</>} visual={eq('2 1/3 × 6 = ?')} claims={[{ who: 'ravi', text: 'Cancel first, it is quicker: 4.', right: false }, { who: 'jessie', text: 'Make it 7/3 first: 7/3 × 6 = 14.', right: true }]} why="2 1/3 is 2 + 1/3, not 2 × 1/3. Change a mixed number to an improper fraction before multiplying." />),
  ]),
  section(C4, 'learnt', 'Adding, subtracting and multiplying fractions and mixed numbers.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A pp. 75–76', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'pip', text: 'Same denominators to add; anything goes to multiply!' }}
        cards={[
          { head: 'add and subtract', body: '1 3/4 + 2 1/6 = 3 9/12 + 2/12 = 3 11/12 · 2 7/8 − 1 1/3 = 1 13/24', visual: eq('1 3/4 + 2 1/6 = 3 11/12') },
          { head: 'fraction × whole number', body: '2/3 × 12 = 24/3 = 8, or cancel: 2 × 4 = 8', visual: eq('2/3 × 12 = 8') },
          { head: 'two fractions', body: '1/4 × 2/3 = 2/12 = 1/6 · 9/5 × 1/3 = 3/5', visual: <FracArea a={[1, 4]} b={[2, 3]} size={6} /> },
          { head: 'mixed × whole', body: '1 2/5 × 15 = 7/5 × 15 = 7 × 3 = 21', visual: eq('1 2/5 × 15 = 21') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 76 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: '3 1/6 − 1 3/4 = ?', visual: eq('rename a whole'), options: ['1 5/12', '2 5/12', '1 7/12'], answer: '1 5/12' },
          { prompt: '3/8 × 4/9 = ?', visual: <FracArea a={[3, 8]} b={[4, 9]} size={6} />, options: ['1/6', '7/17', '12/17'], answer: '1/6' },
          { prompt: '5/6 of 42 = ?', visual: eq('42 ÷ 6 × 5'), options: [35, 30, 36], answer: 35 },
          { prompt: '2 3/4 × 8 = ?', visual: eq('11/4 × 8'), options: [22, 16, '16 3/4'], answer: 22 },
        ]}
      />
    )),
  ]),
]

const c4Tries: Deck[] = [
  letsTry(C4, 1, 'addsub', '53', 'Add mixed numbers', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 1', 'TB 5A p. 53', () => <FracAddSub2 items={[{ a: [3, 1], b: [17, 6], op: '+' }, { a: [12, 5], b: [17, 4], op: '+' }, { a: [19, 10], b: [8, 5], op: '+' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub2 items={[{ a: [7, 3], b: [9, 4], op: '+' }, { a: [11, 8], b: [5, 2], op: '+' }]} />)]),
  letsTry(C4, 2, 'addsub', '55', 'Subtract mixed numbers', { scene: 'paper', sprites: ['tart'] },
    [s('a', 'Let’s Try 2', 'TB 5A p. 55', () => <FracAddSub2 items={[{ a: [5, 1], b: [10, 7], op: '-' }, { a: [31, 9], b: [11, 6], op: '-' }, { a: [53, 12], b: [7, 6], op: '-' }, { a: [71, 10], b: [7, 2], op: '-' }]} />)],
    [s('m1', 'more', 'more', () => <FracAddSub2 items={[{ a: [19, 4], b: [17, 6], op: '-' }, { a: [3, 1], b: [7, 5], op: '-' }]} />)]),
  letsTry(C4, 3, 'wordas', '56', 'The flask', { scene: 'class', sprites: ['cup'] },
    [s('a', 'Let’s Try 3', 'TB 5A p. 56', () => <AskAbout tag="word problem" scene="class" intro="A flask had some water. 1 3/8 ℓ was drunk, then 1 3/4 ℓ was poured in. There was 4 ℓ in the end." visual={<BarModel rows={[{ name: 'flask', parts: [{ v: 'at first', w: 7 }, { v: '− 1 3/8 + 1 3/4', w: 3 }] }]} total={{ v: '4 ℓ' }} />} qs={[w('How much water was in the flask at first?', '3 5/8 ℓ', '3 3/8 ℓ', '4 3/8 ℓ')]} />)],
    [s('m1', 'ribbon', 'more', () => <BarProblem scene="market" text="A ribbon was 5 1/2 m long. 1 3/4 m was cut off, then 2 2/3 m more was tied on. How long is it now?" model={<BarModel rows={[{ name: 'ribbon', parts: [{ v: '5 1/2 m', w: 11 }] }]} />} qs={[w('After cutting, it is …', '3 3/4 m', '4 1/4 m', '3 1/4 m'), w('How long is it now?', '6 5/12 m', '6 1/12 m', '5 5/12 m')]} />)]),
  letsTry(C4, 4, 'fxw', '59', 'Fraction of a number', { scene: 'kitchen', sprites: ['donut'] },
    [s('a', 'Let’s Try 4', 'TB 5A p. 59', () => <AskAbout tag="fraction × whole number" scene="kitchen" intro="Find each value." visual={eq('n/d of N = n × N ÷ d')} qs={[w('3/7 of 28 = ?', 12, 4, 21), w('20 × 7/10 = ?', 14, 140, 2), w('Mrs Goh has 120 buttons. 4/5 are red. How many are red?', 96, 24, 100), w('A block of butter is 3/10 kg. 3 blocks are needed. How many kilograms?', '9/10 kg', '3/30 kg', '1 kg')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="fraction × whole number" scene="kitchen" intro="Find each value." visual={eq('cancel first!')} qs={[w('5/8 of 64 = ?', 40, 8, 48), w('36 × 5/9 = ?', 20, 4, 25), w('3/4 h of a 60-minute hour is …', '45 min', '34 min', '40 min')]} />)]),
  letsTry(C4, 5, 'fxw', '60', 'Improper × whole number', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 5', 'TB 5A p. 60', () => <AskAbout tag="fraction × whole number" scene="paper" intro="Find the value." visual={eq('5/2 × 4 · 8/5 × 6')} qs={[w('5/2 × 4 = ?', 10, '20/8', 9), w('The product of 8/5 and 6, as a mixed number', '9 3/5', '8 3/5', '9 1/5')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="fraction × whole number" scene="paper" intro="Find the value." visual={eq('improper × whole')} qs={[w('7/4 × 6 = ?', '10 1/2', '10 1/4', '42/24'), w('9/2 × 10 = ?', 45, 90, '9/20')]} />)]),
  letsTry(C4, 6, 'fxf', '62', 'Fraction of a fraction', { scene: 'kitchen', sprites: ['melon'] },
    [s('a', 'Let’s Try 6', 'TB 5A p. 62', () => <AskAbout tag="fraction × fraction" scene="kitchen" intro="Give each answer in simplest form." visual={(qi) => <FracArea a={qi === 1 ? [5, 6] : [1, 8]} b={qi === 1 ? [2, 3] : [4, 5]} size={8} />} qs={[w('1/8 of 4/5 = ?', '1/10', '5/13', '4/13'), w('5/6 of 2/3 = ?', '5/9', '7/9', '10/9'), w('Mdm Rahimah had 5/8 kg of peanuts and used 3/4 of them. How many kilograms did she use?', '15/32 kg', '8/12 kg', '1/2 kg')]} />)],
    [s('m1', 'more', 'more', () => <FracAreaTool />)]),
  letsTry(C4, 7, 'fxf', '63', 'Find the product', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 7', 'TB 5A p. 63', () => <AskAbout tag="fraction × fraction" scene="paper" intro="Find the product." visual={eq('cancel, then multiply')} qs={[w('2/5 × 9/5 = ?', '18/25', '11/10', '18/10'), w('7/6 × 2/3 = ?', '7/9', '14/9', '9/9')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="fraction × fraction" scene="paper" intro="Find the product." visual={eq('cancel, then multiply')} qs={[w('4/9 × 3/8 = ?', '1/6', '7/17', '12/17'), w('10/3 × 9/20 = ?', '1 1/2', '90/60', '1 1/3')]} />)]),
  letsTry(C4, 8, 'fxf', '64', 'Mixed-number answers', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 8', 'TB 5A p. 64', () => <AskAbout tag="fraction × fraction" scene="paper" intro="Give each as a mixed number in simplest form." visual={eq('9/8 × 4/3 · 6/5 × 7/2')} qs={[w('9/8 × 4/3 = ?', '1 1/2', '1 1/3', '36/24'), w('6/5 × 7/2 = ?', '4 1/5', '4 2/5', '42/10')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="fraction × fraction" scene="paper" intro="Find the product." visual={eq('improper × improper')} qs={[w('5/3 × 9/4 = ?', '3 3/4', '45/7', '3 1/4'), w('7/2 × 4/7 = ?', 2, '28/14', '1 1/2')]} />)]),
  letsTry(C4, 9, 'mxw', '65', 'Mixed number × whole number', { scene: 'market', sprites: ['bag'] },
    [s('a', 'Let’s Try 9', 'TB 5A p. 65', () => <AskAbout tag="mixed × whole" scene="market" intro="Find the value." visual={eq('make it improper first')} qs={[w('6 × 1 2/9 = ?', '7 1/3', '6 2/9', '7 2/9'), w('A rope is 2 1/5 m long. What is the length of 4 such ropes?', '8 4/5 m', '8 1/5 m', '8 4/20 m')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="mixed × whole" scene="market" intro="Find the value." visual={eq('make it improper first')} qs={[w('3 1/4 × 8 = ?', 26, 24, '24 1/4'), w('5 × 2 2/3 = ?', '13 1/3', '10 2/3', '13 2/3')]} />)]),
  letsTry(C4, 10, 'word', '73', 'Word problems', { scene: 'class', sprites: ['coin'] },
    [
      s('a', 'Let’s Try 10(a)–(c)', 'TB 5A p. 73', () => <AskAbout tag="word problems" scene="class" intro="Solve." visual={<BarModel rows={[{ name: 'whole', parts: [{ v: '', tone: 1 }, { v: '' }, { v: '' }] }]} />} qs={[w('Nurul made 7/8 ℓ of juice and drank 4/5 of it. How much did she drink?', '7/10 ℓ', '11/13 ℓ', '3/40 ℓ'), w('280 ribbons; 9/10 are green. How many green ribbons?', 252, 28, 224), w('How many more green than yellow?', 224, 252, 196), w('2/7 of the pens are blue, 7/10 of the rest are red, the rest green. What fraction are green?', '3/14', '3/10', '1/14')]} />),
      s('b', 'Let’s Try 10(d)–(e)', 'TB 5A p. 73', () => <AskAbout tag="word problems" scene="class" intro="Solve." visual={<BarModel unit="$" rows={[{ name: '$210', parts: [{ v: 'wife', w: 3 }, { v: 'spent', w: 2 / 3 }, { v: 'left', w: 4 / 3 }] }]} />} qs={[w('A man had $210. He gave 3/5 to his wife and spent 1/3 of the rest. How much did he spend?', '$28', '$42', '$70'), w('How much did he have left?', '$56', '$84', '$28'), w('2 kg of nuts; 3/5 used for salad; guests ate 1/4 of the rest. How many grams did the guests eat?', '200 g', '300 g', '500 g')]} />),
    ],
    [s('m1', 'more', 'more', () => <BarProblem scene="class" text="2/5 of a class walk to school. 1/2 of the rest take the bus. The other 9 come by car. How many pupils are in the class?" model={<BarModel rows={[{ name: 'class', parts: [{ v: 'walk', w: 4 }, { v: 'bus', w: 3, tone: 1 }, { v: 'car 9', w: 3, tone: 2 }] }]} />} qs={[w('What fraction come by car?', '3/10', '1/2', '3/5'), w('How many pupils?', 30, 45, 18)]} />)]),
]

const c4Tools: Deck[] = [
  tool(C4, 'p5-fracarea', 'Fraction of a fraction', 'Choose two fractions and count the overlap.', 'fxf', 'paper', ['star'], () => <FracAreaTool />),
]

// ===========================================================================
// Chapter 5: Area of Triangle
// ===========================================================================

/** Triangle EFG and its three heights, one for each base (TB 5A p. 79). */
const EFG: [P, P, P] = [[1, 9], [5, 2], [11, 9]]
const OBT: [P, P, P] = [[1, 9], [7, 9], [11, 3]]

const shapeFig = (spec: FigSpec, size = 15) => <Fig spec={spec} size={size * 1.5} />

const c5: Deck[] = [
  section(C5, 'opener', 'A bridge, a sandwich and a sail: triangles everywhere. How much space does a triangle cover?', { scene: 'beach', sprites: ['sandwich', 'boat'] }, [
    s('sandwich', 'Half a sandwich', 'TB 5A p. 77', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'pip', x: 14 }, { who: 'jessie', x: 82, flip: true }]}
        lines={[
          { who: 'pip', text: 'This square sandwich is *10 cm* by *10 cm*. Its area is 100 cm².', show: shapeFig({ w: 10, h: 10, grid: true, polys: [{ pts: [[0, 0], [10, 0], [10, 10], [0, 10]], fill: '#ffe2a8' }], dims: [{ a: [0, 10], b: [10, 10], text: '10 cm' }, { a: [10, 0], b: [10, 10], text: '10 cm' }] }, 12) },
          { who: 'jessie', text: 'Cut it from corner to corner. Each piece is a *triangle*: exactly *half* the square, 50 cm².', show: shapeFig({ w: 10, h: 10, grid: true, polys: [{ pts: [[0, 0], [10, 0], [10, 10]], fill: '#ffe2a8' }, { pts: [[0, 0], [10, 10], [0, 10]], fill: '#f4c46a' }] }, 12) },
          { who: 'pip', text: 'But what about a triangle that is *not* half of a square, like a sail or a roof?', show: <SailBoat /> },
          { who: 'jessie', text: 'Every triangle is half of a *related rectangle*. We just need its *base* and its *height*.', show: shapeFig(triSpec([[6, 1], [1, 9], [11, 9]], { names: ['C', 'A', 'B'], base: [1, 2], related: true, grid: true, w: 12, h: 10 }), 13) },
        ]}
      />
    )),
  ], 10),
  section(C5, 'bh', 'Any side of a triangle can be its base; the height is the line from the opposite corner, perpendicular to the base.', { scene: 'paper', sprites: ['star'] }, [
    s('recap', 'Recap: area', 'TB 5A p. 78', () => <AskAbout tag="recap" scene="paper" intro="Each square is 1 square unit; each half square is 1/2 square unit." visual={shapeFig({ w: 6, h: 4, grid: true, polys: [{ pts: [[0, 4], [0, 1], [2, 0], [5, 1], [6, 4]], fill: '#cfe2ff' }] }, 11)} qs={[w('A rectangle is 12 cm by 5 cm. What is its area?', '60 cm²', '34 cm²', '17 cm²'), w('A square has sides of 6 cm. What is its area?', '36 cm²', '24 cm²', '12 cm²'), w('Two half squares make …', '1 square unit', '2 square units', '1/4 square unit')]} />),
    s('teach', 'Base and height', 'TB 5A pp. 79–80', () => (
      <Teach
        title="Every side can be a base"
        scene="sky"
        guide={{ who: 'bolt', text: 'The height always meets the base at a right angle.' }}
        cards={[
          { head: 'base EG, height FH', body: 'F is the corner opposite the base. FH ⊥ EG.', visual: shapeFig(triSpec(EFG, { names: ['E', 'F', 'G'], base: [0, 2], foot: 'H', w: 12, h: 10 })) },
          { head: 'base EF, height GJ', body: 'G is opposite EF. GJ ⊥ EF.', visual: shapeFig(triSpec(EFG, { names: ['E', 'F', 'G'], base: [0, 1], foot: 'J', w: 12, h: 10 })) },
          { head: 'base FG, height EK', body: 'E is opposite FG. EK ⊥ FG.', visual: shapeFig(triSpec(EFG, { names: ['E', 'F', 'G'], base: [1, 2], foot: 'K', w: 12, h: 10 })) },
          { head: 'outside the triangle', body: 'When the triangle leans over, the height falls outside: make the base longer (dotted) to meet it.', visual: shapeFig(triSpec(OBT, { names: ['P', 'Q', 'R'], base: [0, 1], foot: 'S', w: 12, h: 10 })) },
        ]}
      />
    )),
    s('right', 'In a right-angled triangle', 'TB 5A p. 80', () => <AskAbout tag="base and height" scene="paper" intro="In triangle PQR, the angle at Q is a right angle." visual={shapeFig({ w: 10, h: 8, polys: [{ pts: [[1, 1], [1, 7], [9, 7]], fill: '#ffe9b8' }], rights: [{ at: [1, 7], a: [1, 1], b: [9, 7] }], pts: [{ at: [1, 1], name: 'P' }, { at: [1, 7], name: 'Q' }, { at: [9, 7], name: 'R' }] }, 12)} qs={[w('If QR is the base, what is the height?', 'PQ', 'PR', 'QR'), w('If PQ is the base, what is the height?', 'QR', 'PR', 'PQ'), w('Why?', 'PQ and QR are perpendicular to each other', 'PR is the longest side', 'Q is at the bottom')]} />, ['In a right-angled triangle, the two sides that make the right angle are a base and a height for each other.']),
    s('pick', 'Which is the height?', 'TB 5A p. 81', () => (
      <AskAbout
        tag="base and height"
        scene="paper"
        intro="Find the height for the base given."
        visual={(qi) =>
          qi < 2
            ? shapeFig(triSpec([[2, 9], [10, 9], [7, 2]], { names: ['K', 'M', 'L'], base: qi === 0 ? [0, 1] : [1, 2], foot: 'N', w: 12, h: 10 }), 14)
            : shapeFig(triSpec([[1, 8], [7, 8], [10, 2]], { names: ['A', 'C', 'B'], base: [0, 1], foot: 'D', w: 12, h: 10 }), 14)
        }
        qs={[w('In triangle KLM, KM is the base. Which line is the height?', 'LN', 'KL', 'LM'), w('Now LM is the base. Which line is the height?', 'KN', 'KL', 'KM'), w('In triangle ABC, AC is the base. Which line is the height?', 'BD', 'BC', 'AB'), w('Where does the height of ABC meet the base?', 'outside the triangle, on AC made longer', 'at the middle of AC', 'at A')]}
      />
    )),
  ]),
  section(C5, 'area', 'A triangle is half of its related rectangle: area = 1/2 × base × height.', { scene: 'paper', sprites: ['star'] }, [
    s('half', 'Half of the rectangle', 'TB 5A pp. 82–83', () => (
      <Teach
        title="Half of the related rectangle"
        scene="sky"
        guide={{ who: 'jessie', text: 'Cut and move the pieces: they fill the other half.' }}
        cards={[
          { head: 'rectangle ABCD', body: '6 cm × 4 cm = 24 cm². Triangle ACD is half of it: 12 cm².', visual: shapeFig({ w: 6, h: 4, grid: true, polys: [{ pts: [[0, 0], [6, 0], [6, 4], [0, 4]], fill: 'none', stroke: '#3d7be0', dash: true }, { pts: [[0, 0], [6, 4], [0, 4]] }], pts: [{ at: [0, 0], name: 'A' }, { at: [6, 0], name: 'B' }, { at: [6, 4], name: 'C' }, { at: [0, 4], name: 'D' }] }, 11) },
          { head: 'a top corner in the middle', body: 'Triangle STR: the two outside pieces match the two inside pieces. 1/2 × 4 × 4 = 8 cm².', visual: shapeFig(triSpec([[1.5, 0], [0, 4], [4, 4]], { names: ['T', 'S', 'R'], base: [1, 2], related: true, grid: true, w: 4, h: 4 }), 10) },
          { head: 'the related rectangle', body: 'It sits on the base and is as tall as the height. EFGH is NOT related to triangle EGK; JFGK is.', visual: shapeFig(triSpec([[2, 0], [0, 4], [2, 4]], { names: ['E', 'K', 'G'], base: [1, 2], related: true, grid: true, w: 4, h: 4 }), 10) },
          { head: 'the rule', body: 'Area of triangle = 1/2 × base × height', visual: eq('A = 1/2 × b × h') },
        ]}
      />
    )),
    s('apex', 'Slide the top corner', 'TB 5A p. 85', () => <ApexSlide />, ['Same base and same height: same area, however far the top corner leans.']),
    s('three', 'Three triangles', 'TB 5A pp. 84–85', () => (
      <AskAbout
        tag="area of triangle"
        scene="paper"
        intro="Use 1/2 × base × height. Ignore any side that is not the base or the height!"
        visual={(qi) =>
          qi === 0
            ? shapeFig(triSpec([[3, 1], [0, 4], [10, 4]], { names: ['', '', ''], base: [1, 2], w: 10, h: 5, dims: [{ a: [0, 4], b: [10, 4], text: '10 cm', off: -1 }, { a: [3, 1], b: [3, 4], text: '3 cm' }] }), 13)
            : qi === 1
              ? shapeFig(triSpec([[0, 0], [0, 6], [6, 6]], { names: ['', '', ''], base: [1, 2], height: false, w: 7, h: 7, dims: [{ a: [0, 6], b: [6, 6], text: '6 cm' }, { a: [0, 0], b: [0, 6], text: '6 cm' }], extra: { rights: [{ at: [0, 6], a: [0, 0], b: [6, 6] }] } }), 11)
              : shapeFig(triSpec([[8, 0], [0, 8], [5, 8]], { names: ['', '', ''], base: [1, 2], w: 9, h: 9, dims: [{ a: [0, 8], b: [5, 8], text: '5 cm', off: -1 }, { a: [8, 0], b: [8, 8], text: '8 cm', off: -1.2 }, { a: [0, 8], b: [8, 0], text: '17 cm' }, { a: [5, 8], b: [8, 0], text: '10 cm', off: -1 }] }), 13)
        }
        qs={[w('Triangle M: base 10 cm, height 3 cm. What is its area?', '15 cm²', '30 cm²', '13 cm²'), w('Triangle J: base 6 cm, height 6 cm. What is its area?', '18 cm²', '36 cm²', '12 cm²'), w('Triangle K: which two measurements do we use?', '5 cm and 8 cm', '17 cm and 10 cm', '17 cm and 8 cm'), w('What is the area of triangle K?', '20 cm²', '40 cm²', '85 cm²')]}
      />
    )),
    s('factors', 'Area 24 cm²', 'TB 5A p. 85', () => <AskAbout tag="math talk" scene="paper" intro="A right-angled triangle has an area of 24 cm². What could its base and height be?" visual={shapeFig({ w: 12, h: 8, grid: true, polys: [{ pts: [[0, 0], [0, 8], [6, 8]] }, { pts: [[0, 8], [0, 0], [6, 0], [6, 8]], fill: 'none', stroke: '#3d7be0', dash: true }], rights: [{ at: [0, 8], a: [0, 0], b: [6, 8] }] }, 12)} qs={[w('The related rectangle has an area of …', '48 cm²', '24 cm²', '12 cm²'), w('So base × height must be …', 48, 24, 12), w('Which pair could be the base and height?', '6 cm and 8 cm', '4 cm and 6 cm', '3 cm and 8 cm'), w('Which pair could NOT?', '5 cm and 10 cm', '4 cm and 12 cm', '3 cm and 16 cm')]} />, ['The factor pairs of 48: 1 and 48, 2 and 24, 3 and 16, 4 and 12, 6 and 8.']),
    s('vote', 'Same area?', 'TB 5A p. 85', () => <ClaimVote prompt={<>Triangles with the same base, between the same two lines. Same area?</>} visual={shapeFig({ w: 14, h: 6, segs: [{ a: [0, 1], b: [14, 1], colour: '#9aa3b5', dash: true }], polys: [{ pts: [[1, 5], [5, 5], [2, 1]], fill: '#ffd9a0' }, { pts: [[5.5, 5], [9.5, 5], [11, 1]], fill: '#cfe2ff' }, { pts: [[10, 5], [14, 5], [8, 1]], fill: '#cdf0cf', dash: true }] }, 16)} claims={[{ who: 'pip', text: 'No, they look different shapes.', right: false }, { who: 'ravi', text: 'Yes: same base and same height, so the same area.', right: true }]} why="Area = 1/2 × base × height. If the base and the height are the same, so is the area." />),
  ]),
  section(C5, 'composite', 'Composite figures: split them into rectangles and triangles and add, or take a piece away from a big rectangle.', { scene: 'garden', sprites: ['flower'] }, [
    s('two', 'Two ways', 'TB 5A p. 87', () => (
      <Teach
        title="Split and add, or take away"
        scene="sky"
        guide={{ who: 'pip', text: 'Both ways must give the same answer.' }}
        cards={[
          { head: 'the figure', body: 'PQRS is a rectangle 10 cm by 6 cm. PT = 6 cm. Find the area of PTRS.', visual: shapeFig({ w: 10, h: 6, polys: [{ pts: [[0, 0], [6, 0], [10, 6], [0, 6]] }, { pts: [[6, 0], [10, 0], [10, 6]], fill: '#fff' }], pts: [{ at: [0, 0], name: 'P' }, { at: [6, 0], name: 'T', dy: -0.9 }, { at: [10, 0], name: 'Q' }, { at: [10, 6], name: 'R' }, { at: [0, 6], name: 'S' }], dims: [{ a: [0, 0], b: [6, 0], text: '6 cm', off: -1 }, { a: [0, 0], b: [0, 6], text: '6 cm', off: -1 }, { a: [0, 6], b: [10, 6], text: '10 cm', off: -1 }] }, 11) },
          { head: 'split and add', body: 'square PTUS: 36 cm². Triangle TRU: 1/2 × 4 × 6 = 12 cm². Total 48 cm².', visual: shapeFig({ w: 10, h: 6, polys: [{ pts: [[0, 0], [6, 0], [6, 6], [0, 6]], fill: '#ffe9b8' }, { pts: [[6, 0], [10, 6], [6, 6]], fill: '#ffd0a0' }] }, 11) },
          { head: 'take away', body: 'rectangle PQRS: 60 cm². Take away triangle TQR: 12 cm². 60 − 12 = 48 cm².', visual: shapeFig({ w: 10, h: 6, polys: [{ pts: [[0, 0], [10, 0], [10, 6], [0, 6]], fill: '#ffe9b8' }, { pts: [[6, 0], [10, 0], [10, 6]], fill: '#fff', dash: true }] }, 11) },
          { head: 'pick the easier way', body: 'Both give 48 cm². Choose whichever needs fewer steps.', visual: eq('36 + 12 = 60 − 12 = 48') },
        ]}
      />
    )),
    s('three', 'Three pieces', 'TB 5A p. 88', () => (
      <AskAbout
        tag="composite figures"
        scene="paper"
        intro="The figure is made of a triangle A and two rectangles B and C."
        visual={shapeFig({ w: 15, h: 11, polys: [{ pts: [[0, 0], [5, 3], [0, 3]], fill: '#ffd0a0' }, { pts: [[0, 3], [15, 3], [15, 8], [0, 8]], fill: '#ffe9b8' }, { pts: [[10, 8], [15, 8], [15, 11], [10, 11]], fill: '#cfe2ff' }], texts: [{ at: [1.6, 2.1], text: 'A', bold: true }, { at: [7.5, 5.5], text: 'B', bold: true }, { at: [12.5, 9.5], text: 'C', bold: true }], dims: [{ a: [0, 3], b: [15, 3], text: '15 cm', off: -2.4 }, { a: [15, 3], b: [15, 8], text: '5 cm' }, { a: [15, 8], b: [15, 11], text: '3 cm' }, { a: [0, 0], b: [0, 3], text: '3 cm' }, { a: [10, 11], b: [15, 11], text: '5 cm' }] }, 15)}
        qs={[w('Triangle A has base 5 cm and height 3 cm. Its area is …', '7.5 cm²', '15 cm²', '8 cm²'), w('Rectangle B: 15 cm × 5 cm = ?', '75 cm²', '20 cm²', '40 cm²'), w('Rectangle C: 5 cm × 3 cm = ?', '15 cm²', '8 cm²', '16 cm²'), w('What is the area of the whole figure?', '97.5 cm²', '90 cm²', '105 cm²')]}
      />
    )),
    s('squares', 'Two squares', 'TB 5A p. 89', () => (
      <AskAbout
        tag="composite figures"
        scene="paper"
        intro="A square of side 12 m and a square of side 8 m are side by side."
        visual={(qi) =>
          shapeFig({ w: 20, h: 12, polys: [{ pts: [[0, 0], [12, 0], [12, 12], [0, 12]], fill: '#fff' }, { pts: [[12, 4], [20, 4], [20, 12], [12, 12]], fill: '#fff' }, { pts: qi < 2 ? [[12, 12], [20, 12], [12, 4]] : [[0, 12], [12, 12], [20, 4]], fill: '#ffb26b' }], dims: [{ a: [0, 0], b: [12, 0], text: '12 m', off: -1 }, { a: [12, 4], b: [20, 4], text: '8 m', off: -1 }] }, 15)
        }
        qs={[w('What are the base and height of the shaded triangle?', '8 m and 8 m', '12 m and 8 m', '20 m and 12 m'), w('What is its area?', '32 m²', '64 m²', '48 m²'), w('Now the top corner moves to the far corner and the base is 12 m. What is the area?', '48 m²', '32 m²', '96 m²'), w('Why did the area change?', 'The base changed; the height stayed 8 m', 'The height changed', 'It did not change')]}
      />
    )),
    s('away', 'Take three away', 'TB 5A p. 90', () => <AskAbout tag="composite figures" scene="paper" intro="ABCD is a 4 cm square on a 1-cm grid. Find the area of the shaded triangle." visual={shapeFig({ w: 4, h: 4, grid: true, polys: [{ pts: [[0, 0], [4, 0], [4, 4], [0, 4]], fill: '#fff' }, { pts: [[1, 0], [4, 2], [0, 4]], fill: '#ffb26b' }], texts: [{ at: [0.35, 1.2], text: 'P', bold: true }, { at: [3.3, 0.6], text: 'Q', bold: true }, { at: [3, 3.4], text: 'R', bold: true }], pts: [{ at: [0, 0], name: 'A' }, { at: [4, 0], name: 'B' }, { at: [4, 4], name: 'C' }, { at: [0, 4], name: 'D' }] }, 11)} qs={[w('What is the area of square ABCD?', '16 cm²', '8 cm²', '12 cm²'), w('Triangle P = 1/2 × 1 × 4 = ?', '2 cm²', '4 cm²', '1 cm²'), w('Triangle Q = 1/2 × 3 × 2 = ?', '3 cm²', '6 cm²', '5 cm²'), w('Triangle R = 1/2 × 4 × 2 = ?', '4 cm²', '8 cm²', '6 cm²'), w('Shaded area = 16 − 2 − 3 − 4 = ?', '7 cm²', '9 cm²', '5 cm²')]} />, ['When a shaded triangle has no easy height, take away the pieces around it.']),
  ], 25),
  section(C5, 'around', 'Triangles you can measure: sails, a roof, a kite, bunting and a garden bed.', { scene: 'beach', sprites: ['boat'] }, [
    s('sail', 'Cloth for a sail', 'TB 5A p. 91', () => <AskAbout tag="mathematics around us" scene="beach" intro="A sailboat’s sails are triangles: they catch the wind and help it turn." visual={<SailBoat />} qs={[w('The white sail has a base of 3 m and a height of 7 m. How much cloth does it need?', '10.5 m²', '21 m²', '10 m²'), w('The yellow sail has a base of 2 m and the same height. Its area is …', '7 m²', '14 m²', '9 m²'), w('Sail cloth costs $18 per m². How much for the white sail?', '$189', '$378', '$180'), w('If the white sail were twice as tall, its area would be …', 'twice as much', 'the same', 'four times as much')]} />),
    s('roof', 'Painting the gable', 'TB 5A p. 91', () => <AskAbout tag="mathematics around us" scene="park" intro="The triangle under the roof of this house is called a gable." visual={<Gable />} qs={[w('The gable is 8 m wide and 3 m high. What is its area?', '12 m²', '24 m²', '11 m²'), w('One tin of paint covers 5 m². How many tins for two coats?', 5, 3, 4), w('The wall below is 8 m by 4 m. How much wall (gable included) is there to paint?', '44 m²', '32 m²', '56 m²')]} />, ['Two coats: 24 m² of painting. 24 ÷ 5 = 4.8, so 5 tins.']),
    s('kite', 'A kite of four triangles', 'TB 5A p. 91', () => <AskAbout tag="mathematics around us" scene="sky" intro="A kite’s sticks are 60 cm and 40 cm long and cross at right angles. It is made of 4 right-angled triangles." visual={<Kite />} qs={[w('The two top triangles each have base 20 cm and height 15 cm. Each area is …', '150 cm²', '300 cm²', '35 cm²'), w('The two bottom triangles each have base 20 cm and height 45 cm. Each area is …', '450 cm²', '900 cm²', '65 cm²'), w('What is the area of the whole kite?', '1200 cm²', '2400 cm²', '600 cm²'), w('Compare with 1/2 × 60 × 40. What do you notice?', 'It is the same: 1200 cm²', 'It is half', 'It is double')]} />),
    s('bunting', 'Bunting for Sports Day', 'TB 5A p. 91', () => <AskAbout tag="mathematics around us" scene="field" intro="Each flag on the bunting is a triangle with a base of 20 cm and a height of 30 cm." visual={shapeFig({ w: 24, h: 6, segs: [{ a: [0, 0.5], b: [24, 0.5], colour: '#8b5a2b' }], polys: [0, 1, 2, 3, 4].map((i) => ({ pts: [[i * 4.8 + 0.4, 0.5], [i * 4.8 + 4.4, 0.5], [i * 4.8 + 2.4, 5.5]] as P[], fill: ['#e8423f', '#ffd23f', '#3f81e8', '#4fc35a', '#ff8cb6'][i] })) }, 18)} qs={[w('What is the area of one flag?', '300 cm²', '600 cm²', '50 cm²'), w('How much fabric for 40 flags?', '12 000 cm²', '24 000 cm²', '1200 cm²'), w('A metre of fabric 100 cm wide covers 10 000 cm². Is 1 metre enough for 40 flags?', 'No, they need 12 000 cm²', 'Yes', 'Exactly enough')]} />),
  ]),
  section(C5, 'think', 'Two triangles inside a rectangle.', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Do you agree?', 'TB 5A p. 91', () => <ClaimVote prompt={<>Two triangles A and B are drawn in rectangle PQST. Is their total area half the rectangle?</>} visual={shapeFig({ w: 12, h: 6, polys: [{ pts: [[0, 0], [12, 0], [12, 6], [0, 6]], fill: '#fff' }, { pts: [[0, 0], [5, 0], [5, 6]], fill: '#ffb26b' }, { pts: [[5, 6], [12, 6], [12, 0]], fill: '#7cc0ff' }], segs: [{ a: [5, 0], b: [5, 6], dash: true, colour: '#6b7285' }], texts: [{ at: [3.4, 1.6], text: 'A', bold: true }, { at: [9.6, 4.4], text: 'B', bold: true }], pts: [{ at: [0, 0], name: 'P' }, { at: [12, 0], name: 'Q' }, { at: [12, 6], name: 'S' }, { at: [0, 6], name: 'T' }] }, 14)} claims={[{ who: 'ravi', text: 'Yes: each triangle is half of its own rectangle, so together they are half of the big one.', right: true }, { who: 'pip', text: 'No: B is bigger than A, so it cannot be half.', right: false }]} why="A is half of the left rectangle and B is half of the right rectangle. Half + half of the two parts = half of the whole." />),
  ]),
  section(C5, 'learnt', 'Base, height and the area of a triangle; composite figures.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A p. 92', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'bolt', text: 'Half of base times height!' }}
        cards={[
          { head: 'base and height', body: 'Any side can be the base. The height is perpendicular to it.', visual: shapeFig(triSpec(OBT, { names: ['A', 'B', 'C'], base: [0, 1], w: 12, h: 10 }), 12) },
          { head: 'area of a triangle', body: '1/2 × 3 m × 4 m = 6 m²', visual: eq('1/2 × b × h') },
          { head: 'composite figures', body: 'triangle P: 1/2 × 16 × 6 = 48 cm²; rectangle Q: 16 × 7 = 112 cm²; total 160 cm²', visual: shapeFig({ w: 16, h: 13, polys: [{ pts: [[0, 6], [16, 6], [8, 0]], fill: '#ffd0a0' }, { pts: [[0, 6], [16, 6], [16, 13], [0, 13]] }], dims: [{ a: [0, 13], b: [16, 13], text: '16 cm' }, { a: [16, 6], b: [16, 13], text: '7 cm' }] }, 9) },
          { head: 'same base, same height', body: 'Same area, however the triangle leans.', visual: eq('same b, same h → same area') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 92 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'Area of a triangle with base 9 cm and height 4 cm?', visual: shapeFig(triSpec([[6, 1], [0, 5], [9, 5]], { names: ['', '', ''], base: [1, 2], w: 9, h: 6 }), 10), options: ['18 cm²', '36 cm²', '13 cm²'], answer: '18 cm²' },
          { prompt: 'A triangle has area 30 m² and base 12 m. What is its height?', visual: eq('1/2 × 12 × ? = 30'), options: ['5 m', '2.5 m', '10 m'], answer: '5 m' },
          { prompt: 'Which is the height when BC is the base?', visual: shapeFig(triSpec([[2, 1], [0, 6], [8, 6]], { names: ['A', 'B', 'C'], base: [1, 2], foot: 'D', w: 9, h: 7 }), 10), options: ['AD', 'AB', 'AC'], answer: 'AD' },
        ]}
      />
    )),
  ]),
]

const c5Tries: Deck[] = [
  letsTry(C5, 1, 'bh', '81', 'Base and height', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 5A p. 81', () => (
      <AskAbout
        tag="base and height"
        scene="paper"
        intro="Name the height or the base."
        visual={(qi) => shapeFig(qi === 0 ? triSpec([[1, 9], [9, 9], [6, 2]], { names: ['P', 'Q', 'R'], base: [0, 1], foot: 'S', w: 11, h: 10 }) : qi === 1 ? triSpec([[2, 2], [1, 9], [10, 9]], { names: ['K', 'L', 'M'], base: [1, 2], foot: 'N', w: 11, h: 10 }) : qi === 2 ? triSpec([[1, 9], [9, 2], [6, 9]], { names: ['A', 'B', 'C'], base: [0, 2], foot: 'D', w: 11, h: 10 }) : triSpec([[2, 9], [10, 9], [11, 3]], { names: ['G', 'E', 'F'], base: [0, 1], foot: 'H', w: 12, h: 10 }), 13)}
        qs={[w('In triangle PQR, PQ is the base. What is the height?', 'RS', 'PR', 'QR'), w('In triangle KLM, LM is the base. What is the height?', 'KN', 'KL', 'KM'), w('In triangle ABC, BD is the height. What is the base?', 'AC', 'AB', 'BC'), w('In triangle EFG, FH is the height. What is the base?', 'GE', 'FG', 'EF')]}
      />
    ))],
    [s('m1', 'more', 'more', () => <AskAbout tag="base and height" scene="paper" intro="Right-angled triangle XYZ, right angle at Y." visual={shapeFig({ w: 10, h: 8, polys: [{ pts: [[1, 1], [1, 7], [9, 7]] }], rights: [{ at: [1, 7], a: [1, 1], b: [9, 7] }], pts: [{ at: [1, 1], name: 'X' }, { at: [1, 7], name: 'Y' }, { at: [9, 7], name: 'Z' }] }, 11)} qs={[w('YZ is the base. What is the height?', 'XY', 'XZ', 'YZ'), w('XY is the base. What is the height?', 'YZ', 'XZ', 'XY')]} />)]),
  letsTry(C5, 2, 'area', '86', 'Area of each triangle', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 2', 'TB 5A p. 86', () => (
      <AskAbout
        tag="area of triangle"
        scene="paper"
        intro="Find the area of each shaded triangle."
        visual={(qi) =>
          shapeFig(
            [
              triSpec([[5, 0], [0, 10], [16, 10]], { names: ['', '', ''], base: [1, 2], w: 16, h: 11, dims: [{ a: [0, 10], b: [16, 10], text: '16 cm', off: -1 }, { a: [5, 0], b: [5, 10], text: '10 cm' }] }),
              triSpec([[0, 0], [0, 5], [12, 5]], { names: ['', '', ''], base: [1, 2], height: false, w: 12, h: 6, dims: [{ a: [0, 5], b: [12, 5], text: '12 cm', off: -1 }, { a: [0, 0], b: [0, 5], text: '5 cm' }, { a: [0, 0], b: [12, 5], text: '13 cm' }], extra: { rights: [{ at: [0, 5], a: [0, 0], b: [12, 5] }] } }),
              triSpec([[14, 0], [0, 14], [20, 14]], { names: ['', '', ''], base: [1, 2], w: 20, h: 15, dims: [{ a: [0, 14], b: [20, 14], text: '20 m', off: -1 }, { a: [14, 0], b: [14, 14], text: '14 m' }] }),
              triSpec([[26, 0], [0, 10], [22, 10]], { names: ['', '', ''], base: [1, 2], w: 26, h: 11, dims: [{ a: [0, 10], b: [22, 10], text: '22 cm', off: -1 }, { a: [26, 0], b: [26, 10], text: '10 cm', off: -1.2 }, { a: [22, 10], b: [26, 0], text: '15 cm', off: -1 }] }),
              triSpec([[0, 0], [0, 4], [3, 4]], { names: ['', '', ''], base: [1, 2], height: false, w: 5, h: 5, dims: [{ a: [0, 4], b: [3, 4], text: '3 m' }, { a: [0, 0], b: [0, 4], text: '4 m' }, { a: [0, 0], b: [3, 4], text: '5 m' }], extra: { rights: [{ at: [0, 4], a: [0, 0], b: [3, 4] }] } }),
              triSpec([[1, 0], [0, 4], [4, 4]], { names: ['', '', ''], base: [1, 2], related: true, grid: true, w: 6, h: 5, dims: [{ a: [0, 4], b: [4, 4], text: '4 m', off: -1 }] }),
            ][qi] ?? triSpec([[1, 0], [0, 4], [4, 4]], { names: ['', '', ''], w: 6, h: 5 }),
            13
          )
        }
        qs={[w('(a)', '80 cm²', '160 cm²', '26 cm²'), w('(b)', '30 cm²', '60 cm²', '78 cm²'), w('(c)', '140 m²', '280 m²', '34 m²'), w('(d)', '110 cm²', '220 cm²', '165 cm²'), w('(e)', '6 m²', '12 m²', '7.5 m²'), w('(f) The grid squares are 1 m. Height 4 m.', '8 m²', '16 m²', '10 m²')]}
      />
    ))],
    [s('m1', 'more', 'more', () => <AskAbout tag="area of triangle" scene="paper" intro="Find the missing measurement." visual={eq('area = 1/2 × base × height')} qs={[w('Area 35 cm², base 10 cm. Height?', '7 cm', '3.5 cm', '25 cm'), w('Area 54 m², height 9 m. Base?', '12 m', '6 m', '45 m'), w('Base 7 cm, height 7 cm. Area?', '24.5 cm²', '49 cm²', '14 cm²')]} />)]),
  letsTry(C5, 3, 'composite', '90', 'Composite figures', { scene: 'garden', sprites: ['flower'] },
    [s('a', 'Let’s Try 3', 'TB 5A p. 90', () => (
      <AskAbout
        tag="composite figures"
        scene="paper"
        intro="Find the area."
        visual={(qi) =>
          qi === 0
            ? shapeFig({ w: 10, h: 8, polys: [{ pts: [[2, 0], [10, 0], [10, 8], [2, 8]] }, { pts: [[2, 0], [2, 8], [0, 4]], fill: '#ffd0a0' }], pts: [{ at: [2, 0], name: 'E' }, { at: [10, 0], name: 'F' }, { at: [10, 8], name: 'G' }, { at: [2, 8], name: 'H' }, { at: [0, 4], name: 'K' }], dims: [{ a: [2, 8], b: [10, 8], text: '8 cm' }, { a: [0, 4], b: [2, 4], text: '2 cm', off: -1.2 }], segs: [{ a: [0, 4], b: [2, 4], dash: true, colour: '#e8423f' }] }, 12)
            : shapeFig({ w: 30, h: 16, polys: [{ pts: [[0, 0], [30, 0], [30, 16], [0, 16]], fill: '#fff' }, { pts: [[14, 16], [30, 16], [30, 0]], fill: '#ffb26b' }], segs: [{ a: [0, 0], b: [14, 16] }, { a: [30, 0], b: [14, 16] }], pts: [{ at: [0, 0], name: 'A' }, { at: [30, 0], name: 'B' }, { at: [30, 16], name: 'C' }, { at: [0, 16], name: 'D' }], dims: [{ a: [0, 0], b: [30, 0], text: '30 cm', off: -1 }, { a: [30, 0], b: [30, 16], text: '16 cm' }, { a: [0, 16], b: [14, 16], text: '14 cm' }] }, 15)
        }
        qs={[w('(a) EFGH is a square and EHK is a triangle. What is the area of the figure?', '72 cm²', '64 cm²', '80 cm²'), w('(b) ABCD is a rectangle made of three triangles. What is the shaded area?', '128 cm²', '240 cm²', '112 cm²')]}
      />
    ))],
    [s('m1', 'more', 'more', () => <AskAbout tag="composite figures" scene="garden" intro="A garden bed is a 6 m by 4 m rectangle with a triangle of base 4 m and height 3 m on one end." visual={shapeFig({ w: 9, h: 4, polys: [{ pts: [[0, 0], [6, 0], [6, 4], [0, 4]], fill: '#cdf0cf' }, { pts: [[6, 0], [9, 2], [6, 4]], fill: '#a8dca8' }], dims: [{ a: [0, 4], b: [6, 4], text: '6 m' }, { a: [0, 0], b: [0, 4], text: '4 m' }] }, 12)} qs={[w('What is the area of the rectangle?', '24 m²', '20 m²', '10 m²'), w('What is the area of the triangle?', '6 m²', '12 m²', '7 m²'), w('What is the area of the bed?', '30 m²', '36 m²', '27 m²')]} />)]),
]

const c5Tools: Deck[] = [
  tool(C5, 'p5-apex', 'Slide the top corner', 'Same base, same height, same area: move the top corner and see.', 'area', 'paper', ['star'], () => <ApexSlide />),
]

// ===========================================================================
// Chapter 6: Volume
// ===========================================================================

const SA: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [0, 0, 1]]
const SB: Cube[] = cuboidCubes(3, 2, 1)
const SC: Cube[] = cuboidCubes(2, 2, 2)
const SD: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 0, 1], [1, 0, 1], [0, 0, 2]]
const L7: Cube[] = cuboidCubes(2, 2, 2).slice(0, 7)
const L10: Cube[] = [...cuboidCubes(3, 3, 1), [1, 1, 1]]
const L14: Cube[] = [...cuboidCubes(3, 3, 1), [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1], [0, 0, 2]]
const L11: Cube[] = cuboidCubes(3, 2, 2).slice(0, 11)
const L15: Cube[] = [...cuboidCubes(3, 3, 1), ...cuboidCubes(3, 2, 1).map(([x, y]) => [x, y, 1] as Cube)]
const L21: Cube[] = [...cuboidCubes(3, 3, 2), [0, 0, 2], [1, 0, 2], [2, 0, 2]]
const L19: Cube[] = [...cuboidCubes(3, 3, 2), [0, 0, 2]]
const VIEW1: Cube[] = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [0, 0, 1], [0, 1, 1]]
const VIEW2: Cube[] = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [0, 1, 1], [0, 1, 2]]

const c6: Deck[] = [
  section(C6, 'opener', 'Building with unit cubes and filling a tank with them: volume is how much space a solid takes up.', { scene: 'toyshop', sprites: ['cube', 'block'] }, [
    s('cubes', 'How much space?', 'TB 5A p. 93', () => (
      <Story
        scene="toyshop"
        cast={[{ who: 'bolt', x: 14 }, { who: 'pip', x: 82, flip: true }]}
        lines={[
          { who: 'bolt', text: 'I used *16* unit cubes to build this cuboid.', show: <Cubes cubes={cuboidCubes(4, 2, 2)} size={9} /> },
          { who: 'pip', text: 'I built this solid from unit cubes too. Which one takes up *more space*?', show: <Cubes cubes={L14} size={9} /> },
          { who: 'bolt', text: 'Count the cubes, hidden ones too! Mine is 16; yours is *14*. Mine has the greater *volume*.', show: row(<><Cubes cubes={cuboidCubes(4, 2, 2)} size={6} /><Cubes cubes={L14} size={6} colour="#7cc0ff" /></>) },
          { who: 'pip', text: 'And a tank? We could fill it with unit cubes, or with water. How would you find the volume of a box?', show: <Box l={5} b={3} h={3} glass water={2} labels={['5 cm', '3 cm', '3 cm']} size={10} /> },
        ]}
      />
    )),
  ], 10),
  section(C6, 'cubic', 'Volume is the amount of space a solid takes up; we count it in unit cubes.', { scene: 'toyshop', sprites: ['cube'] }, [
    s('cubes', 'Cubes and cuboids', 'TB 5A p. 94', () => (
      <Teach
        title="Cubes and cuboids"
        scene="sky"
        guide={{ who: 'jessie', text: 'Every face of a cube is a square.' }}
        cards={[
          { head: 'cube', body: '6 square faces, 12 equal edges.', visual: <Box l={3} b={3} h={3} size={6} colour="#ffd23f" /> },
          { head: 'cuboid', body: '6 rectangular faces …', visual: <Box l={5} b={2} h={3} size={6} colour="#ff9a2e" /> },
          { head: '… or 2 squares and 4 rectangles', body: 'A cuboid can have two square ends.', visual: <Box l={5} b={2} h={2} size={6} colour="#7cc0ff" /> },
          { head: 'the unit cube', body: 'Each edge is 1 unit. Its volume is 1 cubic unit.', visual: <Cubes cubes={[[0, 0, 0]]} size={3} /> },
        ]}
      />
    )),
    s('count', 'Count the cubes', 'TB 5A p. 95', () => <AskAbout tag="volume" scene="toyshop" intro="Each solid is built from unit cubes." visual={(qi) => <Cubes cubes={[[[0, 0, 0], [1, 0, 0], [2, 0, 0]], cuboidCubes(3, 3, 1), SA][Math.min(qi, 2)] as Cube[]} size={8} />} qs={[w('What is the volume of this solid?', '3 cubic units', '4 cubic units', '6 cubic units'), w('And this one?', '9 cubic units', '6 cubic units', '12 cubic units'), w('And this one? Count the one on top.', '5 cubic units', '4 cubic units', '6 cubic units')]} />),
    s('compare', 'Which is greatest?', 'TB 5A p. 96', () => <AskAbout tag="volume" scene="toyshop" intro="Solids A, B, C and D." visual={row(<>{[SA, SB, SC, SD].map((c, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', fontWeight: 800 }}><Cubes cubes={c} size={5} colour={['#ff9a2e', '#7cc0ff', '#4fc35a', '#ff8cb6'][i]} />{'ABCD'[i]}</div>)}</>)} qs={[w('Which solid has the smallest volume?', 'A', 'B', 'D'), w('Which has the greatest volume?', 'C', 'B', 'D'), w('Which two have the same volume?', 'B and D', 'A and B', 'C and D'), w('Do solids with the same volume have to look the same?', 'No', 'Yes')]} />, ['A: 5, B: 6, C: 8, D: 6 cubic units. Different shapes can have the same volume.']),
  ]),
  section(C6, 'cm3', 'Standard units: the cubic centimetre (cm³) and the cubic metre (m³).', { scene: 'class', sprites: ['cube'] }, [
    s('cm', '1 cm³ and 1 m³', 'TB 5A pp. 98–99', () => (
      <Teach
        title="Cubic centimetres and cubic metres"
        scene="sky"
        guide={{ who: 'bolt', text: 'A sugar cube is about 1 cm³. A big washing machine box is about 1 m³.' }}
        cards={[
          { head: '1 cm³', body: 'A 1-cm cube has a volume of 1 cubic centimetre, 1 cm³.', visual: <Box l={1} b={1} h={1} labels={['1 cm', '1 cm', '1 cm']} size={5} /> },
          { head: 'solids in cm³', body: 'Six 1-cm cubes: 6 cm³.', visual: <Cubes cubes={cuboidCubes(3, 2, 1)} size={6} /> },
          { head: '1 m³', body: 'A 1-m cube has a volume of 1 cubic metre, 1 m³.', visual: <Box l={1} b={1} h={1} labels={['1 m', '1 m', '1 m']} size={5} colour="#7cc0ff" /> },
          { head: 'how many cm³ in 1 m³?', body: '100 along, 100 across, 100 up: 100 × 100 × 100 = 1 000 000.', visual: eq('1 m³ = 1 000 000 cm³') },
        ]}
      />
    ), ['A million 1-cm cubes fill one 1-m cube. Stacked in one tower they would be 10 km tall!']),
    s('metre', 'Built with 1-m cubes', 'TB 5A p. 99', () => <AskAbout tag="cubic metres" scene="field" intro="These solids are built with 1-m cubes." visual={row(<>{[SC, cuboidCubes(3, 3, 2), cuboidCubes(4, 2, 1), [...SA.slice(0, 4), [0, 0, 1], [1, 0, 1]] as Cube[]].map((c, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', fontWeight: 800 }}><Cubes cubes={c} size={4.6} colour={['#ffd23f', '#7cc0ff', '#ff9a2e', '#4fc35a'][i]} />{['W', 'X', 'Y', 'Z'][i]}</div>)}</>)} qs={[w('What is the volume of cube W?', '8 m³', '4 m³', '6 m³'), w('Which solid has the greatest volume?', 'X', 'W', 'Y'), w('Which two have the same volume?', 'W and Y', 'X and Z', 'W and Z'), w('What is the volume of Z?', '6 m³', '5 m³', '8 m³')]} />),
  ]),
  section(C6, 'iso', 'Draw cubes and cuboids on isometric dot paper: vertical edges stay vertical, the others slant.', { scene: 'paper', sprites: ['pencil'] }, [
    s('steps', 'Drawing a cuboid', 'TB 5A pp. 101–102', () => (
      <Teach
        title="On an isometric grid"
        scene="sky"
        guide={{ who: 'pip', text: 'Vertical lines stay vertical; the others go along the slanting rows of dots.' }}
        cards={[
          { head: 'a 3-unit cube', body: 'Every edge is 3 units: count 3 gaps between dots.', visual: <Box l={3} b={3} h={3} dots size={7} colour="#ffd23f" /> },
          { head: 'a 4 × 2 × 3 cuboid', body: 'Draw the front face first, then the side, then the top.', visual: <Box l={4} b={2} h={3} dots size={7} /> },
          { head: 'hidden edges', body: 'We only draw the edges we can see: 9 of the 12.', visual: <Box l={4} b={3} h={2} dots size={7} colour="#7cc0ff" /> },
          { head: 'check', body: 'Count the dots along each edge: the length, the breadth and the height.', visual: <Box l={2} b={4} h={3} dots size={7} colour="#4fc35a" labels={['2', '4', '3']} /> },
        ]}
      />
    )),
    s('count', 'Read the drawing', 'TB 5A p. 102', () => <AskAbout tag="isometric drawing" scene="paper" intro="A cuboid drawn on isometric dot paper." visual={<Box l={4} b={2} h={3} dots grid size={11} labels={['4 units', '2 units', '3 units']} />} qs={[w('How many edges can you see?', 9, 12, 6), w('How many faces can you see?', 3, 6, 2), w('How many unit cubes would fill it?', 24, 9, 18)]} />),
  ]),
  section(C6, 'views', 'The top view, the front view and the side view of a solid, drawn on square grids.', { scene: 'paper', sprites: ['cube'] }, [
    s('teach', 'Three views', 'TB 5A p. 103', () => (
      <Teach
        title="Top, front and side views"
        scene="sky"
        guide={{ who: 'jessie', text: 'The top view is seen from above, with the front at the bottom.' }}
        cards={[
          { head: 'the solid', body: 'six unit cubes', visual: <Cubes cubes={VIEW1} size={7} front /> },
          { head: 'top view', body: 'Look down from above: 4 squares.', visual: <Views cubes={VIEW1} which={['top']} /> },
          { head: 'front view', body: 'Look from the front: 4 squares.', visual: <Views cubes={VIEW1} which={['front']} /> },
          { head: 'side view', body: 'Look from the side: 3 squares.', visual: <Views cubes={VIEW1} which={['side']} /> },
        ]}
      />
    )),
    s('ask', 'How many squares?', 'TB 5A p. 104', () => {
      const v = viewsOf(VIEW2)
      return <AskAbout tag="views" scene="paper" intro="Look at the solid from the top, the front and the side." visual={(_, done) => (done ? row(<><Cubes cubes={VIEW2} size={7} front /><Views cubes={VIEW2} /></>) : <Cubes cubes={VIEW2} size={8} front />)} qs={[w('How many squares in the top view?', viewCount(v.top), viewCount(v.top) + 1, viewCount(v.top) - 1), w('How many squares in the front view?', viewCount(v.front), viewCount(v.front) + 1, viewCount(v.front) + 2), w('How many squares in the side view?', viewCount(v.side), viewCount(v.side) + 1, viewCount(v.side) - 1), w('How tall is the solid?', '3 cubes', '2 cubes', '4 cubes')]} />
    }),
    s('vote', 'Who is correct?', 'TB 5A p. 104', () => <ClaimVote prompt={<>Look at this 2 × 2 × 1 slab of cubes. Which views are the same?</>} visual={row(<><Cubes cubes={cuboidCubes(2, 2, 1)} size={5} front /><Views cubes={cuboidCubes(2, 2, 1)} /></>)} claims={[{ who: 'ravi', text: 'The top view, front view and side view are all different.', right: false }, { who: 'jessie', text: 'The front view and the side view are the same.', right: true }]} why="From the front and from the side you see a row of 2 squares. From the top you see 4 squares." />),
  ]),
  section(C6, 'cuboid', 'Volume of a cuboid = length × breadth × height; volume of a cube = length × length × length.', { scene: 'class', sprites: ['cube'] }, [
    s('build', 'Layer by layer', 'TB 5A p. 105', () => <CuboidBuild />, ['One layer has length × breadth cubes. There are as many layers as the height.']),
    s('teach', 'The formula', 'TB 5A pp. 105–106', () => (
      <Teach
        title="Volume of cubes and cuboids"
        scene="sky"
        guide={{ who: 'bolt', text: 'Layers × cubes in a layer = l × b × h.' }}
        cards={[
          { head: '4 cm by 2 cm by 3 cm', body: '4 × 2 = 8 cubes in a layer, 3 layers: 24 cm³', visual: <Box l={4} b={2} h={3} grid labels={['4 cm', '2 cm', '3 cm']} size={8} /> },
          { head: 'a 2-cm cube', body: '2 cm × 2 cm × 2 cm = 8 cm³', visual: <Box l={2} b={2} h={2} grid labels={['2 cm', '2 cm', '2 cm']} size={6} colour="#ffd23f" /> },
          { head: 'big numbers', body: '12 m × 8 m × 4 m = 384 m³', visual: <Box l={12} b={8} h={4} labels={['12 m', '8 m', '4 m']} size={8} colour="#7cc0ff" /> },
          { head: 'a glass container', body: 'Cubes along the edges show 10 cm × 6 cm × 4 cm = 240 cm³.', visual: <Box l={10} b={6} h={4} glass labels={['10 cm', '6 cm', '4 cm']} size={8} /> },
        ]}
      />
    )),
    s('try', 'Find the volume', 'TB 5A p. 107', () => <AskAbout tag="volume of cuboids" scene="class" intro="Find the volume." visual={(qi) => [<Box key={0} l={5} b={2} h={3} labels={['5 cm', '2 cm', '3 cm']} size={9} />, <Box key={1} l={6} b={6} h={6} labels={['6 cm', '6 cm', '6 cm']} size={9} colour="#ffd23f" />, <Box key={2} l={4} b={4} h={9} labels={['4 m', '4 m', '9 m']} size={9} colour="#7cc0ff" />, <Box key={3} l={5} b={5} h={5} glass labels={['5 cubes along', '', '']} size={9} />][Math.min(qi, 3)]} qs={[w('5 cm × 2 cm × 3 cm = ?', '30 cm³', '10 cm³', '25 cm³'), w('A cube with 6-cm edges has volume …', '216 cm³', '36 cm³', '18 cm³'), w('4 m × 4 m × 9 m = ?', '144 m³', '17 m³', '36 m³'), w('Five 1-cm cubes fit along each edge of a cubical box. Its volume is …', '125 cm³', '25 cm³', '15 cm³')]} />),
  ]),
  section(C6, 'liquid', 'Volume of liquids: 1 ℓ = 1000 ml = 1000 cm³, so 1 ml = 1 cm³.', { scene: 'kitchen', sprites: ['juice'] }, [
    s('litre', 'A litre is a 10-cm cube', 'TB 5A p. 108', () => (
      <Teach
        title="1 ℓ = 1000 cm³"
        scene="sky"
        guide={{ who: 'pip', text: '1 ml of water fills exactly 1 cm³.' }}
        cards={[
          { head: 'a 10-cm cube of water', body: '10 cm × 10 cm × 10 cm = 1000 cm³', visual: <Box l={10} b={10} h={10} glass water={10} labels={['10 cm', '10 cm', '10 cm']} size={7} /> },
          { head: 'poured into a jug', body: 'It fills a 1-ℓ jug exactly.', visual: <Beaker ml={1000} /> },
          { head: 'so', body: '1 ℓ = 1000 ml = 1000 cm³ and 1 ml = 1 cm³', visual: eq('1 ml = 1 cm³') },
          { head: 'a full tank', body: '10 cm × 6 cm × 8 cm = 480 cm³ = 480 ml', visual: <Box l={10} b={6} h={8} glass water={8} labels={['10 cm', '6 cm', '8 cm']} size={7} /> },
        ]}
      />
    )),
    s('tank', 'Water in a tank', 'TB 5A p. 109', () => <AskAbout tag="volume of liquid" scene="kitchen" intro="A tank is 22 cm long and 15 cm wide. The water is 7 cm deep." visual={<Box l={22} b={15} h={12} glass water={7} labels={['22 cm', '15 cm', '']} size={11} />} qs={[w('Volume of water = 22 × 15 × 7 = ?', '2310 cm³', '330 cm³', '231 cm³'), w('2310 cm³ = ? ml', '2310 ml', '231 ml', '23 100 ml'), w('In litres and millilitres, that is …', '2 ℓ 310 ml', '23 ℓ 10 ml', '2 ℓ 31 ml')]} />),
    s('convert', 'Convert', 'TB 5A p. 109', () => <AskAbout tag="volume of liquid" scene="kitchen" intro="1 ℓ = 1000 cm³ and 1 ml = 1 cm³." visual={eq('ℓ × 1000 → ml = cm³')} qs={[w('7 ℓ = ? cm³', '7000 cm³', '700 cm³', '70 cm³'), w('8 ℓ 34 ml = ? cm³', '8034 cm³', '8340 cm³', '842 cm³'), w('69 cm³ = ? ml', '69 ml', '6900 ml', '0.69 ml'), w('A full tank 20 cm × 20 cm × 25 cm holds how many litres?', '10 ℓ', '100 ℓ', '1 ℓ')]} />),
  ]),
  section(C6, 'word', 'Tanks being filled and emptied: the volume of water, the space left, and water poured from one tank to another.', { scene: 'kitchen', sprites: ['cup'] }, [
    s('cubical', 'A cubical tank', 'TB 5A p. 110', () => <AskAbout tag="word problem" scene="field" intro="A cubical tank of side 30 m has water 12 m deep." visual={<Box l={30} b={30} h={30} glass water={12} labels={['30 m', '30 m', '30 m']} size={10} />} qs={[w('What is the volume of the water?', '10 800 m³', '27 000 m³', '360 m³'), w('Method 1: tank − water = 27 000 − 10 800 = ?', '16 200 m³', '17 200 m³', '15 200 m³'), w('Method 2: the empty part is 30 × 30 × ? m', 18, 12, 30), w('How much more water fills the tank?', '16 200 m³', '10 800 m³', '27 000 m³')]} />),
    s('pour', 'From A into B', 'TB 5A p. 111', () => <AskAbout tag="word problem" scene="kitchen" intro="Cubical container A (side 35 cm) has water 16 cm deep. Some is poured into empty container B (40 cm × 15 cm × 12 cm) until B is full." visual={row(<><Box l={35} b={35} h={35} glass water={16} labels={['35 cm', '', '16 cm deep']} size={8} /><Box l={40} b={15} h={12} glass labels={['40 cm', '15 cm', '12 cm']} size={8} /></>)} qs={[w('How much water was in A?', '19 600 cm³', '42 875 cm³', '1225 cm³'), w('How much does B hold?', '7200 cm³', '720 cm³', '67 cm³'), w('How much water is left in A?', '12 400 cm³', '26 800 cm³', '12 400 ml and 7200 ml'), w('In litres and millilitres?', '12 ℓ 400 ml', '124 ℓ', '1 ℓ 240 ml')]} />),
    s('twothirds', 'Filled to 2/3', 'TB 5A pp. 112–113', () => <AskAbout tag="word problem" scene="kitchen" intro="A tank 32 cm by 32 cm by 18 cm had 3 ℓ of water. Water was added until it was 2/3 full." visual={<Box l={32} b={32} h={18} glass water={12} labels={['32 cm', '32 cm', '18 cm']} size={10} />} qs={[w('How deep is the water when the tank is 2/3 full?', '12 cm', '6 cm', '9 cm'), w('Volume at 2/3 full = 32 × 32 × 12 = ?', '12 288 cm³', '18 432 cm³', '9216 cm³'), w('3 ℓ = ? cm³', '3000 cm³', '300 cm³', '30 cm³'), w('How much water was added?', '9288 cm³', '15 288 cm³', '12 288 cm³')]} />),
    s('bottles', 'Six bottles', 'TB 5A p. 114', () => <AskAbout tag="word problem" scene="kitchen" intro="6 equal bottles of water were emptied into an empty tank 24 cm × 20 cm × 15 cm. Then it was 4/5 full." visual={<Box l={24} b={20} h={15} glass water={12} labels={['24 cm', '20 cm', '15 cm']} size={10} />} qs={[w('How deep is the water?', '12 cm', '3 cm', '4 cm'), w('What is the volume of water?', '5760 cm³', '7200 cm³', '1440 cm³'), w('How much was in each bottle?', '960 cm³', '1200 cm³', '5760 cm³')]} />),
  ], 25),
  section(C6, 'around', 'Water-saving labels, refill packs, aquariums and courier boxes: volume in everyday choices.', { scene: 'kitchen', sprites: ['juice'] }, [
    s('label', 'Water-efficiency labels', 'TB 5A p. 116', () => <AskAbout tag="mathematics around us" scene="kitchen" intro="Washing machines carry a label with ticks: the more ticks, the less water each wash uses." visual={row(<><WaterLabel ticks={3} litres="90 ℓ" model="WM-7020" /><WaterLabel ticks={4} litres="60 ℓ" model="WM-9040" /></>)} qs={[w('How much water does the 4-tick machine save each wash?', '30 ℓ', '150 ℓ', '60 ℓ'), w('A family washes 5 times a week. How much is saved in a week?', '150 ℓ', '30 ℓ', '300 ℓ'), w('About how much in a year of 52 weeks?', '7800 ℓ', '780 ℓ', '78 000 ℓ'), w('7800 ℓ is how many cubic metres? (1 m³ = 1000 ℓ)', '7.8 m³', '78 m³', '780 m³')]} />, ['Ask: what else can a family do to save water? Shorter showers, a cup when brushing teeth, fixing dripping taps.']),
    s('refill', 'Bottle or refill pack?', 'TB 5A p. 116', () => <AskAbout tag="mathematics around us" scene="market" intro="Dishwashing liquid is sold in bottles and in refill packs." visual={row(<><PackLabel name="dishwashing liquid · bottle" size="900 ml" price="$4.20" tone="#2f8a42" /><PackLabel name="refill pack" size="450 ml" price="$1.80" note="less plastic" tone="#1f6fd0" /></>)} qs={[w('How many refill packs fill an empty bottle?', 2, 3, 4), w('How much do 2 refill packs cost?', '$3.60', '$4.20', '$1.80'), w('How much is saved by refilling instead of buying a new bottle?', '$0.60', '$2.40', '$1.20'), w('900 ml = ? cm³', '900 cm³', '90 cm³', '9000 cm³')]} />),
    s('aquarium', 'A new aquarium', 'TB 5A p. 116', () => <AskAbout tag="mathematics around us" scene="sea" intro="An aquarium shop sells this tank. Fill it to 5 cm below the top." visual={<Box l={60} b={30} h={36} glass water={31} labels={['60 cm', '30 cm', '36 cm']} size={11} />} qs={[w('How much does the tank hold when full?', '64 800 cm³', '126 cm³', '6480 cm³'), w('How deep is the water?', '31 cm', '36 cm', '41 cm'), w('How much water goes in?', '55 800 cm³', '64 800 cm³', '9000 cm³'), w('In litres?', '55.8 ℓ', '558 ℓ', '5.58 ℓ'), w('A pail holds 9 ℓ. How many pails, at least?', 7, 6, 62)]} />, ['55 800 ÷ 9000 is about 6.2, so 6 full pails are not enough: 7 pails.']),
    s('courier', 'Courier box sizes', 'TB 5A p. 116', () => <AskAbout tag="mathematics around us" scene="market" intro="A courier company’s box sizes." visual={<DataBoard title="SwiftPost · box sizes" sub="flat-packed boxes at the counter" head={['size', 'length', 'breadth', 'height', 'price']} rows={[['S', '20 cm', '15 cm', '10 cm', '$1.50'], ['M', '30 cm', '20 cm', '15 cm', '$2.20'], ['L', '40 cm', '30 cm', '20 cm', '$3.10']]} foot="maximum mass 20 kg per box" />} qs={[w('What is the volume of box S?', '3000 cm³', '45 cm³', '300 cm³'), w('What is the volume of box M?', '9000 cm³', '65 cm³', '6000 cm³'), w('Box L has how many times the volume of box S?', 8, 2, 4), w('Each length of L is twice that of S. Why is the volume 8 times?', '2 × 2 × 2 = 8', '2 + 2 + 2 = 6 is close', 'It is a mistake')]} />),
  ]),
  section(C6, 'think', 'Twice as long, twice as wide, twice as tall: twice the volume?', { scene: 'class', sprites: ['dice'] }, [
    s('vote', 'Is Kai correct?', 'TB 5A p. 117', () => <ClaimVote prompt={<>Container A is 10 cm × 5 cm × 4 cm. Container B is 20 cm × 10 cm × 8 cm. Kai says B holds twice as much as A.</>} visual={row(<><Box l={10} b={5} h={4} glass labels={['10 cm', '5 cm', '4 cm']} size={6} /><Box l={20} b={10} h={8} glass labels={['20 cm', '10 cm', '8 cm']} size={9} /></>)} claims={[{ who: 'ravi', text: 'Every measurement is doubled, so B holds twice as much.', right: false }, { who: 'pip', text: 'A holds 200 cm³ and B holds 1600 cm³: 8 times as much.', right: true }]} why="Doubling the length, the breadth and the height multiplies the volume by 2 × 2 × 2 = 8." />),
  ]),
  section(C6, 'learnt', 'Volume of solids, views, cubes and cuboids, and liquids.', { scene: 'space', sprites: ['trophy'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 5A p. 118', () => (
      <Teach
        title="What have I learnt?"
        scene="space"
        guide={{ who: 'jessie', text: 'l × b × h, and 1 ml = 1 cm³.' }}
        cards={[
          { head: 'volume of a solid', body: 'the space it takes up: solid A is 5 cm³', visual: <Cubes cubes={SA} size={5} /> },
          { head: 'views', body: 'top, front and side views on square grids', visual: <Views cubes={VIEW1} /> },
          { head: 'cubes and cuboids', body: '3 × 3 × 3 = 27 cm³ · 10 × 4 × 2 = 80 m³', visual: <Box l={10} b={4} h={2} labels={['10 m', '4 m', '2 m']} size={7} /> },
          { head: 'liquids', body: '1 ℓ = 1000 ml = 1000 cm³ · water 8 × 7 × 5 = 280 cm³', visual: <Box l={8} b={7} h={7} glass water={5} labels={['8 cm', '7 cm', '']} size={6} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 5A p. 118 · review', () => (
      <Quiz
        title="review"
        qs={[
          { prompt: 'How many cubes?', visual: <Cubes cubes={L15} size={6} />, options: [15, 12, 9], answer: 15 },
          { prompt: 'Volume of a 7 cm cube?', visual: <Box l={7} b={7} h={7} labels={['7 cm', '', '']} size={6} />, options: ['343 cm³', '49 cm³', '21 cm³'], answer: '343 cm³' },
          { prompt: '4500 cm³ = ?', visual: eq('1 ℓ = 1000 cm³'), options: ['4 ℓ 500 ml', '45 ℓ', '450 ml'], answer: '4 ℓ 500 ml' },
          { prompt: 'A tank 50 cm × 40 cm has water 10 cm deep. Volume?', visual: <Box l={50} b={40} h={25} glass water={10} size={6} />, options: ['20 ℓ', '2 ℓ', '200 ℓ'], answer: '20 ℓ' },
        ]}
      />
    )),
  ]),
]

const c6Tries: Deck[] = [
  letsTry(C6, 1, 'cubic', '97', 'Count the unit cubes', { scene: 'toyshop', sprites: ['cube'] },
    [s('a', 'Let’s Try 1', 'TB 5A p. 97', () => <AskAbout tag="volume" scene="toyshop" intro="Find the volume of each solid in cubic units." visual={(qi) => <Cubes cubes={[L7, cuboidCubes(4, 2, 2), L10, L14, L11, L15][Math.min(qi, 5)]} size={8} />} qs={[w('(a)', '7 cubic units', '8 cubic units', '6 cubic units'), w('(b)', '16 cubic units', '12 cubic units', '8 cubic units'), w('(c)', '10 cubic units', '9 cubic units', '12 cubic units'), w('(d)', '14 cubic units', '13 cubic units', '9 cubic units'), w('(e)', '11 cubic units', '12 cubic units', '10 cubic units'), w('(f)', '15 cubic units', '18 cubic units', '12 cubic units')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="volume" scene="toyshop" intro="Count every cube, even the hidden ones." visual={(qi) => <Cubes cubes={[cuboidCubes(3, 3, 3), [...cuboidCubes(2, 2, 3), [2, 0, 0]] as Cube[]][Math.min(qi, 1)]} size={8} />} qs={[w('A 3 × 3 × 3 cube', '27 cubic units', '9 cubic units', '18 cubic units'), w('A 2 × 2 × 3 tower and one more cube', '13 cubic units', '12 cubic units', '7 cubic units')]} />)]),
  letsTry(C6, 2, 'cm3', '100', 'cm³ and m³', { scene: 'class', sprites: ['cube'] },
    [s('a', 'Let’s Try 2', 'TB 5A p. 100', () => <AskAbout tag="volume" scene="class" intro="(a) uses 1-cm cubes; (b) uses 1-m cubes." visual={(qi) => <Cubes cubes={[cuboidCubes(3, 3, 2), L21, cuboidCubes(3, 2, 3), L19][Math.min(qi, 3)]} size={8} colour={qi < 2 ? '#ffb347' : '#7cc0ff'} />} qs={[w('(a)(i)', '18 cm³', '9 cm³', '12 cm³'), w('(a)(ii)', '21 cm³', '18 cm³', '24 cm³'), w('(b)(i)', '18 m³', '12 m³', '9 m³'), w('(b)(ii)', '19 m³', '18 m³', '20 m³')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="volume" scene="class" intro="Choose the unit." visual={eq('cm³ or m³?')} qs={[w('A matchbox is about 30 …', 'cm³', 'm³'), w('A school hall is about 4000 …', 'm³', 'cm³'), w('1 m³ = ? cm³', '1 000 000', '1000', '100')]} />)]),
  letsTry(C6, 3, 'cuboid', '107', 'Volume of cuboids', { scene: 'class', sprites: ['cube'] },
    [s('a', 'Let’s Try 3', 'TB 5A p. 107', () => <AskAbout tag="volume" scene="class" intro="Find the volume." visual={(qi) => [<Box key={0} l={5} b={2} h={3} labels={['5 cm', '2 cm', '3 cm']} size={9} />, <Box key={1} l={12} b={10} h={5} labels={['12 m', '10 m', '5 m']} size={9} />, <Box key={2} l={6} b={6} h={6} labels={['6 cm', '6 cm', '6 cm']} size={9} colour="#ffd23f" />, <Box key={3} l={4} b={4} h={9} labels={['4 m', '4 m', '9 m']} size={9} />, <Box key={4} l={5} b={5} h={5} glass labels={['5 cubes', '', '']} size={9} />][Math.min(qi, 4)]} qs={[w('(a)(i)', '30 cm³', '10 cm³', '60 cm³'), w('(a)(ii)', '600 m³', '27 m³', '120 m³'), w('(b)', '216 cm³', '36 cm³', '18 cm³'), w('(c)', '144 m³', '17 m³', '36 m³'), w('(d) 1-cm cubes along the length: 5', '125 cm³', '25 cm³', '5 cm³')]} />)],
    [s('m1', 'build', 'more', () => <CuboidBuild />)]),
  letsTry(C6, 4, 'liquid', '109', 'Volume of liquids', { scene: 'kitchen', sprites: ['juice'] },
    [s('a', 'Let’s Try 4', 'TB 5A p. 109', () => <AskAbout tag="volume of liquid" scene="kitchen" intro="1 ℓ = 1000 cm³; 1 ml = 1 cm³." visual={<Box l={20} b={20} h={25} glass water={25} labels={['20 cm', '20 cm', '25 cm']} size={9} />} qs={[w('7 ℓ = ? cm³', '7000 cm³', '700 cm³', '7 cm³'), w('8 ℓ 34 ml = ? cm³', '8034 cm³', '8340 cm³', '834 cm³'), w('69 cm³ = ? ml', '69 ml', '6900 ml', '690 ml'), w('9364 cm³ = ? ml', '9364 ml', '93 640 ml', '936 ml'), w('The full tank (20 cm × 20 cm × 25 cm) holds …', '10 ℓ', '100 ℓ', '1 ℓ')]} />)],
    [s('m1', 'more', 'more', () => <AskAbout tag="volume of liquid" scene="kitchen" intro="A lunch box is 18 cm × 12 cm × 5 cm." visual={<Box l={18} b={12} h={5} labels={['18 cm', '12 cm', '5 cm']} size={9} />} qs={[w('What is its volume?', '1080 cm³', '35 cm³', '216 cm³'), w('How much soup could it hold?', '1 ℓ 80 ml', '10 ℓ 80 ml', '108 ml')]} />)]),
  letsTry(C6, 5, 'word', '114', 'Tank problems', { scene: 'kitchen', sprites: ['cup'] },
    [
      s('a', 'Let’s Try 5(a)–(b)', 'TB 5A pp. 114–115', () => <AskAbout tag="word problems" scene="kitchen" intro="Solve." visual={(qi) => (qi < 2 ? <Box l={36} b={20} h={24} glass water={13} labels={['36 cm', '20 cm', '24 cm']} size={9} /> : <Box l={40} b={15} h={20} glass water={8} labels={['40 cm', '15 cm', '20 cm']} size={9} />)} qs={[w('A tank 36 × 20 × 24 cm has water 13 cm deep. Volume of water?', '9 ℓ 360 ml', '17 ℓ 280 ml', '7 ℓ 920 ml'), w('How much more water fills it?', '7 ℓ 920 ml', '9 ℓ 360 ml', '8 ℓ 640 ml'), w('A tank 40 × 15 × 20 cm has water 8 cm deep. How many 800-ml jugs fill it?', 9, 6, 15)]} />),
      s('b', 'Let’s Try 5(c)–(d)', 'TB 5A p. 115', () => <AskAbout tag="word problems" scene="kitchen" intro="Solve." visual={(qi) => (qi === 0 ? <Box l={18} b={10} h={12} glass water={10} labels={['18 cm', '10 cm', '12 cm']} size={9} /> : <Box l={9} b={9} h={11} glass water={8} labels={['9 m', '9 m', '11 m']} size={9} />)} qs={[w('A tank 18 × 10 × 12 cm was 5/6 full. 440 cm³ was poured away. How much was left?', '1360 ml', '1800 ml', '1720 ml'), w('A tank with a 9 m square base, 11 m high, had 250 m³. 425 m³ more was added. How much more fills it?', '216 m³', '891 m³', '641 m³')]} />),
    ],
    [s('m1', 'more', 'more', () => <AskAbout tag="word problems" scene="kitchen" intro="A fish tank 50 cm × 30 cm × 30 cm is 1/3 full." visual={<Box l={50} b={30} h={30} glass water={10} labels={['50 cm', '30 cm', '30 cm']} size={9} />} qs={[w('How much water is in it?', '15 ℓ', '45 ℓ', '30 ℓ'), w('How much more to make it 2/3 full?', '15 ℓ', '30 ℓ', '10 ℓ')]} />)]),
]

const c6Tools: Deck[] = [
  tool(C6, 'p5-cuboid', 'Build a cuboid', 'Set the length, breadth and height and fill it layer by layer.', 'cuboid', 'class', ['cube'], () => <CuboidBuild />),
]

export const P5_DECKS_A2: Deck[] = [...c4, ...c4Tries, ...c4Tools, ...c5, ...c5Tries, ...c5Tools, ...c6, ...c6Tries, ...c6Tools]
