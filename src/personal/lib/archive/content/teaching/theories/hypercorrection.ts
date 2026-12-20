import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Every teacher carries an intuition that a confidently held wrong idea is the hardest thing to shift. For general knowledge, the opposite is true. The errors people are most certain about are the ones most likely to be corrected and to stay corrected. The effect has replicated across adults, children and classrooms since 2001, it has three competing mechanisms with evidence behind each, and it turns the confident wrong answer from a problem into the best moment in the lesson.',
  nutshell: [
    'Give corrective feedback on errors and the **high-confidence** errors are corrected more often than the low-confidence ones.',
    'Named by **Butterfield and Metcalfe (2001)**, JEP:LMC 27(6), 1491–1494; first noticed by **Kulhavy (1977)** in a review of written feedback.',
    'Three mechanisms, all supported: **surprise** draws attention to the feedback, **partial knowledge** means the right answer was half there, and **curiosity** about the clash drives processing.',
    'Metcalfe and Finn (2011): when people said they **knew it all along** after a high-confidence error, converging tests showed they were right.',
    'Fazio and Marsh (2009): people remembered even the **surface appearance** of feedback better when it did not match expectations.',
    'Eich, Stern and Metcalfe: **older adults** show a diminished effect — the link between confidence in an error and correction was not significantly above zero.',
    'It requires feedback to actually arrive, close to the error. Without that, the confident error is just a confident error.',
  ],
  sections: [
    {
      id: 'history',
      title: 'How it was found',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1977 — Kulhavy notices it',
              body: 'Reviewing research on written feedback, Raymond Kulhavy observed that students who had answered confidently and wrongly were the ones most likely to remember the correction. The observation sat largely unused for twenty-four years.',
            },
            {
              title: '2001 — Butterfield and Metcalfe name it',
              body: 'The paradigm is simple enough to run in a classroom. Participants answer general-knowledge questions, rate their confidence in each answer, receive the correct answers, and are retested on the items they got wrong. Errors made with high confidence were corrected more often. The paper is **Journal of Experimental Psychology: Learning, Memory, and Cognition** 27(6), 1491–1494.',
            },
            {
              title: '2006 — the surprising-ness question',
              body: 'Metcalfe and Butterfield returned to it in **Metacognition and Learning**, starting from the natural presupposition — that an error held with great confidence should take great effort to overwrite — and concluding the reverse: those were among the easiest errors to correct.',
            },
            {
              title: '2009 — surprise as the mechanism',
              body: 'Fazio and Marsh showed that participants remembered the surface features of feedback — how it looked, where it appeared — better when the feedback did not match expectations, and remembered the content better too. Surprise is doing work before any comprehension happens.',
            },
            {
              title: '2011 — "did they know it all along?"',
              body: 'Metcalfe and Finn tested whether the familiar feeling of having known it was hindsight bias or real partial knowledge. Four converging measures said it was real knowledge.',
            },
            {
              title: '2012 — the boundary condition',
              body: 'Eich, Stern and Metcalfe compared older with younger adults. Older adults had higher overall accuracy and intact basic metacognition, but their hypercorrection effect was diminished to the point of not differing significantly from zero. The first population shown to be selectively impaired on this particular task.',
            },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The shape of the effect',
      blocks: [
        { t: 'law-lab', viz: 'hypercorrection-curve' },
        {
          t: 'table',
          head: ['Study', 'What it tested', 'What it showed'],
          rows: [
            ['Butterfield & Metcalfe (2001)', 'Confidence in an error against the chance of correcting it at retest', 'High-confidence errors corrected more often. The effect is named here'],
            ['Fazio, Marsh et al. (2009)', 'Memory for feedback that did and did not match expectations', 'Better memory for the appearance of surprising feedback, and for its content'],
            ['Metcalfe & Finn (2011), Exp. 1', 'Did people claim to have "known it all along"?', 'More often after high-confidence errors than low-confidence ones'],
            ['Metcalfe & Finn (2011), Exp. 2', 'Second-guess multiple choice; generate after being told "wrong, try again"', 'Both more successful after high-confidence errors'],
            ['Metcalfe & Finn (2011), Exp. 3', 'Two-letter cue; letters revealed one at a time', 'More correct answers from the cue, and fewer letters needed, after high-confidence errors'],
            ['Eich, Stern & Metcalfe (2012)', 'Younger against older adults, same paradigm', 'Younger adults showed the effect; in older adults the confidence–correction relationship was not significantly greater than zero'],
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The "knew it all along" claim turns out to be literally true',
          text: 'Metcalfe and Finn\u2019s four measures converge: after a high-confidence error, people are more likely to pick the right answer on a second guess, more likely to generate it when simply told to try again, more likely to produce it from a two-letter cue, and need fewer letter prompts when the answer is revealed one letter at a time. The feeling of having known it is not hindsight. The knowledge was there, outcompeted by a stronger wrong answer.',
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'Three mechanisms, not one',
      blocks: [
        {
          t: 'diagram',
          title: 'Why a confident error is easier to fix',
          nodes: [
            { id: 'e', label: 'Confident wrong answer', sub: '"Pittsburgh is the capital of Pennsylvania"', col: 0, row: 1, shape: 'pill', tone: 'orange' },
            { id: 'f', label: 'Feedback arrives', sub: '"Harrisburg"', col: 1, row: 1, shape: 'diamond', tone: 'ink' },
            { id: 's', label: 'Surprise', sub: 'the prediction error is large, so attention spikes', col: 2, row: 0, tone: 'pink' },
            { id: 'p', label: 'Partial knowledge', sub: 'the right answer was already in the network', col: 2, row: 1, tone: 'teal' },
            { id: 'c', label: 'Curiosity', sub: 'the clash demands resolution', col: 2, row: 2, tone: 'lavender' },
            { id: 'd', label: 'Deep processing of the correction', col: 3, row: 1, tone: 'mint' },
            { id: 'r', label: 'Correction retained', col: 3, row: 3, shape: 'pill', tone: 'mint' },
          ],
          edges: [
            { from: 'e', to: 'f' },
            { from: 'f', to: 's' },
            { from: 'f', to: 'p' },
            { from: 'f', to: 'c' },
            { from: 's', to: 'd' },
            { from: 'p', to: 'd' },
            { from: 'c', to: 'd' },
            { from: 'd', to: 'r' },
          ],
          caption: 'The three middle routes are not rivals in any simple sense; the evidence supports all three, and the older-adult result is informative precisely because it suggests which of them is doing the heavy lifting.',
        },
        {
          t: 'terms',
          items: [
            { term: 'Hypercorrection', def: 'The finding itself: errors held with high confidence are more likely to be corrected after feedback than errors held with low confidence.' },
            { term: 'Confidence', def: 'Rated at the moment of answering, before any feedback. This is essential — a rating made afterwards is contaminated.' },
            { term: 'Error-related surprise', def: 'The size of the mismatch between what was expected and what arrived. Large mismatches recruit attention automatically.' },
            { term: 'Partial knowledge', def: 'Fragments of the correct answer present but outcompeted. Measurable by second guesses and letter cues.' },
            { term: 'Errorful learning', def: 'The wider research programme this belongs to: generating an answer and being corrected beats being told, provided the correction arrives.' },
          ],
        },
        {
          t: 'math',
          tex: '\\delta = |\\,c - o\\,|',
          caption: 'Surprise as prediction error: the size of the gap between what was expected and what happened.',
          plain:
            'How surprised you are is just how far reality was from what you were betting on. If you were sure and you were wrong, the gap is enormous, and a big gap grabs attention all by itself. If you were guessing, there was nothing much to be wrong about, so nothing much happens.',
          where: [
            { sym: '\\delta', def: 'the surprise, or prediction error' },
            { sym: 'c', def: 'confidence in the answer given, at the moment of giving it' },
            { sym: 'o', def: 'the outcome, as a correctness value: 1 if right, 0 if wrong' },
          ],
          syntax: [
            { sym: '\\delta', say: 'say "delta" — the standard symbol for a prediction error' },
            { sym: '|\\ \\cdot\\ |', say: 'the vertical bars mean "the size of, ignoring the sign"' },
          ],
          worked: {
            title: 'Two wrong answers, two very different events',
            steps: [
              'A pupil answers with confidence \\(c = 0.95\\) and is wrong, so \\(o = 0\\).',
              '\\(\\delta = |0.95 - 0| = 0.95\\).',
              'Another answers with confidence \\(c = 0.20\\) and is wrong.',
              '\\(\\delta = |0.20 - 0| = 0.20\\).',
            ],
            why: [
              'a strongly held belief meets a contradiction',
              'nearly the largest possible prediction error',
              'a guess meets a contradiction',
              'almost no prediction error — nothing was at stake',
            ],
            answer: 'The same mark on the same page is a near-maximal learning event for the first pupil and almost nothing for the second. This is why "they both got it wrong" is not a useful summary of a class\u2019s performance.',
          },
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The simple version',
          text: 'Being wrong when you were sure is a small shock, and shocks are memorable. Being wrong when you were guessing is not a shock at all, so there is nothing to remember. The marking that matters is the marking that lands on a shock.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Limits, and what it does not license',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Mostly general knowledge', body: 'The paradigm uses discrete factual items with a single correct answer. Whether it holds for a confidently wrong *method* in mathematics, or a confidently wrong interpretation of a text, is far less established.', tag: 'scope' },
            { title: 'Misconceptions are a different animal', body: 'A deep, theory-laden misconception — that heavier objects fall faster — is not a high-confidence error about a fact. The conceptual-change literature is clear that these resist single corrections. Do not read hypercorrection as a solution to them.', tag: 'important' },
            { title: 'The feedback has to arrive', body: 'Everything here is conditional on corrective feedback that is specific and reasonably prompt. An error marked with a cross three weeks later is not in the paradigm.', tag: 'condition' },
            { title: 'Not universal across the lifespan', body: 'The older-adult result shows at least one population in which the effect largely disappears. Any claim that this is how human learning works needs that qualification.', tag: 'boundary' },
            { title: 'It is not an argument for letting pupils fail', body: 'The effect is about what to do with errors that occur, not about engineering more of them. Errorful generation helps when the correction follows; without it you have taught the error.', tag: 'misuse' },
            { title: 'Confidence has to be measured honestly', body: 'If a pupil learns that high confidence attracts attention, the rating stops being a confidence rating. A small, quiet instance of Campbell\u2019s law.', tag: 'measurement' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What to do with it on Monday',
      blocks: [
        {
          t: 'p',
          text: 'The effect converts a two-second addition to any quiz into a tool: ask for confidence alongside the answer, then spend your feedback where the surprise will be largest.',
        },
        {
          t: 'steps',
          items: [
            { title: '1. Add a confidence column', body: 'Every quiz question gets a second box: sure, fairly sure, guess. Three levels is plenty. It costs seconds and changes what the quiz tells you.' },
            { title: '2. Mark the quadrants, not the score', body: 'Sure-and-right is secure. Guess-and-right is luck and needs re-teaching. Guess-and-wrong needs teaching from the start. **Sure-and-wrong is where your feedback does the most work** — and it is the quadrant a raw score hides completely.' },
            { title: '3. Give the correction immediately and explicitly', body: 'Do not hint. The effect depends on a clear mismatch registering. Name the error and name the right answer.' },
            { title: '4. Say why it was wrong', body: 'Surprise opens the door; the explanation is what walks through it. A bare correction gets the retention benefit, but not the transfer.' },
            { title: '5. Retest those items', body: 'A week later, on the same items. The confident errors should now be your strongest items — and if they are not, you have found something genuinely resistant, which is different information.' },
          ],
        },
        {
          t: 'example',
          title: 'Reading one quiz two ways',
          lines: [
            { label: 'The score', text: 'Aisha 7/10, Ben 7/10. Identical, and useless.' },
            { label: 'Aisha\u2019s three errors', text: 'All marked "guess".' },
            { label: 'Ben\u2019s three errors', text: 'All marked "sure".' },
            { label: 'What this means', text: 'Aisha has three gaps. Ben has three wrong things installed where knowledge should be — worse now, but the literature says his are the ones most likely to be fixed by the correction he is about to get.' },
            { label: 'What you do', text: 'Aisha gets teaching. Ben gets a correction, an explanation of why, and both get a retest next week.' },
            { label: 'What you watch', text: 'If Ben\u2019s three come back right and Aisha\u2019s do not, that is the effect, in your room, with your data.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Collect confidence at the time of answering, never afterwards.',
            'Treat a confident wrong answer in class discussion as the most valuable contribution of the lesson, and say so.',
            'Give the correction close to the error, and make the contradiction explicit.',
            'Use it alongside retrieval practice: the quiz already exists, this is one extra column.',
          ],
          dont: [
            'Let a confident error pass uncorrected to spare feelings — the confidence is exactly what makes the correction stick, and without it you have confirmed the error.',
            'Expect it to dissolve a deep conceptual misconception.',
            'Build a reward or a sanction onto the confidence rating.',
            'Assume it generalises to procedures and interpretations; the evidence is about facts.',
          ],
        },
        {
          t: 'p',
          text: 'This page is the optimistic counterpart to [the Dunning–Kruger effect](@teaching/theories/dunning-kruger). That page says the confident wrong answer will not correct itself. This one says that when you correct it, it corrects better than anything else on the page.',
        },
      ],
    },
  ],
  sources: [
    'Kulhavy, R. W. (1977). Feedback in written instruction. Review of Educational Research, 47(1), 211–232.',
    'Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. Journal of Experimental Psychology: Learning, Memory, and Cognition, 27(6), 1491–1494.',
    'Metcalfe, J., & Butterfield, B. (2006). The correction of errors committed with high confidence. Metacognition and Learning.',
    'Fazio, L. K., & Marsh, E. J. (2009). Surprising feedback improves later memory. Psychonomic Bulletin & Review. Read in full for this page.',
    'Metcalfe, J., & Finn, B. (2011). People\u2019s hypercorrection of high confidence errors: did they know it all along? Journal of Experimental Psychology: Learning, Memory, and Cognition. Read in full for this page.',
    'Eich, T. S., Stern, Y., & Metcalfe, J. (2012). The hypercorrection effect in younger and older adults. Aging, Neuropsychology, and Cognition. Read in full for this page.',
  ],
  related: ['teaching/theories/dunning-kruger', 'teaching/techniques/learning-strategies/retrieval-practice', 'teaching/assessment/feedback'],
}

export default guide
