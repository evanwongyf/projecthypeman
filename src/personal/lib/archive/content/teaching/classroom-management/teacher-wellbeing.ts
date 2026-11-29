import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Behaviour management and teacher wellbeing are the same subject seen from two sides. The classroom that drains a teacher is usually one where the structures are doing none of the work, and a tired teacher is slower to scan, quicker to escalate and less able to be consistent — which makes the classroom harder, which makes them more tired. This page is about breaking that loop, with the caveat that much of it is organisational rather than personal.',
  nutshell: [
    'The biggest predictors of teacher stress are **workload, behaviour, and a lack of control** — in that order in most surveys.',
    'Behaviour exhausts most when it is **unpredictable and unsupported**, not when it is severe.',
    '**Emotional labour** — performing calm you do not feel — is the specific fatigue of the job, and it is cumulative.',
    'Personal strategies help at the margins; **structural fixes** (marking policy, cover, duty rotas, support systems) do the heavy lifting.',
    'The honest test of a school: what happens when a teacher asks for help with a class.',
  ],
  sections: [
    {
      id: 'loop',
      title: 'The exhaustion loop',
      blocks: [
        {
          t: 'flow',
          title: 'How behaviour and fatigue feed each other',
          nodes: [
            { label: 'High demand, low control', sub: 'Workload, timetable, unclear expectations', tone: 'data' },
            { label: 'Depleted attention', sub: 'Less scanning, slower noticing', tone: 'process' },
            { label: 'Inconsistency', sub: 'Letting things go, then over-reacting', tone: 'model' },
            { label: 'More testing by students', sub: 'The boundary has moved', tone: 'model' },
            { label: 'More incidents, more admin', sub: 'Referrals, calls, meetings', tone: 'output' },
          ],
          loop: 'Which increases demand and reduces control again',
          caption: 'The point of intervention is the second box, which is the one most responsive to structure.',
        },
        { t: 'callout', tone: 'note', title: 'Why consistency is a wellbeing strategy', text: 'Routines that run themselves cost the teacher nothing to maintain and remove dozens of small decisions per lesson. Decision load, not noise, is what makes a day exhausting.' },
      ],
    },
    {
      id: 'structural',
      title: 'What schools control',
      blocks: [
        {
          t: 'table',
          head: ['Pressure', 'Structural fix', 'Common non-fix'],
          rows: [
            ['Marking load', 'Whole-class feedback; marking codes; a policy that sets a maximum, not a minimum', 'Wellbeing day with cake'],
            ['Behaviour escalation', 'On-call that arrives; sanctions that happen; feedback to the referrer', 'Resilience training'],
            ['Planning load', 'Shared schemes and centrally produced resources', 'Asking teachers to “work smarter”'],
            ['Admin and data', 'Fewer data drops; one system, not four', 'A new app to log wellbeing'],
            ['Cover', 'Paid, planned cover with proper work set', 'Goodwill rota'],
            ['Meetings', 'Agenda, finish time, or an email instead', 'Adding a wellbeing item to the meeting'],
            ['Feeling unsupported after an incident', 'A debrief within 24 hours, in work time', 'Signposting to a helpline'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Be sceptical of individual-only solutions', text: 'Offering mindfulness while leaving an unworkable marking policy in place shifts the problem onto the person experiencing it. Both the research on job demands–resources and most teacher surveys point the other way: change the demands and the resources first.' },
      ],
    },
    {
      id: 'personal',
      title: 'What an individual teacher controls',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Front-load the routines', body: 'The hours spent teaching routines in September are the cheapest wellbeing investment available all year.' },
            { title: 'Lower the marking, raise the feedback', body: 'Live marking while circulating, whole-class feedback sheets, peer and self marking against a visible model.' },
            { title: 'Reduce decisions', body: 'A standard lesson shape, standard resources, standard phrases. Novelty is expensive and students do not need it every day.' },
            { title: 'Separate the incident from yourself', body: 'Write a one-line note on what happened and what you will do next time, then close the book. Rumination is the main route from one bad lesson to a bad week.' },
            { title: 'Ask early and specifically', body: '“Can you take Sam for period three on Thursday while I reset the class?” gets help; “things are hard” often does not.' },
            { title: 'Keep a good file', body: 'Notes from students and parents, work you were proud of. In February it is evidence against the voice that says you are no good at this.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The ninety-second rule', text: 'After a confrontation, take ninety seconds before you speak to the student again, and take the next break properly. Teachers who go straight from an incident into the next class carry it into that room.' },
      ],
    },
    {
      id: 'warning',
      title: 'Warning signs, and what to do',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Dreading one specific class for more than two weeks: ask for an observation and a plan, not advice.',
            'Sunday evenings becoming unbearable: this is the classic early marker; act on it rather than waiting.',
            'Working past a set hour every night: set the line and tell someone, so it is visible.',
            'Cynicism about students you used to like: a recognised dimension of burnout, not a personality change.',
            'Sleep, appetite or health changes: see a doctor, and tell someone at work.',
            'Thinking about leaving most days: worth a real conversation before it becomes a decision made in exhaustion.',
          ],
        },
        { t: 'p', text: 'Burnout as described by Maslach has three dimensions — emotional exhaustion, depersonalisation and reduced personal accomplishment — and teaching is one of the professions where it is most studied. It is a response to chronic workplace conditions, not a personal failing, which is also why individual coping has limits.' },
      ],
    },
  ],
  sources: [
    'Maslach, C. & Leiter, M. P. (2016). Understanding the burnout experience. World Psychiatry, 15(2).',
    'Bakker, A. B. & Demerouti, E. (2017). Job demands–resources theory: taking stock and looking forward.',
    'Education Support (UK). Teacher Wellbeing Index, annual.',
    'Department for Education (England) (2018). Reducing teacher workload: marking, planning and data management reports.',
  ],
  related: ['teaching/classroom-management/first-year', 'teaching/classroom-management/hard-classes-and-individuals', 'teaching/classroom-management/routines-and-procedures', 'teaching/concepts/school-leadership'],
}

export default guide
