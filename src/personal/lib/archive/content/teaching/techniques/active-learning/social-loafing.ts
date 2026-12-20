import type { Guide } from '../../../../guide'
import { LOAFING } from '../../../../../teaching/social'

const guide: Guide = {
  intro:
    'Every teacher who has set group work knows the shape of the problem: four names on the poster, two people who made it. The usual response is a character explanation and a stern word. The research says it is a structural one. When output is pooled, individual effort falls — predictably, as a function of group size and of whether anyone can tell who did what — and the same structural facts that produce the loss can be rearranged to produce a gain.',
  nutshell: [
    'Pooled output reduces individual effort. This is a **motivation** loss, separate from the coordination losses in group work.',
    'The single most reliable fix is **identifiability**: loafing largely disappears when contributions can be seen and assessed.',
    'It also depends on whether the member believes they are **dispensable** — and the belief need not be true.',
    'Effort per person falls fastest over the first few additions to a group. Three is not six.',
    'The collective effort model predicts when loafing reverses into a gain, which is the Köhler effect.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: LOAFING.definition },
        { t: 'p', text: LOAFING.ringelmann },
        {
          t: 'callout',
          tone: 'note',
          title: 'Two losses, often confused',
          text:
            'A group of eight pulling a rope produces less than eight times one person\u2019s pull for two reasons: they get in each other\u2019s way (coordination) and they try less hard (motivation). Only the second is social loafing. The pseudo-group design — people who believe they are in a group and are physically alone — isolates it, because there is nobody to coordinate with.',
        },
      ],
    },
    {
      id: 'conditions',
      title: 'When it happens, and when it does not',
      blocks: [
        { t: 'social-lab', viz: 'loafing-curve' },
        { t: 'cards', cols: 2, items: LOAFING.conditions.map((c) => ({ title: c.factor, body: c.body })) },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The last condition is the hinge',
          text:
            'People reduce effort when they expect co-workers to perform well, and increase it when they expect co-workers to perform badly **and the task matters to them**. Whether group work produces a loss or a gain therefore depends on who the group member thinks the weak link is, and on whether the task structure makes the weak link matter.',
        },
      ],
    },
    {
      id: 'the-model',
      title: 'The collective effort model',
      blocks: [
        { t: 'p', text: LOAFING.collectiveEffort },
        {
          t: 'steps',
          items: [
            { title: 'Will my effort change my performance?', body: 'In a pooled task the link is already weakened: my contribution is one of several inputs to one output. Divided roles restore it.' },
            { title: 'Will my performance change the group outcome?', body: 'This is dispensability. If the group will succeed or fail regardless of me, the link is broken, and no amount of encouragement repairs it.' },
            { title: 'Do I value the outcome?', body: 'The link most teachers try to work on, through enthusiasm and stakes. It is the third link, and strengthening it does nothing if the first two are broken.' },
          ],
        },
        { t: 'p', text: LOAFING.interdependence },
      ],
    },
    {
      id: 'fixing-it',
      title: 'Designing it out',
      blocks: [
        { t: 'cards', cols: 2, items: LOAFING.countermeasures.map((c) => ({ title: c.move, body: c.body })) },
        {
          t: 'example',
          title: 'A group poster task, rebuilt',
          lines: [
            { label: 'Before', text: 'Groups of five, one A1 poster on the causes of the First World War, assessed as a group, due Friday.' },
            { label: 'What the structure rewards', text: 'Pooled output, no identifiability, high dispensability, group of five. Every variable set to the loafing condition.' },
            { label: 'After', text: 'Groups of three. Each member holds one source the others do not have. Each writes a named 150-word section. The poster must cite all three. On Friday each pupil answers three questions individually, one on each source.' },
            { label: 'What changed', text: 'Resource interdependence makes each member indispensable; the named sections make contribution visible; the individual questions make it impossible to be carried.' },
            { label: 'What did not change', text: 'The amount of teacher marking is higher. That is the real cost, and it is the reason the first version is the common one.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Give each member a distinct resource the others need.',
            'Assess individually alongside, not instead of, the group product.',
            'Cap groups at three.',
            'Name the roles and make the output of each role visible.',
          ],
          dont: [
            'Do not increase the group grade to increase effort. It raises dispensability for the able and hopelessness for the weak.',
            'Do not use peer assessment of effort as the main mechanism. It converts a structural problem into a social conflict.',
            'Do not treat it as laziness. The same pupils work hard on identical tasks when the output is attributable.',
            'Do not abandon group work because of it. The structure is adjustable; that is the whole finding.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...LOAFING.caveats] },
        {
          t: 'callout',
          tone: 'note',
          title: 'What this page could not check',
          text:
            'Latan\u00e9, Williams & Harkins (1979) and Karau & Williams (1993) could not be obtained. No effect size from either is quoted here, and the moderators are reported as the secondary literature describes them. The one figure on this page that was verified at source is the Baranski et al. (2007) abstract.',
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
            'People work less hard when nobody can tell what they did — so give each person something only they have, something with their name on it, and something they are tested on alone.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/active-learning/kohler-effect', note: 'The same literature, read from the other end' },
            { path: 'teaching/techniques/active-learning/positive-interdependence', note: 'The structural condition, in full' },
            { path: 'teaching/techniques/active-learning/jigsaw', note: 'Resource interdependence as a routine' },
            { path: 'teaching/techniques/active-learning/cooperative', note: 'The broader method' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Baranski, J. V., Thompson, M. M., Lichacz, F. M., McCann, C., Gil, V., Past\u00f2, L., & Pigeau, R. A. (2007). Effects of sleep loss on team decision making: motivational loss or motivational gain? Human Factors, 49(4), 646-660. — abstract read (PubMed 17702216); the source of the task-structure point.',
    'Latan\u00e9, B., Williams, K., & Harkins, S. (1979). Many hands make light the work: the causes and consequences of social loafing. JPSP, 37, 822-832. — NOT obtained.',
    'Karau, S. J., & Williams, K. D. (1993). Social loafing: a meta-analytic review and theoretical integration. JPSP, 65, 681-706. — NOT obtained; the collective effort model is reported as secondary sources describe it.',
    'Weber, B., & Hertel, G. (2007). Motivation gains of inferior group members: a meta-analytical review. JPSP, 93(6), 973-993. — abstract read (PubMed 18072849); the gain side of the literature.',
  ],
  related: [
    'teaching/techniques/active-learning/kohler-effect',
    'teaching/techniques/active-learning/positive-interdependence',
    'teaching/techniques/active-learning/jigsaw',
  ],
}

export default guide
