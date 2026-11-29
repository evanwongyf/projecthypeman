import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Direct Instruction with capital letters is a specific programme designed by Siegfried Engelmann: scripted lessons, carefully sequenced examples, choral and individual responses, rapid correction and mastery before progression. It has the strongest evidence base of any curriculum programme and the weakest adoption, and the reasons for both are worth understanding even if you will never teach a scripted lesson.',
  nutshell: [
    'Two things share the name: **Direct Instruction** (Engelmann’s programmes, DISTAR and successors) and **direct instruction** (teacher-led explicit teaching in general).',
    'The design principle is **faultless communication**: sequence examples so that only one interpretation is logically possible.',
    'Features: **scripts, high response rates, signals, immediate correction, cumulative review, mastery criteria, flexible grouping by skill**.',
    'Stockard and colleagues’ fifty-year meta-analysis found **consistently positive effects** across subjects and populations, with the largest in early reading and for students with difficulties.',
    'Adoption is low because of **professional objection to scripts**, cost of training and materials, and the association with behaviourism.',
  ],
  sections: [
    {
      id: 'design',
      title: 'What makes it different from ordinary explicit teaching',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Faultless communication', body: 'Example sequences are constructed so that a naive learner cannot draw the wrong generalisation: show the concept varying only on the critical feature, with minimally different non-examples immediately after.' },
            { title: 'Scripted wording', body: 'Not to deskill teachers but because wording is part of the design: tested phrasing, consistent across lessons, with no unnecessary language added.' },
            { title: 'High response rates', body: 'Choral responses on a signal, plus individual turns, so every student responds many times per minute and the teacher sees errors immediately.' },
            { title: 'Immediate correction', body: 'A fixed correction procedure: model, lead, test, retest later in the lesson. Errors are not left to compound.' },
            { title: 'Mastery before moving', body: 'A criterion — typically high — before progression, with built-in remediation rather than moving with the calendar.' },
            { title: 'Cumulative review', body: 'Previously taught material returns in every lesson, in small amounts. Spacing and interleaving, built into the programme structure.' },
          ],
        },
        {
          t: 'example',
          title: 'Faultless sequencing, in miniature',
          lines: [
            { label: 'Teaching “on”', text: 'Object on the box: “This is on.” Object on a different box: “This is on.” Object on a chair: “This is on.”' },
            { label: 'Non-examples that differ minimally', text: 'Object beside the box: “This is not on.” Object under the box: “This is not on.”' },
            { label: 'Test with new cases', text: 'Unseen objects and surfaces: “Is this on?”' },
            { label: 'Why it matters', text: 'Varying only the irrelevant features while holding the critical one constant is exactly variation theory, arrived at independently and operationalised in a script.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence',
      blocks: [
        {
          t: 'bars',
          title: 'Direct Instruction effects, broad pattern',
          unit: 'effect size (d)',
          refs: [{ at: 0.4, label: 'large for education' }],
          items: [
            { label: 'Stockard et al. (2018), overall across 328 studies', value: 0.6, lo: 0.5, hi: 0.7, note: 'Across reading, maths, language and spelling' },
            { label: 'Reading', value: 0.55, lo: 0.45, hi: 0.65 },
            { label: 'Students with disabilities', value: 0.6, lo: 0.45, hi: 0.8 },
            { label: 'Project Follow Through, basic skills', value: 0.5, note: 'Against twenty comparison models' },
          ],
          caption: 'Indicative central estimates. The consistency across decades, subjects and populations is more striking than the magnitude.',
        },
        { t: 'callout', tone: 'warn', title: 'The caveats', text: 'Many studies are by programme developers or advocates; comparison conditions vary; and fidelity is high in evaluated sites and often low in the field. None of this overturns the direction of the finding, which is unusually stable.' },
      ],
    },
    {
      id: 'objections',
      title: 'The objections, and what is in them',
      blocks: [
        {
          t: 'table',
          head: ['Objection', 'What is right about it', 'What is wrong about it'],
          rows: [
            ['Scripts deskill teachers', 'Autonomy matters for motivation and retention', 'Expert teachers use scripts in other professions; the script carries design knowledge most teachers have no time to build'],
            ['It is behaviourist and mechanical', 'The theory is behaviourist in origin', 'The sequencing logic is cognitive and anticipates variation theory; students in DI classrooms are highly active'],
            ['It kills creativity', 'Lesson design freedom is reduced', 'Evidence from Follow Through found no cost to self-concept or problem solving; creativity needs knowledge'],
            ['It only works for basic skills', 'It is strongest there', 'Effects are found in comprehension and reasoning programmes too, though the basic-skills evidence is deepest'],
            ['It is boring', 'Pace and repetition are relentless', 'Students who are succeeding are rarely bored; failure is more boring'],
          ],
        },
      ],
    },
    {
      id: 'borrow',
      title: 'What to borrow without adopting the programme',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Design example sequences deliberately: vary one feature at a time, and put the near-miss non-example next to the example.',
            'Script the hardest explanation you give each year, and reuse the wording rather than improvising it.',
            'Raise the response rate: every student answers, often, by whiteboard, choral response or targeted questioning.',
            'Use a fixed correction routine: model, lead, test, and return to it later in the lesson.',
            'Build cumulative review into every lesson rather than into revision week.',
            'Set a mastery criterion for the components that later work depends on, and act on it.',
            'Teach the vocabulary and the component skills before the composite task.',
          ],
        },
        { t: 'quote', text: 'If the student hasn’t learned, the teacher hasn’t taught.', by: 'Engelmann’s working assumption — demanding, unfashionable, and clarifying' },
      ],
    },
  ],
  sources: [
    'Engelmann, S. & Carnine, D. (1991). Theory of Instruction: Principles and Applications.',
    'Stockard, J. et al. (2018). The effectiveness of Direct Instruction curricula: a meta-analysis of a half century of research. Review of Educational Research.',
    'Rosenshine, B. (2012). Principles of instruction. American Educator.',
    'Watkins, C. L. (1997). Project Follow Through: A Case Study.',
  ],
  related: ['teaching/techniques/instruction/rosenshine', 'teaching/case-studies/project-follow-through', 'teaching/theories/variation-theory', 'teaching/techniques/instruction/mastery'],
}

export default guide
