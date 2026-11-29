import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Restorative practice asks a different set of questions after an incident. Not “what rule was broken and what is the punishment”, but “what happened, who was affected, and what needs to happen to put it right”. It is not an alternative to boundaries, and it is not amnesty. Done well it sits alongside consequences; done badly it becomes a conversation that teaches students that harm costs nothing.',
  nutshell: [
    'Built on the **social discipline window**: high support **and** high expectations — doing things *with* students rather than *to* or *for* them.',
    'The five restorative questions are the whole method, and they work in thirty seconds or in a formal conference.',
    'It works as a **whole-school culture with daily preventive circles**, not as a procedure bolted onto an unchanged system.',
    'Evidence is **mixed but promising**: generally reduced exclusions and better climate; effects on attainment unclear, and implementation quality explains most of the variation.',
    'The common failure: using it only after serious incidents, with no relationship built beforehand and no consequence attached.',
  ],
  sections: [
    {
      id: 'window',
      title: 'The social discipline window',
      blocks: [
        {
          t: 'table',
          head: ['', 'Low support', 'High support'],
          rows: [
            ['**High expectations**', 'TO — punitive. Rules enforced, relationship ignored. Compliance while watched.', 'WITH — restorative. Boundaries held and the student is worked with to repair.'],
            ['**Low expectations**', 'NOT — neglectful. Nothing is said; the behaviour becomes normal.', 'FOR — permissive. Excuses made, harm unaddressed, the student learns nothing.'],
          ],
          caption: 'Wachtel’s window. “With” is the only quadrant that both holds the line and keeps the relationship.',
        },
        { t: 'callout', tone: 'warn', title: 'Restorative is not permissive', text: 'The most common criticism — that it lets students off — describes the FOR quadrant, which is a failure of implementation. A restorative process that ends without the student doing something to put things right has not happened.' },
      ],
    },
    {
      id: 'questions',
      title: 'The five questions',
      blocks: [
        {
          t: 'example',
          title: 'To the person who caused harm',
          lines: [
            { label: '1', text: 'What happened?' },
            { label: '2', text: 'What were you thinking at the time?' },
            { label: '3', text: 'What have you thought about since?' },
            { label: '4', text: 'Who has been affected, and how?' },
            { label: '5', text: 'What needs to happen to put things right?' },
          ],
        },
        {
          t: 'example',
          title: 'To the person harmed',
          lines: [
            { label: '1', text: 'What did you think when you realised what had happened?' },
            { label: '2', text: 'What has been the hardest thing for you?' },
            { label: '3', text: 'How has it affected you and others?' },
            { label: '4', text: 'What needs to happen to put things right?' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Use them small and often', text: 'Thirty seconds at the door after a corridor argument is where most restorative work happens. Save the full conference for serious harm; use the questions daily so they are familiar when it matters.' },
      ],
    },
    {
      id: 'levels',
      title: 'A tiered restorative system',
      blocks: [
        {
          t: 'levels',
          caption: 'Most of the work is preventive. A school that only does the top tier is not restorative.',
          items: [
            { name: 'Affective statements', body: '“When you talk over me I lose my thread and the class loses time.” Naming the impact, in one sentence, in the moment.' },
            { name: 'Restorative questions, informal', body: 'A one-to-one at the door or after the lesson, using the five questions, ending with one action.' },
            { name: 'Circles', body: 'Regular class circles — check-ins, problem-solving, celebrating — that build the relationships the harder conversations will draw on.' },
            { name: 'Restorative conference', body: 'Facilitated meeting with everyone affected, prepared separately beforehand, with a written agreement and a follow-up date.' },
            { name: 'Reintegration', body: 'A structured return after exclusion or a serious incident: what was learned, what support is in place, what success looks like.' },
          ],
        },
      ],
    },
    {
      id: 'running',
      title: 'Running a conference without it going wrong',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Prepare separately', body: 'Meet each person first. Never bring people together cold, and never if the harmed party does not freely want to take part.' },
            { title: '2. Check readiness', body: 'The person who caused harm must accept they played a part. If they deny it entirely, this is a disciplinary matter first.' },
            { title: '3. Set the ground rules', body: 'One person speaks at a time, no name-calling, you may pass, and anyone can stop.' },
            { title: '4. Follow the script', body: 'Harm-causer first on what happened, then those affected, then back. Resist the urge to lecture — silence does more work than you will.' },
            { title: '5. Agree actions in writing', body: 'Specific, achievable, time-bound, and signed. “Be nicer” is not an action.' },
            { title: '6. Follow up', body: 'A date in the diary to check the agreement held. Without this, the process is theatre.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Keep any separate consequence and say so openly: repair and sanction are not alternatives.',
            'Let the harmed party define what repair means where possible.',
            'Train the staff who facilitate; a bad conference can re-victimise.',
            'Record agreements and outcomes so patterns are visible.',
          ],
          dont: [
            'Force an apology. A scripted apology teaches performance, not repair.',
            'Put a bullied student in a room with the bully as a first move.',
            'Use it where there is a serious power imbalance, sexual harm or ongoing risk without specialist advice.',
            'Run it when you are angry, or in the five minutes before a lesson.',
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence says',
      blocks: [
        { t: 'p', text: 'The strongest findings come from whole-school implementations rather than from single techniques. Studies in the United States, England and Australia typically report falls in suspensions and exclusions, improved perceptions of school climate and relationships, and smaller or inconsistent effects on attainment. A large randomised study of a restorative programme in Pittsburgh found reduced suspensions, especially for Black students and girls, alongside no improvement — and in some middle-school maths measures a decline — in academic results.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What predicts success', body: 'Multi-year commitment, training for all staff, daily circles, leadership that models it, and keeping clear boundaries.' },
            { title: 'What predicts failure', body: 'Adopting it to reduce exclusion statistics, training only the pastoral team, no time allocated, and no consequence structure left standing.' },
            { title: 'Teacher concern to take seriously', body: 'If staff feel incidents vanish into conversations with no outcome, they stop referring and the system collapses. Close the loop visibly.' },
            { title: 'Equity argument', body: 'Exclusion falls disproportionately on particular groups; restorative approaches are one of the few interventions with evidence of narrowing that gap.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Wachtel, T. (2013). Defining Restorative. International Institute for Restorative Practices.',
    'Augustine, C. H. et al. (2018). Can Restorative Practices Improve School Climate and Curb Suspensions? RAND.',
    'Hopkins, B. (2004). Just Schools: A Whole School Approach to Restorative Justice.',
    'Department for Education (England) (2024). Behaviour in schools: advice for headteachers and school staff.',
  ],
  related: ['teaching/classroom-management/escalation-and-consequences', 'teaching/classroom-management/relationships-and-rewards', 'teaching/classroom-management/peer-conflict-and-bullying', 'teaching/classroom-management/trauma-informed'],
}

export default guide
