import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'There is a pupil who will not start. You ask, they refuse, you ask again more firmly, and now you are in a confrontation about the asking rather than the work. The high-probability request sequence is a procedure for the ten seconds before that: issue three requests the pupil will almost certainly follow, close together, and then issue the hard one. Across five single-case experiments, Mace and colleagues found that compliance with the hard request rose, that the pupil started it sooner, and that they finished it faster — and that the effect depended on the hard request arriving *immediately* after the easy ones.',
  nutshell: [
    'Issue a run of **high-probability** requests, then the **low-probability** one, with no gap.',
    'Mace et al. (1988), JABA 21(2), 123–141: five experiments. Compliance rose, latency fell, task duration fell.',
    'The effect was shown to be **distinct from the experimenter\u2019s attention** — which is the obvious confound.',
    'It depends on **contiguity**. Leave a gap and the momentum dissipates.',
    'It is for **"do" requests**. Neef et al. found it ineffective for "don\u2019t" requests with one adolescent.',
    'Run **without extinction** — while refusal still buys escape from the task — later work found self-injury up and compliance down.',
    'The momentum metaphor is an analogy. Nevin\u2019s quantitative theory behind it is a separate and contested literature.',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'What Mace and colleagues found',
      blocks: [
        {
          t: 'quote',
          text: 'The intervention for noncompliance consisted of issuing a sequence of commands with which the subject was very likely to comply (i.e., high-probability commands) immediately prior to issuing a low-probability command. In each of five experiments, the high-probability command sequence resulted in a "momentum" of compliant responding that persisted when a low-probability request was issued.',
          by: 'Mace, Hock, Lalli, West, Belfiore, Pinter & Brown (1988), abstract',
        },
        { t: 'class-lab', viz: 'momentum-sequence' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Compliance rose', body: 'With the hard request itself — the one that had a low baseline probability of being followed. Across all five experiments.', tag: 'the headline' },
            { title: 'Latency fell', body: 'Pupils began the hard request sooner, not only more often. For a teacher this is often the more useful half: the problem is frequently the thirty seconds of stalling rather than outright refusal.', tag: 'the useful half' },
            { title: 'Task duration fell', body: 'They also finished faster once started. The effect is not only on initiation.', tag: 'and after' },
            { title: 'Not just attention', body: 'The obvious alternative explanation is that the adult was simply interacting more. The authors tested it and found the momentum-like effects distinct from experimenter attention.', tag: 'the control' },
            { title: 'Contiguity is necessary', body: 'The effect depends on the closeness in time between the high-probability sequence and the low-probability command. This is not a mood you put a pupil in for the lesson. It is a ten-second window.', tag: 'the constraint' },
            { title: 'The theoretical frame', body: 'Behavioural momentum: the tendency for behaviour to persist following a change in conditions, and the greater the rate of reinforcement, the greater the momentum. The easy requests supply a dense run of reinforcement; the hard request is the change in conditions.', tag: 'the idea' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'What was read for this page',
          text: 'The abstract of Mace et al. (1988) was read in full and is quoted above; the body of the paper was not obtained. The design and the direction of the findings are stated on the authors\u2019 own account. No effect size is given here, because none was available — and because the paper is a set of single-case experiments, for which a group effect size would not be the natural statistic anyway.',
        },
      ],
    },
    {
      id: 'using-it',
      title: 'Running the sequence',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Know your high-probability requests for this pupil', body: 'A high-p request is one this particular pupil follows almost every time. Not what you think ought to be easy — what you have watched them do. "Can you pass me that pen." "What did you have for lunch?" "Show me which page we\u2019re on."' },
            { title: '2. Deliver three to five of them, briskly', body: 'Close together, each acknowledged, no pauses to fill. The density is the mechanism.' },
            { title: '3. Acknowledge each compliance', body: 'Short and specific: "thanks", "that\u2019s it". The sequence depends on a dense run of reinforcement, and the acknowledgement is the reinforcement.' },
            { title: '4. Issue the low-probability request immediately', body: 'No gap, no change of tone, no "right then". The moment you pause and reset your posture, you have announced that the real request is coming, and the momentum is gone.' },
            { title: '5. Make it a "do" request', body: '"Open the book at page forty" rather than "stop talking". The procedure has the most support for requests to start something.' },
            { title: '6. Make sure refusal does not work', body: 'If refusing the task reliably gets the pupil out of the task, the sequence is cosmetic and may make things worse. This is the extinction condition, and it is the part a classroom most often cannot arrange on its own.' },
          ],
        },
        {
          t: 'example',
          title: 'Ten seconds at a desk',
          lines: [
            { label: 'Without', text: '"Right, Jamie, get started." — "I\u2019m not doing it." — "Jamie, I asked you to start." Now the subject of the conversation is the asking.' },
            { label: 'With', text: '"Jamie, can you pass me that ruler? Thanks. What number question are we on? Good. Can you read me the first line? Thanks — now put the first answer in." Four requests, three of them free, and the fourth arrives inside the run rather than at the start of a confrontation.' },
            { label: 'What to watch', text: 'If the first three do not get compliance, they were not high-probability requests for this pupil today. Stop; you are not building momentum, you are accumulating refusals.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Choose high-p requests from observation of this pupil, and re-check them — they change.',
            'Keep the whole sequence under about fifteen seconds.',
            'Acknowledge every compliance, briefly.',
            'Use it for starting, not for stopping.',
          ],
          dont: [
            'Pause, square up and change your tone before the hard request. That is the gap, and the gap is what kills it.',
            'Use it as the whole plan for a pupil whose refusal is successfully buying them an escape from the work.',
            'Stack it with a threat. "And if you don\u2019t —" undoes the run you just built.',
            'Keep going past three failed easy requests.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Limits and cautions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Without extinction it can backfire',
              body: 'Later work found that when the instructional sequence was implemented without extinction, rates of self-injury increased and compliance decreased. If the function of the refusal is escape, and escape is still available, adding a run-up adds demand without changing the contingency. This is the most important caution on the page.',
              tag: 'the serious one',
            },
            {
              title: 'It is a "do" procedure',
              body: 'Neef and colleagues found the sequence ineffective for "don\u2019t" requests with one adolescent. Compliance with "start this" and compliance with "stop that" are not the same class of behaviour.',
              tag: 'scope',
            },
            {
              title: 'The evidence base is single-case',
              body: 'Five small experiments with individual participants, in the applied behaviour analysis tradition. That design answers "did it work for this person, and was it the procedure that did it" well, and "how big is this on average across classrooms" not at all.',
              tag: 'methodology',
            },
            {
              title: 'The physics is a metaphor',
              body: 'Behavioural momentum borrows mass and velocity from mechanics, and Nevin\u2019s quantitative formulation of it is a genuine and contested research programme in the experimental analysis of behaviour. The clinical procedure works whether or not the quantitative theory is right; do not argue for the procedure from the metaphor.',
              tag: 'the theory',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Get them saying yes and they\u2019ll say yes to anything"',
          text: 'This procedure is sometimes presented as a compliance trick borrowed from sales. Two things are wrong with that. The effect depends on contiguity measured in seconds, so there is no general state of agreeableness being induced. And the procedure was developed for children with serious noncompliance as part of a behaviour plan with a function assessment behind it, not as a way of getting people to do things they have reason not to do.',
        },
      ],
    },
  ],
  sources: [
    'Mace, F. C., Hock, M. L., Lalli, J. S., West, B. J., Belfiore, P., Pinter, E., & Brown, D. K. (1988). Behavioral momentum in the treatment of noncompliance. Journal of Applied Behavior Analysis, 21(2), 123–141. Abstract read in full; body not obtained.',
    'Nevin, J. A., Mandell, C., & Atak, J. R. (1983). The analysis of behavioral momentum. Journal of the Experimental Analysis of Behavior, 39(1), 49–59.',
    'Neef, N. A., Shafer, M. S., Egel, A. L., Cataldo, M. F., & Parrish, J. M. (1983). The class specific effects of compliance training with "do" and "don\u2019t" requests. Journal of Applied Behavior Analysis, 16(1), 81–99.',
    'Russo, D. C., Cataldo, M. F., & Cushing, P. J. (1981). Compliance training and behavioral covariation in the treatment of multiple behavior problems. Journal of Applied Behavior Analysis, 14(3), 209–222.',
  ],
  related: [
    'teaching/classroom-management/de-escalation',
    'teaching/classroom-management/precorrection',
    'teaching/classroom-management/hard-classes-and-individuals',
    'teaching/classroom-management/scripts-bank',
    'teaching/special-education/strategies/behaviour-support',
    'teaching/theories/behaviourism',
  ],
}

export default guide
