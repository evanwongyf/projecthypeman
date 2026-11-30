import type { Episode } from '../types'

/**
 * Honesty, lesson 3. A friend asks for your answers. Every path costs the
 * friendship something, which is the honest shape of this problem and the
 * reason children find it so hard.
 */
const episode: Episode = {
  id: 'copying',
  title: 'Copying',
  blurb: 'A friend asks for your answers before the test. Both paths cost something, which is the point.',
  minutes: 25,
  tags: ['integrity', 'friendship', 'responsibility', 'courage'],
  cast: ['priya', 'nadia', 'teacher', 'mei'],
  cover: { scene: 'classroom', faces: [{ who: 'priya', emotion: 'worried' }, { who: 'nadia', emotion: 'scared' }] },
  beats: [
    {
      id: 'the-ask',
      title: 'Four minutes before',
      notes: [
        'Nadia is not lazy. Establish that before the choice or the class will take the easy route.',
        'Keep the friendship in view. Priya is not choosing between right and wrong; she is choosing what to spend.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Spelling test in four minutes. Nadia has not learned any of them. Her week has been bad in ways she has not talked about.',
          figures: [
            { who: 'priya', at: 'left', emotion: 'calm', size: 0.62 },
            { who: 'nadia', at: 'right', emotion: 'scared', size: 0.62 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'nadia',
          caption: 'Last time she got four. Her mother said what she says.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'worried', size: 0.7 }],
        },
        {
          scene: 'classroom',
          figures: [
            { who: 'nadia', at: 'left', emotion: 'scared', size: 0.64 },
            { who: 'priya', at: 'right', emotion: 'surprised', size: 0.64 },
          ],
          bubbles: [{ who: 'nadia', text: 'Just move your arm. Please.' }],
        },
      ],
      choice: {
        who: 'priya',
        prompt: 'Nadia is her closest friend and the test starts in four minutes. What does Priya do?',
        options: [
          {
            id: 'let',
            label: 'Move her arm',
            detail: 'Say nothing, look forward.',
            gains: ['Nadia gets fifteen out of twenty instead of four', 'Nothing has to be said and the friendship is not tested'],
            costs: ['Nadia still cannot spell any of them, and the next test is harder', 'If they are caught it is both of them'],
            hinge: 'Priya helped. Did she help Nadia, or did she help this afternoon?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Fifteen out of twenty. Nobody notices anything.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'relieved', size: 0.62 },
                  { who: 'priya', at: 'right', emotion: 'worried', size: 0.62 },
                ],
              },
              {
                scene: 'classroom',
                caption: 'Two weeks later. Same list, harder words, and Nadia is sitting somewhere else.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'scared', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Six out of twenty. Ms Lim looks at the two scores next to each other for a long time.',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'thinking', size: 0.64 }],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'ashamed', text: 'Got a mark she could not get again. That is worse than the four.' },
              { who: 'priya', emotion: 'worried', text: 'Helped and made it worse. Both things are true and she can feel both.' },
            ],
          },
          {
            id: 'refuse',
            label: 'Say no',
            detail: 'Quietly, before the papers come round.',
            gains: ['Priya’s mark is hers and Nadia’s mark is Nadia’s', 'Ms Lim finds out that Nadia cannot do it, which is the only way it gets fixed'],
            costs: ['Nadia does not speak to her for three days', 'Nadia gets four out of twenty and it is horrible'],
            hinge: 'Saying no cost a friendship three days. What did it buy?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'nadia', at: 'right', emotion: 'angry', size: 0.64 },
                ],
                bubbles: [{ who: 'priya', text: 'No. Sorry.' }],
              },
              {
                scene: 'classroom',
                caption: 'Four out of twenty. Nadia does not look at her for the rest of the day.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'hurt', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Thursday. Ms Lim keeps Nadia back for ten minutes and they start again from the beginning.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'nadia', at: 'right', emotion: 'thinking', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'thinking', text: 'Angry for three days. Can spell eleven of them by the end of the month.' },
              { who: 'priya', emotion: 'sad', text: 'Did the right thing and spent three days being hated for it.' },
            ],
          },
          {
            id: 'after',
            label: 'Say no, and offer the other thing',
            detail: 'No to now. Yes to lunchtime, every day this week.',
            gains: ['Nadia is not abandoned, which is what she is actually afraid of', 'Nadia can spell them by Friday because somebody taught her'],
            costs: ['Priya gives up her lunchtimes', 'Nadia still gets four today, and today still hurts'],
            hinge: 'The hardest version is not refusing. It is refusing and then showing up. Why do people skip the second half?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'nadia', at: 'right', emotion: 'surprised', size: 0.64 },
                ],
                bubbles: [{ who: 'priya', text: 'No. But I will do them with you at lunch.' }],
              },
              {
                scene: 'library',
                caption: 'Four lunchtimes. It is boring and Priya misses two games of football.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'nadia', at: 'right', emotion: 'determined', size: 0.62 },
                ],
                props: [{ sprite: 'book', x: 50, y: 68, size: 1.8 }],
              },
              {
                scene: 'classroom',
                caption: 'Friday. Sixteen out of twenty, and it is hers.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'proud', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'proud', text: 'Has a mark nobody can take off her, and a friend who did not just say no.' },
              { who: 'priya', emotion: 'calm', text: 'Spent four lunchtimes. Cheaper than three days of silence, as it turned out.' },
              { who: 'mei', emotion: 'surprised', text: 'Asks if she can come too. Three of them by Thursday.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-mark',
      title: 'What a mark is for',
      notes: [
        'Ask what a test is actually for. Most will say to get a good mark. Push until somebody says so the teacher knows what you cannot do.',
        'That reframing makes copying a different kind of wrong: it hides the thing that needed help.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'A mark is a message to the teacher about what you cannot do yet. A copied mark sends the wrong message.',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
        {
          scene: 'classroom',
          pov: 'nadia',
          caption: 'Which is why the fifteen was worse than the four. The four would have got her help in October.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'thinking', size: 0.68 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Why did Nadia ask? Give me a reason that is not lazy.',
      'Who is harmed if Priya moves her arm? Name everybody.',
      'What is a test actually for?',
      'Which option cost Priya the most? Which cost Nadia the most?',
      'Your friend asks you tomorrow. Say the sentence you would use.',
    ],
    listen: [
      'If the class reaches for cheating is wrong and stops, go back to question one. The reason matters.',
      'The third option is not the obvious right answer; it is expensive. Make sure they price it honestly.',
      'For the last question, insist on words a child would really say. Short is better.',
    ],
    close: 'Saying no is half of it. The other half is what you offer instead, and that half is the one that costs you something.',
  },
}

export default episode
