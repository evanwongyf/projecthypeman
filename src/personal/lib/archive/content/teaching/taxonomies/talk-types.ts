import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Neil Mercer and colleagues recorded thousands of hours of children working in groups and found that most group talk is not thinking together. Three types recur: disputational, cumulative and exploratory. Only the third does the cognitive work that group work is supposed to do, it is rare without teaching, and it can be taught in a few lessons.',
  nutshell: [
    '**Disputational**: disagreement without reasons. “Yes it is.” “No it isn’t.” Short turns, no shared knowledge.',
    '**Cumulative**: agreement without challenge. Repetition, confirmation, building uncritically. Sounds pleasant, adds little.',
    '**Exploratory**: reasons offered and challenged, alternatives considered, agreement reached on the evidence.',
    'Exploratory talk **does not appear naturally**. It needs ground rules the class writes, practises and is held to.',
    'Studies of the Thinking Together programme report gains in both talk quality and in non-verbal reasoning and curriculum tests.',
  ],
  sections: [
    {
      id: 'types',
      title: 'The three types, heard in a classroom',
      blocks: [
        {
          t: 'example',
          title: 'The same task, three ways',
          lines: [
            { label: 'Disputational', text: 'A: “It’s B.” B: “No, C.” A: “It’s B.” B: “You always do this.” A: “Fine, write C then.”' },
            { label: 'Cumulative', text: 'A: “I think C.” B: “Yeah, C.” C: “C, definitely.” A: “Write C.” — agreement with no reason given and no alternative examined.' },
            { label: 'Exploratory', text: 'A: “I think C, because the graph flattens after 1990.” B: “But B also flattens — what makes C different?” A: “The question asks about rate, and C is the steepest before that.” C: “So we need the steepest section, not the flattest. Then it is C. Does everyone agree?”' },
          ],
        },
        {
          t: 'table',
          head: ['Feature', 'Disputational', 'Cumulative', 'Exploratory'],
          rows: [
            ['Reasons given', 'Rarely', 'Rarely', 'Routinely'],
            ['Challenge', 'Yes, without reasons', 'No', 'Yes, with reasons'],
            ['Turn length', 'Short', 'Short', 'Longer, with connectives'],
            ['Decisions', 'By assertion or power', 'By default', 'By argument'],
            ['Learning', 'Little', 'Little', 'Substantial'],
          ],
        },
      ],
    },
    {
      id: 'groundrules',
      title: 'Ground rules that produce exploratory talk',
      blocks: [
        { t: 'p', text: 'Mercer’s method is not to tell the class to talk better but to have them agree a short set of rules, display them, use them, and review them. Rules written by the class are followed; rules imposed are decoration.' },
        {
          t: 'checklist',
          items: [
            'We share all the relevant information.',
            'We give reasons for what we say.',
            'We ask each other questions and actually answer them.',
            'We consider more than one option before deciding.',
            'We try to reach agreement — and the group, not one person, owns the answer.',
            'Everybody is invited to speak and everybody is listened to.',
          ],
        },
        {
          t: 'steps',
          items: [
            { title: '1. Show two recordings or transcripts', body: 'One cumulative, one exploratory, doing the same task. Ask which group learned more and how they can tell.' },
            { title: '2. Draft the rules with the class', body: 'Keep it to five or six, in their words, displayed where groups work.' },
            { title: '3. Practise on a task that needs discussion', body: 'A reasoning puzzle or a choice between defensible options, not a task with one lookup answer.' },
            { title: '4. Observe against the rules', body: 'A silent observer in each group tallies reasons given and questions asked, then reports.' },
            { title: '5. Review and revise', body: 'Which rule was hardest? What will we change next time? Re-teach rather than re-tell.' },
          ],
        },
      ],
    },
    {
      id: 'tasks',
      title: 'Tasks worth talking about',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Odd one out', body: 'Three items, any of which could be the odd one. Forces reasons rather than recall.' },
            { title: 'Ranking', body: 'Order five causes by importance. The argument is the content.' },
            { title: 'Always, sometimes, never', body: 'A statement to classify with justification. Strong in maths and science.' },
            { title: 'Concept cartoons', body: 'Characters give alternative explanations; the group decides which is right and why.' },
            { title: 'Prediction before data', body: 'Groups commit, then see the result, then explain the gap.' },
            { title: 'Judgement with criteria', body: 'Choose the best of four answers against a mark scheme, and justify.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Why most group work fails', text: 'Not because children cannot discuss, but because the task has a single findable answer, roles are undefined, no reasons are required, and one student can finish it alone. Fix the task before blaming the talk.' },
      ],
    },
    {
      id: 'links',
      title: 'Where this sits',
      blocks: [
        { t: 'p', text: 'Mercer’s work is the empirical arm of a Vygotskian position: thinking develops out of talk, and the quality of a child’s reasoning depends on the quality of the talk they have taken part in. Alexander’s dialogic teaching is the whole-class counterpart, with its own principles — collective, reciprocal, supportive, cumulative and purposeful.' },
        {
          t: 'terms',
          items: [
            { term: 'Interthinking', def: 'Mercer’s term for using language to think together, as a joint cognitive activity rather than an exchange of finished thoughts.' },
            { term: 'Dialogic teaching', def: 'Alexander’s framework for whole-class talk in which student contributions are chained rather than evaluated and dropped.' },
            { term: 'IRE/IRF', def: 'Initiation–response–evaluation: the default classroom pattern, where the teacher asks, one student answers and the teacher judges. Efficient, and weak for reasoning.' },
            { term: 'Accountable talk', def: 'Michaels and O’Connor’s version: accountable to the community, to accurate knowledge and to rigorous thinking.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Mercer, N. (2000). Words and Minds: How We Use Language to Think Together. Routledge.',
    'Mercer, N. & Littleton, K. (2007). Dialogue and the Development of Children’s Thinking. Routledge.',
    'Alexander, R. (2020). A Dialogic Teaching Companion. Routledge.',
    'Education Endowment Foundation (2017). Dialogic Teaching: evaluation report.',
  ],
  related: ['teaching/subjects/talk', 'teaching/techniques/active-learning/cooperative', 'teaching/theories/social-constructivism', 'teaching/techniques/questioning/questioning'],
}

export default guide
