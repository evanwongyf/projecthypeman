import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Students who cannot write a complex sentence cannot write a good paragraph, and no amount of planning frames will rescue them. Sentence-level instruction — sentence combining, expansion, imitation and deconstruction — is the least fashionable part of writing teaching and the part with the clearest evidence behind it.',
  nutshell: [
    '**Sentence combining** has the strongest evidence of any grammar-related writing intervention; decontextualised grammar lessons have almost none.',
    'The unit of instruction is the **sentence**, taught inside the subject’s content rather than in a separate grammar lesson.',
    'Core techniques: **combining, expanding, imitating, reducing, and sentence-type practice** with appositives, subordination and fronted elements.',
    'It works because it builds **syntactic fluency**, freeing capacity for the harder work of composing.',
    'It is subject-general: a history teacher teaching “however” and “despite” is teaching historical reasoning as much as grammar.',
  ],
  sections: [
    {
      id: 'evidence',
      title: 'Why sentence level and not grammar',
      blocks: [
        { t: 'p', text: 'Reviews from Hillocks onwards have repeatedly found that teaching grammar as a separate body of knowledge — identifying word classes, labelling clauses — produces no improvement in writing quality and occasionally a negative effect, while sentence combining produces consistent gains. The difference is that one teaches about sentences and the other teaches the production of them.' },
        {
          t: 'table',
          head: ['Approach', 'Evidence for writing quality'],
          rows: [
            ['Traditional grammar instruction (labelling, parsing)', 'No reliable effect; some studies find a negative one, probably through displaced time'],
            ['Sentence combining', 'Consistent positive effects across age groups, in Graham and Perin’s meta-analysis and earlier reviews'],
            ['Explicit teaching of sentence types in context', 'Promising; closely related to combining'],
            ['Studying models and imitating', 'Positive, especially combined with explicit criteria'],
            ['Strategy instruction (SRSD)', 'The largest effects of all, at the composition level rather than the sentence level'],
          ],
        },
      ],
    },
    {
      id: 'techniques',
      title: 'The techniques',
      blocks: [
        {
          t: 'example',
          title: 'Sentence combining',
          lines: [
            { label: 'Kernels', text: 'The reaction was exothermic. It released heat. The temperature rose by twelve degrees.' },
            { label: 'Combine', text: '“The exothermic reaction released heat, raising the temperature by twelve degrees.”' },
            { label: 'Why it teaches', text: 'Students discover subordination, participial phrases and apposition by using them, and the content is the science.' },
            { label: 'Extension', text: '“Now combine them so that the temperature rise comes first. What changes in emphasis?”' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Expansion', body: 'Give a bare sentence and require specified additions: “Add a subordinate clause beginning with although.” Constrains and teaches simultaneously.' },
            { title: 'Imitation', body: 'Take a sentence from a good writer, analyse its structure, write one with the same shape about today’s content. Powerful and quick.' },
            { title: 'Reduction', body: 'Cut a wordy sentence to its core without losing meaning — the inverse skill and a good editing lesson.' },
            { title: 'Because, but, so', body: 'Hochman’s technique: one stem, three conjunctions. “The Weimar Republic was unstable because… but… so…” Reveals understanding and builds complex sentences at once.' },
            { title: 'Appositives and fronted adverbials', body: 'Named structures, practised in context, with the effect on meaning discussed rather than the label memorised.' },
            { title: 'Sentence deconstruction', body: 'Take a difficult sentence from the textbook and unpack it together. Comprehension and writing in the same five minutes.' },
          ],
        },
      ],
    },
    {
      id: 'routine',
      title: 'Building it into ordinary lessons',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Five minutes, most lessons', body: 'One sentence task on today’s content. It is practice, not a unit.' },
            { title: '2. Use the subject’s own content', body: 'The sentences should be worth writing: a claim about the source, the result of the experiment, the character’s motive.' },
            { title: '3. Share and compare', body: 'Two or three student sentences under the visualiser; discuss which is clearer and why.' },
            { title: '4. Name the move, lightly', body: '“That is an appositive — a noun phrase renaming the subject.” The label is useful shorthand once the structure is being used.' },
            { title: '5. Require it in the longer piece', body: '“Your paragraph must contain one sentence beginning with a subordinate clause.” Otherwise the practice stays isolated.' },
            { title: '6. Keep the difficulty rising', body: 'From two kernels to five, from because-but-so to concession and qualification.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The best diagnostic in writing', text: 'Ask the class to finish “The experiment failed because… but… so…”. In three sentences you can see their understanding of the content, their control of subordination and whether they can hold a qualification in mind — faster than marking thirty essays.' },
      ],
    },
    {
      id: 'cautions',
      title: 'Cautions',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Teach it inside subjects, with subject content.',
            'Keep sessions short and frequent.',
            'Insist that the sentences are true and meaningful, not grammar exercises in disguise.',
            'Connect it upward: sentences into paragraphs into whole texts, explicitly.',
          ],
          dont: [
            'Return to parsing and labelling as an end in itself.',
            'Correct every error in speech; written register is the target here.',
            'Assume students who speak fluently can write complex sentences — the two registers are learned separately.',
            'Treat complexity as the goal: the aim is control, and the best sentence is often short.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where it fits', text: 'Sentence-level work handles transcription and syntactic fluency. Strategy instruction such as SRSD handles planning and revision. Knowledge and vocabulary supply what there is to say. A writing curriculum needs all three, and most have only the third by accident.' },
      ],
    },
  ],
  sources: [
    'Graham, S. & Perin, D. (2007). Writing Next. Carnegie Corporation.',
    'Hillocks, G. (1986). Research on Written Composition.',
    'Hochman, J. & Wexler, N. (2017). The Writing Revolution.',
    'Myhill, D. et al. (2012). Re-thinking grammar: the impact of embedded grammar teaching. Research Papers in Education.',
  ],
  related: ['teaching/subjects/writing', 'teaching/taxonomies/writing-development', 'teaching/taxonomies/vocabulary-tiers', 'teaching/techniques/instruction/modelling'],
}

export default guide
