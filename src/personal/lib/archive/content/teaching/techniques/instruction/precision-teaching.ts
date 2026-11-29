import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Precision teaching is not a teaching method but a measurement system: a one-minute timed probe, a count of correct and incorrect responses, a point on a chart, and a decision rule about what to do next. It came out of Ogden Lindsley’s work in the 1960s, it is widely used in special education and almost unknown elsewhere, and it is the most direct answer to the question “is this intervention working?”.',
  nutshell: [
    'Four steps: **pinpoint a precise behaviour, count it in a timed probe, chart it, decide from the chart**.',
    'The target is **fluency** — accuracy plus speed — because fluent skills are retained, endure under distraction and combine into complex ones.',
    'The **standard celeration chart** uses a multiply scale so that rate of improvement is visible as a straight line.',
    'Decisions are made on the **trend over several days**, not on a single score or a teacher’s impression.',
    'Best for component skills with a right answer: number facts, decoding, spelling, vocabulary, letter formation.',
  ],
  sections: [
    {
      id: 'fluency',
      title: 'Why fluency and not just accuracy',
      blocks: [
        { t: 'p', text: 'A student who can produce correct answers slowly is not finished. Accuracy without fluency breaks down under time pressure, in distracting conditions, and when the skill has to be used inside a larger task — which is exactly what later learning demands. Haring and Eaton’s instructional hierarchy makes fluency the stage after acquisition and before generalisation.' },
        {
          t: 'table',
          head: ['Skill', 'Typical fluency aim', 'Why it matters'],
          rows: [
            ['Single-digit addition facts', 'Around 40–60 correct per minute written', 'Frees working memory for multi-step arithmetic'],
            ['Letter–sound correspondences', 'Around 60+ per minute', 'Underpins decoding speed and therefore comprehension'],
            ['Reading connected text', 'Age dependent; roughly 90–120 words per minute by upper primary', 'Below this, comprehension suffers regardless of vocabulary'],
            ['Times tables', 'Around 40+ per minute', 'Prerequisite for fractions, ratio and algebra'],
            ['Handwriting letters', 'Automatic formation', 'Frees capacity for composition'],
          ],
          caption: 'Aims vary by source and by probe design; the principle — a rate target, not just correctness — is the point.',
        },
      ],
    },
    {
      id: 'procedure',
      title: 'The procedure',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Pinpoint', body: 'A precise, countable behaviour with a clear start and end: “writes answers to single-digit addition facts”, not “is better at maths”.' },
            { title: '2. Build the probe', body: 'A sheet or card set with far more items than can be completed, so the ceiling is the student and not the page. Randomised order, no pattern to exploit.' },
            { title: '3. Time it', body: 'Usually one minute, every day or several times a week, under identical conditions.' },
            { title: '4. Count correct and incorrect separately', body: 'Both are plotted. Rising corrects with rising errors is a different problem from rising corrects with flat errors.' },
            { title: '5. Chart it', body: 'On a ratio (multiply) scale, so a constant percentage improvement appears as a straight line and the rate of progress can be read off and projected.' },
            { title: '6. Decide', body: 'Three or four days of flat or falling data means change something — the teaching, the materials, the reinforcement, the practice format. The chart decides, not the week.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The one-minute discipline', text: 'The power is in the frequency and the consistency. A one-minute probe daily tells you more within a fortnight than a half-termly assessment tells you in a year, and it costs about three minutes of lesson time a day.' },
      ],
    },
    {
      id: 'practice',
      title: 'Using it without the full apparatus',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Pick one thing', body: 'One pinpoint per student at a time. Precision teaching across five skills at once collapses under its own admin.' },
            { title: 'Simple chart is fine', body: 'The standard celeration chart is the orthodox tool; a plain line graph of corrects per minute will still support the decisions.' },
            { title: 'Student charts their own', body: 'Self-graphing is motivating and is itself associated with improvement. The chart belongs to the learner.' },
            { title: 'Practise little and often', body: 'Short daily practice between probes, not a long session before the test.' },
            { title: 'Watch the error line', body: 'Rising errors usually mean the practice has outrun the teaching: go back to accuracy before pushing speed.' },
            { title: 'Know when to stop', body: 'When the fluency aim is reached and held for several days, move on. Fluency practice past the aim is wasted time.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'What it is not for', text: 'Anything without a clear right answer: essay quality, interpretation, creativity, discussion. Applying rate measurement to those produces fast superficiality. It is a tool for the components, so that attention is available for the composites.' },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence and relatives',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Evidence base', body: 'Largely single-case design research in special education, where it is well established; fewer large randomised trials, which is typical of measurement systems rather than programmes.' },
            { title: 'Curriculum-based measurement', body: 'Deno’s CBM is the close relative widely used in MTSS: brief standardised probes, graphed, with decision rules. Same logic, more research, more generic materials.' },
            { title: 'Rehearsal and retrieval', body: 'Fluency practice is massed retrieval practice with feedback — the mechanism is not exotic.' },
            { title: 'Risk', body: 'Over-application. A school that times everything teaches students that speed is the point, which damages the subjects where it is not.' },
          ],
        },
        { t: 'quote', text: 'The learner knows best: if the data do not improve, the programme is wrong, not the child.', by: 'Lindsley’s rule, which is the whole ethic of the approach' },
      ],
    },
  ],
  sources: [
    'Lindsley, O. R. (1992). Precision teaching: discoveries and effects. Journal of Applied Behavior Analysis.',
    'Haring, N. G. & Eaton, M. D. (1978). Systematic instructional procedures: an instructional hierarchy.',
    'Deno, S. L. (1985). Curriculum-based measurement: the emerging alternative. Exceptional Children.',
    'Binder, C. (1996). Behavioral fluency: evolution of a new paradigm. The Behavior Analyst.',
  ],
  related: ['teaching/taxonomies/instructional-hierarchy', 'teaching/taxonomies/intervention-intensity', 'teaching/special-education/foundations/tiered-support', 'teaching/techniques/instruction/mastery'],
}

export default guide
