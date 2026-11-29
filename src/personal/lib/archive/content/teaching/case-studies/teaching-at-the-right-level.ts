import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'In much of the world, children attend school for years and learn very little, because the curriculum is pitched far above where they actually are and moves on regardless. Teaching at the Right Level, developed by the Indian NGO Pratham and evaluated by J-PAL over two decades, is one of the few interventions in global education with repeated randomised evidence of large gains — and its central idea is almost embarrassingly simple.',
  nutshell: [
    'The problem: **schooling is not learning**. ASER surveys found around half of Indian grade 5 children could not read a grade 2 text.',
    'The method: **assess each child with a one-to-one oral tool, group by level not by grade, teach at that level, reassess**.',
    'Evaluated in **six randomised trials** over twenty years, with effects on reading and arithmetic that are large by education standards.',
    'It failed when **bolted onto the normal timetable** and worked when given **dedicated time** or run as a camp with volunteers.',
    'The transferable lesson for any classroom: **teach the child in front of you, not the curriculum’s imaginary child**.',
  ],
  sections: [
    {
      id: 'problem',
      title: 'The learning crisis the model addresses',
      blocks: [
        { t: 'p', text: 'India achieved near-universal primary enrolment, and the Annual Status of Education Report, a household survey covering hundreds of thousands of children, showed that enrolment had not produced learning. The curriculum assumed children had mastered earlier content; by grade 5, a large share had not, and the gap widened every year they stayed in school. The same pattern was documented across many low- and middle-income countries by the World Bank’s 2018 World Development Report.' },
        {
          t: 'bars',
          title: 'ASER-type findings, indicative',
          decimals: 0,
          unit: '%',
          items: [
            { label: 'Can read a grade 2 level text', value: 50, note: 'Roughly half, and lower in some states and years' },
            { label: 'Can do simple division', value: 28, note: 'Around a quarter to a third across surveys' },
            { label: 'Enrolled in school', value: 96, note: 'Enrolment was never the binding constraint' },
          ],
          caption: 'Figures vary by year and state; the pattern — high enrolment, low learning — is stable across two decades of surveys.',
        },
      ],
    },
    {
      id: 'method',
      title: 'How TaRL works',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Assess, one child at a time', body: 'A simple oral tool: can the child read letters, words, a paragraph, a story? Can they recognise numbers, subtract, divide? It takes a few minutes per child and produces a level, not a score.' },
            { title: '2. Group by level, across grades', body: 'Children are regrouped for the session by what they can do, not by age or class. This is the step that breaks the system’s assumption.' },
            { title: '3. Teach with level-appropriate activities', body: 'Lots of oral work, songs, games, reading aloud in pairs, number lines and concrete materials. Whole group, small group and individual in each session.' },
            { title: '4. Reassess frequently and regroup', body: 'Every few weeks. Children move groups as they progress, which they do quickly at the lower levels.' },
            { title: '5. Dedicate the time', body: 'An hour a day, or a month-long camp. The intervention consistently failed when teachers were asked to add it to a full timetable without protected time.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Why the assessment tool matters', text: 'It is oral, individual, takes minutes, and produces a category a teacher can act on that morning. Most school assessment produces a number weeks later that no one can teach from. The design of the measure is a large part of why the model works.' },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence, including the failures',
      blocks: [
        {
          t: 'table',
          head: ['Variant', 'Result'],
          rows: [
            ['Balsakhi remedial tutors (Mumbai and Vadodara, early 2000s)', 'Clear gains for the lowest-performing children, at very low cost'],
            ['Volunteer-run village camps', 'Large gains in reading in short, intensive periods'],
            ['Government teachers with dedicated time and support', 'Worked, with gains sustained where monitoring and mentoring continued'],
            ['Government teachers asked to use it within the normal timetable', 'Little or no effect — implementation collapsed under curriculum pressure'],
            ['Scaled adaptations in several African countries', 'Promising results where the core features were preserved'],
          ],
          caption: 'Across the trials, the predictive factor is not the country or the staff but whether the core features — grouping by level and protected time — survived.',
        },
        { t: 'callout', tone: 'warn', title: 'What killed it where it failed', text: 'Teachers who believed covering the syllabus was their job, head teachers who did not protect the hour, and a system that monitored curriculum completion rather than learning. The intervention is cheap; the institutional change it requires is not.' },
      ],
    },
    {
      id: 'transfer',
      title: 'What it means in a well-resourced classroom',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Find the actual level', body: 'A one-to-one, two-minute oral check at the start of a unit tells you more than a term of written work. Especially true in reading and number.' },
            { title: 'Teach the gap, not the grade', body: 'If a third of the class cannot do the prerequisite, teaching the new content to all of them is a decision to waste their lesson.' },
            { title: 'Protect the time', body: 'A short, daily, protected slot for catch-up beats an occasional intervention group pulled out of other lessons.' },
            { title: 'Regroup often', body: 'Fluid grouping with frequent reassessment avoids the fixed low-expectation group that ability setting creates.' },
            { title: 'Keep it oral and concrete', body: 'The TaRL activities are heavily spoken, concrete and quick — because written worksheets reveal nothing about a child who cannot yet read them.' },
            { title: 'Measure what you can act on', body: 'A level you can teach from this morning beats a scaled score in a dashboard next month.' },
          ],
        },
        { t: 'quote', text: 'Children do not learn what they are not taught, and they are not taught what they cannot yet access.', by: 'The premise, in one sentence' },
      ],
    },
  ],
  sources: [
    'Banerjee, A. et al. (2017). From proof of concept to scalable policies: challenges and solutions, using evidence. Journal of Economic Perspectives, 31(4).',
    'Banerjee, A., Cole, S., Duflo, E. & Linden, L. (2007). Remedying education: evidence from two randomized experiments in India. Quarterly Journal of Economics.',
    'ASER Centre. Annual Status of Education Report, India (annual).',
    'World Bank (2018). World Development Report: Learning to Realize Education’s Promise.',
  ],
  related: ['teaching/differentiation/foundations', 'teaching/case-studies/escuela-nueva', 'teaching/taxonomies/intervention-intensity', 'teaching/differentiation/pre-assessment'],
}

export default guide
