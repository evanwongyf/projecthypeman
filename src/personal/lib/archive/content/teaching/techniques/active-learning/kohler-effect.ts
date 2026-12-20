import type { Guide } from '../../../../guide'
import { KOHLER } from '../../../../../teaching/social'

const guide: Guide = {
  intro:
    'In 1920s Berlin, Otto Köhler had members of a rowing club lift a weight — first alone, then in pairs holding a single bar. The pairs lasted longer than the weaker member had managed by himself. Not the stronger: the weaker. Köhler had found the mirror image of social loafing, and the conditions he found it under turn out to be precise. The group task must be limited by its weakest member, that member must be able to see how they compare, and the gap between the partners must be neither trivial nor hopeless. Arrange those three and the effort of the weaker member rises. Miss any one and you get loafing instead.',
  nutshell: [
    'Less capable group members work **harder** in a group than alone, under specific conditions.',
    'Meta-analysis of 17 studies, N = 2,240: overall motivation gain **g = .60**.',
    'The task must be **conjunctive** — the group is limited by its weakest member.',
    'The weaker member must have **performance information**: they must see the standard.',
    'The gap must be moderate. Too small gives nothing to close; too large makes it hopeless.',
  ],
  sections: [
    {
      id: 'the-finding',
      title: 'The finding',
      blocks: [
        { t: 'p', text: KOHLER.origin },
        {
          t: 'callout',
          tone: 'note',
          title: 'Read this first',
          text:
            'Only the abstract of the meta-analysis could be obtained. It is quoted in full below. The figures g = .60, 17 studies and N = 2,240 come from it verbatim; the moderators are named there without magnitudes, so no moderator effect size appears on this page.',
        },
        { t: 'quote', text: KOHLER.abstract, by: 'Weber & Hertel (2007), JPSP 93(6), 973-993 — abstract' },
      ],
    },
    {
      id: 'the-conditions',
      title: 'The conditions',
      blocks: [
        { t: 'social-lab', viz: 'kohler-structure' },
        { t: 'cards', cols: 2, items: KOHLER.conditions.map((c) => ({ title: c.factor, body: c.body })) },
        {
          t: 'terms',
          items: [
            { term: 'Conjunctive task', def: 'Group performance is set by the **weakest** member. A climbing rope, a relay where everyone must finish, a pair that moves on only when both can do it.' },
            { term: 'Additive task', def: 'Contributions are summed. Rope-pulling, idea listing, collecting money. The loafing condition.' },
            { term: 'Disjunctive task', def: 'The **best** member determines the outcome. One answer from the group, a puzzle somebody solves. The weakest member is wholly dispensable.' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Most classroom group work is disjunctive',
          text:
            'Ask a group for one answer and you have built a disjunctive task: the strongest member supplies it and the weakest is structurally irrelevant. This is the single most common reason group work produces loafing rather than gain, and it is a design choice rather than a fact about the pupils.',
        },
      ],
    },
    {
      id: 'mechanisms',
      title: 'Two mechanisms, two predictions',
      blocks: [
        { t: 'cards', cols: 2, items: KOHLER.mechanisms.map((m) => ({ title: m.name, body: m.body })) },
        {
          t: 'p',
          text:
            'The distinction matters because it predicts different classroom arrangements. If social comparison is doing the work, simply letting a weaker pupil see a stronger one\u2019s performance should help, whatever the task structure. If indispensability is doing the work, the comparison is useless without the conjunctive structure. The meta-analysis names task structure as a substantial moderator, which favours indispensability — but with 17 studies of physical persistence tasks, the question is not settled.',
        },
      ],
    },
    {
      id: 'application',
      title: 'Building it into a lesson',
      blocks: [
        { t: 'cards', cols: 2, items: KOHLER.classroom.map((c) => ({ title: c.move, body: c.body })) },
        {
          t: 'steps',
          items: [
            { title: 'Pair adjacent, not extreme', body: 'Rank the class and pair across a short distance — roughly a quarter of the range, not the top with the bottom. The effect lives in the moderate gap.' },
            { title: 'Write the conjunction into the task', body: '"The pair is finished when both of you can do it without the other." Not "work together", which is disjunctive by default.' },
            { title: 'Give both members their own count', body: 'Problems solved, items correct, time taken — something each can see for themselves and for their partner. Without the comparison there is no gain.' },
            { title: 'Check on the stronger member', body: 'The arrangement that lifts the weaker one can flatten the stronger one. The defence is giving the stronger member something of their own at stake: an extension, a target, a different measure.' },
            { title: 'Rotate', body: 'A pupil who is always the weaker member learns a fact about their position, not a subject. Vary the pairing across topics so the role moves.' },
          ],
        },
        {
          t: 'example',
          title: 'Times-table fluency, two arrangements',
          lines: [
            { label: 'Disjunctive', text: '"In pairs, see how many you can get between you in three minutes." The faster pupil answers; the slower watches.' },
            { label: 'Conjunctive', text: '"You finish when **both** of you can do all twelve in under ninety seconds. You get one timer between you and you can see each other\u2019s times."' },
            { label: 'What the second does', text: 'The pair\u2019s outcome is set by the slower member, who can see the standard and knows the pair depends on them. All three conditions met.' },
            { label: 'What to watch', text: 'If the gap is four years of fluency, the slower member will read the task as impossible. Pair across a term\u2019s worth of difference, not a key stage\u2019s.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...KOHLER.caveats] },
        {
          t: 'p',
          text:
            'The limitation that most constrains classroom use is the task type. These are studies of holding a weight, a plank or a dynamometer, chosen precisely because effort is continuously measurable and ability is unambiguous. Classroom work has neither property: a pupil cannot see how hard a partner is thinking, and "weaker at this" is a judgement rather than a reading. The structural lesson — make the task conjunctive, make the comparison visible — transfers more safely than the effect size does.',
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
            'If the pair cannot move on until the slower one can do it, and the slower one can see how far off they are, the slower one tries harder — which is the opposite of what usually happens in group work, and it is entirely a matter of how the task was set.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/active-learning/social-loafing', note: 'The loss, and the same conditions in reverse' },
            { path: 'teaching/techniques/active-learning/positive-interdependence', note: 'Conjunction as a design principle' },
            { path: 'teaching/techniques/active-learning/peer-instruction', note: 'A paired structure with its own evidence' },
            { path: 'teaching/differentiation/grouping', note: 'How wide the gap should be' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Weber, B., & Hertel, G. (2007). Motivation gains of inferior group members: a meta-analytical review. Journal of Personality and Social Psychology, 93(6), 973-993. — ABSTRACT ONLY (PubMed 18072849), quoted above verbatim.',
    'K\u00f6hler, O. (1926/1927). Kraftleistungen bei Einzel- und Gruppenarbeit. Industrielle Psychotechnik. — NOT obtained.',
    'Kerr, N. L., & Hertel, G. (2011). The K\u00f6hler group motivation gain: how to motivate the weak links in a group. Social and Personality Psychology Compass, 5, 43-55. — NOT obtained.',
    'Karau, S. J., & Williams, K. D. (1993). Social loafing: a meta-analytic review and theoretical integration. JPSP, 65, 681-706. — NOT obtained; the model that predicts both directions.',
  ],
  related: [
    'teaching/techniques/active-learning/social-loafing',
    'teaching/techniques/active-learning/positive-interdependence',
    'teaching/techniques/active-learning/peer-instruction',
  ],
}

export default guide
