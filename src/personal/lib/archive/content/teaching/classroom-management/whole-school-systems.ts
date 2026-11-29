import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'An individual teacher can run a well-managed room in a badly run school, but it costs them far more than it should. Whole-school behaviour systems exist to make the baseline a property of the building rather than of the teacher: the same expectations in every corridor, the same response to the same incident, and a visible route from a low-level warning to serious support.',
  nutshell: [
    'The research-supported core is **consistency**: identical expectations, taught explicitly, enforced the same way by every adult.',
    '**PBIS/PBS** is the best-evidenced framework: define a few values, teach them as behaviours, acknowledge them, and use data to decide.',
    'A system needs **three tiers**: universal for all, targeted for some, individual for a few — with named thresholds between them.',
    'Most systems fail on **centre–classroom trust**: teachers stop referring when nothing happens, leaders see fewer referrals and conclude it is working.',
    'Behaviour data should be **analysed by time, place, staff member and group**, not just totalled.',
  ],
  sections: [
    {
      id: 'tiers',
      title: 'The three tiers in practice',
      blocks: [
        {
          t: 'levels',
          caption: 'Rough proportions from PBIS implementations: most students never need more than tier 1.',
          items: [
            { name: 'Tier 1 — universal (about 80–85 per cent)', body: 'Three to five school-wide expectations, taught as concrete behaviours per setting, acknowledged routinely, with a shared classroom routine set and a shared response ladder.' },
            { name: 'Tier 2 — targeted (about 10–15 per cent)', body: 'Standardised, quickly accessible supports: check-in/check-out with a named adult, mentoring, a social skills group, a report card with daily goals, a timetable adjustment.' },
            { name: 'Tier 3 — intensive (about 1–5 per cent)', body: 'Individual functional behaviour assessment, a written behaviour support plan, multi-agency involvement, and a risk-managed plan for crisis.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Check-in/check-out is the best value tier 2', text: 'A student starts the day with a named adult, carries a card scored by each teacher against two or three goals, and checks out at the end. It is cheap, well evidenced for attention-maintained behaviour, and it fails mainly when the adult is inconsistent.' },
      ],
    },
    {
      id: 'tier1',
      title: 'Building tier 1 so it is real',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Choose three to five expectations', body: 'Positively phrased, memorable, and applicable everywhere: Ready, Respectful, Safe is the common set. Fewer is better.' },
            { title: '2. Build the matrix', body: 'A grid of expectation × setting (classroom, corridor, canteen, bus, online) filled with observable behaviours. “Respectful in the canteen” means queue, say please, clear your tray.' },
            { title: '3. Teach them like curriculum', body: 'Explicit lessons at the start of the year, modelled, practised and re-taught after holidays. Most schools write the matrix and skip the teaching.' },
            { title: '4. Acknowledge them', body: 'A simple, frequent acknowledgement system aimed at a ratio of roughly five positive interactions to one correction.' },
            { title: '5. Agree the response ladder', body: 'One ladder, in every room, with the same words: reminder, warning, move, time out, call out. Staff who improvise create the inconsistency students exploit.' },
            { title: '6. Review on data monthly', body: 'Referrals per day per month, by location, time, staff member, student group and behaviour type.' },
          ],
        },
        {
          t: 'table',
          head: ['Data pattern', 'What it usually means', 'First action'],
          rows: [
            ['Spike at one time of day', 'Transition or unstructured time problem', 'Supervision and routine for that slot'],
            ['One corridor or stairwell', 'Design and supervision', 'Staff presence, one-way system, timing'],
            ['One staff member, many referrals', 'Support need, not a disciplinary matter', 'Coaching, co-teaching, routine audit'],
            ['Few referrals but high staff dissatisfaction', 'Teachers have stopped referring', 'Ask why; check what happens after a referral'],
            ['Group disproportionality', 'Possible bias in application', 'Analyse by behaviour type; review discretionary categories'],
            ['Rising repeat referrals for the same students', 'Tier 2 missing or ineffective', 'Named intervention with entry and exit criteria'],
          ],
        },
      ],
    },
    {
      id: 'consistency',
      title: 'The consistency problem',
      blocks: [
        { t: 'p', text: 'Students test the boundary in each room until they learn where it is. If it moves between rooms, testing is rational and continuous. The hard part of consistency is not writing the policy but the hundred small discretionary moments — the lateness let go, the phone not challenged, the coat allowed — which teach the real rule.' },
        {
          t: 'dodont',
          do: [
            'Make the policy short enough that every adult can recite it.',
            'Script the first thirty seconds of a correction so everyone says roughly the same thing.',
            'Have leaders visible at transitions, doing the same things they ask of staff.',
            'Close the loop on every referral, even with one line, so staff know it was handled.',
            'Train new staff, cover teachers and support staff on the system in their first week.',
          ],
          dont: [
            'Publish a policy with twelve steps and expect fidelity.',
            'Allow senior staff to override a teacher’s sanction without speaking to them first.',
            'Let “professional judgement” become a synonym for no shared standard.',
            'Measure success by exclusion numbers alone; they can be reduced by simply not recording.',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Consistency is not uniformity', text: 'The response is consistent; the adjustment is individual. A child with an EHCP or a known trauma history may have a different plan, written down and known to staff, and that is consistency with the plan rather than an exception to the system.' },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence and arguments',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What has evidence', body: 'School-wide PBIS: randomised trials report reduced office referrals and suspensions and improved climate; some studies also find attainment gains. Good Behavior Game has long-term evidence from Baltimore.' },
            { title: 'What is contested', body: 'Zero-tolerance approaches: large reviews find no evidence that they improve safety or behaviour, and clear evidence of disproportionate harm. Strict systems that also invest heavily in relationships look different from zero tolerance.' },
            { title: 'What is missing', body: 'Good evidence on the effect of specific sanctions. Detention, isolation and internal exclusion are near universal and barely studied.' },
            { title: 'The honest position', body: 'Structure plus warmth beats either alone. Most of the public argument is between two caricatures: permissive chaos and punitive compliance.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Horner, R. H. et al. (2009). A randomized, wait-list controlled effectiveness trial of school-wide positive behavior support. Journal of Positive Behavior Interventions.',
    'Bradshaw, C. P., Mitchell, M. M. & Leaf, P. J. (2010). Examining the effects of school-wide PBIS on student outcomes.',
    'American Psychological Association Zero Tolerance Task Force (2008). Are zero tolerance policies effective in the schools?',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
  ],
  related: ['teaching/classroom-management/foundations', 'teaching/special-education/strategies/behaviour-support', 'teaching/classroom-management/behaviour-data', 'teaching/concepts/school-climate-and-culture'],
}

export default guide
