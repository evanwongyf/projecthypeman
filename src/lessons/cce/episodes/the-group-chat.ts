import type { Episode } from '../types'

/**
 * Standing up, lesson 3. Forwarding is the cheapest action in the episode and
 * the one with the longest tail: the class watches a message outlive the
 * moment it was funny in.
 */
const episode: Episode = {
  id: 'the-group-chat',
  title: 'The group chat',
  blurb: 'A message you could forward. Forwarding costs nothing now and arrives again three scenes later.',
  minutes: 25,
  tags: ['respect', 'responsibility', 'cyber wellness', 'bystander'],
  cast: ['mei', 'nadia', 'daniel', 'ben', 'teacher'],
  cover: { scene: 'phone', faces: [{ who: 'mei', emotion: 'worried' }, { who: 'daniel', emotion: 'hurt' }] },
  beats: [
    {
      id: 'the-message',
      title: 'The message',
      notes: [
        'Start with the chat, not the children. Ask who is in a group chat and how many people are in the biggest one.',
        'Nobody in this story is bullying anybody on purpose. That is what makes it hard to stop.',
      ],
      panels: [
        {
          scene: 'home',
          caption: 'Thursday night. Mei is in bed. The class chat has forty-one people in it.',
          figures: [{ who: 'mei', at: 'centre', emotion: 'calm', size: 0.66 }],
          props: [{ sprite: 'phone', x: 72, y: 62, size: 2.6 }],
        },
        {
          scene: 'phone',
          pov: 'mei',
          caption: 'Nadia has sent a photo of Daniel asleep on the bus, mouth open. Under it she has written: every morning.',
          sfx: 'ping',
        },
        {
          scene: 'home',
          pov: 'mei',
          figures: [{ who: 'mei', at: 'centre', emotion: 'thinking', size: 0.7 }],
          bubbles: [{ who: 'mei', text: 'It is a bit funny.', tone: 'think' }],
        },
        {
          scene: 'phone',
          caption: 'Six people have laughed at it. Daniel is in this chat. He has not said anything.',
        },
      ],
      choice: {
        who: 'mei',
        prompt: 'It is 9pm. What does Mei do with the photo?',
        options: [
          {
            id: 'forward',
            label: 'Send it to the other chat',
            detail: 'The one with the children from the other class in it. Eleven people.',
            gains: ['She is the one with the funny thing, for about an hour', 'Nobody can say she started it, because she did not'],
            costs: ['Fifty-two people have it now instead of forty-one', 'She cannot take it back, and she knows that before she presses send'],
            hinge: 'She did not take the photo and she did not write the caption. Is forwarding it a smaller thing or the same thing?',
            frames: [
              {
                scene: 'phone',
                caption: 'Sent. Eleven more people.',
                sfx: 'whoosh',
              },
              {
                scene: 'corridor',
                caption: 'Friday. Somebody from the other class says it in the corridor, out loud, to Daniel.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'surprised', size: 0.6 },
                  { who: 'mei', at: 'right', emotion: 'worried', size: 0.6, back: true },
                ],
                bubbles: [{ who: 'daniel', text: 'How do you even know that?' }],
              },
              {
                scene: 'busstop',
                caption: 'Monday. Daniel stands for the whole bus ride. He does that every morning now.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'sad', size: 0.66 }],
                drift: 'in',
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'hurt', text: 'Will not sleep on the bus again. A small thing he has lost.' },
              { who: 'mei', emotion: 'ashamed', text: 'Did the least of anybody and still made it bigger.' },
              { who: 'nadia', emotion: 'surprised', text: 'Thought it stayed in one chat. Is annoyed with Mei, which is interesting.' },
            ],
          },
          {
            id: 'nothing',
            label: 'Put the phone down',
            detail: 'Do not laugh, do not send it, do not say anything.',
            gains: ['She adds nothing to it', 'No argument with Nadia, who is hard to argue with'],
            costs: ['Daniel cannot tell the difference between her and the six who laughed', 'The photo is still there in the morning'],
            hinge: 'Doing nothing is not neutral here. Who can see that Mei did nothing?',
            frames: [
              {
                scene: 'home',
                caption: 'She puts the phone face down. The chat keeps going without her.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'worried', size: 0.68 }],
              },
              {
                scene: 'classroom',
                caption: 'Friday morning. Daniel sits down and does not look up. Nine people have laughed by now.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'sad', size: 0.62 },
                  { who: 'mei', at: 'right', emotion: 'worried', size: 0.62 },
                ],
              },
              {
                scene: 'classroom',
                pov: 'daniel',
                caption: 'From where Daniel is sitting, forty people saw it and nobody said anything.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'hurt', size: 0.7 }],
                bubbles: [{ who: 'daniel', text: 'Everyone thinks it is funny.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'hurt', text: 'Counts silence as agreement, because there is nothing else to count.' },
              { who: 'mei', emotion: 'worried', text: 'Knows she did not join in. Nobody else knows that.' },
            ],
          },
          {
            id: 'say',
            label: 'Write in the chat: take it down',
            detail: 'In front of forty-one people, including Nadia.',
            gains: ['Daniel sees that one person said something', 'It usually stops after one person says something'],
            costs: ['Nadia will say she cannot take a joke', 'Two people laugh at Mei instead, for about a day'],
            hinge: 'Mei typed six words. Why is that so much harder than forwarding it?',
            frames: [
              {
                scene: 'phone',
                caption: 'Mei types: take it down please. Then she waits, which is the worst part.',
                sfx: 'tap tap',
              },
              {
                scene: 'phone',
                caption: 'Nadia: it is a joke. Then, four minutes later, the photo is gone.',
              },
              {
                scene: 'corridor',
                caption: 'Friday. Daniel does not say thank you. He sits next to her at lunch, which is the same thing.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'relieved', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'One person out of forty-one. That was enough to change the week.' },
              { who: 'nadia', emotion: 'ashamed', text: 'Took it down and will not admit that she was embarrassed.' },
              { who: 'mei', emotion: 'worried', text: 'Got it right and still had a bad hour. Both are true.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-next-morning',
      title: 'The next morning',
      notes: [
        'Whatever the class chose, the photo exists on eleven to fifty-two phones. Ask what deleting it does and does not do.',
        'Good moment for the rule: before you forward, ask whether the person in it would want you to.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Ms Lim does not know about the chat. Nothing happened in her classroom.',
          figures: [
            { who: 'teacher', at: 'left', emotion: 'calm', size: 0.6 },
            { who: 'daniel', at: 'right', emotion: 'worried', size: 0.58 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'daniel',
          caption: 'Daniel could tell her. He would have to explain a photo he did not take and did not send.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'thinking', size: 0.7 }],
          bubbles: [{ who: 'daniel', text: 'And then what?', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'How many people had the photo at the end? Count them with me.',
      'Nadia took it. Six people laughed. Mei forwarded it or did not. Who did the most harm?',
      'Daniel said nothing the whole time. Why not?',
      'What is the difference between a joke and a joke somebody cannot get away from?',
      'Before you forward something about a person, what is one question you could ask yourself?',
    ],
    listen: [
      'Children often say the photo was fine and the caption was the problem. That is a good distinction; push on it.',
      'Watch for "he should just say something". Ask what it would cost him in front of forty people.',
      'Somebody will say delete it. Ask who else has already saved it.',
    ],
    close: 'Sending something takes one second and arrives for as long as people keep it. That is the whole difference.',
  },
  teacherNotes: [
    'If your class has a real group chat, do not name it. The point lands harder when it is obvious.',
  ],
}

export default episode
