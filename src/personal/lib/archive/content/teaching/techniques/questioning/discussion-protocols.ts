import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'A whole-class discussion has a predictable failure mode: six students talk, the teacher does a third of the talking, and the rest watch. Protocols fix this by deciding in advance who speaks, when, for how long and about what. They are unglamorous, they feel artificial for the first two attempts, and they change the distribution of thinking in a room more than any exhortation to participate.',
  nutshell: [
    'The problem is **participation ratio**: in open discussion a minority of students do nearly all of the talking and the thinking.',
    'Protocols trade **spontaneity for distribution**, which is almost always the right trade in a class of thirty.',
    'Choose by purpose: **generate, deepen, decide, critique or review**.',
    'Three universal rules: **write before you talk**, **a reason with every claim**, and **name who you are responding to**.',
    'The teacher’s hardest job is **not filling silences** and not evaluating every contribution, which closes the exchange.',
  ],
  sections: [
    {
      id: 'protocols',
      title: 'A working set',
      blocks: [
        {
          t: 'table',
          head: ['Protocol', 'How it runs', 'Best for', 'Watch out for'],
          rows: [
            ['Think–write–pair–share', 'Silent thinking, written answer, pair, then whole class', 'Any question worth answering', 'Skipping the writing, which is what makes the pair work'],
            ['Harkness / seminar', 'Students discuss a text around a table; teacher silent, maps who speaks', 'Analysis of a shared text with a mature group', 'Needs training and a text everyone has read'],
            ['Fishbowl', 'Inner circle discusses, outer circle observes against criteria, then swap', 'Teaching discussion itself; making quality visible', 'Outer circle disengaging without a job'],
            ['Socratic seminar', 'Opening, core and closing questions; evidence from the text required', 'Interpretation, ethics, open questions', 'Drifting into opinion without evidence'],
            ['Four corners', 'Students physically move to a position and defend it; may move when persuaded', 'Taking a position, hearing argument, changing your mind', 'Social pressure to follow friends'],
            ['Silent discussion', 'Written conversation on shared paper or a shared document', 'Including quiet students; a record of reasoning', 'Slower; needs a tight prompt'],
            ['Chalk talk', 'Everyone writes and responds on a board around a central question, in silence', 'Generating ideas without dominance', 'Needs time and board space'],
            ['Structured academic controversy', 'Pairs argue one side, swap sides, then drop roles and seek consensus', 'Genuinely two-sided issues', 'Hard topics need careful framing'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Write first, always', text: 'Thirty seconds of silent writing before any discussion raises the number of students with something to say from about eight to about thirty, improves the quality of what is said, and costs nothing. It is the single highest-value habit in this list.' },
      ],
    },
    {
      id: 'moves',
      title: 'Teacher moves inside a discussion',
      blocks: [
        {
          t: 'example',
          title: 'Talk moves that keep the thinking with the students',
          lines: [
            { label: 'Revoice', text: '“So you are saying that the cost falls on the consumer. Have I got that right?”' },
            { label: 'Ask for reasoning', text: '“What is your evidence for that?”' },
            { label: 'Apply to another student', text: '“Do you agree with Noor? Why or why not?”' },
            { label: 'Prompt for more', text: '“Would someone like to add on?”' },
            { label: 'Wait', text: 'Say nothing for five seconds. Then five more.' },
            { label: 'Press without judging', text: '“Say more about that.” — note that it does not reveal whether the answer was right, which keeps others thinking.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Keep a tally of who has spoken, visibly, and use it.',
            'Let silence run; the person about to speak is usually the one thinking hardest.',
            'Give the question in advance for harder discussions, so preparation is possible.',
            'End with individual written work, so the talk is consolidated and assessable.',
          ],
          dont: [
            'Evaluate each contribution as it lands — “great, yes, exactly” — which tells the class the thinking is finished.',
            'Rescue a struggling student too fast; offer time or a partner first.',
            'Use discussion for content nobody knows yet.',
            'Reward volume: the loudest contributions are not the best.',
          ],
        },
      ],
    },
    {
      id: 'teaching-it',
      title: 'Teaching students to discuss',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Agree ground rules with the class', body: 'Reasons, build on others, disagree with ideas not people, everyone contributes. Written by them, displayed, revisited.' },
            { title: '2. Give sentence stems', body: '“I agree with … because …”, “I want to challenge …”, “Building on what … said …”. Remove them when they are no longer needed.' },
            { title: '3. Model a good discussion and a bad one', body: 'A fishbowl with the teacher and three students, deliberately done badly first, is memorable and quick.' },
            { title: '4. Observe against criteria', body: 'Students tally reasons given, questions asked and people referred to. The data changes behaviour faster than the rules do.' },
            { title: '5. Review the process, not only the content', body: 'Two minutes at the end: what made it work, what to change next time.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Equity of voice', text: 'Observational studies repeatedly find participation unevenly distributed by confidence, gender, attainment and language status. A protocol removes the need for the teacher to notice and compensate in real time, which is why it is a fairness tool as much as a pedagogical one.' },
      ],
    },
  ],
  sources: [
    'Michaels, S. & O’Connor, C. (2012). Talk Science Primer — the talk moves.',
    'Alexander, R. (2020). A Dialogic Teaching Companion.',
    'Johnson, D. W. & Johnson, R. T. (1988). Structured academic controversy.',
    'National School Reform Faculty. Protocols for professional and classroom discussion.',
  ],
  related: ['teaching/taxonomies/talk-types', 'teaching/techniques/questioning/socratic', 'teaching/subjects/talk', 'teaching/techniques/methodologies/philosophy-for-children'],
}

export default guide
