import type { ReactNode } from 'react'
import type { Chapter, Deck } from './decks'
import { Sprite, type SpriteName } from './pixel'
import { Story, Teach } from './scenes'
import { chapter, letsTry, s, section, tool } from './decks-tb'
import { ClaimVote, ShapeSvg } from './shapes'
import { AskAbout, type AskQ } from './b1b'
import { BarModel, BarProblem, Container, MeasureJug, MugRow, PatternNext, ScaledGraph, Solid, SolidAsk, TallyChart, TallyCount, oneStep, type PItem, type SolidKind } from './p2'
import { Bottles, DataBoard, InfoSign, ShelfLabel, ShelfRow, Snap, STREET_ART } from './around'

/**
 * Primary Mathematics Textbook 2B, chapters 12 to 14: Volume, Picture Graphs
 * and Shapes (patterns with 2-D shapes, and 3-D shapes).
 */

const row = (children: ReactNode) => <div style={{ display: 'flex', gap: '1.2em', alignItems: 'flex-end', flexWrap: 'wrap', justifyContent: 'center' }}>{children}</div>
const eq = (text: string) => <div className="lx-eq">{text}</div>
const q = (ask: string, options: (string | number)[], answer: string | number): AskQ => ({ ask, options, answer })

export const P2_CHAPTERS_B2: Chapter[] = [
  chapter(12, 'Volume', 'pp. 68–87', [
    ['opener', 'Chapter Opener', 'pp. 68–69'],
    ['volume', 'Volume', 'pp. 70–75'],
    ['litres', 'Measuring Volume in Litres', 'p. 76'],
    ['compare', 'Comparing and Ordering Volumes in Litres', 'pp. 77–78'],
    ['wordas', 'Word Problems (Addition and Subtraction)', 'pp. 79–81'],
    ['wordmd', 'Word Problems (Multiplication and Division)', 'pp. 82–83'],
    ['around', 'Mathematics Around Us', 'p. 84'],
    ['think', 'Thinking Aloud', 'p. 85'],
    ['learnt', 'What Have I Learnt?', 'pp. 86–87'],
  ], '2B'),
  chapter(13, 'Picture Graphs', 'pp. 88–101', [
    ['opener', 'Chapter Opener', 'pp. 88–89'],
    ['making', 'Making Picture Graphs', 'pp. 90–95'],
    ['tally', 'Tally Chart', 'pp. 96–97'],
    ['around', 'Mathematics Around Us', 'p. 98'],
    ['think', 'Thinking Aloud', 'p. 99'],
    ['learnt', 'What Have I Learnt?', 'pp. 100–101'],
  ], '2B'),
  chapter(14, 'Shapes', 'pp. 102–123', [
    ['opener', 'Chapter Opener', 'pp. 102–103'],
    ['patterns', 'Making Patterns with Shapes', 'pp. 104–110'],
    ['solids', '3-Dimension Shapes', 'pp. 111–113'],
    ['know', 'Getting to Know 3-Dimension Shapes', 'pp. 114–116'],
    ['build', 'Building Figures with 3-Dimension Shapes', 'p. 117'],
    ['solidpat', 'Making Patterns with 3-Dimension Shapes', 'p. 118'],
    ['around', 'Mathematics Around Us', 'p. 119'],
    ['think', 'Thinking Aloud', 'pp. 120–121'],
    ['learnt', 'What Have I Learnt?', 'pp. 122–123'],
  ], '2B'),
]

const [C12, C13, C14] = P2_CHAPTERS_B2

// ===========================================================================
// Chapter 12: Volume
// ===========================================================================

const SOUP = '#f2a65a'
const TEA = '#c98a4b'
const SYRUP = '#ff7aa8'

const c12: Deck[] = [
  section(C12, 'opener', 'Getting ready for the class party: which container holds the most?', { scene: 'kitchen', sprites: ['dolphin', 'dolphin'] }, [
    s('party', 'Drinks for the party', 'TB 2B pp. 68–69', () => (
      <Story
        scene="kitchen"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The teapot holds *more* tea than the flask.', show: row(<><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.85, colour: TEA }} size={6} /><Container v={{ name: 'flask', shape: 'flask', fill: 0.7, colour: TEA }} size={5} /></>) },
          { who: 'ravi', text: 'The barrel of pink syrup holds *10 litres*!', show: <Container v={{ name: 'barrel', shape: 'barrel', fill: 0.8, colour: SYRUP }} size={6} /> },
          { who: 'jessie', text: 'How can we find out which container holds the most?', show: row(<><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.85, colour: TEA }} size={4.4} /><Container v={{ name: 'flask', shape: 'flask', fill: 0.7, colour: TEA }} size={3.8} /><Container v={{ name: 'barrel', shape: 'barrel', fill: 0.8, colour: SYRUP }} size={4.4} /><div className="lx-bignum"><span>?</span></div></>) },
        ]}
      />
    )),
  ], 10),
  section(C12, 'volume', 'Volume is the amount of liquid a container holds. Compare by pouring into the same mugs.', { scene: 'kitchen', sprites: ['dolphin'] }, [
    s('what', 'What is volume?', 'TB 2B p. 70', () => (
      <Teach
        title="Volume"
        scene="kitchen"
        guide={{ who: 'pip', text: 'Volume is how much liquid is inside.' }}
        cards={[
          { head: 'more', body: 'the vase has more water than the flask', visual: row(<><Container v={{ name: 'vase', shape: 'vase', fill: 0.8 }} size={4.5} /><Container v={{ name: 'flask', shape: 'flask', fill: 0.35 }} size={4.5} /></>) },
          { head: 'the same?', body: 'pour each into the same kind of glass to check', visual: <MugRow n={4} /> },
        ]}
      />
    )),
    s('pour', 'Which has more?', 'TB 2B p. 71', () => <AskAbout tag="volume" scene="kitchen" intro="Two flasks of soup are poured into the same pots." visual={row(<><div className="lx-vol-row"><Container v={{ name: 'flask A', shape: 'flask', fill: 0.8, colour: SOUP }} size={4.5} /><MugRow n={5} colour={SOUP} /></div><div className="lx-vol-row"><Container v={{ name: 'flask B', shape: 'flask', fill: 0.8, colour: SOUP }} size={4.5} /><MugRow n={3} colour={SOUP} /></div></>)} qs={[q('Which flask had more soup?', ['flask A', 'flask B'], 'flask A'), q('How many more mugs?', [1, 2, 8], 2)]} />, ['Flask A filled 5 mugs and flask B filled 3 mugs, so flask A had 2 mugs more.']),
    s('units', 'Count the mugs', 'TB 2B p. 72', () => <AskAbout tag="volume" scene="kitchen" intro="Each container was poured into mugs of the same size." visual={row(<><div className="lx-vol-row"><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.8, colour: TEA }} size={4} /><MugRow n={6} colour={TEA} /></div><div className="lx-vol-row"><Container v={{ name: 'vase', shape: 'vase', fill: 0.8 }} size={4} /><MugRow n={4} /></div><div className="lx-vol-row"><Container v={{ name: 'barrel', shape: 'barrel', fill: 0.8, colour: SYRUP }} size={4} /><MugRow n={9} colour={SYRUP} /></div></>)} qs={[q('The teapot holds … mugs of tea.', [4, 6, 9], 6), q('Which holds the most?', ['teapot', 'vase', 'barrel'], 'barrel'), q('Which holds the least?', ['teapot', 'vase', 'barrel'], 'vase'), q('From most to least:', ['barrel, teapot, vase', 'vase, teapot, barrel', 'teapot, barrel, vase'], 'barrel, teapot, vase')]} />),
    s('same-unit', 'Use the same mugs', 'TB 2B p. 74', () => (
      <ClaimVote
        prompt={<>Maya poured her flask into <b>small</b> mugs: 6 mugs. Theo poured his flask into <b>big</b> mugs: 4 mugs. <b>Whose flask held more?</b></>}
        visual={row(<><MugRow n={6} /><MugRow n={4} colour="#ffb347" /></>)}
        claims={[
          { who: 'jessie', text: 'Maya’s, because 6 is more than 4.', right: false },
          { who: 'ravi', text: 'We cannot tell. The mugs are not the same size.', right: true },
        ]}
        why="To compare volumes by counting, we must use the same kind of mug each time."
      />
    )),
  ]),
  section(C12, 'litres', 'We measure volume in litres (ℓ). A measuring beaker shows how many litres.', { scene: 'kitchen', sprites: ['dolphin'] }, [
    s('litre', 'One litre', 'TB 2B p. 76', () => (
      <Teach
        title="Litres (ℓ)"
        scene="kitchen"
        guide={{ who: 'bolt', text: 'We write 3 litres as 3 ℓ.' }}
        cards={[
          { head: '1 litre', body: 'a big pack of soya bean drink holds about 1 litre', visual: <MeasureJug litres={1} max={5} label="1 ℓ" /> },
          { head: 'read the beaker', body: 'look at the mark at the top of the water', visual: <MeasureJug litres={3} max={5} label="3 ℓ" /> },
        ]}
      />
    )),
    s('read', 'Read the beakers', 'TB 2B p. 76', () => <AskAbout tag="litres" scene="kitchen" visual={row(<><MeasureJug litres={4} label="soup" colour={SOUP} /><MeasureJug litres={2} label="tea" colour={TEA} /><MeasureJug litres={5} label="syrup" colour={SYRUP} /></>)} qs={[q('How much soup is there?', ['4 ℓ', '3 ℓ', '5 ℓ'], '4 ℓ'), q('How much tea is there?', ['2 ℓ', '1 ℓ', '3 ℓ'], '2 ℓ'), q('How much syrup is there?', ['5 ℓ', '4 ℓ', '6 ℓ'], '5 ℓ')]} />),
    s('more-less', 'More or less than 1 litre?', 'TB 2B p. 76', () => <AskAbout tag="litres" scene="kitchen" visual={row(<><MugRow n={1} /><Container v={{ name: 'aquarium', shape: 'tank', fill: 0.7 }} size={5} /></>)} qs={[q('A mug of water holds …', ['less than 1 ℓ', 'more than 1 ℓ'], 'less than 1 ℓ'), q('An aquarium holds …', ['less than 1 ℓ', 'more than 1 ℓ'], 'more than 1 ℓ'), q('A soup pot holds …', ['less than 1 ℓ', 'more than 1 ℓ'], 'more than 1 ℓ')]} />),
  ]),
  section(C12, 'compare', 'Compare and order volumes in litres.', { scene: 'kitchen', sprites: ['dolphin'] }, [
    s('cmp', 'Most and least', 'TB 2B p. 77', () => <AskAbout tag="compare volumes" scene="kitchen" visual={row(<><MeasureJug litres={3} label="pot A" colour={SOUP} /><MeasureJug litres={5} label="pot B" colour={SOUP} /><MeasureJug litres={2} label="pot C" colour={SOUP} /></>)} qs={[q('Which pot has the most soup?', ['pot A', 'pot B', 'pot C'], 'pot B'), q('Which pot has the least soup?', ['pot A', 'pot B', 'pot C'], 'pot C'), q('Pot B has … more than pot A.', ['2 ℓ', '3 ℓ', '8 ℓ'], '2 ℓ'), q('From least to most:', ['C, A, B', 'B, A, C', 'A, C, B'], 'C, A, B')]} />),
    s('order', 'Order the containers', 'TB 2B p. 78', () => <AskAbout tag="compare volumes" scene="kitchen" intro="The aquarium holds 45 ℓ. The vase holds 9 ℓ. The barrel holds 60 ℓ." visual={row(<><Container v={{ name: 'aquarium 45 ℓ', shape: 'tank', fill: 0.8 }} size={5} /><Container v={{ name: 'barrel 60 ℓ', shape: 'barrel', fill: 0.9 }} size={5.5} /><Container v={{ name: 'vase 9 ℓ', shape: 'vase', fill: 0.8 }} size={4} /></>)} qs={[q('Which holds the most?', ['aquarium', 'barrel', 'vase'], 'barrel'), q('From most to least:', ['barrel, aquarium, vase', 'vase, aquarium, barrel', 'aquarium, barrel, vase'], 'barrel, aquarium, vase'), q('How much more does the barrel hold than the aquarium?', ['15 ℓ', '105 ℓ', '25 ℓ'], '15 ℓ')]} />),
  ]),
  section(C12, 'wordas', 'Volume word problems: adding and subtracting litres.', { scene: 'paper', sprites: ['dolphin'] }, [
    s('add', 'Soup for the fair', 'TB 2B p. 79', () => <BarProblem text="Auntie Ong cooked 28 ℓ of vegetable soup in the morning and 35 ℓ in the afternoon. How much soup did she cook altogether?" model={<BarModel unit="ℓ" rows={[{ parts: [{ v: 28, label: 'morning' }, { v: 35, label: 'afternoon', tone: 1 }] }]} total={{ v: '?' }} />} qs={oneStep(28, 35, '+', (n) => `She cooked ${n} ℓ of soup altogether.`, 'ℓ')} />),
    s('sub', 'How much is left?', 'TB 2B p. 80', () => <BarProblem text="A barrel had 60 ℓ of pink syrup. 24 ℓ were used for the party. How much syrup was left?" model={<BarModel unit="ℓ" rows={[{ parts: [{ v: 24, label: 'syrup used' }, { v: '?', w: 36, label: 'syrup left', tone: 1 }] }]} total={{ v: 60 }} />} qs={oneStep(60, 24, '-', (n) => `${n} ℓ of syrup was left.`, 'ℓ')} />),
    s('two', 'Two steps', 'TB 2B p. 81', () => <BarProblem text="Tank A holds 45 ℓ of water. Tank B holds 18 ℓ less than Tank A. How much water do both tanks hold altogether?" model={<BarModel unit="ℓ" rows={[{ name: 'Tank A', parts: [{ v: 45 }] }, { name: 'Tank B', parts: [{ v: '?', w: 27, tone: 1 }, { v: 18, gap: true }] }]} total={{ v: '?' }} />} qs={[q('Step 1: How much does Tank B hold?', ['27 ℓ', '63 ℓ', '18 ℓ'], '27 ℓ'), q('Step 2: How much altogether?', ['72 ℓ', '63 ℓ', '27 ℓ'], '72 ℓ')]} />),
  ]),
  section(C12, 'wordmd', 'Volume word problems: multiplying and dividing litres.', { scene: 'paper', sprites: ['dolphin'] }, [
    s('times', 'Flasks of tea', 'TB 2B p. 82', () => <AskAbout tag="word problem" scene="kitchen" intro="Each flask holds 3 ℓ of tea. Mrs Koh fills 5 flasks." visual={row([...Array(5)].map((_, i) => <Container key={i} v={{ name: '3 ℓ', shape: 'flask', fill: 0.8, colour: TEA }} size={3.4} />))} qs={[q('How much tea is there in all?', ['15 ℓ', '8 ℓ', '35 ℓ'], '15 ℓ')]} />, ['5 × 3 ℓ = 15 ℓ.']),
    s('divide', 'Share the soup', 'TB 2B p. 83', () => <AskAbout tag="word problem" scene="kitchen" intro="20 ℓ of soup is poured equally into 4 pots." visual={row([...Array(4)].map((_, i) => <Container key={i} v={{ name: `pot ${i + 1}`, shape: 'tank', fill: 0.5, colour: SOUP }} size={3.6} />))} qs={[q('How much soup is in each pot?', ['5 ℓ', '16 ℓ', '24 ℓ'], '5 ℓ')]} />, ['20 ℓ ÷ 4 = 5 ℓ.']),
    s('group', 'How many flasks?', 'TB 2B p. 83', () => <AskAbout tag="word problem" scene="kitchen" intro="Grandpa has 18 ℓ of water. He pours it into 2-litre flasks." visual={<MeasureJug litres={2} max={5} label="2 ℓ each" />} qs={[q('How many flasks does he fill?', ['9', '16', '20'], '9')]} />, ['18 ℓ ÷ 2 ℓ = 9 flasks.']),
  ]),
  section(C12, 'around', 'Litres all around us: at home, at the shop, at the pool.', { scene: 'kitchen', sprites: ['dolphin'] }, [
    s('around', 'Where do we see litres?', 'TB 2B p. 84', () => (
      <Teach
        title="Litres around us"
        scene="kitchen"
        guide={{ who: 'jessie', text: 'Look at the labels at home!' }}
        cards={[
          { head: 'pink syrup', body: 'a big flask holds 2 ℓ', visual: <MeasureJug litres={2} max={5} colour={SYRUP} /> },
          { head: 'aquarium', body: 'about 40 ℓ of water', visual: <Container v={{ name: 'aquarium', shape: 'tank', fill: 0.75 }} size={4} /> },
          { head: 'save water', body: 'a short shower uses less water than a bath', visual: eq('less is better!') },
        ]}
      />
    )),
    s('bottles', 'What the label says', 'TB 2B p. 84', () => (
      <AskAbout
        tag="mathematics around us"
        scene="kitchen"
        intro="Every drink in the fridge says how much it holds."
        visual={
          <Snap title="the fridge door" caption="Small drinks are in millilitres; big ones are in litres." width={26}>
            <div style={{ padding: '0.8em', background: '#fff' }}>
              <Bottles
                items={[
                  { label: 'water', ml: 1500, of: 1500, tone: '#9fd4f0' },
                  { label: 'soya milk', ml: 1000, of: 1000, shape: 'carton', tone: '#f3ead3' },
                  { label: 'barley', ml: 500, of: 500, tone: '#f0c35a' },
                  { label: 'canned drink', ml: 330, of: 330, shape: 'can', tone: '#e8423f' },
                ]}
              />
            </div>
          </Snap>
        }
        qs={[
          q('Which drink holds the most?', ['the water', 'the soya milk', 'the barley'], 'the water'),
          q('1 litre is how many millilitres?', [1000, 100, 10], 1000),
          q('Two 500 ml bottles of barley make …', ['1 litre', 'half a litre', '2 litres'], '1 litre'),
          q('How much more does the water bottle hold than the soya milk?', ['500 ml', '1 litre', '250 ml'], '500 ml'),
          q('Which one would you measure in millilitres, not litres?', ['the canned drink', 'the water', 'the soya milk'], 'the canned drink'),
        ]}
      />
    )),
    s('pool', 'Big volumes: the pool and the tank', 'TB 2B p. 84', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Some containers hold far more than a bottle."
        visual={
          <InfoSign
            title="Rise Swimming Complex"
            sub="how much water we use"
            tone="blue"
            rows={[
              { label: 'learners’ pool', value: '90 000 ℓ' },
              { label: 'main pool', value: '600 000 ℓ' },
              { label: 'a bath at home', value: '80 ℓ' },
              { label: 'a short shower', value: '35 ℓ' },
            ]}
            note="please shower before you swim"
          />
        }
        qs={[
          q('Which holds the most water?', ['the main pool', 'the learners’ pool', 'a bath'], 'the main pool'),
          q('How much less water does a shower use than a bath?', ['45 ℓ', '35 ℓ', '115 ℓ'], '45 ℓ'),
          q('Two baths use how much water?', ['160 ℓ', '80 ℓ', '140 ℓ'], '160 ℓ'),
          q('Which would you measure in litres rather than millilitres?', ['a bath', 'a spoonful', 'a cup of tea'], 'a bath'),
        ]}
      />
    ), ['Point out that taking a shower instead of a bath saves 45 litres: the maths has a reason.']),
  ]),
  section(C12, 'think', 'Can you measure 4 litres with only a 3 ℓ and a 5 ℓ container?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('beakers', 'Fill and pour', 'TB 2B p. 85', () => <AskAbout tag="thinking aloud" scene="kitchen" intro="Owen has a 5 ℓ tub and a 2 ℓ flask. He wants exactly 3 ℓ of water." visual={row(<><MeasureJug litres={5} max={5} label="5 ℓ tub" /><MeasureJug litres={2} max={5} label="2 ℓ flask" /></>)} qs={[q('Fill the tub, then pour from it into the flask until the flask is full. What is left in the tub?', ['3 ℓ', '2 ℓ', '7 ℓ'], '3 ℓ')]} />, ['5 ℓ − 2 ℓ = 3 ℓ.']),
    s('same', 'Same volume?', 'TB 2B p. 85', () => (
      <ClaimVote
        prompt={<>A tall vase and a wide tank each hold 4 ℓ of water. <b>Do they hold the same volume?</b></>}
        visual={row(<><Container v={{ name: 'vase 4 ℓ', shape: 'vase', fill: 0.85 }} size={5} /><Container v={{ name: 'tank 4 ℓ', shape: 'tank', fill: 0.35 }} size={5} /></>)}
        claims={[
          { who: 'jessie', text: 'Yes. Both hold 4 ℓ.', right: true },
          { who: 'ravi', text: 'No. The water in the vase is higher.', right: false },
        ]}
        why="Containers with different shapes can hold the same volume. The water is higher in the narrow vase, but it is still 4 ℓ."
      />
    )),
  ]),
  section(C12, 'learnt', 'Volume, litres, comparing and word problems: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B pp. 86–87', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Volume is measured in litres (ℓ).' }}
        cards={[
          { head: 'compare', body: 'use the same mugs to compare', visual: <MugRow n={5} /> },
          { head: 'litres', body: 'read the beaker: 3 ℓ', visual: <MeasureJug litres={3} max={5} /> },
          { head: 'word problems', body: '12 ℓ + 9 ℓ = 21 ℓ', visual: eq('12 ℓ + 9 ℓ = 21 ℓ') },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 87 · review', () => <AskAbout tag="review" scene="kitchen" visual={row(<><MeasureJug litres={4} label="A" /><MeasureJug litres={1} label="B" /></>)} qs={[q('Beaker A has … more than beaker B.', ['3 ℓ', '5 ℓ', '4 ℓ'], '3 ℓ'), q('6 flasks of 2 ℓ each hold …', ['12 ℓ', '8 ℓ', '3 ℓ'], '12 ℓ'), q('15 ℓ − 7 ℓ = ?', ['8 ℓ', '22 ℓ', '7 ℓ'], '8 ℓ')]} />),
  ]),
]

const c12Tries: Deck[] = [
  letsTry(C12, 1, 'volume', '75', 'Compare with mugs', { scene: 'kitchen', sprites: ['dolphin'] },
    [s('a', 'Let’s Try 1', 'TB 2B p. 75', () => <AskAbout tag="volume" scene="kitchen" visual={row(<><div className="lx-vol-row"><Container v={{ name: 'flask', shape: 'flask', fill: 0.8 }} size={4} /><MugRow n={7} /></div><div className="lx-vol-row"><Container v={{ name: 'vase', shape: 'vase', fill: 0.8 }} size={4} /><MugRow n={10} /></div><div className="lx-vol-row"><Container v={{ name: 'teapot', shape: 'teapot', fill: 0.8 }} size={4} /><MugRow n={4} /></div></>)} qs={[q('Which holds the most?', ['flask', 'vase', 'teapot'], 'vase'), q('Which holds the least?', ['flask', 'vase', 'teapot'], 'teapot'), q('The vase holds … more mugs than the flask.', [3, 17, 6], 3)]} />)],
    [s('m1', 'Two barrels', 'more', () => <AskAbout tag="volume" scene="kitchen" visual={row(<><div className="lx-vol-row"><Container v={{ name: 'barrel A', shape: 'barrel', fill: 0.8 }} size={4} /><MugRow n={12} /></div><div className="lx-vol-row"><Container v={{ name: 'barrel B', shape: 'barrel', fill: 0.8 }} size={4} /><MugRow n={8} /></div></>)} qs={[q('How many more mugs does barrel A hold?', [4, 20, 2], 4)]} />)]),
  letsTry(C12, 2, 'litres', '76', 'Read the litres', { scene: 'kitchen', sprites: ['dolphin'] },
    [s('a', 'Let’s Try 2', 'TB 2B p. 76', () => <AskAbout tag="litres" scene="kitchen" visual={row(<><MeasureJug litres={3} label="A" colour={SYRUP} /><MeasureJug litres={1} label="B" colour={TEA} /></>)} qs={[q('Beaker A has …', ['3 ℓ', '2 ℓ', '4 ℓ'], '3 ℓ'), q('Beaker B has …', ['1 ℓ', '2 ℓ', '0 ℓ'], '1 ℓ')]} />)],
    [s('m1', 'More or less?', 'more', () => <AskAbout tag="litres" scene="kitchen" visual={<MugRow n={1} />} qs={[q('A small mug holds …', ['less than 1 ℓ', 'more than 1 ℓ'], 'less than 1 ℓ'), q('A swimming pool holds …', ['less than 1 ℓ', 'more than 1 ℓ'], 'more than 1 ℓ')]} />)]),
  letsTry(C12, 3, 'compare', '78', 'Compare volumes', { scene: 'kitchen', sprites: ['dolphin'] },
    [s('a', 'Let’s Try 3', 'TB 2B p. 78', () => <AskAbout tag="compare volumes" scene="kitchen" intro="Tub A holds 8 ℓ. Tub B holds 12 ℓ. Tub C holds 5 ℓ." visual={row(<><Container v={{ name: 'A: 8 ℓ', shape: 'tank', fill: 0.62 }} size={4.5} /><Container v={{ name: 'B: 12 ℓ', shape: 'tank', fill: 0.92 }} size={4.5} /><Container v={{ name: 'C: 5 ℓ', shape: 'tank', fill: 0.4 }} size={4.5} /></>)} qs={[q('Which holds the most?', ['A', 'B', 'C'], 'B'), q('From least to most:', ['C, A, B', 'B, A, C', 'A, B, C'], 'C, A, B'), q('B holds … more than C.', ['7 ℓ', '17 ℓ', '4 ℓ'], '7 ℓ')]} />)],
    [s('m1', 'Order', 'more', () => <AskAbout tag="compare volumes" scene="kitchen" visual={eq('20 ℓ   35 ℓ   14 ℓ')} qs={[q('Most to least:', ['35 ℓ, 20 ℓ, 14 ℓ', '14 ℓ, 20 ℓ, 35 ℓ', '20 ℓ, 35 ℓ, 14 ℓ'], '35 ℓ, 20 ℓ, 14 ℓ')]} />)]),
  letsTry(C12, 4, 'wordas', '81', 'Volume word problems', { scene: 'paper', sprites: ['dolphin'] },
    [
      s('a', 'Let’s Try 4(a)', 'TB 2B p. 81', () => <BarProblem text="A tank had 75 ℓ of water. Grandpa used 38 ℓ to water the plants. How much water was left?" model={<BarModel unit="ℓ" rows={[{ parts: [{ v: 38, label: 'water used' }, { v: '?', w: 37, label: 'water left', tone: 1 }] }]} total={{ v: 75 }} />} qs={oneStep(75, 38, '-', (n) => `${n} ℓ of water was left.`, 'ℓ')} />),
      s('b', 'Let’s Try 4(b)', 'TB 2B p. 81', () => <BarProblem text="Barrel A holds 46 ℓ of syrup. Barrel B holds 17 ℓ more than Barrel A. How much does Barrel B hold?" model={<BarModel unit="ℓ" rows={[{ name: 'Barrel A', parts: [{ v: 46 }] }, { name: 'Barrel B', parts: [{ v: 46, tone: 1 }, { v: 17, tone: 3 }] }]} />} qs={oneStep(46, 17, '+', (n) => `Barrel B holds ${n} ℓ.`, 'ℓ')} />),
    ],
    [s('m1', 'Two steps', 'more', () => <BarProblem text="A pot has 9 ℓ of soup. Another pot has 6 ℓ. 4 ℓ of soup is served. How much soup is left?" model={<BarModel unit="ℓ" rows={[{ parts: [{ v: 9, label: 'first pot' }, { v: 6, label: 'second pot', tone: 1 }] }]} total={{ v: 15 }} />} qs={[q('Step 1: How much soup at first?', ['15 ℓ', '3 ℓ', '13 ℓ'], '15 ℓ'), q('Step 2: How much is left?', ['11 ℓ', '19 ℓ', '5 ℓ'], '11 ℓ')]} />)]),
  letsTry(C12, 5, 'wordmd', '83', 'Multiply and divide litres', { scene: 'paper', sprites: ['dolphin'] },
    [
      s('a', 'Let’s Try 5(a)', 'TB 2B p. 83', () => <AskAbout tag="word problem" scene="kitchen" intro="A teapot holds 2 ℓ of tea. How much tea do 8 teapots hold?" visual={row([...Array(8)].map((_, i) => <Container key={i} v={{ name: '2 ℓ', shape: 'teapot', fill: 0.8, colour: TEA }} size={2.6} />))} qs={[q('8 × 2 ℓ = ?', ['16 ℓ', '10 ℓ', '82 ℓ'], '16 ℓ')]} />),
      s('b', 'Let’s Try 5(b)', 'TB 2B p. 83', () => <AskAbout tag="word problem" scene="kitchen" intro="30 ℓ of water is shared equally among 5 tanks." visual={row([...Array(5)].map((_, i) => <Container key={i} v={{ name: `tank ${i + 1}`, shape: 'tank', fill: 0.5 }} size={3.2} />))} qs={[q('How much water is in each tank?', ['6 ℓ', '25 ℓ', '35 ℓ'], '6 ℓ')]} />),
    ],
    [s('m1', 'Flasks', 'more', () => <AskAbout tag="word problem" scene="kitchen" intro="Mrs Koh pours 24 ℓ of syrup into 3 ℓ flasks." visual={<MeasureJug litres={3} max={5} colour={SYRUP} label="3 ℓ each" />} qs={[q('How many flasks does she fill?', ['8', '21', '27'], '8')]} />)]),
]

// ===========================================================================
// Chapter 13: Picture Graphs
// ===========================================================================

const SEA = [
  { label: 'octopus', n: 8 },
  { label: 'dolphin', n: 12 },
  { label: 'whale', n: 6 },
]

const c13: Deck[] = [
  section(C13, 'opener', 'Our class voted for a favourite sea animal. How can we show the votes?', { scene: 'sea', sprites: ['octopus', 'dolphin', 'whale'] }, [
    s('vote', 'Our favourite sea animals', 'TB 2B pp. 88–89', () => (
      <Story
        scene="sea"
        cast={[{ who: 'ravi', x: 16 }, { who: 'jessie', x: 78, flip: true }]}
        lines={[
          { who: 'ravi', text: '*12* children like dolphins best. That is a lot of pictures to draw!', show: <div style={{ display: 'flex', gap: '0.3em', flexWrap: 'wrap', justifyContent: 'center', maxWidth: '22em' }}>{[...Array(12)].map((_, i) => <Sprite key={i} name="smiley" size={2.2} />)}</div> },
          { who: 'jessie', text: 'Let one picture stand for *2* children. Then we draw only *6* pictures.', show: <ScaledGraph title="Favourite sea animals" icon="smiley" per={2} rows={[{ label: 'dolphin', n: 12 }]} unit="children" /> },
          { who: 'ravi', text: 'What else can our picture graph tell us?', show: <ScaledGraph title="Favourite sea animals" icon="smiley" per={2} rows={[{ label: 'octopus', n: 8 }, { label: 'dolphin', n: 12 }, { label: 'whale', n: 6 }]} unit="children" /> },
        ]}
      />
    )),
  ], 10),
  section(C13, 'making', 'One picture can stand for more than one thing. Read the key first!', { scene: 'sea', sprites: ['dolphin'] }, [
    s('key', 'Read the key', 'TB 2B p. 90', () => (
      <Teach
        title="Each picture stands for 2"
        scene="sea"
        guide={{ who: 'bolt', text: 'Always read the key at the bottom first.' }}
        cards={[
          { head: '1 picture', body: '2 children', visual: <Sprite name="smiley" size={3} /> },
          { head: '3 pictures', body: '3 × 2 = 6 children', visual: row(<><Sprite name="smiley" size={2} /><Sprite name="smiley" size={2} /><Sprite name="smiley" size={2} /></>) },
          { head: 'half a picture', body: 'stands for 1 child', visual: <span className="lx-half-icon"><Sprite name="smiley" size={3} /></span> },
        ]}
      />
    )),
    s('read2', 'Read the graph', 'TB 2B pp. 91–92', () => <AskAbout tag="picture graph" scene="sea" visual={<ScaledGraph title="Favourite sea animals" icon="smiley" per={2} rows={SEA} unit="children" />} qs={[q('How many children chose the octopus?', [4, 8, 16], 8), q('Which animal is the most popular?', ['octopus', 'dolphin', 'whale'], 'dolphin'), q('How many more chose the dolphin than the whale?', [6, 3, 18], 6), q('How many children voted altogether?', [26, 13, 20], 26)]} />, ['Count the pictures, then multiply by 2.']),
    s('half', 'Half pictures', 'TB 2B p. 93', () => <AskAbout tag="picture graph" scene="park" visual={<ScaledGraph title="Kites sold at the fair" icon="kite" per={2} rows={[{ label: 'Friday', n: 7 }, { label: 'Saturday', n: 12 }, { label: 'Sunday', n: 9 }]} unit="kites" />} qs={[q('How many kites were sold on Friday?', [7, 4, 14], 7), q('How many were sold on Sunday?', [9, 5, 18], 9), q('On which day were the most kites sold?', ['Friday', 'Saturday', 'Sunday'], 'Saturday')]} />, ['Half a picture stands for 1 kite.']),
    s('five', 'Each picture stands for 5', 'TB 2B p. 94', () => <AskAbout tag="picture graph" scene="garden" visual={<ScaledGraph title="Plants in the school garden" icon="cactus" per={5} rows={[{ label: 'cactus', n: 20, icon: 'cactus' }, { label: 'fern', n: 35, icon: 'leaf' }, { label: 'marigold', n: 15, icon: 'flower' }]} unit="plants" />} qs={[q('How many ferns are there?', [7, 35, 30], 35), q('How many more ferns than marigolds?', [20, 4, 50], 20), q('How many plants altogether?', [70, 14, 60], 70)]} />),
    s('make', 'Make the graph', 'TB 2B p. 95', () => <AskAbout tag="making a picture graph" scene="class" intro="Animals on Grandpa's farm: 6 pigs, 10 sheep, 4 dogs. Each picture stands for 2 animals." visual={<ScaledGraph title="Animals on the farm" icon="pig" per={2} rows={[{ label: 'pigs', n: 6, icon: 'pig' }, { label: 'sheep', n: 10, icon: 'sheep' }, { label: 'dogs', n: 4, icon: 'dog' }]} unit="animals" />} qs={[q('How many pictures for the sheep?', [10, 5, 2], 5), q('How many pictures for the pigs?', [3, 6, 2], 3), q('How many pictures for the dogs?', [2, 4, 8], 2)]} />, ['Divide each number by 2 to find the number of pictures.']),
  ]),
  section(C13, 'tally', 'Count with tally marks: draw 4 lines, then cross them with the 5th.', { scene: 'park', sprites: ['butterfly', 'owl', 'parrot'] }, [
    s('marks', 'Tally marks', 'TB 2B p. 96', () => (
      <Teach
        title="Tally marks"
        scene="park"
        guide={{ who: 'pip', text: 'Count tally marks in fives!' }}
        cards={[
          { head: '4', body: 'four lines', visual: <TallyChart title="" rows={[{ label: 'four', n: 4 }]} /> },
          { head: '5', body: 'the 5th line crosses the four', visual: <TallyChart title="" rows={[{ label: 'five', n: 5 }]} /> },
          { head: '12', body: '5, 10, 11, 12', visual: <TallyChart title="" rows={[{ label: 'twelve', n: 12 }]} /> },
        ]}
      />
    )),
    s('count', 'Tally the animals', 'TB 2B p. 96', () => <TallyCount seen={['owl', 'parrot', 'butterfly', 'parrot', 'owl', 'parrot', 'butterfly', 'parrot', 'owl', 'parrot', 'butterfly', 'parrot'] as SpriteName[]} kinds={[{ sprite: 'owl', label: 'owls' }, { sprite: 'parrot', label: 'parrots' }, { sprite: 'butterfly', label: 'butterflies' }]} noun="animal" />),
    s('read', 'Read the tally chart', 'TB 2B p. 97', () => <AskAbout tag="tally chart" scene="park" visual={<TallyChart title="Rides at the fun fair" rows={[{ label: 'carousel', n: 14 }, { label: 'go-kart', n: 9 }, { label: 'swing', n: 17 }]} />} qs={[q('How many children went on the go-kart?', [9, 14, 17], 9), q('Which ride was the most popular?', ['carousel', 'go-kart', 'swing'], 'swing'), q('How many more on the carousel than the go-kart?', [5, 23, 3], 5)]} />),
    s('tograph', 'From tally chart to picture graph', 'TB 2B p. 97', () => <AskAbout tag="tally chart" scene="park" intro="Each picture stands for 2 children." visual={row(<><TallyChart title="Snacks we like" rows={[{ label: 'pretzel', n: 8, sprite: 'pretzel' }, { label: 'popsicle', n: 6, sprite: 'popsicle' }]} /><ScaledGraph title="Snacks we like" icon="smiley" per={2} rows={[{ label: 'pretzel', n: 8 }, { label: 'popsicle', n: 6 }]} unit="children" /></>)} qs={[q('How many pictures for pretzel?', [4, 8, 2], 4), q('How many pictures for popsicle?', [3, 6, 12], 3)]} />),
  ]),
  section(C13, 'around', 'From a tally sheet to a picture graph: how we travel, what the library lends, what the canteen sells.', { scene: 'class', sprites: ['tram'] }, [
    s('tally', 'The sheet it starts on', 'TB 2B p. 98', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="Before the graph there is always a count. Four classes were asked."
        visual={
          <DataBoard
            title="How we get to school"
            sub="70 children, four classes"
            head={['way', 'children', 'pictures at 5 each']}
            rows={[['walk', '15', '3'], ['bus', '25', '5'], ['car', '20', '4'], ['train', '10', '2']]}
            foot="each picture on the graph stands for 5 children"
          />
        }
        qs={[
          q('How many pictures will the bus row need?', [5, 25, 4], 5),
          q('How many children does one picture stand for?', [5, 1, 10], 5),
          q('How many children were asked altogether?', [70, 14, 60], 70),
          q('If 30 children came by bus, how many pictures?', [6, 5, 30], 6),
        ]}
      />
    )),
    s('around', 'The picture graph', 'TB 2B p. 98', () => <AskAbout tag="mathematics around us" scene="class" visual={<ScaledGraph title="How we get to school" icon="smiley" per={5} rows={[{ label: 'walk', n: 15 }, { label: 'bus', n: 25 }, { label: 'car', n: 20 }, { label: 'train', n: 10 }]} unit="children" />} qs={[q('How many children take the bus?', [5, 25, 20], 25), q('Which way is the least used?', ['walk', 'car', 'train'], 'train'), q('How many children were asked altogether?', [70, 14, 60], 70), q('How many more come by bus than by train?', [15, 10, 20], 15)]} />),
    s('library', 'What the library lent out', 'TB 2B p. 98', () => (
      <AskAbout
        tag="mathematics around us"
        scene="class"
        intro="The library counts the books it lends in a week."
        visual={<ScaledGraph title="Books borrowed in week 7" icon="book" per={10} rows={[{ label: 'stories', n: 60 }, { label: 'facts', n: 40 }, { label: 'comics', n: 80 }, { label: 'poems', n: 20 }]} unit="books" />}
        qs={[
          q('How many comics were borrowed?', [80, 8, 60], 80),
          q('How many books does one picture stand for?', [10, 1, 5], 10),
          q('Which kind was borrowed least?', ['poems', 'facts', 'stories'], 'poems'),
          q('How many more comics than facts?', [40, 30, 50], 40),
          q('How many books were borrowed altogether?', [200, 180, 220], 200),
        ]}
      />
    ), ['A bigger “per picture” number makes the graph shorter. Ask which scale is easier to read.']),
  ]),
  section(C13, 'think', 'Did Felix read the graph correctly?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('key', 'Check the key', 'TB 2B p. 99', () => (
      <ClaimVote
        prompt={<>Felix says <b>4 children</b> chose the dolphin. Is he correct?</>}
        visual={<ScaledGraph title="Favourite sea animals" icon="smiley" per={5} rows={[{ label: 'dolphin', n: 20 }, { label: 'whale', n: 15 }]} unit="children" />}
        claims={[
          { who: 'jessie', text: 'No. Each picture stands for 5. 4 × 5 = 20 children.', right: true },
          { who: 'ravi', text: 'Yes. There are 4 pictures.', right: false },
        ]}
        why="Felix counted the pictures but forgot the key. Each picture stands for 5 children, so 4 pictures stand for 20."
      />
    )),
  ]),
  section(C13, 'learnt', 'Picture graphs with a key, and tally charts: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B pp. 100–101', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Read the key, then count.' }}
        cards={[
          { head: 'the key', body: 'one picture can stand for 2, 5 or 10 things', visual: <Sprite name="smiley" size={3} /> },
          { head: 'tally marks', body: 'count in fives', visual: <TallyChart title="" rows={[{ label: 'eight', n: 8 }]} /> },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 101 · review', () => <AskAbout tag="review" scene="park" visual={<ScaledGraph title="Stamps collected" icon="stamp" per={10} rows={[{ label: 'Nora', n: 40 }, { label: 'Owen', n: 25 }, { label: 'Yuna', n: 60 }]} unit="stamps" />} qs={[q('How many stamps did Yuna collect?', [6, 60, 16], 60), q('How many did Owen collect?', [25, 20, 30], 25), q('Who collected 15 more than Owen?', ['Nora', 'Yuna'], 'Nora')]} />),
  ]),
]

const c13Tries: Deck[] = [
  letsTry(C13, 1, 'making', '95', 'Read and make picture graphs', { scene: 'sea', sprites: ['whale'] },
    [s('a', 'Let’s Try 1', 'TB 2B p. 95', () => <AskAbout tag="picture graph" scene="sea" visual={<ScaledGraph title="Sea animals in our mural" icon="octopus" per={2} rows={[{ label: 'octopus', n: 5, icon: 'octopus' }, { label: 'dolphin', n: 8, icon: 'dolphin' }, { label: 'whale', n: 11, icon: 'whale' }]} unit="animals" />} qs={[q('How many octopuses are there?', [5, 3, 10], 5), q('How many whales are there?', [11, 6, 22], 11), q('How many fewer octopuses than dolphins?', [3, 13, 2], 3)]} />)],
    [s('m1', 'Each picture stands for 10', 'more', () => <AskAbout tag="picture graph" scene="garden" visual={<ScaledGraph title="Acorns collected" icon="acorn" per={10} rows={[{ label: 'Monday', n: 30 }, { label: 'Tuesday', n: 55 }]} unit="acorns" />} qs={[q('How many acorns were collected on Tuesday?', [55, 5, 50], 55)]} />)]),
  letsTry(C13, 2, 'tally', '97', 'Tally charts', { scene: 'park', sprites: ['parrot'] },
    [s('a', 'Let’s Try 2', 'TB 2B p. 97', () => <TallyCount seen={['plum', 'starfruit', 'plum', 'acorn', 'plum', 'starfruit', 'acorn', 'plum', 'starfruit', 'plum', 'acorn', 'starfruit'] as SpriteName[]} kinds={[{ sprite: 'plum', label: 'plums' }, { sprite: 'starfruit', label: 'starfruits' }, { sprite: 'acorn', label: 'acorns' }]} noun="item" />)],
    [s('m1', 'Read the tallies', 'more', () => <AskAbout tag="tally chart" scene="park" visual={<TallyChart title="Goals scored" rows={[{ label: 'Red team', n: 13 }, { label: 'Blue team', n: 8 }]} />} qs={[q('How many more goals did Red score?', [5, 21, 3], 5)]} />)]),
]

// ===========================================================================
// Chapter 14: Shapes
// ===========================================================================

const R = '#ff5a4f'
const B = '#4f8cff'
const Y = '#ffd23f'
const G = '#4fd18b'
const sq = (colour: string, size = 2.6, rot = 0): PItem => ({ kind: 'square', colour, size, rot })
const tri = (colour: string, size = 2.6, rot = 0): PItem => ({ kind: 'triangle', colour, size, rot })
const cir = (colour: string, size = 2.6): PItem => ({ kind: 'circle', colour, size })
const half = (colour: string, rot = 0): PItem => ({ kind: 'half', colour, size: 2.6, rot })
const rect = (colour: string, rot = 0): PItem => ({ kind: 'rectangle', colour, size: 2.6, rot })

const solidRow = (kinds: (SolidKind | '?')[], size = 3.6, gap?: string) => (
  <div className="lx-solids" style={gap ? { gap } : undefined}>
    {kinds.map((k, i) =>
      k === '?' ? (
        <div key={i} className="lx-pattern-q">?</div>
      ) : (
        <Solid key={i} kind={k} colour={{ cube: '#ff9a2e', cuboid: '#4f8cff', cone: '#ffd23f', cylinder: '#4fd18b', sphere: '#ff7aa8' }[k]} size={size * 1.6} />
      ),
    )}
  </div>
)

const c14: Deck[] = [
  section(C14, 'opener', 'Shapes in a mural and solids at the toy fair: what patterns can you see?', { scene: 'toyshop', sprites: ['dice', 'drum'] }, [
    s('fair', 'Shapes everywhere', 'TB 2B pp. 102–103', () => (
      <Story
        scene="toyshop"
        cast={[{ who: 'jessie', x: 16 }, { who: 'ravi', x: 78, flip: true }]}
        lines={[
          { who: 'jessie', text: 'The mural has a *pattern*: square, triangle, square, triangle …', show: row(<>{(['square', 'triangle', 'square', 'triangle', 'square'] as const).map((k, i) => <ShapeSvg key={i} kind={k} colour={i % 2 ? B : R} size={2.4} />)}</>) },
          { who: 'ravi', text: 'The dice is a *cube*. The drum is a *cylinder*.', show: row(<><Sprite name="dice" size={4} />{solidRow(['cube'], 4)}<Sprite name="drum" size={4} />{solidRow(['cylinder'], 4)}</>) },
          { who: 'jessie', text: 'What other shapes and patterns can you find?', show: solidRow(['cuboid', 'cone', 'sphere', 'cylinder'], 3) },
        ]}
      />
    )),
  ], 10),
  section(C14, 'patterns', 'Patterns repeat. They can change by shape, size, colour or the way a shape turns.', { scene: 'paper', sprites: ['star'] }, [
    s('shape', 'Shape and colour', 'TB 2B pp. 104–106', () => <PatternNext items={[
      { seq: [sq(R), tri(B), sq(R), tri(B), sq(R)], choices: [tri(B), sq(R), cir(B)], answer: 0, rule: 'square, triangle, again and again' },
      { seq: [cir(Y), cir(G), cir(G), cir(Y), cir(G)], choices: [cir(Y), cir(G), sq(G)], answer: 1, rule: 'yellow, green, green, then repeat' },
      { seq: [tri(R), sq(Y), cir(B), tri(R), sq(Y)], choices: [tri(R), cir(B), sq(Y)], answer: 1, rule: 'triangle, square, circle, then repeat' },
    ]} />),
    s('size', 'Size', 'TB 2B p. 107', () => <PatternNext items={[
      { seq: [sq(B, 1.6), sq(B, 2.8), sq(B, 1.6), sq(B, 2.8), sq(B, 1.6)], choices: [sq(B, 1.6), sq(B, 2.8), tri(B, 2.8)], answer: 1, rule: 'small, big, small, big …' },
      { seq: [cir(R, 1.4), cir(R, 2.2), cir(R, 3), cir(R, 1.4), cir(R, 2.2)], choices: [cir(R, 1.4), cir(R, 2.2), cir(R, 3)], answer: 2, rule: 'small, medium, big, then repeat' },
    ]} />),
    s('turn', 'Turning', 'TB 2B pp. 108–109', () => <PatternNext items={[
      { seq: [half(Y, 0), half(Y, 180), half(Y, 0), half(Y, 180), half(Y, 0)], choices: [half(Y, 0), half(Y, 180), half(Y, 90)], answer: 1, rule: 'the shape turns upside down each time' },
      { seq: [tri(G, 2.6, 0), tri(G, 2.6, 90), tri(G, 2.6, 180), tri(G, 2.6, 270), tri(G, 2.6, 0)], choices: [tri(G, 2.6, 90), tri(G, 2.6, 180), tri(G, 2.6, 0)], answer: 0, rule: 'the triangle makes a quarter turn each time' },
    ]} />),
    s('mixed', 'Two things change', 'TB 2B p. 110', () => <PatternNext items={[
      { seq: [rect(R), rect(B, 90), rect(R), rect(B, 90), rect(R)], choices: [rect(B, 90), rect(R, 90), rect(B)], answer: 0, rule: 'colour and turn both change' },
      { seq: [sq(Y, 1.6), tri(Y, 2.8), sq(Y, 1.6), tri(Y, 2.8), sq(Y, 1.6)], choices: [tri(Y, 1.6), tri(Y, 2.8), sq(Y, 2.8)], answer: 1, rule: 'small square, big triangle, again' },
    ]} />),
  ]),
  section(C14, 'solids', 'Cube, cuboid, cylinder, cone and sphere: 3-D shapes all around us.', { scene: 'toyshop', sprites: ['dice', 'drum'] }, [
    s('names', 'Five 3-D shapes', 'TB 2B p. 111', () => (
      <Teach
        title="3-D shapes"
        scene="sky"
        guide={{ who: 'bolt', text: '3-D shapes are solid. You can hold them!' }}
        cards={[
          { head: 'cube', body: 'like a dice', visual: solidRow(['cube'], 4) },
          { head: 'cuboid', body: 'like a locker', visual: solidRow(['cuboid'], 4) },
          { head: 'cylinder', body: 'like a drum', visual: solidRow(['cylinder'], 4) },
          { head: 'cone', body: 'like a traffic cone', visual: solidRow(['cone'], 4) },
          { head: 'sphere', body: 'like a ping-pong ball', visual: solidRow(['sphere'], 4) },
        ]}
      />
    )),
    s('match', 'What shape is it?', 'TB 2B p. 112', () => <SolidAsk items={[{ kind: 'cube', ask: 'name', object: 'dice' }, { kind: 'cylinder', ask: 'name', object: 'drum' }, { kind: 'sphere', ask: 'name', object: 'pingpong' }, { kind: 'cuboid', ask: 'name', object: 'locker' }]} />),
    s('name', 'Name the shape', 'TB 2B p. 113', () => <SolidAsk items={[{ kind: 'cone', ask: 'name', colour: Y }, { kind: 'cuboid', ask: 'name', colour: B }, { kind: 'sphere', ask: 'name', colour: '#ff7aa8' }, { kind: 'cube', ask: 'name', colour: '#ff9a2e' }]} />),
  ]),
  section(C14, 'know', 'Flat faces and curved faces: which shapes roll, stack or slide?', { scene: 'toyshop', sprites: ['dice'] }, [
    s('faces', 'Flat and curved', 'TB 2B p. 114', () => (
      <Teach
        title="Flat faces and curved faces"
        scene="sky"
        guide={{ who: 'pip', text: 'Run your finger over the faces!' }}
        cards={[
          { head: 'only flat', body: 'a cube and a cuboid have only flat faces', visual: solidRow(['cube', 'cuboid'], 3.4) },
          { head: 'flat and curved', body: 'a cylinder and a cone have both', visual: solidRow(['cylinder', 'cone'], 3.4) },
          { head: 'only curved', body: 'a sphere has one curved face', visual: solidRow(['sphere'], 3.4) },
        ]}
      />
    )),
    s('roll', 'Roll, stack or slide?', 'TB 2B p. 115', () => <AskAbout tag="3-D shapes" scene="toyshop" visual={solidRow(['cube', 'cylinder', 'sphere', 'cone'], 3.6)} qs={[q('Which shape can roll but cannot stack?', ['sphere', 'cube', 'cuboid'], 'sphere'), q('Which shape can stack but cannot roll?', ['cube', 'sphere', 'cylinder'], 'cube'), q('Which shape can roll and stack?', ['cylinder', 'sphere', 'cube'], 'cylinder')]} />, ['A curved face lets a shape roll. Flat faces let it stack and slide.']),
    s('count', 'How many faces?', 'TB 2B p. 116', () => <SolidAsk items={[{ kind: 'cube', ask: 'flat' }, { kind: 'cylinder', ask: 'flat' }, { kind: 'cylinder', ask: 'curved' }, { kind: 'cone', ask: 'flat' }, { kind: 'cuboid', ask: 'flat' }]} />),
  ]),
  section(C14, 'build', 'Build a figure: how many of each 3-D shape did we use?', { scene: 'toyshop', sprites: ['rocket'] }, [
    s('rocket', 'Build a rocket', 'TB 2B p. 117', () => <AskAbout tag="building figures" scene="toyshop" intro="Kai built a rocket from 3-D shapes." visual={<div className="lx-figure">{solidRow(['cone'], 3.4)}{solidRow(['cylinder'], 3.4)}{solidRow(['cylinder'], 3.4)}{solidRow(['cube', 'cuboid', 'cube'], 3.4, '0')}</div>} qs={[q('How many cylinders did he use?', [1, 2, 3], 2), q('How many cones?', [0, 1, 2], 1), q('How many cubes?', [1, 2, 3], 2), q('How many shapes altogether?', [5, 6, 7], 6)]} />),
    s('tower', 'Build a tower', 'TB 2B p. 117', () => <AskAbout tag="building figures" scene="toyshop" intro="Hana stacked shapes to make a tower." visual={<div className="lx-figure">{solidRow(['sphere'], 3.4)}{solidRow(['cube'], 3.4)}{solidRow(['cuboid'], 3.4)}{solidRow(['cuboid'], 3.4)}</div>} qs={[q('Which shape is at the top?', ['sphere', 'cone', 'cube'], 'sphere'), q('How many cuboids are there?', [1, 2, 3], 2), q('Could the sphere go at the bottom?', ['yes, it stacks well', 'no, it would roll'], 'no, it would roll')]} />),
  ]),
  section(C14, 'solidpat', 'Patterns with 3-D shapes: what comes next?', { scene: 'toyshop', sprites: ['dice'] }, [
    s('next', 'What comes next?', 'TB 2B p. 118', () => <AskAbout tag="patterns" scene="toyshop" visual={(qi) => [solidRow(['cube', 'sphere', 'cube', 'sphere', 'cube', '?'], 3), solidRow(['cone', 'cylinder', 'cylinder', 'cone', 'cylinder', '?'], 3), solidRow(['cuboid', 'cube', 'sphere', 'cuboid', 'cube', '?'], 3)][Math.min(qi, 2)]} qs={[q('What comes next?', ['sphere', 'cube', 'cone'], 'sphere'), q('What comes next?', ['cone', 'cylinder', 'cube'], 'cylinder'), q('What comes next?', ['cuboid', 'cube', 'sphere'], 'sphere')]} />),
  ]),
  section(C14, 'around', '3-D shapes around us: at home, in the park, at the playground.', { scene: 'park', sprites: ['drum'] }, [
    s('around', 'Find the shapes', 'TB 2B p. 119', () => (
      <Teach
        title="3-D shapes around us"
        scene="park"
        guide={{ who: 'jessie', text: 'What shapes can you see at the playground?' }}
        cards={[
          { head: 'cylinder', body: 'a lantern, a drum', visual: row(<><Sprite name="lantern" size={2.6} /><Sprite name="drum" size={2.6} /></>) },
          { head: 'cuboid', body: 'a locker, a book', visual: <Sprite name="locker" size={2.6} /> },
          { head: 'sphere', body: 'a ping-pong ball', visual: <Sprite name="pingpong" size={2.6} /> },
        ]}
      />
    )),
    s('street', 'Shapes in the street', 'TB 2B p. 119', () => (
      <AskAbout
        tag="mathematics around us"
        scene="park"
        intro="A street corner is full of 3-D shapes once you look for them."
        visual={
          <Snap title="Mango Road at Fig Street" caption="Shophouses, a traffic-light box, a lamp post, windows and a ladder." width={32}>
            <svg viewBox="0 0 160 100" style={{ width: '100%', display: 'block' }}>
              {STREET_ART}
            </svg>
          </Snap>
        }
        qs={[
          q('The traffic-light box is shaped like a …', ['cuboid', 'cylinder', 'sphere'], 'cuboid'),
          q('The lamp post is shaped like a …', ['cylinder', 'cuboid', 'cone'], 'cylinder'),
          q('How many faces does a cuboid have?', [6, 4, 8], 6),
          q('Which shape rolls: the post or the box?', ['the post', 'the box'], 'the post'),
          q('A window is a flat rectangle. Is a rectangle 2-D or 3-D?', ['2-D', '3-D'], '2-D'),
        ]}
      />
    )),
    s('shop', 'Shapes on the shop shelf', 'TB 2B p. 119', () => (
      <AskAbout
        tag="mathematics around us"
        scene="market"
        intro="Packaging is where cuboids, cylinders and cones really live."
        visual={
          <Snap title="Nutmeg Mini-Mart" kicker="the packaging aisle" caption="Which shape is each package?" width={26}>
            <div style={{ padding: '0.7em', background: '#fff' }}>
              <ShelfRow>
                <ShelfLabel item="Biscuit tin" size="round tin, 400 g" price="$4.80" unit="a cylinder" />
                <ShelfLabel item="Cereal box" size="box, 500 g" price="$5.20" unit="a cuboid" />
                <ShelfLabel item="Ice cream cone" size="pack of 6" price="$3.60" unit="a cone" />
              </ShelfRow>
            </div>
          </Snap>
        }
        qs={[
          q('The biscuit tin is a …', ['cylinder', 'cuboid', 'cone'], 'cylinder'),
          q('The cereal box is a …', ['cuboid', 'cylinder', 'sphere'], 'cuboid'),
          q('Which of the three can be stacked most easily?', ['the cereal box', 'the ice cream cone', 'none of them'], 'the cereal box'),
          q('How many flat faces does the biscuit tin have?', [2, 1, 6], 2),
          q('Which shape has a point at one end?', ['the cone', 'the cylinder', 'the cuboid'], 'the cone'),
        ]}
      />
    ), ['Bring in real packaging and sort it into cuboids, cylinders, cones and spheres.']),
  ]),
  section(C14, 'think', 'Which shape does not belong? Can a cone stack?', { scene: 'class', sprites: ['jessie', 'ravi'] }, [
    s('odd', 'Which does not belong?', 'TB 2B p. 120', () => (
      <ClaimVote
        prompt={<>Which shape does not belong: <b>cube, cuboid, sphere</b>?</>}
        visual={solidRow(['cube', 'cuboid', 'sphere'], 3.6)}
        claims={[
          { who: 'jessie', text: 'The sphere. It has a curved face; the others have only flat faces.', right: true },
          { who: 'ravi', text: 'The cube. It is the smallest.', right: false },
        ]}
        why="Size does not change the shape. The sphere is the odd one out: it has a curved face, but the cube and the cuboid have only flat faces."
      />
    )),
    s('cone', 'Can a cone stack?', 'TB 2B p. 121', () => (
      <ClaimVote
        prompt={<>Can we stack a cube on the <b>point</b> of a cone?</>}
        visual={solidRow(['cone', 'cube'], 3.6)}
        claims={[
          { who: 'jessie', text: 'No. The point is too small, so the cube falls off.', right: true },
          { who: 'ravi', text: 'Yes. Any shape can stack on any other shape.', right: false },
        ]}
        why="A cone has a point at the top, so nothing can stack on it. A cone can sit at the very top of a stack."
      />
    )),
  ]),
  section(C14, 'learnt', 'Patterns with shapes and 3-D shapes: a summary and a quick review.', { scene: 'space', sprites: ['trophy', 'heart'] }, [
    s('learnt', 'What Have I Learnt?', 'TB 2B pp. 122–123', () => (
      <Teach
        title="What have I learnt?"
        scene="sky"
        guide={{ who: 'bolt', text: 'Look for what repeats!' }}
        cards={[
          { head: 'patterns', body: 'shape, size, colour and turning can repeat', visual: row(<><Sprite name="star" size={2} /><Sprite name="heart" size={2} /><Sprite name="star" size={2} /></>) },
          { head: '3-D shapes', body: 'cube, cuboid, cylinder, cone, sphere', visual: solidRow(['cube', 'cylinder', 'sphere'], 2.6) },
          { head: 'faces', body: 'flat faces stack; curved faces roll', visual: solidRow(['cone'], 2.6) },
        ]}
      />
    )),
    s('review', 'Review', 'TB 2B p. 123 · review', () => <SolidAsk items={[{ kind: 'cylinder', ask: 'name' }, { kind: 'sphere', ask: 'curved' }, { kind: 'cuboid', ask: 'flat' }]} />),
  ]),
]

const c14Tries: Deck[] = [
  letsTry(C14, 1, 'patterns', '110', 'What comes next?', { scene: 'paper', sprites: ['star'] },
    [s('a', 'Let’s Try 1', 'TB 2B p. 110', () => <PatternNext items={[
      { seq: [cir(B), cir(B), tri(R), cir(B), cir(B)], choices: [cir(B), tri(R), sq(R)], answer: 1, rule: 'circle, circle, triangle, then repeat' },
      { seq: [sq(G, 1.6), sq(G, 2.2), sq(G, 2.8), sq(G, 1.6), sq(G, 2.2)], choices: [sq(G, 1.6), sq(G, 2.8), sq(G, 2.2)], answer: 1, rule: 'the squares grow, then start again' },
    ]} />)],
    [s('m1', 'Turning', 'more', () => <PatternNext items={[{ seq: [half(R, 0), half(R, 90), half(R, 180), half(R, 270), half(R, 0)], choices: [half(R, 90), half(R, 0), half(R, 180)], answer: 0, rule: 'a quarter turn each time' }]} />)]),
  letsTry(C14, 2, 'solids', '113', 'Name the 3-D shapes', { scene: 'toyshop', sprites: ['dice'] },
    [s('a', 'Let’s Try 2', 'TB 2B p. 113', () => <SolidAsk items={[{ kind: 'sphere', ask: 'name', object: 'pingpong' }, { kind: 'cube', ask: 'name', object: 'dice' }, { kind: 'cylinder', ask: 'name', object: 'lantern' }]} />)],
    [s('m1', 'More shapes', 'more', () => <SolidAsk items={[{ kind: 'cone', ask: 'name' }, { kind: 'cuboid', ask: 'name' }]} />)]),
  letsTry(C14, 3, 'know', '116', 'Faces of 3-D shapes', { scene: 'toyshop', sprites: ['drum'] },
    [s('a', 'Let’s Try 3', 'TB 2B p. 116', () => <SolidAsk items={[{ kind: 'cuboid', ask: 'flat' }, { kind: 'cone', ask: 'curved' }, { kind: 'sphere', ask: 'flat' }]} />)],
    [s('m1', 'Roll or stack?', 'more', () => <AskAbout tag="3-D shapes" scene="toyshop" visual={solidRow(['cuboid', 'sphere'], 3.6)} qs={[q('Which one can roll?', ['cuboid', 'sphere'], 'sphere'), q('Which one stacks best?', ['cuboid', 'sphere'], 'cuboid')]} />)]),
]

const tools: Deck[] = [
  tool(C12, 'p2-beakers', 'Measuring beakers', 'Read and compare litres.', 'litres', 'kitchen', ['dolphin'], () => <AskAbout tag="litres" scene="kitchen" visual={row(<><MeasureJug litres={2} label="A" /><MeasureJug litres={4} label="B" colour={SOUP} /><MeasureJug litres={1} label="C" colour={SYRUP} /></>)} qs={[q('Which beaker has the most?', ['A', 'B', 'C'], 'B'), q('How much more is in B than in A?', ['2 ℓ', '6 ℓ', '3 ℓ'], '2 ℓ'), q('How much in all three?', ['7 ℓ', '6 ℓ', '8 ℓ'], '7 ℓ')]} />),
  tool(C13, 'p2-tally', 'Tally counter', 'Tap each animal once to tally it.', 'tally', 'park', ['owl'], () => <TallyCount seen={['owl', 'parrot', 'owl', 'butterfly', 'owl', 'parrot', 'butterfly', 'owl', 'parrot', 'owl', 'butterfly', 'owl'] as SpriteName[]} kinds={[{ sprite: 'owl', label: 'owls' }, { sprite: 'parrot', label: 'parrots' }, { sprite: 'butterfly', label: 'butterflies' }]} noun="animal" />),
  tool(C14, 'p2-solids', '3-D shapes', 'Name the shapes and count their faces.', 'know', 'toyshop', ['dice'], () => <SolidAsk items={[{ kind: 'cube', ask: 'name' }, { kind: 'cone', ask: 'name' }, { kind: 'cylinder', ask: 'flat' }, { kind: 'sphere', ask: 'curved' }]} />),
]

export const P2_DECKS_B2: Deck[] = [...c12, ...c12Tries, ...c13, ...c13Tries, ...c14, ...c14Tries, ...tools]
