import type { Guide } from '../../../../guide'
import { FORESIGHT } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Ask a pupil, with their notes open in front of them, whether they know this. They will say yes, and they will mean it. The judgement is not lazy and it is not bravado: it is a reasonable inference from the evidence available, which is that the material in front of them makes perfect sense. The problem is that the evidence available at study includes the answer, and the evidence available at test will not. Koriat and Bjork called this foresight bias, and described it as the mirror image of hindsight bias.',
  nutshell: [
    'Learners judge their learning while looking at the answer, and fail to discount it.',
    'So the judgement is about how well the material **makes sense now**, not about how retrievable it will be.',
    'In the key experiment, learners predicted 75.7% and recalled 60.3% — on pairs that looked exactly as related as a set they were perfectly calibrated on.',
    'The remedy and the diagnosis are the same thing: take the answer away before asking how well it is known.',
    'A delayed judgement fixes it, but **only** when cued by the question alone — the condition teachers usually violate.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'quote', text: FORESIGHT.definition, by: "Koriat & Bjork (2005), JEP: Learning, Memory, and Cognition" },
        { t: 'p', text: FORESIGHT.mirror },
        {
          t: 'callout',
          tone: 'note',
          title: 'The tappers and listeners study',
          text: FORESIGHT.tappers + ' The tapper cannot unhear the tune. The learner cannot unsee the answer.',
        },
      ],
    },
    {
      id: 'the-experiments',
      title: 'Three experiments',
      blocks: [
        { t: 'mind-lab', viz: 'foresight-bars' },
        {
          t: 'table',
          caption: 'Koriat & Bjork (2005). Hebrew-speaking undergraduates, n = 16 to 24 per experiment.',
          head: ['Experiment', 'Setup', 'Result'],
          rows: FORESIGHT.experiments.map((e) => [e.name, e.setup, e.result]),
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Why experiment 3 is the one that matters for teaching',
          text:
            'Experiment 2 uses a property of the language — which word elicits which — that a teacher cannot control. Experiment 3 uses pairs that have no pre-existing relation at all and merely *look* connected once they are side by side: nurse and wife, citizen and tax. Those produced inflated judgements while genuinely related pairs did not. A page of well-organised notes, where everything visibly connects to everything, is precisely the a posteriori case.',
        },
      ],
    },
    {
      id: 'why',
      title: 'Why the judgement is reasonable and still wrong',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What the learner uses', body: 'The fluency of the pair in front of them: how easily the second term follows from the first *while both are visible*. This is a genuinely informative cue — easy-to-process material really is better learned, on average.' },
            { title: 'What the test will use', body: 'The first term alone. Whether it can generate the second from nothing. The visible connection that made everything feel coherent is exactly what is subtracted.' },
            { title: 'Why it is not stupidity', body: 'The cue is diagnostic in most of the cases a learner meets. The bias appears for *particular materials* — a posteriori relations, backward associations — and not for others, which is why learners cannot learn their way out of it by trying harder.' },
            { title: 'Why re-reading feels productive', body: 'Re-reading maximises exactly the cue the judgement runs on. Each pass is more fluent than the last, so the judgement rises while retrievability barely moves.' },
          ],
        },
        {
          t: 'p',
          text:
            'Note a consequence that matters more than the bias itself: judgements drive study decisions. A learner who judges an item known stops studying it. So the bias does not merely produce a wrong prediction, it produces a wrong allocation of time, and it withdraws time from exactly the items whose apparent coherence is an artefact of the page.',
        },
      ],
    },
    {
      id: 'the-remedy',
      title: 'The remedy, and its small print',
      blocks: [
        { t: 'p', text: FORESIGHT.delayedJol },
        {
          t: 'steps',
          items: [
            { title: 'Cover the answer', body: 'Not a figure of speech. Physically. The entire effect is produced by the answer being visible at the moment of judgement.' },
            { title: 'Insert a delay', body: 'The delayed-judgement finding requires a gap between study and judgement. A judgement made immediately, even cued correctly, is contaminated by what is still in working memory.' },
            { title: 'Cue with the question alone', body: 'This is the condition most often broken. "How well do you know this?" asked of a flashcard with both sides up is an immediate, intact-pair judgement — the worst case in the literature.' },
            { title: 'Let the judgement be checked', body: 'Predict, then attempt, then compare. The comparison is what calibrates; the prediction alone teaches nothing.' },
            { title: 'Beware of neat notes', body: 'Where everything on the page visibly hangs together, every item will feel known. That is the a posteriori condition, and it is produced by good note-making.' },
          ],
        },
        {
          t: 'example',
          title: 'Two ways to end a revision lesson',
          lines: [
            { label: 'The usual way', text: '"Look back over your notes and RAG-rate each topic on how confident you are." Notes open, answers visible, judgement immediate.' },
            { label: 'What is measured', text: 'How coherent the notes look. Which is a property of the notes.' },
            { label: 'The alternative', text: 'A list of questions with no answers. For each: predict yes or no. Then close the list, attempt all of them, mark, and compare the prediction column with the result column.' },
            { label: 'What is measured', text: 'Retrievability from a cue, which is what the exam measures.' },
            { label: 'The by-product', text: 'The comparison is itself feedback on the pupil\u2019s monitoring, which is the only way they find out their judgements are unreliable.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...FORESIGHT.caveats] },
        {
          t: 'p',
          text:
            'A structural limitation: this literature studies paired associates because they allow precise control of the relation between cue and target. Almost nothing a pupil learns is a paired associate. Whether an essay plan, a procedure or a conceptual explanation has an "a posteriori relation" in the relevant sense is an open question, and the extension is made by analogy rather than by evidence.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Do not conflate this with Dunning-Kruger',
          text:
            'This is not about poor performers overrating themselves in general. It is a specific, materials-driven miscalibration that appears in good learners and poor ones alike, for some item types and not others, and that disappears when the answer is covered.',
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
            'Nobody can judge whether they know something while they are looking at the answer — so cover it, wait, and ask them to predict before they try.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/underconfidence-with-practice', note: 'The same judgements, going wrong the other way' },
            { path: 'teaching/techniques/learning-strategies/metacognition', note: 'Monitoring and control, generally' },
            { path: 'teaching/theories/illusion-of-explanatory-depth', note: 'The same illusion for explanations' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'The activity that corrects the judgement' },
          ],
        },
      ],
    },
  ],
  sources: [
    "Koriat, A., & Bjork, R. A. (2005). Illusions of competence in monitoring one's knowledge during study. JEP: Learning, Memory, and Cognition, 31(2), 187-194. — read in full; every number above is printed in it.",
    'Koriat, A. (1997). Monitoring one\u2019s own knowledge during study: a cue-utilization approach to judgments of learning. JEP:General, 126, 349-370. — reanalysed in the 2005 paper.',
    'Nelson, T. O., & Dunlosky, J. (1991). When people\u2019s judgments of learning are extremely accurate at predicting subsequent recall. Psychological Science, 2, 267-270. — the delayed-JOL effect.',
    'Newton, E. L. (1990). The rocky road from actions to intentions. Doctoral dissertation, Stanford University. — the tappers and listeners study.',
  ],
  related: [
    'teaching/techniques/learning-strategies/underconfidence-with-practice',
    'teaching/techniques/learning-strategies/metacognition',
    'teaching/theories/illusion-of-explanatory-depth',
    'teaching/techniques/learning-strategies/retrieval-practice',
  ],
}

export default guide
