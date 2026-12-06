import type { SlideDef } from './decks'
import { Cap, Col, Eq, Row, chk, ex, exReal, exWhy, rem, tw, wk, wo } from './teach'
import { Arr, B10, Bond, Dots, Frames, NLine, PV, PicGraph, Table, Things, Word } from './teach-vis'
import { ShapeSvg } from './shapes'
import { Sprite } from './pixel'

/**
 * Teaching slides for Textbook 1A.
 *
 * Each section is taught as a whole lesson, not a list of facts. The shape of
 * it, section by section:
 *
 *   Learn            the idea, built one beat at a time on a changing picture
 *   Why it works     the reason the rule is allowed to work, in Primary 1 words
 *   Where we see it  the same idea out in the world, so it is worth knowing
 *   Worked example   a question and every line of the thinking behind it
 *   Two ways         one question, two good methods, and when each is easier
 *   Watch out        the mistake this class really makes, beside the right way
 *   Remember         the words and the key ideas to keep
 *   Your turn        questions to try, ending with one that stretches
 *
 * Teacher notes (press N) carry what to say, what to ask, and what to watch
 * for; several slides also choose their own setting so a long stretch of
 * explaining does not happen in front of one backdrop.
 */

const RED = '#e8423f'
const BLUE = '#3d7be0'
const GREEN = '#2f8a42'
const YELLOW = '#ffb020'

export const TEACH_1A: Record<string, SlideDef[]> = {
  // ---------------------------------------------------------------- Ch 1: numbers 0 to 10
  'tb1a-c1-count': [
    ex(
      'count-how',
      'How to count',
      [
        ['We count to find out *how many*. Look at these apples. Before anyone counts: are there more than 5? Make a guess.', <Things key="a" n={7} sprite="apple" cols={7} />],
        ['Touch each apple *once* and say one number for each: 1, 2, 3, 4, 5, 6, 7. One touch, one word.', <Things key="b" n={7} sprite="apple" cols={7} />],
        ['Never skip an apple, and never count one twice. Sliding each apple away as you count it makes that impossible.', <Things key="c" n={7} sprite="apple" cols={7} />],
        ['The *last number* we say tells us how many there are. There are *7* apples. The other numbers were only on the way.', <Col key="d"><Things n={7} sprite="apple" cols={7} /><Eq>7</Eq></Col>],
        ['It does not matter where we start or how they are arranged. 7 apples in a ring are still 7. Try counting these from the other end.', <Row key="e"><Things n={7} sprite="apple" cols={4} /><Eq>7</Eq></Row>],
        ['So counting has three rules: *one word for each thing*, *no thing missed or counted twice*, and *the last word is the answer*.', <Word key="f">one each · none twice · last word counts</Word>],
      ],
      {
        notes: [
          'Counting is four separate skills at once: knowing the number words in order, matching one word to one object, knowing the last word answers "how many", and knowing the answer does not change when the things move. Most Primary 1 errors are one of the middle two, not the first.',
          'Demonstrate the error on purpose: count the 7 apples and deliberately say two numbers for one apple. Let the class catch you. Being the one to spot the mistake fixes it faster than being told.',
          'Finish by counting the same set backwards from 7. Children who can only count forwards are reciting, not counting.',
        ],
        ask: ['Before we count: more than five, or fewer?', 'Why does moving the apples as we count help?', 'If I start from the other end, will the answer change? Why not?'],
      }
    ),
    ex(
      'count-zero',
      'Numbers 0 to 10',
      [
        ['Every number has a *numeral* (the number we write) and a *word* (what we say).', <Table key="a" head={['numeral', 'word']} rows={[['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five']]} />],
        ['And the numbers 6 to 10. Say them with me, then say them without looking.', <Table key="b" head={['numeral', 'word']} rows={[['6', 'six'], ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten']]} />],
        ['When there is *nothing* to count, we say *zero* and write *0*. Zero is a real number: it is the answer to "how many" when the plate is empty.', <Col key="c"><div style={{ width: '8em', height: '5em', border: '0.15em dashed #8a93b0', borderRadius: '0.5em' }} /><Cap>an empty plate: 0 cupcakes</Cap></Col>],
        ['A *ten frame* shows numbers clearly. 5 fills the top row; 10 fills the whole frame.', <Col key="d"><Frames n={5} /><Frames n={10} /></Col>],
        ['8 is 5 and 3 more. We can *see* that at a glance, without counting one by one. That is the point of the frame.', <Frames key="e" n={8} />],
        ['Every number from 0 to 10 has its own look in the frame. Learn the look, and you stop needing to count.', <Row key="f"><Frames n={3} size={0.7} /><Frames n={6} size={0.7} /><Frames n={9} size={0.7} /></Row>],
      ],
      {
        notes: [
          'Flash a ten frame for two seconds, then hide it and ask how many. Two seconds is too fast to count, so the class is forced to see 5-and-some. This is called subitising, and it is what makes mental addition possible later.',
          'Zero is genuinely hard: it has no picture. Collect real zeros from the room — 0 elephants, 0 children standing on a desk — so that 0 is an answer and not just a symbol.',
        ],
        ask: ['How did you know it was 8 without counting?', 'Can you show me 7 in the frame two different ways?', 'What is something in this room there are zero of?'],
      }
    ),
    exReal('count-real', 'Where counting shows up', [
      ['Counting is how we check that nothing is missing. A teacher counts the class before leaving the museum.', <Things key="a" n={10} parts={[[1, 'pip'], [1, 'bolt'], [1, 'jessie'], [1, 'ravi'], [1, 'cat'], [1, 'dog'], [1, 'duck'], [1, 'chick'], [1, 'hen'], [1, 'rabbit']]} cols={10} />],
      ['At the market, the fruit seller counts out the mangoes you asked for, one into the bag at a time.', <Things key="b" n={6} sprite="mango" cols={6} />],
      ['Your fingers are the first counting tool anyone owns, and they go up to 10 — which is exactly why our numbers work in tens.', <Frames key="c" n={10} />],
      ['Some things we count without seeing them: claps, steps up the stairs, days until the holiday. Close your eyes and count 8 claps.', <Word key="d">claps · steps · days · sleeps</Word>],
      ['Counting things we cannot see or move is harder, because we cannot slide them away. We have to keep track in our head.', <Dots key="e" n={8} cols={8} colour={BLUE} />],
    ], { scene: 'market', notes: ['Counting sounds and actions (claps, jumps, drum beats) is the hardest kind, because the objects vanish. It is also the best preparation for counting on in addition.'], ask: ['Who counts things in their job?', 'What can you count without using your eyes?'] }),
    wk(
      'count-wk',
      'Count and write',
      'How many ducks are there? Write the numeral and the word.',
      [
        ['Count: 1, 2, 3, 4, 5, 6, 7, 8, 9', 'Touch each duck once, left to right, so none is missed.', <Things key="a" n={9} sprite="duck" cols={5} />],
        ['The last number said is 9.', 'The last word is the answer; 1 to 8 were only on the way.'],
        ['Numeral: 9     Word: nine', 'Every answer gets both: the one we write and the one we say.'],
      ],
      '9 ducks (nine)',
      <Things n={9} sprite="duck" cols={5} />,
      { notes: ['Ask the class to re-count from the right-hand end as a check. Getting 9 twice from two directions is a proof a six-year-old can own.'] }
    ),
    wk('count-wk2', 'Count two kinds at once', 'How many cats are there? How many dogs? How many animals altogether?', [
      ['Cats first: 1, 2, 3, 4. Ignore the dogs completely while counting cats.', 'Counting a mixed set means counting one kind at a time.', <Things key="a" parts={[[4, 'cat'], [3, 'dog']]} cols={7} />],
      ['Now the dogs: 1, 2, 3.', 'Start again at 1 for the new question.'],
      ['Altogether: count every animal: 1, 2, 3, 4, 5, 6, 7.', 'For "altogether", nothing is ignored.'],
    ], '4 cats, 3 dogs, 7 animals altogether', <Things parts={[[4, 'cat'], [3, 'dog']]} cols={7} />, {
      notes: ['This slide is where children learn that the question decides what gets counted. Many will count all 7 for the cats because the dogs are in front of them.'],
      ask: ['Which animals did you leave out, and why?', 'Are there more cats or more dogs?'],
    }),
    wo(
      'count-wo',
      'Count each thing once',
      ['1, 2, 3, 4, 5, 6 … counted one star twice: 6', <Things key="w" n={5} sprite="star" cols={5} />],
      ['1, 2, 3, 4, 5: touch and move each star once', <Things key="r" n={5} sprite="star" cols={5} />],
      'If we count a thing twice, or skip one, we get the wrong number. Point to or move each thing as you count it, and keep a finger on where you have got to.',
      { notes: ['Scattered arrangements cause double counting; rows almost never do. Give the class deliberately scattered counters and let them discover that lining them up first is a strategy, not cheating.'] }
    ),
    rem('count-rem', 'Counting to 10', [
      ['Count once', 'Say one number for each thing. Do not skip any or count any twice.'],
      ['The last number', 'The last number you say tells you how many.'],
      ['Zero', '0 means none. There is nothing to count.', <Eq key="z">0</Eq>],
      ['The frame', '5 fills a row, 10 fills the frame, 8 is 5 and 3.', <Frames key="f" n={8} size={0.8} />],
    ]),
    chk('count-chk', [
      ['How many fish?', '6', 'Count 1, 2, 3, 4, 5, 6. The last number is 6.', <Things key="a" n={6} sprite="fish" cols={6} />],
      ['Write 8 in words.', 'eight', undefined, <Eq key="b">8</Eq>],
      ['How many counters are in the ten frame?', '7', '5 in the top row and 2 more: 7.', <Frames key="c" n={7} />],
      ['How many cupcakes are on an empty plate?', '0 (zero)', 'There is nothing to count.'],
      ['I counted the same group twice and got 6, then 7. What must have gone wrong?', 'A thing was skipped or counted twice. One of the counts is wrong.', 'Counting the same set must always give the same answer.'],
    ]),
  ],
  'tb1a-c1-compare': [
    ex(
      'cmp-match',
      'Comparing by matching',
      [
        ['To compare two groups, *match them one to one*. We do not even need to count.', <Col key="a"><Things n={5} sprite="cupcake" cols={5} /><Things n={3} sprite="cup" cols={5} /></Col>],
        ['Each cupcake gets one cup. 2 cupcakes have no cup. So there are *more* cupcakes than cups.', <Col key="b"><Things n={5} sprite="cupcake" cols={5} /><Things n={3} sprite="cup" cols={5} /></Col>],
        ['There are *fewer* cups than cupcakes. 3 is *less than* 5. The same picture gives us both sentences.', <Row key="c"><Eq>3</Eq><Cap>is less than</Cap><Eq>5</Eq></Row>],
        ['When every thing has a partner and none is left over, the groups are *the same*. The numbers are *equal*.', <Col key="d"><Things n={4} sprite="cat" cols={4} /><Things n={4} sprite="ball" cols={4} /></Col>],
        ['The leftovers tell us *how many more*: 2 cupcakes without a cup means 2 more cupcakes than cups.', <Col key="e"><Dots n={5} cols={5} /><Dots n={3} cols={5} colour={BLUE} /></Col>],
      ],
      {
        notes: [
          'Matching comes before counting on purpose. A child who cannot yet count reliably to 10 can still say which row is longer, and matching is the picture that "how many more" will be built on all the way to bar models in Primary 5.',
          'Insist on both sentences every time: "more cupcakes than cups" and "fewer cups than cupcakes". Children who only ever say "more" cannot answer a question phrased with "fewer".',
        ],
        ask: ['Who has no partner?', 'Say it the other way round, using "fewer".', 'How many more cupcakes than cups?'],
      }
    ),
    ex('cmp-count', 'Comparing numbers', [
      ['We can also *count* both groups and compare the numbers themselves.', <Row key="a"><Col><Dots n={6} /><Cap>6</Cap></Col><Col><Dots n={4} colour={BLUE} /><Cap>4</Cap></Col></Row>],
      ['6 is *greater than* 4. The clue is in counting: 6 comes *after* 4.', <NLine key="b" from={0} to={10} marks={[{ v: 4, text: '4', colour: BLUE }, { v: 6, text: '6' }]} />],
      ['4 is *less than* 6, because 4 comes *before* 6. Later in the count means more.', <NLine key="c" from={0} to={10} marks={[{ v: 4, text: '4', colour: BLUE }, { v: 6, text: '6' }]} />],
      ['*1 more than* 6 is 7: the next number. *1 less than* 6 is 5: the number just before.', <NLine key="d" from={0} to={10} jumps={[{ from: 6, to: 7, text: '1 more' }, { from: 6, to: 5, text: '1 less' }]} />],
      ['So the number line is a *comparing machine*: further right is always greater, however the things are arranged.', <NLine key="e" from={0} to={10} every={1} />],
    ], {
      notes: ['The link "comes later when counting = is greater" is the single most useful idea in this section, and it is what lets children compare numbers they cannot picture as objects.'],
      ask: ['Which number comes later when we count?', 'What is 1 more than 9? What is 1 less than 1?'],
    }),
    exWhy('cmp-why', 'Why matching is fair', [
      ['Why can we trust matching? Because a partner is used *once*, by exactly one thing.', <Col key="a"><Dots n={4} cols={5} /><Dots n={4} cols={5} colour={BLUE} /></Col>],
      ['If nothing is left over on either side, the two groups must have the *same* number. There is nowhere for an extra to hide.', <Row key="b"><Eq>4 = 4</Eq></Row>],
      ['If something *is* left over, that side has more — and we can count the leftovers to say *how many* more.', <Col key="c"><Dots n={6} cols={6} /><Dots n={4} cols={6} colour={BLUE} /></Col>],
      ['This works even for groups too big to count: match shoes to children, and you know at once if someone is barefoot.', <Word key="d">no leftovers → equal</Word>],
    ], { notes: ['This is one-to-one correspondence stated plainly. It sounds obvious to an adult; to a six-year-old it is a genuine discovery that equality can be checked without numbers.'] }),
    wk('cmp-wk', 'Which is greater?', 'Nora has 8 stickers. Owen has 5 stickers. Who has more?', [
      ['Match them one to one.', '5 pairs, and Nora has 3 without partners.', <Col key="a"><Dots n={8} cols={8} /><Dots n={5} cols={8} colour={BLUE} /></Col>],
      ['8 is greater than 5.', '8 comes after 5 when we count, so it is the greater number.'],
      ['Nora has 3 more than Owen.', 'The leftovers answer "how many more".'],
    ], 'Nora has more stickers — 3 more.', undefined, {
      notes: ['Push past "who has more" to "how many more" every time. The second question is the one that becomes subtraction in the next chapter.'],
    }),
    wk('cmp-wk2', 'Make them equal', 'Hana has 7 marbles. Theo has 4. How many marbles must Hana give Theo so they have the same?', [
      ['Match them: Hana has 3 left over.', 'The gap between them is 3.', <Col key="a"><Dots n={7} cols={7} /><Dots n={4} cols={7} colour={BLUE} /></Col>],
      ['Giving 3 away makes Hana 4 — but Theo becomes 7. That is not equal!', 'Careful: giving moves marbles, it does not just remove them.'],
      ['Try giving 1: 6 and 5. Still not equal. Give 1 more: 5 and 6? No — give half the gap.', 'Each marble given closes the gap by *2*: one off Hana, one onto Theo.'],
      ['Half of 3 is not a whole number, so they can never be exactly equal. Hana can get as close as 6 and 5.', 'A good answer can be "it is impossible", with the reason.'],
    ], 'It cannot be done exactly: each marble moved changes the gap by 2, and the gap is 3 (an odd number). The closest is 6 and 5.', undefined, {
      notes: ['A deliberately hard, honest problem. Let the class try numbers and discover the gap moves in twos. Do not rush to tell them; the surprise is the lesson. Repeat with a gap of 4 so they see when it does work.'],
      ask: ['What happened to the gap when one marble moved?', 'When could this be done exactly?'],
    }),
    wo('cmp-wo', 'Bigger pictures are not more', ['3 elephants are more than 5 bees, because they are bigger.', <Col key="w"><Things n={3} sprite="elephant" cols={5} /><Things n={5} sprite="bee" cols={5} size={0.6} /></Col>], ['5 bees are more than 3 elephants: 5 is greater than 3.', <Col key="r"><Things n={3} sprite="elephant" cols={5} /><Things n={5} sprite="bee" cols={5} size={0.6} /></Col>], 'How many depends on the number of things, not how big they are or how much space they take up.', {
      notes: ['Then spread 4 counters far apart and bunch 6 close together, and ask again. Children who pass the elephant question often still fail the spacing question.'],
    }),
    rem('cmp-rem', 'Comparing', [
      ['more / greater than', 'The group with things left over has more. 7 is greater than 4.'],
      ['fewer / less than', 'The other group has fewer. 4 is less than 7.'],
      ['the same / equal', 'Every thing has a partner, none left over.'],
      ['1 more, 1 less', '1 more is the next number; 1 less is the number before.'],
      ['how many more', 'Count the leftovers after matching.'],
      ['size does not count', 'Three elephants are still only three.'],
    ]),
    chk('cmp-chk', [
      ['Which is greater, 9 or 6?', '9', '9 comes after 6 when we count.'],
      ['What is 1 more than 7?', '8'],
      ['What is 1 less than 4?', '3'],
      ['Are there more pears or more bananas?', 'more bananas', '6 bananas, 4 pears: 6 is greater than 4.', <Col key="d"><Things n={4} sprite="pear" cols={6} /><Things n={6} sprite="banana" cols={6} /></Col>],
      ['Mina has 5 shells and Kai has 8. How many more shells does Kai have?', '3 more', 'Match them; Kai has 3 left over.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 2: number bonds
  'tb1a-c2-bonds': [
    ex(
      'bond-what',
      'Parts and whole',
      [
        ['Here are 7 balloons: 4 red and 3 blue.', <Dots key="a" parts={[[4, RED], [3, BLUE]]} cols={7} />],
        ['The 7 balloons are the *whole*. The red ones and the blue ones are the *parts*.', <Dots key="b" parts={[[4, RED], [3, BLUE]]} cols={7} />],
        ['4 and 3 make 7. We show this with a *number bond*.', <Bond key="c" whole={7} a={4} b={3} />],
        ['The whole goes at the top. The two parts go below, joined to the whole.', <Bond key="d" whole={7} a={4} b={3} hi="whole" />],
        ['The parts can swap places: 3 and 4 also make 7. The picture is the same, just turned round.', <Row key="e"><Bond whole={7} a={4} b={3} size={0.8} /><Bond whole={7} a={3} b={4} size={0.8} /></Row>],
        ['The same 7 balloons can be split other ways: 5 and 2, 6 and 1. The whole stays 7; only the parts change.', <Col key="f" gap={0.4}><Dots parts={[[5, RED], [2, BLUE]]} cols={7} /><Dots parts={[[6, RED], [1, BLUE]]} cols={7} /></Col>],
      ],
      {
        notes: [
          'The number bond is the most important picture in the whole of Primary 1. Everything later — addition, subtraction, fact families, missing numbers, and eventually bar models — is this one picture.',
          'Keep the language exact and keep using it: whole, part, part. Children who say "the big number and the small numbers" will struggle when the parts are equal.',
          'Use real objects the class can physically split: a tower of 7 cubes broken in two is the bond.',
        ],
        ask: ['Which number is the whole? How do you know?', 'Can a part ever be bigger than the whole?', 'Show me another way to split these 7.'],
      }
    ),
    ex('bond-all', 'All the ways to make a number', [
      ['How many ways can we split 5 into two parts? Be organised: start with 5 and 0.', <Bond key="a" whole={5} a={5} b={0} />],
      ['Move one counter at a time: 4 and 1, 3 and 2, 2 and 3, 1 and 4, 0 and 5. Nothing is missed if we move in order.', <Col key="b" gap={0.4}><Dots parts={[[4, RED], [1, BLUE]]} /><Dots parts={[[3, RED], [2, BLUE]]} /><Dots parts={[[2, RED], [3, BLUE]]} /><Dots parts={[[1, RED], [4, BLUE]]} /></Col>],
      ['Notice the pattern: as one part goes *down* by 1, the other goes *up* by 1. That is why none is missed.', <Table key="c" head={['part', 'part']} rows={[[5, 0], [4, 1], [3, 2], [2, 3], [1, 4], [0, 5]]} />],
      ['Number bonds of *10* are the ones worth knowing by heart: 1 and 9, 2 and 8, 3 and 7, 4 and 6, 5 and 5.', <Table key="d" head={['part', 'part', 'whole']} rows={[[1, 9, 10], [2, 8, 10], [3, 7, 10], [4, 6, 10], [5, 5, 10]]} />],
      ['A ten frame shows bonds of 10 instantly: the filled squares and the empty squares always make 10.', <Col key="e"><Frames n={6} /><Cap>6 filled and 4 empty: 6 and 4 make 10</Cap></Col>],
      ['Because the empty squares are *always* the rest of 10, the frame answers "what goes with 6?" without any counting.', <Row key="f"><Frames n={3} size={0.7} /><Frames n={7} size={0.7} /></Row>],
    ], {
      notes: [
        'Working systematically (5-0, 4-1, 3-2 …) is a mathematical habit being taught here, not just a way to list bonds. Praise the organisation as loudly as the answers.',
        'Bonds of 10 must become automatic this year. Thirty seconds of ten-frame flashing every lesson beats one long drill.',
      ],
      ask: ['How do you know you have found them all?', 'What happens to the other part when this one grows by 1?', 'Which bond of 10 uses the same number twice?'],
    }),
    exReal('bond-real', 'Bonds all around the room', [
      ['An egg box holds 10. Some eggs are gone, some are left: that is a bond of 10 sitting on the kitchen shelf.', <Frames key="a" n={6} />],
      ['A packet of 6 buns shared between two plates: 4 and 2, or 3 and 3. The whole stays 6.', <Row key="b"><Things n={4} sprite="bun" cols={4} /><Things n={2} sprite="bun" cols={2} /></Row>],
      ['Your two hands make bonds of 10 all day: 7 fingers up, 3 folded down.', <Frames key="c" n={7} />],
      ['Ten pin bowling: 10 pins, some knocked down, some standing. Players work out the bond without noticing.', <Dots key="d" parts={[[4, RED], [6, '#c9cfe0']]} cols={10} />],
      ['Money works the same way: 10 cents can be 5 and 5, or 6 and 4.', <Things key="e" n={10} sprite="coin" cols={10} />],
    ], { scene: 'kitchen', notes: ['Set the class a hunt: find a bond of 10 somewhere in the room or in your bag before the next lesson. Reporting back makes the idea theirs.'], ask: ['Where else do things come in tens?'] }),
    wk('bond-wk', 'Find the missing part', '9 is made of 6 and what number?', [
      ['Draw the bond: 9 is the whole, 6 is one part.', 'Drawing it first turns a puzzle into a picture.', <Bond key="a" whole={9} a={6} b="?" hi="b" />],
      ['Count on from 6 to 9: 7, 8, 9. That is 3 more.', 'Or use counters: take 9, cover 6, and 3 are left.', <Dots key="b" parts={[[6, RED], [3, BLUE]]} cols={9} />],
      ['6 and 3 make 9.', 'Check it the other way: 3 and 6 make 9 too.'],
    ], 'The missing part is 3.', undefined, { notes: ['Three strategies appear here: count on, cover up, and recall. Ask which one each child used, and let them hear that more than one is allowed.'] }),
    tw('bond-tw', 'Two ways to find a missing part', '8 is made of 5 and what?', ['Count on from the part', ['Start at 5.', '6, 7, 8 — that is 3 counts.', 'The missing part is 3.'], <NLine from={0} to={10} jumps={[{ from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }]} />], ['Cover up the part', ['Lay out 8 counters.', 'Cover 5 of them with your hand.', 'Count what is still showing: 3.'], <Dots parts={[[5, '#c9cfe0'], [3, BLUE]]} cols={8} />], 'Counting on is quicker when the two numbers are close. Covering up is better when you want to *see* the answer, and it works for any numbers you can lay out.', {
      notes: ['Children who only ever count on get stuck when the gap is large; children who only ever lay out counters stay slow. Both methods, named and compared, is the goal.'],
    }),
    wo('bond-wo', 'The whole is the biggest number', ['Whole on top: 3, parts 5 and 8', <Bond key="w" whole={3} a={5} b={8} />], ['Whole on top: 8, parts 5 and 3', <Bond key="r" whole={8} a={5} b={3} />], 'The whole is made of both parts, so it is the biggest number in the bond. Each part is smaller than the whole (or equal to it, if the other part is 0).', {
      notes: ['Give the three numbers 4, 9, 5 on cards and ask which must go on top. The reasoning — "9 is the only one big enough to be made of the other two" — is the point.'],
    }),
    rem('bond-rem', 'Number bonds', [
      ['whole', 'All of the things together. It goes at the top.'],
      ['parts', 'The two groups that make the whole.'],
      ['bonds of 10', '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5', <Frames key="f" n={7} />],
      ['many bonds', 'One whole, lots of different pairs of parts.'],
    ]),
    chk('bond-chk', [
      ['8 is made of 5 and ?', '3', '5, then 6, 7, 8: 3 more.', <Bond key="a" whole={8} a={5} b="?" />],
      ['10 is made of 4 and ?', '6', 'A bond of 10.', <Frames key="b" n={4} />],
      ['What is the whole?', '7', '2 and 5 make 7.', <Bond key="c" whole="?" a={2} b={5} />],
      ['Write two ways to make 6.', 'For example 1 and 5, 2 and 4, 3 and 3', 'Any two parts that make 6.'],
      ['Both parts of a bond are the same number, and the whole is 8. What are the parts?', '4 and 4', 'A double: 4 and 4 make 8.'],
    ]),
  ],
  'tb1a-c2-stories': [
    ex(
      'add-what',
      'What adding means',
      [
        ['4 children are on the swing. 3 more come. How many now?', <Things key="a" parts={[[4, 'ravi'], [3, 'jessie']]} cols={7} />],
        ['We *put the two groups together*. That is *addition*.', <Dots key="b" parts={[[4, RED], [3, BLUE]]} cols={7} />],
        ['We write it as *4 + 3 = 7*. We say "4 plus 3 equals 7".', <Eq key="c">4 + 3 = 7</Eq>],
        ['*+* means add, or put together. *=* means "is the same as" — not "here comes the answer".', <Row key="d"><Word>+ plus</Word><Word colour={BLUE}>= equals</Word></Row>],
        ['The number bond shows the same thing: the parts 4 and 3 make the whole 7. A bond and a sum are two ways to write one idea.', <Bond key="e" whole={7} a={4} b={3} />],
        ['Adding does not only happen when more arrive. Two groups counted together is adding too: 4 boys and 3 girls is 7 children.', <Things key="f" parts={[[4, 'pip'], [3, 'bolt']]} cols={7} />],
      ],
      {
        notes: [
          'There are two different stories behind addition and children need both: *joining* (some more arrive) and *part-part-whole* (two groups counted together, nothing moves). Word problems in later years use the second far more often.',
          'Take "=" seriously now. Write 7 = 4 + 3 on the board and insist it is correct. Children who read "=" as "write the answer here" are the ones who later cannot solve 4 + ? = 7.',
        ],
        ask: ['What does the = sign mean?', 'Is 7 = 4 + 3 allowed? Why?', 'Tell me an adding story about this classroom.'],
      }
    ),
    ex('add-ways', 'Ways to add', [
      ['*Count all*: count every counter from 1 to 7. Safe, but slow.', <Dots key="a" parts={[[4, RED], [3, BLUE]]} cols={7} />],
      ['*Count on*: start at the bigger number and count on. 4 … 5, 6, 7. We never go back to 1.', <NLine key="b" from={0} to={10} jumps={[{ from: 4, to: 5 }, { from: 5, to: 6 }, { from: 6, to: 7 }]} marks={[{ v: 4, text: 'start' }]} />],
      ['Start with the *bigger* number: for 2 + 6, start at 6 and count on 2: 7, 8. Two jumps instead of six.', <NLine key="c" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} marks={[{ v: 6, text: 'start' }]} />],
      ['*Use a number bond* you already know: 5 and 4 make 9, so 5 + 4 = 9. No counting at all.', <Bond key="d" whole={9} a={5} b={4} />],
      ['Adding *0* changes nothing: 6 + 0 = 6. Nothing came, so nothing changed.', <Eq key="e">6 + 0 = 6</Eq>],
      ['The aim is to need counting *less*. Every bond you know by heart is a sum you never have to count out.', <Word key="f">count all → count on → just know</Word>],
    ], {
      notes: ['These three strategies are a developmental ladder: count all, count on, recall. Name where each child is and nudge them one rung, rather than demanding recall from everyone at once.'],
      ask: ['Which number should you start from, and why?', 'Which of these did you not need to count at all?'],
    }),
    exWhy('add-why', 'Why we may start with the bigger number', [
      ['Is 2 + 6 really the same as 6 + 2? Let us check with counters, not with a rule.', <Dots key="a" parts={[[2, RED], [6, BLUE]]} cols={8} />],
      ['Turn the whole row round. Now it reads 6 and 2 — but not one counter was added or taken away.', <Dots key="b" parts={[[6, BLUE], [2, RED]]} cols={8} />],
      ['Same counters, same whole: *2 + 6 = 6 + 2 = 8*. Swapping the parts cannot change the whole.', <Bond key="c" whole={8} a={6} b={2} />],
      ['That is why we are allowed to start from the bigger number. It is not a trick; it is the same sum.', <Row key="d"><Eq>2 + 6</Eq><Cap>=</Cap><Eq>6 + 2</Eq></Row>],
      ['Careful though: this works for adding, *not* for taking away. 8 − 2 and 2 − 8 are not the same at all.', <Word key="e" colour={RED}>adding can swap · taking away cannot</Word>],
    ], { notes: ['This is commutativity, demonstrated rather than asserted. The final beat matters: children over-apply the swap to subtraction constantly, so the limit must be taught at the same time as the rule.'] }),
    wk('add-wk', 'An addition story', 'There are 5 fish in a tank. Theo puts in 4 more fish. How many fish are in the tank now?', [
      ['5 fish, and 4 more are put in.', 'More arrive, so this is putting together: we add.', <Things key="a" parts={[[5, 'fish'], [4, 'fish']]} cols={9} />],
      ['5 + 4 = ?', 'Write the number sentence before working it out.'],
      ['Count on from 5: 6, 7, 8, 9.', 'Start at the bigger number and make 4 jumps.'],
      ['5 + 4 = 9', 'Check with the bond: 5 and 4 make 9.'],
    ], 'There are 9 fish in the tank now.', undefined, {
      notes: ['Insist on a full sentence as the answer, with the unit: "There are 9 fish." A bare 9 is not an answer to a question about fish.'],
    }),
    wk('add-wk2', 'A story with a missing part', 'Aisha had some shells. She found 3 more. Now she has 9. How many did she start with?', [
      ['The whole is 9 — that is what she has now.', 'Read carefully: 9 is the end, not the start.', <Bond key="a" whole={9} a="?" b={3} hi="a" />],
      ['One part is 3, the shells she found. The missing part is her starting number.', 'A missing *part*, not a missing whole.'],
      ['3 and what make 9? Count on from 3: 4, 5, 6, 7, 8, 9 — that is 6.', 'Or use the bond of 9: 3 and 6.'],
      ['She started with 6 shells.', 'Check it forwards: 6 + 3 = 9 ✓'],
    ], 'Aisha started with 6 shells.', undefined, {
      notes: [
        'This is a "missing start" problem, the hardest of the addition story types, and most of the class will try 9 + 3. The bond picture is what rescues them: ask "which number is the whole?" before anything else.',
        'Always check forwards. Putting the answer back into the story is how children learn to trust their own work.',
      ],
      ask: ['Which number is the whole? How do you know?', 'Why is the answer not 12?'],
    }),
    wo('add-wo', 'Count on from the next number', ['5 + 3: 5, 6, 7 … so 7', <NLine key="w" from={0} to={10} marks={[{ v: 7, text: '7?' }]} />], ['5 + 3: start at 5, then say 6, 7, 8 … so 8', <NLine key="r" from={0} to={10} jumps={[{ from: 5, to: 6 }, { from: 6, to: 7 }, { from: 7, to: 8 }]} />], 'When we count on, we count the *jumps*, not the starting number: 3 more numbers after 5. Say "five" silently, then count the jumps out loud.', {
      notes: ['This off-by-one error is nearly universal. The cure is physical: tap the start number once with a closed fist, then count the jumps on fingers.'],
    }),
    rem('add-rem', 'Addition', [
      ['add / plus', 'Putting groups together. Sign: +'],
      ['equals', '= means is the same as, both ways round.'],
      ['count on', 'Start at the bigger number and count the jumps.'],
      ['story to sentence', 'More come, put together, altogether: add.'],
      ['swap is allowed', '2 + 6 = 6 + 2'],
      ['missing part', 'Draw the bond and ask: what is the whole?'],
    ]),
    chk('add-chk', [
      ['3 + 4 = ?', '7', 'Start at 4 and count on 3: 5, 6, 7.'],
      ['6 + 2 = ?', '8'],
      ['Hana has 2 red beads and 7 blue beads. How many beads does she have altogether?', '9 beads', '2 + 7 = 9. Start at 7: 8, 9.'],
      ['0 + 8 = ?', '8', 'Adding 0 changes nothing.'],
      ['Faris had some stickers, got 2 more, and now has 10. How many did he have before?', '8 stickers', '10 is the whole. 2 and 8 make 10.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 3: subtraction
  'tb1a-c3-bonds': [
    ex('sbond-what', 'Taking a part away', [
      ['Here are 8 counters. This is the whole.', <Dots key="a" n={8} cols={8} />],
      ['If 3 are taken away, which part is left?', <Dots key="b" n={8} cols={8} cross={3} />],
      ['The bond shows it: 8 is made of 3 and 5. Take away 3, and 5 is left.', <Bond key="c" whole={8} a={3} b={5} hi="b" />],
      ['So subtraction is finding a *missing part*: we know the whole and one part.', <Bond key="d" whole={8} a={3} b="?" hi="b" />],
      ['That means every subtraction is a bond question in disguise. 8 − 3 asks "3 and what make 8?"', <Eq key="e">8 − 3 = 5</Eq>],
    ], {
      notes: ['Saying subtraction aloud as a bond question — "three and what make eight?" — converts a slow count-back into instant recall for children who know their bonds.'],
      ask: ['Which number is the whole here?', 'Say this subtraction as a bond question.'],
    }),
    exWhy('sbond-why', 'Why adding checks a subtraction', [
      ['Take 3 away from 8 and 5 is left. The 3 did not vanish — it is just somewhere else.', <Dots key="a" parts={[[3, '#c9cfe0'], [5, BLUE]]} cols={8} />],
      ['Put the 3 back, and we must get 8 again. We have returned to the whole.', <Dots key="b" parts={[[3, RED], [5, BLUE]]} cols={8} />],
      ['So *5 + 3 = 8* checks *8 − 3 = 5*. Adding undoes subtracting.', <Bond key="c" whole={8} a={3} b={5} />],
      ['This gives every child a way to mark their own work, without asking the teacher.', <Word key="d">answer + part = whole ✓</Word>],
    ], { notes: ['Inverse operations, introduced here and used for the rest of primary school. Make checking a routine from the first day of subtraction, not an extra step for the able.'] }),
    wk('sbond-wk', 'Use a bond to subtract', '10 − 4 = ?', [
      ['10 is the whole, 4 is a part.', 'Think: 4 and what make 10?', <Bond key="a" whole={10} a={4} b="?" />],
      ['4 and 6 make 10.', 'A bond of 10 — no counting needed.', <Frames key="b" n={10} cross={4} />],
      ['10 − 4 = 6', 'Check: 6 + 4 = 10 ✓'],
    ], '10 − 4 = 6'),
    wk('sbond-wk2', 'The whole is missing', 'Kai gave away 4 marbles and has 5 left. How many did he have at the start?', [
      ['Careful: 4 and 5 are both *parts*. The whole is what we want.', 'The marbles given away plus the marbles left is what he started with.', <Bond key="a" whole="?" a={4} b={5} hi="whole" />],
      ['Parts 4 and 5 make the whole: 4 + 5 = 9.', 'When the whole is missing, we *add*.'],
      ['He started with 9 marbles.', 'Check: 9 − 4 = 5 ✓'],
    ], 'Kai had 9 marbles at the start.', undefined, {
      notes: ['"Gave away" tempts the class into subtracting, so this is a deliberate trap. The bond decides: missing whole means add, missing part means subtract. Ask for the bond before any number work.'],
      ask: ['Which number is the whole? Is it in the question?', 'Why do we add in a story about giving away?'],
    }),
    rem('sbond-rem', 'Bonds help us subtract', [
      ['whole − part = part', '9 − 2 = 7, because 2 and 7 make 9.', <Bond key="b" whole={9} a={2} b={7} />],
      ['know your bonds', 'The bonds of numbers to 10 make subtracting quick.'],
      ['missing whole', 'Both parts known? Add them.'],
    ]),
    chk('sbond-chk', [
      ['7 − 3 = ?', '4', '3 and 4 make 7.', <Bond key="a" whole={7} a={3} b="?" />],
      ['10 − 8 = ?', '2', '8 and 2 make 10.'],
      ['9 − 5 = ?', '4'],
      ['A bond has parts 6 and 3. What is 9 − 6?', '3', 'Same three numbers, so the answer is the other part.'],
    ]),
  ],
  'tb1a-c3-stories': [
    ex(
      'sub-what',
      'What subtracting means',
      [
        ['There are 9 birds on a branch. 4 fly away. How many are left?', <Things key="a" n={9} sprite="duck" cols={9} />],
        ['We *take away* the 4 that fly away.', <Things key="b" n={9} sprite="duck" cols={9} cross={4} />],
        ['We write *9 − 4 = 5*. We say "9 minus 4 equals 5".', <Eq key="c">9 − 4 = 5</Eq>],
        ['*−* means subtract, take away, or minus.', <Word key="d" colour={RED}>− minus</Word>],
        ['Subtraction also *compares*: 7 boys and 4 girls. How many more boys? 7 − 4 = 3. Nobody went anywhere.', <Col key="e"><Dots n={7} cols={7} colour={BLUE} /><Dots n={4} cols={7} /></Col>],
        ['And it *finds the rest*: 10 sweets, 6 are red, so 4 are not red. Again, nothing was taken away.', <Dots key="f" parts={[[6, RED], [4, GREEN]]} cols={10} />],
      ],
      {
        notes: [
          'Three different stories all give one subtraction: taking away, comparing, and finding the missing part. Children taught only "take away" cannot see why 7 − 4 answers "how many more boys than girls", because nobody left.',
          'When a word problem appears, ask which of the three it is before asking for the answer.',
        ],
        ask: ['Did anything actually go away in this story?', 'Which kind of subtraction is this one?'],
      }
    ),
    ex('sub-ways', 'Ways to subtract', [
      ['*Take away* and count what is left. The first method everyone uses.', <Dots key="a" n={8} cols={8} cross={3} />],
      ['*Count back* on a number line: 8 − 3, start at 8 and jump back 3: 7, 6, 5.', <NLine key="b" from={0} to={10} jumps={[{ from: 8, to: 7 }, { from: 7, to: 6 }, { from: 6, to: 5 }]} />],
      ['*Count on* from the smaller number: 8 − 6, from 6 count on to 8: 7, 8. That is 2.', <NLine key="c" from={0} to={10} jumps={[{ from: 6, to: 7 }, { from: 7, to: 8 }]} />],
      ['Counting back is quick when we take away a *small* number. Counting on is quick when the numbers are *close*.', <Row key="d"><Eq>9 − 2</Eq><Eq>9 − 7</Eq></Row>],
      ['Look at the numbers *before* choosing. 9 − 7 counted back is 7 jumps; counted on it is 2.', <NLine key="e" from={0} to={10} jumps={[{ from: 7, to: 9, text: 'only 2' }]} />],
      ['Subtracting *0* leaves the number the same. Subtracting a number from *itself* leaves 0.', <Col key="f"><Eq>6 − 0 = 6</Eq><Eq>6 − 6 = 0</Eq></Col>],
    ], {
      notes: ['The skill being taught is *choosing*, not computing. Put 9 − 2 and 9 − 7 side by side and ask which method suits each, before any answers are given.'],
      ask: ['Which method would you pick for this one? Why?', 'When is counting back a bad idea?'],
    }),
    tw('sub-tw', 'Two ways to do 10 − 8', '10 − 8 = ?', ['Count back', ['Start at 10.', '9, 8, 7, 6, 5, 4, 3, 2 — eight jumps back.', 'Easy to lose count, but it works.'], <NLine from={0} to={10} jumps={[{ from: 10, to: 2, text: '8 jumps back' }]} />], ['Count on', ['Start at the smaller number, 8.', '9, 10 — only two jumps up.', 'The gap from 8 to 10 is 2.'], <NLine from={0} to={10} jumps={[{ from: 8, to: 10, text: '2 jumps' }]} />], 'When the two numbers are close together, counting *on* from the smaller one is much faster and much safer. Count back only when you are taking away a small amount.', {
      notes: ['The idea that subtraction can mean "find the gap" is doing a lot of work here, and it is what makes 1000 − 998 trivial in Primary 4. Plant it now.'],
    }),
    wk('sub-wk', 'A subtraction story', 'Faris had 10 crayons. He gave 3 to Yuna. How many crayons does he have left?', [
      ['10 crayons; 3 are given away.', 'Giving away: take away, so we subtract.', <Things key="a" n={10} sprite="crayon" cols={10} cross={3} />],
      ['10 − 3 = ?', 'Write the number sentence.'],
      ['Count back 3 from 10: 9, 8, 7.', 'Only 3 jumps, so counting back is the easy choice here.'],
      ['10 − 3 = 7', 'Check: 7 + 3 = 10 ✓'],
    ], 'Faris has 7 crayons left.'),
    wk('sub-wk2', 'A comparing story', 'Mina has 9 stickers. Theo has 5. How many fewer stickers does Theo have?', [
      ['Nobody gives anything away here — we are *comparing*.', 'Match them and look at the leftovers.', <Col key="a"><Dots n={9} cols={9} colour={BLUE} /><Dots n={5} cols={9} /></Col>],
      ['Mina has 4 stickers with no partner.', 'Those leftovers are the difference.'],
      ['9 − 5 = 4', 'Comparing is subtraction too.'],
      ['Theo has 4 fewer. Mina has 4 more. Both sentences describe the same gap.', 'One gap, two ways to say it.'],
    ], 'Theo has 4 fewer stickers than Mina.', undefined, {
      notes: ['Children often subtract the wrong way round in comparing problems. The matched picture makes the leftovers visible, and saying both sentences ("4 fewer" and "4 more") shows they are the same fact.'],
      ask: ['Did anyone lose a sticker in this story?', 'Say the answer again using "more" instead of "fewer".'],
    }),
    wo('sub-wo', 'The bigger number comes first', ['3 − 8 = 5', <Eq key="w">3 − 8</Eq>], ['8 − 3 = 5', <Eq key="r">8 − 3</Eq>], 'We take away from the whole, so the whole (the bigger number) comes first. We cannot take 8 away from 3 — there are not 8 things there to take.', {
      notes: ['Children copy the swap from addition. Demonstrate physically: put out 3 counters and ask a child to remove 8. The impossibility must be felt, not told.'],
    }),
    rem('sub-rem', 'Subtraction', [
      ['take away', 'Some go away, are eaten, given away, fly off: subtract.'],
      ['how many more / fewer', 'Comparing two groups: subtract.'],
      ['find the rest', '10 sweets, 6 red, so 4 not red: subtract.'],
      ['count back', 'Good for taking away a small number.'],
      ['count on', 'Good when the numbers are close.'],
      ['check', 'Add the answer back: 7 + 3 = 10.'],
    ]),
    chk('sub-chk', [
      ['9 − 3 = ?', '6', 'Count back 3 from 9: 8, 7, 6.'],
      ['10 − 9 = ?', '1', 'The numbers are close, so count on from 9 to 10: 1.'],
      ['Arjun has 6 pears and Zhiwei has 2. How many more pears does Arjun have?', '4 more', '6 − 2 = 4.', <Col key="c"><Things n={6} sprite="pear" cols={6} /><Things n={2} sprite="pear" cols={6} /></Col>],
      ['5 − 5 = ?', '0'],
      ['There are 8 cups. 5 are blue and the rest are red. How many are red?', '3 red', 'Finding the rest: 8 − 5 = 3.'],
    ]),
  ],
  'tb1a-c3-family': [
    ex('fam-what', 'A family of facts', [
      ['3, 5 and 8 belong together: 3 and 5 make 8.', <Bond key="a" whole={8} a={3} b={5} />],
      ['They give *two addition facts*: 3 + 5 = 8 and 5 + 3 = 8.', <Col key="b"><Eq>3 + 5 = 8</Eq><Eq>5 + 3 = 8</Eq></Col>],
      ['And *two subtraction facts*: 8 − 3 = 5 and 8 − 5 = 3.', <Col key="c"><Eq>8 − 3 = 5</Eq><Eq>8 − 5 = 3</Eq></Col>],
      ['These four facts are a *family of facts*. Know one, and you know all four.', <Table key="d" head={['+', '−']} rows={[['3 + 5 = 8', '8 − 3 = 5'], ['5 + 3 = 8', '8 − 5 = 3']]} />],
      ['Notice: in both subtractions the *whole comes first*. The whole can never sit after the minus sign.', <Bond key="e" whole={8} a={3} b={5} hi="whole" />],
      ['So we can *check* a subtraction by adding: 8 − 3 = 5, and 5 + 3 = 8. ✓', <Eq key="f">5 + 3 = 8 ✓</Eq>],
    ], {
      notes: [
        'Fact families turn 100 separate facts to memorise into 25 families. That is the real saving, and it is worth saying out loud to the class.',
        'Give three number cards (2, 6, 8) and ask for all four sentences. Children who produce 2 − 6 have not yet grasped which number is the whole.',
      ],
      ask: ['Which number is the whole? Where must it go in a subtraction?', 'How many facts do you get from three numbers?'],
    }),
    wk('fam-wk', 'Write the family', 'Write the family of facts for 2, 7 and 9.', [
      ['The whole is 9; the parts are 2 and 7.', 'The biggest number must be the whole.', <Bond key="a" whole={9} a={2} b={7} />],
      ['2 + 7 = 9 and 7 + 2 = 9', 'Two addition facts: the parts may swap.'],
      ['9 − 2 = 7 and 9 − 7 = 2', 'Two subtraction facts: always start with the whole.'],
    ], '2 + 7 = 9, 7 + 2 = 9, 9 − 2 = 7, 9 − 7 = 2'),
    wk('fam-wk2', 'Use the family you know', 'You know that 6 + 4 = 10. Use it to answer 10 − 6 without counting.', [
      ['6 + 4 = 10 tells us the whole is 10 and the parts are 6 and 4.', 'One fact gives us the whole family.', <Bond key="a" whole={10} a={6} b={4} />],
      ['10 − 6 takes one part away from the whole, so the answer is the *other part*.', 'No counting back needed.'],
      ['10 − 6 = 4', 'And 10 − 4 = 6 comes free.'],
    ], '10 − 6 = 4, straight from the fact 6 + 4 = 10.', undefined, {
      notes: ['This is derived fact reasoning — using a known fact instead of a procedure. It is the habit that separates fluent children from fast counters.'],
    }),
    wo('fam-wo', 'Subtraction starts with the whole', ['2 − 9 = 7', <Bond key="w" whole={9} a={2} b={7} />], ['9 − 2 = 7', <Bond key="r" whole={9} a={2} b={7} />], 'In a subtraction fact the whole comes first. Addition facts can swap the parts; subtraction facts cannot swap the whole and a part.'),
    rem('fam-rem', 'Family of facts', [
      ['three numbers', 'Two parts and a whole: 3, 5, 8.'],
      ['four facts', '3 + 5 = 8, 5 + 3 = 8, 8 − 3 = 5, 8 − 5 = 3'],
      ['whole first', 'In both subtractions the whole leads.'],
      ['check', 'Use addition to check subtraction.'],
    ]),
    chk('fam-chk', [
      ['4 + 6 = 10. What is 10 − 6?', '4', 'Same family: 4, 6 and 10.'],
      ['Which fact is not in the family of 3, 4 and 7? 3 + 4 = 7, 7 − 4 = 3, 4 − 3 = 1', '4 − 3 = 1', 'The family only uses 3, 4 and 7.'],
      ['Write the family of facts for 1, 9 and 10.', '1 + 9 = 10, 9 + 1 = 10, 10 − 1 = 9, 10 − 9 = 1'],
      ['A family has only *three* facts, not four. What must be true of the parts?', 'The two parts are the same, as in 4 + 4 = 8 and 8 − 4 = 4.', 'Swapping equal parts gives the same sentence.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 4: shapes
  'tb1a-c4-common': [
    ex('shape-names', 'Four common shapes', [
      ['A *circle* is perfectly round. It has no straight sides and no corners.', <ShapeSvg key="a" kind="circle" size={9} />],
      ['A *triangle* has *3 straight sides* and *3 corners*. Any shape with 3 straight sides is a triangle, whatever it looks like.', <ShapeSvg key="b" kind="triangle" size={9} colour={RED} />],
      ['A *square* has *4 straight sides* that are all the *same length*, and 4 corners.', <ShapeSvg key="c" kind="square" size={9} colour={GREEN} />],
      ['A *rectangle* has *4 straight sides* and 4 corners. The opposite sides are the same length.', <ShapeSvg key="d" kind="rectangle" size={9} colour={YELLOW} />],
      ['So a square is a very special rectangle: all four of its sides happen to be equal.', <Row key="e"><ShapeSvg kind="rectangle" size={5} colour={YELLOW} /><ShapeSvg kind="square" size={5} colour={GREEN} /></Row>],
      ['Shapes are all around us: a clock face (circle), a window (square or rectangle), a road sign (triangle).', <Row key="f"><ShapeSvg kind="circle" size={4} /><ShapeSvg kind="square" size={4} colour={GREEN} /><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="rectangle" size={4} colour={YELLOW} /></Row>],
    ], {
      notes: [
        'Children meet only prototype shapes (equilateral triangles sitting flat, squares aligned to the page) and then refuse to accept a long thin triangle or a tilted square. Show the awkward examples on purpose.',
        'Define by properties, never by appearance: count the straight sides and the corners out loud every time.',
      ],
      ask: ['How many straight sides? How many corners?', 'Is this still a triangle if I turn it upside down?'],
    }),
    exReal('shape-real', 'Shape hunting', [
      ['Wheels, plates, coins and clock faces are circles, because a circle is the only shape that rolls smoothly.', <Row key="a"><ShapeSvg kind="circle" size={5} /><Things n={3} sprite="coin" cols={3} /></Row>],
      ['Doors, books, screens and tables are rectangles. Flat things that must fit together neatly are usually rectangles.', <Row key="b"><ShapeSvg kind="rectangle" size={6} colour={YELLOW} /><Sprite name="book" size={4} /></Row>],
      ['Warning road signs are triangles, so drivers recognise them from the shape alone, even in the rain.', <ShapeSvg key="c" kind="triangle" size={7} colour={RED} />],
      ['Roof trusses and bridges use triangles because a triangle will not wobble out of shape when it is pushed.', <Row key="d"><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="triangle" size={4} colour={RED} /></Row>],
      ['Shape is not decoration: each shape is chosen for what it can do.', <Word key="e">round rolls · square stacks · triangle holds</Word>],
    ], { scene: 'park', notes: ['Make four cards (circle, triangle, square, rectangle) and send pairs round the room for two minutes. Report back by property, not by name: "4 sides, all equal".'], ask: ['Why are wheels never square?', 'Why do you think signs that warn you are triangles?'] }),
    wo('shape-wo', 'Turning a shape does not change it', ['A turned square is a new shape.', <ShapeSvg key="w" kind="square" size={6} rot={45} colour={GREEN} />], ['A turned square is still a square: 4 equal sides, 4 corners.', <ShapeSvg key="r" kind="square" size={6} rot={45} colour={GREEN} />], 'The name of a shape depends on its sides and corners, not on which way it is turned, how big it is, or what colour it is. A square balanced on a corner is still a square.', {
      notes: ['Many children call the tilted square a diamond. Hand them a cut-out square, let them rotate it themselves, and ask when exactly it stopped being a square.'],
    }),
    rem('shape-rem', 'Shapes', [
      ['circle', 'round, no sides, no corners'],
      ['triangle', '3 sides, 3 corners'],
      ['square', '4 equal sides'],
      ['rectangle', '4 sides, opposite sides equal'],
      ['turning', 'A turned shape keeps its name.'],
      ['a square is', 'a rectangle with all sides equal'],
    ]),
    chk('shape-chk', [
      ['How many sides does a triangle have?', '3', undefined, <ShapeSvg key="a" kind="triangle" size={6} colour={RED} />],
      ['Name this shape.', 'rectangle', '4 sides, 4 corners, opposite sides the same length.', <ShapeSvg key="b" kind="rectangle" size={6} colour={YELLOW} />],
      ['Which shape has no corners?', 'circle'],
      ['I have 4 straight sides, but they are not all the same length. What am I?', 'a rectangle'],
      ['A shape is turned to balance on one corner. Does its name change?', 'No. Turning never changes a shape’s name.'],
    ]),
  ],
  'tb1a-c4-know': [
    ex('know-parts', 'Sides and corners', [
      ['A *side* is a straight edge of a shape. Run your finger along one.', <ShapeSvg key="a" kind="triangle" size={9} colour={RED} marks={{ sides: 3 }} />],
      ['A *corner* is where two sides meet. Put your finger on the point.', <ShapeSvg key="b" kind="triangle" size={9} colour={RED} marks={{ vertices: 3 }} />],
      ['Count the sides and corners to name a shape. A square: 4 sides, 4 corners.', <ShapeSvg key="c" kind="square" size={9} colour={GREEN} marks={{ sides: 4, vertices: 4 }} />],
      ['For these shapes, the number of sides and the number of corners are always the *same*. Check it on each one.', <Table key="d" head={['shape', 'sides', 'corners']} rows={[['triangle', 3, 3], ['square', 4, 4], ['rectangle', 4, 4]]} />],
      ['A circle has a *curved* edge, not a straight side. It has 0 sides and 0 corners — and the rule still holds.', <ShapeSvg key="e" kind="circle" size={9} />],
    ], {
      notes: ['Counting corners is more reliable than counting sides for small fingers, because corners are points and sides are easy to skip. Teach both, and teach the check that the two counts match.'],
      ask: ['Why do sides and corners always match in number?', 'Is a curved edge a side?'],
    }),
    rem('know-rem', 'Know the shapes', [
      ['circle', '0 sides, 0 corners', <ShapeSvg key="a" kind="circle" size={4} />],
      ['triangle', '3 sides, 3 corners', <ShapeSvg key="b" kind="triangle" size={4} colour={RED} />],
      ['square', '4 equal sides, 4 corners', <ShapeSvg key="c" kind="square" size={4} colour={GREEN} />],
      ['rectangle', '4 sides, 4 corners, opposite sides equal', <ShapeSvg key="d" kind="rectangle" size={4} colour={YELLOW} />],
    ]),
    chk('know-chk', [
      ['How many corners does a rectangle have?', '4'],
      ['I have 3 sides and 3 corners. What am I?', 'a triangle'],
      ['How is a square different from a rectangle?', 'All 4 sides of a square are the same length.'],
      ['A shape has 4 corners. How many sides does it have?', '4', 'Sides and corners match in number.'],
    ]),
  ],
  'tb1a-c4-group': [
    ex('group-how', 'Sorting shapes', [
      ['We can *sort* shapes into groups by what is the same about them.', <Row key="a"><ShapeSvg kind="circle" size={3.5} /><ShapeSvg kind="triangle" size={3.5} colour={RED} /><ShapeSvg kind="square" size={3.5} colour={RED} /><ShapeSvg kind="circle" size={3.5} colour={GREEN} /><ShapeSvg kind="rectangle" size={3.5} /></Row>],
      ['Sort by *shape*: all the circles together, all the triangles together …', <Row key="b"><ShapeSvg kind="circle" size={3.5} /><ShapeSvg kind="circle" size={3.5} colour={GREEN} /></Row>],
      ['Sort the *same shapes again* by *colour*: all the red ones together. Different rule, different groups.', <Row key="c"><ShapeSvg kind="triangle" size={3.5} colour={RED} /><ShapeSvg kind="square" size={3.5} colour={RED} /></Row>],
      ['Sort by *size*: big shapes and small shapes.', <Row key="d"><ShapeSvg kind="square" size={6} colour={GREEN} /><ShapeSvg kind="square" size={2.5} colour={GREEN} /></Row>],
      ['Always say *how* you sorted. A sorting without a rule is just a mess.', <Word key="e">my rule: _______</Word>],
      ['And a good rule is one anybody else could follow and get the same groups.', <Word key="f" colour={BLUE}>same rule → same groups</Word>],
    ], {
      notes: [
        'The mathematics here is that one set of objects can be sorted by different attributes, and the sorter chooses. Sort the same five shapes twice, by two rules, so the class sees the groups change while the shapes do not.',
        'The reverse task is harder and better: show them your groups and ask them to work out the rule.',
      ],
      ask: ['What is my rule? How could you check?', 'Could this shape go in either group? Why?'],
    }),
    rem('group-rem', 'Sorting', [
      ['sort by', 'shape, colour, size or number of sides'],
      ['say how', 'Tell the rule you used.'],
      ['same things', 'can be sorted in more than one way'],
    ]),
    chk('group-chk', [
      ['These shapes are in one group. How were they sorted?', 'by shape: they are all triangles', undefined, <Row key="a"><ShapeSvg kind="triangle" size={3} colour={RED} /><ShapeSvg kind="triangle" size={4} colour={BLUE} /><ShapeSvg kind="triangle" size={2.5} colour={GREEN} /></Row>],
      ['Give another way to sort a set of shapes.', 'by colour, by size, or by the number of sides'],
      ['Can the same shapes be sorted in two different ways?', 'Yes — the rule decides the groups, not the shapes.'],
    ]),
  ],
  'tb1a-c4-halfq': [
    ex('hq-what', 'Half circles and quarter circles', [
      ['Cut a circle into *2 equal* parts. Each part is a *half circle*.', <Row key="a"><ShapeSvg kind="circle" size={6} /><ShapeSvg kind="half" size={6} /></Row>],
      ['Equal matters. Two uneven pieces are not halves, however close they look.', <Row key="b"><ShapeSvg kind="half" size={6} /><Cap>equal parts only</Cap></Row>],
      ['Cut it into *4 equal* parts. Each part is a *quarter circle*.', <Row key="c"><ShapeSvg kind="quarter" size={5} /><ShapeSvg kind="quarter" size={5} rot={90} /></Row>],
      ['2 half circles make a whole circle. 4 quarter circles make a whole circle.', <Row key="d"><ShapeSvg kind="half" size={5} /><ShapeSvg kind="half" size={5} rot={180} /></Row>],
      ['A half circle has *1 straight side* and *1 curved side*. A quarter circle has *2 straight sides* and *1 curved side*.', <Row key="e"><ShapeSvg kind="half" size={5} /><ShapeSvg kind="quarter" size={5} /></Row>],
      ['So cutting a circle *makes* straight sides where there were none. The cut is the new side.', <ShapeSvg key="f" kind="quarter" size={6} />],
    ], {
      notes: ['This section quietly starts fractions: the words half and quarter, and the insistence on equal parts, return in Textbook 1B. Fold a paper circle in front of the class rather than drawing it.'],
      ask: ['Are these two parts really equal? How could we check?', 'Where did the straight side come from?'],
    }),
    rem('hq-rem', 'Half and quarter circles', [
      ['half circle', '2 equal parts make a circle'],
      ['quarter circle', '4 equal parts make a circle'],
      ['equal parts', 'Uneven pieces are not halves.'],
    ]),
    chk('hq-chk', [
      ['How many quarter circles make a whole circle?', '4'],
      ['How many straight sides does a half circle have?', '1', undefined, <ShapeSvg key="b" kind="half" size={5} />],
      ['How many half circles make 2 whole circles?', '4'],
    ]),
  ],
  'tb1a-c4-form': [
    ex('form-how', 'Making shapes from shapes', [
      ['Two *triangles* can make a *square*.', <Row key="a"><ShapeSvg kind="triangle" size={4} colour={RED} /><Cap>+</Cap><ShapeSvg kind="triangle" size={4} colour={RED} rot={180} /><Cap>→</Cap><ShapeSvg kind="square" size={4} colour={RED} /></Row>],
      ['Two *squares* side by side make a *rectangle*.', <Row key="b"><ShapeSvg kind="square" size={4} colour={GREEN} /><ShapeSvg kind="square" size={4} colour={GREEN} /><Cap>→</Cap><ShapeSvg kind="rectangle" size={5} colour={GREEN} /></Row>],
      ['Two *half circles* make a *circle*.', <Row key="c"><ShapeSvg kind="half" size={4} /><ShapeSvg kind="half" size={4} rot={180} /><Cap>→</Cap><ShapeSvg kind="circle" size={4} /></Row>],
      ['The pieces must be *turned the right way* and have *no gaps and no overlaps*, or the new shape does not appear.', <Row key="d"><ShapeSvg kind="triangle" size={4} colour={BLUE} /><ShapeSvg kind="triangle" size={4} colour={BLUE} rot={90} /></Row>],
      ['We can also make pictures, like a house: a triangle on top of a square.', <Col key="e" gap={0}><ShapeSvg kind="triangle" size={5} colour={RED} /><ShapeSvg kind="square" size={5} colour={YELLOW} /></Col>],
      ['A big shape can be made of smaller shapes — and a shape can be cut back up into them. It works both ways.', <Row key="f"><ShapeSvg kind="rectangle" size={5} colour={GREEN} /><Cap>↔</Cap><ShapeSvg kind="square" size={3.4} colour={GREEN} /><ShapeSvg kind="square" size={3.4} colour={GREEN} /></Row>],
    ], {
      notes: ['Composing and decomposing shapes is the geometry twin of number bonds, and it matters later for area. Use real paper pieces: on screen a child can believe the shapes fit without ever testing it.'],
      ask: ['What must be true about the pieces for them to fit?', 'What else could these two triangles make?'],
    }),
    rem('form-rem', 'Forming shapes', [
      ['2 triangles', 'can make a square'],
      ['2 squares', 'can make a rectangle'],
      ['2 half circles', 'make a circle'],
      ['no gaps', 'Pieces must fit with no gaps or overlaps.'],
    ]),
    chk('form-chk', [
      ['Two squares are put side by side. What shape do they make?', 'a rectangle'],
      ['What two shapes make this house?', 'a triangle and a square', undefined, <Col key="b" gap={0}><ShapeSvg kind="triangle" size={4} colour={RED} /><ShapeSvg kind="square" size={4} colour={YELLOW} /></Col>],
      ['How many quarter circles would you need to make 1 whole circle and 1 half circle?', '6', '4 for the circle and 2 for the half.'],
    ]),
  ],
  'tb1a-c4-copy': [
    ex('copy-how', 'Copying a figure on dot paper', [
      ['To copy a figure, do not look at the whole picture. Look at where each *corner* sits on the dots.', <Arr key="a" r={4} c={5} colour="#c9cfe0" />],
      ['Start at one corner and mark it. Now you have a *starting point* to measure from.', <Arr key="b" r={4} c={5} colour="#c9cfe0" />],
      ['Count how many dots *across* and how many *up or down* to the next corner. Say it out loud: "3 across, 2 up".', <Arr key="c" r={4} c={5} colour="#c9cfe0" />],
      ['Join the dots with straight lines, one side at a time, then check each side again against the original.', <Arr key="d" r={4} c={5} colour="#c9cfe0" />],
      ['Checking is part of the method, not an extra. Count the dots on both figures, side by side.', <Word key="e">mark · count across · count up · join · check</Word>],
    ], {
      notes: ['Children draw by eye and get a shape that looks right and is wrong. Insist on the spoken count ("3 across, 2 up") before the pencil moves; this is the first step towards coordinates.'],
      ask: ['How many across? How many up?', 'How can you prove your copy is exactly right?'],
    }),
    rem('copy-rem', 'Copying figures', [
      ['corners', 'Find where each corner is.'],
      ['count dots', 'Across and up or down, then join.'],
      ['check', 'Count the dots again on both figures.'],
    ]),
    chk('copy-chk', [
      ['When copying a figure on dot paper, what do we count?', 'the dots across and up or down between corners'],
      ['Your copy looks right but one side is too long. What should you have done?', 'Counted the dots for that side instead of drawing by eye.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 5: ordinal numbers
  'tb1a-c5-naming': [
    ex('ord-what', 'First, second, third …', [
      ['Numbers can tell *how many*: 5 children. They can also tell *position*: who is 1st, 2nd, 3rd.', <Things key="a" parts={[[1, 'pip'], [1, 'bolt'], [1, 'jessie'], [1, 'ravi'], [1, 'duck']]} cols={5} />],
      ['Words for position are *ordinal numbers*: first (1st), second (2nd), third (3rd), fourth (4th), fifth (5th).', <Table key="b" head={['1st', '2nd', '3rd', '4th', '5th']} rows={[['first', 'second', 'third', 'fourth', 'fifth']]} />],
      ['Then sixth (6th), seventh (7th), eighth (8th), ninth (9th), tenth (10th).', <Table key="c" head={['6th', '7th', '8th', '9th', '10th']} rows={[['sixth', 'seventh', 'eighth', 'ninth', 'tenth']]} />],
      ['Always check *where we start counting from*: from the left, from the right, from the front or from the top.', <Things key="d" n={6} sprite="car" cols={6} />],
      ['The 2nd car from the left is the 5th car from the right, when there are 6 cars. Same car, two names.', <Things key="e" n={6} sprite="car" cols={6} />],
      ['So a position is never true on its own. "3rd" only means something once we say *3rd from where*.', <Word key="f" colour={RED}>3rd from the left ≠ 3rd from the right</Word>],
    ], {
      notes: [
        'The big idea is that position depends on the starting point and the direction, while "how many" does not. Line up six children and ask the same child to say their position from each end.',
        'First, second and third do not sound like one, two, three, so they must be learnt as words. Fourth onwards follows the pattern.',
      ],
      ask: ['3rd from which end?', 'Who is 2nd from the left and also 5th from the right?'],
    }),
    ex('ord-pos', 'Words for position', [
      ['*Before* and *after*: in a queue, the person before you is in front of you, and the person after you is behind.', <Things key="a" parts={[[1, 'ravi'], [1, 'pip'], [1, 'jessie']]} cols={3} />],
      ['*Between*: the one in the middle of two others. Between needs *two* other things named.', <Things key="b" parts={[[1, 'ravi'], [1, 'pip'], [1, 'jessie']]} cols={3} />],
      ['*Left* and *right*: hold up your hands. Left and right swap over when you turn round, so check which way you are facing.', <Row key="c"><Cap>left</Cap><Cap>right</Cap></Row>],
      ['*Top*, *bottom*, *above* and *below* tell positions going up and down, like shelves or floors in a block of flats.', <Col key="d" gap={0.3}><Sprite name="teddy" size={3} /><Sprite name="ball" size={3} /><Sprite name="book" size={3} /></Col>],
      ['*Next to* and *beside* mean touching on either side. They do not say which side, so they are the vaguest of all.', <Things key="e" parts={[[1, 'cat'], [1, 'dog'], [1, 'duck']]} cols={3} />],
    ], {
      notes: ['Position words are the language of word problems for the next six years. Play a game: give instructions ("put the ball below the book, beside the teddy") and let children spot the ones that have more than one answer.'],
      ask: ['Is there only one place it could go?', 'Which of these words needs two other objects to make sense?'],
    }),
    wk('ord-wk', 'Who is where?', 'In a race, the runners finish in this order: Nora, Owen, Aisha, Yuna, Faris. Who is 3rd? Who is just after Yuna?', [
      ['Count from the first to finish: 1st Nora, 2nd Owen, 3rd Aisha.', 'In a race, position counts from the winner.'],
      ['Yuna is 4th. Just after Yuna is the 5th: Faris.', '"After" means the next one in the order.'],
    ], 'Aisha is 3rd. Faris comes just after Yuna.'),
    wk('ord-wk2', 'Counting from the other end', 'There are 8 books on a shelf. The red one is 3rd from the left. Which position is it from the right?', [
      ['Draw the 8 books and mark the red one as 3rd from the left.', 'A quick drawing beats guessing.', <Things key="a" n={8} sprite="book" cols={8} />],
      ['Count from the right instead: 1st, 2nd, 3rd, 4th, 5th, 6th.', 'Same book, counted the other way.'],
      ['It is 6th from the right.', 'Notice: 3 + 6 = 9, which is one more than 8 books — the red book gets counted in both directions.'],
    ], 'The red book is 6th from the right.', <Things n={8} sprite="book" cols={8} />, {
      notes: ['Let the class find the pattern (position from left + position from right = total + 1) rather than giving it. Test it on another shelf before trusting it.'],
      ask: ['Why does 3 + 6 come to 9, not 8?', 'Would the rule still work with 10 books?'],
    }),
    wo('ord-wo', '"3rd" is one thing, "3" is three things', ['Colour the 3rd star: colours 3 stars', <Things key="w" n={5} sprite="star" cols={5} />], ['Colour the 3rd star: colours only the star in 3rd place', <Things key="r" n={5} sprite="star" cols={5} />], '"3 stars" means how many. "The 3rd star" means one star, in the third position. Read the question twice: one little letter changes everything.', {
      notes: ['Give a mixed worksheet of "colour 4 circles" and "colour the 4th circle" instructions. The confusion is about reading, so the fix is reading practice.'],
    }),
    rem('ord-rem', 'Position', [
      ['ordinal numbers', '1st, 2nd, 3rd, 4th … tell position'],
      ['start point', 'Check where to count from, and which way.'],
      ['before, after, between', 'words for places in a line'],
      ['3 or 3rd?', '3 is how many; 3rd is which one.'],
    ]),
    chk('ord-chk', [
      ['Which word means the 8th?', 'eighth'],
      ['There are 7 houses. The red house is 2nd from the left. What is it from the right?', '6th', '7 houses: positions from the right count the other way. 7 − 2 + 1 = 6.'],
      ['Elena is between Hana and Theo. Hana is 1st. What position is Elena?', '2nd'],
      ['Colour the 5th shell. How many shells do you colour?', 'Only 1 — the one in 5th place.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 6: numbers to 20
  'tb1a-c6-count': [
    ex('t20-ten', 'Ten and some more', [
      ['When we count past 10, we make a *ten* first, then count the ones left over.', <Frames key="a" n={10} n2={3} />],
      ['13 is *1 ten and 3 ones*. 10 and 3 make 13.', <Row key="b"><Frames n={10} n2={3} /><Bond whole={13} a={10} b={3} size={0.7} /></Row>],
      ['The numbers 11 to 20: eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty.', <Table key="c" head={['11', '12', '13', '14', '15', '16', '17', '18', '19', '20']} rows={[['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']]} />],
      ['From 13 up, the word tells you the ones first: *thir-teen* is three and ten. But 11 and 12 keep their own odd names.', <Row key="d"><Word>thirteen = three + ten</Word><Word colour={RED}>eleven, twelve: no clue!</Word></Row>],
      ['*20* is 2 tens and 0 ones: two full ten frames.', <Frames key="e" n={20} />],
      ['In a place-value chart, the *tens* digit tells how many tens, the *ones* digit how many ones.', <PV key="f" heads={['Tens', 'Ones']} digits={[1, 6]} values={['1 ten = 10', '6 ones = 6']} />],
    ], {
      notes: [
        'The teen numbers are where English works against the mathematics: we say the ones first and write the tens first. Make this explicit — it is the cause of almost every reversal error.',
        'Always build teens as a full ten frame plus loose ones. A child who sees 14 as fourteen separate things will be slow for years.',
      ],
      ask: ['How many full tens? How many ones left over?', 'Which teen number names give you no clue at all?'],
    }),
    exWhy('t20-why', 'Why we bother with tens', [
      ['Here are 14 counters, all loose. Count them. Now look away and say how many.', <Dots key="a" n={14} cols={14} size={0.7} />],
      ['Now the same 14, built as a ten and 4 ones. Look for one second and say how many.', <Frames key="b" n={10} n2={4} />],
      ['Nothing was added or taken away. The *number* is the same; the *picture* is easier.', <Bond key="c" whole={14} a={10} b={4} />],
      ['Grouping into tens is how people handle big numbers without counting: eggs in boxes of ten, money in tens.', <Row key="d"><B10 t={1} o={4} /></Row>],
      ['This one idea — group by ten, then count the groups — is the whole of place value, and it never stops being used.', <Word key="e">group by ten · count the groups</Word>],
    ], { notes: ['Do this as a real demonstration with loose counters versus a filled ten frame, timed. The point lands when children feel how much faster the grouped version is.'] }),
    wk('t20-wk', 'Count a big group', 'How many crayons are there?', [
      ['Make a group of 10 first.', 'Circle 10 crayons and push them aside.', <Things key="a" n={14} sprite="crayon" cols={7} />],
      ['10 and 4 more.', 'Count only the ones left over: 4.'],
      ['1 ten and 4 ones = 14', 'Write it: fourteen.'],
    ], 'There are 14 crayons.'),
    wo('t20-wo', 'Write the tens digit first', ['Seventeen: write 71', <Eq key="w">71</Eq>], ['Seventeen: 1 ten, 7 ones: 17', <PV key="r" heads={['Tens', 'Ones']} digits={[1, 7]} />], 'We hear "seven" first in seventeen, but the 1 ten is written first. The tens digit always goes on the left. Say "one ten, seven ones" before you write.', {
      notes: ['Reversals are a hearing problem, not a carelessness problem. Train the habit of saying the place-value name ("1 ten 7 ones") aloud before writing.'],
    }),
    rem('t20-rem', 'Numbers to 20', [
      ['ten and ones', '13 = 1 ten and 3 ones'],
      ['tens digit first', 'seventeen is written 17'],
      ['why tens', 'A ten and some ones is easy to see.'],
      ['20', '2 tens and 0 ones'],
    ]),
    chk('t20-chk', [
      ['1 ten and 8 ones make ?', '18', undefined, <Frames key="a" n={10} n2={8} />],
      ['How many tens and ones are in 15?', '1 ten and 5 ones'],
      ['Write nineteen as a numeral.', '19'],
      ['What number is 2 tens and 0 ones?', '20'],
      ['Why is it easier to count 16 counters if you make a ten first?', 'You only have to count the leftovers; the ten is already known.'],
    ]),
  ],
  'tb1a-c6-compare': [
    ex('c20-tens', 'Compare the tens, then the ones', [
      ['Which is greater, 14 or 17? Both have *1 ten*, so the tens cannot decide it.', <Col key="a"><Frames n={10} n2={4} /><Frames n={10} n2={7} /></Col>],
      ['Compare the ones: 7 ones is more than 4 ones. So *17 is greater than 14*.', <PV key="b" heads={['Tens', 'Ones']} digits={[1, 7]} hi={1} />],
      ['Compare 9 and 12: 12 has a ten, 9 has no tens. *12 is greater* — and we never needed to look at the ones.', <Col key="c"><Frames n={9} frames={2} /><Frames n={10} n2={2} /></Col>],
      ['That is why we check the *tens first*: one ten is worth more than nine ones, so the tens settle it whenever they differ.', <Table key="d" head={['', 'tens', 'ones']} rows={[['12', 1, 2], ['9', 0, 9]]} />],
      ['On a number line, numbers *further right* are greater. The line never disagrees with the place-value check.', <NLine key="e" from={0} to={20} every={2} marks={[{ v: 9, text: '9' }, { v: 12, text: '12', colour: BLUE }]} />],
    ], {
      notes: ['Comparing 9 and 12 is the key example: the number with fewer digits has the bigger ones digit, so children who compare ones first get it wrong. Use it before any same-tens examples.'],
      ask: ['Which place do we look at first? Why that one?', 'Did we need the ones digit at all here?'],
    }),
    ex('c20-order', 'Ordering numbers', [
      ['To *order* 16, 11 and 19 from the *smallest*: find the smallest first, write it down, then find the next.', <Row key="a"><Eq>16</Eq><Eq>11</Eq><Eq>19</Eq></Row>],
      ['All have 1 ten, so compare the ones: 1, 6, 9.', <Table key="b" head={['number', 'tens', 'ones']} rows={[['16', 1, 6], ['11', 1, 1], ['19', 1, 9]]} />],
      ['Smallest to greatest: *11, 16, 19*. Now read it back and check each one really is bigger than the last.', <NLine key="c" from={10} to={20} marks={[{ v: 11, text: '11' }, { v: 16, text: '16' }, { v: 19, text: '19' }]} />],
      ['*Number patterns*: 12, 14, 16, 18: each number is 2 more than the one before.', <NLine key="d" from={10} to={20} jumps={[{ from: 12, to: 14, text: '+2' }, { from: 14, to: 16, text: '+2' }, { from: 16, to: 18, text: '+2' }]} />],
      ['A pattern lets us carry on without counting from the start: after 18 comes 20.', <Eq key="e">12, 14, 16, 18, 20</Eq>],
    ], {
      notes: ['Reading the finished order back as a check is the habit worth building. Many children order correctly then write the list in the wrong direction.'],
      ask: ['Is each number bigger than the one before it?', 'How much does the pattern jump each time?'],
    }),
    wo('c20-wo', 'Check the order the question asks for', ['Order from greatest: 11, 16, 19', <Eq key="w">11, 16, 19</Eq>], ['Order from greatest: 19, 16, 11', <Eq key="r">19, 16, 11</Eq>], 'Read whether the question says "from the smallest" or "from the greatest" before writing the order — and underline that word. The numbers are right; only the direction is wrong.', {
      notes: ['Teach the physical habit of underlining "smallest" or "greatest" in the question. It costs a second and saves most of the marks lost here.'],
    }),
    rem('c20-rem', 'Comparing to 20', [
      ['tens first', 'One ten beats nine ones, so tens decide first.'],
      ['same tens?', 'Then compare the ones.'],
      ['order', 'smallest to greatest, or greatest to smallest'],
      ['read again', 'Underline which order is wanted.'],
    ]),
    chk('c20-chk', [
      ['Which is smaller, 18 or 13?', '13', 'Both have 1 ten; 3 ones is fewer than 8.'],
      ['Order from the smallest: 20, 15, 17', '15, 17, 20'],
      ['What comes next: 11, 13, 15, ?', '17', 'Each is 2 more.'],
      ['What is 1 more than 19?', '20'],
      ['Which is greater, 9 or 11? Which place told you?', '11. The tens place: 11 has a ten and 9 has none.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 7: addition and subtraction within 20
  'tb1a-c7-add': [
    ex('m-add-ten', 'Making ten to add', [
      ['8 + 5: five is too many to count on comfortably. Instead, we aim for a *full ten* first.', <Frames key="a" n={8} n2={5} frames={2} />],
      ['8 needs *2 more* to make 10. So split 5 into *2 and 3*.', <Bond key="b" whole={5} a={2} b={3} />],
      ['8 + 2 = 10. Then 10 + 3 = 13. Adding to a ten is the easiest addition there is.', <Frames key="c" n={10} n2={3} />],
      ['So *8 + 5 = 13*. This is the *make 10* method.', <Eq key="d">8 + 5 = 13</Eq>],
      ['The question to ask yourself is always the same: *what does this number need to make 10?* Then split the other number to give it.', <Word key="e">8 needs 2 · 9 needs 1 · 7 needs 3</Word>],
      ['Try 9 + 6: 9 needs 1, split 6 into 1 and 5, so 10 + 5 = 15.', <Frames key="f" n={10} n2={5} />],
    ], {
      notes: [
        'Make ten depends entirely on knowing bonds of 10 instantly. If the class is shaky there, go back; this method will only frustrate them.',
        'Use a double ten frame and actually move two counters across. The physical move from the second frame into the first is the method.',
      ],
      ask: ['What does 8 need to make 10?', 'How must we split the 5?', 'Why is 10 + 3 so much easier than 8 + 5?'],
    }),
    ex('m-add-other', 'Other ways to add', [
      ['*Count on* from the greater number: 9 + 3, start at 9: 10, 11, 12. Fine for small jumps.', <NLine key="a" from={5} to={15} jumps={[{ from: 9, to: 10 }, { from: 10, to: 11 }, { from: 11, to: 12 }]} />],
      ['*Add the ones*: 12 + 5. 12 is 10 and 2. 2 + 5 = 7. 10 + 7 = 17. The ten is never touched.', <Row key="b"><Bond whole={12} a={10} b={2} size={0.7} /><Eq>2 + 5 = 7 → 17</Eq></Row>],
      ['*Doubles* are worth memorising: 6 + 6 = 12, 7 + 7 = 14, 8 + 8 = 16.', <Col key="c"><Eq>6 + 6 = 12</Eq><Eq>7 + 7 = 14</Eq></Col>],
      ['*Near doubles*: 6 + 7 is one more than 6 + 6, so 13. One known fact answers several questions.', <Eq key="d">6 + 7 = 12 + 1 = 13</Eq>],
      ['Now choose well: 12 + 5 needs no making ten, and 8 + 5 does. Look at the numbers first.', <Row key="e"><Eq>12 + 5</Eq><Eq>8 + 5</Eq></Row>],
    ], {
      notes: ['Collect the strategies on a wall chart and ask, for each new question, which one fits. Strategy choice is the actual skill in this chapter.'],
      ask: ['Would making ten help here, or is there a quicker way?', 'Which double is this one near?'],
    }),
    tw('m-add-tw', 'Two ways to add 7 + 5', '7 + 5 = ?', ['Make ten', ['7 needs 3 to make 10.', 'Split 5 into 3 and 2.', '7 + 3 = 10, then 10 + 2 = 12.'], <Frames n={10} n2={2} />], ['Near double', ['5 + 5 = 10, a double I know.', '7 is 2 more than 5.', 'So 7 + 5 = 10 + 2 = 12.'], <Eq size={0.8}>5 + 5 = 10</Eq>], 'Both give 12. Make ten always works, so it is the one to learn properly. Near doubles is faster, but only when the two numbers are close together — which here they are.', {
      notes: ['Ask for a show of hands on which method each child used, and let two children explain. Hearing a classmate describe a different route is what makes a strategy feel optional rather than imposed.'],
    }),
    wk('m-add-wk', 'Make ten', '7 + 6 = ?', [
      ['7 needs 3 more to make 10.', 'Think: 7 and 3 make 10.'],
      ['Split 6 into 3 and 3.', 'Give 3 to the 7, and keep 3 back.', <Bond key="a" whole={6} a={3} b={3} />],
      ['7 + 3 = 10', 'Make the ten.'],
      ['10 + 3 = 13', 'Add what is left.'],
    ], '7 + 6 = 13', <Frames n={7} n2={6} frames={2} />),
    wk('m-add-wk2', 'An addition story past ten', 'A shelf holds 9 books. Yuna puts 4 more on it. How many books are on the shelf now?', [
      ['9 books and 4 more: putting together, so we add. 9 + 4 = ?', 'Write the sentence first.', <Frames key="a" n={9} n2={4} frames={2} />],
      ['9 needs 1 to make 10. Split 4 into 1 and 3.', 'Make the ten.', <Bond key="b" whole={4} a={1} b={3} />],
      ['9 + 1 = 10, then 10 + 3 = 13.', 'Two easy steps instead of one hard one.'],
      ['There are 13 books on the shelf.', 'Does that make sense? More than 9, and not far past 10. ✓'],
    ], 'There are 13 books on the shelf.', undefined, {
      notes: ['The final check — "is the answer sensible?" — is worth as much as the method. An answer of 5 or 40 should feel wrong before it is marked wrong.'],
    }),
    rem('m-add-rem', 'Adding within 20', [
      ['make 10', 'Fill up to 10 first, then add the rest.'],
      ['count on', 'Start at the greater number; good for small jumps.'],
      ['add the ones', '13 + 4: 3 + 4 = 7, so 17.'],
      ['doubles', '6 + 6 = 12, so 6 + 7 = 13'],
      ['choose', 'Look at the numbers before you start.'],
      ['check', 'Is the answer sensible?'],
    ]),
    chk('m-add-chk', [
      ['9 + 4 = ?', '13', '9 + 1 = 10, then 10 + 3 = 13.'],
      ['14 + 5 = ?', '19', '4 + 5 = 9, so 19. No ten to make.'],
      ['8 + 8 = ?', '16', 'A double.'],
      ['6 + 7 = ?', '13', 'A near double: one more than 6 + 6.'],
      ['Which method would you use for 15 + 3, and why?', 'Add the ones: 5 + 3 = 8, so 18. There is no need to make a ten.'],
    ]),
  ],
  'tb1a-c7-sub': [
    ex('m-sub-ten', 'Subtracting from ten', [
      ['14 − 6: there are only 4 ones, not enough to take away 6. We are stuck — unless we open the ten.', <Frames key="a" n={10} n2={4} />],
      ['Split 14 into *10 and 4*.', <Bond key="b" whole={14} a={10} b={4} />],
      ['Take 6 from the ten: 10 − 6 = 4. A bond of 10, so no counting.', <Frames key="c" n={10} n2={4} cross={0} />],
      ['Add the 4 ones back: 4 + 4 = 8. So *14 − 6 = 8*.', <Eq key="d">14 − 6 = 8</Eq>],
      ['Two steps, and both of them easy ones: *take from the ten*, then *put the ones back*.', <Word key="e">open the ten · take · put the ones back</Word>],
      ['Try 15 − 8: 10 − 8 = 2, then 2 + 5 = 7.', <Bond key="f" whole={15} a={10} b={5} />],
    ], {
      notes: [
        'This method is the ancestor of renaming in column subtraction, so the language matters: "there are not enough ones, so we open the ten". Use those words again in Primary 2.',
        'Children must be told *why* we cannot just do 6 − 4. Lay out 4 counters and ask someone to take 6.',
      ],
      ask: ['Are there enough ones? What do we do about it?', 'Why do we put the 4 ones back at the end?'],
    }),
    ex('m-sub-other', 'Other ways to subtract', [
      ['*Subtract the ones* when there are enough: 17 − 3. 7 − 3 = 4, so 17 − 3 = 14.', <Row key="a"><Bond whole={17} a={10} b={7} size={0.7} /><Eq>7 − 3 = 4 → 14</Eq></Row>],
      ['*Count back* a small number: 12 − 2: 11, 10.', <NLine key="b" from={5} to={15} jumps={[{ from: 12, to: 11 }, { from: 11, to: 10 }]} />],
      ['*Count on* when the numbers are close: 15 − 13: from 13 to 15 is 2.', <NLine key="c" from={10} to={20} jumps={[{ from: 13, to: 14 }, { from: 14, to: 15 }]} />],
      ['*Take away in two steps*, stopping at the ten: 13 − 5. 13 − 3 = 10, then 10 − 2 = 8.', <NLine key="d" from={5} to={15} jumps={[{ from: 13, to: 10, text: '−3' }, { from: 10, to: 8, text: '−2' }]} />],
      ['Stopping at the ten makes every jump easy. 10 is the resting place in all of these methods.', <Word key="e" colour={BLUE}>always rest at 10</Word>],
    ], {
      notes: ['"Bridging through ten" ties this whole chapter together: in adding we build up to 10, in subtracting we come down to 10. Say it that way and the two methods stop being separate.'],
      ask: ['Are there enough ones to take from?', 'Which of these ways gets you to 10 fastest?'],
    }),
    tw('m-sub-tw', 'Two ways to do 13 − 5', '13 − 5 = ?', ['Take from the ten', ['13 is 10 and 3.', '10 − 5 = 5.', 'Put the 3 ones back: 5 + 3 = 8.'], <Bond whole={13} a={10} b={3} />], ['Down to ten in two steps', ['13 − 3 = 10, which uses up 3 of the 5.', '2 of the 5 are still to go.', '10 − 2 = 8.'], <NLine from={5} to={15} jumps={[{ from: 13, to: 10, text: '−3' }, { from: 10, to: 8, text: '−2' }]} />], 'Both land on 8 and both use 10 as a resting place. Take-from-the-ten is quicker if you know your bonds of 10; going down in two steps is easier to picture on a number line.', {
      notes: ['Let the class vote on which they prefer, then set the same question with different numbers (16 − 9) and see if the vote changes. It usually does, which is exactly the lesson.'],
    }),
    wk('m-sub-wk', 'Subtract from ten', '15 − 7 = ?', [
      ['15 is 10 and 5.', 'There are not enough ones to take 7, so open the ten.', <Bond key="a" whole={15} a={10} b={5} />],
      ['10 − 7 = 3', 'Take 7 from the ten.'],
      ['3 + 5 = 8', 'Put the ones back.'],
    ], '15 − 7 = 8'),
    wk('m-sub-wk2', 'A subtraction story past ten', 'There were 16 buns. The class ate 9 of them. How many buns are left?', [
      ['16 buns, 9 eaten: take away, so 16 − 9 = ?', 'Only 6 ones, so we cannot take 9 from them.', <Things key="a" n={16} sprite="bun" cols={8} cross={9} />],
      ['16 is 10 and 6. Take 9 from the ten: 10 − 9 = 1.', 'A bond of 10.'],
      ['Put the 6 ones back: 1 + 6 = 7.', ''],
      ['7 buns are left.', 'Check by adding: 7 + 9 = 16 ✓'],
    ], 'There are 7 buns left.', undefined, {
      notes: ['16 − 9 is also a perfect candidate for counting on (9 to 16 is 7). Ask whether anyone did it that way, and compare.'],
    }),
    wo('m-sub-wo', 'Do not swap the ones digits', ['13 − 6: 6 − 3 = 3, so 13', <Eq key="w">13 − 6 = 13?</Eq>], ['13 − 6: 10 − 6 = 4, 4 + 3 = 7', <Eq key="r">13 − 6 = 7</Eq>], 'We must take 6 from 13, not 3 from 6. When there are not enough ones, take from the ten instead of turning the sum round.', {
      notes: ['This error comes straight from column layout habits. Catch it now: in subtraction the order of the digits is never negotiable.'],
    }),
    rem('m-sub-rem', 'Subtracting within 20', [
      ['take from 10', '14 − 6: 10 − 6 = 4, 4 + 4 = 8'],
      ['ones only', '17 − 3: 7 − 3 = 4, so 14'],
      ['two steps to 10', '13 − 5: 13 − 3 = 10, 10 − 2 = 8'],
      ['count on', 'Good when the numbers are close.'],
      ['never swap', '13 − 6 is not 6 − 3.'],
      ['check', 'Add the answer back.'],
    ]),
    chk('m-sub-chk', [
      ['12 − 5 = ?', '7', '10 − 5 = 5, 5 + 2 = 7.'],
      ['18 − 4 = ?', '14', '8 − 4 = 4. Enough ones, so no need to open the ten.'],
      ['16 − 9 = ?', '7', '10 − 9 = 1, 1 + 6 = 7. Or count on from 9 to 16.'],
      ['20 − 10 = ?', '10'],
      ['For 17 − 15, would you count back or count on? Why?', 'Count on: 15 to 17 is only 2 jumps, but counting back 15 would take ages.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 8: picture graphs
  'tb1a-c8-graphs': [
    ex('pg-what', 'Reading a picture graph', [
      ['A *picture graph* uses pictures to show how many, so we can compare without counting everything.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['Each picture stands for *1* child here. Always read the *key* first: later, one picture may stand for 2 or 5.', <PicGraph key="b" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['Count the pictures in a row to find how many: 6 children like pears.', <PicGraph key="c" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" hi={2} />],
      ['The *longest* row is the *most*. The *shortest* row is the *fewest*. That can be read at a glance.', <PicGraph key="d" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" hi={1} />],
      ['We can compare: 6 − 3 = 3 more children like pears than bananas. Total: 5 + 3 + 6 = 14.', <Eq key="e">5 + 3 + 6 = 14</Eq>],
      ['Three kinds of question hide in every graph: *how many*, *how many more*, and *how many altogether*.', <Word key="f">how many · how many more · altogether</Word>],
    ], {
      notes: [
        'The three question types are what examinations test, so name them. "How many altogether" is the one children forget to add up.',
        'Build a graph from the real class first — favourite fruit, how they came to school — then read it. Reading a graph about themselves is far more convincing.',
      ],
      ask: ['What does one picture stand for?', 'Which row is longest? Which is shortest?', 'How many children answered altogether?'],
    }),
    exReal('pg-real', 'Graphs do a job', [
      ['The school canteen counts what children buy, so it knows what to cook more of tomorrow.', <PicGraph key="a" title="Lunches sold" icon="bun" rows={[['rice', 8], ['noodles', 5], ['bread', 2]]} unit="lunch" />],
      ['A weather chart counts rainy days in a month, so we know which month to plan the sports day in.', <PicGraph key="b" title="Rainy days" icon="umbrella" rows={[['May', 4], ['June', 7], ['July', 3]]} unit="day" />],
      ['A graph is quicker to read than a list of numbers. The longest row shouts at you.', <PicGraph key="c" title="Our pets" icon="cat" rows={[['cats', 7], ['dogs', 4], ['fish', 2]]} unit="pet" />],
      ['But a graph can only answer questions about *what was counted*. This one cannot tell us anyone’s favourite colour.', <Word key="d" colour={RED}>a graph only knows what it counted</Word>],
      ['So before reading: what was counted, and who counted it? Those two questions come before any answer.', <Word key="e">what was counted? who counted?</Word>],
    ], { scene: 'class', notes: ['The last beats matter: data has limits. Ask what question this graph cannot answer. It is never too early.'], ask: ['What would you use a graph for?', 'What can this graph not tell us?'] }),
    wk('pg-wk', 'Answer questions from a graph', 'The graph shows pets. How many more cats than dogs are there?', [
      ['Cats: 7. Dogs: 4.', 'Count each row carefully and write both numbers down.', <PicGraph key="a" title="Our pets" icon="cat" rows={[['cats', 7], ['dogs', 4], ['fish', 2]]} unit="pet" />],
      ['7 − 4 = 3', '"How many more" means compare, so subtract.'],
    ], '3 more cats than dogs'),
    wk('pg-wk2', 'Altogether, and the odd one out', 'Using the same pet graph: how many pets are there altogether? How many are not cats?', [
      ['Altogether means every row: 7 + 4 + 2.', 'Add the rows, do not compare them.', <PicGraph key="a" title="Our pets" icon="cat" rows={[['cats', 7], ['dogs', 4], ['fish', 2]]} unit="pet" />],
      ['7 + 4 = 11, and 11 + 2 = 13.', 'Add two at a time.'],
      ['"Not cats" means the dogs and the fish: 4 + 2 = 6.', 'Or 13 − 7 = 6, using the total.'],
    ], '13 pets altogether; 6 of them are not cats.', undefined, {
      notes: ['The "not cats" question can be done two ways (add the others, or total minus cats). Show both; agreeing answers from two routes is a proof.'],
      ask: ['Which rows did you add?', 'Can you get 6 a second way?'],
    }),
    wo('pg-wo', 'Line up the pictures', ['Pictures spread out look like more', <Col key="w"><Row gap={2.5}><Sprite name="star" size={2} /><Sprite name="star" size={2} /><Sprite name="star" size={2} /></Row><Row gap={0.2}><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /></Row></Col>], ['Pictures lined up neatly are easy to compare', <Col key="r"><Row gap={0.2}><Sprite name="star" size={2} /><Sprite name="star" size={2} /><Sprite name="star" size={2} /></Row><Row gap={0.2}><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /><Sprite name="heart" size={2} /></Row></Col>], 'In a picture graph every picture takes the same space and every row starts at the same line, so the longer row really does have more. A spread-out row is a trick on the eye.', {
      notes: ['This is the first lesson in misleading graphs, and it is genuinely important. Ask who would want to draw a graph that exaggerates.'],
    }),
    rem('pg-rem', 'Picture graphs', [
      ['key', 'Read what one picture stands for.'],
      ['most / fewest', 'the longest and shortest rows'],
      ['how many more', 'Compare two rows: subtract.'],
      ['altogether', 'Add every row.'],
      ['line them up', 'Same size, same starting line.'],
    ]),
    chk('pg-chk', [
      ['Which fruit is liked the most?', 'pear', 'Its row is the longest: 6.', <PicGraph key="a" title="Fruits we like" icon="apple" rows={[['apple', 5], ['banana', 3], ['pear', 6]]} unit="child" />],
      ['How many children like apples?', '5'],
      ['How many children are there altogether?', '14', '5 + 3 + 6 = 14.'],
      ['How many more children like apples than bananas?', '2 more', '5 − 3 = 2.'],
      ['Could this graph tell us how many children like mangoes?', 'No — mangoes were not counted, so the graph says nothing about them.'],
    ]),
  ],

  // ---------------------------------------------------------------- Ch 9: numbers to 100
  'tb1a-c9-count': [
    ex('h-tens', 'Counting in tens', [
      ['To count many things, make *groups of ten*. Counting 34 loose things one by one almost always goes wrong.', <B10 key="a" t={3} o={4} />],
      ['Count the tens: 10, 20, 30. Then the ones: 31, 32, 33, 34. Two easy counts instead of one long one.', <B10 key="b" t={3} o={4} />],
      ['34 is *3 tens and 4 ones*.', <PV key="c" heads={['Tens', 'Ones']} digits={[3, 4]} values={['30', '4']} />],
      ['The tens: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, one hundred.', <Table key="d" head={['10', '20', '30', '40', '50', '60', '70', '80', '90', '100']} rows={[['ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety', 'one hundred']]} />],
      ['*10 tens make 100*. 100 is one hundred — and it is also 10 groups of 10, which is why it needs a new place.', <B10 key="e" t={10} />],
      ['Counting in tens from a number that is not a ten still works: 34, 44, 54, 64. Only the tens digit moves.', <NLine key="f" from={0} to={100} step={10} every={1} jumps={[{ from: 34, to: 44, text: '+10' }, { from: 44, to: 54, text: '+10' }]} />],
    ], {
      notes: [
        'Give each child a pile of about 40 counters and no instructions beyond "find out how many, and be sure". Most will count one by one and disagree with their neighbour. Then introduce grouping into tens as the fix for their own problem.',
        'Counting in tens from 34 (not from 30) is much harder and much more useful. Practise it separately.',
      ],
      ask: ['Why group them into tens?', 'How many tens make a hundred?', 'Count in tens from 27 with me.'],
    }),
    ex('h-words', 'Reading and writing numbers to 100', [
      ['Say the tens, then the ones: 47 is *forty-seven*. The word order matches the digit order — unlike the teens.', <PV key="a" heads={['Tens', 'Ones']} digits={[4, 7]} />],
      ['The tens digit shows its value: in 47, the 4 is worth *40*, the 7 is worth *7*.', <Bond key="b" whole={47} a={40} b={7} />],
      ['So 47 = 40 + 7. Splitting a number into its tens and ones like this is called *expanded form*.', <Eq key="c">47 = 40 + 7</Eq>],
      ['A 0 in the ones place means no ones: 60 is *sixty*, 6 tens and 0 ones. The 0 is holding the place open.', <B10 key="d" t={6} />],
      ['Watch the spelling: f-o-r-t-y (no u), n-i-n-e-t-y, f-i-f-t-y.', <Row key="e"><Word>forty</Word><Word>fifty</Word><Word>ninety</Word></Row>],
    ], {
      notes: ['Expanded form (47 = 40 + 7) does more work than it looks: it is the reason column addition works, and it is how children later make sense of 4 tens 17 ones.'],
      ask: ['What is the 4 worth? Not four — what is it worth?', 'Why is there a 0 in 60?'],
    }),
    wk('h-wk', 'Tens and ones', 'How many tens and ones are in 82? Write it in words.', [
      ['8 tens and 2 ones.', 'The left digit counts the tens.', <B10 key="a" t={8} o={2} size={0.8} />],
      ['82 = 80 + 2', 'Expanded form shows what each digit is worth.'],
      ['eighty-two', 'Tens word, a hyphen, then the ones word.'],
    ], '8 tens 2 ones; eighty-two'),
    wk('h-wk2', 'Too many ones', 'A box holds 4 tens and 13 ones. What number is this?', [
      ['13 ones is more than a full ten, so we can make another ten out of them.', 'Any 10 ones can be swapped for 1 ten.', <B10 key="a" t={4} o={13} size={0.7} />],
      ['13 ones = 1 ten and 3 ones.', 'Rename 10 of the ones.'],
      ['4 tens + 1 ten = 5 tens, and 3 ones are left.', 'Now no place holds more than 9.'],
      ['5 tens 3 ones = 53', 'Check: 40 + 13 = 53 ✓'],
    ], 'The number is 53.', undefined, {
      notes: [
        'This is renaming, met here in a friendly form before it is needed for column addition in Textbook 1B and Primary 2. Do it with real base-ten blocks: ten loose ones physically exchanged for one rod.',
        'Reverse it too: ask for 53 shown as 4 tens and some ones. Flexible place value is the goal.',
      ],
      ask: ['Can a place hold 13? What do we do?', 'Show me 53 using only 3 tens.'],
    }),
    wo('h-wo', 'Place value, not just digits', ['5 tens 3 ones is 35', <Eq key="w">35?</Eq>], ['5 tens 3 ones is 53', <PV key="r" heads={['Tens', 'Ones']} digits={[5, 3]} />], 'Tens go on the left, ones on the right. 53 and 35 use the same two digits but they are different numbers — one is more than fifty, the other is less than forty.', {
      notes: ['Build both numbers with blocks side by side. Seeing 5 rods beside 3 rods settles it in a way that digits on a page never do.'],
    }),
    rem('h-rem', 'Numbers to 100', [
      ['tens and ones', '47 = 4 tens 7 ones = 40 + 7'],
      ['10 tens = 100', 'one hundred'],
      ['expanded form', '82 = 80 + 2'],
      ['renaming', '10 ones can become 1 ten.'],
    ]),
    chk('h-chk', [
      ['What number is 7 tens and 6 ones?', '76'],
      ['Write sixty-nine as a numeral.', '69'],
      ['What is the value of the 9 in 94?', '90', 'It is in the tens place, so it is worth 9 tens.'],
      ['How many tens make 100?', '10'],
      ['What number is 6 tens and 12 ones?', '72', '12 ones is 1 ten and 2 ones, so 7 tens 2 ones.'],
    ]),
  ],
  'tb1a-c9-patterns': [
    ex('pat-what', 'Number patterns', [
      ['In a *number pattern*, numbers change by the *same amount* each time. That sameness is what makes it a pattern.', <Eq key="a">20, 30, 40, 50</Eq>],
      ['20, 30, 40, 50: each number is *10 more*. The next is 60.', <NLine key="b" from={0} to={100} step={10} jumps={[{ from: 20, to: 30, text: '+10' }, { from: 30, to: 40, text: '+10' }, { from: 40, to: 50, text: '+10' }]} />],
      ['45, 43, 41, 39: each number is *2 less*. The next is 37. Patterns can go down as well as up.', <NLine key="c" from={35} to={45} jumps={[{ from: 45, to: 43, text: '−2' }, { from: 43, to: 41, text: '−2' }, { from: 41, to: 39, text: '−2' }]} />],
      ['To find the rule, look at how much each number *changes* from the one before — and check it on *every* gap, not just the first.', <Eq key="d">+? or −?</Eq>],
      ['On a *hundred square*, moving right is 1 more and moving down is 10 more. The pattern is built into the grid.', <Table key="e" head={['31', '32', '33', '34']} rows={[[41, 42, 43, 44], [51, 52, 53, 54]]} />],
      ['Patterns are useful because they let us jump ahead: 20, 30, 40 … what is the 10th number? No need to write them all.', <Word key="f">find the rule · then use it</Word>],
    ], {
      notes: [
        'Checking the rule on every gap is the habit that prevents wrong answers: 2, 4, 8, 16 is not "add 2" even though the first gap is 2.',
        'The hundred square is worth real time. Moving down a column as "+10" is the same insight as the tens digit changing, seen geometrically.',
      ],
      ask: ['Does your rule work for every gap?', 'What happens to the digits when we go down the hundred square?'],
    }),
    wk('pat-wk', 'Find the missing number', '64, 69, ?, 79, 84', [
      ['69 − 64 = 5', 'Find the change between two numbers that are next to each other.'],
      ['Each number is 5 more.', 'Check another gap: 84 − 79 = 5 ✓'],
      ['69 + 5 = 74', 'Apply the rule once.'],
      ['Check forwards: 74 + 5 = 79 ✓', 'The missing number must fit on both sides.'],
    ], 'The missing number is 74.'),
    wk('pat-wk2', 'A pattern that goes down', '90, 82, 74, ?, 58. What is the rule and the missing number?', [
      ['90 − 82 = 8, so the numbers are going down by 8.', 'Subtract to find the change when a pattern falls.'],
      ['Check: 82 − 74 = 8 ✓', 'Two gaps agree, so trust the rule.'],
      ['74 − 8 = 66', ''],
      ['Check the far side: 66 − 8 = 58 ✓', 'It fits both neighbours, so 66 is right.'],
    ], 'The rule is "subtract 8", and the missing number is 66.', undefined, {
      notes: ['Checking against the number on the other side of the gap is the step that turns guessing into reasoning. Insist on it.'],
    }),
    rem('pat-rem', 'Number patterns', [
      ['find the rule', 'How much does each number change?'],
      ['check it', 'The rule must fit every gap.'],
      ['use the rule', 'Add or subtract it to find the next number.'],
      ['up or down', 'Patterns can grow or shrink.'],
    ]),
    chk('pat-chk', [
      ['What comes next: 15, 20, 25, 30, ?', '35'],
      ['What comes next: 90, 80, 70, ?', '60'],
      ['What is the rule: 52, 54, 56, 58?', 'add 2 each time'],
      ['Find the missing number: 33, ?, 45, 51', '39', 'The rule is add 6: 33 + 6 = 39, and 39 + 6 = 45 ✓'],
    ]),
  ],
  'tb1a-c9-compare': [
    ex('h-cmp', 'Comparing numbers to 100', [
      ['Compare 46 and 39. Look at the *tens* first.', <Col key="a"><B10 t={4} o={6} size={0.7} /><B10 t={3} o={9} size={0.7} /></Col>],
      ['4 tens is more than 3 tens, so *46 is greater than 39*, even though 9 ones is more than 6 ones.', <Table key="b" head={['', 'tens', 'ones']} rows={[['46', 4, 6], ['39', 3, 9]]} />],
      ['Why? Because one extra ten is worth 10, and the most the ones can ever be ahead by is 9. The tens always win.', <Row key="c"><Eq size={0.8}>1 ten = 10 &gt; 9 ones</Eq></Row>],
      ['If the tens are the same, compare the *ones*: 58 and 54: 8 > 4, so 58 is greater.', <Table key="d" head={['', 'tens', 'ones']} rows={[['58', 5, 8], ['54', 5, 4]]} />],
      ['*10 more* changes the tens digit: 10 more than 46 is 56. *10 less* is 36. The ones digit never moves.', <NLine key="e" from={30} to={60} every={5} jumps={[{ from: 46, to: 56, text: '+10' }, { from: 46, to: 36, text: '−10' }]} />],
      ['To *order* numbers, sort by tens into piles first, then sort each pile by its ones.', <Eq key="f">39, 46, 54, 58</Eq>],
    ], {
      notes: [
        'The third beat is the reason behind the rule, and it is what stops "compare the tens first" being just another thing to remember. One ten beats nine ones, always.',
        'Sorting a set of number cards into tens piles first is a fast, physical way to order six or more numbers.',
      ],
      ask: ['Which place decides? Why that one?', 'How can 46 beat 39 when 9 is bigger than 6?'],
    }),
    wk('h-cmp-wk', 'Order four numbers', 'Order 71, 17, 77 and 27 from the smallest.', [
      ['Sort by tens: 17 has 1 ten; 27 has 2; 71 and 77 both have 7.', 'Tens first, always.', <Table key="a" head={['', 'tens', 'ones']} rows={[['71', 7, 1], ['17', 1, 7], ['77', 7, 7], ['27', 2, 7]]} />],
      ['Smallest tens first: 17, then 27.', 'Those two are settled already.'],
      ['71 and 77 have the same tens, so compare the ones: 1 < 7, so 71 comes before 77.', 'Only now do the ones matter.'],
      ['17, 27, 71, 77', 'Read it back: each one bigger than the last ✓'],
    ], '17, 27, 71, 77', undefined, {
      notes: ['These numbers use the same digits on purpose. A child comparing digit-by-digit without thinking about place value will produce nonsense here.'],
    }),
    wo('h-cmp-wo', 'Compare tens before ones', ['29 is greater than 31, because 9 is greater than 1', <Eq key="w">29 &gt; 31?</Eq>], ['31 is greater than 29: 3 tens is more than 2 tens', <Eq key="r">31 &gt; 29</Eq>], 'The tens are worth more than the ones, so we always compare the tens first. One extra ten is worth more than any number of ones up to 9.', {
      notes: ['Build 29 and 31 with blocks. The 3 rods versus 2 rods is instantly convincing in a way that digit comparison is not.'],
    }),
    rem('h-cmp-rem', 'Comparing to 100', [
      ['tens first', 'More tens means greater, always.'],
      ['why', 'One ten (10) beats nine ones (9).'],
      ['same tens?', 'Compare the ones.'],
      ['10 more / less', 'changes the tens digit by 1'],
      ['ordering', 'Sort by tens, then by ones.'],
    ]),
    chk('h-cmp-chk', [
      ['Which is greater, 72 or 68?', '72', '7 tens is more than 6 tens.'],
      ['What is 10 more than 85?', '95'],
      ['What is 1 less than 60?', '59'],
      ['Order from the greatest: 41, 14, 44', '44, 41, 14'],
      ['Ravi says 48 is greater than 51 because 8 is greater than 1. What is wrong?', 'He compared the ones. 5 tens beats 4 tens, so 51 is greater.'],
    ]),
  ],
}
