import type { Episode } from '../types'

/**
 * Standing up, lesson 4. Four situations and one question: handle it, ask for
 * help, or tell an adult now. Getting the level wrong in either direction
 * costs something, which is why this episode has three choices instead of one.
 */
const episode: Episode = {
  id: 'telling-isnt-tattling',
  title: 'Telling isn’t tattling',
  blurb: 'Handle it, ask for help, or tell an adult now: four situations and the cost of getting the level wrong.',
  minutes: 20,
  tags: ['responsibility', 'judgement', 'help-seeking', 'safety'],
  cast: ['siti', 'ben', 'arun', 'nadia', 'teacher'],
  cover: { scene: 'classroom', faces: [{ who: 'siti', emotion: 'thinking' }, { who: 'teacher', emotion: 'calm' }] },
  beats: [
    {
      id: 'the-rule',
      title: 'The rule everybody half knows',
      notes: [
        'Open by asking the class what tattling means to them. Most will say telling on someone to get them in trouble.',
        'The test this episode builds: is somebody going to get hurt, or do I just want them told off?',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Siti gets told she tells on people. She has started not telling anyone anything.',
          figures: [
            { who: 'siti', at: 'centre', emotion: 'worried', size: 0.66 },
            { who: 'nadia', at: 'far-right', emotion: 'smug', size: 0.58, back: true },
          ],
        },
        {
          scene: 'classroom',
          pov: 'siti',
          caption: 'Three things happen before lunch. She has to decide about each one.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'thinking', size: 0.72 }],
        },
      ],
    },
    {
      id: 'the-pencil',
      title: 'First: the pencil',
      notes: ['The smallest one. If the class escalates this, you have your whole lesson.'],
      panels: [
        {
          scene: 'classroom',
          caption: 'Arun has taken Ben’s pencil. Again. He is not hiding it.',
          figures: [
            { who: 'arun', at: 'left', emotion: 'smug', size: 0.62 },
            { who: 'ben', at: 'right', emotion: 'worried', size: 0.62 },
          ],
          props: [{ sprite: 'pencil', x: 36, y: 70, size: 1.6 }],
          bubbles: [{ who: 'ben', text: 'That is mine.' }],
        },
      ],
      choice: {
        who: 'siti',
        prompt: 'Ben has not asked for help. What does Siti do?',
        options: [
          {
            id: 'leave',
            label: 'Let Ben handle it',
            detail: 'It is his pencil and he has a mouth.',
            gains: ['Ben gets to deal with his own problem', 'Nobody is told off over a pencil'],
            costs: ['Ben asks twice and gives up', 'Arun learns that it works'],
            hinge: 'Nothing bad happened. Did anything good happen?',
            frames: [
              {
                scene: 'classroom',
                caption: 'Ben asks twice. Then he borrows one from the tray and says nothing else about it.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'sad', size: 0.68 }],
              },
              {
                scene: 'classroom',
                caption: 'Thursday, Arun takes the ruler. Same way.',
                figures: [
                  { who: 'arun', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'worried', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'Fine about the pencil. Not fine about being the one it happens to.' },
              { who: 'arun', emotion: 'calm', text: 'Has no idea this is a pattern. Nobody has told him.' },
            ],
          },
          {
            id: 'say',
            label: 'Say it to Arun herself',
            detail: 'Three words, across the table.',
            gains: ['It stops now and no adult is involved', 'Arun can fix it himself, which is easier than being told off'],
            costs: ['Arun says she is not in it', 'If he does not stop, she has used up the easy move'],
            hinge: 'She handled it. When is handling it yourself the wrong choice?',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'arun', at: 'right', emotion: 'surprised', size: 0.64 },
                ],
                bubbles: [{ who: 'siti', text: 'Give it back, Arun.' }],
              },
              {
                scene: 'classroom',
                caption: 'He rolls his eyes and puts it down. That is the whole event.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'calm', size: 0.66 }],
                props: [{ sprite: 'pencil', x: 62, y: 72, size: 1.6 }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Got the pencil back. Also learned that someone will say something.' },
              { who: 'arun', emotion: 'calm', text: 'Not embarrassed. It took four seconds.' },
            ],
          },
          {
            id: 'tell',
            label: 'Tell Ms Lim',
            detail: 'Go to the desk, in front of the class.',
            gains: ['Arun is told to stop by someone he has to listen to'],
            costs: ['Over a pencil, in front of everyone', 'The next time something real happens, people will say she always tells'],
            hinge: 'This is the choice the class is most sure about. Ask them why, and whether it is the pencil or the audience.',
            frames: [
              {
                scene: 'classroom',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.68 },
                ],
                bubbles: [{ who: 'teacher', text: 'Could you two have sorted this out?' }],
              },
              {
                scene: 'corridor',
                caption: 'At lunch somebody says it: she tells on people.',
                figures: [
                  { who: 'siti', at: 'centre', emotion: 'hurt', size: 0.66 },
                  { who: 'nadia', at: 'far-right', emotion: 'smug', size: 0.58, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'hurt', text: 'Did the right thing at the wrong size, and paid for it.' },
              { who: 'arun', emotion: 'angry', text: 'Gave the pencil back and is annoyed. Learns nothing about Ben.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-stairs',
      title: 'Second: the stairs',
      notes: [
        'This one is not a judgement call and the class should feel the difference immediately.',
        'Name the test out loud here: could somebody get hurt? Then it is not telling on anyone.',
      ],
      panels: [
        {
          scene: 'corridor',
          span: 2,
          caption: 'Someone has poured half a bottle of water down the top three steps and gone.',
          props: [{ sprite: 'bottle', x: 72, y: 72, size: 2 }],
          figures: [{ who: 'siti', at: 'left', emotion: 'surprised', size: 0.6 }],
          sfx: 'drip',
        },
        {
          scene: 'corridor',
          pov: 'siti',
          caption: 'P1 come down these stairs in four minutes.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'scared', size: 0.7 }],
          bubbles: [{ who: 'siti', text: 'That is not a pencil.', tone: 'think' }],
        },
      ],
      choice: {
        who: 'siti',
        prompt: 'Four minutes. What does Siti do?',
        options: [
          {
            id: 'adult',
            label: 'Find an adult now',
            detail: 'The nearest one, not the right one.',
            gains: ['It is dealt with before anybody comes down', 'Nobody has to be named for it to be fixed'],
            costs: ['She leaves the stairs for thirty seconds to go and find someone'],
            hinge: 'She told an adult and nobody called it tattling. What was different?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'determined', size: 0.64 },
                  { who: 'teacher', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                bubbles: [{ who: 'siti', text: 'The top stairs are wet. Really wet.' }],
              },
              {
                scene: 'corridor',
                caption: 'A cone and a mop. P1 come down the other side. Nothing happens, which is the point.',
                figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.66 }],
                props: [{ sprite: 'broom', x: 68, y: 66, size: 2.2 }],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'relieved', text: 'Nobody thanked her, because nobody knew there was anything to thank her for.' },
              { who: 'teacher', emotion: 'calm', text: 'Did not ask who did it. Asked where the water was.' },
            ],
          },
          {
            id: 'stand',
            label: 'Stand there and warn people',
            detail: 'Do not leave, tell everyone who comes.',
            gains: ['Somebody is there the whole time', 'No adult, no fuss'],
            costs: ['She warns thirty people one at a time and misses two', 'The water is still there at the end of lunch'],
            hinge: 'This is real help that does not scale. When does doing it yourself stop being enough?',
            frames: [
              {
                scene: 'corridor',
                caption: 'She catches most of them. Two come round the corner fast.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'worried', size: 0.62 },
                  { who: 'ben', at: 'right', emotion: 'surprised', size: 0.6 },
                ],
                sfx: 'skid',
              },
              {
                scene: 'corridor',
                caption: 'Nobody falls. She is still standing there when the bell goes.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'worried', text: 'Did a useful thing for twenty minutes instead of a quick thing once.' },
              { who: 'ben', emotion: 'surprised', text: 'Nearly went over. Did not notice the water or Siti.' },
            ],
          },
          {
            id: 'wait',
            label: 'Say nothing, hope it dries',
            detail: 'She does not know who did it and does not want to be asked.',
            gains: ['She is not involved in anything'],
            costs: ['A P1 goes down two steps on her back', 'Siti has to decide, afterwards, whether to say she knew'],
            hinge: 'The fear here is being asked who did it. Is that a good enough reason?',
            frames: [
              {
                scene: 'corridor',
                caption: 'She walks past it.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'worried', size: 0.66 }],
                drift: 'left',
              },
              {
                scene: 'corridor',
                caption: 'Eleven minutes later.',
                sfx: 'thump',
                figures: [{ who: 'siti', at: 'far-right', emotion: 'scared', size: 0.58 }],
              },
              {
                scene: 'classroom',
                caption: 'The P1 is fine. A wrist and a lot of crying. Siti says nothing about having seen it.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'ashamed', size: 0.68 }],
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'ashamed', text: 'Carrying something she could have put down in thirty seconds.' },
              { who: 'teacher', emotion: 'worried', text: 'Asks the class who saw water on the stairs. Nobody answers.' },
            ],
          },
        ],
      },
    },
  ],
  debrief: {
    ask: [
      'Same person, same morning, two different right answers. What changed?',
      'Finish this sentence: it is not telling on someone if…',
      'Ben did not ask Siti for help. Does that change what she should do?',
      'What is the cost of telling an adult about something small?',
      'Who in this school would you go to in four minutes? Name them.',
    ],
    listen: [
      'You want them to land on harm, not on rule-breaking. Someone could get hurt is the test that works at nine.',
      'If they say always tell an adult, go back to the pencil and let them feel why that is not true either.',
      'The last question is the useful one. Make them name a real adult and a real place.',
    ],
    close: 'Telling on someone is about getting them in trouble. Telling an adult is about stopping something. They do not look the same and they do not feel the same.',
  },
}

export default episode
