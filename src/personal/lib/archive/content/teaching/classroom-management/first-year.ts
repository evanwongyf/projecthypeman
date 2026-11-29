import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Most new teachers are not short of ideas. They are short of the twenty small habits that experienced teachers no longer notice themselves doing, and they are spending so much time planning that there is none left for the habits. This page is the triage list: what to fix first, what to ignore until Christmas, and what to do in the week when it all goes wrong.',
  nutshell: [
    'Fix **entry, attention signal, transitions and exit** before anything else. They are 80 per cent of the problem.',
    'Pick **three non-negotiables** and enforce them completely, rather than ten enforced sometimes.',
    'Plan the **routine**, not just the content: most failed lessons were well planned and badly started.',
    '**Follow through on everything you say**, including the small things, for the first half term. This is the whole reputation.',
    'Protect sleep and one evening a week from the start. Burnout in year one is a timetable problem, not a character problem.',
  ],
  sections: [
    {
      id: 'firstweeks',
      title: 'The first three weeks',
      blocks: [
        {
          t: 'checklist',
          items: [
            'A seating plan for every class, from lesson one, printed and used to learn names.',
            'The same entry routine every lesson: door, greeting, task on the board, starter begun in silence.',
            'One attention signal, taught and rehearsed in lesson one.',
            'Three rules, displayed, justified once, enforced always.',
            'A written sanction ladder on your desk so you never improvise under pressure.',
            'The names of the head of department, the pastoral lead, the SENCO and the person who handles on-call.',
            'A positive contact home for two students per class in the first fortnight.',
            'Lesson materials ready the night before, including a spare task.',
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Be stricter than feels natural', text: 'It is straightforward to relax later and nearly impossible to tighten. The teacher who starts warm and loose in September is renegotiating the whole deal in November, with a class that has already learned what you let go.' },
      ],
    },
    {
      id: 'triage',
      title: 'Triage: what to work on, in order',
      blocks: [
        {
          t: 'levels',
          caption: 'Work down this list. Do not start on questioning technique while the entry routine is broken.',
          items: [
            { name: '1. Start of lesson', body: 'Students in, settled and working within three minutes, every time. If this is wrong, everything after it is harder.' },
            { name: '2. Attention and transitions', body: 'One signal, full silence, short movements between activities. Count them and get faster.' },
            { name: '3. Follow-through', body: 'Every sanction you name is issued; every detention you set happens. Say less and do all of it.' },
            { name: '4. Task design and pace', body: 'Work pitched right, with enough of it. A large share of year-one disruption is boredom or impossibility.' },
            { name: '5. Explanation and modelling', body: 'Clearer explanations, worked examples, checking for understanding.' },
            { name: '6. Feedback and assessment', body: 'Efficient marking that changes what students do next.' },
            { name: '7. Everything else', body: 'Group work, projects, technology, the ambitious things. Later, and they will work by then.' },
          ],
        },
      ],
    },
    {
      id: 'badweek',
      title: 'The week it goes wrong',
      blocks: [
        { t: 'p', text: 'Nearly every new teacher has one: a class that turns, a lesson observed on the worst day, the feeling that everyone else can do this. It is so common as to be a stage rather than a signal.' },
        {
          t: 'steps',
          items: [
            { title: '1. Reset one class, not all of them', body: 'Pick the worst. Plan a two-minute reset speech, three specific changes, and a new seating plan. Announce it once, calmly, and start.' },
            { title: '2. Ask for a specific observation', body: 'Not “can you watch me teach” but “can you watch my first five minutes with 9C and tell me what you see”. Specific requests get useful answers.' },
            { title: '3. Go and watch someone with the same class', body: 'The single most useful hour available. Watch the students, not the teacher: what do they do differently, and when?' },
            { title: '4. Lower the planning load deliberately', body: 'Use the department resources unchanged for a fortnight. Spend the hours on routines instead.' },
            { title: '5. Tell someone', body: 'A mentor, a head of department, anyone. Struggling silently in year one is the normal route to leaving in year three.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'The honest timeline', text: 'Most new teachers describe the dip as starting in late October and lifting around February, which lines up with the classic account of the phases of first-year teaching: anticipation, survival, disillusionment, rejuvenation, reflection. Knowing the shape makes the dip survivable.' },
      ],
    },
    {
      id: 'sustain',
      title: 'Making it sustainable',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Mark less, but respond to what you mark: whole-class feedback sheets beat written comments on thirty books.',
            'Reuse and adapt; originality is not a professional virtue in year one.',
            'Protect one evening and one weekend day completely, from September.',
            'Keep a file of what worked; you will not remember in a year’s time.',
            'Eat lunch away from your desk at least twice a week, with other people.',
          ],
          dont: [
            'Compete on hours worked; it is the fastest route out of the profession.',
            'Take behaviour personally. A fifteen-year-old testing you is doing their job.',
            'Try to fix everything a lesson observation raised at once; take one thing.',
            'Stay in the room every break. The staffroom is where the practical knowledge is.',
          ],
        },
        { t: 'quote', text: 'In the first year, consistency beats brilliance. A dull, predictable, well-run lesson teaches more than an inspired one in a room you have lost.', by: 'What experienced colleagues mean when they say “keep it simple”' },
      ],
    },
  ],
  sources: [
    'Moir, E. (1990). Phases of first-year teaching. California New Teacher Project.',
    'Wong, H. K. & Wong, R. T. (2018). The First Days of School.',
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
  ],
  related: ['teaching/guides/classroom/first-lessons', 'teaching/classroom-management/routines-and-procedures', 'teaching/classroom-management/scripts-bank', 'teaching/classroom-management/teacher-wellbeing'],
}

export default guide
