import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Ask a child whether they are good at mathematics and the answer depends less on how good they are than on who is sitting next to them. Herbert Marsh’s big-fish-little-pond effect is one of the most replicated findings in educational psychology, and it has uncomfortable implications for selective schools, setting and the way schools report attainment.',
  nutshell: [
    '**Academic self-concept** is domain specific and built mainly by **comparison with classmates**, not by absolute attainment.',
    'The **big-fish-little-pond effect**: at equal ability, a student in a higher-achieving class or school has a *lower* academic self-concept.',
    'Replicated across dozens of countries in PISA and in longitudinal studies, with effects on course choice, aspiration and persistence.',
    'Self-concept and achievement are **reciprocal**: each causes the other over time.',
    'The practical response is not to lower challenge but to change the **comparison information** students receive.',
  ],
  sections: [
    {
      id: 'bflpe',
      title: 'The big-fish-little-pond effect',
      blocks: [
        { t: 'p', text: 'Marsh’s model has two forces running in opposite directions. Being in a selective setting raises a student’s attainment a little (a positive assimilation effect from the group), and lowers their academic self-concept rather more (a negative contrast effect from comparison). Because self-concept predicts later choices — which subjects to continue, whether to apply, whether to persist after a setback — the second effect can outweigh the first over years.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The finding', body: 'Controlling for individual ability, the higher the average attainment of the class or school, the lower the student’s academic self-concept. Found in PISA across the great majority of participating countries.' },
            { title: 'Why it happens', body: 'Self-evaluation is comparative. A student ranked fifteenth of thirty concludes they are average, whether that class is in a selective school or not.' },
            { title: 'Where it bites', body: 'Selective schools, top sets, gifted programmes, elite universities, and any setting where a student moves from the top of one group to the middle of another.' },
            { title: 'What it predicts', body: 'Subject choices, university applications, persistence after failure, and long-run aspiration — more than it predicts next term’s grade.' },
            { title: 'The honest caveat', body: 'Selective settings also bring better peers, teaching and expectations. The research does not say selection is bad; it says the self-concept cost is real and usually unmeasured.' },
            { title: 'Reverse case', body: 'A student at the top of a lower set can show high self-concept and low attainment — comfortable, and not well served either.' },
          ],
        },
      ],
    },
    {
      id: 'structure',
      title: 'How academic self-concept is structured',
      blocks: [
        {
          t: 'levels',
          caption: 'Shavelson’s hierarchy, as refined by Marsh. The specific levels matter most for behaviour.',
          items: [
            { name: 'General self-concept', body: 'Overall sense of self. Weakly related to attainment, and the target of the self-esteem programmes of the 1980s and 1990s, which largely failed.' },
            { name: 'Academic and non-academic', body: 'Separate branches: academic, social, emotional, physical. A student can be confident socially and not academically.' },
            { name: 'Subject-specific', body: 'Maths self-concept and English self-concept are only weakly correlated, and can even be negatively related — the internal/external frame of reference model.' },
            { name: 'Situation-specific', body: 'Closest to self-efficacy: can I do this task now? The most teachable level.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'The internal comparison', text: 'Students compare subjects within themselves as well as comparing themselves with others. A student equally good at both may conclude they are “a maths person, not an English person” purely from the internal contrast. Saying “you are strong in both” explicitly is a cheap correction.' },
      ],
    },
    {
      id: 'practice',
      title: 'What a school can do',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Report progress against the student’s own prior performance, not only against the class.',
            'Make the comparison group explicit when it is unusual: “this is a top set; being in the middle here is a strong result nationally”.',
            'Use criterion-referenced feedback: what you can now do, what comes next.',
            'Give every student experience of being the one who explains, across different groupings.',
            'Watch transitions — new school, new set, selective entry — when self-concept drops sharply.',
            'Keep groupings flexible, so a position is not a permanent identity.',
          ],
          dont: [
            'Display ranked lists, or read out positions.',
            'Use “top set” and “bottom set” as names that students carry.',
            'Assume a confident student is a competent one, or the reverse.',
            'Try to raise general self-esteem directly: it does not raise achievement, and the research on self-esteem interventions is discouraging.',
          ],
        },
        {
          t: 'example',
          title: 'Reframing a result, in three lines',
          lines: [
            { label: 'Student', text: '“I got 62. I’m the worst in the class.”' },
            { label: 'Teacher', text: '“You are in the lowest third of this class, which is a class where the mean is 74. Nationally that is above average.”' },
            { label: 'Teacher', text: '“More useful than either: you were on 48 in October. What did you change?”' },
          ],
        },
      ],
    },
    {
      id: 'links',
      title: 'How it relates to the other self constructs',
      blocks: [
        {
          t: 'table',
          head: ['Construct', 'Question it answers', 'Main source', 'Best used for'],
          rows: [
            ['Self-esteem', 'Am I worthwhile?', 'Relationships, acceptance', 'Wellbeing; weak predictor of attainment'],
            ['Academic self-concept', 'Am I good at this subject?', 'Comparison with others and between subjects', 'Predicting choices, persistence, aspiration'],
            ['Self-efficacy', 'Can I do this task now?', 'Mastery experiences', 'Predicting effort and performance on the task'],
            ['Attribution', 'Why did that happen?', 'Explanations offered and modelled', 'Predicting what happens after failure'],
            ['Mindset', 'Can ability change?', 'Messages about ability and effort', 'A small moderator of the above'],
          ],
        },
        { t: 'quote', text: 'Attainment tells you what a student can do. Self-concept tells you what they will try next.', by: 'Why both belong on the record' },
      ],
    },
  ],
  sources: [
    'Marsh, H. W. & Hau, K.-T. (2003). Big-fish-little-pond effect on academic self-concept: a cross-cultural (26-country) test. American Psychologist.',
    'Marsh, H. W. et al. (2019). The murky distinction between self-concept and self-efficacy. Journal of Educational Psychology.',
    'Baumeister, R. F. et al. (2003). Does high self-esteem cause better performance? Psychological Science in the Public Interest.',
    'Shavelson, R. J., Hubner, J. J. & Stanton, G. C. (1976). Self-concept: validation of construct interpretations.',
  ],
  related: ['teaching/theories/self-efficacy', 'teaching/concepts/streaming-and-tracking', 'teaching/theories/attribution-theory', 'teaching/assessment/grading'],
}

export default guide
