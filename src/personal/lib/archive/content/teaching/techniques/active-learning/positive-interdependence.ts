import type { Guide } from '../../../../guide'
import { INTERDEPENDENCE } from '../../../../../teaching/social'

const guide: Guide = {
  intro:
    'Social interdependence theory makes one structural claim: what distinguishes cooperation from pupils sitting together is whether each member perceives that they can only reach their goal if the others reach theirs. Everything else in cooperative learning is machinery for producing that perception. The evidence base is large — Hilk\u2019s meta-analyses pool 1,204 effect sizes from 231 experiments — and it carries two caveats worth stating at the top: the population is undergraduates, and the dissertation was supervised by one of the theory\u2019s own originators.',
  nutshell: [
    'The structural condition: the task **cannot** be completed by one member alone.',
    'Across 231 experiments and 37,422 students: achievement g = **.42** against competitive structures, **.36** against individualistic.',
    'Peer relationships g = **.88** and **.71** — roughly twice the achievement effects.',
    'Five elements make it work: interdependence, individual accountability, promotive interaction, taught social skills, group processing.',
    'Divide the **resources**, not the labour. Dividing labour lets a group produce something nobody understands.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: INTERDEPENDENCE.definition },
        {
          t: 'callout',
          tone: 'note',
          title: 'Four ways to create it',
          text:
            'Shared goals (one outcome the group is working toward), divided resources (each member holds something the others need), assigned roles (each member has a function nobody else performs), and shared rewards (a common consequence). Resource division is the most robust, because it does not depend on anyone choosing to cooperate: the task is literally undoable alone.',
        },
      ],
    },
    {
      id: 'the-evidence',
      title: 'The evidence',
      blocks: [
        { t: 'social-lab', viz: 'interdependence-bars' },
        {
          t: 'table',
          caption: 'Hilk (2013), University of Minnesota dissertation. Hedges\u2019s g.',
          head: ['Outcome', 'Compared with', 'g'],
          rows: INTERDEPENDENCE.meta.rows.map((r) => [r.outcome, r.vs, String(r.g)]),
        },
        { t: 'p', text: `Scope: ${INTERDEPENDENCE.meta.scope}` },
        { t: 'p', text: INTERDEPENDENCE.meta.moderators },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Two things to hold in mind about these numbers',
          text:
            'First, the comparison conditions are experimental arrangements: a deliberately competitive or deliberately individualistic structure, not ordinary teaching. Beating those is a weaker claim than beating a good lesson. Second, most of the variance in effect sizes was not explained by any moderator tested — so a mean of .42 across 231 heterogeneous studies predicts very little about one classroom.',
        },
      ],
    },
    {
      id: 'five-elements',
      title: 'The five elements',
      blocks: [
        { t: 'levels', items: INTERDEPENDENCE.elements.map((e) => ({ name: e.name, body: e.body })) },
        {
          t: 'p',
          text:
            'Notice the order of dependence. Promotive interaction — pupils explaining to and checking each other — is where the learning is supposed to happen. The other four elements exist to make it occur: interdependence makes it necessary, accountability makes it unavoidable, social skills make it possible, group processing makes it improve. A cooperative task that produces no explaining has failed whatever else it produced.',
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The element that gets dropped',
          text:
            'Group processing — two minutes at the end on what worked and what to change. It produces nothing markable and is the first thing cut, which means most groups repeat their first attempt indefinitely.',
        },
      ],
    },
    {
      id: 'design',
      title: 'Designing a task that binds',
      blocks: [
        { t: 'cards', cols: 2, items: INTERDEPENDENCE.design.map((d) => ({ title: d.move, body: d.body })) },
        {
          t: 'example',
          title: 'Two versions of the same enquiry',
          lines: [
            { label: 'Divided labour', text: 'Group of four on the causes of the Russian Revolution. One does economic causes, one political, one social, one makes the slides.' },
            { label: 'What happens', text: 'Four parallel pieces of work, assembled. Nobody has to understand anyone else\u2019s section, and the slide-maker has learned about slides.' },
            { label: 'Divided resources', text: 'Group of three. Each holds a different source. The question — "which factor mattered most?" — cannot be answered from any one source, and each pupil must explain their source well enough for the others to weigh it.' },
            { label: 'What happens', text: 'Explaining is forced by the structure. Each member must make their source usable to the others, which is the condition under which explaining teaches the explainer.' },
            { label: 'Plus accountability', text: 'An individual question on each of the three sources at the end, so no member can be carried past their own source.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Give each member a different resource rather than a different job.',
            'Pair every group outcome with an individual one.',
            'Teach the interaction explicitly — stems for disagreeing, asking and checking.',
            'Keep groups to three, and keep the two minutes of processing at the end.',
          ],
          dont: [
            'Do not assume "work together" is an executable instruction.',
            'Do not divide the labour and call it interdependence.',
            'Do not rely on a shared reward as the only binding mechanism. It is the weakest of the four and the one that generates resentment.',
            'Do not read these effect sizes as evidence about school-age pupils. The population is undergraduates.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...INTERDEPENDENCE.caveats] },
        {
          t: 'p',
          text:
            'There is a further point about which of the two outcomes is being bought. The relationship effects in this meta-analysis are roughly twice the achievement effects, and are the more consistent of the two. A school adopting cooperative structures for attainment is choosing the smaller and noisier of the two benefits; a school adopting them because it wants pupils who can work with people unlike themselves is on firmer ground, and should say so rather than reaching for the achievement figure.',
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
            'Give three pupils one question and three different pieces of the answer, then test each of them on their own — the structure does the work that telling them to cooperate never does.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/active-learning/jigsaw', note: 'Resource interdependence as a named routine' },
            { path: 'teaching/techniques/active-learning/cooperative', note: 'The wider method' },
            { path: 'teaching/techniques/active-learning/social-loafing', note: 'What happens without accountability' },
            { path: 'teaching/techniques/active-learning/kohler-effect', note: 'Conjunction, and the weakest member' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Hilk, C. L. (2013). Student achievement and peer relationships: a series of meta-analyses. PhD dissertation, University of Minnesota. — read in full; the source of every figure on this page. Supervised by David W. Johnson, a co-originator of the theory under test.',
    'Johnson, D. W., & Johnson, R. T. (1989). Cooperation and Competition: Theory and Research. Interaction Book Company. — the statement of social interdependence theory.',
    'Johnson, D. W., & Johnson, R. T. (2009). An educational psychology success story: social interdependence theory and cooperative learning. Educational Researcher, 38, 365-379. — the authors\u2019 own overview.',
    'Slavin, R. E. (1996). Research on cooperative learning and achievement. Contemporary Educational Psychology, 21, 43-69. — an independent review reaching broadly similar conclusions.',
  ],
  related: [
    'teaching/techniques/active-learning/jigsaw',
    'teaching/techniques/active-learning/cooperative',
    'teaching/techniques/active-learning/social-loafing',
    'teaching/techniques/active-learning/kohler-effect',
  ],
}

export default guide
