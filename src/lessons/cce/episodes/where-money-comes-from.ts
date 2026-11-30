import type { Episode } from '../types'

/**
 * Money choices, lesson 5. The careful one. Children already know who in the
 * room has more; what they do not have is a way to talk about it that is not
 * either pity or blame. No child in this episode is at fault for what they
 * have, and that is stated rather than implied.
 */
const episode: Episode = {
  id: 'where-money-comes-from',
  title: 'Where money comes from',
  blurb: 'Work, gifts, allowance — and why classmates have different amounts through no decision of their own.',
  minutes: 20,
  tags: ['financial literacy', 'empathy', 'fairness', 'citizenship'],
  cast: ['nadia', 'ben', 'priya', 'auntie', 'teacher'],
  cover: { scene: 'shop', faces: [{ who: 'nadia', emotion: 'thinking' }, { who: 'ben', emotion: 'calm' }] },
  beats: [
    {
      id: 'four-pockets',
      title: 'Four pockets',
      notes: [
        'No hands up about real allowances. Ever. Keep every number on the characters.',
        'The three sources: somebody worked for it, somebody gave it, somebody saved it. Build that list on the board.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Monday morning. Four people, four amounts, and none of them decided it.',
          figures: [
            { who: 'nadia', at: 'far-left', emotion: 'calm', size: 0.58 },
            { who: 'priya', at: 'left', emotion: 'calm', size: 0.58 },
            { who: 'ben', at: 'right', emotion: 'calm', size: 0.58 },
          ],
        },
        {
          scene: 'classroom',
          caption: 'Nadia has five dollars. Her mother puts it in her bag on Monday.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'calm', size: 0.68 }],
          props: [{ sprite: 'note', x: 74, y: 62, size: 2 }],
        },
        {
          scene: 'shop',
          caption: 'Priya has three dollars and fifty. She stacks boxes at her uncle’s shop on Sunday morning.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'determined', size: 0.66 }],
          props: [{ sprite: 'basket', x: 72, y: 66, size: 2.2 }],
        },
        {
          scene: 'home',
          caption: 'Ben has one dollar twenty, left over from last week. There is no Monday money in his house at the moment.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'calm', size: 0.68 }],
          props: [{ sprite: 'tin', x: 72, y: 64, size: 2 }],
        },
      ],
    },
    {
      id: 'the-question',
      title: 'The question somebody asks',
      notes: [
        'Nadia is not being cruel. She genuinely does not know, and that is the honest starting point for most nine-year-olds.',
        'Let the class sit with the fact that the question itself is the harm, whatever the answer is.',
      ],
      panels: [
        {
          scene: 'canteen',
          caption: 'Wednesday. Ben is not buying anything, for the third day.',
          figures: [
            { who: 'ben', at: 'left', emotion: 'calm', size: 0.62 },
            { who: 'nadia', at: 'right', emotion: 'thinking', size: 0.62 },
          ],
        },
        {
          scene: 'canteen',
          pov: 'nadia',
          figures: [
            { who: 'nadia', at: 'left', emotion: 'calm', size: 0.64 },
            { who: 'ben', at: 'right', emotion: 'surprised', size: 0.64 },
          ],
          bubbles: [{ who: 'nadia', text: 'Why do you never buy anything?' }],
        },
      ],
      choice: {
        who: 'nadia',
        prompt: 'Ben has gone quiet. What does Nadia do next?',
        options: [
          {
            id: 'push',
            label: 'Ask again, properly this time',
            detail: 'She thinks she is being friendly. She is also not letting it go.',
            gains: ['She finds out something true about someone she sits next to every day'],
            costs: ['Ben has to say it out loud in a canteen', 'He will sit somewhere else on Thursday'],
            hinge: 'Nadia wanted to understand. Does wanting to understand give you the right to ask?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'ashamed', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'No but really, why?' }],
              },
              {
                scene: 'canteen',
                caption: 'Ben says it in four words. Two other people hear.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'hurt', size: 0.68 }],
                bubbles: [{ who: 'ben', text: 'We do not have it.' }],
              },
              {
                scene: 'canteen',
                caption: 'Thursday. Ben eats at the far table.',
                figures: [{ who: 'ben', at: 'far-right', emotion: 'sad', size: 0.6 }],
                drift: 'right',
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'hurt', text: 'Told the truth and lost the seat he used to sit in.' },
              { who: 'nadia', emotion: 'ashamed', text: 'Got her answer. Did not want it like that.' },
            ],
          },
          {
            id: 'drop',
            label: 'Say sorry and change the subject',
            detail: 'She noticed his face and stopped.',
            gains: ['Ben is not made to explain his family in a canteen', 'They are still sitting together on Thursday'],
            costs: ['Nadia still does not understand, so she will probably ask somebody else'],
            hinge: 'Dropping it was kind. Is there anything she has to do now, or is stopping enough?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'relieved', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'Sorry. Forget it.' }],
              },
              {
                scene: 'canteen',
                caption: 'She buys one packet of biscuits and opens it in the middle of the table, which is what she always does.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'calm', size: 0.62 },
                ],
                props: [{ sprite: 'biscuit', x: 50, y: 72, size: 1.6 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Nothing was said. That was the good outcome.' },
              { who: 'nadia', emotion: 'thinking', text: 'Still wondering. Will ask her mother tonight instead, which is the right place.' },
            ],
          },
          {
            id: 'ask-adult',
            label: 'Ask Ms Lim about money instead',
            detail: 'Not about Ben. About why people have different amounts.',
            gains: ['She gets a real answer without anybody being the example', 'The question comes back to the whole class, not one child'],
            costs: ['It is slower, and she has to hold the question all afternoon'],
            hinge: 'Same curiosity, different target. Why does that change everything?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'thinking', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.68 },
                ],
                bubbles: [{ who: 'nadia', text: 'Why do people have different amounts of money?' }],
              },
              {
                scene: 'classroom',
                caption: 'Ms Lim puts three words on the board: work, gifts, luck. Then she adds a fourth: time.',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Nobody in the room has to say which of the four words is theirs.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'priya', at: 'centre', emotion: 'calm', size: 0.6 },
                  { who: 'nadia', at: 'right', emotion: 'thinking', size: 0.6 },
                ],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'thinking', text: 'Understands more than she would have, and nobody paid for it.' },
              { who: 'ben', emotion: 'calm', text: 'Heard the whole conversation and was not in it.' },
              { who: 'priya', emotion: 'proud', text: 'Realises that her Sunday mornings are one of the four words.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-shop',
      title: 'Sunday morning',
      notes: [
        'Close on work, so the episode does not end on lack. Priya earns hers and it costs her a morning.',
        'Good place to ask what jobs the children already do at home that nobody pays for.',
      ],
      panels: [
        {
          scene: 'shop',
          span: 2,
          caption: 'Priya is at the shop at eight on a Sunday. Three and a half hours, three dollars fifty.',
          figures: [
            { who: 'priya', at: 'left', emotion: 'determined', size: 0.62 },
            { who: 'auntie', at: 'right', emotion: 'happy', size: 0.66 },
          ],
          props: [{ sprite: 'basket', x: 50, y: 70, size: 2 }],
        },
        {
          scene: 'shop',
          pov: 'priya',
          caption: 'She knows exactly how long a dollar takes. Most people in her class do not.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'proud', size: 0.7 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Where did each of the three get their money? Say all three.',
      'Did any of them choose how much they get?',
      'Nadia asked Ben a question. What was wrong with it, if she was only curious?',
      'Priya worked three and a half hours for three dollars fifty. Does that change how she spends it?',
      'What is something you could say instead, if you notice a friend never buys anything?',
    ],
    listen: [
      'Watch hard for the class turning this into pity for Ben. The target is understanding, not sympathy.',
      'If anyone says Ben’s family should work harder, slow down and go back to the word luck on the board.',
      'The last question is the one worth time. Collect three real sentences and keep them.',
    ],
    close: 'Nobody in that room picked what was in their bag on Monday. What you do about what is in yours is the part you pick.',
  },
  teacherNotes: [
    'Never ask children to share their own allowance in this lesson. The characters carry all the numbers for a reason.',
  ],
}

export default episode
