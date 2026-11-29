import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Self-efficacy is a belief about a specific capability: can I do this kind of task, at this level, under these conditions? Bandura showed it predicts effort, persistence and choice better than ability alone, and — unusually for a motivational construct — he specified exactly where it comes from, which makes it something a teacher can build rather than merely hope for.',
  nutshell: [
    'Self-efficacy is **task specific**, not a general feeling about oneself. A student can be high in reading and low in algebra.',
    'Four sources, in order of power: **mastery experiences**, **vicarious experience**, **verbal persuasion**, **physiological and emotional states**.',
    'It predicts **persistence after setbacks** and **what students choose to attempt**, which compounds over years.',
    'Slight overestimation is useful; large overestimation prevents preparation. Calibration still matters.',
    'The teacher’s job is mostly **engineering genuine successes at the edge of difficulty**, then making the student notice them.',
  ],
  sections: [
    {
      id: 'sources',
      title: 'The four sources, and what each looks like in a classroom',
      blocks: [
        {
          t: 'levels',
          caption: 'Listed from the strongest to the weakest. Most school practice over-uses the third.',
          items: [
            { name: 'Mastery experience', body: 'Actually succeeding at something that felt hard. Nothing else comes close. Requires tasks pitched so success is uncertain but reachable, and requires the student to attribute the success to themselves.' },
            { name: 'Vicarious experience', body: 'Seeing someone similar succeed. Similarity matters: a peer who struggled and got there beats a teacher who makes it look effortless.' },
            { name: 'Verbal persuasion', body: '“You can do this” from a credible person with specific reasons. Weak alone, and it collapses if the next attempt fails.' },
            { name: 'Physiological and affective state', body: 'Racing heart read as “I can’t” versus “I’m ready”. Teaching students to reinterpret arousal, and reducing threat in the room, both shift this.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Make the success visible', text: 'A mastery experience only raises efficacy if the student notices it and owns it. Finish hard tasks with: “Two weeks ago you could not do that. What changed?” Keep the earlier work to show.' },
      ],
    },
    {
      id: 'design',
      title: 'Engineering mastery experiences',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Pitch at the edge', body: 'Around 80 per cent success in guided practice is the usual rule of thumb: high enough to keep going, low enough that success means something.' },
            { title: '2. Break the goal into proximal steps', body: 'Distal goals do not build efficacy; near goals that are met do. “Finish the coursework” becomes “plan paragraph one by Thursday”.' },
            { title: '3. Scaffold, then remove', body: 'Success achieved with scaffolds the student can see as temporary still counts, provided the scaffold is later withdrawn and the success repeats.' },
            { title: '4. Attribute correctly', body: 'Tie the result to a controllable act: the method, the practice, the checking. See attribution theory.' },
            { title: '5. Record progress visibly', body: 'Graphs of personal bests, before-and-after work, a running list of “things I can now do”. Progress feedback beats comparison feedback.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Use peer models who found it difficult, including last year’s students on video.',
            'Give feedback on the work, with a next step small enough to act on today.',
            'Let students choose the difficulty level occasionally, then discuss the choice.',
            'Teach the content well: efficacy without competence collapses on contact with assessment.',
          ],
          dont: [
            'Lower the task until success is guaranteed; unearned success teaches nothing and students know it.',
            'Rely on encouragement as a strategy.',
            'Compare students publicly — vicarious experience runs the wrong way for most of the room.',
            'Treat efficacy as self-esteem. Esteem programmes that do not change capability do not change outcomes.',
          ],
        },
      ],
    },
    {
      id: 'collective',
      title: 'Collective efficacy',
      blocks: [
        { t: 'p', text: 'Bandura extended the idea to groups: collective efficacy is a staff’s shared belief that together they can affect student outcomes. In Hattie’s synthesis it sits at the top of the effect-size list, which has made it fashionable — and often misunderstood, since the belief has to be built on actual evidence of impact rather than talked into existence.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What builds it', body: 'Shared evidence that something a team did changed results: a joint intervention, measured before and after, discussed honestly.' },
            { title: 'What does not', body: 'Inspirational training days, posters, and asserting high expectations without changing practice.' },
            { title: 'Why it matters', body: 'Staff who believe they can influence outcomes attribute failure to teaching decisions rather than to intake, and keep looking for a method that works.' },
            { title: 'The caution', body: 'Correlational evidence is strong; causal direction is unclear. Success probably builds belief at least as much as belief builds success.' },
          ],
        },
      ],
    },
    {
      id: 'measure',
      title: 'Measuring it usefully',
      blocks: [
        { t: 'p', text: 'Efficacy questions must be specific and graded, asked before the task, not after. “How confident are you, from 0 to 100, that you could solve a quadratic by completing the square right now?” beats “Do you like maths?”.' },
        {
          t: 'checklist',
          items: [
            'The item names a task, not a subject.',
            'It is graded (0–100), not yes or no.',
            'It is asked before performance, so it predicts rather than reports.',
            'It is paired with an actual score, so calibration can be seen.',
            'It is revisited after a block of teaching, to show change.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The useful conversation', text: 'When confidence and performance disagree, that is the teaching point. Confident and wrong needs a check routine; unconfident and right needs the evidence shown back to them.' },
      ],
    },
  ],
  sources: [
    'Bandura, A. (1997). Self-Efficacy: The Exercise of Control. Freeman.',
    'Usher, E. L. & Pajares, F. (2008). Sources of self-efficacy in school. Review of Educational Research, 78(4).',
    'Schunk, D. H. & DiBenedetto, M. K. (2020). Motivation and social cognitive theory. Contemporary Educational Psychology, 60.',
    'Goddard, R. D., Hoy, W. K. & Woolfolk Hoy, A. (2000). Collective teacher efficacy. American Educational Research Journal, 37(2).',
  ],
  related: ['teaching/theories/social-learning', 'teaching/theories/attribution-theory', 'teaching/motivation/intrinsic-motivation', 'teaching/theories/self-regulated-learning'],
}

export default guide
