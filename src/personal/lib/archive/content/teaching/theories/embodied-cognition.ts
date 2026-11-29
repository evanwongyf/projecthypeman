import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Thinking is not confined to the head. People gesture while explaining even on the telephone, count on their fingers long after they can do it mentally, and understand abstract ideas through physical metaphors — higher, closer, heavier, before. Embodied cognition takes this seriously, and it has produced a set of classroom findings that are modest, well replicated and almost free to use.',
  nutshell: [
    'Abstract concepts are frequently understood through **physical and spatial metaphor**; teaching can use this deliberately.',
    '**Gesture helps both the speaker and the listener**: students who gesture while explaining learn more, and teachers whose gestures match their words are understood better.',
    'Gesture reveals knowledge **not yet in speech** — a mismatch between hand and words marks a student on the edge of understanding.',
    'Acting out, manipulating and moving produce reliable but **modest** gains, strongest in early years, geometry, physics and language.',
    'Be careful: this is a research programme with real findings, and also a label attached to a lot of weak “movement improves learning” claims.',
  ],
  sections: [
    {
      id: 'gesture',
      title: 'Gesture in the classroom',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teacher gesture', body: 'Pointing, tracing and shaping while explaining reduces the load of connecting speech to a diagram. It is the physical equivalent of the signalling principle in multimedia learning.' },
            { title: 'Student gesture while explaining', body: 'Asking students to explain with their hands improves their own retention — gesture appears to lighten working memory and to stabilise an emerging idea.' },
            { title: 'Gesture–speech mismatch', body: 'Goldin-Meadow’s finding: a child whose hands express a strategy their words do not is in transition and is unusually ready to be taught. Watch hands during explanations.' },
            { title: 'Instructed gesture', body: 'Teaching a specific gesture — sweeping a hand to show equivalence across an equals sign — has produced measurable learning gains in arithmetic studies.' },
            { title: 'Shared gesture vocabulary', body: 'A class with agreed hand signs for concepts (parallel, increase, balance) gets a fast non-verbal channel for checking understanding.' },
            { title: 'Caution', body: 'Gestures that conflict with the point, or random enthusiasm, add noise. The gesture has to encode the structure.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A thirty-second technique', text: 'When a student is stuck explaining, say: “Show me with your hands.” A surprising number can gesture a relationship they cannot yet put into words, and the words follow from the gesture.' },
      ],
    },
    {
      id: 'metaphor',
      title: 'Spatial and physical metaphor',
      blocks: [
        { t: 'p', text: 'Lakoff and Johnson documented how much abstract language rests on physical metaphor: prices rise, arguments are attacked and defended, time moves forward, moods are up or down. Teaching that makes the underlying metaphor explicit and consistent tends to be clearer than teaching that mixes metaphors without noticing.' },
        {
          t: 'table',
          head: ['Concept', 'Embodied metaphor to use consistently', 'Mixed metaphor to avoid'],
          rows: [
            ['Equations', 'Balance: both sides must weigh the same', 'Mixing balance with “move it across and change the sign”, which is a different and opaque image'],
            ['Negative numbers', 'Position on a line, direction of travel', 'Debt and temperature in the same lesson without linking them'],
            ['Fractions', 'Parts of a whole object, then position on a line', 'Switching between pizza and number line without naming the shift'],
            ['Energy', 'Stores and transfers, like moving water between containers', '“Energy is used up”, which contradicts conservation'],
            ['Historical causation', 'Threads and weight, a scale of significance', 'Chains that imply single-cause inevitability'],
            ['Grammar', 'Sentence as a structure built from blocks', 'Rules presented as arbitrary prohibitions'],
          ],
        },
      ],
    },
    {
      id: 'moving',
      title: 'Moving, acting and manipulating',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Acting out text', body: 'Glenberg’s work: young children who physically move toys to match sentences while reading show improved comprehension and memory, with imagined movement working later.' },
            { title: 'Walking the graph', body: 'Students physically walking a distance–time graph in front of a motion sensor produces durable understanding of gradient as speed.' },
            { title: 'Manipulatives', body: 'Effective when the link to the symbols is explicit; plain materials beat highly realistic ones, which distract.' },
            { title: 'Whole-body in language learning', body: 'Total physical response and acting out vocabulary show better retention than translation lists for concrete words.' },
            { title: 'Physical models', body: 'Holding a shape, folding a net, building a circuit: the hands supply information that a picture does not.' },
            { title: 'What it is not', body: 'General “movement breaks improve learning” claims are much weaker, and the brain-based versions of them are usually neuromyths.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Keep the load in mind', text: 'Physical activity added to a task is extra to process. It helps when the movement *is* the structure of the idea, and hinders when it is decoration around it — the same test as for any multimedia element.' },
      ],
    },
    {
      id: 'practice',
      title: 'Using it without overclaiming',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Choose one metaphor per concept and use it consistently across the department.',
            'Design two or three deliberate gestures for the key relationships in a topic, and use them every time.',
            'Ask students to explain with hands as well as words, and watch for mismatches.',
            'Use manipulatives for new learning at any age, and always name the link to the notation.',
            'Where an idea has a natural physical enactment — number line, balance, forces, grammar structure — use it before the abstraction.',
            'Treat claims that movement in general improves learning with the same scepticism as any other brain-based product.',
          ],
        },
        { t: 'quote', text: 'The hands often know before the mouth does. It is worth looking at them.', by: 'The most usable finding in this area' },
      ],
    },
  ],
  sources: [
    'Goldin-Meadow, S. (2003). Hearing Gesture: How Our Hands Help Us Think. Harvard University Press.',
    'Lakoff, G. & Johnson, M. (1980). Metaphors We Live By. University of Chicago Press.',
    'Glenberg, A. M. et al. (2004). Activity and imagined activity can enhance young children’s reading comprehension. Journal of Educational Psychology.',
    'Cook, S. W., Mitchell, Z. & Goldin-Meadow, S. (2008). Gesturing makes learning last. Cognition, 106(2).',
  ],
  related: ['teaching/techniques/learning-strategies/dual-coding', 'teaching/taxonomies/bruner-modes', 'teaching/theories/multimedia-learning', 'teaching/subjects/maths'],
}

export default guide
