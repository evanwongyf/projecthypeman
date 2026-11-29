import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Jerome Bruner proposed that we represent knowledge in three ways: through action, through images, and through symbols. New learning usually has to travel through them in that order, whatever the age of the learner. Singapore’s concrete–pictorial–abstract approach to mathematics is this idea turned into a national pedagogy.',
  nutshell: [
    'Three modes: **enactive** (doing), **iconic** (picturing), **symbolic** (language, notation).',
    'They are **not developmental stages to grow out of**: an adult meeting a new idea also benefits from all three.',
    'CPA is the mathematics version: **concrete materials → pictorial representation → abstract symbols**, with deliberate links between them.',
    'The common failure is **moving to symbols too fast**, or using concrete materials without ever connecting them to notation.',
    'Bruner also gave the **spiral curriculum**: return to the same idea in a more powerful form, and the claim that any subject can be taught honestly to any child in some intellectually honest form.',
  ],
  sections: [
    {
      id: 'modes',
      title: 'The three modes',
      blocks: [
        {
          t: 'levels',
          caption: 'Each mode can carry the same idea. Understanding is being able to move between them.',
          items: [
            { name: 'Enactive', body: 'Knowledge in action: handling counters, folding paper, walking a number line, building a circuit. Knowing how, before knowing that.', verbs: ['make', 'move', 'build', 'act out'] },
            { name: 'Iconic', body: 'Knowledge as image: a bar model, a diagram, a sketch, a graph. The structure of the situation is visible without the objects.', verbs: ['draw', 'model', 'sketch', 'map'] },
            { name: 'Symbolic', body: 'Knowledge in language and notation: equations, formal definitions, written argument. Compact, general and manipulable — and empty if the first two were skipped.', verbs: ['write', 'notate', 'generalise', 'prove'] },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Translation is the test', text: 'Ask a student to show the same problem three ways: with objects, as a drawing, and as an equation. A student who can translate between representations understands; one who can only run the symbols is doing arithmetic on strings.' },
      ],
    },
    {
      id: 'cpa',
      title: 'Concrete, pictorial, abstract in practice',
      blocks: [
        {
          t: 'example',
          title: 'One problem, three modes',
          lines: [
            { label: 'Problem', text: 'Ali has 3 times as many stickers as Ben. Together they have 48. How many does Ben have?' },
            { label: 'Concrete', text: 'Four identical cups. One is Ben’s, three are Ali’s. Share 48 counters so the cups match the story.' },
            { label: 'Pictorial', text: 'A bar model: one unit for Ben, three units for Ali, the whole bracketed as 48.' },
            { label: 'Abstract', text: '4u = 48, so 1u = 12. Ben has 12.' },
            { label: 'The link', text: 'Point at the cup, then the bar, then the letter u, and say: these are the same thing. The naming of the correspondence is the teaching.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Use the same materials across a topic so the representation itself does not have to be relearned.',
            'Say out loud which part of the picture matches which part of the symbols.',
            'Ask for the drawing even when students can do the symbols, as a check of understanding.',
            'Return to concrete when a new, harder case appears — negative numbers, fractions, algebra.',
          ],
          dont: [
            'Treat manipulatives as being for the weaker group; they are for new learning at any level.',
            'Let the materials become a game with no mathematical talk attached.',
            'Jump to notation because the lesson is running out of time, then wonder why the topic fails in three weeks.',
            'Assume the picture is obvious: a bar model has to be taught as a representation in its own right.',
          ],
        },
      ],
    },
    {
      id: 'spiral',
      title: 'The spiral curriculum',
      blocks: [
        { t: 'p', text: 'Bruner argued that the structure of a subject — its big organising ideas — can be introduced early in a simplified but honest form, then revisited with more power and precision. The spiral is often misread as repetition. The point is that each return adds a mode, a generalisation or a formalism, not that the same content is taught twice.' },
        {
          t: 'table',
          head: ['Idea', 'Primary form', 'Lower secondary', 'Upper secondary'],
          rows: [
            ['Proportion', 'Sharing equally, double and half', 'Ratio, scale, percentages', 'Direct and inverse variation, gradient as rate'],
            ['Evidence', '“How do we know?” about a story', 'Sources, reliability, corroboration', 'Historiography, provenance, interpretation'],
            ['Energy', 'Things need fuel to move', 'Energy stores and transfers', 'Conservation, efficiency, quantitative accounting'],
            ['Argument', 'Reason for an opinion', 'Claim, evidence, explanation', 'Counter-argument, qualification, rebuttal'],
          ],
        },
        { t: 'quote', text: 'We begin with the hypothesis that any subject can be taught effectively in some intellectually honest form to any child at any stage of development.', by: 'Jerome Bruner, The Process of Education (1960)' },
      ],
    },
    {
      id: 'cautions',
      title: 'Cautions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Concrete does not mean easy', body: 'Research on manipulatives finds benefits only when the link to the symbols is taught explicitly. Materials alone can even distract: very realistic objects are worse than plain ones.' },
            { title: 'Not a theory of child development', body: 'Unlike Piaget’s stages, the modes are about the material being learned, not the age of the learner. Adults learning statistics need pictures too.' },
            { title: 'The spiral can become a treadmill', body: 'If each return repeats rather than deepens, the curriculum is wide and shallow and students conclude they have done it before.' },
            { title: 'Discovery, carefully', body: 'Bruner favoured discovery learning; the later evidence favours guided versions. Keep the representations and the structure; keep the guidance too.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Bruner, J. S. (1960). The Process of Education. Harvard University Press.',
    'Bruner, J. S. (1966). Toward a Theory of Instruction. Harvard University Press.',
    'Carbonneau, K. J., Marley, S. C. & Selig, J. P. (2013). A meta-analysis of the efficacy of teaching mathematics with concrete manipulatives. Journal of Educational Psychology, 105(2).',
    'Ministry of Education Singapore. Mathematics syllabuses: the concrete–pictorial–abstract approach.',
  ],
  related: ['teaching/subjects/maths', 'teaching/concepts/curriculum-models', 'teaching/taxonomies/van-hiele', 'teaching/techniques/learning-strategies/dual-coding'],
}

export default guide
