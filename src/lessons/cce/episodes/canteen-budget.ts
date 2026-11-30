import type { Episode } from '../types'

/**
 * Money choices, lesson 1. The arithmetic is deliberately easy; the decision
 * is not. Every option here is defensible, and each one leaves somebody short
 * of something later in the day.
 */
const episode: Episode = {
  id: 'canteen-budget',
  title: 'Canteen budget',
  blurb: '$1.50, a real menu, and a friend who forgot their money. Hunger at two o’clock is part of the lesson.',
  minutes: 25,
  tags: ['responsibility', 'care', 'financial literacy', 'needs and wants'],
  cast: ['priya', 'ben', 'auntie', 'siti', 'teacher'],
  cover: { scene: 'canteen', faces: [{ who: 'priya', emotion: 'thinking' }, { who: 'ben', emotion: 'worried' }, { who: 'auntie', emotion: 'calm' }] },
  beats: [
    {
      id: 'the-money',
      title: 'One dollar fifty',
      notes: [
        'Read the prices aloud with the class before the first choice. The maths should be free so the thinking is about the decision.',
        'Ask what each person in the class would normally buy with $1.50, before the story complicates it.',
      ],
      panels: [
        {
          scene: 'home',
          caption: 'Priya’s mother gives her $1.50 every morning. It is the same every morning.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'calm', size: 0.72 }],
          props: [{ sprite: 'coin', x: 74, y: 70, size: 1.8 }],
        },
        {
          scene: 'canteen',
          pov: 'priya',
          caption: 'Noodles $1.20 · Rice $1.00 · Bun $0.60 · Drink $0.50 · Fruit $0.40',
          figures: [
            { who: 'priya', at: 'left', emotion: 'thinking', size: 0.7 },
            { who: 'auntie', at: 'far-right', emotion: 'calm', size: 0.68, back: true },
          ],
          bubbles: [{ who: 'priya', text: 'Noodles and a drink is $1.70. That doesn’t work.', tone: 'think' }],
        },
      ],
    },
    {
      id: 'ben-forgot',
      title: 'Ben forgot',
      notes: [
        'Pause here before the choice. Ask: “Whose problem is this?” It is a better question than it sounds.',
        'Do not let the class settle it by voting on who is nicest. Push for what each option costs Priya.',
      ],
      panels: [
        {
          scene: 'canteen',
          figures: [
            { who: 'ben', at: 'left', emotion: 'ashamed', size: 0.68 },
            { who: 'priya', at: 'right', emotion: 'surprised', size: 0.7 },
          ],
          bubbles: [{ who: 'ben', text: 'I left my wallet at home. It’s fine, I’m not that hungry.' }],
        },
        {
          scene: 'canteen',
          pov: 'priya',
          caption: 'This is the third time this month. Priya has noticed. She has not said anything about noticing.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'thinking', size: 0.74 }],
          bubbles: [{ who: 'priya', text: 'Third time. Is he forgetting, or is there no wallet?', tone: 'think' }],
        },
        {
          scene: 'canteen',
          pov: 'ben',
          caption: 'Ben has worked out that “I forgot” is a sentence people accept.',
          figures: [{ who: 'ben', at: 'centre', emotion: 'worried', size: 0.72 }],
          drift: 'in',
        },
      ],
      choice: {
        who: 'priya',
        prompt: 'Priya has $1.50. What does she buy?',
        options: [
          {
            id: 'split',
            label: 'Two buns and share a drink',
            detail: '$0.60 + $0.60 + $0.50 = $1.70. She is twenty cents short, and asks Auntie Rose.',
            gains: ['Both of them eat', 'Ben is not left out in front of the queue'],
            costs: ['She owes Auntie Rose twenty cents and has to remember', 'Neither of them has much, and she is hungry by two'],
            hinge: 'Priya solved it by going into debt for twenty cents. Was that generous, or was it avoiding a harder conversation?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'worried', size: 0.7 },
                  { who: 'auntie', at: 'right', emotion: 'calm', size: 0.72 },
                ],
                props: [{ sprite: 'bun', x: 50, y: 80, size: 2 }],
                bubbles: [{ who: 'priya', text: 'I’m twenty cents short. Can I bring it tomorrow?' }],
              },
              {
                scene: 'canteen',
                figures: [{ who: 'auntie', at: 'centre', emotion: 'calm', size: 0.74 }],
                bubbles: [{ who: 'auntie', text: 'Tomorrow. I will remember, you know.' }],
              },
              {
                scene: 'classroom',
                pov: 'priya',
                caption: 'Two o’clock. Half a bun was not lunch.',
                figures: [{ who: 'priya', at: 'centre', emotion: 'worried', size: 0.72 }],
                bubbles: [{ who: 'priya', text: 'I can’t concentrate.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Ate today. Will say he forgot again on Thursday.' },
              { who: 'priya', emotion: 'worried', text: 'Hungry, in debt, and still has not asked the real question.' },
              { who: 'auntie', emotion: 'thinking', text: 'Has seen this before. Starts watching which children do not queue.' },
            ],
          },
          {
            id: 'own-lunch',
            label: 'Buy her own noodles',
            detail: '$1.20, with thirty cents left. Ben says he is not hungry and she takes him at his word.',
            gains: ['Priya eats properly and can work all afternoon', 'She keeps thirty cents, which is how saving starts'],
            costs: ['Ben eats nothing until he gets home', 'Taking “I’m fine” at face value is sometimes a way of not asking'],
            hinge: 'Ben said he was fine. When is believing someone respect, and when is it convenient?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'calm', size: 0.7 },
                  { who: 'ben', at: 'right', emotion: 'calm', size: 0.66 },
                ],
                props: [{ sprite: 'juice', x: 34, y: 78, size: 1.8 }],
                bubbles: [{ who: 'ben', text: 'Honestly, I’m fine.' }],
              },
              {
                scene: 'canteen',
                pov: 'ben',
                caption: 'Ben drinks water from the tap and talks loudly about something else.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'ashamed', size: 0.72 }],
              },
              {
                scene: 'classroom',
                caption: 'Last period. Ben gets two questions wrong that he would normally get right.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'sad', size: 0.68 },
                  { who: 'teacher', at: 'right', emotion: 'thinking', size: 0.68, back: true },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'sad', text: 'Hungry from eleven. Has decided not to mention it again.' },
              { who: 'priya', emotion: 'calm', text: 'Fine. Has thirty cents and a slight feeling she cannot name.' },
            ],
          },
          {
            id: 'ask-why',
            label: 'Ask Ben what is actually going on',
            detail: 'Quietly, away from the queue, before deciding anything about the money.',
            gains: ['The real problem comes into the open, where an adult can help', 'Ben finds out that someone noticed'],
            costs: ['It is embarrassing, and Ben may deny it and feel exposed', 'Nobody has eaten yet and the bell is in nine minutes'],
            hinge: 'This option spends time instead of money. When is that the better currency?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'worried', size: 0.7 },
                  { who: 'ben', at: 'right', emotion: 'scared', size: 0.68 },
                ],
                bubbles: [{ who: 'priya', text: 'That’s three times. Is something going on at home?', tone: 'whisper' }],
              },
              {
                scene: 'corridor',
                pov: 'ben',
                caption: 'Ben has not said this out loud to anybody.',
                figures: [{ who: 'ben', at: 'centre', emotion: 'hurt', size: 0.74 }],
                bubbles: [{ who: 'ben', text: 'Dad’s between jobs. It’s only for a bit.', tone: 'whisper' }],
              },
              {
                scene: 'classroom',
                caption: 'Priya tells Ms Lim at the end of the day. Not the whole class. Just Ms Lim.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.68 },
                  { who: 'teacher', at: 'right', emotion: 'calm', size: 0.74 },
                ],
              },
              {
                scene: 'canteen',
                caption: 'There is a scheme for this. There has been one all along, and nobody had told Ben’s family.',
                figures: [
                  { who: 'auntie', at: 'left', emotion: 'happy', size: 0.7 },
                  { who: 'ben', at: 'right', emotion: 'relieved', size: 0.68 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'relieved', text: 'Mortified for one afternoon, and eating lunch for the rest of the term.' },
              { who: 'priya', emotion: 'proud', text: 'Did the uncomfortable thing. Still has her $1.50.' },
              { who: 'teacher', emotion: 'determined', text: 'Could not help with something she did not know about.' },
            ],
          },
          {
            id: 'give-it-away',
            label: 'Give Ben the whole $1.50',
            detail: 'He eats, she does not. She will say she had a big breakfast.',
            gains: ['Ben gets a proper lunch today', 'It is the most generous act available, and it is real'],
            costs: ['Priya goes without, and lies about it', 'It fixes today and makes tomorrow exactly the same'],
            hinge: 'Generosity that nobody is allowed to notice: who is that protecting, and what does it not change?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'determined', size: 0.7 },
                  { who: 'ben', at: 'right', emotion: 'surprised', size: 0.68 },
                ],
                props: [{ sprite: 'coin', x: 50, y: 74, size: 1.6 }],
                bubbles: [{ who: 'priya', text: 'Take it. I had a huge breakfast.' }],
              },
              {
                scene: 'classroom',
                pov: 'priya',
                caption: 'She had toast at six. It is now half past one.',
                figures: [{ who: 'priya', at: 'centre', emotion: 'worried', size: 0.72 }],
              },
              {
                scene: 'busstop',
                caption: 'Thursday. The same thing happens. She has $1.50 again, and now a precedent.',
                figures: [
                  { who: 'ben', at: 'left', emotion: 'ashamed', size: 0.66 },
                  { who: 'priya', at: 'right', emotion: 'thinking', size: 0.68 },
                ],
              },
            ],
            ripple: [
              { who: 'ben', emotion: 'ashamed', text: 'Fed, and now owing something he cannot pay back.' },
              { who: 'priya', emotion: 'worried', text: 'Hungry, and has set up a situation she cannot keep up all term.' },
              { who: 'siti', emotion: 'thinking', text: 'Saw it from the next table. Wonders why nobody has told a teacher.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-maths',
      title: 'What the money actually does',
      notes: [
        'This beat is the arithmetic made visible. Run it as a quick whole-class calculation before moving on.',
        'The point is that a small weekly amount is a real decision, not that saving is virtuous.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Thirty cents left over, five days a week: $1.50 a week. In a term, about twenty dollars.',
          figures: [{ who: 'priya', at: 'left', emotion: 'thinking', size: 0.68 }],
          props: [
            { sprite: 'coin', x: 56, y: 52, size: 1.6 },
            { sprite: 'coin', x: 64, y: 58, size: 1.6 },
            { sprite: 'coin', x: 72, y: 52, size: 1.6 },
            { sprite: 'coin', x: 80, y: 58, size: 1.6 },
          ],
        },
        {
          scene: 'shop',
          caption: 'Twenty dollars is the thing in the window. Or it is forty lunches for somebody who had none.',
          figures: [{ who: 'priya', at: 'centre', emotion: 'thinking', size: 0.7 }],
          bubbles: [{ who: 'priya', text: 'Both of those are real. I only have the one twenty dollars.', tone: 'think' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What were the actual numbers? Work out what each choice cost, to the cent.',
      'Which option was the kindest to Ben today? Which was the kindest to Ben by the end of the term?',
      'Priya’s mother gives her the same amount every day. Does that change who the money belongs to?',
      'Was it Priya’s job to solve this? Who else could have, and why did nobody?',
      'If you were Ben, which of the four would you have wanted? Does your answer change if the whole class is listening?',
    ],
    listen: [
      'Listen for the difference between helping today and changing the situation. Most classes find that distinction here for the first time.',
      'Expect “just give him the money” to be popular. Ask what happens on Thursday, then Friday.',
      'If a child in your class is Ben, this episode will land differently for them. Decide in advance how you will handle that, and do not call on them.',
    ],
    close: 'Money runs out, and the choice of what it runs out on is the only part anyone controls.',
  },
  teacherNotes: [
    'Prices are set to make every combination arithmetic a P3 class can do in their heads.',
    'Pair with the needs-and-wants lesson rather than teaching them in the same week; this one is about people, that one is about things.',
  ],
}

export default episode
