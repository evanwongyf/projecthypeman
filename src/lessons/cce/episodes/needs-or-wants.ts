import type { Episode } from '../types'

/**
 * Money choices, lesson 3. The sorting itself is easy and takes four minutes.
 * The episode is really about the disputed ones, where the honest answer is
 * that it depends on whose life you are sorting for.
 */
const episode: Episode = {
  id: 'needs-or-wants',
  title: 'Needs or wants',
  blurb: 'Sort them, then defend the disputed one: an umbrella, a birthday present, a pair of shoes that fit.',
  minutes: 20,
  tags: ['financial literacy', 'judgement', 'empathy', 'fairness'],
  cast: ['priya', 'ben', 'nadia', 'siti', 'teacher'],
  cover: { scene: 'shop', faces: [{ who: 'priya', emotion: 'thinking' }, { who: 'ben', emotion: 'worried' }] },
  beats: [
    {
      id: 'the-easy-ones',
      title: 'The easy ones',
      notes: [
        'Do the first four fast, as a class, out loud. They are easy on purpose and build the habit.',
        'Then slow right down. Everything after this is arguable.',
      ],
      panels: [
        {
          scene: 'shop',
          span: 2,
          caption: 'Four things on the counter. Rice. A lollipop. School shoes. A fourth packet of stickers.',
          props: [
            { sprite: 'bread', x: 22, y: 60, size: 2 },
            { sprite: 'lollipop', x: 42, y: 62, size: 1.8 },
            { sprite: 'sock', x: 60, y: 62, size: 1.8 },
            { sprite: 'sticker', x: 78, y: 62, size: 1.8 },
          ],
          figures: [{ who: 'priya', at: 'far-left', emotion: 'calm', size: 0.5 }],
        },
        {
          scene: 'shop',
          caption: 'Everybody gets these right. Two needs, two wants, four minutes.',
          figures: [
            { who: 'priya', at: 'left', emotion: 'happy', size: 0.64 },
            { who: 'nadia', at: 'right', emotion: 'proud', size: 0.64 },
          ],
          bubbles: [{ who: 'nadia', text: 'This is easy.' }],
        },
      ],
    },
    {
      id: 'the-umbrella',
      title: 'The umbrella',
      notes: [
        'Hold the vote before the discussion. Count hands and write the numbers up.',
        'The point is not the answer. It is that two sensible people can put the same object in different piles.',
      ],
      panels: [
        {
          scene: 'busstop',
          caption: 'It rains here most afternoons. An umbrella is four dollars.',
          props: [{ sprite: 'umbrella', x: 50, y: 56, size: 2.6 }],
          figures: [{ who: 'ben', at: 'left', emotion: 'worried', size: 0.6 }],
        },
        {
          scene: 'busstop',
          pov: 'ben',
          caption: 'Ben walks twelve minutes home. Nadia is picked up at the gate.',
          figures: [
            { who: 'ben', at: 'left', emotion: 'thinking', size: 0.64 },
            { who: 'nadia', at: 'far-right', emotion: 'calm', size: 0.6, back: true },
          ],
        },
      ],
      choice: {
        who: 'priya',
        prompt: 'Priya has to put the umbrella in one pile. Which one?',
        options: [
          {
            id: 'need',
            label: 'Need',
            detail: 'Because Ben walks, and being wet for twelve minutes twice a week is not nothing.',
            gains: ['It takes Ben’s actual week seriously', 'Nobody has to explain why they are wet'],
            costs: ['If everything that makes life harder is a need, the word stops sorting anything'],
            hinge: 'If the umbrella is a need for Ben and not for Nadia, is it the object that changes or the person?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Priya puts it under need. Nadia says that is wrong, you can just get wet.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'nadia', at: 'right', emotion: 'surprised', size: 0.64 },
                ],
              },
              {
                scene: 'classroom',
                caption: 'Ben does not say anything. He is the only one in the room who walks.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Somebody put it in the right pile without him having to explain why.' },
              { who: 'nadia', emotion: 'thinking', text: 'Has never had to think about the walk home.' },
            ],
          },
          {
            id: 'want',
            label: 'Want',
            detail: 'Because you do not actually die of rain.',
            gains: ['Keeps need meaning the small hard list: food, a roof, shoes that fit', 'Easy to apply and hard to argue with'],
            costs: ['It is a want right up until Ben is sitting in wet clothes for the afternoon'],
            hinge: 'Strict definitions are fair and also cold. Where is the line?',
            frames: [
              {
                scene: 'classroom',
                caption: 'It goes under want. Four people agree immediately.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'nadia', at: 'right', emotion: 'happy', size: 0.64 },
                ],
              },
              {
                scene: 'busstop',
                caption: 'Thursday it rains hard. Ben waits twenty minutes under the shelter and gets home late.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.66 }],
                drift: 'in',
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'Did not argue. Has stopped expecting his week to be the one being sorted.' },
              { who: 'priya', emotion: 'thinking', text: 'Used the rule properly and still feels like she got it wrong.' },
            ],
          },
          {
            id: 'depends',
            label: 'Put it between the two piles',
            detail: 'And say out loud who it is a need for.',
            gains: ['Both answers stay true', 'The class has to say whose life they are sorting for'],
            costs: ['Harder to mark', 'Somebody will say she is avoiding the question'],
            hinge: 'Is “it depends” an answer or a dodge? Make them defend it.',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'teacher', at: 'right', emotion: 'happy', size: 0.68 },
                ],
                bubbles: [{ who: 'priya', text: 'Need if you walk. Want if you get picked up.' }],
              },
              {
                scene: 'classroom',
                caption: 'Ms Lim writes both on the board. Nobody has to say which one they are.',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Not pointed at. Still counted.' },
              { who: 'siti', emotion: 'thinking', text: 'Realises half the list would move if you sorted it for her grandmother.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-present',
      title: 'The birthday present',
      notes: [
        'Second disputed object, and the one where the class usually splits hardest.',
        'If they are confident it is a want, ask what happens to the child who turns up with nothing, three times a year.',
      ],
      panels: [
        {
          scene: 'shop',
          span: 2,
          caption: 'Three dollars for a present, for a party on Saturday. Priya has six dollars for the whole week.',
          props: [{ sprite: 'note', x: 70, y: 66, size: 2.2 }],
          figures: [{ who: 'priya', at: 'left', emotion: 'thinking', size: 0.62 }],
        },
        {
          scene: 'shop',
          pov: 'priya',
          caption: 'Nothing bad happens if she goes without one. Nothing visible, anyway.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'worried', size: 0.7 }],
          bubbles: [{ who: 'priya', text: 'Everyone will see.', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Name two things that were easy to sort. Why were they easy?',
      'Which object did this class argue about most?',
      'Can something be a need for one person and a want for another? Give me an example that is not the umbrella.',
      'Is belonging a need? Think about the birthday present before you answer.',
      'Who decides what counts as a need in your house?',
    ],
    listen: [
      'Watch for the class sorting for an imaginary average child. Push them to sort for a specific one.',
      'The birthday present usually exposes the gap between physical needs and social ones. Let that sit; do not resolve it.',
      'If a child says their family cannot afford something, move on gently and do not make them the example.',
    ],
    close: 'Needs and wants is a useful sort and a rough one. The interesting part is always the thing that will not stay in its pile.',
  },
}

export default episode
