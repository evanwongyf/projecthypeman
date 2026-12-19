import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Should you tell a pupil the answer straight away or make them wait? The confident answers both exist in print. Behaviourism says immediately — reinforcement works best when it is contiguous. A large laboratory literature says the opposite, and calls the result the delay-retention effect. The honest answer is that across thirty-nine studies of feedback timing and long-term retention, sixteen favour delay, twelve favour immediacy and eleven find nothing — and the most useful finding of all is that once you understand *why* delay sometimes helps, you can get the benefit without delaying anything.',
  nutshell: [
    'There is no settled answer. **16 studies favour delay, 12 favour immediacy, 11 find no difference.**',
    'The split is not random: delay tends to win in laboratory multiple-choice work with a week\u2019s retention interval; immediacy tends to win in applied classroom studies.',
    'Kulik & Kulik (1988): delayed feedback won in **7 of 8** lab multiple-choice studies at 5–7 days; in applied studies they concluded immediate feedback was preferable.',
    'The mechanism is **spacing**, not error correction. Delaying feedback mainly protects answers that were already right.',
    'Therefore: **immediate feedback plus a later revisit works as well as delayed feedback.** The advantage of delay disappeared entirely once a restudy or retest followed the immediate feedback.',
    'The practical question is not "how soon?" but **"will the pupil meet this again?"**',
  ],
  sections: [
    {
      id: 'the-state-of-play',
      title: 'The state of the evidence',
      blocks: [
        { t: 'class-lab', viz: 'timing-tally' },
        {
          t: 'steps',
          items: [
            {
              title: '1950s — learning theory says immediate',
              body: 'Reinforcement is contiguous or it is weak. On this account feedback is a reinforcer, so the shorter the interval between the response and the knowledge of results, the better. Early paired-associate work supported it.',
            },
            {
              title: '1970s — the delay-retention effect',
              body: 'Kulhavy and Anderson (1972) name the opposite finding: on a delayed retention test, learners who had their feedback postponed outperform those who got it at once. Delays in the literature range from a few seconds to four days.',
            },
            {
              title: '1988 — Kulik and Kulik split the difference',
              body: 'Their meta-analysis finds an advantage for delayed feedback in all but one of eight studies using multiple-choice tests with retention intervals of five to seven days. Examining studies that were more applied in nature, they conclude that immediate feedback is preferable. Both halves of this sentence get quoted, separately, by people arguing opposite cases.',
            },
            {
              title: '2007–2010 — the mechanism arrives',
              body: 'Butler, Karpicke and Roediger, and then Smith and Kimball, reframe the question. If delaying feedback is simply a way of spacing a second encounter with the material, then the whole literature is a corner of the spacing literature — and the apparent contradiction is about how the comparison conditions were built.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'A note on sources',
          text: 'Smith & Kimball (2010) was read in full for this page. Kulik & Kulik (1988) and Butler, Karpicke & Roediger (2007) are reported as Smith & Kimball characterise them; neither was obtained in full, and the figures attributed to them here are their figures as relayed, not read off the originals.',
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'What delay is actually doing',
      blocks: [
        { t: 'class-lab', viz: 'timing-spacing' },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The spacing hypothesis',
              body: 'Feedback is a second encounter with the item. Immediate feedback makes that second encounter *massed* against the first; delayed feedback makes it *spaced*. Since spacing is one of the most robust effects in memory, delay should help — and should help for exactly the reasons spacing helps.',
              tag: 'the winning account',
            },
            {
              title: 'The evidence for it',
              body: 'Smith & Kimball found that delaying feedback increased the probability that an initially **correct** response survived to the final test, with minimal effect on error correction or error perseveration. If feedback were only an error-correction mechanism, that pattern should not appear.',
              tag: 'the test',
            },
            {
              title: 'The interference-perseveration account',
              body: 'The rival: immediate feedback leaves the learner\u2019s original wrong answer still active, so it interferes; delay lets the error fade before the correct answer arrives. It also predicts a delay-retention effect, but by a different route, and the correct-response data fit it less well.',
              tag: 'the alternative',
            },
            {
              title: 'The interaction that settles it',
              body: 'With nothing following the feedback, delay helped: t(102) = 5.05, p < .01. Add a delayed restudy after *immediate* feedback and the advantage of delay vanished (t = 0.25, ns); add a delayed retest and it vanished again (t = 0.79, ns). Delay and a later revisit are two ways of buying the same thing.',
              tag: 'the practical finding',
            },
          ],
        },
        {
          t: 'table',
          caption: 'Smith & Kimball (2010), Experiment 1: cued recall of trivia facts, 103 participants, within-subjects.',
          head: ['Comparison', 'Result'],
          rows: [
            ['Delayed vs immediate feedback overall', 'F(1,102) = 16.05, MSE = 0.020, p < .01, partial η² = .136'],
            ['Post-feedback processing', 'F(2,204) = 14.14, p < .01 — restudy beat nothing (F = 10.00, p < .01); a retest beat restudy (F = 4.96, p = .03)'],
            ['Timing × post-feedback processing', 'F(2,204) = 7.80, p < .01'],
            ['Timing × initial study-test lag', 'F(1,102) = 11.10, p < .01 — the effect appeared at the short lag and disappeared at the long one'],
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Why the literature contradicts itself',
      blocks: [
        {
          t: 'list',
          items: [
            '**"Delayed" means different things.** Delays in these studies run from a few seconds to four days. A six-second delay and a four-day delay are not the same manipulation, and neither is the same as "next lesson".',
            '**The comparison condition is doing the work.** If the immediate-feedback group never meets the item again and the delayed group does, the study is measuring spacing and calling it timing.',
            '**Laboratory tasks favour delay.** Multiple-choice recognition of trivia facts, tested a week later, is close to a pure memory task. Classroom learning usually is not.',
            '**Applied settings favour immediacy**, and plausibly for reasons outside memory: a pupil who waits practises the error, loses the thread, or stops caring. Kulik and Kulik say so themselves.',
            '**The lag effect interferes.** In Smith & Kimball the delay-retention effect appeared only at the shorter study-test lag. If the first test is already well spaced from study, delaying feedback adds nothing.',
            '**Almost all of it is retention, not transfer.** The outcome in nearly every study is remembering the item. Whether timing matters for understanding, or for a skill, is largely unstudied.',
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Research shows feedback should be immediate"',
          text: 'And: "research shows feedback should be delayed." Both sentences are quoted from the same meta-analysis, because that meta-analysis says one thing about laboratory multiple-choice studies and the opposite about applied ones. Any blanket claim about feedback timing is quoting half a finding. The defensible claim is about the *mechanism*: a second, spaced encounter with the material is what helps, and the timing of the feedback is only one way to arrange one.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to do with this',
      lead: 'The research does not license a rule about timing. It licenses a rule about revisiting.',
      blocks: [
        {
          t: 'levels',
          items: [
            {
              name: 'A procedure being learned for the first time',
              body: 'Give feedback immediately. A pupil practising a method wrongly for ten minutes is building the wrong thing, and no spacing benefit compensates. This is also the case where the applied studies favour immediacy most clearly.',
              verbs: ['correct', 'interrupt', 'model'],
            },
            {
              name: 'A quiz or low-stakes test of factual material',
              body: 'Either works. Immediate feedback is easier to run and pupils prefer it — so give it immediately, and then put the same items in next week\u2019s starter. That second encounter is what the delay was buying.',
              verbs: ['mark', 'revisit', 'retest'],
            },
            {
              name: 'An extended piece of work',
              body: 'The delay is forced on you by the marking, and that is fine. What is not fine is the delay without the return: feedback that arrives four days later on work the pupil never touches again has had every disadvantage of delay and none of the benefit.',
              verbs: ['respond', 'redraft'],
            },
            {
              name: 'A pupil who is stuck and losing confidence',
              body: 'Immediate, always. The timing literature is about memory; this is about whether they keep going.',
              verbs: ['reassure', 'unblock'],
            },
          ],
        },
        {
          t: 'checklist',
          items: [
            'For each piece of feedback I give this week: when does the pupil meet this material again?',
            'If the answer is "never", fix that before worrying about the timing.',
            'Am I delaying feedback on purpose, or because of my marking load? Only one of those is a decision.',
            'Is the second encounter a *retest* or a *reread*? A retest beat a restudy in Smith & Kimball, and both beat nothing.',
            'Am I letting a pupil practise an error while waiting for me? That cost is not in these studies and is real.',
          ],
        },
        {
          t: 'example',
          title: 'The same quiz, two ways',
          lines: [
            { label: 'The anxious version', text: 'Delay the answers by a day because "research says delayed feedback is better for retention". The pupils spend the lesson uncertain, half of them forget the questions, and nobody revisits the items.' },
            { label: 'The version with the evidence behind it', text: 'Mark it together immediately — pupils like it, errors do not get practised — and put six of the same items into the starter nine days later. You have bought the spacing without paying for the delay.' },
            { label: 'Why they are equivalent', text: 'In Smith & Kimball, adding a later retest after immediate feedback eliminated the advantage of delaying feedback entirely: t(102) = 0.79, ns.' },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/assessment/feedback', note: 'what good feedback contains, as opposed to when it lands' },
            { path: 'teaching/assessment/grades-versus-comments', note: 'the other half of the marking question' },
            { path: 'teaching/techniques/learning-strategies/spaced-practice', note: 'the effect that turns out to be doing the work here' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'why a retest beat a restudy' },
            { path: 'teaching/techniques/learning-strategies/successive-relearning', note: 'the protocol that combines both deliberately' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Smith, T. A., & Kimball, D. R. (2010). Learning from feedback: spacing and the delay-retention effect. Journal of Experimental Psychology: Learning, Memory, and Cognition, 36(1), 80–95. Author manuscript read in full for this page.',
    'Kulik, J. A., & Kulik, C. C. (1988). Timing of feedback and verbal learning. Review of Educational Research, 58(1), 79–97. Reported as characterised by Smith & Kimball; not obtained in full.',
    'Butler, A. C., Karpicke, J. D., & Roediger, H. L. (2007). The effect of type and timing of feedback on learning from multiple-choice tests. Journal of Experimental Psychology: Applied, 13, 273–281. Not obtained in full.',
    'Kulhavy, R. W., & Anderson, R. C. (1972). Delay-retention effect with multiple-choice tests. Journal of Educational Psychology, 63, 505–512.',
    'Bangert-Drowns, R. L., Kulik, C. C., Kulik, J. A., & Morgan, M. (1991). The instructional effect of feedback in test-like events. Review of Educational Research, 61(2), 213–238.',
    'Smith, T. A. (2007). The review of 39 feedback-timing studies reported in Smith & Kimball (2010).',
  ],
  related: [
    'teaching/assessment/feedback',
    'teaching/assessment/grades-versus-comments',
    'teaching/techniques/learning-strategies/spaced-practice',
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/techniques/learning-strategies/successive-relearning',
    'teaching/theories/desirable-difficulties',
  ],
}

export default guide
