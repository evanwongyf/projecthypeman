import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Feminist pedagogy began as a critique of who speaks in a classroom and ended as a general theory of participation, authority and voice. Its claims are testable, several of them have held up, and its practical recommendations are useful to teachers who have never thought of themselves as working in this tradition.',
  nutshell: [
    'Core concerns: **who talks, who is interrupted, whose experience counts as evidence, and how authority is exercised**.',
    'Classic findings: boys receive more teacher attention and more interaction time in mixed classrooms, and the pattern is largely invisible to the teachers involved.',
    'Methods: **shared authority, discussion structures that distribute talk, valuing experience as a starting point, and explicit attention to who is silenced**.',
    'Subject-specific work on **mathematics and physics participation**, stereotype communication and the leaky pipeline.',
    'The critique of it: experience is not self-validating, consciousness-raising is not instruction, and the approach can underweight knowledge.',
  ],
  sections: [
    {
      id: 'claims',
      title: 'The empirical claims worth knowing',
      blocks: [
        {
          t: 'table',
          head: ['Claim', 'Evidence'],
          rows: [
            ['Boys get more teacher interaction in mixed classes', 'Observed repeatedly since Sadker and Sadker in the 1980s; effects are modest and persistent, and teachers underestimate them'],
            ['Girls are called on less for difficult questions', 'Found in several observational studies; mediated strongly by subject and by teacher awareness'],
            ['Girls report lower confidence at equal attainment in maths and science', 'Consistent in PISA and national data; the confidence gap exceeds the attainment gap'],
            ['Single-sex settings improve girls’ outcomes', 'Weak once intake is controlled; the clearest finding is on subject choice and confidence rather than attainment'],
            ['Gendered subject choice is shaped by perceived belonging', 'Strong, and more predictive than ability measures in several studies'],
            ['Teachers’ gendered expectations affect grades', 'Found in blind-marking comparisons, in both directions depending on subject and context'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The cheapest diagnostic', text: 'Have a colleague tally who answers questions, who is asked by name, who is interrupted and how long each student talks for, across one lesson. Almost every teacher is surprised, and the tally changes behaviour more than any amount of reading about it.' },
      ],
    },
    {
      id: 'pedagogy',
      title: 'The pedagogy itself',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Shared authority', body: 'The teacher retains expertise and responsibility but makes decisions about how the class works discussable. Distinct from abdicating authority, which the serious writers in this tradition warn against.' },
            { title: 'Experience as a starting point', body: 'Students’ own experience is admitted as material to be examined, not as the final word. Freire’s influence is direct.' },
            { title: 'Structured talk', body: 'Protocols that distribute participation — rounds, tokens, think-pair-share, written-first discussion — because unstructured discussion reproduces existing hierarchies.' },
            { title: 'Attention to silence', body: 'Asking who is not speaking, and why, as a routine part of planning rather than as a pastoral afterthought.' },
            { title: 'Positionality', body: 'Being explicit that knowledge is produced by people in situations, which is also simply good epistemology in history and the social sciences.' },
            { title: 'bell hooks: engaged pedagogy', body: 'Teaching as a practice of freedom in which the teacher is also present as a person and the classroom is not neutral ground.' },
          ],
        },
        { t: 'quote', text: 'The classroom remains the most radical space of possibility in the academy.', by: 'bell hooks, Teaching to Transgress (1994)' },
      ],
    },
    {
      id: 'subjects',
      title: 'Participation in mathematics, physics and computing',
      blocks: [
        { t: 'p', text: 'The clearest practical payoff is in subjects with sharp participation gaps. The research points away from ability explanations and towards belonging, confidence and perceived relevance — all of which teachers influence directly.' },
        {
          t: 'checklist',
          items: [
            'Examples and applications that are not drawn from a narrow set of interests.',
            'Visible practitioners from varied backgrounds, as routine content rather than as a special unit.',
            'Attribution of success to strategy and practice rather than to being a natural.',
            'Equal distribution of challenging questions, checked by tally and not by impression.',
            'Watch for the “helpful” interruption: finishing a student’s reasoning for them signals low expectation, and is unevenly distributed.',
            'Group work roles rotated, so the same students are not always the scribe or the one operating the equipment.',
            'Subject choice conversations that address belonging explicitly, not only grades.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Criticisms worth taking seriously',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Experience is not evidence', body: 'Treating personal testimony as beyond examination undermines the critical thinking the tradition values. The strongest writers in it say so.' },
            { title: 'Knowledge still has to be taught', body: 'Participation structures do not replace explicit instruction; a well-distributed discussion of something nobody knows much about is still thin.' },
            { title: 'Authority is not the enemy', body: 'Novices benefit from clear direction. Shared authority works where expertise is already established, not as a substitute for it.' },
            { title: 'Which girls, which boys', body: 'Gender interacts with class, ethnicity and attainment; in many systems the most disengaged group is working-class boys, which a gender-only analysis misses.' },
            { title: 'Risk of essentialism', body: 'Claims about how girls or boys learn are the same kind of claim as learning styles, and are no better supported.' },
            { title: 'What survives', body: 'The participation findings, the confidence gap, the attention to who speaks, and the insistence that a classroom’s social arrangements are part of its curriculum.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'hooks, b. (1994). Teaching to Transgress: Education as the Practice of Freedom.',
    'Sadker, M. & Sadker, D. (1994). Failing at Fairness: How America’s Schools Cheat Girls.',
    'Shapiro, J. R. & Williams, A. M. (2012). The role of stereotype threats in undermining girls’ and women’s performance in STEM.',
    'OECD (2015). The ABC of Gender Equality in Education.',
  ],
  related: ['teaching/philosophies/critical-pedagogy', 'teaching/equity/structural-equity', 'teaching/theories/stereotype-threat', 'teaching/subjects/talk'],
}

export default guide
