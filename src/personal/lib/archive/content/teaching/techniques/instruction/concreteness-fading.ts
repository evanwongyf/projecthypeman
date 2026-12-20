import type { Guide } from '../../../../guide'
import { FADING } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Manipulatives are one of the oldest arguments in education and one of the least settled. Concrete materials make an abstract idea graspable; they also tie it to counters and cups, so that the idea only works where the counters are. Concreteness fading is the proposal that the two findings are not in conflict, because concreteness is not a property to choose but a stage to pass through: begin with something the learner can act on, move to a picture of it, end with the notation — and the grounding transfers while the counters do not.',
  nutshell: [
    'Start concrete, go through a picture, end at the symbols — and do it **explicitly**, as a planned progression.',
    'Bruner proposed the three stages in 1966: enactive, iconic, symbolic.',
    'The evidence for the general direction is reasonable; the evidence that **three** stages beat two is almost entirely absent.',
    'One well-known study, Kaminski et al. (2008), found **against** two-stage fading. The three-stage follow-up found for it.',
    'The authors of the most careful review say no study has ever directly compared a three-stage with a two-stage progression.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'quote', text: FADING.definition, by: 'Fyfe & Nathan (2018), Educational Review' },
        { t: 'p', text: FADING.bruner },
        { t: 'mind-lab', viz: 'fading-ladder' },
        {
          t: 'levels',
          items: FADING.stages.map((s) => ({
            name: s.name,
            body: s.body,
            verbs: s.name === 'Enactive' ? ['move', 'build', 'pour', 'balance'] : s.name === 'Iconic' ? ['draw', 'sketch', 'annotate', 'map'] : ['write', 'solve', 'generalise', 'prove'],
          })),
        },
      ],
    },
    {
      id: 'why',
      title: 'Why a progression rather than a choice',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Concrete alone', tag: 'grounded, stuck', body: 'The learner understands this instance. Transfer is poor, because what has been learned is partly about the counters: their colour, their weight, the fact that they come in a tub.' },
            { title: 'Abstract alone', tag: 'portable, empty', body: 'The learner can manipulate the notation. Nothing underneath it, so an unfamiliar problem has nothing to be mapped onto and the procedure is applied where it does not belong.' },
            { title: 'Concrete then abstract', tag: 'the proposal', body: 'The grounding is established first and the perceptual detail is then stripped away in a form the learner can see is the same thing. What transfers is the structure, not the counters.' },
            { title: 'The middle rung', tag: 'contested', body: 'The iconic stage is meant to be the bridge: physical structure without physical stuff. Whether it is necessary is exactly the question nobody has tested.' },
          ],
        },
        {
          t: 'p',
          text:
            'The theoretical case rests on two ideas worth separating. One is **progressive idealisation**: each step removes perceptual detail that is irrelevant to the structure, so the learner meets the structure repeatedly in thinner and thinner clothing. The other is **analogical alignment**: because the stages are explicitly presented as the same concept, the learner can map across them, and mapping across instances is what produces transferable representations.',
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence, including the result against it',
      blocks: [
        {
          t: 'table',
          caption: 'The four studies Fyfe & Nathan (2018) treat as the empirical core. Read the second row.',
          head: ['Study', 'Finding'],
          rows: FADING.evidence.map((e) => [e.study, e.finding]),
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Kaminski et al. (2008) is the honest problem',
          text:
            'Undergraduates learning modular arithmetic transferred **better** from generic symbols alone than from a rich-then-generic fading sequence. That is a direct hit on two-stage fading, published in Science, and it is routinely omitted from practitioner accounts of this topic. The McNeil & Fyfe (2012) follow-up used identical materials with a three-stage sequence and found the fading condition best, immediately and after three weeks — but that is one study, and it is the only evidence that the third stage is doing the work.',
        },
        {
          t: 'quote',
          text: 'No study that we are aware of has experimentally compared a three-stage to a two-stage progression.',
          by: 'Fyfe & Nathan (2018)',
        },
      ],
    },
    {
      id: 'application',
      title: 'Running it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Pick the concept, not the activity', body: 'The three stages must be three depictions of one relation. If the manipulative illustrates something slightly different from the equation, fading cannot happen — there is nothing to fade into.' },
            { title: 'Say that they are the same thing', body: 'The alignment has to be explicit. "This is the same as what we did with the counters, written down" is the sentence doing the work; without it you have three activities rather than a progression.' },
            { title: 'Let the physical stage be genuinely physical', body: 'Learners move it, and the structure constrains what they can do. A manipulative that is only looked at is already iconic.' },
            { title: 'Draw it before you write it', body: 'The picture should be of the same arrangement, in the same layout. Changing the spatial arrangement between stages removes the bridge.' },
            { title: 'Fade within a lesson or two, not across a term', body: 'A year of counters is not stage one of a progression; it is the concrete-only condition. The fading has to be close enough together to be perceived as one sequence.' },
            { title: 'Check transfer, not performance', body: 'All three conditions look fine on near items. The entire claim is about an unfamiliar problem, so the only honest test is a transfer item.' },
          ],
        },
        {
          t: 'example',
          title: 'Equivalence, Year 4',
          lines: [
            { label: 'Enactive', text: 'A pan balance with unit cubes. Four on the left, one and a box on the right. Pupils add and remove cubes until it balances.' },
            { label: 'Iconic', text: 'A drawing of the same balance in the same orientation, four circles against one circle and a square. Pupils cross out matching circles.' },
            { label: 'Symbolic', text: '4 = 1 + \u25a1, then 4 = 1 + x. Written in the same left-right arrangement as the balance.' },
            { label: 'The bridging sentence', text: '"Taking one cube off each side" / "crossing off one circle from each side" / "subtracting 1 from both sides" said as three names for one move.' },
            { label: 'The transfer test', text: '8 + 4 = \u25a1 + 5. Pupils taught symbols only reliably answer 12. That error is the thing fading is supposed to prevent.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Keep the **spatial arrangement** constant across all three stages.',
            'State the equivalence out loud at each transition.',
            'Use the same numbers and the same problem across the stages, changing only the depiction.',
            'Plan the end point first and work backwards to the manipulative.',
          ],
          dont: [
            'Do not use manipulatives that are more interesting than the concept. Rich, colourful materials are the condition that lost in Kaminski.',
            'Do not stop at the iconic stage because the pictures look like understanding.',
            'Do not treat a term of concrete work followed by a term of symbols as fading.',
            'Do not claim the three-stage version is evidence-based. The direction is reasonably supported; the three-stage structure specifically is a hypothesis.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...FADING.caveats] },
        {
          t: 'p',
          text:
            'Two further points. First, almost all of the experimental work uses undergraduates on artificial domains — modular arithmetic, invented symbol systems, ant-foraging simulations — because those allow clean control of prior knowledge, which is exactly what makes them unlike a classroom. Second, the DeLoache work on young children and scale models shows that a sufficiently attractive concrete object is processed as an object rather than as a symbol, which puts a floor under how concrete stage one should be.',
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
            'Show the same idea three times — once they can touch, once they can see, once they can write — in the same arrangement, and say each time that it is the same idea. The sequence is what teaches; the counters are only the first frame of it.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/instruction/analogies', note: 'The alignment mechanism, on its own' },
            { path: 'teaching/theories/embodied-cognition', note: 'Why the enactive stage might matter' },
            { path: 'teaching/techniques/learning-strategies/concrete-examples', note: 'Concreteness without the fading' },
            { path: 'teaching/techniques/instruction/worked-examples', note: 'The other structured fading sequence' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Fyfe, E. R., & Nathan, M. J. (2018). Making "concreteness fading" more concrete as a theory of instruction for promoting transfer. Educational Review. — read in full (author manuscript); the source of every claim and quotation above.',
    'Bruner, J. S. (1966). Toward a Theory of Instruction. Harvard University Press. — the three stages.',
    'Kaminski, J. A., Sloutsky, V. M., & Heckler, A. F. (2008). The advantage of abstract examples in learning math. Science, 320, 454-455. — as reported in Fyfe & Nathan (2018).',
    'McNeil, N. M., & Fyfe, E. R. (2012). "Concreteness fading" promotes transfer of mathematical knowledge. Learning and Instruction, 22, 440-448. — as reported in Fyfe & Nathan (2018).',
    'Fyfe, E. R., McNeil, N. M., Son, J. Y., & Goldstone, R. L. (2014). Concreteness fading in mathematics and science instruction: a systematic review. Educational Psychology Review, 26, 9-25. — NOT obtained.',
  ],
  related: [
    'teaching/techniques/instruction/analogies',
    'teaching/techniques/learning-strategies/concrete-examples',
    'teaching/theories/embodied-cognition',
    'teaching/techniques/instruction/worked-examples',
  ],
}

export default guide
