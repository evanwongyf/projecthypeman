import type { Episode } from '../types'

/**
 * Honesty, lesson 5. Repair as work rather than words. Deliberately
 * unglamorous: the apology is minute one, and the episode is about weeks two
 * to five.
 */
const episode: Episode = {
  id: 'putting-it-right',
  title: 'Putting it right',
  blurb: 'Beyond sorry: the apology, the action and the time it takes.',
  minutes: 20,
  tags: ['repair', 'responsibility', 'resilience', 'integrity'],
  cast: ['nadia', 'siti', 'auntie', 'teacher'],
  cover: { scene: 'shop', faces: [{ who: 'nadia', emotion: 'ashamed' }, { who: 'auntie', emotion: 'calm' }] },
  beats: [
    {
      id: 'the-thing',
      title: 'The thing that happened',
      notes: [
        'Keep this short. The event is not the lesson; the five weeks afterwards are.',
        'Note that Nadia owns up on her own. The episode is not about getting caught.',
      ],
      panels: [
        {
          scene: 'shop',
          span: 2,
          caption: 'Nadia took a packet of sweets from Auntie Rose’s stall on Tuesday. Nobody saw and nobody has asked.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'worried', size: 0.64 }],
          props: [{ sprite: 'sweet', x: 72, y: 66, size: 1.8 }],
        },
        {
          scene: 'home',
          pov: 'nadia',
          caption: 'Wednesday, Thursday, Friday. It is eighty cents and it will not go away.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'ashamed', size: 0.7 }],
          bubbles: [{ who: 'nadia', text: 'It is eighty cents.', tone: 'think' }],
        },
        {
          scene: 'canteen',
          caption: 'Monday. She says it, standing at the counter, with people behind her.',
          figures: [
            { who: 'nadia', at: 'left', emotion: 'scared', size: 0.62 },
            { who: 'auntie', at: 'right', emotion: 'surprised', size: 0.68 },
          ],
          bubbles: [{ who: 'nadia', text: 'I took a packet last Tuesday. I did not pay.' }],
        },
      ],
      choice: {
        who: 'nadia',
        prompt: 'Auntie Rose says thank you for telling me. Now what?',
        options: [
          {
            id: 'sorry',
            label: 'Say sorry and go',
            detail: 'She has said it. That is the hard part done.',
            gains: ['She told the truth when she did not have to, which is genuinely difficult', 'Auntie Rose is not angry'],
            costs: ['Auntie Rose is still eighty cents down', 'Nadia feels better and nothing has actually been put back'],
            hinge: 'Who felt better after the apology? Who was still down eighty cents?',
            frames: [
              {
                scene: 'canteen',
                caption: 'Auntie Rose says it is all right. Nadia goes to class lighter.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'relieved', size: 0.66 }],
              },
              {
                scene: 'canteen',
                caption: 'The eighty cents is still missing from the tin at the end of the week.',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.68 }],
                props: [{ sprite: 'tin', x: 70, y: 64, size: 1.8 }],
              },
            ],
            ripple: [
              { who: 'nadia', emotion: 'relieved', text: 'Carrying nothing. Also gave nothing back.' },
              { who: 'auntie', emotion: 'calm', text: 'Forgave her and absorbed it, which is what she usually ends up doing.' },
            ],
          },
          {
            id: 'pay',
            label: 'Pay it back on Friday',
            detail: 'Eighty cents, out of her own money, this week.',
            gains: ['The money goes back where it came from', 'Nadia feels the eighty cents, which is the point of it'],
            costs: ['She goes without something small on Friday'],
            hinge: 'Saying sorry costs nothing. Paying it back costs eighty cents. Does that make it a better apology?',
            frames: [
              {
                scene: 'canteen',
                caption: 'Friday. Eighty cents on the counter before she orders.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'auntie', at: 'right', emotion: 'happy', size: 0.68 },
                ],
                props: [{ sprite: 'coin', x: 50, y: 70, size: 1.4 }],
              },
              {
                scene: 'canteen',
                caption: 'Auntie Rose puts it in the tin in front of her. Done, properly.',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.68 }],
                props: [{ sprite: 'tin', x: 68, y: 64, size: 1.8 }],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'happy', text: 'Got the eighty cents and something more useful: a customer she can trust.' },
              { who: 'nadia', emotion: 'proud', text: 'Went without a drink on Friday. That is what made it mean something.' },
            ],
          },
          {
            id: 'more',
            label: 'Pay it back and ask what else',
            detail: 'The money, and then: is there something I can do.',
            gains: ['Nadia stops being the person it happened to and starts being someone who fixes things', 'Auntie Rose actually needs the trays stacked'],
            costs: ['Four lunchtimes of stacking trays, which is boring and visible to everyone'],
            hinge: 'Was the extra work necessary? If not, what was it for?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'auntie', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                bubbles: [{ who: 'nadia', text: 'Is there something I can do as well?' }],
              },
              {
                scene: 'canteen',
                caption: 'Trays, Tuesday to Friday, ten minutes each lunchtime.',
                figures: [{ who: 'nadia', at: 'centre', emotion: 'calm', size: 0.64 }],
                props: [{ sprite: 'tray', x: 68, y: 68, size: 2 }],
              },
              {
                scene: 'canteen',
                caption: 'By Friday two other people are doing it with her, for no reason anybody can explain.',
                figures: [
                  { who: 'nadia', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'siti', at: 'right', emotion: 'happy', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'auntie', emotion: 'happy', text: 'Has her trays done and a child who will not take anything again.' },
              { who: 'nadia', emotion: 'proud', text: 'Is not the girl who took the sweets. She is the girl who does the trays.' },
              { who: 'siti', emotion: 'calm', text: 'Joined in without knowing why Nadia started. That is how it should work.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-time',
      title: 'How long it takes',
      notes: [
        'The three parts: say it, put it back, and then time. Children are usually only taught the first.',
        'Do not promise that trust comes back on a schedule. Say honestly that it comes back slowly.',
      ],
      panels: [
        {
          scene: 'canteen',
          span: 2,
          caption: 'Week one: she says it. Week two: she pays it. Weeks three to five: nothing happens, and that is the part that counts.',
          figures: [{ who: 'nadia', at: 'centre', emotion: 'calm', size: 0.64 }],
        },
        {
          scene: 'canteen',
          pov: 'auntie',
          caption: 'Auntie Rose stopped watching her in about the fifth week. Nobody announced it.',
          figures: [{ who: 'auntie', at: 'centre', emotion: 'happy', size: 0.68 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What were the three parts of putting it right?',
      'Which part did Nadia find hardest? Which would you find hardest?',
      'Why is paying back eighty cents different from saying sorry about eighty cents?',
      'How long did it take before Auntie Rose stopped watching her?',
      'Somebody puts something right with you. How long before you trust them again, honestly?',
    ],
    listen: [
      'The last question gets honest answers if you ask it about them, not about the characters. Some will say never; take that seriously.',
      'Watch for children treating the extra work as punishment. It is not — it is the part that restores them, and that distinction is worth the time.',
      'Nobody caught Nadia. Make sure that lands.',
    ],
    close: 'Sorry is the first minute. Putting it back is the first week. The rest of it is just time, and nobody can hurry that part up for you.',
  },
}

export default episode
