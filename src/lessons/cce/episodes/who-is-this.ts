import type { Episode } from '../types'

/**
 * Screens, lesson 2. Online safety taught by showing the mechanism rather
 * than the warning: three harmless questions, each answer repeated back
 * later, and the moment the child realises the other person is building
 * something out of them.
 */
const episode: Episode = {
  id: 'who-is-this',
  title: 'Who is this?',
  blurb: 'A friendly stranger in a game asks three questions. Every answer is repeated back later.',
  minutes: 25,
  tags: ['cyber wellness', 'safety', 'judgement', 'help-seeking'],
  cast: ['daniel', 'mei', 'teacher'],
  cover: { scene: 'phone', faces: [{ who: 'daniel', emotion: 'calm' }, { who: 'daniel', emotion: 'scared' }] },
  beats: [
    {
      id: 'the-first-question',
      title: 'The first question',
      notes: [
        'Nothing scary happens for most of this episode. That is deliberate — the warning signs are all small and friendly.',
        'Keep a list on the board of everything the stranger learns. The class will be surprised by the length.',
      ],
      panels: [
        {
          scene: 'home',
          span: 2,
          caption: 'Daniel plays a building game. You can chat with whoever is in your world.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'happy', size: 0.64 }],
          props: [{ sprite: 'tablet', x: 76, y: 60, size: 2.4 }],
        },
        {
          scene: 'phone',
          caption: 'Someone called BRICKBOSS99 helps him finish a wall. They are good at it and they are funny.',
        },
        {
          scene: 'phone',
          caption: 'Then: which school do you go to? I think my cousin goes there.',
          sfx: 'ping',
        },
      ],
      choice: {
        who: 'daniel',
        prompt: 'It is a normal question from someone who has been helpful all evening. What does Daniel type?',
        options: [
          {
            id: 'answer',
            label: 'Tell them the school',
            detail: 'It is just a school. Hundreds of children go there.',
            gains: ['The conversation keeps going and it is a good conversation', 'He is not rude to someone who helped him'],
            costs: ['It is the first of three', 'Each one on its own is nothing; together they are an address'],
            hinge: 'One answer was harmless. At what point did it stop being harmless?',
            frames: [
              {
                scene: 'phone',
                caption: 'Monday: the school. Wednesday: which bus. Friday: what time he gets to the void deck.',
              },
              {
                scene: 'phone',
                caption: 'Saturday. See you Monday then. With a smiling face after it.',
                sfx: 'ping',
              },
              {
                scene: 'home',
                pov: 'daniel',
                caption: 'Daniel reads it four times. He has not told this person anything he thought was private.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'scared', size: 0.7 }],
                bubbles: [{ who: 'daniel', text: 'I did not tell them where I live.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'scared', text: 'Gave away three small things and got back one large one.' },
              { who: 'mei', emotion: 'worried', text: 'Plays the same game and has answered the same question.' },
            ],
          },
          {
            id: 'deflect',
            label: 'Say something vague',
            detail: 'A school in the east. Nothing exact.',
            gains: ['The conversation carries on and he gives nothing away', 'He finds out what the other person does when they do not get an answer'],
            costs: ['He has to keep doing it, every time, and it is tiring'],
            hinge: 'He did not lie and he did not tell. Is that a skill worth practising?',
            frames: [
              {
                scene: 'phone',
                caption: 'A school in the east. BRICKBOSS99 asks again, differently, twice.',
              },
              {
                scene: 'phone',
                caption: 'Then: why are you being weird about it?',
                sfx: 'ping',
              },
              {
                scene: 'home',
                pov: 'daniel',
                caption: 'That question is the answer to his question.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'thinking', size: 0.7 }],
                bubbles: [{ who: 'daniel', text: 'A real cousin would not care.', tone: 'think' }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'determined', text: 'Learned the most useful thing in the episode: watch what they do when you say no.' },
            ],
          },
          {
            id: 'tell',
            label: 'Show the chat to someone at home',
            detail: 'Not switch it off. Show it.',
            gains: ['An adult sees the pattern Daniel cannot see yet', 'He does not lose the game, which matters to him'],
            costs: ['He has to admit he has been chatting to someone he does not know', 'He is worried the tablet gets taken away'],
            hinge: 'What would have to be true at home for showing someone to be the easy option?',
            frames: [
              {
                scene: 'home',
                caption: 'He turns the screen round rather than saying anything.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'worried', size: 0.68 }],
                props: [{ sprite: 'tablet', x: 70, y: 62, size: 2.2 }],
              },
              {
                scene: 'home',
                caption: 'Nobody shouts. They block the account together and look at who else is in the world.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'relieved', size: 0.68 }],
              },
              {
                scene: 'classroom',
                caption: 'Monday. Daniel tells Mei, who has been talking to the same account.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'mei', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'Kept the game. That is why showing someone was possible at all.' },
              { who: 'mei', emotion: 'scared', text: 'Had answered all three questions and had not thought about it once.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-list',
      title: 'What they already knew',
      notes: [
        'Read the board list out. School, bus, time, the name of his brother, the fact that nobody is home until six.',
        'Point out that Daniel never typed his address. He did not have to.',
      ],
      panels: [
        {
          scene: 'phone',
          span: 2,
          caption: 'Three questions over two weeks. None of them was the question they actually wanted answered.',
        },
        {
          scene: 'busstop',
          pov: 'daniel',
          caption: 'The bus, the stop, the time. He posted all of it one piece at a time.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'worried', size: 0.68 }],
        },
      ],
    },
    {
      id: 'what-to-say',
      title: 'The line that gets you out',
      notes: [
        'Practise it. Everybody says it out loud once. It is clumsy on purpose; clumsy is easier to remember.',
        'Second half of the rule: tell someone afterwards even if you handled it.',
      ],
      panels: [
        {
          scene: 'classroom',
          caption: 'Not an argument. Not an explanation. Just the line.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'determined', size: 0.68 }],
          bubbles: [{ who: 'daniel', text: 'I do not give that out. Want to build the roof?' }],
        },
        {
          scene: 'classroom',
          caption: 'And then the part that matters more: tell somebody at home, the same day.',
          figures: [
            { who: 'daniel', at: 'left', emotion: 'calm', size: 0.62 },
            { who: 'teacher', at: 'right', emotion: 'calm', size: 0.66 },
          ],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'Name the three questions in order.',
      'Which single question was dangerous?',
      'How did someone work out where Daniel would be on Monday morning without ever asking where he lives?',
      'BRICKBOSS99 asked why he was being weird about it. What does that tell you?',
      'Say the line out loud, all of you. Now tell me who you would show the chat to.',
    ],
    listen: [
      'The key realisation is that no single question was the dangerous one. Do not hand it to them; ask the third question again if nobody gets there.',
      'Many will say just block them. Ask what you lose by blocking and why that stops children doing it.',
      'Make them name a real adult. A rule with nobody attached to it does not get used.',
    ],
    close: 'Nobody asks a child for their address. They ask four easy questions and work it out.',
  },
}

export default episode
