import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Richard Mayer’s cognitive theory of multimedia learning asks a narrow question and answers it with an unusually large body of experiments: given that you are going to use words and pictures together, how should you arrange them? The answer is a set of principles, each tested by comparing two versions of the same material, each with a measurable effect on transfer tests.',
  nutshell: [
    'Three assumptions: **two channels** (verbal and visual), **limited capacity** in each, and learning requires **active processing**.',
    'Good design **cuts extraneous processing**, manages essential processing and encourages generative processing.',
    'The strongest and most ignored findings: **coherence** (remove the decorative extras), **redundancy** (do not read your slide text aloud over a diagram) and **signalling**.',
    'Most effects are measured on **transfer tests**, not recall, and most are medium sized and well replicated.',
    'The principles are about **working memory**, so they weaken or reverse for very expert learners.',
  ],
  sections: [
    {
      id: 'model',
      title: 'The model in one diagram',
      blocks: [
        {
          t: 'flow',
          title: 'From presentation to understanding',
          nodes: [
            { label: 'Words and pictures', sub: 'The presentation', tone: 'data' },
            { label: 'Eyes and ears', sub: 'Sensory memory, briefly', tone: 'process' },
            { label: 'Select', sub: 'What gets attention', tone: 'process' },
            { label: 'Organise', sub: 'Build a verbal and a visual model', tone: 'model' },
            { label: 'Integrate', sub: 'Join them to each other and to prior knowledge', tone: 'model' },
            { label: 'Understanding', sub: 'Shown by transfer, not recall', tone: 'output' },
          ],
          caption: 'Every principle below targets one of these steps: selection, organisation or integration.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Extraneous processing', def: 'Mental work caused by poor design, not by the material. Cut it.' },
            { term: 'Essential processing', def: 'Work demanded by the complexity of the material itself. Manage it by segmenting and pre-training.' },
            { term: 'Generative processing', def: 'Deep work the learner chooses to do: explaining, connecting. Encourage it, once the first two are handled.' },
          ],
        },
      ],
    },
    {
      id: 'principles',
      title: 'The principles, grouped by what they fix',
      blocks: [
        {
          t: 'table',
          head: ['Principle', 'What to do', 'Typical effect'],
          rows: [
            ['Coherence', 'Remove interesting but irrelevant words, pictures, music and sound effects.', 'Large — among the biggest in the set'],
            ['Signalling', 'Cue the essential material: headings, arrows, highlighting, a pointing gesture.', 'Medium'],
            ['Redundancy', 'Do not add on-screen text that duplicates the narration of a graphic.', 'Medium to large'],
            ['Spatial contiguity', 'Put labels next to the part of the diagram they describe, not in a key below.', 'Large'],
            ['Temporal contiguity', 'Present narration and its animation at the same time, not one after the other.', 'Large'],
            ['Segmenting', 'Break a continuous explanation into learner-paced parts.', 'Medium'],
            ['Pre-training', 'Teach the names and characteristics of the components before explaining the process.', 'Medium'],
            ['Modality', 'Narrate a complex animation rather than captioning it.', 'Medium to large'],
            ['Multimedia', 'Use words and pictures rather than words alone.', 'Medium to large'],
            ['Personalisation', 'Use conversational style: “your heart” rather than “the heart”.', 'Medium'],
            ['Voice', 'A human voice beats a machine voice.', 'Small to medium'],
            ['Generative activity', 'Ask for summarising, mapping, self-explaining or drawing during study.', 'Medium'],
          ],
          caption: 'Effect sizes vary by study and by learner; the ordering is the stable part. Novices and low prior-knowledge learners benefit most.',
        },
        { t: 'callout', tone: 'myth', title: '“The slide should have everything on it in case they miss something”', text: 'A slide full of text that you also read aloud is the redundancy effect in action: the two verbal streams compete, and the diagram gets no attention. Put the detail in a handout and leave the slide to the image and a few cued words.' },
      ],
    },
    {
      id: 'audit',
      title: 'Auditing your own slides',
      blocks: [
        { t: 'learn-lab', viz: 'multimedia-audit' },
        {
          t: 'checklist',
          items: [
            'Every image earns its place by explaining something; no stock photos of smiling people.',
            'Labels sit on the diagram, not in a legend.',
            'No paragraph of text that I will read out loud.',
            'Key parts are cued: arrow, box, colour, or my hand on the board.',
            'A long explanation is broken into parts I click through, not one dense build.',
            'Vocabulary and parts are taught before the process that uses them.',
            'Background music and animation transitions are off.',
            'Each slide has one idea, and I can say what it is in a sentence.',
          ],
        },
      ],
    },
    {
      id: 'limits',
      title: 'Limits and misreadings',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'It is not about learning styles', body: 'Dual channels means everyone has two channels, not that some people are visual learners. Mayer has been explicit about this.' },
            { title: 'Expertise reverses several principles', body: 'Experts can be slowed by extra scaffolding and by redundant narration of what they can already read faster.' },
            { title: 'Most studies are short', body: 'Typical experiments use a few minutes of material and an immediate transfer test. Long-course effects are less well evidenced.' },
            { title: 'Interest still matters', body: 'Coherence says cut seductive details, but an opening hook that frames the problem is not a seductive detail.' },
          ],
        },
        { t: 'quote', text: 'People learn better from words and pictures than from words alone — but only when the pictures and the words are designed to be put together.', by: 'The multimedia principle, with its condition' },
      ],
    },
  ],
  sources: [
    'Mayer, R. E. (2021). Multimedia Learning, 3rd edition. Cambridge University Press.',
    'Mayer, R. E. & Fiorella, L. (eds.) (2021). The Cambridge Handbook of Multimedia Learning.',
    'Sweller, J., Ayres, P. & Kalyuga, S. (2011). Cognitive Load Theory. Springer.',
    'Rop, G. et al. (2018). Signalling and attention guidance in multimedia learning. Educational Psychology Review.',
  ],
  related: ['teaching/theories/cognitive-load', 'teaching/techniques/learning-strategies/dual-coding', 'teaching/techniques/instruction/explaining', 'teaching/theories/desirable-difficulties'],
}

export default guide
