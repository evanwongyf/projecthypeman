import type { Guide } from '../../../guide'
import { THRESHOLD } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'Some ideas in a subject are hard. A few are different in kind: until you hold them, large parts of the subject cannot be seen at all, and once you hold them you cannot remember how it looked before. Meyer and Land called these threshold concepts, and the idea has an uncomfortable implication for teaching. The person best placed to explain such a concept is the person least able to remember not having it — and the learner halfway through will produce a convincing imitation of understanding while holding none of it.',
  nutshell: [
    'A threshold concept is a **portal**: passing through it opens a previously inaccessible way of thinking.',
    'Five characteristics: **transformative, irreversible, integrative, bounded, potentially troublesome**.',
    'The irreversibility is why experts cannot remember not understanding — the root of the expert blind spot.',
    'Learners in the **liminal** state oscillate, and imitate understanding convincingly. A correct answer is weak evidence of crossing.',
    'It is a design and diagnostic framework, not an intervention with an effect size.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: THRESHOLD.definition },
        { t: 'levels', items: THRESHOLD.characteristics.map((c) => ({ name: c.name, body: c.body })) },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Hard and important is not the test',
          text:
            'Plenty of topics are difficult and consequential without being threshold concepts. The test is whether acquiring it **reorganises** what else the learner can see — whether the parts that were a list become a structure. Since 2005 the term has been applied to almost any demanding topic, and the loose usage drains it of exactly the thing that made it useful.',
        },
      ],
    },
    {
      id: 'troublesome',
      title: 'Four kinds of trouble',
      blocks: [
        { t: 'cards', cols: 2, items: THRESHOLD.troublesome.map((t) => ({ title: t.kind, body: t.body })) },
        {
          t: 'example',
          title: 'The word "cost"',
          lines: [
            { label: 'Everyday meaning', text: 'What you paid. A number on a receipt.' },
            { label: 'In accounting and economics', text: 'Something much more contested, including what you gave up by choosing this — opportunity cost — and conventions about when an outlay becomes an expense.' },
            { label: 'Why the word is the obstacle', text: 'The learner already knows the word. There is no gap to notice, so the everyday meaning is silently substituted and the technical one never lands.' },
            { label: 'Land et al.\u2019s point', text: 'This kind of trouble is specifically **linguistic**, and it is invisible to the person who has already crossed, because for them the word now only has the technical meaning.' },
          ],
        },
      ],
    },
    {
      id: 'liminality',
      title: 'Liminality and mimicry',
      blocks: [
        { t: 'p', text: THRESHOLD.liminality },
        { t: 'p', text: THRESHOLD.mimicry },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The assessment consequence',
          text:
            'If a learner in the liminal state can produce the right vocabulary in the right order, then a question answered correctly is weak evidence of having crossed. What mimicry cannot do is work out an implication. "What follows from this?" and "what used to make sense and no longer does?" separate the two; a definition question does not.',
        },
        { t: 'p', text: THRESHOLD.bricked },
      ],
    },
    {
      id: 'course-design',
      title: 'Designing a course around them',
      blocks: [
        { t: 'cards', cols: 2, items: THRESHOLD.courseDesign.map((c) => ({ title: c.move, body: c.body })) },
        {
          t: 'steps',
          items: [
            { title: 'Argue about which ones they are', body: 'Get a department to name the three ideas that reorganise everything else in the subject. The disagreement is the point: it surfaces what colleagues think the subject is for, and it is usually the first time that conversation has happened.' },
            { title: 'Reallocate time toward them', body: 'A threshold concept warrants several times the curriculum time its content warrants. Something else in the scheme of work has to give, and deciding what is the hard part.' },
            { title: 'Write the implication questions', body: 'For each threshold, three questions that mimicry fails: what follows, what is now impossible, what has to be given up.' },
            { title: 'Make the troublesomeness explicit', body: 'Say out loud which everyday meaning is going to get in the way, and which part is genuinely counter-intuitive. Tacit and linguistic trouble has to be named by someone who has crossed, because nobody else can see it.' },
            { title: 'Let the oscillation happen', body: 'Partial, wobbling understanding is the normal course of crossing. Pulling the next topic forward because "they have not got it" usually extends the liminal state rather than ending it.' },
          ],
        },
      ],
    },
    {
      id: 'examples',
      title: 'Candidate thresholds',
      blocks: [
        {
          t: 'table',
          caption: 'Frequently proposed examples. These are illustrative, not established: there is no agreed procedure for identifying a threshold concept.',
          head: ['Subject', 'Candidate', 'Why it might qualify'],
          rows: [
            ['Economics', 'Opportunity cost', 'Transformative and integrative: once held, every choice is a trade-off and the whole subject reorganises around scarcity.'],
            ['Biology', 'Natural selection', 'Counter-intuitive and irreversible: the teleological reading ("in order to") has to be given up, and it is very hard to recover once lost.'],
            ['Mathematics', 'The equals sign as a relation', 'Integrative: it reframes arithmetic as statements about balance rather than instructions to compute, and it is the barrier behind a large class of algebra errors.'],
            ['Physics', 'Forces as interactions, not possessions', 'Alien: it conflicts directly with the experience of pushing something.'],
            ['History', 'Evidence as something constructed from sources', 'Transformative: the subject stops being a set of facts and becomes an argument about what can be known.'],
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Who identifies them, and the problem with that',
          text:
            'In practice, by expert consensus — which is exactly the group the framework says cannot remember not understanding them. There is no independent test, and a learner who later loses the understanding can always be said not to have crossed, which makes the irreversibility criterion hard to falsify.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...THRESHOLD.caveats] },
        {
          t: 'p',
          text:
            'The fairest summary is that this is a framework for thinking rather than a claim to be tested. Its value is in the questions it makes a department ask — which ideas are load-bearing, what is tacit in our explanations, what does a learner halfway through look like — and those questions are worth asking whether or not the five criteria pick out a natural kind. Its risk is that it supplies a vocabulary for difficulty that sounds like an explanation of it.',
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
            'A handful of ideas in any subject change what the learner can see, and nobody who has them can remember not having them — so find the two or three, give them far more time than their content deserves, and test for implications rather than definitions.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/conceptual-change', note: 'What has to be given up, and how' },
            { path: 'teaching/theories/expertise', note: 'The expert blind spot, from the other side' },
            { path: 'teaching/concepts/curriculum-frameworks', note: 'Which knowledge is load-bearing' },
            { path: 'teaching/techniques/instruction/explaining', note: 'Making the tacit explicit' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Land, R., Cousin, G., Meyer, J. H. F., & Davies, P. (2005). Threshold concepts and troublesome knowledge (3): implications for course design and evaluation. In C. Rust (ed.), Improving Student Learning Diversity and Inclusivity. OCSLD. — read in full; the source of the characteristics, the liminality discussion and the "cost" example.',
    'Meyer, J. H. F., & Land, R. (2003). Threshold concepts and troublesome knowledge: linkages to ways of thinking and practising within the disciplines. ETL Project Occasional Report 4. — NOT obtained; the founding statement.',
    'Perkins, D. (1999). The many faces of constructivism. Educational Leadership, 57, 6-11. — the source of "troublesome knowledge", cited in Land et al.',
  ],
  related: [
    'teaching/theories/conceptual-change',
    'teaching/theories/expertise',
    'teaching/techniques/instruction/explaining',
  ],
}

export default guide
