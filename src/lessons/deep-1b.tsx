import type { SlideDef } from './decks'
import { Cap, Eq, Row, exReal, exWhy, tw } from './teach'
import { Arr, Bond, Groups, NLine, PV, Ruler, Vert, Word } from './teach-vis'
import { CashRow } from './b1b'
import { Sprite } from './pixel'

const BLUE = '#3d7be0'

/** "Why it works", "Where we see it" and "Two ways" slides for Textbook 1B, by section deck. */
export const DEEP_1B: Record<string, SlideDef[]> = {
  'tb1b-c10-add': [
    exWhy('add-why', 'Why we add the ones first', [
      ['Add the tens first instead: 3 tens + 2 tens = 5 tens. So far so good.', <PV key="a" heads={['Tens', 'Ones']} digits={[5, '?']} hi={0} />],
      ['Now the ones: 7 ones. Nothing went wrong, and 57 is still right. So for *this* sum, either order works.', <Eq key="b">57</Eq>],
      ['But try 27 + 15. Tens first gives 3 tens. Then the ones give 12 — and now the tens answer has to change.', <Vert key="c" rows={['27', '15']} op="+" />],
      ['Starting with the ones means we know about the extra ten *before* we write the tens down. We never have to go back.', <Vert key="d" rows={['27', '15']} op="+" carry="1 " ans="42" />],
      ['So: ones first, because the ones are the ones that can overflow.', <Word key="e">ones first · they are the ones that spill</Word>],
    ], { notes: ['Children often ask why the order matters when it clearly does not for easy sums. This slide answers honestly: it does not matter yet, and it will in two minutes.'] }),
  ],
  'tb1b-c10-three': [
    tw('three-tw', 'Two ways to add 8 + 7 + 2', '8 + 7 + 2 = ?', ['Left to right', ['8 + 7 = 15.', '15 + 2 = 17.', 'Correct, but 8 + 7 is a hard step.'], <NLine from={0} to={20} jumps={[{ from: 8, to: 15, text: '+7' }, { from: 15, to: 17, text: '+2' }]} />], ['Make ten first', ['Spot 8 + 2 = 10.', '10 + 7 = 17.', 'Two easy steps.'], <Bond whole={10} a={8} b={2} />], 'Both give 17, so neither is wrong. Making ten first is easier and faster, which matters when you are working in your head — and the harder route is more likely to go wrong.', {
      notes: ['Make the point that the second method is not more correct, only less effort. Children should choose for a reason, not obey a rule.'],
    }),
  ],
  'tb1b-c10-subr': [
    tw('subr-tw', 'Two ways to do 60 − 34', '60 − 34 = ?', ['Rename and subtract', ['Not enough ones, so open a ten.', '5 tens 10 ones.', '10 − 4 = 6 and 5 − 3 = 2, so 26.'], <Vert rows={['60', '34']} op="−" over={['5', '10']} strike="xx" ans="26" />], ['Count on to find the gap', ['From 34 up to 40 is 6.', 'From 40 up to 60 is 20.', '6 + 20 = 26.'], <NLine from={30} to={60} every={5} jumps={[{ from: 34, to: 40, text: '+6' }, { from: 40, to: 60, text: '+20' }]} />], 'Both give 26. Counting on is lovely when the numbers are close or end in 0, and it needs no crossing out. The written method always works, so learn it properly — but having two routes means you can check yourself.', {
      notes: ['Children who can do both are far less frightened of renaming, because they have a second way to verify the answer. Use 60 − 34 and then 83 − 7 to show when each route is easier.'],
    }),
  ],
  'tb1b-c11-measure': [
    exReal('len-real', 'Who measures, and why', [
      ['A tailor measures cloth before cutting. Cut it wrong and the cloth is wasted.', <Ruler key="a" len={12} obj={9} label="cloth" colour="#ff8cb6" />],
      ['A shoe shop measures your foot, because a shoe one centimetre too small is unwearable.', <Sprite key="b" name="sock" size={5} />],
      ['Carpenters say "measure twice, cut once" — checking is cheaper than making it again.', <Word key="c">measure twice, cut once</Word>],
      ['Some things need great care and some do not: a shelf must fit to the centimetre, a skipping rope need not.', <Row key="d"><Cap>shelf: exact</Cap><Cap>rope: roughly</Cap></Row>],
      ['So before measuring, ask: *how carefully do I need to know this?*', <Word key="e" colour={BLUE}>how exact must it be?</Word>],
    ], { scene: 'market', notes: ['Deciding how precisely to measure is a real mathematical judgement and rarely taught. Give pairs of examples and let the class argue about which needs exactness.'], ask: ['Who in your family measures things?', 'Which of these must be exact?'] }),
  ],
  'tb1b-c12-stories': [
    exWhy('mul-why', 'Why turning the array works', [
      ['Here are 2 rows of 6. Count them: 12.', <Arr key="a" r={2} c={6} />],
      ['Now turn the same card a quarter turn. It is 6 rows of 2.', <Arr key="b" r={6} c={2} colour={BLUE} />],
      ['Not one dot was added or taken away, so the total *must* still be 12. 2 × 6 = 6 × 2.', <Eq key="c">2 × 6 = 6 × 2 = 12</Eq>],
      ['That is useful: 2 × 9 might be hard, but 9 × 2 is just double 9.', <Eq key="d" size={0.8}>2 × 9 = 9 × 2 = 18</Eq>],
      ['So when a multiplication looks hard, try turning it round first.', <Word key="e">stuck? turn it round</Word>],
    ], { notes: ['Give each child a rectangular array on card. Turning it themselves is what makes the fact obvious rather than memorised.'] }),
  ],
  'tb1b-c12-word': [
    exReal('mw-real', 'Where groups of things turn up', [
      ['Things are sold in packs: 6 eggs, 10 stickers, 4 bread rolls. The pack is the group.', <Groups key="a" g={3} each={6} sprite="egg" />],
      ['Legs come in groups: 4 on a dog, 8 on a spider, 2 on a bird. How many legs on 3 dogs?', <Groups key="b" g={3} each={4} sprite="dog" />],
      ['Seats come in rows: a bus, a cinema, the school hall. Rows of equal size are an array.', <Arr key="c" r={4} c={5} />],
      ['Money too: five 20¢ coins is 5 groups of 20¢.', <CashRow key="d" cs={[20, 20, 20, 20, 20]} />],
      ['Spotting the group is most of the work. Ask: *what is one of them, and how many are there?*', <Word key="e" colour={BLUE}>what is one group?</Word>],
    ], { scene: 'market', notes: ['Give the class a page of pictures and ask only for "one group is ___, and there are ___ of them". No answers yet. Identifying structure is the skill that makes word problems easy.'], ask: ['What is one group here?', 'How many groups are there?'] }),
  ],
  'tb1b-c13-word': [
    tw('dw-tw', 'Two ways to do 24 ÷ 4', '24 ÷ 4 = ?', ['Skip count in fours', ['4, 8, 12, 16, 20, 24.', 'Count how many numbers I said: 6.', 'So 24 ÷ 4 = 6.'], <NLine from={0} to={24} every={4} step={4} jumps={[{ from: 0, to: 12, text: '3 fours' }, { from: 12, to: 24, text: '3 more' }]} />], ['Use a multiplication fact', ['Ask: 4 times what makes 24?', 'I know 4 × 6 = 24.', 'So 24 ÷ 4 = 6.'], <Arr r={4} c={6} />], 'Skip counting always works and needs nothing memorised, but it is slow for big numbers. Once you know your tables, the multiplication route is instant. Learn the tables and you turn every division into a fact you already have.', {
      notes: ['This slide is an argument for learning tables, made from the inside. Time both methods for 48 ÷ 6 to make the point.'],
    }),
  ],
}
