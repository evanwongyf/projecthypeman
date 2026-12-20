import type { Guide } from '../../../guide'
import { LURES } from '../../../../teaching/mind'

const guide: Guide = {
  intro:
    'A multiple-choice question asks a pupil to read four statements, of which three are false, and attend to all of them carefully enough to choose between them. Roediger and Marsh asked the obvious follow-up question — what happens to the three false ones? — and found that some of them stick. The testing effect is real and large; so is the cost, and the cost grows with the number of plausible distractors on the paper. Their conclusion was blunt: multiple-choice testing may inadvertently lead to the creation of false knowledge.',
  nutshell: [
    'Taking a multiple-choice test improves later recall of the tested facts. That part is well established.',
    'It also increases the chance that later answers are **the distractors from that test**.',
    'The cost is dose-dependent: more lures read means a smaller benefit and more intrusions.',
    'Both effects persist for at least a week.',
    'Feedback raises the benefit and reduces the cost. It is the one mitigation with direct evidence.',
  ],
  sections: [
    {
      id: 'the-findings',
      title: 'The two findings, in the authors\u2019 words',
      blocks: [
        {
          t: 'callout',
          tone: 'note',
          title: 'Read this first',
          text:
            'Neither primary paper could be obtained in full for this page. The two abstracts below are quoted verbatim from PubMed. Nothing appears anywhere on this page that is not contained in them, in Kalyuga-style secondary reporting, or clearly marked as illustration.',
        },
        { t: 'quote', text: LURES.abstract2005, by: 'Roediger & Marsh (2005), JEP:LMC 31(5), 1155-1159 — abstract' },
        { t: 'quote', text: LURES.abstract2010, by: 'Fazio, Agarwal, Marsh & Roediger (2010), Memory & Cognition 38(4), 407-418 — abstract' },
      ],
    },
    {
      id: 'mechanism',
      title: 'Why a rejected answer still gets learned',
      blocks: [
        { t: 'p', text: LURES.mechanism },
        {
          t: 'p',
          text:
            'The 2010 paper\u2019s framing is that recollection drives both directions. Recollection is the retrieval of a specific prior episode — "I have seen this statement before, in this context". That is exactly what makes the correct answer available on a later test, and exactly what makes a lure available, because the lure was also seen, in the same context, a few seconds apart. What recollection does not reliably carry is the *tag* saying which of the four it was.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What helps', body: 'The learner attempted retrieval, generated or evaluated candidate answers, and committed to one. That effortful evaluation is the engine of the testing effect.' },
            { title: 'What hurts', body: 'The same evaluation was applied to three false statements. Each was read, held, considered against memory, and rejected — which is a great deal of processing for a falsehood to receive.' },
            { title: 'Why plausibility is the problem', body: 'An implausible distractor is dismissed without evaluation and costs nothing. A good distractor is one the learner has to think about, and thinking about it is what makes it stick. Good distractors are, by construction, the harmful ones.' },
            { title: 'Why delay does not save you', body: 'The 2010 study tested after a week. Delay shrank both effects, and both were still there — particularly when the multiple-choice test had itself been delayed.' },
          ],
        },
      ],
    },
    {
      id: 'dose',
      title: 'The dose-response relation',
      blocks: [
        { t: 'p', text: LURES.doseResponse },
        { t: 'mind-lab', viz: 'lures-tradeoff' },
        {
          t: 'callout',
          tone: 'warn',
          title: 'That figure is an illustration',
          text:
            'The two curves show the *direction* of the two reported findings. No published function exists for either, and the coefficients are invented. Treat the crossing point as a drawing, not a recommendation.',
        },
      ],
    },
    {
      id: 'application',
      title: 'What to do about it',
      blocks: [
        { t: 'p', text: LURES.feedback },
        {
          t: 'steps',
            items: [
            { title: 'Give feedback, always, and soon', body: 'This is the only mitigation with direct evidence behind it. An unmarked multiple-choice quiz taken for practice is the worst configuration available: all of the lure exposure, none of the correction.' },
            { title: 'Cut the option count', body: 'Three options instead of five removes two plausible falsehoods per question. The psychometric literature finds three-option items perform about as well as four or five, so this costs little.' },
            { title: 'Make the wrong options wrong, not nearly right', body: 'The deliberately subtle distractor is pedagogically the most dangerous. Save that device for diagnostic questions where you specifically want to detect a misconception — and then address the misconception.' },
            { title: 'Prefer short-answer where the format allows it', body: 'Cued recall produces the testing benefit with no lure exposure at all. Multiple choice is a marking convenience, and this is one of its costs.' },
            { title: 'Correct the specific lure, not just the item', body: 'Because the intrusion is of a particular false statement, feedback that merely gives the right answer leaves the lure uncorrected. Say why the attractive wrong one is wrong.' },
            { title: 'Watch for lure-shaped errors', body: 'An unexpected wrong answer that happens to be option C from a quiz three weeks ago is not a random slip; it is this effect, and it tells you the quiz taught it.' },
          ],
        },
        {
          t: 'example',
          title: 'A diagnostic question, used two ways',
          lines: [
            { label: 'The item', text: '"In the equation 2x + 6 = 14, the first step is: (A) subtract 6 (B) divide by 2 (C) subtract 2 (D) divide by 6."' },
            { label: 'Used badly', text: 'Set as part of a 30-question practice paper, self-marked, no discussion. Three pupils will later divide by 2 first because they met that statement in a context where it was presented as a candidate truth.' },
            { label: 'Used well', text: 'Four hands up for each option, then a discussion of exactly why B fails here and when it would not. The distractors are the lesson rather than a side effect of it.' },
            { label: 'The difference', text: 'Not the question. The question is good. What differs is whether the false statements were corrected or merely encountered.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Mark it, and mark it quickly.',
            'Use three options rather than five where the format allows.',
            'Explain why each attractive distractor is wrong.',
            'Use cued recall when the purpose is practice rather than measurement.',
          ],
          dont: [
            'Do not read this as an argument against multiple choice. The positive testing effect in the 2005 study was large.',
            'Do not leave practice papers unmarked, or marked only as a total.',
            'Do not add a fifth option to make the item harder.',
            'Do not assume an intrusion is carelessness. It may be something the paper taught.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...LURES.caveats] },
        {
          t: 'p',
          text:
            'One more limit worth stating. The experiments use general-knowledge facts with single-word answers, where a distractor is a complete, self-contained false proposition that can be stored as such. Much classroom multiple choice tests procedures, interpretations and applications, where "the wrong option" is not a storable fact in the same way. Whether the effect is as large there is unknown, and the honest position is that it is plausible rather than demonstrated.',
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
            'Every wrong option is a lie you asked the class to read carefully — so use fewer of them, and always tell them afterwards which one was the lie and why.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/assessment/formative-summative', note: 'Where low-stakes quizzing sits' },
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'The benefit side of this trade' },
            { path: 'teaching/assessment/feedback-timing', note: 'When the correction should arrive' },
            { path: 'teaching/techniques/questioning/hinge-questions', note: 'Distractors used deliberately, as diagnosis' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Roediger, H. L., & Marsh, E. J. (2005). The positive and negative consequences of multiple-choice testing. JEP: Learning, Memory, and Cognition, 31(5), 1155-1159. — ABSTRACT ONLY (PubMed 16248758), quoted above verbatim.',
    'Fazio, L. K., Agarwal, P. K., Marsh, E. J., & Roediger, H. L. (2010). Memorial consequences of multiple-choice testing on immediate and delayed tests. Memory & Cognition, 38(4), 407-418. — ABSTRACT ONLY (PubMed 20516221), quoted above verbatim.',
    'Butler, A. C., & Roediger, H. L. (2008). Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing. Memory & Cognition, 36, 604-616. — the feedback finding.',
    'Rodriguez, M. C. (2005). Three options are optimal for multiple-choice items: a meta-analysis of 80 years of research. Educational Measurement, 24, 3-13. — the option-count result.',
  ],
  related: [
    'teaching/assessment/formative-summative',
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/assessment/feedback-timing',
    'teaching/techniques/questioning/hinge-questions',
  ],
}

export default guide
