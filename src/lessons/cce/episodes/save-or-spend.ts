import type { Episode } from '../types'

/**
 * Money choices, lesson 2. Delay of gratification taught without a marshmallow
 * and without a moral: waiting is genuinely better here, and it genuinely
 * costs something, and for some children waiting is not available.
 */
const episode: Episode = {
  id: 'save-or-spend',
  title: 'Save or spend now',
  blurb: 'The small thing today or the big thing in four weeks, with the weeks actually passing.',
  minutes: 25,
  tags: ['responsibility', 'resilience', 'financial literacy', 'planning'],
  cast: ['arun', 'priya', 'mei', 'auntie'],
  cover: { scene: 'shop', faces: [{ who: 'arun', emotion: 'thinking' }, { who: 'priya', emotion: 'determined' }] },
  beats: [
    {
      id: 'the-window',
      title: 'The window',
      notes: ['Set the numbers up explicitly: $2 a week, four weeks, $8 total. Keep the arithmetic visible all lesson.'],
      panels: [
        {
          scene: 'shop',
          caption: 'Two dollars a week. The sticker set is $2. The model kit in the window is $8.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'thinking', size: 0.68 },
            { who: 'priya', at: 'right', emotion: 'thinking', size: 0.66 },
          ],
        },
        {
          scene: 'shop',
          pov: 'arun',
          caption: 'Four weeks is a month. A month is an extremely long time when you are nine.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'worried', size: 0.74 }],
          bubbles: [{ who: 'arun', text: 'Stickers now, or that in four weeks.', tone: 'think' }],
        },
      ],
      choice: {
        who: 'arun',
        prompt: 'What does Arun do with this week’s two dollars?',
        options: [
          {
            id: 'spend',
            label: 'Buy the stickers today',
            detail: 'Something real, now, that he can take to school tomorrow.',
            gains: ['Four weeks of enjoying the stickers rather than waiting', 'Something to share with friends this week'],
            costs: ['The kit stays in the window', 'Next week the same decision is harder, because the stickers are old now'],
            hinge: 'Four weeks of a small thing versus one big thing. Which is actually more value? Who decides?',
            frames: [
              {
                scene: 'shop',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'happy', size: 0.68 },
                  { who: 'auntie', at: 'right', emotion: 'calm', size: 0.7 },
                ],
                props: [{ sprite: 'sticker', x: 50, y: 76, size: 1.8 }],
              },
              {
                scene: 'classroom',
                caption: 'Monday: everyone wants one. Friday: they are stickers.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'proud', size: 0.64 },
                  { who: 'mei', at: 'right', emotion: 'happy', size: 0.62 },
                ],
              },
              {
                scene: 'shop',
                caption: 'Week four. Priya is counting out eight dollars. Arun has had four sets of stickers and has none of them left.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'proud', size: 0.66 },
                  { who: 'arun', at: 'right', emotion: 'sad', size: 0.66 },
                ],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'sad', text: 'Enjoyed four weeks and has nothing at the end of them. Both parts are real.' },
              { who: 'mei', emotion: 'happy', text: 'Got a sticker. Thinks Arun is generous, which he is.' },
            ],
          },
          {
            id: 'save',
            label: 'Put it in the tin and wait',
            detail: 'Four weeks of nothing, then the kit.',
            gains: ['The kit, which lasts', 'He finds out he can do it, which is worth more than the kit'],
            costs: ['Four weeks of watching other people buy things', 'If the kit sells out, he has waited for nothing'],
            hinge: 'Waiting worked here. Name a situation where saving up would have been the wrong call.',
            frames: [
              {
                scene: 'home',
                caption: 'Week one. Two dollars in a tin makes almost no sound.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'determined', size: 0.72 }],
                props: [{ sprite: 'coin', x: 68, y: 74, size: 1.6 }],
              },
              {
                scene: 'canteen',
                caption: 'Week two. Everyone else has the stickers. This is the hard week, not week four.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'worried', size: 0.66 },
                  { who: 'mei', at: 'right', emotion: 'happy', size: 0.62, back: true },
                ],
              },
              {
                scene: 'shop',
                caption: 'Week four. Eight dollars, counted out in coins, on the counter.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'proud', size: 0.7 },
                  { who: 'auntie', at: 'right', emotion: 'happy', size: 0.7 },
                ],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'proud', text: 'Has the kit and the knowledge that he can wait. The second one is the asset.' },
              { who: 'priya', emotion: 'calm', text: 'Did the same thing. It was easier for her, and she knows that.' },
            ],
          },
          {
            id: 'half',
            label: 'Spend one dollar, save one',
            detail: 'Half the stickers now; the kit in eight weeks instead of four.',
            gains: ['Something now and something later', 'The habit survives contact with temptation'],
            costs: ['Eight weeks is twice as long, and twice as many chances to give up', 'Neither thing feels like much at the time'],
            hinge: 'Is half-and-half the sensible middle, or the option that avoids making a decision?',
            frames: [
              {
                scene: 'shop',
                figures: [{ who: 'arun', at: 'centre', emotion: 'thinking', size: 0.7 }],
                caption: 'One dollar across the counter, one dollar back in the pocket.',
              },
              {
                scene: 'home',
                caption: 'Week six. The tin has six dollars. The kit is still there. It is taking a long time.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'worried', size: 0.72 }],
              },
              {
                scene: 'shop',
                caption: 'Week eight. He gets it. Two months is a long time to hold one plan at nine years old.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'relieved', size: 0.72 }],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'relieved', text: 'Learned the hardest version: keeping a plan going while still spending.' },
            ],
          },
        ],
      },
    },
    {
      id: 'not-the-same',
      title: 'It is not the same for everyone',
      notes: [
        'This beat exists so that the lesson is not “poor children lack willpower”. Teach it directly.',
        'Mei’s two dollars is not spare. Ask what advice makes sense for her.',
      ],
      panels: [
        {
          scene: 'home',
          pov: 'mei',
          caption: 'Mei’s two dollars is bus fare on the days it rains.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'calm', size: 0.72 }],
        },
        {
          scene: 'busstop',
          caption: 'It rained three times last month. Saving up is a different thing when the money already has a job.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'thinking', size: 0.7 }],
          bubbles: [{ who: 'mei', text: 'I can’t save what I need on Thursday.', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What did each choice cost, in money and in weeks?',
      'Arun enjoyed four weeks of stickers. Priya has a kit. Who got more? Can you argue the other way?',
      'What made week two harder than week four?',
      'Mei’s two dollars is bus fare. What advice actually helps her, and what advice would just be annoying?',
      'What is one thing you could save for, and what would make you give up?',
    ],
    listen: [
      'Expect the class to decide saving is simply correct. Push back with Mei: willpower is not the only variable.',
      'Listen for anyone planning how to survive week two. That is the real skill here.',
    ],
    close: 'Saving is a habit built out of small, boring weeks. Nobody is bad at money for finding week two hard.',
  },
}

export default episode
