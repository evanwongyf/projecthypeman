import type { Guide } from '../../../../guide'
import { LAG } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'That spacing beats cramming has been known since Ebbinghaus. The useful question is a different one: spaced by *how much*? For most of a century the answer was "more", which is no help to anyone planning a scheme of work. In 2008 Cepeda, Vul, Rohrer, Wixted and Pashler put 1,354 people through 26 combinations of study gap and test delay, fitted a surface to the result, and produced the first answer a teacher can actually use — and it is not the answer most people expect.',
  nutshell: [
    'There is an optimal gap between two study sessions, and it depends entirely on **how long you need to remember the thing**.',
    'As a rough rule: the gap should be about **10 to 20%** of the time until the test.',
    'At the optimum, recall rose **64%** over no gap at all (d = 1.1).',
    'A gap that is too long is much less costly than one that is too short: the optimum is a ridge, not a spike.',
    'This came from 32 trivia facts and exactly two study sessions. Extending it to a syllabus is an extrapolation.',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'The study',
      blocks: [
        { t: 'p', text: LAG.design },
        {
          t: 'table',
          caption: 'The headline numbers, Cepeda et al. (2008), p.1097-1099.',
          head: ['Quantity', 'Value'],
          rows: [
            ['Participants', '1,354'],
            ['Items', '32 obscure but true trivia facts, one-word answers'],
            ['Gap \u00d7 retention-interval cells', '26'],
            ['Learning criterion', 'one perfect recall of every item'],
            ['Questions to reach criterion', '61 to 96'],
            ['Best recall gain over a zero gap', '64% (d = 1.1)'],
            ['Best recognition gain over a zero gap', '26% (d = 1.5)'],
            ['Variance explained by the fitted surface', 'R\u00b2 = .98'],
          ],
        },
        { t: 'p', text: LAG.headline },
        { t: 'list', items: [...LAG.stats] },
      ],
    },
    {
      id: 'the-ridgeline',
      title: 'The ridgeline',
      lead: 'The result the paper is named for.',
      blocks: [
        { t: 'mind-lab', viz: 'lag-surface' },
        {
          t: 'math',
          tex: 'recall = A\\,(bt+1)^{-R}, \\quad A = p + (1-p)\\,e^{-ag}, \\quad R = 1 + c\\,[\\ln(g+1) - d]^{2}',
          caption: 'The fitted retention surface, Cepeda et al. (2008), p.1099. A power forgetting function whose starting height A rises with the study gap and whose forgetting rate R is lowest at one particular gap. Fitted parameters: b = 0.011, p = 0.76, a = 0.017, c = 0.092, d = 3.453. R\u00b2 = .98.',
          plain: 'recall is A times (b t plus 1) to the power minus R, where A is p plus (1 minus p) times e to the minus a g, and R is 1 plus c times the square of (the natural log of g plus 1, minus d)',
          where: [
            { sym: 't', def: 'retention interval: days from the second study session to the test' },
            { sym: 'g', def: 'gap: days between the first and second study sessions' },
            { sym: 'A', def: 'amplitude, the height the forgetting curve starts from. It rises with the gap, with diminishing returns, from a floor of p = 0.76 toward 1' },
            { sym: 'R', def: 'the rate of forgetting. Quadratic in the log of the gap, so it is smallest at one gap and larger on either side. This term is what creates the optimum' },
            { sym: 'b', def: 'time scaling, fitted at 0.011' },
            { sym: 'p', def: 'the floor of the amplitude, fitted at 0.76' },
            { sym: 'a', def: 'how fast the amplitude approaches that floor, fitted at 0.017' },
            { sym: 'c', def: 'how sharply the forgetting rate rises away from its minimum, fitted at 0.092' },
            { sym: 'd', def: 'the log-gap at which forgetting is slowest, fitted at 3.453' },
          ],
          worked: {
            title: 'Where does the forgetting rate bottom out?',
            steps: [
              'R is smallest when the squared bracket is zero.',
              'That needs ln(g + 1) = d = 3.453.',
              'So g + 1 = e^3.453 = 31.6, giving g = 30.6 days.',
              'But the amplitude term A keeps rising with g, so the two pull in different directions.',
            ],
            why: [
              'The quadratic has its minimum where its bracket vanishes; everything else in R is a constant.',
              'd is fitted directly in log-gap units, so exponentiating recovers the gap in days.',
              'About a month is the gap at which material is forgotten most slowly, independent of when the test is.',
              'For a short retention interval the curve has barely begun to fall, so the higher starting point of a shorter gap wins; for a long one the slower decay dominates. That trade is the ridgeline.',
            ],
            answer: 'About 31 days minimises the forgetting rate. The overall optimum sits below that for short test delays and approaches it for long ones.',
          },
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The authors\u2019 own caution about this function',
          text: LAG.caveats[0],
        },
      ],
    },
    {
      id: 'the-rule',
      title: 'The usable rule',
      blocks: [
        { t: 'mind-lab', viz: 'lag-ratio' },
        {
          t: 'table',
          caption: 'Interpolated optima from cubic splines, Cepeda et al. (2008), p.1099.',
          head: ['Need to remember for', 'Best gap (recall)', 'As % of delay', 'Best gap (recognition)', 'Gain over no gap'],
          rows: LAG.optima.map((o) => [`${o.ri} days`, `${o.recallGap} days`, `${o.recallPct}%`, `${o.recogGap} days`, `+${o.gain}%`]),
        },
        { t: 'p', text: LAG.abstractRatio },
        { t: 'quote', text: LAG.quote, by: 'Cepeda et al. (2008)' },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Which way to err',
          text:
            'Too long is safer than too short. The surface falls away gently on the long side and steeply on the short side, so if you are unsure, wait longer. A gap of zero — restudying in the same sitting — is the worst option on every retention interval tested.',
        },
      ],
    },
    {
      id: 'application',
      title: 'Applying it to a course',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Decide the retention target first', body: 'Not "when is the next assessment" but "when does this need to still be there". For GCSE content taught in Year 10, that is eighteen months, not six weeks.' },
            { title: 'Take 10 to 20% of it', body: 'Six weeks to a unit test: revisit after about a week. Eighteen months to a terminal exam: revisit after about two months. Those are not the same decision and most schemes of work treat them as one.' },
            { title: 'Put the revisit in the plan, not in revision', body: 'The gap only exists if the second encounter is scheduled. A revisit that happens three weeks before the exam is a zero-gap condition relative to an eighteen-month target.' },
            { title: 'Make the second encounter retrieval, not rereading', body: 'The study used restudy to criterion. Retrieval practice at the same gap is reliably better, and the two effects combine.' },
            { title: 'Accept that it will feel worse', body: 'At the optimal gap, performance at the start of the second session is poor, because material has been genuinely forgotten. Both teacher and pupil read that as a failure of the first lesson. It is the mechanism.' },
          ],
        },
        {
          t: 'example',
          title: 'Two schemes of work for the same unit',
          lines: [
            { label: 'Massed', text: 'Six lessons on bonding in a fortnight, test in week three. Gap between first and second encounter: 1 day. Retention target: 1 year.' },
            { label: 'Predicted', text: 'A gap of 1 day against a 350-day target is about 0.3% of the retention interval — the far short end of the surface, where it performs worst.' },
            { label: 'Spaced', text: 'Four lessons in a fortnight, two more five weeks later, test in week eight, revisit again in the summer term. Gap: about 35 days.' },
            { label: 'Predicted', text: 'About 10% of a 350-day target, which is within the flat part of the ridge. The paper\u2019s 350-day row suggests roughly a 77% advantage over the zero-gap case.' },
            { label: 'The honest caveat', text: 'That prediction extrapolates two study sessions of trivia facts to six lessons of connected chemistry. The direction is safe; the percentage is not.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: LAG.caveats.slice(1) },
        {
          t: 'p',
          text:
            'The most important restriction is the one about session count. Everything above describes the gap between a first and a second encounter. A course has eight or twenty encounters, and the research on expanding versus equal-interval schedules — which is the question that actually arises once there are more than two — is much less settled. Successive relearning, which combines spacing with retrieval to criterion across several sessions, is the nearest thing to an answer for the multi-session case.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Not an argument for any particular app',
          text:
            'Spaced-repetition software implements a per-item schedule derived from this family of results. The evidence base is for the gap, not for the software, and the surface here was fitted to isolated facts, which is the material such software handles best and the material a syllabus least resembles.',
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
            'Ask how long it has to last, wait about a tenth of that, then teach it again — and if you are not sure, wait longer rather than shorter.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/spaced-practice', note: 'The parent effect' },
            { path: 'teaching/techniques/learning-strategies/successive-relearning', note: 'What to do when there are more than two sessions' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'What the second encounter should consist of' },
            { path: 'teaching/theories/desirable-difficulties', note: 'Why the optimum feels wrong while you are in it' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: a temporal ridgeline of optimal retention. Psychological Science, 19(11), 1095-1102. — read in full; every number and formula on this page is printed in it.',
    'Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin, 132, 354-380. — the meta-analysis behind the design.',
    'Rawson, K. A., & Dunlosky, J. (2011). Optimizing schedules of retrieval practice for durable and efficient learning. JEP:General, 140, 283-302. — the multi-session case.',
  ],
  related: [
    'teaching/techniques/learning-strategies/spaced-practice',
    'teaching/techniques/learning-strategies/successive-relearning',
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/theories/desirable-difficulties',
  ],
}

export default guide
