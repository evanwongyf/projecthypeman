import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Lynn Erickson and Lois Lanning’s concept-based curriculum answers a question that bothers most teachers at some point: students remember the topic and forget the point. Their proposal is to organise teaching around transferable concepts and the generalisations that relate them, with factual content as the evidence rather than the destination.',
  nutshell: [
    'A **three-dimensional model**: facts and skills at the base, **concepts** above them, **generalisations** (conceptual relationships) at the top.',
    'A generalisation is a sentence stating a transferable relationship: “**Migration redistributes both people and culture**” — true beyond the case being studied.',
    'Erickson’s **synergistic thinking**: factual study and conceptual thinking have to work together; neither alone produces understanding.',
    'Used as the structure of the **IB Middle Years and Primary Years Programmes** and of many international school curricula.',
    'The risk is **generalisations so broad they are unfalsifiable**, and students who can state them without the facts underneath.',
  ],
  sections: [
    {
      id: 'structure',
      title: 'The structure of knowledge',
      blocks: [
        {
          t: 'levels',
          caption: 'Erickson’s structure of knowledge, bottom to top. A topic-based unit stops at the second level; a concept-based unit uses it as evidence for the fourth.',
          items: [
            { name: 'Facts', body: 'Specific, locked in time and place: the dates of a particular migration, the parts of this cell, the events of this novel.' },
            { name: 'Topic', body: 'The organising label for a set of facts: “Victorian Britain”, “The Water Cycle”, “Of Mice and Men”.' },
            { name: 'Concepts', body: 'Timeless, universal, transferable, usually one or two words: migration, power, equilibrium, adaptation, perspective, scarcity, structure.' },
            { name: 'Generalisations', body: 'Sentences relating two or more concepts, true across cases: “Scarcity forces choice, and choice carries cost.”' },
            { name: 'Theories and principles', body: 'Generalisations with the status of law or established theory in the discipline.' },
          ],
        },
        {
          t: 'example',
          title: 'The same unit, two ways',
          lines: [
            { label: 'Topic-based', text: 'Unit: The Industrial Revolution. Learning: dates, inventions, conditions in factories, the Factory Acts. Assessment: describe the effects of industrialisation.' },
            { label: 'Concept-based', text: 'Concepts: technology, power, migration, inequality. Guiding generalisation: “Technological change redistributes power and relocates populations.”' },
            { label: 'How it differs', text: 'The same facts are taught, and are used as evidence for or against the generalisation. Students then test it against a second case — the digital economy, or another country’s industrialisation.' },
            { label: 'Assessment', text: 'Not “describe the effects” but “to what extent does this generalisation hold for case B, using evidence from both?”' },
          ],
        },
      ],
    },
    {
      id: 'writing',
      title: 'Writing a generalisation that is worth having',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Choose two or three concepts from the unit', body: 'Discipline-specific where possible: in history, causation and significance; in science, energy and system; in English, perspective and structure.' },
            { title: '2. State a relationship in the present tense', body: 'No proper nouns, no dates, no “should”. If it mentions Henry VIII it is a fact, not a generalisation.' },
            { title: '3. Avoid the weak verbs', body: '“Affects”, “impacts”, “is related to” produce empty statements. Say how: redistributes, constrains, accelerates, conceals.' },
            { title: '4. Test it against a second case', body: 'If it is not true elsewhere, it is a description. If it is true everywhere trivially, it is a platitude.' },
            { title: '5. Build the questions', body: 'Factual (“what happened?”), conceptual (“how does technology change power?”) and debatable (“is technological change always worth its cost?”).' },
            { title: '6. Let students construct it', body: 'The strongest version: students write the generalisation from the facts, and the teacher refines it. Giving it out first turns it into a statement to memorise.' },
          ],
        },
        {
          t: 'table',
          head: ['Weak', 'Why', 'Stronger'],
          rows: [
            ['Industrialisation had many effects.', 'Says nothing; true of everything', 'Technological change redistributes power between groups and relocates populations.'],
            ['Plants need light.', 'A fact, not a relationship between concepts', 'Organisms convert available energy into forms their systems can store and use.'],
            ['Characters change in novels.', 'Trivially true', 'Conflict reveals character, and resolution redefines it.'],
            ['Pollution is bad for the environment.', 'Evaluative, not conceptual', 'Economic activity generates costs that fall on those outside the transaction.'],
          ],
        },
      ],
    },
    {
      id: 'cautions',
      title: 'Cautions and compatibility',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Knowledge still comes first', body: 'A generalisation induced from two examples is a guess. The factual work is not a lesser activity that concept-based teaching rises above; it is the evidence base.' },
            { title: 'Transfer is still hard', body: 'Naming a concept does not produce transfer. Students need multiple contexts, explicit comparison and practice applying the generalisation, as the transfer literature says.' },
            { title: 'Compatible with explicit teaching', body: 'Nothing in the model requires discovery. Teach the facts explicitly, then do the conceptual work on them.' },
            { title: 'Beware the mega-generalisation', body: '“Change leads to change” survives every test and teaches nothing. If it cannot be false, it is not doing work.' },
            { title: 'Assessment has to follow', body: 'If the examination rewards recall of the case, students will learn the case. Conceptual assessment or conceptual teaching — pick both or neither.' },
            { title: 'Where it fits best', body: 'Humanities, science and international curricula; harder in subjects whose structure is hierarchical and procedural, such as early mathematics.' },
          ],
        },
        { t: 'quote', text: 'If students cannot state what the facts were evidence for, they have learned a topic and not a subject.', by: 'The claim, in one line' },
      ],
    },
  ],
  sources: [
    'Erickson, H. L., Lanning, L. A. & French, R. (2017). Concept-Based Curriculum and Instruction for the Thinking Classroom.',
    'Stern, J., Ferraro, K. & Mohnkern, J. (2017). Tools for Teaching Conceptual Understanding.',
    'International Baccalaureate. MYP: From Principles into Practice.',
    'Wiggins, G. & McTighe, J. (2005). Understanding by Design — the closely related big-ideas approach.',
  ],
  related: ['teaching/concepts/curriculum-models', 'teaching/theories/transfer-of-learning', 'teaching/taxonomies/six-facets', 'teaching/guides/planning/backward-design'],
}

export default guide
