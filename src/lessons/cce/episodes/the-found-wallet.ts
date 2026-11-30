import type { Episode } from '../types'

/**
 * Honesty, lesson 2. The classic found-money problem, with the owner given a
 * face and a reason. The second half of the episode replays from her side,
 * which is the part that does the work.
 */
const episode: Episode = {
  id: 'the-found-wallet',
  title: 'The found wallet',
  blurb: 'At the bus stop, with money in it. The consequence plays from the other side.',
  minutes: 20,
  tags: ['honesty', 'integrity', 'empathy', 'citizenship'],
  cast: ['mei', 'auntie', 'ben', 'teacher'],
  cover: { scene: 'busstop', faces: [{ who: 'mei', emotion: 'surprised' }, { who: 'auntie', emotion: 'worried' }] },
  beats: [
    {
      id: 'on-the-seat',
      title: 'On the seat',
      notes: [
        'Nobody is watching. Say that out loud; it is the whole condition of the episode.',
        'Resist telling them the right answer. The interesting part is what each path costs.',
      ],
      panels: [
        {
          scene: 'busstop',
          span: 2,
          caption: 'Quarter past four. Mei is the only one at the stop. There is a brown wallet on the seat.',
          figures: [{ who: 'mei', at: 'left', emotion: 'surprised', size: 0.64 }],
          props: [{ sprite: 'wallet', x: 66, y: 60, size: 2.4 }],
        },
        {
          scene: 'busstop',
          pov: 'mei',
          caption: 'Inside: a bus card, a photograph, and three ten dollar notes.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'thinking', size: 0.7 }],
          props: [{ sprite: 'note', x: 76, y: 64, size: 2 }],
        },
        {
          scene: 'busstop',
          caption: 'Nobody is at the stop. Nobody is walking past. This is a real condition of the problem.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'worried', size: 0.68 }],
        },
      ],
      choice: {
        who: 'mei',
        prompt: 'Thirty dollars and nobody watching. What does Mei do?',
        options: [
          {
            id: 'keep',
            label: 'Take the money, leave the wallet',
            detail: 'The owner gets the card and the photo back. Mei gets thirty dollars.',
            gains: ['Thirty dollars, which to Mei is about three months of saving', 'The owner still gets the hard-to-replace things'],
            costs: ['She has to have a story ready for where the money came from', 'She knows, every time she spends any of it'],
            hinge: 'She reasoned it out and the reasoning is not stupid. What is wrong with it?',
            frames: [
              {
                scene: 'busstop',
                caption: 'The wallet goes back on the seat, lighter.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'worried', size: 0.66 }],
              },
              {
                scene: 'shop',
                caption: 'Saturday. She buys the thing she has wanted since March and does not enjoy it.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
              {
                scene: 'canteen',
                caption: 'Monday. Auntie Rose is at the stall with a notice taped up. Lost wallet, brown.',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'worried', size: 0.68 }],
                props: [{ sprite: 'envelope', x: 24, y: 40, size: 1.8 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'worried', text: 'It was the morning float for the stall. She covers it from her own money.' },
              { who: 'mei', emotion: 'ashamed', text: 'Has thirty dollars and a fact about herself she did not want.' },
            ],
          },
          {
            id: 'hand-in',
            label: 'Take it to the school office',
            detail: 'All of it, in the morning.',
            gains: ['The owner gets everything back', 'Mei does not have to think about it again'],
            costs: ['She carries thirty dollars home overnight, which is its own kind of stressful', 'Nobody ever tells her who it belonged to'],
            hinge: 'She did the right thing and got nothing for it. Is that a problem with the choice, or with what we expect?',
            frames: [
              {
                scene: 'home',
                caption: 'It sits on her desk overnight. She checks it twice.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'worried', size: 0.66 }],
                props: [{ sprite: 'wallet', x: 72, y: 64, size: 2 }],
              },
              {
                scene: 'classroom',
                caption: 'In the office at seven forty. The lady writes her name in a book and that is it.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.66 },
                ],
              },
              {
                scene: 'canteen',
                caption: 'Thursday. Auntie Rose puts an extra bun on her tray and does not explain why.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'surprised', size: 0.62 },
                  { who: 'auntie', at: 'right', emotion: 'happy', size: 0.68 },
                ],
                props: [{ sprite: 'bun', x: 50, y: 70, size: 1.6 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'relieved', text: 'Got the float back. Found out who handed it in and said nothing about it.' },
              { who: 'mei', emotion: 'calm', text: 'Not rewarded, exactly. Just not carrying anything.' },
            ],
          },
          {
            id: 'wait',
            label: 'Wait at the stop with it',
            detail: 'Whoever lost it might come back.',
            gains: ['If they come back, they get it in their hand in ten minutes', 'Nobody else picks it up in the meantime'],
            costs: ['She waits forty minutes and gets home late', 'Nobody comes, and she still has to decide'],
            hinge: 'Waiting felt like the kindest option. What did it actually achieve?',
            frames: [
              {
                scene: 'busstop',
                caption: 'Four twenty. Four thirty-five. Four fifty.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'worried', size: 0.66 }],
                drift: 'in',
              },
              {
                scene: 'busstop',
                caption: 'Nobody comes. She still has a wallet and now she is also late.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'She hands it in the next morning anyway. The forty minutes did nothing except make her late.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'calm', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'thinking', text: 'Learned that kind and useful are not always the same thing.' },
              { who: 'auntie', emotion: 'worried', text: 'Had gone the other way looking for it. Would never have come back to that stop.' },
            ],
          },
        ],
      },
    },
    {
      id: 'from-her-side',
      title: 'From the other side',
      notes: [
        'Replay the same afternoon from Auntie Rose. Do not comment while it plays.',
        'Then ask the keep-it group whether they would make the same choice now. Let them change their minds without being told off.',
      ],
      panels: [
        {
          scene: 'canteen',
          pov: 'auntie',
          span: 2,
          caption: 'Half past four. Auntie Rose puts her hand in her bag and the wallet is not in it.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'scared', size: 0.66 }],
        },
        {
          scene: 'busstop',
          pov: 'auntie',
          caption: 'Thirty dollars is the float for tomorrow. Without it she cannot give anybody change before eight.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'worried', size: 0.68 }],
        },
        {
          scene: 'canteen',
          pov: 'auntie',
          caption: 'The photograph is of her daughter at nine. There is no other copy.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'sad', size: 0.7 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What was in the wallet? All three things.',
      'Does it change anything that nobody was watching?',
      'Mei handed it in and nobody thanked her. Is that unfair?',
      'Which was worth more to Auntie Rose, the thirty dollars or the photograph?',
      'If you found it this afternoon, where exactly would you take it?',
    ],
    listen: [
      'Nobody was watching is the honest difficulty. Do not skip past it; a class that cannot say it out loud is just guessing what you want to hear.',
      'The replay usually moves two or three children. Let them move without making them announce it.',
      'The last question should get a real place and a real person, not "an adult".',
    ],
    close: 'Honest is not a thing you are. It is a thing you are at quarter past four when there is nobody at the bus stop.',
  },
}

export default episode
