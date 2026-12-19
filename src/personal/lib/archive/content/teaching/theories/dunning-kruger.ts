import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The most famous finding in popular psychology, and one of the most misquoted. Kruger and Dunning did not show that stupid people think they are brilliant. They showed that the skills needed to do something well are often the same skills needed to judge whether you have done it well — so the people least able to perform are also the least able to notice. Then a quarter-century of statisticians pointed out that the graph everyone shares can be drawn from random numbers. Both of those things are true, and the way they fit together is the interesting part.',
  nutshell: [
    'Four studies — humour, logical reasoning, grammar, and a training experiment. Bottom-quartile participants scored around the **12th percentile** and placed themselves near the **60th**.',
    'The **top quartile underestimated itself** in every study that reported it. This half is almost always dropped.',
    'The authors\u2019 explanation is a **double burden**: the same deficit causes the poor performance and hides it.',
    'Poor performers also judged **other people** badly: r = .37 against .66 for top performers.',
    'The critique: **random-number simulations reproduce the same graph**, because the people at the bottom of a noisy measure can only be wrong upwards.',
    'The authors anticipated this and built **Study 4** against it — training moved the bottom quartile\u2019s self-estimate from the 51st to the 32nd percentile, which regression to the mean cannot do.',
    'Their own caveat: the bottom quartile overestimated by about **50 points**, but every other quartile overestimated by about **6** — a fact the metacognitive account does not explain.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where it came from',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'The bank robber',
              body: 'Dunning\u2019s stated inspiration was McArthur Wheeler, who robbed two Pittsburgh banks in 1995 with lemon juice on his face, having understood that lemon juice is used for invisible ink. He was baffled when the cameras caught him. The question the paper asks is not why he was wrong. It is why he was confident.',
            },
            {
              title: '1999 — the paper',
              body: '"Unskilled and unaware of it: how difficulties in recognizing one\u2019s own incompetence lead to inflated self-assessments", **Journal of Personality and Social Psychology** 77(6), 1121–1134. Four studies, undergraduate samples, three different domains plus one intervention.',
            },
            {
              title: 'The four predictions',
              body: 'The paper is organised around them: (1) poor performers will overestimate themselves; (2) they will be worse at judging competence in others; (3) they will not learn from seeing better work; (4) **making them competent will make them accurate**. The fourth is the one that does the real scientific work, and it is the one nobody repeats.',
            },
            {
              title: '2002 onwards — the statistical objections',
              body: 'Krueger and Mueller argued regression to the mean plus the better-than-average effect could account for the pattern. Nuhfer and colleagues (Numeracy, 2016 and 2017) showed that random-number simulations produce the same X-shaped graph. Gignac and Zajenkowski (Intelligence, 2020) argued the standard analysis is confounded and proposed alternative tests.',
            },
            {
              title: '2023 onwards — the counter-counter-argument',
              body: 'Comments in Intelligence pushed back on Gignac and Zajenkowski, arguing their homoscedasticity result depends on a recoding choice. The methodological argument is active, not resolved.',
            },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The numbers, including the half that gets dropped',
      blocks: [
        { t: 'law-lab', viz: 'dk-plot' },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The Wason result is the starkest',
          text: 'In Study 4 the bottom quartile answered an average of 0.3 of 10 logic problems correctly. They estimated they had answered 5.5.',
        },
        {
          t: 'table',
          head: ['Prediction', 'Test', 'Result'],
          rows: [
            ['1. Poor performers overestimate', 'Three domains', 'Bottom quartile at the 10th–13th percentile placed themselves at the 55th–68th'],
            ['2. They are worse at judging others', 'Study 3, grading five anonymous tests', 'Bottom quartile r = .37 with true scores, top quartile r = .66; absolute miscalibration 17.4 against 9.2'],
            ['3. Seeing better work does not help them', 'Study 3, re-rating after grading', 'Bottom quartile did not revise down — if anything they went up. Top quartile revised upward and became better calibrated'],
            ['4. Competence produces calibration', 'Study 4, training half the sample after the test', 'Trained bottom quartile: self-graded 9.3 of 10 items correctly against 3.5 untrained; self-estimates fell from 55th to 44th percentile for ability, 51st to 32nd for the test, and 5.3 to 1.0 for raw score'],
          ],
        },
        {
          t: 'p',
          text: 'Prediction 3 is also the explanation for the top quartile\u2019s **under**estimate. Good performers can see that others did worse, so when they are shown other people\u2019s work they correct upwards. Poor performers cannot see it, so nothing corrects. The authors call this a false-consensus account: good performers wrongly assume everyone found it as easy as they did.',
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'The theory: a double burden',
      blocks: [
        {
          t: 'diagram',
          title: 'Why the deficit hides itself',
          nodes: [
            { id: 'k', label: 'Weak grasp of the domain', sub: 'the rules of grammar, of logic, of what is funny', col: 0, row: 1, shape: 'pill', tone: 'orange' },
            { id: 'p', label: 'Poor performance', sub: 'the first burden', col: 1, row: 0, tone: 'orange' },
            { id: 'm', label: 'Poor metacognition', sub: 'the second burden', col: 1, row: 2, tone: 'pink' },
            { id: 'o', label: 'Cannot evaluate own work', col: 2, row: 2, tone: 'pink' },
            { id: 'q', label: 'Cannot evaluate others\u2019 work either', sub: 'r = .37 against .66', col: 2, row: 3, tone: 'pink' },
            { id: 'c', label: 'Confidence stays high', sub: 'nothing in the loop corrects it', col: 3, row: 1, shape: 'pill', tone: 'ink' },
            { id: 't', label: 'Teach the domain', sub: 'Study 4', col: 2, row: 0, shape: 'diamond', tone: 'mint' },
            { id: 'a', label: 'Accuracy follows', sub: 'self-estimate falls, performance judgement improves', col: 3, row: 0, shape: 'pill', tone: 'mint' },
          ],
          edges: [
            { from: 'k', to: 'p' },
            { from: 'k', to: 'm' },
            { from: 'm', to: 'o' },
            { from: 'm', to: 'q' },
            { from: 'o', to: 'c' },
            { from: 'q', to: 'c' },
            { from: 'p', to: 't', label: 'intervene' },
            { from: 't', to: 'a' },
          ],
          caption: 'The claim is not that confidence causes the error. It is that the same missing knowledge produces the error and removes the means of detecting it — so the only way out is through the knowledge itself.',
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The simple version',
          text: 'To know your essay is badly argued you have to know what a good argument is. If you knew that, you would have written one. The ignorance is doing both jobs at once: making the mistake and hiding it.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'Where the authors say it does not apply',
          text: 'They are explicit. The double burden requires a domain in which knowledge confers competence — grammar, logic, inference. Where competence depends on physical skill, people know perfectly well where they stand: a coach can analyse basketball and know they cannot dunk. And in domains where you have no foothold at all — translating Slovenian proverbs was their example — people do not overestimate; if anything they rate themselves worse than their peers.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'The statistical case against the graph',
      blocks: [
        {
          t: 'p',
          text: 'This is the part that deserves real attention, because it is a lesson about reading evidence that is more valuable than the finding itself.',
        },
        { t: 'law-lab', viz: 'dk-noise' },
        {
          t: 'math',
          tex: '\\hat{z}_{\\text{est}} = r \\cdot z_{\\text{skill}}',
          caption: 'Regression to the mean: any imperfectly correlated prediction is pulled towards the average.',
          plain:
            'If two things are only loosely related, then knowing someone is extreme on the first tells you they are probably less extreme on the second. Someone at the very bottom of a test will, on average, have a self-estimate nearer the middle — not because they are deluded, but because the two measures do not line up perfectly. The weaker the link, the bigger the apparent gap.',
          where: [
            { sym: 'z_{\\text{skill}}', def: 'actual skill, expressed in standard deviations from the mean' },
            { sym: '\\hat{z}_{\\text{est}}', def: 'the best prediction of their self-estimate, in the same units' },
            { sym: 'r', def: 'the correlation between the two. Between 0 and 1' },
          ],
          syntax: [
            { sym: '\\hat{\\phantom{z}}', say: 'the hat means "predicted", not "observed"' },
            { sym: 'z', say: 'say "z" — a score in standard deviations, so 0 is average' },
            { sym: 'r \\cdot', say: 'say "r times" — multiplying by something less than one shrinks it towards zero' },
          ],
          worked: {
            title: 'The gap the maths alone produces',
            steps: [
              'Take the bottom quartile: their average skill is about \\(z = -1.27\\).',
              'Kruger and Dunning\u2019s Study 1 reported \\(r = .39\\) between perceived and actual ability.',
              'Predicted self-estimate: \\(0.39 \\times -1.27 = -0.50\\).',
              'So the predicted gap, from regression alone, is \\(-0.50 - (-1.27) = 0.77\\) standard deviations.',
            ],
            why: [
              'the mean of the lowest 25% of a normal distribution',
              'their own reported correlation',
              'multiplying by r pulls the estimate towards the average',
              'the 10th percentile against the 31st — roughly 21 percentile points of apparent overestimation, with nobody deluded about anything',
            ],
            answer: 'A substantial part of the published gap is predicted by arithmetic. Not all of it — the observed gap in Study 1 was 46 points, not 21 — but enough that the graph on its own cannot carry the argument.',
          },
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Nuhfer et al. (2016, 2017), Numeracy', body: 'Random-number simulations reproduce the classic quartile graph. Their conclusion is about the graphical convention: the chart gives insufficient information to characterise self-assessment, whatever the underlying truth.', tag: 'critique' },
            { title: 'Gignac & Zajenkowski (2020), Intelligence 80', body: 'Argue the conventional test is confounded, propose the Glejser test and nonlinear regression as valid alternatives, and fail to find the effect in IQ data using them.', tag: 'critique' },
            { title: 'Comments in Intelligence (2023)', body: 'Push back: the homoscedasticity result may follow from a recoding choice rather than from the absence of the effect. Dunkel and colleagues published a reevaluation.', tag: 'counter' },
            { title: 'McIntosh, Claydon & Booth', body: 'Tested the popular version directly on Covid-scepticism in a UK sample of 537. Lower knowledge went with more scepticism — but **not** with overconfidence. Metacognitive bias increased with knowledge, and the more sceptical were less confident overall.', tag: 'counter' },
            { title: 'The authors\u2019 own admission', body: 'Bottom-quartile participants overestimated by about 50 percentile points; every other quartile overestimated by just over 6. They state plainly that their metacognitive analysis cannot explain the second number.', tag: 'honesty' },
            { title: 'What survives', body: 'Study 4. Training changed the self-estimates of the bottom quartile and not of the untrained controls, after the test was over. Regression to the mean makes no such prediction.', tag: 'defence' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: 'The popular version is not the finding',
          text: '"Stupid people are too stupid to know they are stupid" is not what the paper says, and it is not what the data show. The effect is task-specific, not person-general; the bottom quartile still rated themselves *below* the top quartile; and in the two studies where the bottom quartile\u2019s self-estimates were tested against 50, they were not significantly above average. The popular version also silently deletes the top quartile, whose error was in the other direction. McIntosh and colleagues point out that this version is routinely used to dismiss people, and that when tested it did not hold.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Using it in a classroom without misusing it',
      blocks: [
        {
          t: 'p',
          text: 'The usable finding is Prediction 4. Calibration is not a character trait to be lectured at; it is a by-product of knowing the subject, and it arrives when the knowledge does.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teach the standard, not the humility', body: 'Telling a confident pupil they are overconfident gives them nothing to act on. Showing them an exemplar and a mark scheme gives them the instrument they were missing.', tag: 'core move' },
            { title: 'Make them mark', body: 'Study 4\u2019s metacognition measure was simply asking people which items they had got right. That task is free, takes two minutes, and the gap between their judgement and the truth is your diagnostic.', tag: 'core move' },
            { title: 'Mark anonymised work, including bad work', body: 'Prediction 3 says seeing better work alone does not help a weak performer. What helped in Study 4 was being taught the criteria first. Order matters: criteria, then comparison.', tag: 'sequencing' },
            { title: 'Watch your strong pupils too', body: 'The top quartile underestimates. The pupil who says "I think I got about 70%" and got 92% is also miscalibrated, and that miscalibration has its own costs — subject choices, applications, willingness to speak.', tag: 'other end' },
            { title: 'Expect it in yourself', body: 'Teachers rate their own explanations from the inside, where the explanation is complete. The same double burden applies to your subject knowledge at the edges of the specification.', tag: 'self' },
          ],
        },
        {
          t: 'example',
          title: 'A two-minute calibration routine',
          lines: [
            { label: 'Before marking', text: 'Hand the test back face down. "Write at the top: how many of the twelve do you think you got right?"' },
            { label: 'Then', text: 'Hand out the mark scheme and let them mark their own, item by item.' },
            { label: 'The number that matters', text: 'Not the score. The difference between their prediction and their score.' },
            { label: 'What to do with it', text: 'Pupils who overshot by a lot do not need a pep talk; they need the criteria taught. Pupils who undershot by a lot need to see where they actually sit relative to the class.' },
            { label: 'Over a term', text: 'Track the gap, not just the score. It shrinks as the knowledge arrives — which is Study 4, reproduced in your room.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Use "calibration" as the word, with pupils as well as colleagues. It is neutral and it is measurable.',
            'Teach criteria before comparison.',
            'Report both halves of the finding whenever you cite it.',
            'Say that the statistical critique exists if you put the graph on a slide.',
          ],
          dont: [
            'Use the phrase "Dunning–Kruger" about a named person. It is a group-level, task-level finding, and using it as an insult is the single most common misuse.',
            'Infer from a confident wrong answer that a pupil is generally unaware — the effect is domain-specific by the authors\u2019 own argument.',
            'Present the quartile graph as proof of anything without the noise simulation beside it.',
            'Assume confidence is the problem. The missing knowledge is the problem; confidence is the symptom.',
          ],
        },
        {
          t: 'p',
          text: 'There is one further link worth making. The hypercorrection effect says that an error held with high confidence is the one most likely to be fixed once it is corrected. Put the two together and the confident wrong answer stops being a threat and becomes the best teaching opportunity in the room — provided the correction actually arrives. See [the hypercorrection effect](@teaching/theories/hypercorrection).',
        },
      ],
    },
  ],
  sources: [
    'Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: how difficulties in recognizing one\u2019s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134. Read in full for this page; every percentile figure on it comes from the paper\u2019s Results sections.',
    'Krueger, J., & Mueller, R. A. (2002). Unskilled, unaware, or both? Journal of Personality and Social Psychology, 82(2), 180–188.',
    'Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), article 4.',
    'Nuhfer, E., et al. (2017). How random noise and a graphical convention subverted behavioral scientists\u2019 explanations of self-assessment data. Numeracy, 10(1), article 4.',
    'Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact. Intelligence, 80, 101449.',
    'McIntosh, R. D., Claydon, E., & Booth, J. The Dunning–Kruger effect does not account for Covid-scepticism or vaccine hesitancy (n = 537). Read in full for this page.',
  ],
  related: ['teaching/theories/illusion-of-explanatory-depth', 'teaching/theories/hypercorrection', 'teaching/techniques/learning-strategies/metacognition'],
}

export default guide
