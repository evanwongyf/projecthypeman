import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Advice about classroom management is usually written as if children were one age. In practice the same principle — be consistent, be warm, be clear — produces different actions in a Primary 2 room, a lower secondary class and a group of sixteen-year-olds, and a teacher who moves phase often fails for a term while they relearn the local version.',
  nutshell: [
    'Early years and lower primary: **routines are the curriculum**; attention is short, transitions are frequent, and modelling beats explaining.',
    'Upper primary: **fairness is the organising value**; children track consistency closely and will tell you about it.',
    'Lower secondary: **peer audience dominates**; never make a student choose between you and their standing with the class.',
    'Upper secondary: **rationale and respect**; compliance is negotiated through credibility, not position.',
    'Across all phases the constants are **relationship, predictability and follow-through** — only the surface changes.',
  ],
  sections: [
    {
      id: 'table',
      title: 'The same principle, four phases',
      blocks: [
        {
          t: 'table',
          head: ['', 'Early years / lower primary', 'Upper primary', 'Lower secondary', 'Upper secondary'],
          rows: [
            ['Attention span for one activity', '5–10 minutes', '10–15 minutes', '15–20 minutes', '20–30 minutes'],
            ['Main lever', 'Routine and song, visual cues', 'Fairness and responsibility', 'Relationship and status management', 'Rationale and purpose'],
            ['Praise', 'Public, immediate, enthusiastic', 'Public, specific', 'Often private; public praise can cost status', 'Specific, adult in tone, about the work'],
            ['Correction', 'Immediate, brief, physical proximity', 'Private word, clear next step', 'Quiet, brief, no audience, defer the discussion', 'Adult-to-adult, with the reason stated'],
            ['Transitions', 'Signalled, rehearsed, sung or counted', 'Timed and rehearsed', 'Timed, with a visible task waiting', 'Light-touch; the task is the signal'],
            ['Typical flashpoint', 'Lining up, carpet time, resources', 'Group work, playground fallout brought inside', 'Entry, phones, low-level status games', 'Lateness, deadlines, disengagement'],
            ['What undermines you', 'Unpredictability', 'Being seen as unfair', 'Humiliating a student publicly', 'Being unprepared or not knowing the subject'],
          ],
        },
      ],
    },
    {
      id: 'primary',
      title: 'Primary specifics',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Teach the routine, do not announce it', body: 'Model it, practise it with the class, praise the practice, repeat it the next day. Five minutes spent in September buys hours in October.' },
            { title: 'Carpet time and the circle', body: 'Fixed places, a signal for hands, and a time limit. Most carpet problems are duration problems.' },
            { title: 'Resource management', body: 'Half of primary disruption is pencils, glue and lids. Monitors, trays and a packing-away routine remove it.' },
            { title: 'Playground spillover', body: 'Deal with it at the door before the lesson, or it will run through the next forty minutes underground.' },
            { title: 'Visual timetable', body: 'Not only for children with additional needs. Knowing what comes next reduces the questions and the anxiety.' },
            { title: 'Name what you want', body: '“Walking feet”, “listening eyes”, “tidy table” — positively framed, so the instruction contains the model.' },
          ],
        },
      ],
    },
    {
      id: 'secondary',
      title: 'Secondary specifics',
      blocks: [
        { t: 'p', text: 'The structural difference is that a secondary teacher sees a class for an hour or two a week and shares those students with ten colleagues. Relationship has to be built in smaller slices, consistency has to be shared across a department, and status in front of peers becomes the main currency in the room.' },
        {
          t: 'dodont',
          do: [
            'Meet them at the door and use names from week one; it is harder and matters more than in primary.',
            'Correct quietly and briefly, then move away so they can comply without an audience watching.',
            'Defer arguments: “I’ll talk to you at the end” wins almost every time.',
            'Keep a lesson-by-lesson record so a pattern can be shown to a tutor or parent.',
            'Teach the phone routine explicitly rather than reacting to each phone.',
          ],
          dont: [
            'Issue public ultimatums — they force a student to defend their standing.',
            'Use whole-class sanctions for individual behaviour; it costs you the compliant majority.',
            'Comment on appearance, friends or family.',
            'Try to be liked first. Respect is earned through clarity and competence, and liking follows.',
          ],
        },
        {
          t: 'example',
          title: 'Status-safe correction in a secondary room',
          lines: [
            { label: 'Public version (poor)', text: '“Jamie! That is the third time. Do you want to be removed?”' },
            { label: 'Status-safe version', text: '(walks over, crouches, quietly) “I need the phone away and question four started. I’ll come back in two minutes.” (walks away)' },
            { label: 'If it continues', text: '(quietly) “That’s the next step now — see me at the end. Carry on with four.” No audience, no debate, no change in volume.' },
          ],
        },
      ],
    },
    {
      id: 'post16',
      title: 'Sixteen and over, and adult learners',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Compliance is voluntary', body: 'Sanctions have little bite. The levers are purpose, relevance, relationship and the student’s own goals.' },
            { title: 'Name the contract', body: 'Agree expectations in the first session, including lateness, phones and deadlines, and refer back to the agreement rather than to your authority.' },
            { title: 'Disengagement looks different', body: 'Absence, silence and late work rather than disruption. Track attendance and contact early.' },
            { title: 'Adults bring histories', body: 'Many adult learners carry a bad experience of school. Early, visible success matters more than content coverage in week one.' },
            { title: 'Treat them as colleagues', body: 'Explain the reason for a task. “Because it is on the syllabus” loses the room; “because the exam asks you to do this under time pressure” keeps it.' },
            { title: 'Still set boundaries', body: 'Adult learners report that tutors who let sessions drift are the ones they rate lowest. Respect includes starting on time.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Moving phase', text: 'If you move from primary to secondary or back, expect a term of recalibration. The error is assuming your previous register will read the same way: primary warmth can read as patronising to fifteen-year-olds, and secondary briskness can read as cold to seven-year-olds.' },
      ],
    },
  ],
  sources: [
    'Rogers, B. (2015). Classroom Behaviour, 4th edition. Sage.',
    'Wong, H. K. & Wong, R. T. (2018). The First Days of School.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
    'Knowles, M. S. (1980). The Modern Practice of Adult Education: From Pedagogy to Andragogy.',
  ],
  related: ['teaching/classroom-management/routines-and-procedures', 'teaching/guides/classroom/first-lessons', 'teaching/guides/contexts/adults', 'teaching/classroom-management/scripts-bank'],
}

export default guide
