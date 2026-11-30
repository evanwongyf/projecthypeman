import type { Episode } from '../types'

/**
 * Honesty, lesson 4. Every sentence in this episode is true. The episode is
 * about the shape of a story rather than the facts in it, which is harder and
 * much more common than lying.
 */
const episode: Episode = {
  id: 'half-the-truth',
  title: 'Half the truth',
  blurb: 'A story that is technically accurate and leaves out the part that matters.',
  minutes: 20,
  tags: ['honesty', 'integrity', 'responsibility', 'critical thinking'],
  cast: ['arun', 'ben', 'teacher', 'siti'],
  cover: { scene: 'classroom', faces: [{ who: 'arun', emotion: 'worried' }, { who: 'teacher', emotion: 'thinking' }] },
  beats: [
    {
      id: 'what-happened',
      title: 'What actually happened',
      notes: [
        'Play the real version first with no commentary. Four panels, no words from anybody.',
        'The class needs the full version in their heads so they can hear what is missing later.',
      ],
      panels: [
        {
          scene: 'classroom',
          caption: 'Arun is annoyed about something that happened at break.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'angry', size: 0.68 }],
        },
        {
          scene: 'classroom',
          caption: 'He swings his bag onto the desk harder than he needs to.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'angry', size: 0.66 }],
          props: [{ sprite: 'bag', x: 62, y: 64, size: 2 }],
          sfx: 'thump',
        },
        {
          scene: 'classroom',
          caption: 'Ben is walking past with the tray of glue pots.',
          figures: [
            { who: 'ben', at: 'left', emotion: 'calm', size: 0.62 },
            { who: 'arun', at: 'right', emotion: 'angry', size: 0.62 },
          ],
          props: [{ sprite: 'tray', x: 30, y: 62, size: 2 }],
        },
        {
          scene: 'classroom',
          caption: 'The bag catches the tray. Eleven glue pots, and one of them goes under the shelf.',
          sfx: 'crash',
          figures: [
            { who: 'ben', at: 'left', emotion: 'surprised', size: 0.62 },
            { who: 'arun', at: 'right', emotion: 'scared', size: 0.62 },
          ],
        },
      ],
    },
    {
      id: 'the-telling',
      title: 'What he says',
      notes: [
        'Read Arun’s version out loud twice. Ask the class to raise a hand when a sentence is false. No hand should go up.',
        'Then ask what is missing. That is the skill.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Ms Lim asks what happened. Every word Arun says is true.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'worried', size: 0.62 },
            { who: 'teacher', at: 'right', emotion: 'calm', size: 0.66 },
          ],
          bubbles: [{ who: 'arun', text: 'Ben was carrying the tray and it went everywhere.' }],
        },
        {
          scene: 'classroom',
          pov: 'ben',
          caption: 'Ben was carrying the tray. It did go everywhere. Ben is now the boy who dropped the glue.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'surprised', size: 0.7 }],
        },
      ],
      choice: {
        who: 'arun',
        prompt: 'Ms Lim has turned to Ben. Arun has about three seconds. What does he do?',
        options: [
          {
            id: 'let-it-stand',
            label: 'Let it stand',
            detail: 'He did not lie. He just stopped talking.',
            gains: ['Nothing happens to him', 'He genuinely did not say anything untrue, and he will hold on to that'],
            costs: ['Ben cleans it up and misses the start of the next lesson', 'Arun has to keep not-saying it every day after that'],
            hinge: 'He told no lies. Is this the same as being honest? Make them argue it.',
            frames: [
              {
                scene: 'classroom',
                caption: 'Ben picks up eleven glue pots on his own.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Thursday. Ben is not allowed to carry things any more. Nobody remembers deciding that.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'ashamed', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.64 },
                ],
              },
              {
                scene: 'corridor',
                caption: 'Arun does not think about it much. Ben thinks about it on Thursday, and again in March.',
                figures: [{ who: 'arun', at: 'left', emotion: 'calm', size: 0.6 }, { who: 'ben', at: 'far-right', emotion: 'sad', size: 0.6 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'ashamed', text: 'Carries a small reputation he did not earn, in a place he cannot argue with.' },
              { who: 'arun', emotion: 'calm', text: 'Not punished, not caught, and slightly different for the rest of the year.' },
            ],
          },
          {
            id: 'add-it',
            label: 'Add the missing sentence',
            detail: 'Six more words, now, in front of everyone.',
            gains: ['Ben is not the boy who dropped the glue', 'It is over in one minute instead of going on for months'],
            costs: ['He is in trouble, properly, and loses his break', 'He has to say it after already having said the other version'],
            hinge: 'He had already told the half version. Why is correcting yourself harder than getting it right first time?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'teacher', at: 'right', emotion: 'surprised', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'My bag hit the tray. It was me.' }],
              },
              {
                scene: 'classroom',
                caption: 'He misses break and picks up eleven glue pots. Ben helps anyway.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'ashamed', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'calm', size: 0.62 },
                ],
              },
              {
                scene: 'corridor',
                caption: 'Nobody mentions it again, which is what finished things do.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'ben', at: 'right', emotion: 'calm', size: 0.6 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Helped pick them up and was not the one who dropped them. Different week entirely.' },
              { who: 'arun', emotion: 'ashamed', text: 'Lost a break. Did not lose anything else.' },
            ],
          },
          {
            id: 'later',
            label: 'Tell her afterwards, privately',
            detail: 'Not in front of the class. At the end of the day.',
            gains: ['It gets fixed and nobody is humiliated in front of thirty people'],
            costs: ['Ben spends the whole day as the boy who dropped the glue', 'Some of the class never hear the correction'],
            hinge: 'Same truth, six hours later. What does the delay cost, and who pays it?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Ten past three. The room is empty.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'It was my bag. This morning.' }],
              },
              {
                scene: 'classroom',
                caption: 'She sorts it out with Ben in the morning. Four people in the class still think it was him.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'thinking', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'thinking', text: 'Believed by the adult, and still the glue boy to four of his classmates.' },
              { who: 'arun', emotion: 'calm', text: 'Fixed it the easier way and knows that is what he did.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-test',
      title: 'The test for this one',
      notes: [
        'The test: would they be surprised later? If yes, something is missing.',
        'Useful place to point out that adults do this version constantly, which is why it is worth naming.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Not: is every sentence true. The question is: if they found out the rest, would they feel lied to?',
          figures: [{ who: 'siti', at: 'centre', emotion: 'thinking', size: 0.64 }],
        },
        {
          scene: 'classroom',
          caption: 'True sentences, arranged to give somebody the wrong picture. It has a name, and the name is lying.',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Did Arun say anything untrue? Check every sentence.',
      'What did he leave out?',
      'Ms Lim ended up with the wrong picture. Who gave it to her?',
      'What is the question you can ask yourself to catch this one?',
      'Tell me about a time a true story gave someone the wrong idea. It does not have to be about you.',
    ],
    listen: [
      'Some children will defend Arun hard on the technicality. That is a good argument to have; do not shut it down quickly.',
      'The would-they-feel-lied-to test is the takeaway. Get it in their words, not yours.',
      'Watch the half of the class who go quiet. This one lands privately.',
    ],
    close: 'You can mislead somebody without ever saying a false word. The person listening cannot tell the difference, and neither, after a while, can you.',
  },
}

export default episode
