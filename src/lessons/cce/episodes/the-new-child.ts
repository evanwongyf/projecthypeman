import type { Episode } from '../types'

/**
 * Care, lesson 1. Inclusion without a shared language. The point the episode
 * argues for is that including somebody is a set of small practical acts, not
 * a feeling, and that being kind at somebody is not the same as including
 * them.
 */
const episode: Episode = {
  id: 'the-new-child',
  title: 'The new child',
  blurb: 'Nobody shares their language yet. Include without translating.',
  minutes: 25,
  tags: ['inclusion', 'empathy', 'respect', 'citizenship'],
  cast: ['daniel', 'mei', 'arun', 'nadia', 'teacher'],
  cover: { scene: 'classroom', faces: [{ who: 'daniel', emotion: 'worried' }, { who: 'mei', emotion: 'thinking' }] },
  beats: [
    {
      id: 'day-one',
      title: 'Day one, nine o’clock',
      notes: [
        'Run the first two panels in silence. Let the class feel how long a morning is when you cannot ask anything.',
        'Daniel is not shy and he is not slow. He has no words yet. Say that plainly.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'There is a new boy at the back. He has been in the country for nine days.',
          figures: [
            { who: 'daniel', at: 'far-right', emotion: 'worried', size: 0.6 },
            { who: 'mei', at: 'left', emotion: 'calm', size: 0.6 },
            { who: 'arun', at: 'centre', emotion: 'happy', size: 0.6 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'daniel',
          caption: 'He understands about one word in ten. He knows the word for toilet and he knows his own name.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'scared', size: 0.7 }],
        },
        {
          scene: 'canteen',
          caption: 'Lunch. Everyone goes somewhere, quickly, in the way that people do when they already know where they are going.',
          figures: [
            { who: 'daniel', at: 'far-left', emotion: 'sad', size: 0.6 },
            { who: 'arun', at: 'right', emotion: 'happy', size: 0.58, back: true },
            { who: 'nadia', at: 'far-right', emotion: 'happy', size: 0.58, back: true },
          ],
        },
      ],
      choice: {
        who: 'mei',
        prompt: 'Mei has noticed him standing at the end of the queue. What does she do?',
        options: [
          {
            id: 'be-nice',
            label: 'Smile and say hello loudly',
            detail: 'Slowly. And. Clearly.',
            gains: ['She has made contact, which is more than anyone else has done', 'He knows at least one person has seen him'],
            costs: ['Loud and slow is what people do to someone they think is stupid', 'It happens once and then she goes back to her friends'],
            hinge: 'She was kind. Was he included? Those came apart here; make the class say how.',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'mei', text: 'HEL-LO. ARE. YOU. OK?' }],
              },
              {
                scene: 'canteen',
                caption: 'He says yes, because yes is a word he has. She goes back to her table.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'sad', size: 0.66 }],
              },
              {
                scene: 'canteen',
                caption: 'Day four. He eats at the end of the bench. Everybody has been nice to him once.',
                figures: [{ who: 'daniel', at: 'far-left', emotion: 'sad', size: 0.62 }],
                drift: 'right',
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'sad', text: 'Has been smiled at by eleven people and sat with by none.' },
              { who: 'mei', emotion: 'calm', text: 'Thinks she has been welcoming. She has, once, for four seconds.' },
            ],
          },
          {
            id: 'sit',
            label: 'Sit next to him and say nothing much',
            detail: 'Eat lunch. Point at things occasionally.',
            gains: ['He is sitting with somebody, which is the thing that actually changes', 'No language required for either of them'],
            costs: ['It is awkward for about six minutes', 'Her friends save her a seat and she does not take it'],
            hinge: 'She barely spoke to him. Why did that work better than talking?',
            frames: [
              {
                scene: 'canteen',
                caption: 'She puts her tray down next to his. Neither of them says anything for a while.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                props: [{ sprite: 'tray', x: 50, y: 70, size: 1.8 }],
              },
              {
                scene: 'canteen',
                caption: 'She points at her noodles and says noodles. He says it back. That is the entire conversation.',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'happy', size: 0.62 },
                ],
                props: [{ sprite: 'noodles', x: 50, y: 72, size: 1.8 }],
              },
              {
                scene: 'canteen',
                caption: 'Day four. He sits down before she gets there, in the same place.',
                figures: [{ who: 'daniel', at: 'centre', emotion: 'calm', size: 0.66 }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'relieved', text: 'Has a seat. Everything else is easier once you have a seat.' },
              { who: 'mei', emotion: 'calm', text: 'Gave up one lunchtime with her friends. Got a friend out of it.' },
            ],
          },
          {
            id: 'bring',
            label: 'Bring him over to her table',
            detail: 'Not sit with him. Bring him in.',
            gains: ['He meets four people instead of one', 'It is a group thing, not a Mei thing, which lasts longer'],
            costs: ['It is far more exposing for him', 'One of the four is Nadia, who will ask him questions he cannot answer'],
            hinge: 'More people is better and also harder. How do you know which one somebody needs?',
            frames: [
              {
                scene: 'canteen',
                figures: [
                  { who: 'mei', at: 'left', emotion: 'determined', size: 0.62 },
                  { who: 'daniel', at: 'right', emotion: 'scared', size: 0.62 },
                ],
                bubbles: [{ who: 'mei', text: 'Come on.' }],
              },
              {
                scene: 'canteen',
                caption: 'Four people, all talking. Nadia asks him three questions and he does not get any of them.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'scared', size: 0.6 },
                  { who: 'nadia', at: 'centre', emotion: 'happy', size: 0.6 },
                  { who: 'arun', at: 'right', emotion: 'happy', size: 0.6 },
                ],
              },
              {
                scene: 'canteen',
                caption: 'Then Arun shows him a card game with no words in it. They play it every lunchtime for a month.',
                figures: [
                  { who: 'daniel', at: 'left', emotion: 'happy', size: 0.62 },
                  { who: 'arun', at: 'right', emotion: 'happy', size: 0.62 },
                ],
                props: [{ sprite: 'dice', x: 50, y: 70, size: 1.6 }],
              },
            ],
            ripple: [
              { who: 'daniel', emotion: 'happy', text: 'Six bad minutes and then a month of something good.' },
              { who: 'arun', emotion: 'happy', text: 'Found the thing that worked by accident, by offering something that needed no words.' },
              { who: 'nadia', emotion: 'thinking', text: 'Meant well and asked too much. Learns to wait.' },
            ],
          },
        ],
      },
    },
    {
      id: 'what-works',
      title: 'What actually works',
      notes: [
        'Build the list from the episode: a seat, something to do that needs no words, and the same thing again tomorrow.',
        'Ask who in your school arrived this year. Then ask what they would do on Monday.',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'Three things that worked, none of which were talking: a seat, a game with no words in it, and doing it again the next day.',
          figures: [
            { who: 'daniel', at: 'left', emotion: 'happy', size: 0.6 },
            { who: 'mei', at: 'right', emotion: 'calm', size: 0.6 },
          ],
        },
        {
          scene: 'classroom',
          pov: 'daniel',
          caption: 'By week three he has about a hundred words. All of them came from lunchtimes.',
          figures: [{ who: 'daniel', at: 'centre', emotion: 'proud', size: 0.68 }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What is the difference between being nice to someone and including them?',
      'Mei barely spoke in the option that worked best. Why did that work?',
      'What could you offer someone that does not need any words?',
      'Nadia asked three friendly questions and made it worse. What should she have done?',
      'Somebody joins this class next term. What are you doing at lunchtime on their first day?',
    ],
    listen: [
      'The kindness-versus-inclusion split is the whole lesson. Hold out for a child to say it in their own words.',
      'Collect concrete no-words activities: football, cards, drawing, handing out the books. Write them up.',
      'If you have children who arrived recently, do not turn to them. Let them join in if they want to.',
    ],
    close: 'Being welcoming once is a feeling. Being included is a seat, on Monday, and then again on Tuesday.',
  },
}

export default episode
