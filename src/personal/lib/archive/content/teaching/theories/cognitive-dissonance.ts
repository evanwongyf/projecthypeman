import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Seventy-one Stanford undergraduates spent an hour turning pegs a quarter-turn at a time, then emptying a tray of spools and refilling it, then doing it again. The task was designed to be as dull as the experimenters could make it. On the way out, some were paid a dollar to tell the next participant it had been fun, and some were paid twenty. Asked afterwards what they really thought, the ones paid a dollar said the tasks had been quite enjoyable; the ones paid twenty said what the control group said — that they had been boring. Paying people more to say something made them believe it less. That result, in 1959, is why cognitive dissonance is one of the few social-psychological theories a teacher genuinely needs.',
  nutshell: [
    'Holding two cognitions that do not fit produces **dissonance**, an aversive state, and a pressure to reduce it.',
    'Dissonance is reduced by changing the belief, changing the behaviour, adding a consonant cognition, or reducing the importance of the whole thing.',
    'Festinger & Carlsmith (1959): enjoyment rated **+1.35** by the $1 group, **−0.05** by the $20 group, **−0.45** by controls. The $1–control difference *t* = 2.48, *p* = .02.',
    '**Less** justification produces **more** attitude change, because there is less to hang the behaviour on.',
    'It needs **free choice, commitment and foreseeable consequences**. A pupil who was told to argue the other side feels nothing.',
    'Bem\u2019s **self-perception theory** predicts the same results without any aversive drive, and the two accounts were never fully separated.',
    'In the classroom it explains effort justification, the overjustification undercut of rewards, and why confronting a misconception head-on produces defence rather than revision.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where the theory came from',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: '1956 — When Prophecy Fails',
              body: 'Festinger and colleagues infiltrated a small group who believed the world would end on a given date. When it did not, the committed members did not abandon the belief — they proselytised harder. Something had to absorb the contradiction, and it was not the belief.',
            },
            {
              title: '1957 — A Theory of Cognitive Dissonance',
              body: 'Festinger generalises. Any two cognitions stand in a consonant, dissonant or irrelevant relation. Dissonance is psychologically uncomfortable and motivates reduction, in the same formal way hunger motivates eating. The theory\u2019s power is that it predicts people will change the cognition that is **easiest** to change, which is often the belief rather than the behaviour.',
            },
            {
              title: '1959 — the forced-compliance experiment',
              body: 'Festinger and Carlsmith design the cleanest possible test. Get people to say something they do not believe; vary only the size of the reason they were given; measure the private belief afterwards. The prediction — that *more* reward produces *less* change — is the opposite of what reinforcement theory says, which is exactly why it is a good test.',
            },
            {
              title: '1959 onwards — the rival explanations',
              body: 'Janis and King had explained similar findings by self-persuasion through mental rehearsal: you talk yourself into it. Festinger and Carlsmith anticipated this and tested it directly. Then in 1967 Daryl Bem proposed self-perception theory, which reproduced the predictions without any aversive state at all, and the field spent two decades trying to tell them apart.',
            },
          ],
        },
        {
          t: 'quote',
          text: 'If a person is induced to do or say something which is contrary to his private opinion, there will be a tendency for him to change his opinion so as to bring it into correspondence with what he has done or said. The larger the pressure used to elicit the overt behaviour (beyond the minimum needed to elicit it) the weaker will be the above-mentioned tendency.',
          by: 'Festinger & Carlsmith (1959), summary, p. 209–210',
        },
      ],
    },
    {
      id: 'the-study',
      title: 'The experiment and its numbers',
      blocks: [
        { t: 'practice-lab', viz: 'dissonance-bars' },
        {
          t: 'table',
          caption: 'Means on the −5 to +5 interview scale, 20 participants per condition. The paper gives means in the text for the first two questions only.',
          head: ['Interview question', 'Control', 'Paid $1', 'Paid $20', 'Tests'],
          rows: [
            ['How enjoyable the tasks were', '−0.45', '+1.35', '−0.05', '$1 vs control t = 2.48, p = .02; $1 vs $20 t = 2.22, p = .03'],
            ['Desire to take part again', '−0.62', '+1.20', '−0.25', 't = 1.78, p = .08; t = 1.46, p = .15'],
            ['Scientific importance', '—', 'highest', '—', '$1 vs $20 t = 1.79, p = .08'],
            ['How much they learned', '—', '—', '—', 'largest t of any pair = 0.48'],
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The design decision that makes it work', body: 'The interview was run by someone presented as evaluating the psychology department\u2019s experiments, in a context the students had been told about in week one of the course. The opinion was therefore measured in a setting not obviously connected to the experiment itself.', tag: 'method' },
            { title: 'The control question', body: '"How much they learned" could not be used to reduce the dissonance, so nothing should move. Nothing did: the largest *t* for any pair was 0.48. This is what rules out a general good-mood or demand-characteristics explanation.', tag: 'the best part' },
            { title: 'The rival hypothesis, tested', body: 'Every conversation was tape-recorded and rated blind by two raters on five dimensions — content before and after the girl\u2019s objection, overall content, persuasiveness, and time on topic. Reliabilities ran 0.61 to 0.88, mean 0.71. The $20 group scored *slightly higher* on all five. The one-dollar subjects did not argue harder.', tag: 'self-persuasion ruled out' },
            { title: 'A second route out, faintly visible', body: 'Subjects had been told the lie was necessary for the experiment. Inflating the importance of *that* cognition is another way to reduce dissonance, and the $1 group did rate the experiment as more scientifically important ($1 vs $20, t = 1.79, p = .08). Weak, but in the predicted direction.', tag: 'converging' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'What a modern reviewer would flag',
          text: 'Eleven of the seventy-one participants were discarded — five as suspicious, two who told the confederate they had been hired, three who refused the money, one who demanded her phone number. That is a 15% exclusion rate, six of the eleven from the one-dollar condition, decided after the fact. Twenty per cell is small. And the sample is seventy-one male Stanford undergraduates in 1957. None of that makes the result wrong; all of it belongs beside the result.',
        },
      ],
    },
    {
      id: 'magnitude',
      title: 'How much dissonance, and what reduces it',
      blocks: [
        { t: 'practice-lab', viz: 'dissonance-dial' },
        {
          t: 'math',
          tex: 'D \\;=\\; \\frac{\\sum_i w_i\\,[\\text{dissonant}]}{\\sum_i w_i\\,[\\text{dissonant}] \\;+\\; \\sum_j w_j\\,[\\text{consonant}]}',
          caption: 'Festinger\u2019s definition of magnitude, written out. He stated it in words and never operationalised the weights — no study has measured them, and this is an illustration of the logic rather than a usable formula.',
          plain: 'Dissonance is the share of the relevant thoughts that clash, with each thought counted according to how much it matters to you.',
          where: [
            { sym: 'D', def: 'the magnitude of dissonance' },
            { sym: 'w_i', def: 'how important the ith cognition is to the person' },
            { sym: '\\text{dissonant}', def: 'a cognition that does not fit with the behaviour' },
            { sym: '\\text{consonant}', def: 'a cognition that does fit — the pay, the instruction, the good reason' },
          ],
          syntax: [
            { sym: '\\sum_i', say: 'add up across all the cognitions, indexed by i' },
            { sym: '\\frac{a}{a+b}', say: 'a as a share of a and b together, so the answer is always between 0 and 1' },
          ],
          worked: {
            title: 'Why twenty dollars kills it',
            steps: [
              'Take the dissonant cognition — "I said a boring task was fun" — and give it a weight of 1.',
              'In the $1 condition the only consonant cognition is a dollar. Call its weight 0.1.',
              'D = 1 ÷ (1 + 0.1) = 0.91.',
              'In the $20 condition the consonant cognition is worth twenty times as much. Call its weight 2.',
              'D = 1 ÷ (1 + 2) = 0.33.',
              'The pressure to revise the belief falls by roughly two thirds.',
            ],
            why: [
              'The dissonant cognition is identical in both conditions — the same sentence was said to the same confederate.',
              'Only the consonant side changes, and it changes the denominator, not the numerator.',
              'This is why the prediction is non-monotonic in reward: more reward, less belief change.',
            ],
            answer: 'The weights are invented. The structure — that adding justification shrinks D without touching the dissonant cognition — is Festinger\u2019s, and it is what the experiment tested.',
          },
        },
        {
          t: 'cycle',
          items: [
            { name: 'Change the belief', body: 'The route the theory is famous for, and usually the cheapest when the behaviour is already public and done. "The task was quite interesting after all."' },
            { name: 'Change the behaviour', body: 'Available only if the behaviour is still open. Once you have said it out loud to someone, it is not.' },
            { name: 'Add a consonant cognition', body: '"I was helping with an experiment." "Everyone was doing it." This is the route a reward blocks the need for — and the route a teacher accidentally hands over by saying "it\u2019s for the marks".' },
            { name: 'Trivialise', body: 'Reduce the importance of the whole area. "It\u2019s only a psychology study." The quiet killer of classroom dissonance: the pupil decides the subject does not matter.' },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The three conditions it needs',
          text: 'Later work narrowed the theory considerably. Dissonance requires **perceived free choice**, **commitment** (the act is public and irreversible), and **foreseeable aversive consequences**. Remove any one and the effect goes. This is the single most important thing for a teacher to know, because a classroom removes free choice by default.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'The objections, and how good they are',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Self-perception theory (Bem, 1967)', body: 'People infer their attitudes from their own behaviour and the circumstances, the way an observer would, with no aversive state involved. "I said it for a dollar — I must have meant it." It predicts the same result. Later work (Zanna & Cooper) partly separated them using misattribution of arousal, suggesting dissonance really does involve arousal; but the two accounts remain hard to prise apart in any single study.', tag: 'the serious rival' },
            { title: 'Impression management', body: 'Perhaps the $1 subjects were not changing their beliefs but managing how they looked to the interviewer, having just been caught saying something for a trivial sum. The design\u2019s separation of the interview from the experiment weakens this, but does not eliminate it.', tag: 'still live' },
            { title: 'It is almost unfalsifiable as usually stated', body: 'Without a way to measure which cognitions are relevant and how important each is, the theory can accommodate most outcomes after the fact. Festinger\u2019s own magnitude statement is a definition, not an equation you can fit.', tag: 'structural' },
            { title: 'The sample and the era', body: 'Twenty men per cell at Stanford in 1957, with a deception that would not pass an ethics committee today. The effect has been reproduced many times since, but the canonical numbers everyone quotes come from that one small study.', tag: 'replication' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Cognitive dissonance" as a synonym for hypocrisy',
          text: 'In ordinary use the phrase has drifted to mean "holding inconsistent views", usually as an accusation. In the theory it names the **aversive state** and the **pressure to reduce it**, not the inconsistency itself. The whole interesting content of the theory is in what people do next, and that content disappears when the phrase is used as an insult.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'In a classroom',
      lead: 'Four places the theory makes a concrete prediction, and one warning.',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Effort justification',
              body: 'Having worked hard for something that was freely chosen, a pupil will tend to value it more — because the alternative is holding "I did all that" against "it was not worth it". This is the honest kernel in a demanding course being well regarded. It also means a hard task imposed without choice gets no such benefit.',
              tag: 'why hard courses are loved',
            },
            {
              title: 'The overjustification undercut',
              body: 'Pay a pupil to do something they already chose to do and you supply a consonant cognition they did not need. The internal reason is now redundant and may be discarded. This is the mechanism behind the overjustification effect, and this study is one of its parents.',
              tag: 'why rewards backfire',
            },
            {
              title: 'Counter-attitudinal advocacy',
              body: 'Asking a pupil to argue the case they disagree with changes their view — *if* they chose the side, said it publicly, and were given no excuse for doing so. Assigning the side, or framing it as "just for the exercise", hands them the consonant cognition and the effect vanishes.',
              tag: 'the debate technique',
            },
            {
              title: 'Why direct correction fails',
              body: 'A pupil publicly committed to a misconception who is simply told they are wrong faces dissonance, and the cheapest reduction route is not belief change — it is trivialising the subject or discounting you. Conceptual change research arrives at the same place from a different direction.',
              tag: 'the one that hurts',
            },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Make the choice real. "You may argue either side" is the condition on which everything else depends.',
            'Make the commitment public and on the record, then give the pupil a private, low-stakes route to revise.',
            'Let the dissonance sit for a moment before resolving it. Resolving it for them is the same as supplying the justification.',
            'Expect defence first. Treat the defensive response as evidence the dissonance landed, not as a failure.',
          ],
          dont: [
            'Say "you have to do this, it\u2019s for the marks" and then expect the task to change anybody\u2019s mind.',
            'Reward a pupil for an argument you want them to internalise.',
            'Confront a publicly held misconception publicly. Give them somewhere to put it down.',
            'Manufacture dissonance on anything that touches identity or home. That is not a lesson design, it is pressure.',
          ],
        },
        {
          t: 'example',
          title: 'The same lesson, with and without the conditions',
          lines: [
            { label: 'Without', text: '"Everyone on this side of the room is arguing for the proposition. You have twenty minutes." The pupils have a complete justification — they were told to. No attitude change is predicted, and none is usually observed.' },
            { label: 'With', text: '"Pick the side you least agree with. You don\u2019t have to — say so and take the other. You will present it to the class, and I will not mark it." Choice, commitment, no external reward. These are exactly Festinger\u2019s conditions.' },
            { label: 'The debrief', text: 'Afterwards, ask privately: did anything you said turn out to be more persuasive than you expected? That question is the measure, and it is also the resolution.' },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/motivation/rewards-and-overjustification', note: 'the reward side of the same mechanism, with the meta-analytic numbers' },
            { path: 'teaching/theories/conceptual-change', note: 'what to do instead of direct confrontation' },
            { path: 'teaching/theories/hypercorrection', note: 'the one case where a confidently held error is the *easiest* to fix' },
            { path: 'teaching/techniques/methodologies/philosophy-for-children', note: 'arguing a position you may not hold, as a routine' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Festinger, L., & Carlsmith, J. M. (1959). Cognitive consequences of forced compliance. Journal of Abnormal and Social Psychology, 58(2), 203–210. Read in full for this page.',
    'Festinger, L. (1957). A Theory of Cognitive Dissonance. Row, Peterson.',
    'Festinger, L., Riecken, H., & Schachter, S. (1956). When Prophecy Fails. University of Minnesota Press.',
    'Bem, D. J. (1967). Self-perception: an alternative interpretation of cognitive dissonance phenomena. Psychological Review, 74, 183–200.',
    'Janis, I. L., & King, B. T. (1954). The influence of role-playing on opinion change. Journal of Abnormal and Social Psychology, 49, 211–218.',
    'Kelman, H. (1953). Attitude change as a function of response restriction. Human Relations, 6, 185–214.',
  ],
  related: [
    'teaching/motivation/rewards-and-overjustification',
    'teaching/theories/conceptual-change',
    'teaching/theories/attribution-theory',
    'teaching/theories/motivation',
    'teaching/theories/hypercorrection',
  ],
}

export default guide
