import type { Guide } from '../../../guide'
import { THREAT } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'Stereotype threat is one of the most consequential ideas psychology has given education: tell a group that people like them do badly at this, make that salient at the moment of testing, and they do worse. It inspired a generation of brief interventions and a reinterpretation of achievement gaps. It is also one of the clearest cases in the field of a literature whose evidence shrinks as the samples grow. Flore and Wicherts meta-analysed fifteen years of work on girls in mathematics and science. The headline estimate is small; after correcting for publication bias it is not distinguishable from zero; and the p-curve still says something is there.',
  nutshell: [
    'The claim: making a negative stereotype salient depresses performance on the stereotyped task.',
    'Across 47 effect sizes and 3,760 girls, the estimate is **g = −0.22**.',
    'Trim and fill reduces that to **g = −0.07**, no longer significant. In large samples alone, **g = −0.13, p = .10**.',
    'Three separate bias tests all indicate funnel asymmetry; the p-curve nonetheless indicates a real effect behind it.',
    'The defensible position is: small, variable, condition-dependent, and much smaller than the interventions built on it assumed.',
  ],
  sections: [
    {
      id: 'the-claim',
      title: 'The claim',
      blocks: [
        { t: 'p', text: THREAT.definition },
        {
          t: 'terms',
          items: [
            { term: 'Threat salience', def: 'The manipulation: a sentence before the test saying it measures ability, or asking for gender, or naming the stereotype. Usually seconds long.' },
            { term: 'Domain identification', def: 'The proposed moderator: threat should bite hardest on people who care about doing well in the domain.' },
            { term: 'Stereotype endorsement', def: 'Whether the person believes the stereotype. The theory holds this is not required — awareness is enough.' },
            { term: 'Working memory account', def: 'The dominant mechanism: threat consumes working memory with monitoring and intrusive thought, leaving less for the task.' },
          ],
        },
      ],
    },
    {
      id: 'the-meta',
      title: 'The meta-analysis',
      lead: 'Flore & Wicherts (2015): 15 years of work with children and adolescents as test-takers.',
      blocks: [
        {
          t: 'table',
          caption: 'Flore & Wicherts (2015), Journal of School Psychology 53, 25-44.',
          head: ['Quantity', 'Value'],
          rows: [
            ['Scope', THREAT.meta.scope],
            ['Overall estimate', THREAT.meta.overall],
            ['Heterogeneity', THREAT.meta.heterogeneity],
            ['Moderators', THREAT.meta.moderators],
            ['Samples under N = 100', '39 of 47'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Read the credibility interval, not the point estimate',
          text:
            'The 95% credibility interval runs from \u22120.85 to +0.41. That is the range within which 95% of true effect sizes are expected to fall, and it comfortably contains large effects in both directions. The honest statement is not "the effect is 0.22" but "the effect varies a great deal across settings and we cannot predict which setting you are in".',
        },
      ],
    },
    {
      id: 'publication-bias',
      title: 'What happens when you correct for publication bias',
      blocks: [
        { t: 'social-lab', viz: 'threat-funnel' },
        {
          t: 'table',
          caption: 'Flore & Wicherts (2015), section 3.4. Six separate assessments.',
          head: ['Test', 'Result'],
          rows: THREAT.bias.map((b) => [b.test, b.result]),
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The p-curve cuts the other way',
          text:
            'Five of the six tests say the literature is biased. The p-curve says the significant results are right-skewed, \u03c7\u00b2(30) = 62.87, p < .001, which indicates an effect is present and is not purely the product of p-hacking. Both conclusions are in the same paper and neither cancels the other: there is probably something real, and the published estimate of its size is probably too big.',
        },
        { t: 'p', text: THREAT.authorsConclusion },
      ],
    },
    {
      id: 'why-it-matters',
      title: 'Why a small effect can still matter',
      blocks: [
        { t: 'p', text: THREAT.whyItMatters },
        {
          t: 'math',
          tex: 'd = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{pooled}}',
          caption: 'Cohen\u2019s d, the standardised mean difference. Hedges\u2019s g is the same quantity with a small-sample correction applied.',
          plain: 'd equals the difference between the two group means, divided by the pooled standard deviation',
          where: [
            { sym: 'x bar 1', def: 'mean of the threatened group' },
            { sym: 'x bar 2', def: 'mean of the control group' },
            { sym: 's pooled', def: 'standard deviation pooled across both groups' },
          ],
          worked: {
            title: 'What g = 0.22 means on a test with mean 60 and SD 15',
            steps: [
              'The difference in means is 0.22 x 15 = 3.3 marks.',
              'So the threatened group averages about 56.7 against 60.',
              'The distributions overlap by roughly 91%.',
            ],
            why: [
              'An effect size is a difference expressed in standard deviations, so multiplying by the SD returns it to marks.',
              'The manipulation is a sentence; the cost is three marks on a test out of a hundred.',
              'At this size the two groups are almost entirely the same distribution, which is why no teacher could detect it in a class and why it can still shift a national statistic.',
            ],
            answer: 'About 3 marks out of 100 — undetectable in a classroom, potentially visible in a population.',
          },
        },
      ],
    },
    {
      id: 'application',
      title: 'What follows for practice',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Keep the cheap, harmless measures: do not collect gender or ethnicity at the **start** of a test paper, do not frame assessments as diagnostic of ability.',
            'Frame hard tests as hard for everyone and as measuring what has been taught.',
            'Treat the identity-salience findings as low-cost hygiene rather than as an intervention with a known effect size.',
            'Be clear about what the evidence is for: brief laboratory manipulations immediately before a test.',
          ],
          dont: [
            'Do not build a programme on an effect whose bias-corrected estimate is \u22120.07.',
            'Do not present stereotype threat to pupils as an explanation of their own results. Telling a class they are vulnerable to a threat makes the stereotype salient, which is the manipulation.',
            'Do not use it to account for an attainment gap. The effect is far too small and too variable to carry that weight.',
            'Do not claim it has been refuted either. The p-curve finding is real and the authors do not conclude the effect is zero.',
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Mentioning it helps"',
          text:
            'Some interventions teach pupils about stereotype threat on the theory that naming the mechanism defuses it. Whatever the merits, note the structure: the intervention consists of making the stereotype salient. If the original effect is real, the intervention is also the manipulation, and the evidence that the net result is positive is thinner than the evidence for the effect itself.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...THREAT.caveats] },
        {
          t: 'p',
          text:
            'It is worth saying what the critique is not. Nobody serious disputes that stereotypes exist, that children are aware of them, or that they affect choices, confidence and subject uptake over years. The contested claim is much narrower: that a brief reminder measurably depresses performance on a test taken minutes later. That narrow claim is what the meta-analysis addresses, and it is the claim that has shrunk.',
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
            'Reminding someone of a stereotype just before a test probably costs them a mark or two — small enough that you will never see it in a classroom, real enough to be worth not doing, and far too small to explain any gap you are actually looking at.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/pygmalion-effect', note: 'A neighbouring literature with the same shape' },
            { path: 'teaching/case-studies/growth-mindset-replication', note: 'What happens to brief interventions at scale' },
            { path: 'teaching/theories/cognitive-load', note: 'The working-memory mechanism proposed' },
            { path: 'teaching/concepts/equity-and-meritocracy', note: 'Where the gap arguments belong' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Flore, P. C., & Wicherts, J. M. (2015). Does stereotype threat influence performance of girls in stereotyped domains? A meta-analysis. Journal of School Psychology, 53, 25-44. — read in full; every figure on this page is printed in it.',
    'Steele, C. M., & Aronson, J. (1995). Stereotype threat and the intellectual test performance of African Americans. JPSP, 69, 797-811. — NOT obtained.',
    'Nguyen, H.-H. D., & Ryan, A. M. (2008). Does stereotype threat affect test performance of minorities and women? Journal of Applied Psychology, 93, 1314-1334. — a consistent earlier meta-analysis, cited by Flore & Wicherts.',
    'Hedges, L. V., & Nowell, A. (1995). Sex differences in mental test scores, variability, and numbers of high-scoring individuals. Science, 269, 41-45. — the d = 0.16 comparison figure.',
  ],
  related: [
    'teaching/concepts/pygmalion-effect',
    'teaching/case-studies/growth-mindset-replication',
    'teaching/concepts/equity-and-meritocracy',
  ],
}

export default guide
