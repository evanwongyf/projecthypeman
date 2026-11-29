import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Every curriculum framework in the world lists critical thinking as an aim, and almost every attempt to teach it as a standalone skill has disappointed. The research explains why, and it also explains what can be taught instead — which turns out to be considerably more useful than the slogan.',
  nutshell: [
    'Critical thinking is **largely domain specific**: it rides on knowledge of the domain being thought about.',
    'The transferable part is small and real: **a set of moves and dispositions** — seek evidence, consider alternatives, check the source, notice your own reasoning.',
    'Teaching it works best **inside a subject**, with the subject’s own standards of evidence made explicit.',
    'Standalone courses produce gains on **tests resembling the course** and little transfer, which is the general finding about far transfer.',
    'The most teachable components are **argument structure, source evaluation, and recognising specific reasoning errors** in context.',
  ],
  sections: [
    {
      id: 'domain',
      title: 'Why it is domain specific',
      blocks: [
        { t: 'p', text: 'To think critically about a historical source you need to know what kinds of source exist, what their usual biases are, what else was happening, and what claims are plausible for that period. To think critically about a medical claim you need to know about confounding, base rates and trial design. Those are not the same skill wearing different clothes; they are different knowledge. Willingham’s argument is that the thinking process is not stored separately from the content it operates on.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The novice pattern', body: 'Novices evaluate claims by surface features — who said it, how confident they sound, whether it matches what they already believe. Experts evaluate by structure and by discipline-specific standards.' },
            { title: 'What looks like a general skill', body: 'An expert appears to think critically everywhere because they have knowledge in several domains, not because they have a transferable module.' },
            { title: 'Dispositions do generalise, a little', body: 'A willingness to look for counter-evidence and to tolerate uncertainty does seem partly general, and can be cultivated. Ability without that disposition is unused.' },
            { title: 'The implication', body: 'Teach critical thinking in every subject, using that subject’s standards, and name the moves as you do it.' },
          ],
        },
      ],
    },
    {
      id: 'teachable',
      title: 'The parts that are teachable',
      blocks: [
        {
          t: 'table',
          head: ['Component', 'What to teach', 'Where it lives'],
          rows: [
            ['Argument structure', 'Claim, evidence, reasoning, qualifier, counter-argument, rebuttal (Toulmin)', 'Every essay subject'],
            ['Source evaluation', 'Provenance, purpose, audience, corroboration, and what the source cannot tell you', 'History, geography, media, science'],
            ['Evidence standards', 'What counts as evidence here: a controlled trial, a primary source, a proof, a close reading', 'Each subject, explicitly and differently'],
            ['Causal reasoning', 'Correlation and cause, confounding, necessary and sufficient conditions, multiple causation', 'Science, history, economics'],
            ['Probabilistic reasoning', 'Base rates, sample size, conditional probability, regression to the mean', 'Mathematics, science, social science'],
            ['Specific fallacies', 'Named errors, met in context and repeatedly — not a list memorised in one lesson', 'Anywhere arguments appear'],
            ['Metacognitive habits', 'Pause, ask what would change my mind, look for the strongest opposing case', 'Everywhere, modelled by the teacher'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The strongest single move', text: 'Require students to state the best case against their own position before concluding. It is specific, teachable, works in every subject, and is the habit that most distinguishes careful reasoning from fluent assertion.' },
      ],
    },
    {
      id: 'teaching',
      title: 'Teaching it inside a subject',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Build the knowledge', body: 'There is nothing to think critically with until there is something to think about. This is not a delay before the real work; it is the substrate.' },
            { title: '2. Make the discipline’s standards explicit', body: '“In science we ask what the control was. In history we ask who wrote it and why. In maths we ask whether the argument holds for every case.”' },
            { title: '3. Model the move aloud', body: 'Think aloud through evaluating a real claim, including the moment of deciding you were wrong.' },
            { title: '4. Give structured practice', body: 'Compare two sources, find the flaw, write the counter-argument, judge which explanation is better supported.' },
            { title: '5. Vary the context', body: 'The same move on different content, so students learn to recognise when it applies — the standard route to any transfer that is achievable.' },
            { title: '6. Assess it', body: 'Credit the reasoning, not only the conclusion. If marks come only from the answer, students will stop showing the thinking.' },
          ],
        },
        {
          t: 'example',
          title: 'Four domain versions of “evaluate this claim”',
          lines: [
            { label: 'Science', text: '“Vitamin C shortens colds.” What was the comparison group, how many people, who funded it, and is the effect size worth anything?' },
            { label: 'History', text: '“The war was caused by the assassination.” Which other causes are being omitted, and what would the sources say if they could?' },
            { label: 'English', text: '“The author presents the city as hostile.” Where exactly in the text, and is there a passage that resists this reading?' },
            { label: 'Mathematics', text: '“Squaring makes a number bigger.” Is it always true? Find the cases where it is not, and state the condition precisely.' },
          ],
        },
      ],
    },
    {
      id: 'programmes',
      title: 'Standalone programmes: what the evidence shows',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Thinking skills courses', body: 'Meta-analyses find positive effects on measures resembling the taught content, with limited evidence of transfer to curriculum attainment.' },
            { title: 'CASE (Cognitive Acceleration)', body: 'One of the few with longer-run claims, reporting gains in science and beyond; replication at scale has been harder, as usual.' },
            { title: 'Philosophy for Children', body: 'Promising first trial, null second trial — the pattern discussed elsewhere in this archive.' },
            { title: 'Chess, coding, Latin', body: 'Reliable gains at the activity, little evidence of general thinking gains.' },
            { title: 'What this does not mean', body: 'Not that critical thinking cannot be taught; that it cannot be taught detached from content and then expected to attach itself to everything.' },
            { title: 'The curriculum consequence', body: 'A twenty-first-century competencies framework that is not written into subject teaching will be delivered in an assembly and assessed nowhere.' },
          ],
        },
        { t: 'quote', text: 'Critical thinking is not a skill. There is not a set of critical thinking skills that can be acquired and deployed regardless of context.', by: 'Daniel Willingham, Critical Thinking: Why Is It So Hard to Teach? (2007)' },
      ],
    },
  ],
  sources: [
    'Willingham, D. T. (2007). Critical thinking: why is it so hard to teach? American Educator.',
    'Abrami, P. C. et al. (2015). Strategies for teaching students to think critically: a meta-analysis. Review of Educational Research.',
    'Toulmin, S. (1958). The Uses of Argument.',
    'Adey, P. & Shayer, M. (1994). Really Raising Standards — the CASE programme.',
  ],
  related: ['teaching/theories/transfer-of-learning', 'teaching/concepts/twenty-first-century-competencies', 'teaching/techniques/questioning/socratic', 'teaching/techniques/methodologies/philosophy-for-children'],
}

export default guide
