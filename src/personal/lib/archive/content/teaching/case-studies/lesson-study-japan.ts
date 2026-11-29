import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Japanese lesson study, jugyou kenkyuu, is the oldest continuously practised form of teacher professional development in the world, and the one most admired by researchers who study how teaching actually improves. A group of teachers plans one lesson together in great detail, one of them teaches it while the others watch the students, and then the group analyses what happened. It is slow, cheap and very hard to transplant.',
  nutshell: [
    'The unit of improvement is the **lesson, planned collectively**, not the teacher as an individual.',
    'Observers watch **student thinking**, not teacher performance. No one is being judged.',
    'The **kyouzai kenkyuu** phase — studying the material, the curriculum and known student misconceptions — is the part Western adaptations usually skip.',
    'It spread after **TIMSS video studies** showed Japanese mathematics lessons were structurally different from American ones.',
    'Imported versions often fail because they lack **time, a research question, external knowledge and a culture of public, non-judgemental scrutiny**.',
  ],
  sections: [
    {
      id: 'cycle',
      title: 'The cycle',
      blocks: [
        {
          t: 'cycle',
          caption: 'A cycle typically runs over several weeks; a school may run two or three a year.',
          items: [
            { name: 'Set a research theme', body: 'A long-term goal for the students, often school-wide and several years old: “students who can explain their reasoning”, “students who persevere with unfamiliar problems”.' },
            { name: 'Kyouzai kenkyuu: study the material', body: 'The group studies the topic, the textbook treatment, past research, the curriculum sequence and the misconceptions known to occur. This can take longer than the planning itself.' },
            { name: 'Plan the research lesson', body: 'One lesson, planned in extreme detail: the problem to pose, the anticipated student solutions (including wrong ones), the questions, the board plan, and how the discussion will be sequenced.' },
            { name: 'Teach and observe', body: 'One teacher teaches; colleagues move around the room recording what students do and say. No one looks at the teacher.' },
            { name: 'Post-lesson discussion', body: 'Formal, chaired, with evidence. What did students actually do? Which anticipated solution appeared? What does that say about the plan, not the teacher?' },
            { name: 'Revise and share', body: 'The plan is revised, often retaught by someone else, and written up. Good plans circulate nationally.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Anticipating student responses is the engine', text: 'Planning which wrong answers will appear, and in what order to take them in the discussion, is what turns a lesson plan into a study of learning. It also builds exactly the pedagogical content knowledge that experience alone delivers slowly.' },
      ],
    },
    {
      id: 'structured',
      title: 'The structured problem-solving lesson',
      blocks: [
        { t: 'p', text: 'Japanese mathematics lessons observed in the TIMSS video study typically followed a shape that differs sharply from the Western norm of teacher demonstration followed by exercises. The problem comes first; students work on it before being shown a method; and the teacher orchestrates a discussion of their methods towards the intended idea.' },
        {
          t: 'flow',
          title: 'Four phases',
          nodes: [
            { label: 'Hatsumon', sub: 'Pose one rich problem', tone: 'data' },
            { label: 'Kikan-shidou', sub: 'Students work; teacher circulates and selects whose work to use', tone: 'process' },
            { label: 'Neriage', sub: 'Sequenced whole-class discussion of student methods', tone: 'model' },
            { label: 'Matome', sub: 'Teacher summarises the mathematics that emerged', tone: 'output' },
          ],
          caption: 'Note the similarity to productive failure, and the contrast with “I do, we do, you do”.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Bansho: the board plan', body: 'The whole lesson is built on one board, left to right, with no erasing, so the class can see the argument develop. The board plan is drafted during planning.' },
            { title: 'Selecting and sequencing', body: 'While circulating, the teacher chooses which students will present and in what order, so the discussion builds from accessible to sophisticated.' },
            { title: 'One problem, one lesson', body: 'Coverage is low by Western standards. Depth and connection are the aims.' },
            { title: 'Not discovery learning', body: 'The intended mathematics is decided in advance and taught explicitly in the matome. The problem is the route, not a substitute.' },
          ],
        },
      ],
    },
    {
      id: 'transplant',
      title: 'Why it travels badly',
      blocks: [
        {
          t: 'table',
          head: ['Feature in Japan', 'What happens when imported', 'Fix'],
          rows: [
            ['Time is timetabled for it', 'Squeezed into a twilight session', 'Protect it in the calendar, several half-days a year'],
            ['A research theme over years', 'A one-off cycle with no theme', 'Agree a theme the whole school holds for two or three years'],
            ['Deep study of the material', 'Straight to writing the plan', 'Insist on a kyouzai kenkyuu session with research and textbook comparison'],
            ['Observers watch students', 'Observers watch and judge the teacher', 'Give each observer named students and an observation focus'],
            ['Outside knowledgeable other', 'No external input; the group circulates its own practice', 'Invite a subject expert or use published research in the discussion'],
            ['Public, non-judgemental culture', 'Tied to appraisal, so nobody volunteers', 'Formally separate it from performance management, in writing'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'Evidence', text: 'Studies of lesson study in England and the US show mixed results: a large EEF trial of a lesson study programme found no significant impact on attainment, while smaller studies report improvements in teacher knowledge and collaboration. The consistent finding is that outcomes depend on whether the deep features — the research theme, the material study, the knowledgeable other — were preserved.' },
      ],
    },
    {
      id: 'start',
      title: 'Running one cycle properly',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Three to six teachers, one agreed research theme, and a date in the calendar.',
            'A full session on the material: curriculum, textbook treatments, known misconceptions, past student work.',
            'A written plan including anticipated student responses and the board plan.',
            'Observers assigned to specific students or groups, with a recording sheet.',
            'A chaired post-lesson discussion: the teacher speaks first, then observers, with evidence only.',
            'No judgement of the teacher, recorded or implied, anywhere in the process.',
            'A written revision of the plan, kept where others can use it.',
          ],
        },
        { t: 'quote', text: 'The lesson belongs to the group. If the lesson fails, the plan failed.', by: 'The rule that makes the observation safe' },
      ],
    },
  ],
  sources: [
    'Stigler, J. W. & Hiebert, J. (1999). The Teaching Gap. Free Press.',
    'Lewis, C. & Tsuchida, I. (1998). A lesson is like a swiftly flowing river. American Educator.',
    'Fujii, T. (2016). Designing and adapting tasks in lesson planning: a critical process of lesson study.',
    'Education Endowment Foundation (2017). Lesson Study: evaluation report.',
  ],
  related: ['teaching/theories/variation-theory', 'teaching/concepts/pedagogical-content-knowledge', 'teaching/theories/productive-failure', 'teaching/taxonomies/stages-of-concern'],
}

export default guide
