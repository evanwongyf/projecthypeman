import type { Guide } from '../../../guide'
import { PYGMALION } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'No study in education is cited more confidently or read less often. Rosenthal and Jacobson told teachers that certain children — picked at random — were about to bloom intellectually, and a year later those children had gained more IQ than their classmates. The finding became the proof that belief creates ability. It is also a 4-point mean difference, significant in three of eleven grade-years, carried substantially by five children whose recorded IQ gains average more than ninety points. Both things are true, and the second is the one worth knowing.',
  nutshell: [
    'Teachers were told at random which children would "bloom". Those children gained about **4 more IQ points** over a year.',
    'The overall effect size was **r = .15**, significant in only three of eleven grade-years.',
    'Five children recorded IQ gains of 90+ points, including 113 to 211. Excluding them, the difference **evaporates**.',
    'The replication record is split: Raudenbush finds a small real effect, Snow finds essentially none.',
    'The most robust finding is about **timing** — an induced expectation only works in the first week or two, before the teacher has evidence of their own.',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'What was done',
      blocks: [
        { t: 'p', text: PYGMALION.study },
        { t: 'p', text: PYGMALION.headline },
        { t: 'social-lab', viz: 'pygmalion-grades' },
        { t: 'p', text: PYGMALION.byGrade },
      ],
    },
    {
      id: 'the-outliers',
      title: 'The five scores',
      blocks: [
        { t: 'social-lab', viz: 'pygmalion-outliers' },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Why this is disqualifying rather than untidy',
          text:
            'An IQ of 211 is not a high score; it is off the measurable scale. A pre-test of 17 is not a low score; it is a child who did not engage with the test. These are not pupils who improved — they are instrument failures, and they sit in the condition that produced the result. Jussim and Harber report that removing them makes the bloomer-control difference disappear.',
        },
        {
          t: 'p',
          text:
            'It is worth being precise about what this does and does not show. It does not show that the effect is fake, or that expectations never matter. It shows that this particular study cannot distinguish a real small effect from measurement noise in five cases — which is a different and more boring problem than either the study\u2019s defenders or its critics usually describe.',
        },
      ],
    },
    {
      id: 'replication',
      title: 'The replication record',
      blocks: [
        {
          t: 'table',
          caption: 'As reported in Jussim & Harber (2005), pp.136-137.',
          head: ['Source', 'Finding'],
          rows: PYGMALION.meta.map((m) => [m.source, m.finding]),
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The timing result is the useful one',
          text:
            'Raudenbush predicted and found that effect sizes matched the Pygmalion r = .15 when the manipulation ran within the first week of the year, dropped off rapidly afterwards, and vanished entirely beyond two weeks. The interpretation is flattering to teachers: once they have seen a pupil work, they discount a test result that contradicts what they have seen.',
        },
        { t: 'p', text: PYGMALION.verdict },
        { t: 'quote', text: PYGMALION.wineburg, by: 'Jussim & Harber (2005), summarising Wineburg (1987)' },
      ],
    },
    {
      id: 'what-to-take',
      title: 'What a teacher should take from it',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Treat the **timing** finding as the actionable one: the first fortnight is when what you have been told about a class can still shape what you do.',
            'Read prior data as a hypothesis to test in the first two weeks, not as a description.',
            'Keep the claim proportionate when you repeat it: a 4-point mean difference in one study.',
            'Take seriously the broader, better-supported claim that expectations are conveyed through **tasks** — who gets asked the hard question, who gets waited for.',
          ],
          dont: [
            'Do not cite Pygmalion as evidence that belief changes intelligence. That specific claim is the one that failed.',
            'Do not conclude that expectations do not matter. The evidence against Pygmalion is not evidence for that.',
            'Do not use it to justify withholding accurate information about a pupil\u2019s prior attainment from the teacher.',
            'Do not repeat the "teachers\u2019 expectations are self-fulfilling prophecies" framing without the effect size. It is the framing that has done the damage.',
          ],
        },
        {
          t: 'example',
          title: 'The study, as usually summarised, and as it was',
          lines: [
            { label: 'As usually summarised', text: '"Rosenthal and Jacobson showed that when teachers were told children would excel, those children\u2019s IQ rose dramatically. Expectations create reality."' },
            { label: 'Effect size', text: 'r = .15 overall. A mean IQ difference of 4 points.' },
            { label: 'Consistency', text: 'Significant in two of six grades in year 1 and one of five in year 2. In grades 5 and 6 the control group gained more.' },
            { label: 'Robustness', text: 'Five participants with gains averaging over 90 points. Remove them and the difference evaporates.' },
            { label: 'What survives', text: 'A small effect of induced expectations in the first fortnight of a school year, in some studies and not others. That is the honest version, and it is still interesting.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...PYGMALION.caveats] },
        {
          t: 'p',
          text:
            'There is a sociological point underneath the methodological one. Jussim and Harber document how often Pygmalion is still summarised "in an uncritical, oversimplified manner that consistently distorts the results", and note what the distorted version was used to argue: that expectancy effects are powerful and pervasive, that intelligence is primarily environmental, and that simple interventions can lift achievement. A study survives in a field partly because of what it licenses, not only because of what it found.',
        },
      ],
    },
    {
      id: 'simply',
      title: 'Put simply',
      blocks: [
        {
          t: 'callout',
          tone: 'tip',
          title: 'One sentence',
          text:
            'The famous study found four IQ points, in three grades out of eleven, and leans on five impossible scores — but the thing it got right is that what you have been told about a class matters most in the first fortnight, before you have met them properly.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/teacher-expectations', note: 'What the naturalistic studies actually find' },
            { path: 'teaching/theories/stereotype-threat', note: 'A neighbouring literature with a similar replication story' },
            { path: 'teaching/case-studies/growth-mindset-replication', note: 'Beliefs about ability, from the pupil side' },
            { path: 'teaching/assessment/regression-to-the-mean', note: 'Why selected groups improve without help' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Jussim, L., & Harber, K. D. (2005). Teacher expectations and self-fulfilling prophecies: knowns and unknowns, resolved and unresolved controversies. Personality and Social Psychology Review, 9(2), 131-155. — read in full; every figure on this page is reported there.',
    'Rosenthal, R., & Jacobson, L. (1968). Pygmalion in the Classroom. Holt, Rinehart & Winston. — NOT obtained.',
    'Raudenbush, S. W. (1984). Magnitude of teacher expectancy effects on pupil IQ as a function of the credibility of expectancy induction. Journal of Educational Psychology, 76, 85-97. — as reported in Jussim & Harber.',
    'Snow, R. E. (1995). Pygmalion and intelligence? Current Directions in Psychological Science, 4, 169-171. — as reported in Jussim & Harber.',
    'Wineburg, S. S. (1987). The self-fulfillment of the self-fulfilling prophecy. Educational Researcher, 16, 28-37. — as reported in Jussim & Harber.',
  ],
  related: [
    'teaching/concepts/teacher-expectations',
    'teaching/theories/stereotype-threat',
    'teaching/assessment/regression-to-the-mean',
  ],
}

export default guide
