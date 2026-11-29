import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'When a class is not working, the instinct is to look for a new technique. Usually the problem is in something already in place and slightly broken: a routine that is only enforced on Tuesdays, an instruction given while students are still talking, a sanction that was named and never issued. This is a structured audit — a way to find which part has slipped, with the evidence rather than the feeling.',
  nutshell: [
    'Audit in order: **entry, attention, instructions, transitions, follow-through, task, relationships**.',
    'Collect **evidence**, not impressions: time the transitions, count the call-outs, film five minutes if you can.',
    'Change **one thing at a time** and give it two weeks, or you will not know what worked.',
    'The three most common findings: **instructions given over noise, sanctions not followed through, and work pitched wrongly**.',
    'Ask a colleague to watch one specific thing. A general observation produces general advice.',
  ],
  sections: [
    {
      id: 'audit',
      title: 'The audit',
      blocks: [
        {
          t: 'table',
          head: ['Area', 'Question', 'Evidence to collect', 'If it fails'],
          rows: [
            ['Entry', 'Are all students working within three minutes?', 'Time it for five lessons', 'Task on the board before they enter; greet at the door; same starter format'],
            ['Attention', 'Do I get full silence on the signal within five seconds?', 'Count seconds, three times a lesson', 'Re-teach the signal; wait every single time'],
            ['Instructions', 'Do I ever speak over noise?', 'Tally, or ask an observer', 'Pause, wait, then speak; one instruction at a time'],
            ['Transitions', 'How long between activities?', 'Stopwatch', 'Script and rehearse; give the instruction before the materials'],
            ['Follow-through', 'Did everything I named actually happen?', 'Check your sanction log against your memory', 'Name fewer consequences; log them immediately; issue every one'],
            ['Task', 'Is the work at the right level and is there enough of it?', 'Books: how much is done, where it stops', 'Re-pitch; add an extension; model the first item'],
            ['Positivity', 'What is my ratio of positive to corrective comments?', 'Ask someone to tally for ten minutes', 'Aim for about five to one; narrate the positive'],
            ['Relationships', 'Can I name something true about every student?', 'Try to write the list from memory', 'Two-by-ten with the three hardest; greet at the door'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Measure before you change', text: 'A single number — seconds to settle, call-outs in ten minutes, percentage of the class with pens moving at minute five — turns an argument with yourself into a project with a baseline.' },
      ],
    },
    {
      id: 'common',
      title: 'The usual diagnoses',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Talking over noise', body: 'The most common and the most damaging. Every instruction given at 90 per cent silence teaches that your voice is background. Fix: wait, every time, however long the first week takes.' },
            { title: 'Named but not issued', body: 'You said “that is a detention” four times on Monday and issued one. The class has learned the ladder is decorative. Fix: say less, log instantly, issue all of it.' },
            { title: 'Dead time', body: 'The three minutes while you take the register, hand out books or find the file. Fix: a task that runs from the second they sit down.' },
            { title: 'Pitch', body: 'Disruption clustered at the start of independent work usually means the work is too hard; clustered at the end usually means too easy or too short.' },
            { title: 'The audience', body: 'Corrections given publicly to a student who cannot afford to back down. Fix: proximity, quiet voice, walk away.' },
            { title: 'Inconsistency across the week', body: 'Period five Friday is a different teacher from period one Tuesday. Fix: a fixed lesson shape that survives being tired.' },
          ],
        },
      ],
    },
    {
      id: 'observation',
      title: 'Getting a useful observation',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Ask for one focus', body: '“Count how many instructions I give while students are talking.” One measurable thing beats a general impression.' },
            { title: '2. Ask them to watch the students', body: 'Where does attention drift, and at what minute? The students are better evidence than the teacher.' },
            { title: '3. Get the data, not the judgement', body: 'Numbers and quotations. “You said ‘shh’ eleven times” is usable; “good relationships” is not.' },
            { title: '4. Pick one change', body: 'Write it as an if-then: “When I give an instruction, I will stop, wait and count to three before speaking.”' },
            { title: '5. Re-measure in two weeks', body: 'Same observer, same count. Improvement is what justifies keeping the change.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Filming yourself', text: 'Five minutes of video is more informative than an hour of being observed, because you will see the thing you do not know you do — standing with your back to the room, talking through transitions, looking only at the left-hand side. It is uncomfortable once and useful permanently.' },
      ],
    },
    {
      id: 'reset',
      title: 'Resetting a class that has slipped',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Pick the moment', body: 'After a holiday or a weekend, not in the middle of a bad lesson.' },
            { title: '2. Say it once, briefly, without blame', body: '“The last few weeks have not been good enough, and some of that is on me. Here is what changes from today.”' },
            { title: '3. Name three specific changes', body: 'New seating plan, silent starter every lesson, phones in bags. Written on the board, not a speech.' },
            { title: '4. Over-enforce for ten days', body: 'Every single time, from the first lesson, with no exceptions and no irritation.' },
            { title: '5. Notice the improvement out loud', body: '“That settle was eight seconds faster than Monday.” Students need to see the new standard being met.' },
            { title: '6. Contact home with good news', body: 'Three calls in the first week of the reset buys enormous goodwill in the room.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kounin, J. S. (1970). Discipline and Group Management in Classrooms.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
    'Rogers, B. (2015). Classroom Behaviour, 4th edition.',
    'Deans for Impact (2016). Practice with Purpose: the emerging science of teacher expertise.',
  ],
  related: ['teaching/classroom-management/proactive-strategies', 'teaching/classroom-management/routines-and-procedures', 'teaching/classroom-management/behaviour-data', 'teaching/classroom-management/hard-classes-and-individuals'],
}

export default guide
