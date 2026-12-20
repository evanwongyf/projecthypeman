import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two laws, made twenty-five years apart by an economist and a psychologist, that say the same uncomfortable thing: the act of using a number to make decisions degrades the number. Every school runs on measurement, so this is not a curiosity. It is the standing tax on every target you set, including the ones you set for your own class.',
  nutshell: [
    '**Goodhart (1975)**: a statistical regularity collapses once you put pressure on it for control purposes. **Campbell (1979)** is the stronger version — the indicator corrupts the process it was meant to monitor.',
    'The famous sentence, *when a measure becomes a target it ceases to be a good measure*, is **Strathern (1997)**, not Goodhart.',
    'No dishonesty is needed. Finite effort plus a visible number is enough: hours spent on the measure are hours not spent on the thing.',
    'Jacob and Levitt detected outright cheating in **4–5% of Chicago classrooms a year**, and proved the detection worked by retesting under supervision — the flagged classrooms\u2019 excess gains vanished.',
    'Cheating rose **only where the pressure landed**: +0.43 and +0.65 percentage points for classrooms a standard deviation below the mean, nothing for those above it.',
    'The practical test is an **independent low-stakes measure**. If it did not move, you measured your own coaching.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where the two laws come from',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1975 — Charles Goodhart',
              body: 'A British economist, writing about UK monetary policy, observed that statistical regularities the Bank had relied on broke down once the Bank started targeting them. His own sentence is about money supply, not about schools, and it is cautious: any observed regularity tends to collapse once pressure is placed on it for control purposes.',
            },
            {
              title: '1979 — Donald Campbell',
              body: 'A psychologist and methodologist, writing on how to evaluate social programmes, stated the harder social-science version: the more any quantitative social indicator is used for social decision-making, the more subject it will be to corruption pressures, and the more apt it will be to distort and corrupt the social processes it was intended to monitor. Campbell wrote it with school testing explicitly among his examples. Published in **Evaluation and Program Planning** 2(1).',
            },
            {
              title: '1996–97 — the sentence everyone quotes',
              body: 'The memorable phrasing — *when a measure becomes a target, it ceases to be a good measure* — is not Goodhart\u2019s. It comes from Marilyn Strathern\u2019s essay on university audit, "Improving ratings: audit in the British University system" (**European Review**, 1997), where she credits a closely similar formulation to Keith Hoskin. Goodhart is the name attached; Strathern wrote the words.',
            },
            {
              title: 'Why the distinction matters',
              body: 'Goodhart\u2019s version is about prediction breaking down. Campbell\u2019s is stronger and more relevant to a school: it says the measurement **corrupts the underlying process**, not just the statistic. A target does not merely stop telling you about teaching. It changes the teaching.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Attribute it properly',
          text: 'If you are citing this in a staff meeting or an essay, Campbell (1979) is the one that applies to schools, and the famous one-liner is Strathern (1997). Saying "Goodhart\u2019s law states that when a measure becomes a target..." is the standard, and standardly wrong, version.',
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'The mechanism, in one picture',
      blocks: [
        {
          t: 'p',
          text: 'The law is usually told as a story about dishonesty. It is not. The ordinary version needs only finite effort and a visible number.',
        },
        { t: 'law-lab', viz: 'goodhart-sim' },
        {
          t: 'terms',
          items: [
            { term: 'Construct', def: 'The thing you actually want: pupils who can read, think, play the violin. Unobservable directly.' },
            { term: 'Proxy', def: 'The observable number you use instead: a reading-test score, a grade, attendance, a Progress 8 figure.' },
            { term: 'Construct–proxy correlation', def: 'How well the proxy tracks the construct when nobody is trying. This is what made the proxy worth using.' },
            { term: 'Gaming', def: 'Any effort that raises the proxy without raising the construct. Most of it is legal, well-intentioned and done by good people under pressure.' },
            { term: 'Construct-irrelevant variance', def: 'The measurement term for the share of the score that comes from something other than the thing being measured. Gaming manufactures it.' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Effort substitution', body: 'Time is finite. Hours spent on test technique are hours not spent on the subject. No dishonesty required.', tag: 'ordinary' },
            { title: 'Threshold effects', body: 'A target with a cliff edge — "5 grade 4s", "15% at national norms" — concentrates all attention on pupils near the line and withdraws it from those far above and far below.', tag: 'ordinary' },
            { title: 'Selection', body: 'Change who is measured rather than what they can do: off-rolling, entering pupils for easier qualifications, discouraging weak candidates from sitting.', tag: 'serious' },
            { title: 'Misreporting', body: 'Altering the number itself. Rarest, most visible, and the one everyone imagines when they hear the law.', tag: 'fraud' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The simple version',
          text: 'Tell a class the test is on Tuesday and they will revise. Tell them exactly which three questions are on it and they will learn three questions. The test was a good measure right up until you told them.',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the research actually found',
      blocks: [
        {
          t: 'p',
          text: 'The best evidence is not an opinion piece about accountability; it is an economics paper that detected cheating statistically and then proved the detection worked by re-running the exam.',
        },
        { t: 'law-lab', viz: 'goodhart-cases' },
        {
          t: 'table',
          head: ['Finding', 'Figure', 'Source'],
          rows: [
            ['Classrooms with serious teacher or administrator cheating', '4–5% a year, described by the authors as a lower bound', 'Jacob & Levitt (2003), Chicago, 35,000+ classrooms, 1993–99'],
            ['Baseline rate under the strictest definition', '1.1% of classrooms', 'Jacob & Levitt (2003)'],
            ['Effect of the probation policy on a classroom 1 SD below the mean', '+0.43 percentage points', 'Jacob & Levitt (2003)'],
            ['Effect of ending social promotion on the same classroom', '+0.65 percentage points', 'Jacob & Levitt (2003)'],
            ['Effect on a classroom 1 SD above the mean', 'no significant change', 'Jacob & Levitt (2003)'],
            ['Atlanta schools found cheating', '44 of 56 investigated, 178 educators implicated', 'Georgia Bureau of Investigation, July 2011'],
            ['Atlanta convictions', '11 of 12 tried convicted of racketeering, April 2015', 'Fulton County Superior Court'],
          ],
          caption: 'Every figure here is from the source named beside it.',
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The cleanest piece of evidence in the whole literature',
          text: 'Jacob and Levitt flagged classrooms as probable cheats from answer patterns alone, then had over 100 of them retested weeks later under supervision. The flagged classrooms had made gains nearly twice the district average; on the retest those gains vanished. Classrooms flagged as genuinely good kept theirs, and in reading actually scored higher. The algorithm was predicting something real.',
        },
        {
          t: 'quote',
          text: 'High-powered incentive systems, especially those with bright line rules, may induce unexpected behavioral distortions such as cheating.',
          by: 'Jacob & Levitt (2003), Quarterly Journal of Economics',
        },
      ],
    },
    {
      id: 'formula',
      title: 'Is there a formula?',
      blocks: [
        {
          t: 'p',
          text: 'Not a canonical one — neither Goodhart nor Campbell wrote an equation. But the measurement-theory account of what goes wrong is exact, and it is the one to use if you want to argue the case precisely.',
        },
        {
          t: 'math',
          tex: 'S = T + B + E',
          caption: 'Classical test theory: an observed score is the true score plus bias plus random error.',
          plain:
            'Any score you ever see is three things added together: what the pupil can really do, a systematic push in one direction, and luck on the day. A target does not touch the first term. It inflates the second.',
          where: [
            { sym: 'S', def: 'the observed score — the number on the spreadsheet' },
            { sym: 'T', def: 'the true score — what the pupil can actually do' },
            { sym: 'B', def: 'systematic bias — everything that pushes the score the same way every time, including coaching to the format and gaming' },
            { sym: 'E', def: 'random error — luck on the day, averages out over many pupils' },
          ],
          syntax: [
            { sym: 'S', say: 'say "the observed score"' },
            { sym: '=', say: 'say "is made up of"' },
            { sym: '+', say: 'say "plus" — these are added, so each term can move on its own' },
          ],
          worked: {
            title: 'Why the average does not rescue you',
            steps: [
              'Average a class of 30: the \\(E\\) terms are random, so they cancel towards zero.',
              'The \\(B\\) terms do not cancel, because gaming pushes every pupil the same way.',
              'So the class mean is \\(\\bar{T} + B\\).',
              'Year on year, \\(\\bar{T}\\) moves slowly and \\(B\\) grows as staff learn the test.',
            ],
            why: [
              'random error is random by definition',
              'bias is systematic by definition',
              'the error term has vanished, the bias term has not',
              'this is the whole law in one line',
            ],
            answer: 'A rising cohort average is consistent with rising true attainment and with rising bias, and the score alone cannot tell you which.',
          },
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The practical test',
          text: 'If a measure goes up on your high-stakes assessment but not on a low-stakes one nobody prepares for, you are looking at B, not T. This is exactly the comparison that exposed inflated state-test gains in the United States: NAEP, which carries no consequences for anyone, did not move with them.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'The case against the laws',
      blocks: [
        {
          t: 'p',
          text: 'The laws are quoted far more often than they are tested, and quoting them is sometimes a way of avoiding accountability rather than improving it. The honest objections are worth holding.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'It is not a law', body: 'Neither statement has a specified mechanism, a magnitude or a condition under which it fails. It is a well-supported tendency wearing the clothes of a physical law.', tag: 'status' },
            { title: 'Unmeasured systems are not fair systems', body: 'Before test-based accountability, failure was invisible and concentrated on the least powerful pupils. Campbell\u2019s law is an argument for better measurement, not for none.', tag: 'important' },
            { title: 'Some gains were real', body: 'Not every rise under an accountability regime was inflation. Separating the two requires an independent low-stakes measure, which is a research problem, not a slogan.', tag: 'nuance' },
            { title: 'It is used selectively', body: 'The law is invoked loudly against measures people dislike and quietly forgotten for measures they like. A school leader citing Campbell against exam data should also cite it against their own learning-walk tallies.', tag: 'honesty' },
          ],
        },
        {
          t: 'quote',
          text: 'Achievement tests may well be valuable indicators of general school achievement under conditions of normal teaching aimed at general competence. But when test scores become the goal of the teaching process, they both lose their value as indicators of educational status and distort the educational process in undesirable ways.',
          by: 'Donald T. Campbell (1979), as widely reproduced; the paper is Evaluation and Program Planning 2(1), 67–90',
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to do about it in your own classroom',
      blocks: [
        {
          t: 'p',
          text: 'You cannot abolish the measures above you. You can refuse to recreate the pathology inside your own room, which is where most of the damage to individual pupils is actually done.',
        },
        {
          t: 'dodont',
          do: [
            'Keep a low-stakes check that nobody revises for, and compare it with your high-stakes data. The gap is your bias estimate.',
            'Use several measures that are hard to game in the same direction at once: a written test, an unseen application, a verbal explanation.',
            'Rotate the format. A target that cannot be anticipated cannot be substituted for.',
            'Tell pupils the purpose of each assessment: this one tells me what to teach next, this one goes on your report.',
            'Hold the construct in the room. Say aloud what the number is standing in for, every time you share it.',
          ],
          dont: [
            'Rank a class on a single composite and leave the ranking up.',
            'Set a threshold target ("everyone to a grade 5") that quietly reassigns your attention to the pupils near the line.',
            'Judge a colleague on a figure you would not accept being judged on yourself.',
            'Treat a rise in your own data as proof the teaching improved, without an independent check.',
            'Report a measure you have been coaching for as if it were untouched.',
          ],
        },
        {
          t: 'example',
          title: 'The same data, read two ways',
          lines: [
            { label: 'Measure', text: 'Year 9 end-of-unit test average rose from 54% to 71% after a term of weekly practice papers.' },
            { label: 'The optimistic read', text: 'Teaching improved by 17 points.' },
            { label: 'The Campbell read', text: 'Some of that is learning and some is familiarity with this paper\u2019s format, this paper\u2019s command words and this paper\u2019s marking. The two are added together and the score cannot separate them.' },
            { label: 'The test', text: 'Give an unannounced transfer task on the same content in an unfamiliar format. If it moved too, the gain was real. If it did not, you have measured your own coaching.' },
            { label: 'What you do next', text: 'Either way you now know something. The point of the law is not despair; it is that a single number is never the end of the enquiry.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Can I name the construct this number stands for, out loud, in one sentence?',
            'What would someone do to raise this number without raising the construct?',
            'Is that thing cheaper than actually teaching it? If yes, expect it.',
            'Do I have one measure nobody prepares for?',
            'Who loses attention if I chase this target — and have I checked on them this term?',
          ],
        },
      ],
    },
  ],
  sources: [
    'Goodhart, C. A. E. (1975). Problems of monetary management: the U.K. experience. Reserve Bank of Australia conference paper.',
    'Campbell, D. T. (1979). Assessing the impact of planned social change. Evaluation and Program Planning, 2(1), 67–90.',
    'Strathern, M. (1997). Improving ratings: audit in the British University system. European Review, 5(3), 305–321.',
    'Jacob, B. A., & Levitt, S. D. (2003). Rotten apples: an investigation of the prevalence and predictors of teacher cheating. Quarterly Journal of Economics, 118(3), 843–877. Read in full for this page.',
    'Georgia Bureau of Investigation (2011). Special investigation into the Atlanta Public Schools, July 2011; and the Fulton County Superior Court verdict of 1 April 2015.',
  ],
  related: ['teaching/assessment/validity-and-reliability', 'teaching/concepts/accountability', 'teaching/theories/dunning-kruger'],
}

export default guide
