import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Dual-process theories describe two ways of arriving at an answer: fast, automatic, intuitive processing, and slow, effortful, deliberate reasoning. In a classroom this explains a particular and infuriating pattern — the student who knows the rule, can state the rule, and does not apply it, because an intuitive answer arrived first and felt right.',
  nutshell: [
    '**Type 1**: fast, automatic, parallel, cheap, usually right in familiar situations. **Type 2**: slow, deliberate, serial, effortful, limited by working memory.',
    'Errors come from **intuitive answers that are not checked**, not from inability to reason.',
    'The classic demonstration is the **bat and ball** problem, where the wrong answer arrives first and most people accept it.',
    'Teaching implications: build **correct intuitions through practice**, and teach **when to stop and check**.',
    'Expertise is partly the process of turning good Type 2 reasoning into reliable Type 1 intuition — which is why both matter.',
  ],
  sections: [
    {
      id: 'two',
      title: 'The two processes',
      blocks: [
        {
          t: 'table',
          head: ['', 'Type 1 (intuitive)', 'Type 2 (deliberate)'],
          rows: [
            ['Speed', 'Immediate', 'Slow'],
            ['Effort', 'None noticeable', 'High; competes for working memory'],
            ['Capacity', 'Many processes at once', 'One chain at a time'],
            ['Reliability', 'High in familiar, well-practised domains', 'High when it runs — but it often does not'],
            ['In school', 'Recall of facts, reading words, recognising a question type', 'Multi-step problems, unfamiliar questions, evaluating an argument'],
            ['Failure mode', 'Confident wrong answers to questions designed to mislead', 'Not engaged at all; or runs out of capacity'],
          ],
        },
        {
          t: 'example',
          title: 'Three classroom versions of the bat and ball',
          lines: [
            { label: 'The original', text: 'A bat and a ball cost £1.10. The bat costs £1 more than the ball. How much is the ball? Most people answer 10p. The answer is 5p.' },
            { label: 'Maths', text: '“Which is larger, 0.3 or 0.25?” The intuitive reading — more digits means bigger — arrives first and has to be overridden.' },
            { label: 'Science', text: '“A heavy ball and a light ball are dropped together.” Everyday experience supplies an answer before the physics does.' },
            { label: 'English', text: 'A persuasive but unsupported claim in a source feels true because it is fluent. Evaluating it requires deliberate effort.' },
          ],
        },
      ],
    },
    {
      id: 'inhibition',
      title: 'Inhibition: the skill of not answering',
      blocks: [
        { t: 'p', text: 'Work by Houdé and others suggests that learning a counter-intuitive concept involves inhibiting the intuitive response as well as acquiring the correct one — a function associated with developing executive control. This fits the classroom finding that students who have been taught a concept still revert under speed, stress or distraction: the old response is still there and the brake is what fails.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teach the trap explicitly', body: '“Your brain will want to say 10p. Here is why it does, and here is the check.” Naming the intuitive error makes it noticeable.' },
            { title: 'Insert a pause', body: 'Required thinking time before answers, no hands up, a written answer before discussion. Each one buys Type 2 a chance to run.' },
            { title: 'Teach a check routine', body: 'A specific, short check for the common trap: substitute the answer back, estimate first, check the units, read the question again.' },
            { title: 'Use the error productively', body: 'Collect the intuitive answers, display them, and ask why they are attractive. Students defend the wrong answer better than the teacher can attack it.' },
            { title: 'Watch speed', body: 'Timed conditions push students into Type 1. If accuracy collapses under time pressure, the knowledge is not yet automatic.' },
            { title: 'Build the right intuition', body: 'Practice to the point where the correct response is the fast one. Overriding is a stopgap; automaticity is the destination.' },
          ],
        },
      ],
    },
    {
      id: 'cautions',
      title: 'What the theory does and does not license',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Use it to explain why knowing a rule is not the same as using it.',
            'Design questions whose distractors are the intuitive answers, so you can see who is checking.',
            'Expect reversion under pressure and build checking into exam technique.',
            'Treat fluency and automaticity as a goal, not as a compromise.',
          ],
          dont: [
            'Treat Type 1 as bad. Most expert performance is Type 1, and it is the point of practice.',
            'Treat the two systems as literal brain regions; the labels describe processes, and the framework is contested in detail.',
            'Use “system 1 and system 2” as a personality typology for students.',
            'Teach “slow down and think” as general advice. It only works attached to a specific check for a specific trap.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Related classroom ideas', text: 'Hinge questions use intuitive distractors to diagnose; conceptual change teaching works on exactly the intuitive models that Type 1 supplies; and cognitive load theory explains why Type 2 reasoning collapses when the components are not automatic. The four ideas are the same problem seen from different angles.' },
      ],
    },
  ],
  sources: [
    'Kahneman, D. (2011). Thinking, Fast and Slow. Farrar, Straus and Giroux.',
    'Evans, J. St B. T. & Stanovich, K. E. (2013). Dual-process theories of higher cognition: advancing the debate. Perspectives on Psychological Science.',
    'Houdé, O. & Borst, G. (2015). Evidence for an inhibitory-control theory of the reasoning brain. Frontiers in Human Neuroscience.',
    'Frederick, S. (2005). Cognitive reflection and decision making. Journal of Economic Perspectives.',
  ],
  related: ['teaching/theories/conceptual-change', 'teaching/techniques/questioning/hinge-questions', 'teaching/theories/cognitive-load', 'teaching/theories/expertise'],
}

export default guide
