import type { Episode } from '../types'

/**
 * Money choices, lesson 4. Arithmetic with a person attached to every number.
 * There is no option where all three of them eat properly, which is the
 * point: the class has to choose who goes without and then look at them.
 */
const episode: Episode = {
  id: 'forty-cents-short',
  title: 'Forty cents short',
  blurb: 'Buying for three people with not quite enough. Someone goes without, and you decide who.',
  minutes: 25,
  tags: ['financial literacy', 'fairness', 'empathy', 'problem solving'],
  cast: ['siti', 'mei', 'ben', 'auntie'],
  cover: { scene: 'canteen', faces: [{ who: 'siti', emotion: 'worried' }, { who: 'auntie', emotion: 'calm' }] },
  beats: [
    {
      id: 'the-numbers',
      title: 'The numbers',
      notes: [
        'Put the four numbers on the board before you start: 3.20 in hand, buns 1.20, noodles 1.50, drink 0.80.',
        'Let them find the shortfall themselves. Three bowls of noodles is 4.50. They have 3.20.',
      ],
      panels: [
        {
          scene: 'canteen',
          span: 2,
          caption: 'Three of them, one queue, and three dollars twenty between them. Siti is holding it.',
          figures: [
            { who: 'siti', at: 'left', emotion: 'thinking', size: 0.62 },
            { who: 'mei', at: 'centre', emotion: 'calm', size: 0.6 },
            { who: 'ben', at: 'right', emotion: 'calm', size: 0.6 },
          ],
          props: [{ sprite: 'coin', x: 22, y: 70, size: 1.6 }],
        },
        {
          scene: 'canteen',
          pov: 'siti',
          caption: 'Noodles are $1.50. Three bowls is $4.50. They are $1.30 short of everyone having the same thing.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.7 }],
          props: [{ sprite: 'noodles', x: 76, y: 56, size: 2.4 }],
        },
        {
          scene: 'canteen',
          caption: 'Ben had no breakfast. Mei is not very hungry. Siti is the one with the money.',
          figures: [
            { who: 'ben', at: 'left', emotion: 'worried', size: 0.62 },
            { who: 'mei', at: 'right', emotion: 'calm', size: 0.62 },
          ],
          bubbles: [{ who: 'ben', text: 'I am okay with anything.' }],
        },
      ],
      choice: {
        who: 'siti',
        prompt: 'Three dollars twenty, three people. What does Siti buy?',
        options: [
          {
            id: 'equal',
            label: 'Three buns and one drink to share',
            detail: '$1.20 and $0.80. Everyone gets the same and it is not much.',
            gains: ['Nobody is the one who got less', 'A dollar twenty left over for tomorrow'],
            costs: ['Ben had no breakfast and a bun is not lunch', 'Equal is not the same as enough'],
            hinge: 'Everyone got the same. Did everyone get what they needed? Which one is fair?',
            frames: [
              {
                scene: 'canteen',
                caption: 'Three buns, one drink, three straws.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'mei', at: 'centre', emotion: 'happy', size: 0.6 },
                  { who: 'ben', at: 'right', emotion: 'calm', size: 0.6 },
                ],
                props: [{ sprite: 'bun', x: 50, y: 74, size: 1.8 }],
              },
              {
                scene: 'classroom',
                caption: 'Two o’clock. Ben has his head on the desk.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
              {
                scene: 'classroom',
                pov: 'siti',
                caption: 'Siti did the fair thing and is watching the result of it.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'sad', size: 0.62, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'Got exactly what the others got and is still hungry.' },
              { who: 'siti', emotion: 'worried', text: 'Learning that splitting evenly is the easy decision, not the right one.' },
            ],
          },
          {
            id: 'ben',
            label: 'Noodles for Ben, buns for the other two',
            detail: '$1.50 plus $1.20 plus $0.50 of fruit. Ben eats properly; the other two do not.',
            gains: ['The person who needed it most got it', 'Nobody actually minds except in principle'],
            costs: ['Siti had to decide that Ben needed it more, out loud, in a queue', 'Ben now knows he was the charity case'],
            hinge: 'Giving more to the person who needs more is fair. Why is it so uncomfortable to do it in public?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'siti', text: 'You have the noodles. You had no breakfast.' }],
              },
              {
                scene: 'canteen',
                caption: 'Ben eats them. He says thank you twice, which is once more than normal.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'relieved', size: 0.66 }],
                props: [{ sprite: 'noodles', x: 50, y: 72, size: 2 }],
              },
              {
                scene: 'corridor',
                caption: 'Friday, Ben says he is fine before anybody asks.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.64 }],
                bubbles: [{ who: 'ben', text: 'I brought money today.' }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Ate. Also learned that people can see he does not always eat.' },
              { who: 'mei', emotion: 'calm', text: 'Had a bun and did not think about it once.' },
              { who: 'siti', emotion: 'determined', text: 'Made a call in front of people. That is the part that was hard.' },
            ],
          },
          {
            id: 'ask',
            label: 'Ask Auntie Rose if they can owe forty cents',
            detail: 'Three bowls now, forty cents tomorrow.',
            gains: ['All three eat properly today', 'Auntie Rose has heard worse'],
            costs: ['Siti owes money and has to remember', 'If she forgets, Auntie Rose stops saying yes to everybody'],
            hinge: 'Borrowing solved it today. What does it cost if they do it every week?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'auntie', at: 'right', emotion: 'calm', size: 0.68 },
                ],
                bubbles: [{ who: 'siti', text: 'Can I bring forty cents tomorrow?' }],
              },
              {
                scene: 'canteen',
                caption: 'Auntie Rose writes it on the back of a receipt. Three bowls.',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.7 }],
                props: [{ sprite: 'noodles', x: 72, y: 70, size: 2 }],
              },
              {
                scene: 'canteen',
                caption: 'Friday. Siti remembers. Forty cents on the counter before she orders anything.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'proud', size: 0.62 },
                  { who: 'auntie', at: 'right', emotion: 'happy', size: 0.68 },
                ],
                props: [{ sprite: 'coin', x: 50, y: 72, size: 1.4 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'calm', text: 'Keeps a list. Says yes to the ones who come back.' },
              { who: 'siti', emotion: 'proud', text: 'Borrowed and paid it back. That is a thing you can only learn by doing it.' },
              { who: 'ben', emotion: 'happy', text: 'Ate the same as everyone and nobody mentioned breakfast.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-maths-is-the-easy-part',
      title: 'The maths was the easy part',
      notes: [
        'Go back to the board. Every option was arithmetically correct. Say that out loud.',
        'Ask who the money belonged to. It was in Siti’s hand; that is not the same thing.',
      ],
      panels: [
        {
          scene: 'canteen',
          span: 2,
          caption: 'Every answer added up. They were not sums about money, they were sums about people.',
          figures: [
            { who: 'siti', at: 'left', emotion: 'thinking', size: 0.6 },
            { who: 'ben', at: 'centre', emotion: 'calm', size: 0.58 },
            { who: 'mei', at: 'right', emotion: 'calm', size: 0.58 },
          ],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'How much were they short of three bowls of noodles? Work it out again for me.',
      'Which option gave everybody the same? Which one gave everybody enough?',
      'Ben said he was okay with anything. Was that true?',
      'Is it kinder to give the hungry person more, or to make sure nobody is singled out?',
      'The money was in Siti’s hand. Was it hers to decide?',
    ],
    listen: [
      'Fair means equal is the starting position for most of them. Fair means enough is the move you are trying to make.',
      'Listen for anyone noticing that Ben said he was fine. People say that.',
      'If a child in your room is the Ben here, do not let the class work that out. Keep it on the characters.',
    ],
    close: 'When there is not enough, someone gets less. Pretending otherwise just means nobody chose who.',
  },
}

export default episode
