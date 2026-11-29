import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The argument about early years education is conducted in unhelpfully absolute terms: play-based against formal, child-led against teacher-led, school readiness against childhood. The research supports a more specific position — that guided play, with an adult who has an objective and a light hand, outperforms both free play and direct instruction for most early learning, and that starting formal instruction earlier does not produce lasting gains.',
  nutshell: [
    'Three modes: **free play**, **guided play** (adult sets the objective, child keeps agency), **direct instruction**.',
    '**Guided play** has the best evidence for early mathematics, vocabulary and spatial skills.',
    'Vygotsky’s claim that play creates a **zone of proximal development** — in play a child behaves beyond their age — is well supported by the self-regulation literature.',
    'Starting formal schooling earlier shows **no durable advantage**, and some evidence of costs to motivation.',
    'Quality in early years is mostly about **adult–child interaction**, not about resources or the label on the curriculum.',
  ],
  sections: [
    {
      id: 'modes',
      title: 'Free, guided and direct',
      blocks: [
        {
          t: 'table',
          head: ['', 'Free play', 'Guided play', 'Direct instruction'],
          rows: [
            ['Who sets the objective', 'The child', 'The adult', 'The adult'],
            ['Who directs the activity', 'The child', 'The child, within the setting', 'The adult'],
            ['Adult role', 'Observe, provide, keep safe', 'Set up the environment, join in, ask questions, extend', 'Explain, model, question, correct'],
            ['Best evidenced for', 'Social skills, language with peers, self-regulation', 'Early maths, vocabulary, spatial and scientific concepts', 'Letter–sound knowledge, specific procedures'],
            ['Risk', 'Objectives never met; unequal access to rich play', 'Adult takes over and it becomes direct instruction in disguise', 'Disengagement; narrow outcomes in the youngest children'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'What guided play looks like', text: 'The adult sets out shapes and asks “can you find another one that would still be a triangle if we turned it?”, then follows the child’s exploration with questions rather than instructions. Objective fixed, means open — which is exactly the distinction the evidence rests on.' },
      ],
    },
    {
      id: 'vygotsky',
      title: 'Why play does cognitive work',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Self-regulation', body: 'In pretend play a child accepts rules — the patient must lie still — and regulates behaviour to hold a role. Vygotsky argued this is why a child in play “stands a head taller than himself”.' },
            { title: 'Language', body: 'Pretend and socio-dramatic play generate decontextualised language: talking about what is not present, which is the language reading will require.' },
            { title: 'Symbolic thought', body: 'A block standing for a phone is the same cognitive move as a letter standing for a sound.' },
            { title: 'Exploration and causal learning', body: 'Children’s spontaneous play with objects is systematic: studies show they explore more when evidence is ambiguous, in ways resembling experimentation.' },
            { title: 'Executive function', body: 'Complex socio-dramatic play with agreed roles and rules is associated with better inhibition and working memory; the Tools of the Mind programme is built on this, with mixed trial results.' },
            { title: 'What free play does not do reliably', body: 'Deliver a specific curriculum objective to every child. Some children choose rich play; others circle the same activity for a term, which is an equity problem.' },
          ],
        },
      ],
    },
    {
      id: 'starting',
      title: 'School starting age and formal instruction',
      blocks: [
        { t: 'p', text: 'Countries that begin formal instruction at four, six or seven all produce literate adults, and cross-national comparisons find no advantage for the earliest starters by age eleven. Studies within systems find early academic gains that fade, and some evidence that longer play-based provision is associated with better motivation and fewer later difficulties. The evidence is not decisive, but the confident claim that earlier is better is not supported.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Fade-out', body: 'The common pattern in early-years research: measurable advantages at the end of the programme, shrinking over the following two to four years, as in Head Start evaluations.' },
            { title: 'What persists', body: 'Non-academic outcomes — Perry Preschool’s long-run results on employment and criminal justice involvement — more often than test scores.' },
            { title: 'Summer-born effects', body: 'Within a year group, the youngest children are consistently disadvantaged in attainment and over-identified for special needs, which is a measurement and policy problem rather than a developmental one.' },
            { title: 'What matters more than the start date', body: 'Interaction quality, adult–child ratios, staff qualifications and the language environment.' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to do in an early years setting',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Plan objectives, then design play environments that make them likely rather than teaching them directly.',
            'Join play as a participant who asks questions, and leave when the child has it.',
            'Protect sustained shared thinking: extended back-and-forth conversation with one child, which the EPPE research found characteristic of the most effective settings.',
            'Teach the things that do need teaching — letter–sound correspondences, number names, handwriting — briefly, explicitly and daily.',
            'Track who is choosing what, so a child does not spend a term avoiding every mathematical experience.',
            'Build vocabulary relentlessly through books, songs and talk; it is the strongest early predictor of later reading.',
            'Resist the downward pressure of later curricula; readiness is built by the right experiences, not by starting the next stage sooner.',
          ],
        },
        { t: 'quote', text: 'In play a child is always above his average age, above his daily behaviour; in play it is as though he were a head taller than himself.', by: 'Lev Vygotsky' },
      ],
    },
  ],
  sources: [
    'Weisberg, D. S., Hirsh-Pasek, K. & Golinkoff, R. M. (2013). Guided play: where curricular goals meet a playful pedagogy. Mind, Brain and Education.',
    'Siraj-Blatchford, I. et al. (2002). Researching Effective Pedagogy in the Early Years (REPEY) and the EPPE project.',
    'Whitebread, D. et al. (2012). The importance of play. Toy Industries of Europe / University of Cambridge.',
    'Bodrova, E. & Leong, D. J. (2007). Tools of the Mind, 2nd edition.',
  ],
  related: ['teaching/theories/social-constructivism', 'teaching/case-studies/perry-preschool', 'teaching/philosophies/montessori-waldorf-reggio', 'teaching/theories/executive-function'],
}

export default guide
