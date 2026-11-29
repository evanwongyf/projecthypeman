import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Self-regulated learning is the part of achievement that belongs to the learner: setting a goal, choosing a strategy, noticing that it is not working and changing it. Zimmerman described it as a cycle of forethought, performance and self-reflection; Winne and Hadwin modelled it as information processing with a feedback loop. Both say the same practical thing — students who monitor their own learning learn more, and monitoring can be taught.',
  nutshell: [
    'Three phases: **forethought** (goals, planning, motivation), **performance** (strategy use, self-monitoring), **self-reflection** (judging the result and attributing it).',
    'The engine is **accurate self-monitoring**. Most learners are **overconfident**, and fluency is the reason.',
    'Self-regulation is **domain specific in practice**: a student can regulate well in football and badly in algebra.',
    'It is taught through **modelling, guided practice and fading**, not by telling students to be independent.',
    'Metacognition and self-regulation strategies show among the **largest effects per pound** in the EEF toolkit, when taught within a subject.',
  ],
  sections: [
    {
      id: 'cycle',
      title: 'Zimmerman’s cycle',
      blocks: [
        {
          t: 'cycle',
          caption: 'Each phase feeds the next. The loop closes when reflection changes the next plan.',
          items: [
            { name: 'Forethought', body: 'Task analysis (what is being asked, what counts as success) and self-motivation beliefs (self-efficacy, interest, goal orientation). Weak learners skip straight past this into doing.' },
            { name: 'Performance', body: 'Self-control (strategy use, attention focusing, self-instruction) and self-observation (tracking what is happening, metacognitive monitoring).' },
            { name: 'Self-reflection', body: 'Self-judgement (comparing the result with the standard) and self-reaction (satisfaction, and whether to adapt or to defend). Attribution decides whether the next cycle improves.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where it usually breaks', text: 'Not in effort, but in phase one and phase three: students start without knowing what good looks like, and finish by attributing the result to ability or luck rather than to the strategy they chose.' },
      ],
    },
    {
      id: 'monitoring',
      title: 'The calibration problem',
      blocks: [
        { t: 'p', text: 'Calibration is the match between how well a student thinks they know something and how well they do. Typical classroom calibration is poor and skewed towards overconfidence, and the weakest students are usually the most overconfident, because they lack the knowledge needed to notice what they are missing.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Fluency illusion', body: 'Re-reading makes text feel familiar. Familiarity is mistaken for recallability. The fix is to test rather than review.' },
            { title: 'The answer in front of you', body: 'Checking work with the solution visible feels like knowing. Cover it and reconstruct.' },
            { title: 'Group comfort', body: 'Nodding along in a discussion feels like understanding. Ask each student to write the explanation alone.' },
            { title: 'Delayed judgement', body: 'Asking “will you remember this next week?” straight after study gives bad predictions; asking a day later gives much better ones.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A cheap calibration routine', text: 'Before marking, students write a predicted score. After marking, they compare. Across a term, the gap shrinks, and the conversation moves from “I thought I was fine” to “I know which parts I cannot do”.' },
      ],
    },
    {
      id: 'teaching',
      title: 'Teaching self-regulation',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Model it out loud', body: 'Think aloud through a task, including the monitoring: “I have read this twice and I still cannot say what it is asking, so I will underline the question and work out what kind of answer it wants.”' },
            { title: '2. Give the strategy a name and a prompt sheet', body: 'A short list of questions for before, during and after. Names make strategies discussable: “Use the plan-monitor-check sheet.”' },
            { title: '3. Guided practice with the prompts visible', body: 'Students use the sheet while you circulate and ask what they wrote in the plan box, not just what their answer is.' },
            { title: '4. Fade the support', body: 'Remove the sheet, then the prompt, then the reminder. Independence is the end of the process, not the start.' },
            { title: '5. Debrief the strategy, not only the score', body: 'Ask what they did, what they would change, and what they will do next time. Record it so that next time can refer back.' },
          ],
        },
        {
          t: 'terms',
          items: [
            { term: 'Metacognitive knowledge', def: 'What a learner knows about themselves, about tasks and about strategies.' },
            { term: 'Metacognitive regulation', def: 'Planning, monitoring and evaluating in the moment. This is the part that moves attainment.' },
            { term: 'Cognitive strategy', def: 'A method for doing the work: summarising, drawing a diagram, bar modelling.' },
            { term: 'Metacognitive strategy', def: 'A method for steering the work: checking against the question, judging whether the method is working.' },
            { term: 'Volitional control', def: 'Protecting the intention: removing the phone, choosing the seat, starting before motivation arrives.' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'A prompt sheet that works in any subject',
      blocks: [
        {
          t: 'example',
          title: 'Plan, monitor, check',
          lines: [
            { label: 'Plan', text: 'What is this question asking for? What does a good answer look like? Which method have I used for one like this? How long should it take?' },
            { label: 'Monitor', text: 'Am I answering the question that was asked? Is this working? Have I been stuck for more than two minutes? What else could I try?' },
            { label: 'Check', text: 'Does the answer make sense in size and units? Have I covered every part? What would the marker take marks off for?' },
            { label: 'Reflect', text: 'What was the hard part? Was it the content or the method? What will I do differently next time, in one sentence?' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Teach the strategies inside a subject, with its content and its vocabulary.',
            'Model being stuck, not only being right.',
            'Insist students write a prediction before a check, so reflection has something to compare with.',
            'Keep the prompts short enough that they are actually used.',
          ],
          dont: [
            'Run standalone “study skills” lessons disconnected from any subject — effects are weak.',
            'Confuse independence with being left alone: self-regulation needs more teaching at first, not less.',
            'Accept “I just need to revise more” as a reflection. Ask which strategy, on what, for how long.',
            'Expect transfer across subjects without teaching it again in each one.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Zimmerman, B. J. (2002). Becoming a self-regulated learner: an overview. Theory Into Practice, 41(2).',
    'Winne, P. H. & Hadwin, A. F. (1998). Studying as self-regulated learning. In Metacognition in Educational Theory and Practice.',
    'Education Endowment Foundation (2018). Metacognition and self-regulated learning: guidance report.',
    'Dunlosky, J. & Rawson, K. A. (2012). Overconfidence produces underachievement. Learning and Instruction, 22(4).',
  ],
  related: ['teaching/techniques/learning-strategies/metacognition', 'teaching/theories/self-efficacy', 'teaching/theories/attribution-theory', 'teaching/assessment/feedback'],
}

export default guide
