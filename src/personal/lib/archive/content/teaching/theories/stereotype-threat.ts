import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Claude Steele and Joshua Aronson showed in 1995 that simply reminding Black American students of their race before a difficult verbal test lowered their scores, and that removing the framing removed the gap. Stereotype threat became one of the most cited ideas in social psychology, and then one of the most contested in the replication crisis. Both halves of that story matter for teachers.',
  nutshell: [
    'The claim: when a negative stereotype about your group is salient, the worry about confirming it **consumes working memory** and depresses performance.',
    'The original laboratory effects were **sizeable and widely replicated in labs**, with the classic demonstrations in race and in women’s mathematics performance.',
    'Later work found **publication bias and failed replications**; the best estimate now is **smaller and more conditional** than the original literature implied.',
    'The **mechanism** — worry occupying working memory — is well supported independently and matches the test-anxiety literature.',
    'The practical implications survive the shrinkage, because they are **cheap, sensible and have other justifications**.',
  ],
  sections: [
    {
      id: 'original',
      title: 'The original findings',
      blocks: [
        {
          t: 'table',
          head: ['Study', 'Manipulation', 'Reported result'],
          rows: [
            ['Steele & Aronson (1995)', 'Test described as diagnostic of ability, versus a problem-solving exercise; race recorded or not', 'Black students scored lower in the diagnostic condition; the gap narrowed or disappeared in the non-diagnostic one'],
            ['Spencer, Steele & Quinn (1999)', 'Difficult maths test described as showing gender differences, or not', 'Women underperformed only when the gender framing was present'],
            ['Shih, Pittinsky & Ambady (1999)', 'Asian American women primed with gender or with ethnicity', 'Performance shifted in the direction of the salient stereotype'],
            ['Stereotype lift', 'The mirror effect for the non-stereotyped group', 'Small performance boost when a downward comparison is salient'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why it was so influential', text: 'It offered a mechanism for attainment gaps that was neither genetic nor about effort, and it suggested that small, cheap changes to framing could reduce them. Both features made it travel fast into policy and training.' },
      ],
    },
    {
      id: 'replication',
      title: 'What happened in replication',
      blocks: [
        { t: 'p', text: 'From around 2015, several large preregistered replications of stereotype threat effects — particularly in women’s mathematics performance — found little or no effect, and meta-analyses correcting for small-study and publication bias produced substantially smaller estimates than the original literature. The honest summary is that the effect is probably real in some conditions, considerably smaller on average than first reported, and sensitive to how strongly the stereotype is activated and how much the domain matters to the person.' },
        {
          t: 'bars',
          title: 'Rough trajectory of effect estimates',
          unit: 'effect size (d)',
          zero: true,
          items: [
            { label: 'Early laboratory studies, as published', value: 0.5, lo: 0.3, hi: 0.8 },
            { label: 'Meta-analyses correcting for bias', value: 0.2, lo: 0.05, hi: 0.35 },
            { label: 'Large preregistered replications (maths and gender)', value: 0.05, lo: -0.1, hi: 0.2 },
            { label: 'Field interventions (values affirmation), disadvantaged groups', value: 0.15, lo: 0.05, hi: 0.3, note: 'Also shrinking in larger trials' },
          ],
          caption: 'Indicative. The pattern of shrinking estimates is common to many social-psychological interventions of this era.',
        },
        { t: 'callout', tone: 'warn', title: 'How to talk about it in a staffroom', text: 'Neither “stereotype threat has been debunked” nor “stereotype threat explains the attainment gap” is defensible. The careful statement: identity-related worry can occupy the same working memory the task needs, the average effect is modest, and the classroom responses it suggests are worth doing on other grounds anyway.' },
      ],
    },
    {
      id: 'practice',
      title: 'What to actually do',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Frame assessments as diagnostic of learning', body: '“This tells me what to teach next” rather than “this shows how able you are”. Lowers the stakes of identity in every direction, and is true.' },
            { title: 'Do not ask for demographic details before a test', body: 'Collect them afterwards or separately. Costs nothing.' },
            { title: 'High standards plus explicit belief', body: 'Cohen and Steele’s “wise feedback”: “I am giving you this critique because my standards are high and I believe you can meet them.” One of the more durable findings in this literature.' },
            { title: 'Representation in materials', body: 'Who appears in the examples, the textbook and the display. Justified for several reasons independent of threat effects.' },
            { title: 'Teach the mechanism', body: 'Students who know that worry takes up mental space handle it better. This is the same move as in test anxiety.' },
            { title: 'Fix the substance', body: 'Where a gap is driven by prior attainment, curriculum access or expectations, framing interventions will not close it. Diagnose before attributing.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Keep the practical moves — they are cheap and defensible.',
            'Be precise about what the evidence supports when training colleagues.',
            'Treat identity-related anxiety as one factor among several, not as the explanation.',
          ],
          dont: [
            'Tell students they are under stereotype threat; naming it can make it salient.',
            'Use the theory to avoid examining teaching quality, curriculum access or expectations.',
            'Cite the 1995 effect sizes as current best estimates.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Steele, C. M. & Aronson, J. (1995). Stereotype threat and the intellectual test performance of African Americans. Journal of Personality and Social Psychology.',
    'Flore, P. C. & Wicherts, J. M. (2015). Does stereotype threat influence performance of girls in stereotyped domains? Journal of School Psychology.',
    'Shewach, O. R., Sackett, P. R. & Quint, S. (2019). Stereotype threat effects in settings with features likely versus unlikely in operational test settings. Journal of Applied Psychology.',
    'Yeager, D. S. et al. (2014). Breaking the cycle of mistrust: wise interventions to provide critical feedback across the racial divide. Journal of Experimental Psychology: General.',
  ],
  related: ['teaching/concepts/teacher-expectations', 'teaching/equity/structural-equity', 'teaching/theories/emotion-and-learning', 'teaching/case-studies/growth-mindset-replication'],
}

export default guide
