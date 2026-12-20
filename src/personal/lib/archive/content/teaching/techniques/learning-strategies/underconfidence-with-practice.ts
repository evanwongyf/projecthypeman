import type { Guide } from '../../../../guide'
import { UWP } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Everything a teacher is told about metacognition points one way: learners think they know more than they do. For the first pass through material, that is right. From the second pass on, it reverses. Koriat, Sheffer and Ma\u2019ayan showed that with repeated study of the same material, learners become systematically *under*confident — and the gap widens with every cycle. An underconfident learner does not stop too early. They keep grinding at material they have already mastered, which is its own kind of waste.',
  nutshell: [
    'First study cycle: slightly **over**confident. Second cycle onwards: markedly **under**confident, and getting worse.',
    'In the main experiment, predictions went 58 \u2192 65 while recall went 53 \u2192 75.',
    'The cause is that learners underweight how many times they have seen something — an extrinsic cue.',
    'At the same time their **ranking** of which items they know gets better. Calibration and resolution move in opposite directions.',
    'It survives feedback, pacing, incentives, item type and the form of the judgement.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: UWP.definition },
        { t: 'p', text: UWP.illustration },
        { t: 'mind-lab', viz: 'uwp-curves' },
        {
          t: 'table',
          caption: "Koriat, Sheffer & Ma'ayan (2002). Judgement minus recall, in percentage points, by study-time condition.",
          head: ['Condition', 'Presentation 1', 'Presentation 2'],
          rows: UWP.bias.map((b) => [b.cond, `${b.p1 > 0 ? '+' : ''}${b.p1}`, String(b.p2)]),
        },
        { t: 'p', text: UWP.related },
      ],
    },
    {
      id: 'robust',
      title: 'What it survives',
      blocks: [
        { t: 'checklist', items: [...UWP.robust] },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Feedback does not fix it',
          text:
            'That is the finding that rules out the obvious explanations. Learners who are told after every item whether they were right still underpredict on the next cycle. They have the information needed to correct the judgement and do not use it, which is what makes this a cue-weighting problem rather than an information problem.',
        },
      ],
    },
    {
      id: 'why',
      title: 'Why it happens',
      blocks: [
        { t: 'p', text: UWP.theory },
        {
          t: 'terms',
          items: [
            { term: 'Intrinsic cues', def: 'Properties of the item itself — how hard this word pair looks, how abstract this idea is. Used heavily, and reasonably.' },
            { term: 'Extrinsic cues', def: 'Conditions of learning — how long you studied, **how many times you have seen it**. Systematically underweighted. This is the one that is changing across cycles.' },
            { term: 'Mnemonic cues', def: 'The subjective feeling of the item coming to mind: fluency, ease, the sense of knowing. Weighted more heavily as practice proceeds.' },
            { term: 'Calibration', def: 'Whether the average judgement matches average performance. Gets **worse** with practice.' },
            { term: 'Resolution', def: 'Whether the ranking of judgements matches the ranking of performance. Gets **better** with practice.' },
          ],
        },
        { t: 'p', text: UWP.dissociation },
        {
          t: 'callout',
          tone: 'note',
          title: 'The dissociation is the useful part',
          text:
            'It means a learner\u2019s judgement about *which* topics are weakest is worth taking seriously even when their judgement about *how much* they know is not. Ask them to rank, not to rate.',
        },
      ],
    },
    {
      id: 'application',
      title: 'What it changes in a classroom',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Confidence surveys are two different instruments', body: 'Before a topic is revisited, a confidence rating overstates knowledge. After several cycles, it understates it. The same question gives opposite errors at different points in a unit, which makes tracking "confidence over time" close to meaningless.' },
            { title: 'Over-revision is a real failure mode', body: 'The standard worry is pupils stopping too early. For well-rehearsed material the opposite happens: they keep going on the topics they have actually secured, because it does not feel secure.' },
            { title: 'Ranking beats rating', body: 'Resolution improves with practice. "Put these six topics in order of how well you know them" is a better instrument than "rate each out of five", and gets better the more they have revised.' },
            { title: 'Show them the data', body: 'A learner who predicts 60% and scores 75% has evidence they are under-reading their own learning. This is one of the few metacognitive facts that can be demonstrated to a class in ten minutes.' },
          ],
        },
        {
          t: 'steps',
          items: [
            { title: 'Record the prediction before the test', body: 'One number, written down, before the paper is turned over. Without it there is nothing to compare against and no calibration feedback is possible.' },
            { title: 'Compare prediction with score, every time', body: 'The comparison, repeated, is the intervention. Each individual instance tells a pupil little; the pattern across six tests tells them which way they err.' },
            { title: 'Ask for order, not amount', body: 'For deciding what to revise next, a ranking exploits the resolution that practice improves and sidesteps the calibration it degrades.' },
            { title: 'Name over-revision explicitly', body: 'Tell pupils that material which still feels shaky after several passes is often secure, and that the feeling lags the learning. Otherwise they will read your advice to trust the data as a demand to work harder on it.' },
            { title: 'Do not use confidence to allocate your own teaching time', body: 'If the class has revisited a topic three times, their confidence in it is biased downwards. Use the test scores.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...UWP.caveats] },
        {
          t: 'p',
          text:
            'The alternative account deserves more weight than a caveat list gives it. Hanczakowski and colleagues argue that part of what looks like underconfidence is additional learning happening between the judgement and the test — the learner really does know more at test than when they predicted, so the "bias" is partly real improvement that the judgement could not have anticipated. If that is right, the practical advice changes: the message is not "your feelings are miscalibrated" but "you will know more by the test than you do now", which is a different and more encouraging thing to tell a class.',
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
            'The first time through, they think they know it and they do not. By the third time through, they think they still do not and they do — so trust their ranking of what is weakest, and not their estimate of how much they know.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/foresight-bias', note: 'The first-cycle error, in detail' },
            { path: 'teaching/techniques/learning-strategies/metacognition', note: 'Monitoring and control' },
            { path: 'teaching/theories/dunning-kruger', note: 'A different, and much weaker, claim about self-estimates' },
            { path: 'teaching/techniques/learning-strategies/successive-relearning', note: 'Repeated cycles, done deliberately' },
          ],
        },
      ],
    },
  ],
  sources: [
    "Koriat, A., Sheffer, L., & Ma'ayan, H. (2002). Comparing objective and subjective learning curves: judgments of learning exhibit increased underconfidence with practice. JEP:General, 131(2), 147-162. — read in full; every number above is printed in it.",
    'Koriat, A. (1997). Monitoring one\u2019s own knowledge during study: a cue-utilization approach to judgments of learning. JEP:General, 126, 349-370. — the cue-utilisation model and the gamma figures.',
    'Hanczakowski, M., Zawadzka, K., Pasek, T., & Higham, P. A. (2013). Calibration of metacognitive judgments: insights from the underconfidence-with-practice effect. Journal of Memory and Language, 69, 429-444. — the alternative account.',
  ],
  related: [
    'teaching/techniques/learning-strategies/foresight-bias',
    'teaching/techniques/learning-strategies/metacognition',
    'teaching/theories/dunning-kruger',
    'teaching/techniques/learning-strategies/successive-relearning',
  ],
}

export default guide
