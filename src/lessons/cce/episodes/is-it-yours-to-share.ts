import type { Episode } from '../types'

/**
 * Screens, lesson 3. Consent, at nine, without the word consent. A photo of
 * somebody else is theirs as much as yours, and the test is simply whether
 * you asked.
 */
const episode: Episode = {
  id: 'is-it-yours-to-share',
  title: 'Is it yours to share?',
  blurb: 'A photo of a friend, and the fact that you cannot get it back.',
  minutes: 25,
  tags: ['cyber wellness', 'respect', 'consent', 'friendship'],
  cast: ['nadia', 'siti', 'priya', 'teacher'],
  cover: { scene: 'playground', faces: [{ who: 'nadia', emotion: 'happy' }, { who: 'siti', emotion: 'hurt' }] },
  beats: [
    {
      id: 'the-photo',
      title: 'A good photo',
      notes: [
        'Start by establishing that it is a genuinely good photo and Nadia means well. If the class thinks she is being nasty, the lesson does not work.',
        'The question to hold all lesson: whose photo is it?',
      ],
      panels: [
        {
          scene: 'playground',
          span: 2,
          caption: 'Siti falls off the low wall into a puddle. She is laughing. Everyone is laughing, including her.',
          figures: [
            { who: 'siti', at: 'left', emotion: 'happy', size: 0.62 },
            { who: 'nadia', at: 'right', emotion: 'happy', size: 0.62 },
            { who: 'priya', at: 'far-right', emotion: 'happy', size: 0.58 },
          ],
          sfx: 'splash',
        },
        {
          scene: 'playground',
          caption: 'Nadia got a photo of it. It is a very good photo.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'proud', size: 0.68 }],
          props: [{ sprite: 'phone', x: 72, y: 58, size: 2.2 }],
        },
        {
          scene: 'playground',
          pov: 'siti',
          caption: 'Siti is laughing now. She is also soaked, in front of the whole level.',
          figures: [{ who: 'siti', at: 'centre', emotion: 'happy', size: 0.68 }],
        },
      ],
      choice: {
        who: 'nadia',
        prompt: 'Nadia has the photo on her phone at four o’clock. What does she do with it?',
        options: [
          {
            id: 'post',
            label: 'Put it in the class chat',
            detail: 'Everyone was there anyway.',
            gains: ['Forty people laugh at a genuinely funny thing', 'Nadia is the one who caught it'],
            costs: ['Siti was laughing in the playground and is not laughing in a chat', 'It gets saved, and reposted in March by someone else'],
            hinge: 'Everyone saw it happen. Why is a photo of it different from having been there?',
            frames: [
              {
                scene: 'phone',
                caption: 'Posted at 4:06. Fourteen laughing faces by half past.',
                sfx: 'ping ping ping',
              },
              {
                scene: 'classroom',
                caption: 'Friday. Somebody puts it on the board as a joke during a free period.',
                figures: [
                  { who: 'siti', at: 'left', emotion: 'ashamed', size: 0.62 },
                  { who: 'nadia', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
              },
              {
                scene: 'corridor',
                caption: 'March. A child Siti does not know says puddle girl in the corridor.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'hurt', size: 0.66 }],
                drift: 'in',
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'hurt', text: 'Laughed in the playground and is now a nickname. Both from the same four seconds.' },
              { who: 'nadia', emotion: 'ashamed', text: 'Deleted hers. That changed nothing, and she found that out slowly.' },
              { who: 'priya', emotion: 'worried', text: 'Checks what is behind her in photos now.' },
            ],
          },
          {
            id: 'ask',
            label: 'Show Siti first and ask',
            detail: 'Four words before sending anything.',
            gains: ['Siti gets to decide about a photo of Siti', 'If she says yes, it is funny with her instead of at her'],
            costs: ['Siti might say no, and then Nadia has a great photo she cannot use'],
            hinge: 'Asking takes ten seconds. What makes people skip it?',
            frames: [
              {
                scene: 'playground',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'siti', at: 'right', emotion: 'surprised', size: 0.64 },
                ],
                bubbles: [{ who: 'nadia', text: 'Can I send this one?' }],
              },
              {
                scene: 'playground',
                caption: 'Siti looks at it properly. Not that one. Send the one from before.',
                figures: [{ who: 'siti', at: 'centre', emotion: 'thinking', size: 0.68 }],
                bubbles: [{ who: 'siti', text: 'Not that one. The other one is fine.' }],
              },
              {
                scene: 'phone',
                caption: 'The other one goes in the chat. It is still funny. Nothing happens in March.',
              },
            ],
            ripple: [
              { who: 'siti', emotion: 'happy', text: 'Was asked, and said yes to a different photo. Both parts matter.' },
              { who: 'nadia', emotion: 'calm', text: 'Lost her best photo and kept her friend. She would not have put it that way.' },
            ],
          },
          {
            id: 'keep',
            label: 'Keep it, show nobody',
            detail: 'Just for her.',
            gains: ['Nothing spreads', 'She still has the photo'],
            costs: ['Siti does not know it exists, and finds out in two years when somebody scrolls back'],
            hinge: 'Is keeping a photo of someone, without telling them, the same as not sharing it?',
            frames: [
              {
                scene: 'home',
                caption: 'It sits in her phone with three thousand other pictures.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'calm', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'Two years later, scrolling back for something else, with four people looking over her shoulder.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'surprised', size: 0.62 },
                  { who: 'priya', at: 'right', emotion: 'happy', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'thinking', text: 'Did not share it and still had it to share later.' },
              { who: 'siti', emotion: 'surprised', text: 'Finds out there has been a photo of her for two years.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-rule',
      title: 'Two questions',
      notes: [
        'Build the two-question test with them: am I in it, and did I ask the people who are?',
        'Then the hard follow-up: deleting your copy does not delete the copies.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Two questions before you send a photo of a person. Am I the only one in it? Did I ask the others?',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
        {
          scene: 'phone',
          caption: 'And the thing that is true whatever you decide: you can delete yours, not theirs.',
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Siti was laughing when it happened. Does that mean she agreed to the photo?',
      'Whose photo is it: the person who pressed the button, or the person in it?',
      'Nadia deleted hers. How many copies were left?',
      'What are the two questions to ask before sending a photo with a person in it?',
      'Someone sends you a photo of a classmate that they would not like. What do you do with it?',
    ],
    listen: [
      'The strongest answer to question one is that laughing at the time is not the same as agreeing to it afterwards. Hold out for it.',
      'Children get the delete point intellectually and forget it immediately. Make them count copies out loud.',
      'The last question is where the behaviour actually changes. Collect three real answers.',
    ],
    close: 'If a person is in it, part of it is theirs. Asking costs ten seconds and it is the whole difference.',
  },
}

export default episode
