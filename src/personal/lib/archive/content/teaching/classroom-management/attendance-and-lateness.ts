import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Attendance is the precondition for every other intervention, and since the pandemic it has become the dominant problem in many systems. It is also the area where schools most often apply pressure to the families least able to respond to it. The research is clear about the size of the effect and reasonably clear about what helps.',
  nutshell: [
    '**Persistent absence** (commonly defined as missing 10 per cent or more of sessions) predicts attainment strongly, and the relationship is close to linear — every day counts.',
    'Absence is **concentrated**: a small group of students accounts for most missed days, and the causes cluster.',
    'The main drivers: **illness and mental health, anxiety about school, unmet SEN, caring responsibilities, poverty, and disengagement**.',
    'What works: **early, personal, relational contact**; removing the specific barrier; and simple **information nudges** to parents.',
    'What works less: **fines and prosecution as a first move**, and generic attendance assemblies.',
  ],
  sections: [
    {
      id: 'size',
      title: 'The size of the effect',
      blocks: [
        { t: 'p', text: 'English Department for Education analyses have repeatedly shown a steep gradient: pupils with the highest attendance are far more likely to reach expected standards than those who are persistently absent, and the relationship holds after controlling for prior attainment and disadvantage. US research finds similar patterns for chronic absenteeism, with effects visible from kindergarten onwards.' },
        {
          t: 'bars',
          title: 'Indicative relationship between attendance and attainment',
          unit: 'relative likelihood of reaching expected standards',
          items: [
            { label: 'Attendance 99–100%', value: 100 },
            { label: 'Attendance 95–97%', value: 88 },
            { label: 'Attendance 90–94%', value: 70 },
            { label: 'Persistent absence (below 90%)', value: 48 },
            { label: 'Severe absence (below 50%)', value: 15 },
          ],
          caption: 'Indexed illustration of the published pattern rather than exact figures, which vary by country, phase and year.',
        },
        { t: 'callout', tone: 'warn', title: 'Correlation and cause', text: 'Much of the association reflects the circumstances that cause absence — illness, poverty, chaos at home — rather than the missed lessons alone. That does not make it less important, but it does mean that pressure on attendance without addressing the cause moves the number and not the child.' },
      ],
    },
    {
      id: 'causes',
      title: 'Finding the actual cause',
      blocks: [
        {
          t: 'table',
          head: ['Pattern', 'Likely cause', 'First response'],
          rows: [
            ['Monday mornings', 'Weekend routine, home circumstances, Sunday dread', 'Call home Friday; a reason to be there first thing Monday'],
            ['One subject, repeatedly', 'Relationship, work too hard, humiliation in that room', 'Talk to the student; speak to the teacher; change the seat or the group'],
            ['After lunch', 'Social difficulty at break, bullying, hunger', 'Supervise the gap; a lunchtime club; check for peer conflict'],
            ['Whole days, sporadic', 'Illness, caring responsibilities, mental health', 'Family conversation; medical evidence route; early help referral'],
            ['Gradual decline over months', 'Emotionally based school avoidance; unmet SEN', 'Act early — this pattern hardens quickly; assessment and a graded return plan'],
            ['Lateness every day', 'Morning routine, transport, younger siblings, sleep', 'Practical problem solving, not sanctions: a later form slot, a buddy, an alarm'],
            ['Sudden stop', 'Safeguarding concern, major family event', 'Same-day contact and follow the safeguarding route'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Ask the student', text: 'The most under-used attendance intervention is a direct, unhurried question to the child about what makes coming in hard, from someone they trust. Schools frequently have a long paper trail with the family and have never asked.' },
      ],
    },
    {
      id: 'works',
      title: 'What the evidence supports',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Personal relational contact', body: 'A named adult who notices and asks, same day, every time. The most frequently cited feature of successful approaches.' },
            { title: 'Information nudges', body: 'Letters and texts telling parents how many days their child has missed, compared with the average, produce small but consistent improvements at near-zero cost — people systematically underestimate their child’s absence.' },
            { title: 'Removing the specific barrier', body: 'Uniform, transport, breakfast, a quiet place at break, a medical plan. Many absences have one concrete obstacle behind them.' },
            { title: 'Graded return', body: 'For anxiety-based avoidance, a planned partial timetable with a clear increase schedule beats either full attendance demands or indefinite absence.' },
            { title: 'Mentoring and targeted support', body: 'Works when it is sustained and the mentor has time; weak when it is a weekly check-in with a rotating adult.' },
            { title: 'Legal measures', body: 'Have a place at the end of a graduated response, not at the start. Used early, fines damage the relationship with families who are often already struggling.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Emotionally based school avoidance', text: 'A distinct and growing category: anxiety-driven non-attendance, often in students with high academic ability and sometimes undiagnosed autism or anxiety disorders. Pressure makes it worse. The approach that works is collaborative, gradual and involves health services as well as the school.' },
      ],
    },
    {
      id: 'classroom',
      title: 'What a class teacher can do',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Notice out loud when a student returns: “Good to see you — here’s what we did.” Returning after absence is hard, and a cold return makes the next absence likelier.',
            'Have a catch-up routine that does not punish the absence: a summary sheet, a buddy, the key task rather than everything.',
            'Make the first five minutes worth arriving for, so lateness costs something the student notices.',
            'Deal with lateness quietly at the door, not with a public interrogation that makes arriving late worse than not arriving.',
            'Flag patterns early to the tutor or pastoral lead; subject teachers often see the shape first.',
            'Tell the student directly that you noticed they were missing and that it mattered. For some students this is the whole intervention.',
          ],
        },
        { t: 'quote', text: 'Every system that improved attendance did the same unglamorous thing: someone noticed, the same day, every day, and asked why.', by: 'The common thread' },
      ],
    },
  ],
  sources: [
    'Department for Education (England) (2022–2024). Working together to improve school attendance; pupil absence statistics.',
    'Balfanz, R. & Byrnes, V. (2012). The Importance of Being in School. Johns Hopkins University.',
    'Rogers, T. & Feller, A. (2018). Reducing student absences at scale by targeting parents’ misbeliefs. Nature Human Behaviour, 2.',
    'Education Endowment Foundation (2022). Attendance interventions: rapid evidence assessment.',
  ],
  related: ['teaching/classroom-management/behaviour-data', 'teaching/case-studies/covid-learning-loss', 'teaching/special-education/needs/semh', 'teaching/classroom-management/parents-and-conversations'],
}

export default guide
