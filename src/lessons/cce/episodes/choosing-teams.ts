import type { Episode } from '../types'

/**
 * Care, lesson 2. Picked last, then the same scene from the captain's side.
 * The replay is the lesson: the captain is not cruel, he is optimising, and
 * optimising has a cost that he never sees.
 */
const episode: Episode = {
  id: 'choosing-teams',
  title: 'Choosing teams',
  blurb: 'You are picked last. Then it replays from the other side.',
  minutes: 20,
  tags: ['inclusion', 'empathy', 'fairness', 'friendship'],
  cast: ['ben', 'arun', 'priya', 'siti', 'teacher'],
  cover: { scene: 'field', faces: [{ who: 'ben', emotion: 'hurt' }, { who: 'arun', emotion: 'thinking' }] },
  beats: [
    {
      id: 'picked-last',
      title: 'Picked last',
      notes: [
        'Four panels, no commentary. Most of the class will have been on one side of this or the other, usually both.',
        'Count the picks out loud as they come. The counting is what makes it uncomfortable.',
      ],
      panels: [
        {
          scene: 'field',
          span: 2,
          caption: 'Two captains, eighteen people, and a line.',
          figures: [
            { who: 'arun', at: 'far-left', emotion: 'calm', size: 0.58 },
            { who: 'priya', at: 'left', emotion: 'calm', size: 0.58 },
            { who: 'ben', at: 'right', emotion: 'worried', size: 0.58 },
            { who: 'siti', at: 'far-right', emotion: 'calm', size: 0.58 },
          ],
        },
        {
          scene: 'field',
          pov: 'ben',
          caption: 'Pick eleven. Pick fourteen. Pick sixteen.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.68 }],
        },
        {
          scene: 'field',
          pov: 'ben',
          caption: 'Pick eighteen is not a pick. It is what is left.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'hurt', size: 0.7 }],
          bubbles: [{ who: 'ben', text: 'I know I am not good at this.', tone: 'think' }],
        },
      ],
    },
    {
      id: 'the-captain',
      title: 'The same two minutes, from the front',
      notes: [
        'Arun is not being unkind. He wants to win and he is nine. Make sure the class sees that before they judge him.',
        'This is where the choice sits, and it is the captain’s, not the picked child’s.',
      ],
      panels: [
        {
          scene: 'field',
          pov: 'arun',
          caption: 'Arun is thinking about one thing: the last time his team lost by six.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'determined', size: 0.68 }],
        },
        {
          scene: 'field',
          pov: 'arun',
          caption: 'He is not thinking about Ben at all. That is the problem, and it is not the same as being cruel.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'thinking', size: 0.62 },
            { who: 'ben', at: 'far-right', emotion: 'sad', size: 0.58, back: true },
          ],
        },
      ],
      choice: {
        who: 'arun',
        prompt: 'Four picks left and Ben is still standing there. What does Arun do?',
        options: [
          {
            id: 'order',
            label: 'Keep picking in order of good',
            detail: 'He wants to win. That is what the pick is for.',
            gains: ['His team is stronger and probably wins', 'Nobody can say he was unfair, because he used one rule for everybody'],
            costs: ['Ben finds out his exact rank in front of seventeen people', 'Ben stops putting his hand up for anything for about two years'],
            hinge: 'Arun used one rule for everybody. Was it fair? Was it kind? Can something be both or neither?',
            frames: [
              {
                scene: 'field',
                caption: 'Ben, last, by elimination. Nobody says his name.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'hurt', size: 0.66 }],
              },
              {
                scene: 'field',
                caption: 'They win four–one. Ben touches the ball twice.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'ben', at: 'far-right', emotion: 'sad', size: 0.58 },
                ],
              },
              {
                scene: 'classroom',
                caption: 'Thursday. Teams again. Ben says he has a stomach ache.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'hurt', text: 'Learns his number. Will remember it longer than anybody remembers the score.' },
              { who: 'arun', emotion: 'happy', text: 'Won, and has no idea anything happened.' },
            ],
          },
          {
            id: 'pick-ben',
            label: 'Pick Ben next, by name',
            detail: 'Out of order, on purpose.',
            gains: ['Ben is picked rather than left over', 'It costs Arun almost nothing and he knows it'],
            costs: ['Somebody on his team sighs out loud', 'If Ben works out it was charity it is worse than being last'],
            hinge: 'Picking him by name early cost nothing. Why does almost nobody do it?',
            frames: [
              {
                scene: 'field',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'arun', text: 'Ben.' }],
              },
              {
                scene: 'field',
                caption: 'They lose three–two. Ben plays the whole game instead of standing at the back of it.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'happy', size: 0.66 }],
                props: [{ sprite: 'soccer', x: 70, y: 72, size: 1.8 }],
              },
              {
                scene: 'classroom',
                caption: 'Thursday. Ben is in the line again, nearer the front.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'calm', size: 0.64 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'happy', text: 'Heard his name said out loud. That was the whole thing.' },
              { who: 'arun', emotion: 'calm', text: 'Lost a game. Could not tell you the score by Friday.' },
            ],
          },
          {
            id: 'no-picking',
            label: 'Say they should do it differently',
            detail: 'Numbers, or shirts, or anything that is not a line of people being ranked.',
            gains: ['Nobody is last, this week or any week', 'The teams are usually more even anyway'],
            costs: ['Arun gives up the thing that makes being captain good', 'Two people complain that it is not fair now'],
            hinge: 'He changed the system instead of the pick. When is that the better move?',
            frames: [
              {
                scene: 'field',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'priya', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'arun', text: 'Just count off. One two, one two.' }],
              },
              {
                scene: 'field',
                caption: 'It takes twenty seconds instead of four minutes. Nobody is standing in a line being looked at.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'siti', at: 'centre', emotion: 'happy', size: 0.6 },
                  { who: 'priya', at: 'right', emotion: 'calm', size: 0.6 },
                ],
              },
              {
                scene: 'field',
                caption: 'The teams are closer than usual. Nobody says anything about it afterwards, which is the sign it worked.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'calm', size: 0.64 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Not picked last. Also not picked out of pity. Those are different and he can tell.' },
              { who: 'arun', emotion: 'thinking', text: 'Gave up being the one who chooses. Did not miss it much.' },
              { who: 'siti', emotion: 'happy', text: 'Had been dreading Thursdays and had never said so.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-count',
      title: 'What being last teaches you',
      notes: [
        'Ask how many children in the room have been picked in the last three. Do not ask for hands. Just ask them to think about it.',
        'The repair is systemic, not personal: good captains do not fix this, different systems do.',
      ],
      panels: [
        {
          scene: 'field',
          span: 2,
          caption: 'Being last once is a bad afternoon. Being last every time teaches you something about yourself that is not true.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'thinking', size: 0.64 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What was Arun thinking about while he picked?',
      'Was picking the best players unfair?',
      'What is the difference between being picked by name and being left over?',
      'Why did changing how the teams are made work better than picking Ben early?',
      'Where else in this school does somebody end up last in front of everyone?',
    ],
    listen: [
      'Arun is not the villain. If the class makes him one, replay the captain panels.',
      'The system answer is the valuable one. Pushing a captain to be kinder every week does not scale; counting off does.',
      'The last question can get sharp and honest. Let it.',
    ],
    close: 'Nobody set out to make Ben last. That is exactly why it happens every week, and why somebody has to change how it is done rather than who does it.',
  },
}

export default episode
