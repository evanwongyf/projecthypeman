import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Taking someone else’s class for an hour is the hardest management job in a school, done by the people with the least information. The students know the teacher is not theirs, the usual sanctions feel distant, and nothing in the room belongs to you. It is almost entirely a problem of the first four minutes, and almost entirely solvable in advance.',
  nutshell: [
    'The first **four minutes decide the hour**: be at the door, have the work visible, know some names.',
    'Borrow authority rather than claim it: **“Mr Tan has left this work and I am reporting back to him.”**',
    'Do not try to be the usual teacher, and do not try to be popular. Be **predictable and uninteresting** in the right way.',
    'Use the **school system exactly**, with names written down and passed on, so consequences land after you have gone.',
    'For the absent teacher: good cover work is **self-explanatory, finishable and checkable** — and the single biggest determinant of the lesson.',
  ],
  sections: [
    {
      id: 'firstfour',
      title: 'The first four minutes',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Arrive before them', body: 'Work on the board, seating plan in hand, door open, you standing in it. Arriving after the class has settled itself costs ten minutes.' },
            { title: '2. Greet and direct at the door', body: '“Morning — in you come, usual seats, the work is on the board, start question one.” Three instructions, given once, at the threshold.' },
            { title: '3. Introduce yourself in one sentence', body: '“I’m Ms Okafor, I’m covering for Mr Tan today, and I’ll be reporting back to him at the end.” Then straight into the work; no speech.' },
            { title: '4. Take the register using the seating plan', body: 'It is the fastest way to learn five names, and using a name early changes the whole hour.' },
            { title: '5. Set the frame', body: '“Mr Tan has left three tasks. We will get through all three. If you finish, there is an extension on the sheet.” Expectation stated as fact.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Learn five names fast', text: 'Pick the five students who will decide the lesson — usually the loudest two, the two nearest the door and one who settled first — and use their names in the first ten minutes. A cover teacher who uses names is a different proposition.' },
      ],
    },
    {
      id: 'moves',
      title: 'Moves that work when the class is not yours',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Borrowed authority', body: 'Refer to the absent teacher constantly and neutrally. “Mr Tan wants this finished” removes the contest between you and the class.' },
            { title: 'Write names, do not threaten', body: 'A sheet on the desk, used visibly and without commentary: names of students doing well and names to follow up. Pass both on.' },
            { title: 'Do not negotiate the work', body: '“That is the work that has been set.” Argument about the task is the most common opening move; close it once and move on.' },
            { title: 'Avoid the lone-hero trap', body: 'Do not promise rewards you cannot give or sanctions you cannot enforce. Promise only to report accurately.' },
            { title: 'Positive report is powerful', body: 'Telling a class you will name the three best contributors to their teacher works better than threatening to name the worst.' },
            { title: 'Know the exit route', body: 'Who to send for, how, and where the nearest colleague is. Check before the lesson, not during it.' },
          ],
        },
        {
          t: 'example',
          title: 'Three common openings and an answer',
          lines: [
            { label: '“We never do this.”', text: '“This is what has been left. Question one, please.”' },
            { label: '“Mr Tan lets us sit where we want.”', text: '“Today the seating plan applies. Thank you.” No justification, no debate.' },
            { label: '“Who even are you?”', text: '“Ms Okafor. Question one.” Short, unbothered, moving on.' },
            { label: '“Can we just watch something?”', text: '“When the three tasks are done, we will see where we are. Starting now.”' },
          ],
        },
      ],
    },
    {
      id: 'setting',
      title: 'Setting cover work that survives you',
      blocks: [
        { t: 'p', text: 'Most bad cover lessons are caused before the teacher is ill. Cover work that is a continuation of yesterday, needs the teacher to explain it, or finishes in fifteen minutes will fail whoever is standing in the room.' },
        {
          t: 'checklist',
          items: [
            'Work that needs no new teaching: consolidation, retrieval, reading with questions, a structured write-up.',
            'More than will fit the hour, with an extension task that is genuinely doable.',
            'Printed, not reliant on a login, a website or the interactive board working.',
            'Instructions on the sheet in students’ language, not notes to the cover teacher.',
            'A seating plan, a class list and any SEN or medical information that the cover teacher needs.',
            'A clear note of who to contact and the school’s behaviour steps.',
            'Something the students must hand in, so the lesson is accountable.',
            'No practical work, no scissors, no internet research without a specific task.',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Collect it in, and respond to it', text: 'If cover work is never marked or mentioned, students learn within two lessons that cover is free time, and every future cover teacher pays for it. Five minutes acknowledging the work in your next lesson protects the system.' },
      ],
    },
    {
      id: 'aftermath',
      title: 'Afterwards',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Leave a written note', body: 'What was completed, who was excellent, who was not, anything unresolved. Three lines is enough; no note means nothing happens.' },
            { title: '2. Pass serious incidents through the system the same day', body: 'Not by leaving a note on a desk. Email the head of department, and the pastoral lead if needed.' },
            { title: '3. Expect the returning teacher to follow up', body: 'Consequences delivered a day later by the regular teacher are more effective than anything a cover teacher can issue in the moment.' },
            { title: '4. For regular cover staff: build a reputation', body: 'The same routines in every room, every time, make the fifth cover lesson in a school easier than the first.' },
          ],
        },
        { t: 'quote', text: 'A cover teacher cannot build a relationship in an hour. They can be completely predictable for an hour, which is almost as useful.', by: 'The working principle' },
      ],
    },
  ],
  sources: [
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Wong, H. K. & Wong, R. T. (2018). The First Days of School — chapters on substitute teaching.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
    'Department for Education (England) (2024). Behaviour in schools: advice for headteachers and school staff.',
  ],
  related: ['teaching/classroom-management/routines-and-procedures', 'teaching/classroom-management/scripts-bank', 'teaching/classroom-management/practical-rooms', 'teaching/guides/classroom/first-lessons'],
}

export default guide
