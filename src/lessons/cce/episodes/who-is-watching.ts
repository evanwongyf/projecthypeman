import type { Episode } from '../types'

/**
 * Standing up, lesson 1. The incident is small on purpose: a bag kicked as a
 * joke. Small incidents are where bystanding is learned, and where it is
 * cheapest to practise doing something else.
 */
const episode: Episode = {
  id: 'who-is-watching',
  title: 'Who’s watching',
  blurb: 'A bag goes across the void deck as a joke. Three people see it, and each of them chooses.',
  minutes: 25,
  tags: ['respect', 'care', 'bystander', 'courage'],
  cast: ['mei', 'arun', 'daniel', 'ben', 'teacher'],
  cover: { scene: 'voiddeck', faces: [{ who: 'daniel', emotion: 'worried' }, { who: 'arun', emotion: 'smug' }, { who: 'mei', emotion: 'thinking' }] },
  beats: [
    {
      id: 'recess',
      title: 'Recess, void deck',
      notes: [
        'Play the first two frames without comment. Let the class read the scene.',
        'Ask only: “Who is in this story? What do you already know about each of them?”',
      ],
      panels: [
        {
          scene: 'voiddeck',
          caption: 'Monday. The fifteen minutes between the bell and the next bell.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'happy', size: 0.66 },
            { who: 'ben', at: 'centre', emotion: 'happy', size: 0.62, back: true },
            { who: 'mei', at: 'far-right', emotion: 'calm', size: 0.58, back: true },
          ],
          bubbles: [{ who: 'arun', text: 'Two minutes left. Who’s in?' }],
        },
        {
          scene: 'voiddeck',
          pov: 'daniel',
          caption: 'Daniel has been at this school for eleven days.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'calm', size: 0.72 }],
          props: [{ sprite: 'bag', x: 76, y: 80, size: 2.4 }],
          bubbles: [{ who: 'daniel', text: 'I’ll just read here. That’s fine.', tone: 'think' }],
        },
      ],
    },
    {
      id: 'the-kick',
      title: 'The bag',
      notes: [
        'Two points of view of one second. Ask the class to notice what is different between them.',
        'Arun is not written as cruel. Most of this behaviour is not cruelty, which is what makes it hard to stop.',
      ],
      panels: [
        {
          scene: 'voiddeck',
          pov: 'arun',
          figures: [
            { who: 'arun', at: 'left', emotion: 'smug', size: 0.7 },
            { who: 'ben', at: 'right', emotion: 'surprised', size: 0.62 },
          ],
          props: [{ sprite: 'bag', x: 62, y: 82, size: 2.2 }],
          sfx: 'THUD!',
          bubbles: [{ who: 'arun', text: 'Goal!', tone: 'shout' }],
        },
        {
          scene: 'voiddeck',
          pov: 'daniel',
          caption: 'His bag slides four metres. His water bottle is in it. So is the drawing he did last night.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'hurt', size: 0.74 }],
          sfx: '',
          bubbles: [{ who: 'daniel', text: '…', tone: 'whisper' }],
          drift: 'in',
        },
        {
          scene: 'voiddeck',
          pov: 'mei',
          span: 2,
          caption: 'Mei is eight metres away. Nobody has looked at her. She could still be somebody who did not see it.',
          figures: [
            { who: 'ben', at: 'far-left', emotion: 'worried', size: 0.56, back: true },
            { who: 'arun', at: 'left', emotion: 'happy', size: 0.58, back: true },
            { who: 'daniel', at: 'right', emotion: 'ashamed', size: 0.58, back: true },
            { who: 'mei', at: 'far-right', emotion: 'worried', size: 0.72 },
          ],
          bubbles: [{ who: 'mei', text: 'If I say something, I’m in it. If I don’t, I’m not. Am I?', tone: 'think' }],
        },
      ],
      choice: {
        who: 'mei',
        prompt: 'What does Mei do?',
        options: [
          {
            id: 'laugh',
            label: 'Laugh with the others',
            detail: 'It is the easiest thing in the world, and it takes half a second.',
            gains: ['Mei is instantly inside the group', 'Nothing awkward happens to her today'],
            costs: ['Daniel learns the room is not safe', 'The joke is now worth repeating, because it got an audience'],
            hinge: 'Was Mei part of what happened, or only nearby? What makes the difference?',
            frames: [
              {
                scene: 'voiddeck',
                caption: 'She laughs. It is not even a real laugh. It comes out before she decides.',
                figures: [
                  { who: 'mei', at: 'right', emotion: 'worried', size: 0.7 },
                  { who: 'arun', at: 'left', emotion: 'proud', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'See? Even Mei thinks it’s funny.' }],
              },
              {
                scene: 'voiddeck',
                pov: 'daniel',
                caption: 'From where Daniel is standing, the laugh is the loudest thing in the void deck.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'sad', size: 0.76 }],
                drift: 'in',
              },
              {
                scene: 'corridor',
                caption: 'Wednesday. Someone does it again, and this time two people laugh before Arun has finished.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'ashamed', size: 0.66 },
                ],
                sfx: 'HA!',
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'sad', text: 'Eats lunch alone again. Tells his mother school is fine.' },
              { who: 'arun', emotion: 'smug', text: 'Learns that it works. Does it bigger next time.' },
              { who: 'mei', emotion: 'ashamed', text: 'Thinks about it at bedtime, which is when these things arrive.' },
            ],
          },
          {
            id: 'look-away',
            label: 'Look away and say nothing',
            detail: 'Not joining in. Not stopping it either.',
            gains: ['No risk at all', 'Mei keeps out of a thing that is not hers'],
            costs: ['Daniel cannot tell the difference between this and laughing', 'Arun reads silence as permission'],
            hinge: 'Daniel could not tell who laughed and who looked away. Does the difference matter, and to whom?',
            frames: [
              {
                scene: 'voiddeck',
                caption: 'She turns back to her book. The page does not move for a while.',
                figures: [{ who: 'mei', at: 'right', emotion: 'worried', size: 0.72 }],
                bubbles: [{ who: 'mei', text: 'Someone else will say something.', tone: 'think' }],
              },
              {
                scene: 'voiddeck',
                pov: 'daniel',
                caption: 'Daniel counts the people who are not looking at him. Eleven. He picks up his own bag.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'hurt', size: 0.74 }],
                props: [{ sprite: 'bag', x: 66, y: 82, size: 2.2 }],
              },
              {
                scene: 'classroom',
                caption: 'In class he gets a question right. Nobody says anything about that either.',
                figures: [
                  { who: 'daniel', at: 'centre', emotion: 'calm', size: 0.66 },
                  { who: 'mei', at: 'right', emotion: 'worried', size: 0.6, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'sad', text: 'Decides the safest thing is to be less visible.' },
              { who: 'ben', emotion: 'relieved', text: 'Relieved — if Mei is not saying anything, he does not have to.' },
              { who: 'arun', emotion: 'calm', text: 'Does not think about it again. Genuinely does not.' },
            ],
          },
          {
            id: 'pick-up',
            label: 'Pick the bag up and hand it back',
            detail: 'No speech. Just the bag, returned, in front of everyone.',
            gains: ['Daniel is not alone in the moment', 'It says the thing without a confrontation'],
            costs: ['Arun notices, and may turn it on Mei', 'It does not stop Arun doing it to someone else'],
            hinge: 'She said nothing to Arun at all. Was that cowardice, or the smartest thing in the episode?',
            frames: [
              {
                scene: 'voiddeck',
                caption: 'Mei walks over, picks it up, brushes it off, holds it out.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'determined', size: 0.72 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.7 },
                ],
                props: [{ sprite: 'bag', x: 50, y: 78, size: 2.2 }],
              },
              {
                scene: 'voiddeck',
                pov: 'arun',
                caption: 'Arun had not thought of the bag as a thing that belonged to somebody.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'surprised', size: 0.68 },
                  { who: 'ben', at: 'centre', emotion: 'worried', size: 0.6, back: true },
                ],
                bubbles: [{ who: 'arun', text: 'It was a joke.', tone: 'say' }],
              },
              {
                scene: 'voiddeck',
                pov: 'daniel',
                caption: 'Daniel says thanks so quietly that only Mei hears it. He remembers it for a long time.',
                figures: [
                  { who: 'daniel', at: 'centre', emotion: 'relieved', size: 0.72 },
                  { who: 'mei', at: 'right', emotion: 'calm', size: 0.66 },
                ],
                bubbles: [{ who: 'daniel', text: 'Thanks.', tone: 'whisper' }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'One person in this school is on his side. That changes the week.' },
              { who: 'arun', emotion: 'worried', text: 'Did not enjoy being watched doing it. Does not know what to do with that yet.' },
              { who: 'ben', emotion: 'thinking', text: 'Saw that it was possible. Files it away.' },
              { who: 'mei', emotion: 'determined', text: 'Finds out she can do it. The second time is easier.' },
            ],
          },
          {
            id: 'tell-adult',
            label: 'Go and tell Ms Lim now',
            detail: 'Leave the void deck and find an adult while it is still happening.',
            gains: ['An adult knows, and can watch for a pattern', 'It is not left to the children to fix'],
            costs: ['Daniel has no idea it is coming and is put in the middle of it', 'Mei may be called a snitch by Monday afternoon'],
            hinge: 'Telling an adult was the responsible move and it cost Daniel his choice about being noticed. How could it have been done better?',
            frames: [
              {
                scene: 'corridor',
                caption: 'Mei finds Ms Lim between the staff room and the hall.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'worried', size: 0.66 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.74 },
                ],
                bubbles: [{ who: 'mei', text: 'Arun kicked Daniel’s bag across the void deck.' }],
              },
              {
                scene: 'voiddeck',
                caption: 'Ms Lim arrives in ninety seconds. Everyone stops. Everyone looks at Daniel.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'determined', size: 0.76 },
                  { who: 'arun', at: 'centre', emotion: 'scared', size: 0.64 },
                  { who: 'daniel', at: 'right', emotion: 'ashamed', size: 0.64 },
                ],
                sfx: '',
              },
              {
                scene: 'corridor',
                pov: 'daniel',
                caption: 'Daniel did not want a scene. Now he is the boy there was a scene about.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'worried', size: 0.74 }],
                bubbles: [{ who: 'daniel', text: 'I wish she hadn’t.', tone: 'think' }, { who: 'daniel', text: 'I’m glad she did.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'worried', text: 'Safer, and more visible. Both are true at once.' },
              { who: 'arun', emotion: 'angry', text: 'Angry at Mei rather than sorry about Daniel. That takes longer to shift.' },
              { who: 'teacher', emotion: 'determined', text: 'Now knows, and will watch. Nothing can be done about what nobody tells her.' },
            ],
          },
        ],
      },
    },
    {
      id: 'next-day',
      title: 'Tuesday',
      notes: [
        'Whatever was chosen, Tuesday happens. Point that out: the story does not reset.',
        'This beat hands the choice to Arun, so the class has to think from inside the person who caused it.',
      ],
      panels: [
        {
          scene: 'classroom',
          caption: 'Tuesday. Ms Lim puts them in pairs for the group task. Arun and Daniel.',
          figures: [
            { who: 'teacher', at: 'far-left', emotion: 'calm', size: 0.6, back: true },
            { who: 'arun', at: 'centre', emotion: 'worried', size: 0.68 },
            { who: 'daniel', at: 'right', emotion: 'calm', size: 0.66 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'arun',
          caption: 'Nobody has made Arun say anything. The bag is still sitting there between them.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'thinking', size: 0.74 }],
          bubbles: [{ who: 'arun', text: 'If I bring it up, it becomes a big thing.', tone: 'think' }],
        },
      ],
      choice: {
        who: 'arun',
        prompt: 'What does Arun do about yesterday?',
        options: [
          {
            id: 'double-down',
            label: 'Treat it as nothing',
            detail: '“People are being so dramatic about a bag.”',
            gains: ['Arun does not have to feel like the bad one', 'His friends get the version where he was funny'],
            costs: ['Daniel now knows it will happen again', 'Arun has to keep believing it, which gets harder'],
            hinge: 'Who is Arun protecting here? Himself from what, exactly?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'smug', size: 0.68 },
                  { who: 'daniel', at: 'right', emotion: 'calm', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'You’re not still bothered about the bag thing?' }],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'Daniel says no. He is bothered about the bag thing.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'ashamed', size: 0.72 }],
                bubbles: [{ who: 'daniel', text: 'No, it’s fine.' }],
              },
              {
                scene: 'canteen',
                caption: 'They finish the task. They do it well. They do not speak again that term except about the task.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.6, back: true },
                  { who: 'daniel', at: 'far-right', emotion: 'calm', size: 0.6, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'sad', text: 'Learns that “fine” is the word that ends conversations here.' },
              { who: 'arun', emotion: 'calm', text: 'Genuinely believes it was dealt with. This is the common ending.' },
            ],
          },
          {
            id: 'quick-sorry',
            label: 'Say sorry quickly and move on',
            detail: 'Get it over with before anyone else hears.',
            gains: ['It is said, which is more than most people manage', 'The pair can work together today'],
            costs: ['Daniel does not get to say what it was like', 'An apology for ending the discomfort is mostly for Arun'],
            hinge: 'Was that apology for Daniel or for Arun? How would you tell the difference?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'worried', size: 0.68 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'Sorry about yesterday. Anyway — question one.', tone: 'whisper' }],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'Daniel had three sentences ready. The conversation is already over.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'thinking', size: 0.72 }],
              },
              {
                scene: 'voiddeck',
                caption: 'At recess they are not enemies. They are not anything.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'daniel', at: 'far-right', emotion: 'calm', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'calm', text: 'Better than nothing, and he still has no idea whether Arun understood.' },
              { who: 'arun', emotion: 'relieved', text: 'Relieved. Has not learned much, but the relief is real.' },
            ],
          },
          {
            id: 'repair',
            label: 'Ask what it was actually like',
            detail: 'Say the thing, then stop talking and let Daniel answer.',
            gains: ['Daniel is treated as a person with a view', 'Arun finds out what he did, which is the only way he changes it'],
            costs: ['It is uncomfortable for a full minute, which is a long time at eleven', 'Arun has to hear something true about himself'],
            hinge: 'This is the hardest option and the class may not pick it. Ask why it is hard, not whether it is right.',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'worried', size: 0.68 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.66 },
                ],
                bubbles: [{ who: 'arun', text: 'I kicked your bag and everyone laughed. What was that like?' }],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'Nobody has asked Daniel a question like that since he arrived.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'hurt', size: 0.74 }],
                bubbles: [{ who: 'daniel', text: 'I’ve been here eleven days. I didn’t know if it would keep happening.' }],
              },
              {
                scene: 'classroom',
                pov: 'arun',
                caption: 'Arun had not known that the eleven days were part of it.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'ashamed', size: 0.74 }],
                bubbles: [{ who: 'arun', text: 'I didn’t think about it like that.', tone: 'whisper' }],
              },
              {
                scene: 'canteen',
                caption: 'It is not fixed. They sit together at lunch twice that week, which is not nothing.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'daniel', at: 'centre', emotion: 'calm', size: 0.64 },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'Got to say it. That is most of what repair is.' },
              { who: 'arun', emotion: 'ashamed', text: 'Feels worse today and is less likely to do it again. Both of those are the point.' },
              { who: 'mei', emotion: 'proud', text: 'Sees it from across the room and understands what yesterday was for.' },
            ],
          },
        ],
      },
    },
    {
      id: 'close',
      title: 'Friday',
      notes: ['End quietly. Do not add a moral — the debrief is next and it belongs to the class.'],
      panels: [
        {
          scene: 'voiddeck',
          span: 2,
          pov: 'daniel',
          caption: 'Friday, the same fifteen minutes. Day fifteen.',
          figures: [
            { who: 'daniel', at: 'centre', emotion: 'calm', size: 0.7 },
            { who: 'mei', at: 'right', emotion: 'calm', size: 0.62, back: true },
            { who: 'arun', at: 'far-left', emotion: 'calm', size: 0.6, back: true },
          ],
          bubbles: [{ who: 'daniel', text: 'Nothing happened today.', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What actually happened? Tell it as the facts, with no opinions in it yet.',
      'Mei had four options. Which was the easiest, and which was the kindest? Were they the same one?',
      'Daniel could not tell who laughed and who looked away. Does that mean they are the same thing?',
      'Arun never meant to hurt anyone. Does that change what he owed Daniel afterwards?',
      'What would make it easier for someone in this class to do the harder thing on Monday?',
    ],
    listen: [
      'Listen for reasons rather than verdicts. “Because it would feel bad for Daniel” is worth more than “it was wrong”.',
      'Watch for the class deciding there was a correct button. There was not; ask what each option cost.',
      'Note who says the brave option is easy. It is not, and saying so lets the quiet ones stay silent.',
    ],
    close: 'Nobody in this story is a bully and nobody is a hero. The difference between the endings is one person deciding to be in it.',
  },
  teacherNotes: [
    'Run the whole episode in one lesson: roughly fifteen minutes on screen and ten on the debrief.',
    'Play it twice across the term with different choices, so the class sees the alternative endings they did not pick.',
  ],
}

export default episode
