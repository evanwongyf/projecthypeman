import type { Episode } from '../types'

/**
 * Care, lesson 3. Support versus exposure. Three children need three
 * different things, and the well-meant version of each is the one that
 * announces the need to the room.
 */
const episode: Episode = {
  id: 'different-kinds-of-hard',
  title: 'Different kinds of hard',
  blurb: 'More time, quiet, a break: what helps and what humiliates, which are easy to confuse.',
  minutes: 25,
  tags: ['inclusion', 'empathy', 'respect', 'fairness'],
  cast: ['siti', 'ben', 'mei', 'teacher', 'nadia'],
  cover: { scene: 'classroom', faces: [{ who: 'siti', emotion: 'worried' }, { who: 'teacher', emotion: 'thinking' }] },
  beats: [
    {
      id: 'three-people',
      title: 'Three people, one classroom',
      notes: [
        'Introduce all three before any choice. Each one needs something different and none of them has asked for it.',
        'Keep the word fair out of your mouth for now. Let the class bring it.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Thursday afternoon. Same room, same worksheet, three completely different afternoons.',
          figures: [
            { who: 'siti', at: 'far-left', emotion: 'worried', size: 0.58 },
            { who: 'ben', at: 'centre', emotion: 'calm', size: 0.58 },
            { who: 'mei', at: 'right', emotion: 'scared', size: 0.58 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'siti',
          caption: 'Siti can do all of it and needs about twice as long. She is on question four of twelve.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.68 }],
        },
        {
          scene: 'classroom',
          pov: 'ben',
          caption: 'Ben cannot think with noise. There are twenty-nine other people in here.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.68 }],
          sfx: 'noise',
        },
        {
          scene: 'classroom',
          pov: 'mei',
          caption: 'Mei needs five minutes outside the room at about two o’clock. She has never asked for it.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'scared', size: 0.68 }],
        },
      ],
      choice: {
        who: 'teacher',
        prompt: 'Ms Lim has noticed all three. How does she give them what they need?',
        options: [
          {
            id: 'announce',
            label: 'Say it out loud to the class',
            detail: 'Siti gets extra time, Ben can use the corridor, Mei can take a break.',
            gains: ['Everybody knows the rules, and nobody can complain that it is secret', 'All three get the thing they need'],
            costs: ['Three children have just been described to twenty-seven others', 'Nadia says it is not fair before the sentence is finished'],
            hinge: 'They all got what they needed. What else did they get?',
            frames: [
              {
                scene: 'classroom',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.66 }],
                bubbles: [{ who: 'teacher', text: 'Siti gets ten extra minutes on this one.' }],
              },
              {
                scene: 'classroom',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'angry', size: 0.62 },
                  { who: 'siti', at: 'right', emotion: 'ashamed', size: 0.62 },
                ],
                bubbles: [{ who: 'nadia', text: 'Why does she get more time?' }],
              },
              {
                scene: 'classroom',
                caption: 'Siti finishes in the normal time on purpose. Four of the twelve are wrong.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'ashamed', text: 'Would rather get four wrong than be the girl who gets extra time.' },
              { who: 'nadia', emotion: 'angry', text: 'Genuinely thinks this is unfair. Nobody has explained anything to her.' },
              { who: 'mei', emotion: 'scared', text: 'Will now never take the break she was offered.' },
            ],
          },
          {
            id: 'quietly',
            label: 'Give it to them quietly, one at a time',
            detail: 'A word at each desk. No announcement.',
            gains: ['Nobody is described to the room', 'All three use what they are given, because using it costs nothing'],
            costs: ['It looks inconsistent from the outside and somebody will notice', 'It relies on Ms Lim remembering, every single lesson'],
            hinge: 'Quiet works. What happens when there is a relief teacher on Thursday?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Four words at Siti’s desk on the way past. Nobody else hears it.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'siti', at: 'right', emotion: 'relieved', size: 0.62 },
                ],
              },
              {
                scene: 'corridor',
                caption: 'Ben takes the worksheet to the corridor without being told to. It has become a normal thing he does.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'calm', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Twelve out of twelve, in twenty-two minutes instead of twelve.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'proud', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'proud', text: 'Did all twelve properly. Nobody knows how long it took and nobody needs to.' },
              { who: 'ben', emotion: 'calm', text: 'Gets quiet without having to say the word quiet.' },
            ],
          },
          {
            id: 'everyone',
            label: 'Offer all three to everybody',
            detail: 'Anyone can take extra time, the corridor, or five minutes out.',
            gains: ['Nobody is marked out, because everybody has the same menu', 'Two children nobody knew about start using it'],
            costs: ['Three people take the corridor because it is funny, for one week', 'It is noisier to run and Ms Lim has to hold the line on it'],
            hinge: 'Giving everybody the option cost a week of silliness. Was it worth it?',
            frames: [
              {
                scene: 'classroom',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.66 }],
                bubbles: [{ who: 'teacher', text: 'Anyone who needs the corridor or more time, take it.' }],
              },
              {
                scene: 'corridor',
                caption: 'Week one: four people in the corridor, two of them messing about.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'nadia', at: 'right', emotion: 'happy', size: 0.6 },
                ],
              },
              {
                scene: 'classroom',
                caption: 'Week three: two people in the corridor, both working. One of them nobody expected.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'calm', size: 0.6 },
                  { who: 'mei', at: 'right', emotion: 'calm', size: 0.6 },
                ],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'relieved', text: 'Took the five minutes for the first time in two years, because everybody could.' },
              { who: 'siti', emotion: 'calm', text: 'Takes the extra time and is not the only one taking it.' },
              { who: 'nadia', emotion: 'thinking', text: 'Messed about for a week, then found she works better in the corridor too.' },
            ],
          },
        ],
      },
    },
    {
      id: 'fair',
      title: 'The word fair',
      notes: [
        'Now bring in fair. Two definitions on the board: everyone gets the same, everyone gets what they need.',
        'Nadia’s objection deserves a real answer, not a slogan. She has not been told anything.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Fair can mean everybody gets the same thing. It can also mean everybody gets what they need. Those are different rules.',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
        {
          scene: 'classroom',
          pov: 'nadia',
          caption: 'Nadia is not being mean. Nobody has ever explained the second rule to her.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'thinking', size: 0.68 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What did each of the three need? Say all three.',
      'Which option gave them what they needed without telling everybody about it?',
      'Nadia said it was not fair. What would you say back to her?',
      'Glasses are extra help. Does anybody call that unfair? Why not?',
      'What is something that would help you that you have never asked for?',
    ],
    listen: [
      'The glasses question usually breaks it open. Keep it in reserve for when the class is stuck on same-for-everyone.',
      'The last question is quiet and personal. Give it time and do not make anybody answer out loud.',
      'If you have children with real arrangements in your room, this episode is about them. Run it in week one, not after an incident.',
    ],
    close: 'Needing something different is not getting an advantage. The thing to get right is giving it without announcing it.',
  },
}

export default episode
