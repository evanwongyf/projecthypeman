import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'When an intervention is not working, the usual response is to do more of it. Lynn and Doug Fuchs’ taxonomy of intervention intensity gives a better set of moves: seven dimensions along which support can be made more intense, only one of which is time. It turns “he needs more help” into a specific, testable decision.',
  nutshell: [
    'Seven dimensions: **strength, dosage, alignment, attention to transfer, comprehensiveness, behavioural support, individualisation**.',
    'Intensity is **not just more minutes**. Smaller group, tighter alignment and explicit transfer teaching are often the bigger levers.',
    'Use it inside a **tiered system** (MTSS or the graduated approach) to decide what changes when a tier does not work.',
    'Change **one dimension at a time** where possible, and keep measuring, or you will not know what worked.',
    'Data-based individualisation: intensify, monitor, and adapt on the data rather than on the timetable.',
  ],
  sections: [
    {
      id: 'dimensions',
      title: 'The seven dimensions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Strength', body: 'How well evidenced is this programme for this problem, and how big were the effects? Start with something that has worked elsewhere.' },
            { title: 'Dosage', body: 'Minutes per session, sessions per week, weeks in total, and crucially the group size: the number of opportunities each child gets to respond and be corrected.' },
            { title: 'Alignment', body: 'Does the intervention target exactly the gaps this child has, without spending time on what they already know, and does it line up with the class curriculum?' },
            { title: 'Attention to transfer', body: 'Is the child explicitly taught to use the skill in the classroom and in other contexts, or is it left to happen?' },
            { title: 'Comprehensiveness', body: 'How many explicit-instruction features are present: modelling, guided practice, cumulative review, immediate corrective feedback, mastery criteria?' },
            { title: 'Behavioural support', body: 'Is attention, motivation and self-regulation being supported, so the teaching can land?' },
            { title: 'Individualisation', body: 'Is the programme adapted on this child’s progress data, rather than run as written for ten weeks?' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Group size is a dosage multiplier', text: 'Moving from a group of six to a group of two can triple the number of responses and corrections each child receives per minute, without adding a single minute to the timetable.' },
      ],
    },
    {
      id: 'using',
      title: 'Using it when progress stalls',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Check the data is real', body: 'Four to six data points on a sensible measure, collected the same way. Decide on the trend, not on one bad week.' },
            { title: '2. Check fidelity before intensity', body: 'Was the programme actually delivered as designed, for the planned time, by someone trained? Most failures are here.' },
            { title: '3. Check alignment next', body: 'Is the intervention teaching what the child is actually missing? Re-diagnose rather than assume.' },
            { title: '4. Then raise one dimension', body: 'Smaller group, or more sessions, or add explicit transfer work. Write down which one and when.' },
            { title: '5. Re-measure after a defined period', body: 'Six to eight weeks is typical. Pre-commit to the decision rule so the review is not a conversation about effort.' },
          ],
        },
        {
          t: 'table',
          head: ['Observation', 'Likely dimension to change'],
          rows: [
            ['Child can do it in the session, not in class', 'Attention to transfer'],
            ['Few turns each; child watches others answer', 'Dosage (group size)'],
            ['Teaching covers material the child already has', 'Alignment'],
            ['Child disengages after five minutes', 'Behavioural support'],
            ['No modelling or corrective feedback observed', 'Comprehensiveness'],
            ['Programme run unchanged for a term with flat data', 'Individualisation'],
            ['Programme chosen because it was available', 'Strength'],
          ],
        },
      ],
    },
    {
      id: 'tiers',
      title: 'Intensity across the tiers',
      blocks: [
        {
          t: 'levels',
          caption: 'The dimensions describe how a tier differs from the one below it, rather than simply who is in it.',
          items: [
            { name: 'Tier 1 — quality first teaching', body: 'Whole class, well-evidenced methods, differentiated. Group size 25–30; the alignment is to the class curriculum.' },
            { name: 'Tier 2 — targeted', body: 'Small group (4–6), standard protocol intervention, 3–5 times a week, aligned to a common gap. Progress monitored every two to four weeks.' },
            { name: 'Tier 3 — intensive and individualised', body: 'One to one or pairs, daily, diagnostically matched, adapted on weekly data, with explicit transfer teaching and behavioural support built in.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The teaching assistant trap', text: 'Evidence from the EEF’s work on teaching assistants shows that simply placing an adult beside a child can reduce the teaching they receive and their independence. Intensity has to be designed — trained adult, structured programme, clear link back to the class lesson — not just staffed.' },
      ],
    },
  ],
  sources: [
    'Fuchs, L. S., Fuchs, D. & Malone, A. S. (2017). The taxonomy of intervention intensity. TEACHING Exceptional Children, 50(1).',
    'National Center on Intensive Intervention. Data-based individualisation resources.',
    'Education Endowment Foundation (2021). Making best use of teaching assistants: guidance report.',
    'Gersten, R. et al. (2009). Assisting students struggling with mathematics: response to intervention. IES Practice Guide.',
  ],
  related: ['teaching/special-education/foundations/tiered-support', 'teaching/special-education/foundations/plans', 'teaching/taxonomies/instructional-hierarchy', 'teaching/differentiation/managing-a-differentiated-class'],
}

export default guide
