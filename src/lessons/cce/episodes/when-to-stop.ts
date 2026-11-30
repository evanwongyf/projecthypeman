import type { Episode } from '../types'

/**
 * Screens, lesson 5. The feeling, not the rule. Children can usually name the
 * moment something stopped being fun; what they do not have is a sentence
 * that gets them out of it without losing face.
 */
const episode: Episode = {
  id: 'when-to-stop',
  title: 'When to put it down',
  blurb: 'Noticing the feeling that it has gone too far, and practising the line that gets you out.',
  minutes: 20,
  tags: ['cyber wellness', 'self-management', 'resilience', 'friendship'],
  cast: ['ben', 'arun', 'nadia', 'mei'],
  cover: { scene: 'night', faces: [{ who: 'ben', emotion: 'worried' }, { who: 'arun', emotion: 'angry' }] },
  beats: [
    {
      id: 'the-good-part',
      title: 'The good part',
      notes: [
        'Spend real time on how fun it is at the start. If the class does not believe the fun, they will not believe the turn.',
        'Ask them to notice which panel is the last good one.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Four of them in the same game, all talking. It is the best part of Ben’s week and he is not exaggerating.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'happy', size: 0.66 }],
          props: [{ sprite: 'headphones', x: 74, y: 60, size: 2.4 }],
        },
        {
          scene: 'phone',
          caption: 'Seven o’clock. They win three in a row. Arun is very funny for about forty minutes.',
          sfx: 'ha ha ha',
        },
        {
          scene: 'phone',
          caption: 'Eight o’clock. They lose. Arun stops being funny.',
        },
      ],
    },
    {
      id: 'the-turn',
      title: 'Where it turns',
      notes: [
        'The turn is not a big event. Somebody is blamed, the voices get sharper, nobody leaves.',
        'Ask the class to put their hand up at the exact panel where they would want to be somewhere else.',
      ],
      panels: [
        {
          scene: 'phone',
          caption: 'Nadia says it was Ben’s fault. It was partly Ben’s fault.',
          sfx: 'again?',
        },
        {
          scene: 'home',
          pov: 'ben',
          caption: 'Ben’s chest goes tight. He has noticed this feeling before and never had a word for it.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.7 }],
          bubbles: [{ who: 'ben', text: 'This is not fun now.', tone: 'think' }],
        },
        {
          scene: 'phone',
          caption: 'Three more games. Nine fifteen. Nobody is laughing and nobody has left.',
        },
      ],
      choice: {
        who: 'ben',
        prompt: 'Nine fifteen, and it stopped being fun an hour ago. What does Ben do?',
        options: [
          {
            id: 'stay',
            label: 'Keep playing',
            detail: 'If he leaves now they will say he is sulking.',
            gains: ['Nobody can say he quit', 'There is always a chance it goes back to being fun, and sometimes it does'],
            costs: ['Another hour of not enjoying something', 'He is still awake at eleven, going over it'],
            hinge: 'He stayed to avoid one awkward sentence. What did that cost in hours?',
            frames: [
              {
                scene: 'phone',
                caption: 'Ten o’clock. Two of them have gone without saying anything. It is just Ben and Arun now, and Arun is annoyed.',
              },
              {
                scene: 'home',
                caption: 'Eleven. Lying there, replaying the bit where Nadia said it was his fault.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.68 }],
                drift: 'in',
              },
              {
                scene: 'classroom',
                caption: 'Tuesday. He is tired and the whole thing is still slightly weird with Nadia.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'sad', size: 0.62 },
                  { who: 'nadia', at: 'right', emotion: 'calm', size: 0.62, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'Three extra hours he did not want, to avoid eight words he did not say.' },
              { who: 'arun', emotion: 'angry', text: 'Also not having fun. Also did not leave.' },
            ],
          },
          {
            id: 'leave-badly',
            label: 'Just go offline',
            detail: 'No message, close it.',
            gains: ['It stops immediately', 'He sleeps'],
            costs: ['Three people think he rage quit', 'He has to deal with it at the gate in the morning'],
            hinge: 'Leaving was right. Was leaving like that?',
            frames: [
              {
                scene: 'home',
                caption: 'He closes it mid-game.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'determined', size: 0.68 }],
              },
              {
                scene: 'phone',
                caption: 'Four messages. Where did you go. Seriously. Ben. Fine.',
                sfx: 'ping ping',
              },
              {
                scene: 'corridor',
                caption: 'Morning. It takes two minutes to sort out and he did sleep.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'arun', at: 'right', emotion: 'calm', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Slept. Paid two minutes for it in the morning, which is a good rate.' },
              { who: 'nadia', emotion: 'surprised', text: 'Assumed he was angry. He was tired.' },
            ],
          },
          {
            id: 'say-and-go',
            label: 'Say one line, then go',
            detail: 'Not an explanation. One line.',
            gains: ['He leaves and nobody has to guess why', 'The others get a chance to notice it is not fun either'],
            costs: ['Somebody will say one more game and he has to say it twice'],
            hinge: 'What is the line? Make them write one that a real person could actually say.',
            frames: [
              {
                scene: 'phone',
                caption: 'I am done for tonight. See you tomorrow.',
                sfx: 'bye',
              },
              {
                scene: 'phone',
                caption: 'Arun: one more. Ben: no, I am going. That was the second time and it was easier.',
              },
              {
                scene: 'phone',
                caption: 'Two minutes later Mei leaves as well. She had been waiting for somebody to go first.',
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'calm', text: 'Said eight words. The whole thing cost eight words.' },
              { who: 'mei', emotion: 'relieved', text: 'Wanted out for an hour and needed somebody else to do it first.' },
              { who: 'arun', emotion: 'calm', text: 'Not actually bothered. He was going to stop anyway.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-signal',
      title: 'What it feels like before you know',
      notes: [
        'Collect the physical signs from the class: tight chest, hot face, checking the clock, not laughing any more.',
        'Finish by having everybody write their own line on a slip and keep it.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Most people notice it in their body before they notice it in their head. Tight chest. Hot face. Checking the time.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'thinking', size: 0.66 }],
        },
        {
          scene: 'home',
          caption: 'The line is easier if you already have it. Write yours down now, before you need it.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'determined', size: 0.68 }],
          bubbles: [{ who: 'ben', text: 'I am done for tonight.' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Which panel was the last good one?',
      'How long did Ben stay after it stopped being fun?',
      'What stops people from leaving when they are not enjoying something?',
      'What does it feel like in your body when something has gone too far?',
      'Write your line. One sentence you could really say. Read it to the person next to you.',
    ],
    listen: [
      'The physical answers are the useful ones. Tight chest and hot face are easier to notice at nine than I am uncomfortable.',
      'Mei leaving second is worth naming: the first person out makes it possible for everyone else.',
      'Do not let the lines be polite scripts. If a child would not say it, it will not work.',
    ],
    close: 'The hardest part of stopping is being the first one to say so. Which means that if you do it, you are doing it for more than yourself.',
  },
}

export default episode
