import type { Episode } from '../types'

/**
 * Honesty and repair, lesson 1. The branch that matters is the third one,
 * where someone else is blamed and the cost compounds quietly over days
 * rather than arriving at once.
 */
const episode: Episode = {
  id: 'the-broken-thing',
  title: 'The broken thing',
  blurb: 'You did it and nobody saw. The longest path is the one where somebody else is blamed.',
  minutes: 25,
  tags: ['integrity', 'responsibility', 'courage', 'repair'],
  cast: ['daniel', 'mei', 'teacher', 'siti', 'arun'],
  cover: { scene: 'classroom', faces: [{ who: 'daniel', emotion: 'scared' }, { who: 'mei', emotion: 'surprised' }, { who: 'teacher', emotion: 'calm' }] },
  beats: [
    {
      id: 'the-crack',
      title: 'Before the bell',
      notes: ['Play the first three frames without stopping. The accident should feel like an accident.'],
      panels: [
        {
          scene: 'classroom',
          caption: 'Eight minutes before the bell. Daniel is the only one in the room.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'calm', size: 0.7 }],
        },
        {
          scene: 'classroom',
          caption: 'He reaches across for the ruler. His elbow finds the class tablet.',
          figures: [{ who: 'daniel', at: 'left', emotion: 'surprised', size: 0.72 }],
          sfx: 'CRACK',
        },
        {
          scene: 'classroom',
          pov: 'daniel',
          caption: 'A line across the corner of the screen, about as long as a thumb. Nobody saw. Nobody is coming.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'scared', size: 0.76 }],
          bubbles: [{ who: 'daniel', text: 'It might already have been like that.', tone: 'think' }],
          drift: 'in',
        },
      ],
      choice: {
        who: 'daniel',
        prompt: 'The room is empty for ninety more seconds. What does Daniel do?',
        options: [
          {
            id: 'tell-now',
            label: 'Find Ms Lim and say it straight away',
            detail: '“I cracked the tablet. It was me, two minutes ago.”',
            gains: ['It is over in one conversation', 'Nobody else is ever suspected'],
            costs: ['A consequence he could have avoided entirely', 'He has to say it out loud while it is still fresh'],
            hinge: 'Telling immediately cost him a sanction he might have dodged. What did it buy?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'scared', size: 0.68 },
                  { who: 'teacher', at: 'right', emotion: 'surprised', size: 0.72 },
                ],
                bubbles: [{ who: 'daniel', text: 'I cracked the tablet. Just now. It was me.' }],
              },
              {
                scene: 'classroom',
                caption: 'Ms Lim looks at the screen, then at Daniel, then writes something down.',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.74 }],
                bubbles: [{ who: 'teacher', text: 'Thank you for telling me yourself. We still have to sort it out.' }],
              },
              {
                scene: 'classroom',
                caption: 'He misses two lunchtimes helping in the resource room. On Thursday it is finished.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'relieved', size: 0.7 }],
              },
            ],
            ripple: [
              { who: 'teacher', emotion: 'calm', text: 'Believes him next time, which is worth more than one tablet.' },
              { who: 'daniel', emotion: 'relieved', text: 'Two bad lunchtimes and no bad weeks.' },
            ],
          },
          {
            id: 'say-nothing',
            label: 'Say nothing and hope',
            detail: 'Put it back exactly where it was. It might not be noticed for days.',
            gains: ['No consequence today', 'There is a real chance nobody ever asks'],
            costs: ['Every lesson with the tablet out is now uncomfortable', 'If it comes out later, it is a much bigger thing'],
            hinge: 'Nothing happened for four days. Was the cost zero in that time?',
            frames: [
              {
                scene: 'classroom',
                caption: 'He puts it back, squared to the edge of the desk, the way it was.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'worried', size: 0.72 }],
              },
              {
                scene: 'classroom',
                caption: 'Tuesday. Wednesday. Nobody says anything. He checks it every time he walks past.',
                figures: [{ who: 'daniel', at: 'left', emotion: 'worried', size: 0.66 }],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'Friday. Ms Lim holds it up to the class and asks who knows what happened.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'determined', size: 0.72 },
                  { who: 'daniel', at: 'right', emotion: 'scared', size: 0.7 },
                ],
                sfx: '',
              },
              {
                scene: 'classroom',
                caption: 'Eleven seconds of silence. It is the longest thing that has happened to him all term.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'ashamed', size: 0.76 }],
                drift: 'in',
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'worried', text: 'Four days of checking the desk. The sanction would have been shorter.' },
              { who: 'teacher', emotion: 'thinking', text: 'Now has a broken tablet and a class where somebody is not saying.' },
            ],
          },
          {
            id: 'let-mei',
            label: 'Say nothing while Mei is asked about it',
            detail: 'Mei used it last period. Everyone knows that, including Ms Lim.',
            gains: ['Daniel is safe, and he did not actually say anything untrue', 'He gets to keep being the new boy who causes no trouble'],
            costs: ['Mei is accused of something she did not do', 'He has to watch it, and then keep watching it'],
            hinge: 'Daniel never told a lie. Does that distinction hold up?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'calm', size: 0.7 },
                  { who: 'mei', at: 'centre', emotion: 'surprised', size: 0.68 },
                  { who: 'daniel', at: 'far-right', emotion: 'scared', size: 0.62, back: true },
                ],
                bubbles: [{ who: 'teacher', text: 'Mei, you had it last. Did something happen?' }],
              },
              {
                scene: 'classroom',
                pov: 'mei',
                caption: 'Mei knows she did not. She also knows how this sounds.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'hurt', size: 0.76 }],
                bubbles: [{ who: 'mei', text: 'It wasn’t me. I don’t know. It wasn’t me.' }],
              },
              {
                scene: 'corridor',
                caption: 'Mei misses two lunchtimes. On the second one she stops saying it wasn’t her, because saying it is making it worse.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'sad', size: 0.74 }],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'Three weeks later it is still true, and it is still his.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'ashamed', size: 0.74 }],
                bubbles: [{ who: 'daniel', text: 'I can’t say it now. It’s been too long.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'hurt', text: 'Punished for something she did not do, and learns that telling the truth did not help.' },
              { who: 'daniel', emotion: 'ashamed', text: 'Safe, and carrying it. Every day makes saying it harder.' },
              { who: 'siti', emotion: 'angry', text: 'Does not believe it was Mei. Has no evidence, and says nothing either.' },
              { who: 'teacher', emotion: 'calm', text: 'Thinks it is dealt with. It is the worst outcome in the episode and nobody can see it.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-way-back',
      title: 'Three weeks later',
      notes: [
        'Whatever was chosen, this beat offers the way back. Make the point that it is always available and never free.',
        'If the class chose honesty at the first branch, run this as “what if you had not”.',
      ],
      panels: [
        {
          scene: 'corridor',
          caption: 'Mei is on her own at the end of the corridor, as she has been for three weeks.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'sad', size: 0.72 }],
        },
        {
          scene: 'corridor',
          pov: 'daniel',
          caption: 'Nobody is looking for the truth any more. That is exactly why it is still his to tell.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'thinking', size: 0.74 }],
        },
      ],
      choice: {
        who: 'daniel',
        prompt: 'Three weeks is a long time. What now?',
        options: [
          {
            id: 'tell-late',
            label: 'Tell Ms Lim the whole thing, late',
            detail: 'Including the three weeks, which is the part that is hard to say.',
            gains: ['Mei is cleared, on the record, in front of the people who heard the accusation', 'He stops carrying it'],
            costs: ['A bigger consequence than on day one, and he knows it', 'Mei may not forgive him, and does not have to'],
            hinge: 'Late honesty costs more than early honesty. Does that make it worth less?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'scared', size: 0.68 },
                  { who: 'teacher', at: 'right', emotion: 'surprised', size: 0.72 },
                ],
                bubbles: [{ who: 'daniel', text: 'It was me. Three weeks ago. And I let you think it was Mei.' }],
              },
              {
                scene: 'classroom',
                caption: 'Ms Lim tells the class the next morning that the matter is resolved and that Mei had nothing to do with it.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'determined', size: 0.7 },
                  { who: 'mei', at: 'right', emotion: 'relieved', size: 0.68 },
                ],
              },
              {
                scene: 'corridor',
                pov: 'mei',
                caption: 'Mei does not say it is fine, because it is not. She says thank you for saying it, which is different.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'calm', size: 0.7 },
                  { who: 'daniel', at: 'right', emotion: 'ashamed', size: 0.68 },
                ],
                bubbles: [{ who: 'mei', text: 'Thanks for telling them.' }],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'relieved', text: 'Cleared publicly, which is the only place it counts, having been accused publicly.' },
              { who: 'daniel', emotion: 'relieved', text: 'Worse week, better year.' },
              { who: 'siti', emotion: 'proud', text: 'Changes her mind about him entirely.' },
            ],
          },
          {
            id: 'tell-mei-only',
            label: 'Tell Mei privately, and only Mei',
            detail: '“It was me. I’m sorry.” Nobody else needs to know.',
            gains: ['Mei knows she was right and is not going mad', 'It costs Daniel nothing publicly'],
            costs: ['The class still thinks it was her, which is where the damage lives', 'Mei now holds a secret that is not hers'],
            hinge: 'A private apology for a public harm. What exactly does it repair, and what does it leave?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'ashamed', size: 0.68 },
                  { who: 'mei', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                bubbles: [{ who: 'daniel', text: 'It was me. I’m sorry.', tone: 'whisper' }],
              },
              {
                scene: 'corridor',
                pov: 'mei',
                caption: 'Mei now knows, and can prove nothing, and has been asked for nothing except silence.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'angry', size: 0.74 }],
                bubbles: [{ who: 'mei', text: 'So tell them.' }],
              },
              {
                scene: 'classroom',
                caption: 'He does not. The year ends with half the class still thinking it was her.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'sad', size: 0.64 },
                  { who: 'daniel', at: 'right', emotion: 'ashamed', size: 0.64 },
                ],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'angry', text: 'Has an apology and no repair. Those are different things.' },
              { who: 'daniel', emotion: 'worried', text: 'Feels better. Nothing has actually been put right.' },
            ],
          },
          {
            id: 'leave-it',
            label: 'Leave it. It is too late now.',
            detail: 'It is nearly forgotten. Bringing it up would restart everything.',
            gains: ['Nothing is reopened; no new trouble for anyone', 'Daniel is right that it would be a big thing now'],
            costs: ['Mei keeps the record and the reputation', 'He keeps the rest of it, for a long time'],
            hinge: '“It is too late” is the most common reason repair does not happen. Is it ever true?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Nothing happens. That is the whole frame.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'calm', size: 0.7 }],
              },
              {
                scene: 'night',
                pov: 'daniel',
                caption: 'It arrives at bedtime, which is when these things arrive.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'worried', size: 0.74 }],
                drift: 'in',
              },
              {
                scene: 'field',
                caption: 'Sports day. Teams are picked. Mei is picked late, and nobody remembers exactly why.',
                figures: [
                  { who: 'mei', at: 'far-right', emotion: 'sad', size: 0.62 },
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.6, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'mei', emotion: 'sad', text: 'Carries a thing she did not do into next year, attached to nothing she can argue with.' },
              { who: 'daniel', emotion: 'ashamed', text: 'Will remember this when he is thirty. People do.' },
            ],
          },
        ],
      },
    },
  ],
  debrief: {
    ask: [
      'What actually happened? Separate the accident from the decisions that came after it.',
      'The accident was not Daniel’s fault. Which part was?',
      'Daniel never said anything untrue while Mei was accused. Is staying silent the same as lying?',
      'Telling the truth on day one costs a sanction. Telling it on day twenty-one costs more. What makes people wait anyway?',
      'If you had been Mei, what would you have wanted — an apology, or the class being told? Why?',
    ],
    listen: [
      'Listen for the difference between an apology and a repair. Most children have never had it named.',
      'Expect someone to say Mei should have defended herself harder. Ask what that would have looked like from the outside.',
      'If your class has a real version of this running, do not use it as the example. Let the fiction do the work.',
    ],
    close: 'Honesty on the first day is cheap and nobody thanks you for it. That is what makes it the whole skill.',
  },
}

export default episode
