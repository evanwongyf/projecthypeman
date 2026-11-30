import type { Episode } from '../types'

/**
 * Screens, lesson 4. A rumour with a mechanism: one true fact, one wrong
 * join, and forty people repeating it. The skill being built is asking what
 * would settle it, rather than deciding who to believe.
 */
const episode: Episode = {
  id: 'is-it-true',
  title: 'Is it true?',
  blurb: 'Two versions of the same story and the question of what would settle it.',
  minutes: 20,
  tags: ['critical thinking', 'cyber wellness', 'fairness', 'citizenship'],
  cast: ['arun', 'priya', 'ben', 'teacher', 'mei'],
  cover: { scene: 'corridor', faces: [{ who: 'priya', emotion: 'angry' }, { who: 'arun', emotion: 'worried' }] },
  beats: [
    {
      id: 'the-story',
      title: 'What people are saying',
      notes: [
        'Set out both versions plainly before any choice. The class will want to pick a side immediately; make them wait.',
        'The true fact and the wrong join are the two halves to keep separate all lesson.',
      ],
      panels: [
        {
          scene: 'corridor',
          span: 2,
          caption: 'By second break, everyone knows that Arun took the money from the class fund tin.',
          figures: [
            { who: 'arun', at: 'far-right', emotion: 'worried', size: 0.56, back: true },
            { who: 'priya', at: 'left', emotion: 'angry', size: 0.62 },
            { who: 'mei', at: 'centre', emotion: 'surprised', size: 0.6 },
          ],
          props: [{ sprite: 'tin', x: 20, y: 58, size: 1.8 }],
        },
        {
          scene: 'classroom',
          caption: 'Here is what is true: the tin is short eight dollars, and Arun was in the classroom alone at lunch.',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'thinking', size: 0.62 }],
        },
        {
          scene: 'classroom',
          pov: 'arun',
          caption: 'Here is the other thing that is true: he was in there getting his inhaler, and he does not want to say that.',
          figures: [{ who: 'arun', at: 'centre', emotion: 'worried', size: 0.7 }],
          bubbles: [{ who: 'arun', text: 'Nobody will believe that.', tone: 'think' }],
        },
      ],
      choice: {
        who: 'priya',
        prompt: 'Priya believes it, and three people have asked her if it is true. What does she do?',
        options: [
          {
            id: 'repeat',
            label: 'Tell them what she heard',
            detail: 'She says she heard it, not that she knows it. That feels like a difference.',
            gains: ['She is honest about where it came from', 'People stop asking her'],
            costs: ['Twelve more people now have it, and the "I heard" drops off after the second retelling', 'Arun is asked about it by a teacher who also heard it'],
            hinge: 'She said "I heard". By the fourth person it was "Arun took it". Where did that change happen?',
            frames: [
              {
                scene: 'corridor',
                caption: 'I heard it was Arun. Three times, to three people.',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'mei', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
              },
              {
                scene: 'canteen',
                caption: 'By the end of lunch it has lost the "I heard" completely.',
                sfx: 'buzz',
                figures: [{ who: 'ben', at: 'centre', emotion: 'thinking', size: 0.6 }],
              },
              {
                scene: 'classroom',
                caption: 'Thursday. The tin was eight dollars short because the form teacher took it out on Monday for the bus.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'surprised', size: 0.64 },
                  { who: 'arun', at: 'right', emotion: 'hurt', size: 0.64 },
                ],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'hurt', text: 'Cleared by Thursday. Half the level never heard the Thursday part.' },
              { who: 'priya', emotion: 'ashamed', text: 'Repeated something she thought was true, which is how most of this happens.' },
            ],
          },
          {
            id: 'check',
            label: 'Ask what would settle it',
            detail: 'Not who do you believe. What would prove it either way.',
            gains: ['Turns an argument into a question that has an answer', 'Takes about a minute'],
            costs: ['Nobody enjoys it', 'She looks like she is defending Arun, who she does not even like'],
            hinge: 'What would settle it is a different question from who do you believe. Which one do people usually ask?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'thinking', size: 0.62 },
                  { who: 'mei', at: 'right', emotion: 'surprised', size: 0.62 },
                ],
                bubbles: [{ who: 'priya', text: 'Who counted the tin?' }],
              },
              {
                scene: 'classroom',
                caption: 'Nobody counted it. Somebody looked at it and thought it seemed less.',
                figures: [{ who: 'mei', at: 'centre', emotion: 'surprised', size: 0.66 }],
              },
              {
                scene: 'classroom',
                caption: 'They count it with Ms Lim. Eight dollars out, and a note in the lid saying bus deposit.',
                figures: [
                  { who: 'teacher', at: 'left', emotion: 'calm', size: 0.64 },
                  { who: 'priya', at: 'right', emotion: 'relieved', size: 0.62 },
                ],
                props: [{ sprite: 'tin', x: 50, y: 68, size: 2 }],
              },
            ],
            ripple: [
              { who: 'arun', emotion: 'relieved', text: 'Never had to explain the inhaler to anybody.' },
              { who: 'priya', emotion: 'calm', text: 'Did not defend him. Asked a question. Those are not the same thing and the second one worked.' },
              { who: 'mei', emotion: 'thinking', text: 'Had been about to tell four more people.' },
            ],
          },
          {
            id: 'say-nothing',
            label: 'Say she does not know',
            detail: 'True, and it stops with her.',
            gains: ['She adds nobody to the count', 'She has not accused anyone'],
            costs: ['The story keeps going without her', 'Arun is still being looked at on Friday'],
            hinge: 'Not spreading it is better than spreading it. Is it enough?',
            frames: [
              {
                scene: 'corridor',
                figures: [
                  { who: 'priya', at: 'left', emotion: 'calm', size: 0.62 },
                  { who: 'mei', at: 'right', emotion: 'calm', size: 0.62 },
                ],
                bubbles: [{ who: 'priya', text: 'I do not know. I was not there.' }],
              },
              {
                scene: 'canteen',
                caption: 'It travels round her and gets to the same place by Wednesday.',
                figures: [{ who: 'arun', at: 'far-right', emotion: 'sad', size: 0.6 }],
              },
            ],
            ripple: [
              { who: 'priya', emotion: 'calm', text: 'Clean hands. Nothing changed.' },
              { who: 'arun', emotion: 'sad', text: 'Still the boy who took the money, to about thirty people.' },
            ],
          },
        ],
      },
    },
    {
      id: 'the-shape',
      title: 'How it was built',
      notes: [
        'Draw it: true fact, plus a gap, plus a guess, equals a story. Then the story loses the word guess.',
        'The sentence to practise: how do we know that?',
      ],
      panels: [
        {
          scene: 'classroom',
          span: 2,
          caption: 'One true fact. One gap. One guess. Forty repeats. Nobody lied at any point.',
          figures: [{ who: 'teacher', at: 'centre', emotion: 'calm', size: 0.62 }],
        },
        {
          scene: 'classroom',
          caption: 'Four words that would have stopped it on Tuesday: how do we know?',
          figures: [{ who: 'priya', at: 'centre', emotion: 'determined', size: 0.66 }],
          bubbles: [{ who: 'priya', text: 'How do we know?' }],
        },
      ],
    },
  ],
  debrief: {
    ask: [
      'What was actually true at the start? Only the true parts.',
      'Where did the guess get added?',
      'Did anyone in this story lie?',
      'What would have settled it, and how long would that have taken?',
      'Somebody tells you something about a classmate tomorrow. What is the first thing you ask?',
    ],
    listen: [
      'The useful distinction is between a fact and a join. Keep sending them back to the two true things at the start.',
      'If a child says Arun should have just explained, ask why he did not want to, and let the class sit with that.',
      'Push past "do not spread rumours". The skill is the question, not the prohibition.',
    ],
    close: 'Most untrue stories are made of true pieces put next to each other. That is why asking how do we know works better than asking who is lying.',
  },
}

export default episode
