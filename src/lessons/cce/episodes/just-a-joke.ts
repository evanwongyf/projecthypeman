import type { Episode } from '../types'

/**
 * Standing up, lesson 2. The hard version of the same problem: the person
 * doing it is your friend, and they outrank you socially. Most classroom
 * courage fails here rather than in the dramatic cases.
 */
const episode: Episode = {
  id: 'just-a-joke',
  title: 'It was just a joke',
  blurb: 'A nickname that lands badly, and the problem of saying something to a friend with more standing than you.',
  minutes: 25,
  tags: ['respect', 'courage', 'friendship', 'harmony'],
  cast: ['nadia', 'siti', 'ben', 'mei', 'teacher'],
  cover: { scene: 'classroom', faces: [{ who: 'ben', emotion: 'ashamed' }, { who: 'nadia', emotion: 'happy' }, { who: 'siti', emotion: 'worried' }] },
  beats: [
    {
      id: 'the-name',
      title: 'The nickname',
      notes: [
        'Nadia is funny and well liked. Do not let the class turn her into a villain in the first two minutes.',
        'Ask who in the story has the most power, and what their power is made of.',
      ],
      panels: [
        {
          scene: 'classroom',
          caption: 'It started in week two. Ben answered a question wrongly, and it was a very good wrong answer.',
          figures: [
            { who: 'nadia', at: 'left', emotion: 'happy', size: 0.66 },
            { who: 'ben', at: 'right', emotion: 'calm', size: 0.64 },
          ],
          bubbles: [{ who: 'nadia', text: 'Nice one, Professor.' }],
        },
        {
          scene: 'corridor',
          caption: 'Six weeks later, three teachers have heard it. One of them used it.',
          figures: [
            { who: 'nadia', at: 'far-left', emotion: 'happy', size: 0.6, back: true },
            { who: 'mei', at: 'left', emotion: 'calm', size: 0.58, back: true },
            { who: 'ben', at: 'right', emotion: 'worried', size: 0.7 },
          ],
          sfx: 'PROFESSOR!',
        },
        {
          scene: 'corridor',
          pov: 'ben',
          span: 2,
          caption: 'Ben laughs every time. He has worked out that laughing first is the cheapest way through it.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'ashamed', size: 0.74 }],
          bubbles: [{ who: 'ben', text: 'If I say I hate it, it gets worse. If I laugh, it just stays.', tone: 'think' }],
        },
      ],
    },
    {
      id: 'sitis-turn',
      title: 'Siti notices',
      notes: [
        'Siti is not Ben’s closest friend. That matters: speaking up is usually done by the person with least to lose, not most to gain.',
        'Before the choice, ask: what would it cost each person in this room to say something?',
      ],
      panels: [
        {
          scene: 'canteen',
          figures: [
            { who: 'nadia', at: 'left', emotion: 'smug', size: 0.66 },
            { who: 'ben', at: 'centre', emotion: 'calm', size: 0.62 },
            { who: 'siti', at: 'right', emotion: 'thinking', size: 0.66 },
          ],
          bubbles: [{ who: 'nadia', text: 'Professor doesn’t need lunch. He eats books.' }],
        },
        {
          scene: 'canteen',
          pov: 'siti',
          caption: 'Siti watches Ben laugh, and sees the half-second before the laugh.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.74 }],
          drift: 'in',
        },
      ],
      choice: {
        who: 'siti',
        prompt: 'What does Siti do?',
        options: [
          {
            id: 'public',
            label: 'Say it in front of everyone',
            detail: '“That’s not funny any more. He’s asked you to stop.”',
            gains: ['Everyone hears that someone objected', 'Ben is publicly not alone'],
            costs: ['Nadia is humiliated and digs in', 'Ben did not choose to be the subject of a scene'],
            hinge: 'Siti was right and it went badly. Does being right make the way you do it unimportant?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'determined', size: 0.7 },
                  { who: 'nadia', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                bubbles: [{ who: 'siti', text: 'That stopped being funny about a month ago.', tone: 'shout' }],
              },
              {
                scene: 'canteen',
                pov: 'nadia',
                caption: 'Nadia has eight people watching her be told off by someone her own age.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'angry', size: 0.74 }],
                bubbles: [{ who: 'nadia', text: 'It’s a nickname. He likes it. Ask him.' }],
              },
              {
                scene: 'canteen',
                pov: 'ben',
                caption: 'Everyone turns to Ben, who now has to answer in public, which is the thing he has spent six weeks avoiding.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'scared', size: 0.76 }],
                bubbles: [{ who: 'ben', text: 'It’s… fine. Honestly.', tone: 'whisper' }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'hurt', text: 'Backed up the joke to end the moment. Now it is harder to undo.' },
              { who: 'nadia', emotion: 'angry', text: 'Heard criticism, not the point. Will defend the nickname for a week.' },
              { who: 'siti', emotion: 'worried', text: 'Did a brave thing that made it worse today. Both of those are true.' },
            ],
          },
          {
            id: 'private',
            label: 'Tell Nadia quietly afterwards',
            detail: 'Catch her alone on the way out and say it once.',
            gains: ['Nadia can change her mind without an audience', 'Ben is not put on the spot'],
            costs: ['Nobody else learns anything, because nobody else heard', 'It depends entirely on Nadia choosing to listen'],
            hinge: 'Saying it privately protected Nadia’s face. Who else needed protecting, and did they get it?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'calm', size: 0.68 },
                  { who: 'nadia', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                bubbles: [{ who: 'siti', text: 'He laughs a beat late every time. Watch him next time.', tone: 'whisper' }],
              },
              {
                scene: 'corridor',
                pov: 'nadia',
                caption: 'Nadia says nothing. At the next lesson she watches, and sees it.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'thinking', size: 0.74 }],
              },
              {
                scene: 'classroom',
                caption: 'She does not use the name. She does not apologise either. It simply stops.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'ben', at: 'right', emotion: 'surprised', size: 0.64 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Notices it stop and never finds out why. Still counts.' },
              { who: 'nadia', emotion: 'ashamed', text: 'Worked it out herself, which is the version that lasts.' },
              { who: 'mei', emotion: 'thinking', text: 'Saw nothing happen, and learns nothing. The cost of doing it quietly.' },
            ],
          },
          {
            id: 'ask-ben',
            label: 'Ask Ben first what he wants',
            detail: '“Do you actually mind it? I’ll say something if you want me to.”',
            gains: ['Ben gets a say in something that is about him', 'Whatever follows has his agreement'],
            costs: ['It puts the decision back on the person with least power', 'Ben may say he is fine because that is the safest answer'],
            hinge: 'Asking the target what they want sounds obviously right. When does it become handing them a problem they cannot solve?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'calm', size: 0.68 },
                  { who: 'ben', at: 'right', emotion: 'worried', size: 0.68 },
                ],
                bubbles: [{ who: 'siti', text: 'Do you actually mind it?' }],
              },
              {
                scene: 'corridor',
                pov: 'ben',
                caption: 'Nobody has asked him. He has to decide, in four seconds, whether to tell the truth.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'hurt', size: 0.76 }],
                bubbles: [{ who: 'ben', text: 'Yeah. I do.', tone: 'whisper' }],
              },
              {
                scene: 'canteen',
                caption: 'They decide together: Siti will say it, once, and Ben will not laugh this time.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'determined', size: 0.66 },
                  { who: 'ben', at: 'right', emotion: 'determined', size: 0.66 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Said the true thing out loud once. That is the hard part done.' },
              { who: 'siti', emotion: 'calm', text: 'Has an ally instead of a cause.' },
            ],
          },
          {
            id: 'nothing',
            label: 'Nothing. It is not her business.',
            detail: 'Ben laughs. Maybe he genuinely does not mind.',
            gains: ['Nobody is embarrassed today', 'Siti does not speak for somebody who has not asked her to'],
            costs: ['The half-second before the laugh carries on happening', 'Everyone learns the name is acceptable, because nobody objects'],
            hinge: '“It is not my business” is sometimes respect and sometimes a way out. Which was it here, and how can you tell?',
            frames: [
              {
                scene: 'canteen',
                caption: 'Siti goes back to her food. Nothing happens, which is what she chose.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.7 }],
              },
              {
                scene: 'classroom',
                caption: 'Two weeks later a new boy uses the name on his second day, because that is the name here.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'happy', size: 0.64 },
                  { who: 'ben', at: 'right', emotion: 'sad', size: 0.66 },
                ],
              },
              {
                scene: 'home',
                pov: 'ben',
                caption: 'Ben tells his mother school is fine. He has told her that nine times this term.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.74 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'The name outlives the joke, and the class, and eventually the school.' },
              { who: 'nadia', emotion: 'calm', text: 'Never finds out. Would have stopped if she had.' },
              { who: 'siti', emotion: 'ashamed', text: 'Thinks about it on the bus. Does something different next term.' },
            ],
          },
        ],
      },
    },
    {
      id: 'close',
      title: 'Thursday',
      notes: ['Hold this frame for a few seconds before the debrief. Resist filling the silence.'],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          pov: 'ben',
          caption: 'Ms Lim takes the register. She reads out his actual name.',
          figures: [
            { who: 'teacher', at: 'left', emotion: 'calm', size: 0.62, back: true },
            { who: 'ben', at: 'right', emotion: 'calm', size: 0.7 },
          ],
          bubbles: [{ who: 'ben', text: 'Here.' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Why did Ben laugh? Give three different reasons someone might.',
      'Nadia never meant any harm. Does that matter to Ben? Does it matter to what she should do now?',
      'Siti had four options. Which one needed the most courage, and which one would have worked best?',
      'A joke stops being a joke when — finish that sentence, and be exact.',
      'What should this class do if a nickname like that starts here?',
    ],
    listen: [
      'Listen for the difference between “funny” and “funny to everyone in the room”.',
      'Watch for children defending the public confrontation because it feels strongest. Ask what it did to Ben.',
      'Some children will recognise themselves as Ben. Do not single anyone out, and leave a way for them to say nothing.',
    ],
    close: 'The person being laughed at laughs too. That is not consent; it is the cheapest way through the moment.',
  },
}

export default episode
