import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Teaching for mastery is the name England gave to a set of practices imported from Shanghai and Singapore and then adapted: whole-class teaching that keeps the group together, small steps, deep attention to one idea per lesson, careful variation in examples, and intervention the same day rather than next term. It is not Bloom’s mastery learning, though it shares the ancestor, and it is frequently reduced to a set of surface features.',
  nutshell: [
    'Five big ideas, as the English maths hubs put it: **coherence, representation and structure, mathematical thinking, fluency, variation**.',
    'The class **stays together**: differentiation by depth, not by different content or ability groups.',
    'Lessons teach **one small idea thoroughly**, with longer time per concept and fewer topics per year.',
    'Rapid intervention: students who have not grasped today’s step are caught **today**, not placed on a lower track.',
    'Evidence from the England trials is **positive and modest**, and depends heavily on teacher subject knowledge and sustained support.',
  ],
  sections: [
    {
      id: 'ideas',
      title: 'The five big ideas',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Coherence', body: 'Small, connected steps in a carefully sequenced curriculum, so each idea follows from what came before. Fewer topics, more time, nothing skipped.' },
            { title: 'Representation and structure', body: 'Concrete, pictorial and abstract representations chosen to expose the underlying mathematical structure — bar models, part-whole, number lines, ten frames — and then deliberately let go.' },
            { title: 'Mathematical thinking', body: 'Ideas are worked on actively: conjectured, compared, reasoned about and explained, not received and practised.' },
            { title: 'Fluency', body: 'Quick and accurate recall of facts and procedures, plus the flexibility to move between them and to choose appropriately.' },
            { title: 'Variation', body: 'Conceptual variation (different representations of the same idea) and procedural variation (exercise sets where each item differs from the last in one controlled way).' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Not Bloom’s mastery learning', text: 'Bloom’s model was individualised: a unit, a formative test, corrective work, a retest, and only then progression. The mastery approach keeps the whole class together and prevents the gap opening rather than closing it afterwards. The shared commitment is that almost all students can reach the standard, given time and good teaching.' },
      ],
    },
    {
      id: 'lesson',
      title: 'What a lesson looks like',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Connect', body: 'A short retrieval or a problem that reactivates the prerequisite from previous lessons.' },
            { title: '2. One idea, explored together', body: 'A single problem or representation, examined in depth — the “ping-pong” of teacher and class exchanging short turns, rather than a long exposition.' },
            { title: '3. Guided practice with careful variation', body: 'Examples sequenced so each differs in one way; students asked what has changed and why the answer changed with it.' },
            { title: '4. Independent practice, with depth tasks', body: 'All students do the same core work; those who finish go deeper — prove it, generalise it, find a counter-example — rather than moving on to the next topic.' },
            { title: '5. Check and respond today', body: 'Mini-whiteboards, circulating, a short exit check. Those who have not grasped it get a short same-day intervention before tomorrow’s lesson builds on it.' },
          ],
        },
        {
          t: 'example',
          title: 'Depth rather than acceleration',
          lines: [
            { label: 'Core task', text: 'Find 3/4 of 20.' },
            { label: 'Weak extension', text: 'Move on to 3/4 of 2000, then to percentages — the next topics, taught earlier.' },
            { label: 'Depth extension', text: '“Find three different ways. Which is most efficient and why? Write a word problem whose answer is 15 using this calculation. Is 3/4 of 20 the same as 20 of 3/4? Explain.”' },
            { label: 'Why', text: 'Acceleration produces a wider gap and gaps in foundations. Depth produces flexibility, and keeps the class able to learn together tomorrow.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence and transplanting',
      blocks: [
        {
          t: 'table',
          head: ['Study or source', 'Finding'],
          rows: [
            ['EEF Mathematics Mastery evaluations (2015)', 'Small positive effects at primary and secondary, roughly one month of additional progress, with wide variation between schools'],
            ['Shanghai teacher exchange and maths hubs', 'Programme-level evaluations report gains, with the usual difficulty separating the programme from selection and enthusiasm'],
            ['Singapore’s long-run record', 'Consistently high TIMSS and PISA performance, built over decades with aligned textbooks, assessment and teacher training'],
            ['Jerrim and Vignoles (2016)', 'Caution: the East Asian advantage is not reducible to a teaching method and includes culture, tuition and teacher selection'],
            ['Implementation studies', 'Effects depend on subject knowledge, textbook quality and sustained professional development, not on adopting the vocabulary'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The surface-feature trap', text: 'Buying a textbook, adopting bar models and saying “keep up, not catch up” are the visible parts. The invisible parts — teachers with deep subject knowledge, time to plan together, same-day intervention staffing, and a curriculum with fewer topics — are what produce the results.' },
      ],
    },
    {
      id: 'practice',
      title: 'What to take from it in any subject',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Fewer topics, taught for longer, with prerequisites genuinely secured.',
            'One clear idea per lesson, stated in a sentence.',
            'Example sequences designed with controlled variation rather than randomly assembled.',
            'Representations chosen to show structure, used consistently across the department, and deliberately faded.',
            'Depth tasks for early finishers, not the next topic.',
            'A same-day or next-morning response to students who have not grasped the step.',
            'Fluency in components practised separately so that capacity is available for reasoning.',
            'Shared planning time, because the design of the examples is the work.',
          ],
        },
        { t: 'quote', text: 'Keep the class together, go slower, and get further.', by: 'The claim the approach stands or falls on' },
      ],
    },
  ],
  sources: [
    'NCETM. The Five Big Ideas in Teaching for Mastery.',
    'Education Endowment Foundation (2015). Mathematics Mastery: primary and secondary evaluation reports.',
    'Ministry of Education Singapore. Mathematics syllabus and the CPA approach.',
    'Jerrim, J. & Vignoles, A. (2016). The link between East Asian mastery teaching methods and English children’s mathematics skills.',
  ],
  related: ['teaching/subjects/maths', 'teaching/techniques/instruction/mastery', 'teaching/theories/variation-theory', 'teaching/case-studies/east-asian-systems'],
}

export default guide
