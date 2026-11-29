import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Peer tutoring is one of the cheapest interventions with a serious evidence base, and one of the most frequently done badly. The structured versions — with training, roles, materials and a protocol — produce consistent gains for both tutor and tutee. The unstructured version, telling the stronger student to help the weaker one, mostly wastes two students’ time.',
  nutshell: [
    'Main variants: **peer-assisted learning strategies (PALS)**, **cross-age tutoring**, **reciprocal peer tutoring**, and **class-wide peer tutoring**.',
    'The **tutor often gains as much as the tutee** — the tutoring effect, driven by explanation and retrieval.',
    'Effects are **moderate and reliable** when the programme is structured, trained and short; near zero when it is not.',
    'Essential features: **training, clear roles, prepared materials at the right level, a correction procedure, and short frequent sessions**.',
    'It is a supplement to teaching, never a substitute, and it should not be the main support for the students with the greatest needs.',
  ],
  sections: [
    {
      id: 'variants',
      title: 'The variants',
      blocks: [
        {
          t: 'table',
          head: ['Model', 'Structure', 'Best for'],
          rows: [
            ['PALS', 'Whole class in pairs, fixed roles that swap, scripted routines, three sessions a week for 25–35 minutes', 'Reading fluency and comprehension, early maths'],
            ['Cross-age tutoring', 'Older student tutors a younger one, usually weekly, with training and materials', 'Reading fluency, confidence; strong gains for the older tutor'],
            ['Reciprocal peer tutoring', 'Same-age pair alternating tutor and tutee roles', 'Practice, retrieval, revision at secondary'],
            ['Class-wide peer tutoring', 'Whole class in pairs simultaneously, with team points', 'Fluency building in facts, vocabulary, spelling'],
            ['Paired reading', 'Simple protocol: read together, tutee signals to read alone, praise and correction rules', 'Reading at home and in school; easy to teach to parents'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Why the tutor gains', text: 'Explaining forces retrieval, organisation and the detection of your own gaps — the generation and self-explanation effects. This is also why “teaching it to someone else” is a genuinely good revision strategy rather than merely folk wisdom.' },
      ],
    },
    {
      id: 'design',
      title: 'Designing a programme that works',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Choose a narrow, practisable target', body: 'Reading fluency, number facts, vocabulary, spelling, a specific procedure. Peer tutoring is weak for teaching new concepts.' },
            { title: '2. Prepare the materials', body: 'Levelled texts or card sets with answers on them, so the tutor can give correct feedback without needing to know more than the tutee.' },
            { title: '3. Train both roles explicitly', body: 'Two or three sessions: how to prompt, how to correct, what praise to give, what not to do. This is the step most often skipped and it is the one that decides the outcome.' },
            { title: '4. Script the correction', body: 'A fixed routine — “stop, I say it, you say it, read the sentence again” — so corrections are consistent and quick.' },
            { title: '5. Keep sessions short and frequent', body: 'Fifteen to thirty minutes, two or three times a week, for six to twelve weeks. Long open-ended sessions decay into chat.' },
            { title: '6. Monitor and rotate', body: 'Circulate, listen to pairs, collect the record sheets, and change pairings if a relationship is not working.' },
            { title: '7. Measure it', body: 'Before and after on something simple — words per minute, facts correct in a minute — so you know whether to continue.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Pair for a small gap in attainment, not the top with the bottom.',
            'Give the tutor the answers and the script, so their job is procedural.',
            'Teach praise explicitly: specific, immediate, not patronising.',
            'Rotate roles where possible, so nobody is permanently the helped one.',
          ],
          dont: [
            'Use peer tutoring as the main provision for students with significant needs.',
            'Let it become unsupervised; teacher presence is part of the design.',
            'Run it indefinitely — effects come from focused blocks, and novelty matters.',
            'Assume the able student benefits automatically; they benefit from explaining, not from watching.',
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence says',
      blocks: [
        {
          t: 'bars',
          title: 'Indicative effects',
          unit: 'effect size (d)',
          refs: [{ at: 0.4, label: 'large for education' }],
          items: [
            { label: 'Structured peer tutoring, tutee outcomes', value: 0.4, lo: 0.25, hi: 0.55 },
            { label: 'Tutor outcomes', value: 0.35, lo: 0.2, hi: 0.5, note: 'Often comparable to the tutee' },
            { label: 'Cross-age tutoring, reading', value: 0.3, lo: 0.15, hi: 0.5 },
            { label: 'Unstructured “help your partner”', value: 0.05, lo: -0.05, hi: 0.15 },
          ],
          caption: 'Representative of the main syntheses. The gap between the top and bottom rows is the whole argument for structure.',
        },
        { t: 'callout', tone: 'note', title: 'Where it fits in a tiered system', text: 'Peer tutoring is a strong tier 1 and tier 2 tool for fluency and practice. Tier 3 needs an adult with expertise. Using peers for the most complex needs is a staffing decision dressed as a pedagogical one.' },
      ],
    },
  ],
  sources: [
    'Fuchs, D. & Fuchs, L. S. (2005). Peer-assisted learning strategies: promoting word recognition, fluency and reading comprehension.',
    'Topping, K. J. (2005). Trends in peer learning. Educational Psychology.',
    'Education Endowment Foundation. Peer tutoring, Teaching and Learning Toolkit.',
    'Bowman-Perrott, L. et al. (2013). Academic benefits of peer tutoring: a meta-analytic review. School Psychology Review.',
  ],
  related: ['teaching/techniques/active-learning/cooperative', 'teaching/case-studies/ai-tutors', 'teaching/taxonomies/intervention-intensity', 'teaching/techniques/learning-strategies/feynman'],
}

export default guide
