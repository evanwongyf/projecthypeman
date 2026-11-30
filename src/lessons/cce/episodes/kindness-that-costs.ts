import type { Episode } from '../types'

/**
 * Care, lesson 5, and the last episode in the programme. The one that argues
 * with the easy version of kindness taught everywhere else: the kindness that
 * counts is the kind you have to give something up for, and the price is
 * usually status rather than money.
 */
const episode: Episode = {
  id: 'kindness-that-costs',
  title: 'Kindness that costs something',
  blurb: 'The version that requires giving up time, status, or being right.',
  minutes: 25,
  tags: ['care', 'courage', 'empathy', 'integrity'],
  cast: ['nadia', 'siti', 'daniel', 'arun', 'mei'],
  cover: { scene: 'playground', faces: [{ who: 'nadia', emotion: 'determined' }, { who: 'daniel', emotion: 'relieved' }] },
  beats: [
    {
      id: 'the-free-kind',
      title: 'The free kind',
      notes: [
        'Start with the easy version and do not sneer at it. Holding a door is good. It is just not the lesson.',
        'Ask what each of these cost the person doing it. The answer every time is nothing.',
      ],
      panels: [
        {
          scene: 'corridor',
          span: 2,
          caption: 'Three kind things happened before nine o’clock. All of them were free.',
          figures: [
            { who: 'mei', at: 'left', emotion: 'happy', size: 0.6 },
            { who: 'arun', at: 'centre', emotion: 'happy', size: 0.6 },
            { who: 'siti', at: 'right', emotion: 'happy', size: 0.6 },
          ],
        },
        {
          scene: 'classroom',
          caption: 'A held door. A borrowed rubber. Somebody said good morning. All good. All free.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
      ],
    },
    {
      id: 'the-expensive-kind',
      title: 'The kind with a price on it',
      notes: [
        'Nadia is the popular one here. That is what makes the price real.',
        'The price in this episode is not money. Name it with the class: it is standing.',
      ],
      panels: [
        {
          scene: 'playground',
          span: 2,
          caption: 'Lunchtime. Four of them have been doing an impression of Daniel’s accent for two days. It is accurate and it is funny.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'happy', size: 0.6 },
            { who: 'nadia', at: 'centre', emotion: 'calm', size: 0.62 },
            { who: 'daniel', at: 'far-right', emotion: 'hurt', size: 0.58, back: true },
          ],
        },
        {
          scene: 'playground',
          pov: 'nadia',
          caption: 'Nadia started it on Monday. She is also the only one who can stop it.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'thinking', size: 0.68 }],
          bubbles: [{ who: 'nadia', text: 'He is laughing as well.', tone: 'think' }],
        },
        {
          scene: 'playground',
          pov: 'daniel',
          caption: 'Daniel is laughing. He worked out on Monday that laughing is cheaper than not laughing.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'hurt', size: 0.7 }],
        },
      ],
      choice: {
        who: 'nadia',
        prompt: 'Nadia started it, and she could end it in one sentence. What does she do?',
        options: [
          {
            id: 'quietly',
            label: 'Say sorry to Daniel privately',
            detail: 'After school, where nobody can hear.',
            gains: ['Daniel hears it, and it is real', 'Nadia keeps her standing with the group'],
            costs: ['The impression carries on tomorrow, because nothing public changed', 'Daniel now knows she knows, and does it anyway'],
            hinge: 'A private apology for a public thing. What does it fix and what does it leave?',
            frames: [
              {
                scene: 'busstop',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'ashamed', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'Sorry about the thing. It was not funny.' }],
              },
              {
                scene: 'playground',
                caption: 'Wednesday lunch. Arun does it again. Nadia does not join in and does not stop it either.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'happy', size: 0.6 },
                  { who: 'daniel', at: 'right', emotion: 'sad', size: 0.6 },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'sad', text: 'Has an apology and still has Wednesday.' },
              { who: 'nadia', emotion: 'ashamed', text: 'Paid nothing for it, which she can feel.' },
            ],
          },
          {
            id: 'publicly',
            label: 'Stop it in front of everyone',
            detail: 'Where she started it. Where it costs something.',
            gains: ['It stops the same day', 'Daniel does not have to do the laughing thing any more'],
            costs: ['Arun says she is being boring, and for about two days he is right about how it feels', 'She is the one who ended the joke, and that is a position with a price'],
            hinge: 'Same words, different audience, completely different price. Why is the expensive version the one that works?',
            frames: [
              {
                scene: 'playground',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'arun', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'I started it and I am stopping it. Leave it now.' }],
              },
              {
                scene: 'playground',
                caption: 'Two days of it being slightly awkward. Then nothing.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'arun', at: 'right', emotion: 'calm', size: 0.6 },
                ],
              },
              {
                scene: 'canteen',
                caption: 'Daniel stops laughing at it, because there is nothing to laugh at.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'relieved', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'Did not have to say a word. Somebody else spent it for him.' },
              { who: 'nadia', emotion: 'determined', text: 'Lost two days of being the funny one. Got something she did not have before.' },
              { who: 'siti', emotion: 'surprised', text: 'Had wanted to say it since Monday and did not have the standing to.' },
            ],
          },
          {
            id: 'swap',
            label: 'Turn it round onto herself',
            detail: 'Do an impression of her own accent instead. Same joke, different target.',
            gains: ['It ends without anybody being told off', 'The group keeps the joke and Daniel is out of it'],
            costs: ['She is now the one being laughed at, which is the actual price', 'It only works if she can carry it, and not everybody can'],
            hinge: 'She paid with her own standing instead of Arun’s. Is that cleverer, or just easier?',
            frames: [
              {
                scene: 'playground',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'arun', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'Do mine. Mine is worse.' }],
              },
              {
                scene: 'playground',
                caption: 'They do. It is funnier. The Daniel thing is gone by Thursday because it got boring.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'happy', size: 0.6 },
                  { who: 'daniel', at: 'right', emotion: 'happy', size: 0.6 },
                ],
              },
              {
                scene: 'corridor',
                caption: 'Nobody learns anything about why it was unkind. It just stopped.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'thinking', size: 0.64 }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'happy', text: 'Out of it, and nobody made a thing of him being out of it.' },
              { who: 'arun', emotion: 'calm', text: 'Never found out he was being unkind. Will start something similar in March.' },
              { who: 'nadia', emotion: 'calm', text: 'Spent her own standing and kept everybody comfortable. That is a real skill and it has a limit.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-price-list',
      title: 'What it cost',
      notes: [
        'Put the four currencies up: time, money, comfort, standing. Ask which one each episode in this programme was really about.',
        'This is the last lesson of the strand. It is worth ten minutes looking back across all of them.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Four things you can pay with: time, money, comfort, and what other people think of you. The last one is the expensive one.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'thinking', size: 0.64 }],
        },
        {
          scene: 'classroom',
          caption: 'Almost every hard choice in this whole programme was paid for with the last one.',
          figures: [
            { who: 'siti', at: 'left', emotion: 'calm', size: 0.58 },
            { who: 'mei', at: 'centre', emotion: 'calm', size: 0.58 },
            { who: 'daniel', at: 'right', emotion: 'calm', size: 0.58 },
          ],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What did the three free kind things at the start cost anybody?',
      'What did Nadia have to give up in the version that worked?',
      'Daniel was laughing. Did that make it all right?',
      'Siti wanted to say something on Monday and could not. What did Nadia have that Siti did not?',
      'Think of one kind thing you could do this week that would cost you something. Do not tell me what it is.',
    ],
    listen: [
      'Standing is the word to get on the board. Children feel it precisely and rarely have a name for it.',
      'The question about Daniel laughing is the one that changes behaviour. Give it real time.',
      'Leave the last question unanswered out loud. It works better unsaid.',
    ],
    close: 'Kindness that costs you nothing is still worth doing. But the kind that changes anything is the kind you have to pay for, and usually you pay in what other people think.',
  },
  teacherNotes: [
    'This is the last episode of the strand. Before you start, ask the class which episode they still argue about. That tells you what to teach next.',
  ],
}

export default episode
