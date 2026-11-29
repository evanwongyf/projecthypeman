import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Project Follow Through was the largest educational experiment ever run: begun in 1967 in the United States, it compared about twenty approaches to teaching disadvantaged children across some 180 communities and roughly 70,000 children, at a cost of nearly a billion dollars. Its results were clear, unpopular and largely ignored, which makes it a case study about evidence and politics as much as about teaching.',
  nutshell: [
    'The comparison was between **basic skills**, **cognitive** and **affective** models of early education.',
    'Direct Instruction (Engelmann and Becker) came out **first on basic skills, first on cognitive measures, and first on self-esteem** — the last being the opposite of what its critics predicted.',
    'Several child-centred models produced results **below the control group** on basic skills.',
    'The findings were contested on methodology, were not widely adopted, and the debate has run ever since.',
    'What travels: **explicit, carefully sequenced instruction with high success rates works for disadvantaged beginners** — and evidence alone does not change practice.',
  ],
  sections: [
    {
      id: 'design',
      title: 'What was actually done',
      blocks: [
        { t: 'p', text: 'Follow Through began as an extension of Head Start into the first years of school. Lacking funding to serve everyone, it was reframed as a planned variation experiment: sponsors brought a model, communities chose one, and the models were compared on common measures through to the end of grade 3. Evaluation was carried out by Abt Associates and reported in 1977.' },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Basic skills models', body: 'Direct Instruction, behaviour analysis, Southwest Lab. Explicit teaching of decoding, arithmetic and language, scripted and fast paced, with frequent checking.' },
            { title: 'Cognitive models', body: 'Cognitively Oriented Curriculum (HighScope), Florida Parent Education, TEEM. Aimed at thinking skills and problem solving.' },
            { title: 'Affective models', body: 'Bank Street, Open Education, Responsive Education. Aimed at self-concept, attitudes and child-led discovery.' },
          ],
        },
      ],
    },
    {
      id: 'results',
      title: 'The results',
      blocks: [
        {
          t: 'bars',
          title: 'Abt 1977: models above (+1) or below (−1) the comparison group, by outcome domain',
          decimals: 0,
          unit: '',
          zero: true,
          items: [
            { label: 'Direct Instruction — basic skills', value: 1 },
            { label: 'Direct Instruction — cognitive', value: 1 },
            { label: 'Direct Instruction — affective', value: 1 },
            { label: 'Behaviour analysis — basic skills', value: 1 },
            { label: 'Cognitive models — basic skills', value: -1 },
            { label: 'Affective models — basic skills', value: -1 },
            { label: 'Affective models — affective outcomes', value: -1, note: 'Below the control group on the measure they targeted' },
          ],
          caption: 'Simplified: +1 means the model’s sites generally scored above the comparison group on that domain, −1 below. The striking finding was that models aimed at self-esteem did not produce it, and the model aimed at basic skills did.',
        },
        { t: 'callout', tone: 'note', title: 'Why self-esteem followed achievement', text: 'The usual explanation offered by the Direct Instruction team: children who can read feel better about school than children who have been encouraged to feel good about not being able to read yet. Whatever the mechanism, the direction of the finding surprised almost everyone.' },
      ],
    },
    {
      id: 'criticism',
      title: 'The objections, taken seriously',
      blocks: [
        {
          t: 'table',
          head: ['Objection', 'Substance', 'Counter'],
          rows: [
            ['Sites were not randomly assigned', 'Communities chose models; populations differed', 'Analyses adjusted for intake; the pattern held across many sites'],
            ['Models were not implemented faithfully everywhere', 'True, and variable', 'Weak implementation would dilute all models, not favour one'],
            ['The tests favoured basic skills', 'Partly: standardised tests measure what DI teaches', 'DI also led on the cognitive and affective measures, which it did not target'],
            ['The unit of analysis was wrong', 'A real statistical dispute about sites versus children', 'Reanalyses have broadly supported the original direction'],
            ['It was about a specific scripted programme', 'Yes — DISTAR, not “direct instruction” in general', 'The generic lesson is about explicitness and sequencing, not the script'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Direct Instruction versus direct instruction', text: 'Capitalised, it is Engelmann’s specific, scripted, tightly sequenced programme. Uncapitalised, it means teacher-led explicit teaching in general. Arguments about Follow Through frequently confuse the two, and the evidence base differs.' },
      ],
    },
    {
      id: 'legacy',
      title: 'What happened next',
      blocks: [
        { t: 'p', text: 'Despite the results, Direct Instruction was not widely adopted and in several places funding moved elsewhere. Later meta-analyses of Direct Instruction programmes — including a large 2018 synthesis by Stockard and colleagues covering fifty years of studies — report consistently positive effects across reading, maths and language, for general and special education populations. The gap between that evidence base and its uptake remains one of the most-cited examples of research failing to reach practice.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What travels', body: 'Explicit teaching of components; small steps; high success rates; immediate correction; cumulative review; careful sequencing of examples.' },
            { title: 'What does not travel automatically', body: 'The scripts themselves, which depend on training, fidelity and materials; and the assumption that what works for beginners works identically for advanced learners.' },
            { title: 'Why adoption failed', body: 'Teacher autonomy and distaste for scripts; the association with behaviourism; political and ideological commitments; and the fact that evidence rarely overcomes professional identity.' },
            { title: 'The wider lesson', body: 'Running the experiment is the easy part. Follow Through is the standing reminder that implementation, belief and professional culture decide what actually happens in classrooms.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Stebbins, L. et al. (1977). Education as Experimentation: A Planned Variation Model. Abt Associates.',
    'Engelmann, S. (2007). Teaching Needy Kids in Our Backward System.',
    'Stockard, J., Wood, T. W., Coughlin, C. & Rasplica Khoury, C. (2018). The effectiveness of Direct Instruction curricula: a meta-analysis of a half century of research. Review of Educational Research, 88(4).',
    'Watkins, C. L. (1997). Project Follow Through: A Case Study of Contingencies Influencing Instructional Practices of the Educational Establishment.',
  ],
  related: ['teaching/techniques/instruction/rosenshine', 'teaching/case-studies/perry-preschool', 'teaching/philosophies/essentialism', 'teaching/case-studies/reading-wars'],
}

export default guide
