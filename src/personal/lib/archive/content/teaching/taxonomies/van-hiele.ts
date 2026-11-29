import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two Dutch teachers, Pierre van Hiele and Dina van Hiele-Geldof, noticed that their geometry students were not failing for lack of effort but were reasoning at a different level from the textbook. Their model describes five levels of geometric thought, each with its own language, and makes an uncomfortable claim: a student cannot understand instruction pitched more than one level above their own.',
  nutshell: [
    'Five levels: **visualisation, analysis, abstraction (informal deduction), deduction, rigour**.',
    'Progress depends on **instruction, not age**. Many secondary students are still at level 1 or 2.',
    'Each level has **its own meaning for the same word**: “square” means a shape that looks like one at level 0 and a rectangle with equal sides at level 2.',
    'Teaching across a gap fails: both sides use the same words and mean different things.',
    'The van Hieles also gave five **phases of instruction** for moving a class up one level.',
  ],
  sections: [
    {
      id: 'levels',
      title: 'The five levels',
      blocks: [
        {
          t: 'levels',
          caption: 'Numbered 0–4 in the American literature and 1–5 in the Dutch. The order is what matters.',
          items: [
            { name: 'Level 0 — Visualisation', body: 'Shapes are judged by overall appearance. “It’s a rectangle because it looks like a door.” A rotated square is often not a square. Properties are not yet separable from the whole.', verbs: ['identify', 'name', 'sort by look'] },
            { name: 'Level 1 — Analysis', body: 'Shapes have properties, discovered by measuring and folding. “A rectangle has four right angles and opposite sides equal.” Properties are a list, not yet related; a square is not seen as a rectangle.', verbs: ['measure', 'list properties', 'test'] },
            { name: 'Level 2 — Abstraction', body: 'Properties are ordered and related. Definitions become meaningful and class inclusion appears: a square is a rectangle. Informal deduction: “if opposite sides are parallel then …”.', verbs: ['define', 'classify', 'justify informally'] },
            { name: 'Level 3 — Deduction', body: 'Proof as a system: axioms, theorems, necessary and sufficient conditions. The student can construct a proof, not just follow one.', verbs: ['prove', 'derive', 'assume'] },
            { name: 'Level 4 — Rigour', body: 'Comparison of axiomatic systems themselves, including non-Euclidean geometry. Rarely reached before university.', verbs: ['compare systems', 'axiomatise'] },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The classic mismatch', text: 'A teacher at level 3 asks for a proof; the class is at level 1, where properties are facts to recall rather than statements that imply each other. The students memorise the proof as a sequence of sentences. Nothing is learned about deduction.' },
      ],
    },
    {
      id: 'diagnosis',
      title: 'Diagnosing the level',
      blocks: [
        {
          t: 'table',
          head: ['Question', 'Level 0 answer', 'Level 1 answer', 'Level 2 answer'],
          rows: [
            ['Is this a square? (rotated 45°)', '“No, it’s a diamond.”', '“Yes — four equal sides, four right angles.”', '“Yes, and it is also a rhombus and a rectangle.”'],
            ['What is a rectangle?', '“A shape like this.”', '“Four right angles, opposite sides equal and parallel.”', '“A parallelogram with a right angle — the rest follows.”'],
            ['Could a shape be both a square and a rectangle?', '“No, they’re different shapes.”', '“I don’t think so.”', '“Yes, every square is a rectangle.”'],
            ['Why do the angles of a triangle sum to 180°?', '“Because they do.”', '“I measured lots and they did.”', '“Tear the corners and they make a straight line — because of the parallel line.”'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Fast check', text: 'Ask whether a square is a rectangle, and ask for the reason. The reason sorts level 1 from level 2 faster than any written test.' },
      ],
    },
    {
      id: 'phases',
      title: 'The five phases of instruction for moving up a level',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Information', body: 'Teacher and students explore the material and the vocabulary together; the teacher finds out what the students already see.' },
            { title: '2. Guided orientation', body: 'Carefully designed short tasks, each revealing one relationship: fold this, measure that, sort these.' },
            { title: '3. Explicitation', body: 'Students put what they have noticed into words, and the teacher introduces the correct terms. The language shift is the level shift.' },
            { title: '4. Free orientation', body: 'More open, multi-step tasks where the new relationships must be combined.' },
            { title: '5. Integration', body: 'Students summarise the new network of relationships: what they now know and how it fits together.' },
          ],
        },
      ],
    },
    {
      id: 'beyond',
      title: 'Beyond geometry',
      blocks: [
        { t: 'p', text: 'The structure — appearance, then properties, then relations between properties, then systems of proof — recurs wherever a subject moves from description to theory. It is a useful lens for diagnosing why a class cannot do the thing you have just taught: they may be one whole level below the task.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Algebra', body: 'Letters as labels, then as unknowns, then as variables, then as objects in a structure. The same mismatch appears when a teacher at the fourth stage teaches students at the first.' },
            { title: 'Grammar', body: 'Words that look like nouns, then words with noun properties, then word class defined by function in a sentence.' },
            { title: 'Chemistry', body: 'Substances by appearance, then by measured properties, then by particle models that explain the properties.' },
            { title: 'History', body: 'Stories, then causes as a list, then causes weighted and related, then historiography.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Evidence status', text: 'The levels replicate well as a description of student reasoning and have been used to explain patterns in international geometry results. The strict claim that levels are discrete and cannot be skipped is contested: researchers have found students reasoning at different levels on different content.' },
      ],
    },
  ],
  sources: [
    'van Hiele, P. M. (1986). Structure and Insight: A Theory of Mathematics Education. Academic Press.',
    'Usiskin, Z. (1982). Van Hiele levels and achievement in secondary school geometry. CDASSG Project, University of Chicago.',
    'Crowley, M. L. (1987). The van Hiele model of the development of geometric thought. NCTM Yearbook.',
    'Battista, M. T. (2007). The development of geometric and spatial thinking. In Second Handbook of Research on Mathematics Teaching and Learning.',
  ],
  related: ['teaching/subjects/maths', 'teaching/theories/variation-theory', 'teaching/taxonomies/solo', 'teaching/theories/constructivism'],
}

export default guide
