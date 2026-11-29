import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Taking learning outside covers a wide range of practice, from a geography field trip to a Forest School programme to a residential week. The evidence is uneven, the claims are frequently extravagant, and there is a reliable core: well-designed outdoor and place-based learning produces gains that classroom teaching finds hard to produce, particularly in confidence, cooperation and attitude, and sometimes in attainment.',
  nutshell: [
    'Four traditions: **fieldwork**, **adventure and residential**, **Forest School**, and **place-based or community learning**.',
    'The best-evidenced outcomes are **non-academic**: self-confidence, cooperation, resilience and engagement; attainment effects are smaller and context dependent.',
    '**Residential adventure** has the strongest meta-analytic record of the four, with effects persisting in follow-ups.',
    'The common failure is a **day out with no learning design** — no pre-teaching, no task, no follow-up.',
    'Design rule: the outdoor experience must do something the classroom **cannot**, or it is an expensive version of a lesson.',
  ],
  sections: [
    {
      id: 'traditions',
      title: 'Four traditions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Fieldwork', body: 'Subject-embedded data collection and observation: river profiles, land use, ecology transects, historical sites. The clearest academic rationale, and well evidenced where it is structured.' },
            { title: 'Adventure and residential', body: 'Multi-day programmes with challenge, teamwork and living together. Hattie and colleagues’ meta-analysis found moderate immediate effects with unusual persistence at follow-up.' },
            { title: 'Forest School', body: 'Regular, long-term sessions in woodland with child-led play and practical skills, originating in Scandinavia. Strong practitioner evidence on confidence and language; weaker experimental evidence.' },
            { title: 'Place-based and community learning', body: 'Using the local area as curriculum: local history, local water quality, local businesses. Strong on relevance and on civic engagement.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'What the evidence will not support', text: 'Claims that outdoor learning transforms attainment, cures attention difficulties or substitutes for curriculum teaching. The honest claims are about engagement, confidence, cooperation, and learning particular things that only exist outside a room.' },
      ],
    },
    {
      id: 'design',
      title: 'Designing fieldwork that teaches',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Name the thing that cannot be learned indoors', body: 'Scale, smell, gradient, weather, the actual size of a cathedral, the difficulty of sampling. If you cannot name it, do the lesson in the classroom.' },
            { title: '2. Pre-teach the knowledge', body: 'Vocabulary, method, what to expect, and the question being answered. Novelty absorbs attention: unfamiliar place plus unfamiliar content learns nothing.' },
            { title: '3. Reduce the novelty where you can', body: 'Show photographs, practise the equipment in the playground, rehearse the recording sheet. The cognitive load of a new environment is substantial.' },
            { title: '4. Give a specific task with a product', body: 'Data to collect, a sketch to annotate, a question to answer, a photograph with a caption. Looking is not a task.' },
            { title: '5. Build in the thinking on site', body: 'Stop, ask, discuss, predict, record — rather than collecting everything and thinking about it next week.' },
            { title: '6. Follow up within days', body: 'Analysis, write-up, comparison with the taught model, and an explicit link back to the curriculum. The follow-up is where most of the learning is consolidated and where most trips stop.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The novelty effect', text: 'Research on field trips consistently finds that unfamiliar settings consume attention. Familiarisation beforehand — even a video walk-through — measurably improves what students learn on the day.' },
      ],
    },
    {
      id: 'forest',
      title: 'Forest School and younger children',
      blocks: [
        {
          t: 'table',
          head: ['Feature', 'Why it is claimed to matter', 'Evidence status'],
          rows: [
            ['Regular and long term', 'Repeated sessions over months, not a one-off', 'Practitioner consensus; the defining feature of the model'],
            ['Child-led play', 'Agency, risk assessment, intrinsic motivation', 'Consistent with self-determination theory; little controlled evidence'],
            ['Supported risk taking', 'Tool use, fire, climbing within a managed risk framework', 'Associated with confidence gains; a genuine argument against over-sanitised play'],
            ['Language in context', 'Rich talk prompted by real activity', 'Promising small studies, especially for reluctant talkers'],
            ['Outdoors in all weathers', 'Resilience, physical activity', 'Physical activity benefits well established; the resilience claim is weaker'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Be careful with the claims', text: 'Forest School practitioners report striking changes in individual children, and those reports are worth taking seriously as practice knowledge. They are not the same as evidence of average effects, and conflating the two damages the case when someone checks.' },
      ],
    },
    {
      id: 'practical',
      title: 'Making it survivable',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Risk assessment done, shared and actually read by the adults attending.',
            'Adult ratios and roles agreed, including who holds the first aid kit and who counts heads.',
            'A head count routine with a fixed cadence, and a plan for a missing student.',
            'Clothing and equipment communicated early, with spares for families who cannot provide them.',
            'Medical needs, medication and dietary requirements carried by a named adult.',
            'A wet-weather and a cancellation plan that still teaches something.',
            'Costs: no student excluded by inability to pay, with the funding route decided before the letter goes out.',
            'A photograph and data consent position that is clear before the day.',
          ],
        },
        { t: 'quote', text: 'The question is never “was it a good day out”. It is “what can these students now do or understand that they could not before, and would a classroom lesson have done it more cheaply?”', by: 'The test worth applying' },
      ],
    },
  ],
  sources: [
    'Hattie, J., Marsh, H. W., Neill, J. T. & Richards, G. E. (1997). Adventure education and Outward Bound: out-of-class experiences that make a lasting difference.',
    'Rickinson, M. et al. (2004). A Review of Research on Outdoor Learning. Field Studies Council.',
    'Waite, S. (ed.) (2017). Children Learning Outside the Classroom.',
    'Kuo, M., Barnes, M. & Jordan, C. (2019). Do experiences with nature promote learning? Frontiers in Psychology.',
  ],
  related: ['teaching/techniques/active-learning/project-based', 'teaching/subjects/science', 'teaching/techniques/methodologies/service-learning', 'teaching/philosophies/montessori-waldorf-reggio'],
}

export default guide
