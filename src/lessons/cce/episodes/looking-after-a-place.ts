import type { Episode } from '../types'

/**
 * Care, lesson 4. One week in a corridor, with the mess visibly accumulating
 * from panel to panel. Nobody in this episode does anything large; the point
 * is that nothing large is required for a place to get worse.
 */
const episode: Episode = {
  id: 'looking-after-a-place',
  title: 'Looking after a place',
  blurb: 'Small neglects, accumulating visibly across one week.',
  minutes: 20,
  tags: ['citizenship', 'responsibility', 'community', 'care'],
  cast: ['arun', 'priya', 'ben', 'auntie', 'teacher'],
  cover: { scene: 'voiddeck', faces: [{ who: 'priya', emotion: 'thinking' }, { who: 'arun', emotion: 'calm' }] },
  beats: [
    {
      id: 'monday',
      title: 'Monday: one cup',
      notes: [
        'Play the week straight through. The mess should be visibly worse in each panel.',
        'Nobody does anything big. Say that at the end of the week, not the start.',
      ],
      panels: [
        {
          scene: 'voiddeck',
          caption: 'Monday. One cup on the bench. Somebody left in a hurry.',
          props: [{ sprite: 'cup', x: 56, y: 60, size: 1.6 }],
          figures: [{ who: 'arun', at: 'left', emotion: 'calm', size: 0.6 }],
        },
        {
          scene: 'voiddeck',
          caption: 'Tuesday. The cup is still there. Now there is a wrapper next to it, because there was already a cup.',
          props: [
            { sprite: 'cup', x: 54, y: 60, size: 1.6 },
            { sprite: 'sweet', x: 64, y: 62, size: 1.4 },
          ],
          figures: [{ who: 'ben', at: 'right', emotion: 'calm', size: 0.6 }],
        },
        {
          scene: 'voiddeck',
          caption: 'Thursday. Nobody sits on that end of the bench any more.',
          props: [
            { sprite: 'cup', x: 50, y: 60, size: 1.6 },
            { sprite: 'sweet', x: 60, y: 62, size: 1.4 },
            { sprite: 'bottle', x: 70, y: 58, size: 1.6 },
          ],
          figures: [{ who: 'priya', at: 'far-left', emotion: 'worried', size: 0.6 }],
        },
        {
          scene: 'voiddeck',
          caption: 'Friday. Auntie Rose clears it, on her own, after her shift. She does this most weeks.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.66 }],
          props: [{ sprite: 'broom', x: 68, y: 62, size: 2.2 }],
        },
      ],
      choice: {
        who: 'priya',
        prompt: 'It is Thursday and Priya is the one standing there looking at it. What does she do?',
        options: [
          {
            id: 'walk',
            label: 'Walk past',
            detail: 'She did not put any of it there, and that is true.',
            gains: ['She is not responsible for any of it and she is right about that'],
            costs: ['Auntie Rose does it on Friday, as always', 'By next Thursday it is the place where rubbish goes'],
            hinge: 'Priya was not responsible. Who was? Make the class actually name somebody.',
            frames: [
              {
                scene: 'voiddeck',
                caption: 'She walks past. So does everybody, all afternoon.',
                figures: [{ who: 'priya', at: 'centre', emotion: 'calm', size: 0.64 }],
                drift: 'left',
              },
              {
                scene: 'voiddeck',
                caption: 'Next Thursday there are nine things on the bench, and two of them are not rubbish, they are somebody’s shoes.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'surprised', size: 0.62 }],
              },
              {
                scene: 'canteen',
                caption: 'Auntie Rose stays twenty minutes later on Fridays now. Nobody has asked her to.',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'sad', text: 'Twenty minutes a week of somebody else’s afternoon.' },
              { who: 'priya', emotion: 'calm', text: 'Did nothing wrong. The place got worse anyway.' },
            ],
          },
          {
            id: 'clear',
            label: 'Pick up the three things',
            detail: 'Eleven seconds.',
            gains: ['The bench is a bench again', 'People sit on it on Friday, which is what it is for'],
            costs: ['She picks up rubbish that is not hers, which is annoying', 'Nobody notices, including the people who left it'],
            hinge: 'Eleven seconds and nobody saw. Is that worth doing?',
            frames: [
              {
                scene: 'voiddeck',
                caption: 'Three things, one bin, eleven seconds.',
                figures: [{ who: 'priya', at: 'centre', emotion: 'determined', size: 0.64 }],
                props: [{ sprite: 'bin', x: 76, y: 64, size: 2 }],
              },
              {
                scene: 'voiddeck',
                caption: 'Friday. Four people on the bench. Nothing on it.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'happy', size: 0.6 },
                  { who: 'arun', at: 'right', emotion: 'happy', size: 0.6 },
                ],
              },
              {
                scene: 'voiddeck',
                caption: 'Next Thursday: one cup. Somebody picks it up without thinking about it. It has become what you do here.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'calm', size: 0.62 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'happy', text: 'Went home at the normal time. Did not know why.' },
              { who: 'arun', emotion: 'calm', text: 'Copied it a week later without ever deciding to.' },
            ],
          },
          {
            id: 'ask',
            label: 'Get the two of them to do it',
            detail: 'Arun and Ben are both standing right there.',
            gains: ['Three people do eleven seconds of work instead of one person doing thirty', 'It becomes a thing the group does, not a thing Priya does'],
            costs: ['She has to ask out loud', 'One of them says why me, and she has to answer'],
            hinge: 'Doing it yourself is easier than asking. Why is asking better here?',
            frames: [
              {
                scene: 'voiddeck',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'arun', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'priya', text: 'Grab the bottle, I will get the rest.' }],
              },
              {
                scene: 'voiddeck',
                caption: 'Done in six seconds because there are three of them.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'happy', size: 0.6 },
                  { who: 'arun', at: 'centre', emotion: 'calm', size: 0.6 },
                  { who: 'ben', at: 'right', emotion: 'happy', size: 0.6 },
                ],
              },
              {
                scene: 'voiddeck',
                caption: 'Next week Arun does it before anybody asks, which is the whole thing working.',
                figures: [{ who: 'arun', at: 'centre', emotion: 'proud', size: 0.64 }],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'proud', text: 'Would never have started it. Joined in immediately when asked.' },
              { who: 'priya', emotion: 'happy', text: 'Spent six seconds and one awkward sentence and changed how the bench works.' },
              { who: 'auntie', emotion: 'happy', text: 'Has her Friday back.' },
            ],
          },
        ],
      },
    },
    {
      id: 'who-does-it',
      title: 'Who does it when nobody does',
      notes: [
        'Name the people who clean up after your school: cleaners, the canteen staff, whoever stays late. Use real job names.',
        'The useful frame is not do not litter. It is: somebody always picks it up, and here is who.',
      ],
      panels: [
        {
          scene: 'canteen',
          span: 2,
          caption: 'Everything that gets left somewhere gets picked up by somebody. There is no version where it just goes.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.64 }],
          props: [{ sprite: 'broom', x: 76, y: 66, size: 2 }],
        },
        {
          scene: 'voiddeck',
          caption: 'One cup on Monday is not a mess. One cup on Monday is permission.',
          props: [{ sprite: 'cup', x: 54, y: 60, size: 1.6 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'How many things were on the bench on Monday? On Thursday?',
      'Why did the wrapper arrive on Tuesday and not on Monday?',
      'Who cleaned it up in the end, and when?',
      'Priya did not drop any of it. Did she have any responsibility for it?',
      'Name one place in this school that is like that bench. What would eleven seconds do to it?',
    ],
    listen: [
      'The Tuesday question is the mechanism: mess invites mess. Children get this quickly and it is genuinely useful.',
      'Make them name the real people who clear up here. Vague gratitude is not the point; knowing who is.',
      'End on a real place in your school and, if you can, go and do the eleven seconds this week.',
    ],
    close: 'Nobody made that bench bad. That is exactly how benches get bad, and it is why somebody has to do the eleven seconds.',
  },
}

export default episode
