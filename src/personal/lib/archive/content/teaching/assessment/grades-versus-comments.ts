import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Twelve classes of Israeli ten- and eleven-year-olds did some word puzzles. One third got a written comment on their work. One third got a mark out of a hundred. One third got both. Two days later they did the puzzles again, and the group that got both did **worse than the group that got only a mark** — significantly worse, at both ends of the ability range. Ruth Butler\u2019s 1988 experiment is the study behind every "comments, not grades" policy ever written, and the slogan it produced is not quite what it found.',
  nutshell: [
    'Butler (1988): three conditions — **comments**, **grades**, **grades + comments**. 132 pupils, 44 per condition, three sessions.',
    'Comments won on every measure, at both achievement levels, whether or not more feedback was expected.',
    'Grades + comments did **not** land between the other two. It matched grades on the divergent task and was *worse than grades* on the convergent one.',
    'The reason is visible in the data: only **45%** of the both-group recalled any part of their comment, and their improvement was **untargeted** — they did not do what the comment said.',
    'Butler (1987) adds the finding nobody expects: standardised **praise behaved like a grade**, not like a comment.',
    'The grades were **norm-referenced** — a rank among classmates. Criterion-referenced grades were never tested.',
    'Guskey: "it would be incorrect to treat this study as a simple validation of comments over grades."',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'What Butler actually did',
      blocks: [
        {
          t: 'table',
          caption: 'Butler (1988), British Journal of Educational Psychology 58, 1–14. Read in full for this page.',
          head: ['', ''],
          rows: [
            ['Sample', '132 fifth and sixth grade Israeli pupils (68 boys, 64 girls), mean age 11.1, from 12 randomly selected classes in 4 city schools'],
            ['Analysed', '44 per condition — 22 from the top quartile of their class and 22 from the bottom'],
            ['Conditions', 'Comments · Grades · Grades + Comments. Four classes randomly assigned to each'],
            ['Tasks', 'Task A, convergent: build words from letters in concentric circles. Task B, divergent: the Torrance uses and circles tests'],
            ['Sessions', 'Session 1 (no feedback anticipated) · Session 2 (feedback received, more expected) · Session 3 (feedback received, none expected)'],
            ['The grades', 'Real scores converted to a normal distribution running from 40 to 99 — a rank against classmates'],
            ['The comments', 'One sentence: "You thought of quite a few correct words; maybe it is possible to think of more short words." Three variants per task, differing only in which improvement they named'],
          ],
        },
        { t: 'class-lab', viz: 'butler-lines' },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why Session 3 is the one that matters',
          text: 'At Session 3 pupils had been told the new tasks would not be evaluated or returned. Anything they did there was not for a mark. That is why this design can speak about motivation and not just compliance — and it is why the comments group climbing while the other two fell is the result worth having.',
        },
        {
          t: 'list',
          items: BUTLER_STATS(),
        },
      ],
    },
    {
      id: 'the-mechanism',
      title: 'Why adding a comment to a grade does nothing',
      lead: 'Butler ran two further analyses that explain the headline, and they are more useful to a teacher than the headline is.',
      blocks: [
        { t: 'class-lab', viz: 'butler-targeting' },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The comment was not read',
              body: 'Asked afterwards to recall the Session 2 evaluation, 84% of the comments group produced the comment, and all but two recalled at least part of it. Of the pupils who received a grade *and* a comment, 45% remembered any part of the comment — even though they were explicitly asked for both.',
              tag: 'recall',
            },
            {
              title: 'The improvement was untargeted',
              body: 'Each comment named one specific improvement. In the comments group, pupils improved on the thing they were told to improve: 87% and 95% on the two Task A variants. In the both group, roughly the same proportion improved on each component *regardless of which suggestion they had received*. The comment was present and inert.',
              tag: 'the clincher',
            },
            {
              title: 'The grade crowds it out',
              body: 'Butler\u2019s reading is that a norm-referenced grade switches the pupil into an ego-involved state, in which the question is "how did I do against the others?". A comment is an answer to a different question. Once the first question is live, the answer to the second is not information — it is noise around the number.',
              tag: 'interpretation',
            },
            {
              title: 'Not a dose effect',
              body: 'If grades and comments simply pulled in opposite directions you would expect the combination to land in the middle. It did not. On Task A it finished *below* grades alone at Session 2 (F(1,125) = 5.84 for low achievers, 10.85 for high) and again at Session 3 (F(1,125) = 11.8). Whatever the comment added, it was not half a comment.',
              tag: 'the shape of it',
            },
          ],
        },
      ],
    },
    {
      id: 'praise',
      title: 'The 1987 study, and what happens to praise',
      lead: 'A year earlier, Butler ran the same design with a fourth condition. It is the better-forgotten half of this literature.',
      blocks: [
        { t: 'class-lab', viz: 'butler-praise' },
        {
          t: 'table',
          caption: 'Butler (1987), Journal of Educational Psychology 79(4), 474–482. 200 pupils, 50 per condition, 16 classes. Means over both achievement levels.',
          head: ['Measure', 'Comments', 'Grades', 'Praise', 'No feedback'],
          rows: [
            ['Perceived interest at Session 3', '6.56', '4.44', '5.78', '4.24'],
            ['Extra tasks requested', '5.42', '3.38', '4.14', '3.56'],
            ['Perceived success', '5.66', '4.57', '6.10', '5.08'],
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Praise sits with grades, not with comments',
          text: 'Standardised praise — the phrase "very good" — produced ego-involved attributions at the same level as grades, and post-test performance below the pre-test baseline. Cognitive evaluation theory predicted the opposite: praise is positive information about competence, delivered without control, and should therefore protect interest. It did not. What praise *did* do was make pupils feel they had done best of all: 6.10 on perceived success, the highest of the four conditions, against 4.57 for grades.',
        },
        {
          t: 'quote',
          text: 'The similar impact of grades and praise would not be predicted by cognitive evaluation theory.',
          by: 'Butler (1987), abstract',
        },
      ],
    },
    {
      id: 'critique',
      title: 'What the study does not show',
      lead: 'Thomas Guskey has made the case against the slogan in print, and the case is good.',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The grades were norm-referenced',
              body: 'Scores were converted to a normal distribution from 40 to 99 — explicitly a rank against classmates. Guskey\u2019s point: a criterion-referenced grade tied to a learning goal is a different object, and was never tested here. What the study condemns is *ranking*, which may not be the same as *grading*.',
              tag: 'the main objection',
            },
            {
              title: 'The comments were task-involving by construction',
              body: 'Butler built them that way: specific, about the work, naming an improvement. An ego-involving comment — "this is one of the poorest papers in the class" — would also be a comment, and would presumably behave like a grade. The variable may be task-versus-ego, not comment-versus-grade.',
              tag: 'the other half',
            },
            {
              title: 'Page (1958) found the opposite ordering',
              body: 'Seventy-four secondary teachers split their pupils\u2019 papers three ways: score and grade only; plus a standard comment; plus an individualised comment. Comments beat no comment, and individualised beat standard. That is grades *plus* comments beating grades alone — because the comparison Page ran was not the comparison Butler ran.',
              tag: 'the contrary evidence',
            },
            {
              title: 'Only the top and bottom quartiles',
              body: 'Butler analysed the top 25% and bottom 25% of each class. The middle half of every classroom in the study is simply absent from the results. So are younger children, secondary pupils and adults.',
              tag: 'coverage',
            },
            {
              title: 'The formative-assessment effect is smaller than advertised',
              body: 'Kingston and Nash (2011) reviewed more than 300 K-12 studies and found a mean effect of about d = 0.25, against the widely quoted d = 0.70–0.90. Individual effects ranged from d = −1.0 to d = +1.5. Their conclusion about feedback from formative assessment was, essentially, "it depends".',
              tag: 'the wider picture',
            },
            {
              title: 'What Page\u2019s comments had in common',
              body: 'Guskey notices that every standard comment in Page\u2019s study communicated high expectations *and* alliance: "Let\u2019s bring this up", "Let\u2019s raise this grade!" — not "You must raise this grade." It may be that what mattered was not the presence of a comment but the message it carried.',
              tag: 'the subtler reading',
            },
          ],
        },
        {
          t: 'quote',
          text: 'Thus, it would be incorrect to treat this study as a simple validation of comments over grades. … Before making the sweeping recommendation "No grades; comments only!" we must always consider both the nature of the grades and the nature of the comments.',
          by: 'Guskey (2019), Phi Delta Kappan 101(3)',
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Research proves you should never put a grade on formative work"',
          text: 'What the research establishes is narrower and more useful: a **norm-referenced rank** destroys the effect of a **task-focused comment** attached to it, and the pupil will not read the comment. Whether a criterion-referenced grade does the same is not known, because nobody has run that experiment. If you want to defend a no-grades policy, defend it on the ranking, which is the part with evidence behind it.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to actually do on Monday',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1. Separate the number from the comment in time',
              body: 'The finding is about a grade and a comment arriving on the same page at the same moment. Return the work with the comment; release the mark later, after the pupil has acted on the comment. This is the single change with the most support.',
            },
            {
              title: '2. Make every comment name one improvement',
              body: 'Butler\u2019s comments had exactly one actionable clause: "maybe it is possible to think of more short words". The 87% and 95% targeting rates belong to that structure. A comment that praises in general and suggests in general produces improvement in general, which is to say none.',
            },
            {
              title: '3. Require the pupil to do the thing',
              body: 'The comments group improved on the named component because they got another task and could. A comment on work that is never revisited has nowhere to land. Build the next attempt into the lesson.',
            },
            {
              title: '4. If you must grade, grade against a criterion',
              body: 'Not a rank, not a position in a distribution. The part of grading Butler\u2019s evidence indicts is the comparison with classmates.',
            },
            {
              title: '5. Watch what you do with praise',
              body: '"Very good" made pupils feel they had done best and perform near the bottom. If you want praise to do work, make it about the specific thing they did, which turns it into a comment.',
            },
            {
              title: '6. Check the recall, not the policy',
              body: 'Butler\u2019s most damning statistic is 45%. Ask three pupils tomorrow what last week\u2019s comment said. If they cannot tell you, your marking policy is already failing and no amount of writing will fix it.',
            },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Return comment-only work first, and withhold the mark until the pupil has responded to the comment.',
            'Write one named, checkable improvement per piece.',
            'Give the pupil the next attempt, in lesson time, with the comment in front of them.',
            'Use whole-class feedback where it saves you time to spend on the responding, not on the writing.',
          ],
          dont: [
            'Write a thoughtful paragraph underneath a percentage and believe it was read.',
            'Rank pupils against each other on formative work.',
            'Treat "very good" as feedback. It is a grade with a friendly face.',
            'Quote the study as proof that all grades harm all learning. It tested one kind of grade on one kind of task with one age group in one country.',
          ],
        },
        {
          t: 'example',
          title: 'The same piece of work, three ways',
          lines: [
            { label: 'Grade only', text: '"68%." The pupil learns their rank. Butler: performance falls below the pre-test baseline by Session 3.' },
            { label: 'Grade and comment', text: '"68% — try to give more evidence for your second point." The pupil learns their rank. Fifty-five per cent will not recall any of the comment, and the improvement, if any, will not be about evidence.' },
            { label: 'Comment only', text: '"You have made three clear points; the second one needs evidence from the source. Add it in the first ten minutes of Thursday\u2019s lesson." Then, next week, the mark.' },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/assessment/feedback', note: 'the wider feedback literature, including Hattie and Timperley' },
            { path: 'teaching/assessment/feedback-timing', note: 'when the feedback should arrive, which is a separate and messier question' },
            { path: 'teaching/assessment/grading', note: 'norm-referenced against criterion-referenced grading' },
            { path: 'teaching/motivation/rewards-and-overjustification', note: 'why praise behaved like a grade' },
            { path: 'teaching/theories/cognitive-dissonance', note: 'the other place a justification crowds out the thing it was added to' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Butler, R. (1988). Enhancing and undermining intrinsic motivation: the effects of task-involving and ego-involving evaluation on interest and performance. British Journal of Educational Psychology, 58, 1–14. Read in full for this page.',
    'Butler, R. (1987). Task-involving and ego-involving properties of evaluation: effects of different feedback conditions on motivational perceptions, interest, and performance. Journal of Educational Psychology, 79(4), 474–482. Read in full for this page.',
    'Guskey, T. R. (2019). Grades versus comments: research on student feedback. Phi Delta Kappan, 101(3), 42–47. Read in full for this page.',
    'Page, E. B. (1958). Teacher comments and student performance. Journal of Educational Psychology, 49, 173–181. As reported by Guskey (2019).',
    'Kingston, N., & Nash, B. (2011). Formative assessment: a meta-analysis and a call for research. Educational Measurement, 30(4), 28–37. As reported by Guskey (2019).',
    'Hattie, J., & Timperley, H. (2007). The power of feedback. Review of Educational Research, 77(1), 81–112.',
    'Butler, R., & Nisan, M. (1986). Effects of no feedback, task-related comments, and grades on intrinsic motivation and performance. Journal of Educational Psychology, 78, 210–216.',
  ],
  related: [
    'teaching/assessment/feedback',
    'teaching/assessment/feedback-timing',
    'teaching/assessment/grading',
    'teaching/assessment/formative-summative',
    'teaching/motivation/rewards-and-overjustification',
    'teaching/motivation/intrinsic-motivation',
  ],
}

// The statistics list is long and repetitive to inline; it is built here so the section above
// stays readable. Every line is quoted from Butler (1988).
function BUTLER_STATS(): string[] {
  return [
    '**Session 2, Task A.** Low achievers, comments against the other two conditions: F(1,125) = 14.54, P < 0.001. Grades against grades+comments: F(1,125) = 5.84, P < 0.05. High achievers, grades against grades+comments: F(1,125) = 10.85, P < 0.001.',
    '**Session 2, Task B.** Feedback condition F(2,125) = 17.67, P < 0.001; comments highest F(1,125) = 33.96, P < 0.001; grades against grades+comments not significant.',
    '**Session 3, Task A.** Condition F(2,125) = 29.60, P < 0.001; comments against the rest F(1,125) = 98.68, P < 0.001; grades against grades+comments F(1,125) = 11.8, P < 0.001.',
    '**Session 3, Task B.** Condition F(2,125) = 44.36, P < 0.001; comments against the rest F(1,125) = 160.1, P < 0.001; grades against grades+comments not significant.',
    '**Interest at Session 3.** Condition F(2,125) = 49.54, P < 0.001; comments highest F(1,125) = 147.6, P < 0.001.',
    '**Extra tasks requested.** Condition F(2,125) = 66.66, P < 0.001; comments against the rest F(1,125) = 245.4, P < 0.001.',
    'Low achievers who received comments scored **higher than high achievers in the other conditions** on the divergent task, at both Session 2 and Session 3.',
  ]
}

export default guide
