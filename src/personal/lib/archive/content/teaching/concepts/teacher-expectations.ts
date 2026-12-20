import type { Guide } from '../../../guide'
import { EXPECTATIONS } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'Strip away the Pygmalion study and a better question remains: when teachers form their own expectations, from real evidence, do those expectations change what pupils achieve? The naturalistic literature says yes, by a little — correlations of about .1 to .2 — and then says three further things that almost nobody repeats. Positive expectations are the more powerful ones. They help low achievers most. And the effects dissipate over time rather than compounding.',
  nutshell: [
    'Naturalistic self-fulfilling prophecy effects are correlations of about **.1 to .2**.',
    'Teacher **overestimates** moved pupils about three times as much as underestimates.',
    'The group most responsive to being overestimated was **low prior achievers**.',
    'All four studies that have tracked expectancy effects over time found **dissipation**, not accumulation.',
    'The lever is therefore a deliberately high expectation, expressed in the task set — not the avoidance of a low one.',
  ],
  sections: [
    {
      id: 'the-size',
      title: 'How big is it, really',
      blocks: [
        { t: 'p', text: EXPECTATIONS.typicalSize },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The confound that will not go away',
          text:
            'In a naturalistic study, a teacher whose expectations predict outcomes may be influencing those outcomes, or may simply be reading their pupils accurately. Separating accuracy from influence is the central methodological problem of this whole field, and no design has solved it cleanly. Every figure on this page sits on top of that problem.',
        },
      ],
    },
    {
      id: 'the-asymmetry',
      title: 'The asymmetry nobody expects',
      lead: 'Madon, Jussim & Eccles (1997): 98 teachers, 1,539 pupils, sixth-grade mathematics.',
      blocks: [
        { t: 'p', text: EXPECTATIONS.madon.design },
        { t: 'social-lab', viz: 'expectancy-asymmetry' },
        {
          t: 'table',
          caption: 'Approximate slopes relating teacher inaccuracy to later mathematics achievement, as reported in Jussim & Harber (2005).',
          head: ['Pupils', 'Teacher underestimates', 'Teacher overestimates'],
          rows: EXPECTATIONS.madon.rows.map((r) => [r.group, r.under, r.over]),
        },
        { t: 'p', text: EXPECTATIONS.madon.overall },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Which way the moral runs',
          text:
            'The standard framing — be careful not to have low expectations of disadvantaged pupils — assumes negative expectancies are the powerful ones. This study found the opposite, and found it most strongly among exactly the pupils the standard framing is about. The practical instruction is active rather than cautionary: deliberately overestimate your weakest pupils.',
        },
        { t: 'p', text: EXPECTATIONS.negativity },
      ],
    },
    {
      id: 'accumulation',
      title: 'Do they compound?',
      blocks: [
        { t: 'p', text: EXPECTATIONS.accumulation },
        {
          t: 'p',
          text:
            'This matters more than the effect size. A correlation of .15 that compounds over eleven years of schooling and across several teachers a year would be an enormous social force; a correlation of .15 that washes out by the following summer is a classroom fact of modest interest. The four studies that have looked all point to the second.',
        },
        { t: 'p', text: EXPECTATIONS.exception },
        {
          t: 'callout',
          tone: 'note',
          title: 'Where accumulation is plausible',
          text:
            'Jussim and Harber\u2019s exception is structural, not psychological: where resources are distributed unequally and persistently, prophecies can accumulate because the resources do. In a school the equivalent is fixed setting — an expectation encoded in a timetable rather than held in a head, and renewed every year by the same mechanism that created it.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to do on Monday',
      blocks: [
        { t: 'cards', cols: 2, items: EXPECTATIONS.practice.map((p) => ({ title: p.move, body: p.why })) },
        {
          t: 'checklist',
          items: [
            'Who in this class got asked the hardest question this week?',
            'Who did I wait longest for after asking?',
            'Whose work did I scaffold before they had tried it?',
            'Which pupils am I setting a different task for, and is it different in difficulty or only in support?',
            'If a pupil\u2019s prior data says one thing and the first fortnight says another, which am I acting on?',
          ],
        },
        {
          t: 'example',
          title: 'The same belief, two ways of showing it',
          lines: [
            { label: 'Stated', text: '"I know you can do this. I believe in you."' },
            { label: 'Followed by', text: 'A worksheet with the first three steps filled in, and a check-in every four minutes.' },
            { label: 'What is communicated', text: 'The task says the opposite of the sentence, and the task is the message. Support given before any attempt is a statement about what you expect the attempt to produce.' },
            { label: 'The alternative', text: 'The full problem, four minutes of silence, then: "Where did you get stuck?" Help arrives after the attempt, in response to it.' },
            { label: 'Why it is the harder option', text: 'It requires tolerating four minutes of a pupil not succeeding, in public, which is the thing most scaffolding exists to avoid.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...EXPECTATIONS.caveats] },
        {
          t: 'p',
          text:
            'A fair summary of the field, as its own most careful reviewers put it: self-fulfilling prophecies are "generally small, fragile, and fleeting", with the qualification that "in certain contexts and among certain groups, they are indeed consistently powerful and pervasive" — and the identification of those contexts is the open research question, not a solved one.',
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
            'Expectations move pupils a little, positive ones move them more than negative ones, and low achievers respond most of all — so the thing to do is deliberately set your weakest pupils work you are not sure they can do, and wait.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/concepts/pygmalion-effect', note: 'The study everyone cites, read properly' },
            { path: 'teaching/concepts/streaming-and-tracking', note: 'Expectation encoded in a timetable' },
            { path: 'teaching/differentiation/scaffolding', note: 'Support as a statement about what you expect' },
            { path: 'teaching/techniques/questioning/questioning', note: 'Where expectations are actually transmitted' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Jussim, L., & Harber, K. D. (2005). Teacher expectations and self-fulfilling prophecies: knowns and unknowns, resolved and unresolved controversies. Personality and Social Psychology Review, 9(2), 131-155. — read in full; the source of every figure on this page.',
    'Madon, S., Jussim, L., & Eccles, J. (1997). In search of the powerful self-fulfilling prophecy. Journal of Personality and Social Psychology, 72, 791-809. — NOT obtained; reported as Jussim & Harber describe it.',
    'Jussim, L., Eccles, J., & Madon, S. (1996). Social perception, social stereotypes, and teacher expectations. Advances in Experimental Social Psychology, 28, 281-388. — background.',
  ],
  related: [
    'teaching/concepts/pygmalion-effect',
    'teaching/concepts/streaming-and-tracking',
    'teaching/differentiation/scaffolding',
  ],
}

export default guide
