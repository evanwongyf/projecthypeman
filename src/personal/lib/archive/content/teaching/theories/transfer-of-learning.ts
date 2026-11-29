import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Transfer is the whole point of school: we teach a hundred problems so that the hundred and first, which the student has never seen, can be solved. It is also the thing that most reliably fails. A century of research says transfer is real but narrow, that it depends on knowledge rather than on general mental training, and that it happens far more often when it is taught for directly.',
  nutshell: [
    '**Near transfer** (similar context) is common; **far transfer** (different domain) is rare and must be designed for.',
    'Thorndike’s identical elements and the failure of **formal discipline**: learning Latin does not train the mind in general.',
    'Transfer runs on **abstracted structure**: students who can state the deep principle transfer; students who learned surface features do not.',
    'Salomon and Perkins: **low road** transfer comes from varied practice to automaticity; **high road** transfer comes from deliberate abstraction (mindful bridging).',
    'Teach for it: **multiple contexts, compare and contrast, name the principle, and ask where else it applies**.',
  ],
  sections: [
    {
      id: 'kinds',
      title: 'The kinds of transfer',
      blocks: [
        {
          t: 'table',
          head: ['Type', 'Meaning', 'Example', 'How likely'],
          rows: [
            ['Near', 'New problem, same domain and similar surface', 'Solving 3x + 7 = 19 after practising 2x + 5 = 11', 'High'],
            ['Far', 'Different domain or very different surface', 'Using controlled variables from science in a geography fieldwork design', 'Low without teaching'],
            ['Positive', 'Prior learning helps', 'Knowing Spanish helps with Italian vocabulary', 'Common between related domains'],
            ['Negative', 'Prior learning interferes', 'Applying whole-number rules to fractions: 1/2 + 1/3 = 2/5', 'Very common; plan for it'],
            ['Vertical', 'Prerequisite into a later topic', 'Place value into decimal operations', 'Depends on the prerequisite being secure'],
            ['Low road', 'Automatic, from well-practised routines triggered by similarity', 'Driving a hire car', 'Needs varied practice'],
            ['High road', 'Deliberate abstraction and application', 'Using the idea of equilibrium in economics and in chemistry', 'Needs explicit bridging'],
          ],
        },
        { t: 'callout', tone: 'myth', title: '“Chess, coding or Latin train general thinking”', text: 'Meta-analyses of chess, music and brain-training show gains on tasks resembling the trained activity and little beyond. The same applies to teaching “critical thinking” detached from content: thinking skills ride on knowledge of the domain being thought about.' },
      ],
    },
    {
      id: 'why-fails',
      title: 'Why it fails',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Surface encoding', body: 'Students index problems by their cover story (“the train question”) rather than their structure (“rate × time”), so a new cover story looks like a new topic.' },
            { title: 'Inert knowledge', body: 'Knowledge recalled when asked but never spontaneously retrieved, because it was never practised being retrieved in a context that looked different.' },
            { title: 'Context binding', body: 'Learned in one room, one format, one teacher’s phrasing; the cue is missing elsewhere.' },
            { title: 'Insufficient fluency', body: 'If the component skill still consumes working memory, there is nothing left for noticing that it applies.' },
            { title: 'Never asked', body: 'Transfer is almost never assessed, so it is never practised. What is tested is what gets taught.' },
          ],
        },
      ],
    },
    {
      id: 'teaching',
      title: 'Teaching for transfer',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Teach the principle explicitly', body: 'Name it, write it, and have students state it in their own words. Unnamed structure is invisible.' },
            { title: '2. Use at least three contrasting contexts', body: 'Two examples let students match surfaces; three dissimilar ones force abstraction. Gick and Holyoak’s analogy studies turn on exactly this.' },
            { title: '3. Compare and contrast deliberately', body: '“What is the same about these two problems? What is different? Which difference matters?”' },
            { title: '4. Mix the practice', body: 'Interleave so the student must identify the type before applying a method.' },
            { title: '5. Ask the bridging question', body: '“Where else have you seen this?” and “Where could this be used outside this subject?” — in writing, and often.' },
            { title: '6. Assess transfer', body: 'Put at least one unfamiliar-context item in every test, and mark it separately so you can see whether teaching changed it.' },
          ],
        },
        {
          t: 'example',
          title: 'Bridging in a lesson, in four lines',
          lines: [
            { label: 'Principle', text: '“A rate tells you how much of one thing per one of another.”' },
            { label: 'Context 1', text: 'Speed in kilometres per hour.' },
            { label: 'Context 2', text: 'Price per 100 grams in the supermarket.' },
            { label: 'Context 3', text: 'Population density, people per square kilometre.' },
            { label: 'Bridge', text: '“All three divided one quantity by another to make comparison fair. Write me a fourth example from a subject that is not maths.”' },
          ],
        },
      ],
    },
    {
      id: 'curriculum',
      title: 'Curriculum consequences',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Key principles are listed in the scheme of work as principles, not only as topics.',
            'Each principle appears in at least three different contexts across the year.',
            'Departments know which ideas they share (variables, proportion, argument, evidence) and use the same language for them.',
            'Assessments include unfamiliar-context items, reported separately.',
            'Prerequisites are checked and repaired, because vertical transfer fails silently.',
            'Fluency in components is secured before expecting transfer that needs spare capacity.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The honest summary', text: 'Far transfer is hard enough that claims to deliver it cheaply — a thinking-skills course, a software package, a generic competency framework — should be read sceptically. What works is deep knowledge in a domain plus deliberate practice at abstracting and applying it.' },
      ],
    },
  ],
  sources: [
    'Thorndike, E. L. & Woodworth, R. S. (1901). The influence of improvement in one mental function upon the efficiency of other functions.',
    'Salomon, G. & Perkins, D. N. (1989). Rocky roads to transfer. Educational Psychologist, 24(2).',
    'Gick, M. L. & Holyoak, K. J. (1983). Schema induction and analogical transfer. Cognitive Psychology, 15.',
    'Sala, G. & Gobet, F. (2017). Does far transfer exist? Negative evidence from chess, music and working memory training.',
  ],
  related: ['teaching/techniques/learning-strategies/concrete-examples', 'teaching/techniques/learning-strategies/interleaving', 'teaching/concepts/twenty-first-century-competencies', 'teaching/theories/variation-theory'],
}

export default guide
