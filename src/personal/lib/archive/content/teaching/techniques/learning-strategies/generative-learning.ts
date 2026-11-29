import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Fiorella and Mayer gathered the evidence on what learners can do *with* material to understand it, and found eight strategies that work by the same mechanism: selecting what matters, organising it into a structure, and integrating it with what is already known. The list is short, the evidence for each is separately testable, and most students use none of them unprompted.',
  nutshell: [
    'Eight strategies: **summarising, mapping, drawing, imagining, self-testing, self-explaining, teaching and enacting**.',
    'All work by forcing **selection, organisation and integration** — passive review does none of the three.',
    'Each needs **training**: students given the instruction without the technique produce poor summaries and useless maps.',
    'They are **generative**, so they cost effort and time; use them on material that matters, not on everything.',
    'Self-explanation and teaching others have the strongest and most consistent evidence of the eight.',
  ],
  sections: [
    {
      id: 'eight',
      title: 'The eight, with what the evidence says',
      blocks: [
        {
          t: 'table',
          head: ['Strategy', 'What the learner does', 'Evidence', 'Training needed'],
          rows: [
            ['Summarising', 'Writes a short account in their own words', 'Moderate; strongly dependent on quality', 'High — most students list rather than summarise'],
            ['Mapping', 'Builds a concept map, knowledge map or matrix', 'Moderate; best for relationships between ideas', 'High — maps without labelled links are decoration'],
            ['Drawing', 'Sketches the process or structure described in text', 'Moderate; strong in science', 'Moderate — needs a prompt about what to include'],
            ['Imagining', 'Mentally visualises the described situation', 'Small to moderate; cheapest of all', 'Low'],
            ['Self-testing', 'Retrieves without looking', 'Strong and the most robust', 'Low, but habit is the obstacle'],
            ['Self-explaining', 'Explains each step to themselves, asking why', 'Strong', 'Moderate — prompts needed at first'],
            ['Teaching', 'Explains to a real or expected audience', 'Strong, including the expectancy effect of merely preparing to teach', 'Moderate'],
            ['Enacting', 'Acts it out or manipulates objects', 'Moderate, mainly younger learners and concrete material', 'Low'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The protégé effect', text: 'Students who study expecting to teach someone else learn more than students expecting a test, even when the teaching never happens. Telling a class “two of you will explain this to the group in ten minutes” is free.' },
      ],
    },
    {
      id: 'teaching-them',
      title: 'Teaching the strategies properly',
      blocks: [
        {
          t: 'example',
          title: 'Turning “write a summary” into something that works',
          lines: [
            { label: 'Weak instruction', text: '“Summarise this page.” Produces a shortened copy, in the original words, in the original order.' },
            { label: 'Rule 1', text: 'Delete trivial and redundant material.' },
            { label: 'Rule 2', text: 'Replace lists with a category word: “oak, pine, birch” becomes “trees”.' },
            { label: 'Rule 3', text: 'Find or invent a topic sentence for each paragraph.' },
            { label: 'Constraint', text: '“Twenty-five words. No sentence may appear in the original.”' },
            { label: 'Check', text: 'Swap with a partner: can they reconstruct the main points from your summary alone?' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Self-explanation prompts', body: '“Why is that step necessary?” “What would happen if it were left out?” “How does this relate to the previous line?” Chi’s research shows prompted self-explanation outperforms spontaneous study substantially.' },
            { title: 'Mapping that works', body: 'Insist on labelled links — “causes”, “is a type of”, “contradicts”. An unlabelled bubble diagram carries almost no information.' },
            { title: 'Drawing with a target', body: 'Give the elements that must appear. Free drawing from text often produces decoration; constrained drawing produces a model.' },
            { title: 'Teaching as a routine', body: 'Pairs, one teaches a section without notes, the other questions. Rotate. Five minutes, and it reveals gaps instantly.' },
            { title: 'Combining them', body: 'Self-test, then self-explain the items you got wrong, then summarise. The combination targets all three processes.' },
            { title: 'Knowing when not to', body: 'Generative strategies are expensive. For material that only needs recognition, retrieval practice alone is enough.' },
          ],
        },
      ],
    },
    {
      id: 'students',
      title: 'What students actually do instead',
      blocks: [
        { t: 'p', text: 'Surveys of study habits find rereading and highlighting at the top of almost every list, and self-testing and self-explanation near the bottom. Dunlosky’s review rated the popular strategies as low utility and the unpopular ones as high utility — which means the single most useful thing a school can do is change what students do when they revise, not how long they do it for.' },
        {
          t: 'bars',
          title: 'Utility ratings, after Dunlosky and colleagues (indexed, not effect sizes)',
          unit: '',
          decimals: 0,
          items: [
            { label: 'Practice testing', value: 100, note: 'High utility' },
            { label: 'Distributed practice', value: 100, note: 'High utility' },
            { label: 'Self-explanation', value: 65, note: 'Moderate' },
            { label: 'Interleaved practice', value: 65, note: 'Moderate' },
            { label: 'Elaborative interrogation', value: 65, note: 'Moderate' },
            { label: 'Summarisation', value: 35, note: 'Low as typically done' },
            { label: 'Highlighting', value: 15, note: 'Low utility' },
            { label: 'Rereading', value: 15, note: 'Low utility' },
          ],
          caption: 'An indexed rendering of the review’s categories, not numerical effect sizes. Note that the two most popular strategies are at the bottom.',
        },
        { t: 'callout', tone: 'warn', title: 'Why students resist', text: 'Generative strategies feel harder and produce more visible errors, so students rate them as less effective — the fluency illusion again. Showing a class their own delayed-test data after two weeks of each method is more persuasive than any explanation.' },
      ],
    },
  ],
  sources: [
    'Fiorella, L. & Mayer, R. E. (2015). Learning as a Generative Activity. Cambridge University Press.',
    'Dunlosky, J. et al. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest.',
    'Chi, M. T. H. et al. (1994). Eliciting self-explanations improves understanding. Cognitive Science.',
    'Brown, A. L. & Day, J. D. (1983). Macrorules for summarizing texts. Journal of Verbal Learning and Verbal Behavior.',
  ],
  related: ['teaching/techniques/learning-strategies/retrieval-practice', 'teaching/techniques/learning-strategies/elaboration', 'teaching/techniques/learning-strategies/feynman', 'teaching/theories/multimedia-learning'],
}

export default guide
