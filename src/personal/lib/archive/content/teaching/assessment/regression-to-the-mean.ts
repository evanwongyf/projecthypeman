import type { Guide } from '../../../guide'
import { RTM } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'Choose the twenty lowest scorers in a year group, give them an intervention, test them again, and they will have improved. They would have improved if you had done nothing. Regression to the mean is the most reliable source of false positives in education, it operates on every programme that targets a group because of its results, and it is not a bias or a confound you can argue about: it is arithmetic, and its size can be calculated in advance.',
  nutshell: [
    'Any group picked because it scored extremely will score closer to average next time, with **no change in the underlying ability**.',
    'It happens because measurements contain error, and the extreme group contains everyone who had a bad day.',
    'The bigger the starting deviation, the bigger the apparent improvement — which is why "the weakest gain most" is almost always this.',
    'Taking "after minus before" as the outcome does not fix it. It reverses the imbalance instead.',
    'The only general defence is a **control group selected the same way**.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: RTM.definition },
        { t: 'p', text: RTM.galton },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Why Galton\u2019s symmetry proves it is statistical',
          text:
            'Tall mid-parents have shorter children, and tall children have shorter mid-parents. If the pull toward the mean were a biological force it could not run in both directions at once. It runs in both directions because both measurements contain error, and an extreme value of either is partly error.',
        },
        { t: 'p', text: RTM.twoLines },
      ],
    },
    {
      id: 'see-it',
      title: 'See it happen',
      blocks: [
        { t: 'social-lab', viz: 'rtm-scatter' },
        {
          t: 'p',
            text:
            'Two things control the size of the artefact and both are in the simulation. The less reliable the test, the more of an extreme score is error, and the further it travels back. The more extreme the selection, the further it has to travel. A noisy classroom assessment with the bottom 10% selected produces an enormous apparent gain from nothing at all.',
        },
        { t: 'social-lab', viz: 'rtm-bands' },
        { t: 'p', text: RTM.hypertension.overall },
      ],
    },
    {
      id: 'where-it-bites',
      title: 'Where it bites in a school',
      blocks: [
        { t: 'cards', cols: 2, items: RTM.education.map((e) => ({ title: e.case, body: e.body })) },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Praise, criticism and the flying instructors',
          text:
            'The classic case: an instructor notices that praising a good landing is followed by a worse one and criticising a bad landing by a better one, and concludes that criticism works. An unusually good landing is partly luck, so the next is worse; an unusually bad one is partly bad luck, so the next is better. The instructor is observing regression and inferring a law of motivation from it.',
        },
        { t: 'p', text: RTM.prisoners },
      ],
    },
    {
      id: 'the-non-fix',
      title: 'The fix that is not one',
      blocks: [
        { t: 'p', text: RTM.baseline },
        {
          t: 'math',
          tex: '\\mathbb{E}[X_2 \\mid X_1 = x] = \\mu + r\\,(x - \\mu)',
          caption: 'The expected second measurement given an extreme first one. The predicted score is pulled toward the mean by a factor equal to the correlation between the two measurements.',
          plain: 'the expected second score equals the mean, plus the reliability times the distance of the first score from the mean',
          where: [
            { sym: 'x', def: 'the observed first measurement' },
            { sym: 'mu', def: 'the population mean of the measurement' },
            { sym: 'r', def: 'the correlation between the two measurements — for one test given twice, its reliability' },
          ],
          worked: {
            title: 'A group scoring 40 on a test with mean 60, SD 15, reliability .7',
            steps: [
              'The group is 20 marks below the mean, which is 1.33 standard deviations.',
              'Expected second score = 60 + 0.7 x (40 - 60) = 60 - 14 = 46.',
              'So the expected gain, with no intervention of any kind, is 6 marks.',
            ],
            why: [
              'Expressing the deviation in standard deviations makes the arithmetic comparable across tests.',
              'The regression coefficient is the reliability, so 30% of the deviation is expected to disappear.',
              'Before running any programme on this group you now know what to beat: an intervention that produces a 6-mark gain has produced nothing.',
            ],
            answer: '46 — a 6-mark "improvement" that is entirely an artefact of having selected on the first test.',
          },
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'This is the useful move',
          text:
            'Regression to the mean is quantifiable in advance from two numbers you usually have: the reliability of the test and how far the selected group sits from the mean. Calculate the expected artefact before the intervention starts. If it is as large as the effect you hope for, the design cannot answer the question and should be changed rather than run.',
        },
      ],
    },
    {
      id: 'defences',
      title: 'What actually works',
      blocks: [
        { t: 'steps', items: RTM.defences.map((d) => ({ title: d.move, body: d.body })) },
        {
          t: 'example',
          title: 'A reading intervention, designed two ways',
          lines: [
            { label: 'The usual design', text: 'Identify the 24 weakest readers on the autumn screen. Twelve weeks of intervention. Re-screen in spring. Report the gain.' },
            { label: 'What it will show', text: 'A gain, of a size predictable from the screen\u2019s reliability. The programme cannot fail this design.' },
            { label: 'Minimal improvement', text: 'Identify 48, assign 24 at random to the intervention and 24 to business as usual. Both groups regress equally; the difference between them is the effect.' },
            { label: 'If randomisation is impossible', text: 'Screen twice. Use the first screen to identify, the second as the baseline. The regression has already happened before the programme begins.' },
            { label: 'What to report either way', text: 'The expected regression, calculated in advance, alongside the observed gain. A gain of 6 against an expected 6 is a result, and it is the result that nothing happened.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Was this group chosen because of a score?',
            'How reliable is that score, really?',
            'How far from the mean did the group sit?',
            'What gain would I expect with no intervention at all?',
            'Is there a comparison group selected by the same criterion?',
            'Am I using change scores to adjust for a baseline difference? (If so, stop.)',
          ],
        },
      ],
    },
    {
      id: 'attenuation',
      title: 'The other half of the effect',
      blocks: [
        { t: 'p', text: RTM.attenuation },
        {
          t: 'p',
          text:
            'The same mechanism that inflates apparent gains **deflates** apparent relationships. If you group pupils by a single noisy measure and then look at how that measure relates to an outcome, the gradient you see is shallower than the true one. This is why a correlation computed from one test understates the association, and why averaging several measurements strengthens it — the relationship was always there, and the error was hiding it.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...RTM.caveats] },
        {
          t: 'p',
          text:
            'One clarification that saves a lot of confused argument. Regression to the mean is not a claim that interventions do not work, and it is not an alternative hypothesis competing with a real effect. It is a quantity that is present in addition to whatever else is happening. The question is never whether it or the intervention explains the gain; it is how much of the gain it accounts for, and that is a calculation rather than a debate.',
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
            'Anyone you picked for scoring badly will score better next time whatever you do — so work out how much better before you start, and compare them against a group you picked the same way.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/assessment/validity-and-reliability', note: 'Where the error comes from' },
            { path: 'teaching/concepts/reading-research', note: 'Reading an evaluation sceptically' },
            { path: 'teaching/theories/goodharts-law', note: 'The other way measurement misleads' },
            { path: 'teaching/assessment/grading', note: 'What progress figures can and cannot show' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Bland, M. Regression towards the mean, or why was Terminator III such a disappointment? Talk presented to the Commission for Health Improvement, January 2004, University of York. — read in full; the source of the Galton, hypertension, pulse and ex-prisoner figures above.',
    'Galton, F. (1886). Regression towards mediocrity in hereditary stature. Journal of the Anthropological Institute, 15, 246-263. — NOT obtained; as reported by Bland.',
    'Reader, R., et al. (1980). The Australian therapeutic trial in mild hypertension. The Lancet, 1, 1261-1267. — NOT obtained; the placebo-group figures are as Bland reports them.',
    'Vickers, A. J., & Altman, D. G. (2001). Analysing controlled trials with baseline and follow up measurements. BMJ, 323, 1123-1124. — the change-score point.',
    'Bland, J. M., & Altman, D. G. (1994). Regression towards the mean. BMJ, 308, 1499. — the short statement of the problem.',
  ],
  related: [
    'teaching/concepts/reading-research',
    'teaching/theories/goodharts-law',
  ],
}

export default guide
