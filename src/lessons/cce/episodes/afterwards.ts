import type { Episode } from '../types'

/**
 * Standing up, lesson 5. The only episode with no choice in it. The class is
 * not deciding what somebody does; they are watching one conversation happen
 * slowly, and then practising it. Everything here is written to be said out
 * loud by a child, which is why the lines are short and slightly awkward.
 */
const episode: Episode = {
  id: 'afterwards',
  title: 'Afterwards',
  blurb: 'The repair conversation. The only episode without a choice: everyone practises what to say.',
  minutes: 20,
  tags: ['repair', 'empathy', 'responsibility', 'apology'],
  cast: ['arun', 'daniel', 'mei', 'teacher'],
  cover: { scene: 'voiddeck', faces: [{ who: 'arun', emotion: 'ashamed' }, { who: 'daniel', emotion: 'calm' }] },
  beats: [
    {
      id: 'a-week-later',
      title: 'A week later',
      notes: [
        'This follows Who’s watching. If the class has not done it, say in one line: Arun kicked Daniel’s bag across the void deck as a joke, a week ago.',
        'No choice in this episode. Say that at the start so nobody is waiting for buttons.',
      ],
      panels: [
        {
          scene: 'voiddeck',
          span: 2,
          caption: 'A week after the bag. Nothing has been said since. They are still in the same class.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'worried', size: 0.64 },
            { who: 'daniel', at: 'far-right', emotion: 'calm', size: 0.62, back: true },
          ],
        },
        {
          scene: 'voiddeck',
          pov: 'arun',
          caption: 'Arun has said sorry once already, on the day, quickly, while walking away.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'thinking', size: 0.7 }],
          bubbles: [{ who: 'arun', text: 'I already said it.', tone: 'think' }],
        },
        {
          scene: 'voiddeck',
          pov: 'daniel',
          caption: 'Daniel heard it. It did not do anything.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'sad', size: 0.7 }],
          bubbles: [{ who: 'daniel', text: 'He said it to the floor.', tone: 'think' }],
        },
      ],
    },
    {
      id: 'the-four-parts',
      title: 'What a real one has in it',
      notes: [
        'Four parts. Put them on the board as you go: name it, no but, what it did, what I will do.',
        'The second part is the one children drop. Watch for "sorry but you" in the practice.',
      ],
      panels: [
        {
          scene: 'voiddeck',
          caption: 'One. Say the actual thing you did. Not it or that.',
          figures: [{ who: 'arun', at: 'left', emotion: 'determined', size: 0.66 }, { who: 'daniel', at: 'right', emotion: 'calm', size: 0.66 }],
          bubbles: [{ who: 'arun', text: 'I kicked your bag across the void deck.' }],
        },
        {
          scene: 'voiddeck',
          caption: 'Two. Stop. No but. No it was a joke. No everyone was laughing.',
          figures: [{ who: 'arun', at: 'left', emotion: 'ashamed', size: 0.66 }, { who: 'daniel', at: 'right', emotion: 'calm', size: 0.66 }],
          bubbles: [{ who: 'arun', text: 'I am sorry.' }],
        },
        {
          scene: 'voiddeck',
          caption: 'Three. Say what it did. This is the part that is hard to say and the part that lands.',
          figures: [{ who: 'arun', at: 'left', emotion: 'worried', size: 0.66 }, { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.66 }],
          bubbles: [{ who: 'arun', text: 'Your bottle broke and everyone looked at you.' }],
        },
        {
          scene: 'voiddeck',
          caption: 'Four. Say what you are going to do. Something you can actually do.',
          figures: [{ who: 'arun', at: 'left', emotion: 'determined', size: 0.66 }, { who: 'daniel', at: 'right', emotion: 'thinking', size: 0.66 }],
          bubbles: [{ who: 'arun', text: 'I will bring you a bottle on Monday. And I will stop doing that.' }],
        },
      ],
    },
    {
      id: 'the-other-side',
      title: 'The other side of it',
      notes: [
        'Children are taught how to apologise and almost never taught how to receive one.',
        '“It’s fine” is the thing to unteach. It was not fine, and saying it was makes the apology pointless.',
      ],
      panels: [
        {
          scene: 'voiddeck',
          pov: 'daniel',
          caption: 'Daniel does not have to say it is fine. It was not fine.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'thinking', size: 0.7 }],
        },
        {
          scene: 'voiddeck',
          caption: 'Three things he can say, and all of them are allowed.',
          figures: [{ who: 'daniel', at: 'left', emotion: 'calm', size: 0.66 }, { who: 'arun', at: 'right', emotion: 'worried', size: 0.66 }],
          bubbles: [{ who: 'daniel', text: 'Okay. Thanks for saying it.' }],
        },
        {
          scene: 'voiddeck',
          figures: [{ who: 'daniel', at: 'left', emotion: 'determined', size: 0.66 }, { who: 'arun', at: 'right', emotion: 'worried', size: 0.66 }],
          bubbles: [{ who: 'daniel', text: 'I am still angry. But okay.' }],
        },
        {
          scene: 'voiddeck',
          figures: [{ who: 'daniel', at: 'left', emotion: 'sad', size: 0.66 }, { who: 'arun', at: 'right', emotion: 'ashamed', size: 0.66 }],
          bubbles: [{ who: 'daniel', text: 'I do not want to talk about it yet.' }],
        },
      ],
    },
    {
      id: 'what-it-does-not-fix',
      title: 'What it does not fix',
      notes: [
        'Important and often skipped: an apology is not a receipt. Daniel does not owe Arun his friendship back.',
        'End on the Monday panel. Repair is slow and that is normal.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Monday. There is a bottle on Daniel’s desk. They are not friends again. They are not enemies either.',
          figures: [
            { who: 'daniel', at: 'left', emotion: 'calm', size: 0.62 },
            { who: 'arun', at: 'right', emotion: 'calm', size: 0.62 },
          ],
          props: [{ sprite: 'bottle', x: 30, y: 62, size: 1.8 }],
        },
        {
          scene: 'classroom',
          pov: 'mei',
          caption: 'Mei saw the whole thing a week ago and said nothing. She has her own conversation to have.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'thinking', size: 0.68 }],
          bubbles: [{ who: 'mei', text: 'I should have said something.', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Say the four parts back to me in order.',
      'Which part is hardest to say out loud? Why that one?',
      'Why is “sorry but it was a joke” not an apology?',
      'Daniel did not say it was fine. Is he allowed to do that?',
      'Turn to the person next to you. One of you apologises for standing on a foot, with all four parts. Then swap.',
    ],
    listen: [
      'In the pair practice, listen for the but. It arrives within about four seconds.',
      'Listen for part three being skipped. Naming the effect is the whole difference between a sorry and an apology.',
      'Some children will not want to do the practice. Let them write it instead.',
    ],
    close: 'An apology is not a password. It does not unlock being friends again. It is just the first thing that has to happen.',
  },
  teacherNotes: [
    'If something real happened in your class this term, do not use it here. Use it next week, after they have the four parts.',
  ],
}

export default episode
