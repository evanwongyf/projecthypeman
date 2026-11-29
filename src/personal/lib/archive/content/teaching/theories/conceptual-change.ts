import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Students do not arrive empty. They arrive with working theories about force, heat, evolution, money and grammar that have served them well in everyday life and that are often wrong. Conceptual change research asks what has to happen for an existing idea to be replaced rather than merely covered, and why teaching so often leaves the old idea intact underneath the new words.',
  nutshell: [
    'Misconceptions are **not random errors**: they are coherent, useful-in-context models built from experience.',
    'Posner’s conditions: change needs **dissatisfaction** with the old idea, and a new idea that is **intelligible, plausible and fruitful**.',
    'diSessa argues most intuition is **fragments (p-prims)**, not theories — which is why students can hold contradictory ideas at once.',
    'The old idea is usually **suppressed, not deleted**: experts still show slower responses when rejecting intuitive-but-wrong statements.',
    'Teaching that works: **elicit, confront, resolve, apply** — with time for all four, and with the student doing the confronting.',
  ],
  sections: [
    {
      id: 'why',
      title: 'Why telling does not work',
      blocks: [
        { t: 'p', text: 'Ask a class why it is hotter in summer and many will say the Earth is closer to the Sun. Teach the tilt of the axis, test it a week later, and a stubborn fraction returns to distance. The old model was built from a strong everyday analogy — closer to a fire means warmer — and nothing in the lesson gave it a reason to lose.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'They are useful', body: 'The intuitive model predicts most of daily experience correctly. It is only wrong at the edges the curriculum cares about.' },
            { title: 'They are invisible', body: 'Students do not know they hold a theory, so they hear the new explanation as extra information rather than as a contradiction.' },
            { title: 'They are reinforced by language', body: '“The sun comes up”, “heat rises”, “she has a lot of energy”: everyday talk keeps the old model alive.' },
            { title: 'They survive assessment', body: 'A student can answer the exam question in school language and use the intuitive model everywhere else — knowledge that is inert rather than changed.' },
          ],
        },
      ],
    },
    {
      id: 'conditions',
      title: 'Posner’s four conditions',
      blocks: [
        {
          t: 'levels',
          caption: 'All four are needed. Most failed teaching provides the last three and skips the first.',
          items: [
            { name: 'Dissatisfaction', body: 'The learner must meet evidence their current idea cannot explain, and must notice that it cannot. Prediction before demonstration is the standard way to create this.' },
            { name: 'Intelligible', body: 'The new idea must be understandable in itself: the words, the diagram and the mechanism must make sense before any judgement about truth.' },
            { name: 'Plausible', body: 'It must seem like it could be true, which usually means reconciling it with other things the learner believes.' },
            { name: 'Fruitful', body: 'It must do more work than the old one: explain more cases, make better predictions, solve problems the old idea could not.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Predict–observe–explain', text: 'The simplest engine for dissatisfaction. Students commit to a written prediction, see the demonstration, then must explain the gap. The commitment matters: without it, memory quietly rewrites what they expected.' },
      ],
    },
    {
      id: 'sequence',
      title: 'A teaching sequence',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Elicit', body: 'Find the ideas in the room with a diagnostic question, a concept cartoon or a card sort. Use distractors written from known misconceptions, not random wrong answers.' },
            { title: '2. Confront', body: 'Set the ideas against evidence or against each other. Demonstration, data, a thought experiment, or two students arguing opposite cases.' },
            { title: '3. Resolve', body: 'Teach the canonical idea explicitly, and name what it explains that the intuitive one did not. Do not leave the class to construct it.' },
            { title: '4. Apply and extend', body: 'Use the new idea in several contexts, including ones where the old idea would predict something different, so the difference is practised rather than stated.' },
            { title: '5. Return', body: 'Revisit weeks later. Reversion is common, and spaced retrieval of the correct model is part of the treatment.' },
          ],
        },
        {
          t: 'example',
          title: 'A bridging analogy for a hard case',
          lines: [
            { label: 'The misconception', text: '“A table does not push up on a book. It just sits there.”' },
            { label: 'An anchor they accept', text: '“Does a spring push up on a book resting on it?” Everyone agrees it does.' },
            { label: 'Bridge one', text: '“Does a thin, bendy plank push up on the book?” Most agree — they can see it sag.' },
            { label: 'Bridge two', text: '“Does a thick plank that sags almost invisibly push up?” Now the sag is a matter of degree.' },
            { label: 'Target', text: '“Does the table, which sags by an amount too small to see, push up?” Clement’s bridging analogies work by making the target a member of a series the student already accepts.' },
          ],
        },
      ],
    },
    {
      id: 'common',
      title: 'Common misconceptions worth planning for',
      blocks: [
        {
          t: 'table',
          head: ['Subject', 'Intuitive idea', 'What to confront it with'],
          rows: [
            ['Physics', 'Motion requires a continuous force.', 'Objects on low-friction tracks, and asking what the force would be in deep space.'],
            ['Physics', 'Heavier objects fall faster.', 'Dropping objects of equal shape and different mass; then a feather in a vacuum tube.'],
            ['Biology', 'Organisms change because they need to.', 'Variation already present in a population; a selection simulation with dice.'],
            ['Chemistry', 'Mass is lost when something burns or dissolves.', 'Sealed-vessel mass measurements.'],
            ['Maths', 'Multiplication makes bigger; division makes smaller.', 'Multiplying by 0.5, dividing by 0.25, on a number line.'],
            ['Maths', 'A longer decimal is a larger number (0.125 > 0.3).', 'Place-value columns and a number line with both marked.'],
            ['Geography', 'Seasons are caused by distance from the Sun.', 'Opposite seasons in the two hemispheres at the same moment.'],
            ['Economics', 'A price ceiling makes things cheaper for everyone.', 'Queues, shortages and the rationing that follows.'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Design the distractors deliberately', text: 'A multiple-choice question whose wrong answers are the known misconceptions tells you what to teach next. A question whose wrong answers are arbitrary tells you only a score.' },
      ],
    },
  ],
  sources: [
    'Posner, G. J., Strike, K. A., Hewson, P. W. & Gertzog, W. A. (1982). Accommodation of a scientific conception. Science Education, 66(2).',
    'diSessa, A. A. (1993). Toward an epistemology of physics. Cognition and Instruction, 10.',
    'Vosniadou, S. (ed.) (2013). International Handbook of Research on Conceptual Change.',
    'Clement, J. (1993). Using bridging analogies and anchoring intuitions. Journal of Research in Science Teaching, 30(10).',
  ],
  related: ['teaching/subjects/science', 'teaching/theories/meaningful-learning', 'teaching/techniques/questioning/hinge-questions', 'teaching/theories/productive-failure'],
}

export default guide
