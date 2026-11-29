import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Creativity is the aim schools most often claim and least often define. The research literature has a working definition, a measurement tradition with known weaknesses, a clear finding about the role of knowledge, and a largely negative verdict on the idea that creativity is a general capacity that can be trained in the abstract.',
  nutshell: [
    'The standard definition: something **novel** and **appropriate** to the task or domain. Both halves are required.',
    'Four C model: **mini-c** (personal insight), **little-c** (everyday), **Pro-C** (professional), **Big-C** (eminent). Schools work in the first two.',
    'Creativity is **domain specific**: a creative chemist is not thereby a creative choreographer, and knowledge is a precondition rather than an obstacle.',
    '**Divergent thinking tests** (Torrance) measure one component and predict real creative achievement only weakly.',
    'What can be taught: **domain knowledge, technique, problem finding, tolerance of unfinished work, and deliberate constraint**.',
  ],
  sections: [
    {
      id: 'definition',
      title: 'Definition and the four Cs',
      blocks: [
        {
          t: 'levels',
          caption: 'Kaufman and Beghetto’s four Cs. Teaching aims at the first two and prepares a small number of people for the third.',
          items: [
            { name: 'Mini-c', body: 'Personally novel insight: a student sees for the first time why the method works. Not new to the world, and genuinely creative for them.' },
            { name: 'Little-c', body: 'Everyday creativity: an original solution, a good piece of writing, an inventive experimental design. Where school assessment sits.' },
            { name: 'Pro-C', body: 'Professional-level creative contribution, typically after a decade of domain work.' },
            { name: 'Big-C', body: 'Eminent, field-changing creativity. Rare, retrospective, and not a useful target for a lesson.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Novel is not enough', text: 'An answer nobody has given before is not creative if it does not work. The appropriateness criterion is what separates creativity from randomness, and it is the half that school tasks most often forget to require.' },
      ],
    },
    {
      id: 'knowledge',
      title: 'Knowledge and creativity',
      blocks: [
        { t: 'p', text: 'The romantic view holds that knowledge constrains creativity and that children are at their most creative before schooling trains it out of them. The research points the other way: creative achievement in every studied domain rests on extensive domain knowledge, usually a decade of it, and the appearance of effortless originality is a chunking effect.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The ten-year rule', body: 'Studies of eminent creative figures find roughly a decade of immersion before major contributions, in music, science, mathematics and the arts alike.' },
            { title: 'Combination needs components', body: 'Creative ideas recombine existing elements. The more elements held in long-term memory, and the better organised, the more combinations are available.' },
            { title: 'Constraints help', body: 'Open briefs often produce less original work than tight ones. A constraint forces exploration away from the first obvious answer.' },
            { title: 'Fixation is real', body: 'Being shown an example makes people produce variations of it. Where originality matters, delay the exemplar or show several contrasting ones.' },
            { title: 'Incubation', body: 'Breaks from a problem produce solutions at a modest but measurable rate. An argument for returning to work rather than finishing it in one sitting.' },
            { title: 'The school tension', body: 'Creativity needs time, failure and redrafting — three things a crowded, assessed curriculum supplies least.' },
          ],
        },
      ],
    },
    {
      id: 'measuring',
      title: 'Measurement, and why it is shaky',
      blocks: [
        {
          t: 'table',
          head: ['Measure', 'What it does', 'Limitation'],
          rows: [
            ['Torrance Tests of Creative Thinking', 'Scores fluency, flexibility, originality and elaboration on divergent-thinking tasks', 'Measures one component; predicts real-world creative achievement weakly; coachable'],
            ['Alternate uses task', 'Count and originality of uses for a common object', 'Fast and unreliable as an individual measure'],
            ['Consensual assessment technique', 'Expert judges rate actual products for creativity', 'The best validity; expensive and domain bound'],
            ['Portfolios and achievement inventories', 'Record of actual creative output', 'Strong face validity; confounded with opportunity and resource'],
            ['Self-report of creative self-efficacy', 'Beliefs about own creativity', 'Predicts willingness to attempt, not quality'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'The “creativity crisis” claim', text: 'Reports of falling Torrance scores among American children have been widely cited as evidence that schooling kills creativity. The measure’s weak link to real creative achievement makes that inference much shakier than the headlines suggested.' },
      ],
    },
    {
      id: 'teaching',
      title: 'What a teacher can actually do',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Teach the domain knowledge and the technique properly; they are the raw material, not the enemy.',
            'Set tasks with real constraints and a genuine problem, rather than “be creative”.',
            'Require both criteria: original and good, with the standard for good made explicit.',
            'Teach problem finding, not only problem solving — ask students to generate the questions.',
            'Build in time for unfinished work, drafts and returning after a break.',
            'Show multiple contrasting exemplars rather than one, or none until after the first attempt, to limit fixation.',
            'Make failure cheap: low-stakes attempts, visible teacher failures, no grade on first drafts.',
            'Assess the process and the product, and resist rewarding neat conformity in work that asked for originality.',
          ],
        },
        {
          t: 'example',
          title: 'Two briefs for the same lesson',
          lines: [
            { label: 'Weak', text: '“Design a poster about recycling. Be creative.”' },
            { label: 'Strong', text: '“Design a sign that makes people in this corridor put the right item in the right bin. You may use at most eight words. It must work from three metres away. Test it on two people and redraft.”' },
            { label: 'Why', text: 'Constraints, a real problem, a measurable standard of appropriateness, and a redraft. Originality becomes necessary rather than requested.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kaufman, J. C. & Beghetto, R. A. (2009). Beyond big and little: the four C model of creativity. Review of General Psychology.',
    'Amabile, T. M. (1996). Creativity in Context.',
    'Baer, J. (2015). Domain Specificity of Creativity. Academic Press.',
    'Sawyer, R. K. (2012). Explaining Creativity: The Science of Human Innovation, 2nd edition.',
  ],
  related: ['teaching/taxonomies/williams-creativity', 'teaching/theories/expertise', 'teaching/techniques/methodologies/critique-and-redrafting', 'teaching/concepts/twenty-first-century-competencies'],
}

export default guide
