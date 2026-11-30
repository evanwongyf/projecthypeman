import type { Episode } from '../types'

/**
 * Screens, lesson 1. Time is the only budget in this topic and it behaves
 * exactly like money: it runs out, and what it was spent on is visible
 * afterwards. No screens-are-bad moralising; the cost is always a specific
 * thing that did not happen.
 */
const episode: Episode = {
  id: 'one-more-episode',
  title: 'One more episode',
  blurb: 'A time budget drawn as a bar that empties, and what does not get done because of it.',
  minutes: 20,
  tags: ['cyber wellness', 'self-management', 'responsibility', 'planning'],
  cast: ['ben', 'mei', 'teacher'],
  cover: { scene: 'home', faces: [{ who: 'ben', emotion: 'happy' }, { who: 'ben', emotion: 'worried' }] },
  beats: [
    {
      id: 'the-evening',
      title: 'Four hours',
      notes: [
        'Draw the bar on the board: 4pm to 8pm, four blocks. Fill it in as the episode goes.',
        'Nothing in this episode says screens are bad. The cost is always a named thing that did not happen.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Four o’clock. Four hours until bed. Maths worksheet, shower, dinner, and whatever is left.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'happy', size: 0.66 }],
          props: [{ sprite: 'tablet', x: 74, y: 62, size: 2.4 }],
        },
        {
          scene: 'home',
          pov: 'ben',
          caption: 'One episode is twenty-two minutes. He has done this maths before, in his head, and he is good at it.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'calm', size: 0.7 }],
          bubbles: [{ who: 'ben', text: 'One is fine.', tone: 'think' }],
        },
        {
          scene: 'home',
          caption: 'Six fifteen. The screen asks if he is still watching. He is.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'surprised', size: 0.68 }],
          sfx: 'still there?',
        },
      ],
      choice: {
        who: 'ben',
        prompt: 'Six fifteen. The worksheet has not been started. What does Ben do?',
        options: [
          {
            id: 'one-more',
            label: 'One more, then the worksheet',
            detail: 'Twenty-two minutes. He will still have an hour.',
            gains: ['Twenty-two more minutes of something he actually enjoys', 'He is not wrong: an hour is enough for the worksheet'],
            costs: ['It is never one more', 'The worksheet gets done at nine with the television on'],
            hinge: 'His plan was reasonable. What made it not work?',
            frames: [
              {
                scene: 'home',
                caption: 'Six fifteen becomes seven oh five. Nobody noticed, including him.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'happy', size: 0.66 }],
              },
              {
                scene: 'home',
                caption: 'Dinner at seven. Shower at eight. Worksheet at eight forty, on the floor, half of it wrong.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.68 }],
                props: [{ sprite: 'pencil', x: 70, y: 72, size: 1.6 }],
              },
              {
                scene: 'classroom',
                caption: 'Next morning. It is not that he could not do it. It is that he did it at eight forty.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'ashamed', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'thinking', size: 0.66 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'worried', text: 'Thinks he is bad at maths. He is bad at eight forty.' },
              { who: 'teacher', emotion: 'thinking', text: 'Sees a child who understood it last week and does not now.' },
            ],
          },
          {
            id: 'stop-now',
            label: 'Stop and do the worksheet first',
            detail: 'Then watch whatever is left of the evening.',
            gains: ['The worksheet is done at six forty, properly', 'He watches two episodes later with nothing hanging over him'],
            costs: ['Stopping in the middle is genuinely unpleasant', 'He misses what happens, and somebody spoils it at school'],
            hinge: 'Same two activities, different order, completely different evening. Why is the order so hard?',
            frames: [
              {
                scene: 'home',
                caption: 'He pauses it. That is the whole hard part, and it takes one second.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'determined', size: 0.68 }],
              },
              {
                scene: 'home',
                caption: 'Six forty. Done. Checked. Back in the bag.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'proud', size: 0.68 }],
                props: [{ sprite: 'bag', x: 72, y: 68, size: 2 }],
              },
              {
                scene: 'home',
                caption: 'Two episodes after dinner, and nobody asking him if he has finished.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'happy', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'happy', text: 'Watched more in the end. That surprises everybody, including him.' },
              { who: 'mei', emotion: 'surprised', text: 'Spoiled the ending at the gate. He had already seen it.' },
            ],
          },
          {
            id: 'timer',
            label: 'Set a timer for twenty minutes',
            detail: 'Twenty minutes, then stop, whatever is happening on the screen.',
            gains: ['He gets some of it and keeps the evening', 'He finds out whether he can stop when something tells him to'],
            costs: ['He stops in the middle of an episode, which is worse than not starting', 'He turns the timer off once'],
            hinge: 'A timer is a promise you make to yourself early. Why is it easier to keep than a decision you make at six fifteen?',
            frames: [
              {
                scene: 'home',
                caption: 'Twenty minutes, set out loud.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'determined', size: 0.68 }],
                props: [{ sprite: 'clock', x: 74, y: 60, size: 2.2 }],
              },
              {
                scene: 'home',
                caption: 'It goes off in the middle of something. He adds five minutes. Then he gets up.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.68 }],
                sfx: 'beep beep',
              },
              {
                scene: 'home',
                caption: 'Worksheet at seven, done by seven twenty-five. Not perfect. Fine.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'calm', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'calm', text: 'Added five minutes and still stopped. That counts.' },
              { who: 'teacher', emotion: 'calm', text: 'Gets a worksheet that shows he understood it.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-bar',
      title: 'Where the evening went',
      notes: [
        'Fill the bar in now, in front of them, for whichever path they chose.',
        'Ask what else was in the four hours that nobody mentioned: his sister, dinner with people, going outside.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Four hours. Same four hours in every version. Only the order changed.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'thinking', size: 0.64 }],
        },
        {
          scene: 'home',
          pov: 'ben',
          caption: 'The thing he did not do, in every single version, was go outside.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.68 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'How long is one episode? How long were four?',
      'Ben’s plan at six fifteen was sensible. Why did it not work?',
      'What is the difference between deciding to stop now and deciding to stop in twenty minutes?',
      'In every version, one thing never happened. What was it?',
      'Name one thing you would want to protect four hours for, if you were drawing your own bar.',
    ],
    listen: [
      'Avoid turning this into a screens-are-bad lesson. The class will stop telling you the truth if you do.',
      'The good insight is that stopping is easier to promise in advance than to do in the moment. Let them find it.',
      'Watch for children who say they do not get four hours. Their bar is a real one too.',
    ],
    close: 'Time only goes one way and it does not tell you when it is nearly gone. That is why people put a timer on it.',
  },
}

export default episode
