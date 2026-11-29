import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Behaviour is the area of school life where decisions are most often made on impressions. A student “is always late”; a class “is a nightmare”; a policy “is working”. Data will not tell you what to do, but it tells you whether your impression is true, whether a plan is working, and where the problem actually lives — which is frequently not where it is being blamed.',
  nutshell: [
    'Record **what, when, where, who with, and what happened next** — not just a category and a name.',
    '**ABC records** (antecedent, behaviour, consequence) are the single most useful format for an individual student.',
    'Look for patterns by **time, lesson, location, staff member, day of week and subject** before concluding anything about the child.',
    'For an individual plan, take a **baseline first**: without one you cannot tell improvement from a good week.',
    'Beware the measurement traps: **referral counts fall when staff stop referring**, and recording changes behaviour.',
  ],
  sections: [
    {
      id: 'abc',
      title: 'ABC records done properly',
      blocks: [
        {
          t: 'table',
          head: ['Antecedent', 'Behaviour', 'Consequence', 'Possible function'],
          rows: [
            ['Independent written task set', 'Breaks pencil, swears, is sent out', 'Avoids the writing; corridor with a friendly TA', 'Escape from a task that is too hard'],
            ['Teacher works with another student', 'Calls out a joke', 'Class laughs; teacher responds', 'Attention from peers and adult'],
            ['Transition to the hall', 'Refuses to line up', 'Stays behind with one adult', 'Avoidance of a noisy, crowded space (sensory)'],
            ['Asked to read aloud', 'Goes silent, head down', 'Teacher moves on to another student', 'Escape from public failure'],
            ['End of practical lesson', 'Argues about packing away', 'Extra minutes with the equipment', 'Access to a preferred activity'],
          ],
          caption: 'The function matters more than the label. Two children “being defiant” can need opposite responses.',
        },
        { t: 'callout', tone: 'tip', title: 'Record the antecedent properly', text: 'Most ABC records start at the behaviour because that is when the adult noticed. Write down what was happening in the two minutes before, including what was asked of the student and what had just happened socially.' },
      ],
    },
    {
      id: 'measures',
      title: 'What to count, and how',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Frequency', body: 'How many times in a lesson. Good for discrete, countable behaviours: call-outs, leaving the seat. Tally on a sticky note.' },
            { title: 'Duration', body: 'How long it lasts. Good for refusal, time out of class, time to settle. A stopwatch or the clock to the nearest minute.' },
            { title: 'Latency', body: 'How long from instruction to start. The best single measure for a student who does the work eventually.' },
            { title: 'Interval sampling', body: 'Is it happening at the end of each five-minute block? Practical when a behaviour is continuous and hard to count.' },
            { title: 'Scaled daily rating', body: 'Teacher rates two or three goals out of five each lesson on a report card. Quick, and the basis for check-in/check-out.' },
            { title: 'Permanent product', body: 'Amount of work completed, lines written, questions attempted. The least intrusive measure of all, and often the one that matters.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Pick one or two measures', text: 'A plan that asks teachers to record five things per lesson collects nothing by week two. One number per lesson, recorded in five seconds, actually survives.' },
      ],
    },
    {
      id: 'patterns',
      title: 'Reading the patterns',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Baseline for two weeks', body: 'Change nothing. Record. Most plans skip this and then cannot prove anything.' },
            { title: '2. Plot it simply', body: 'A line or bar per day. Trend is visible on a graph and invisible in a spreadsheet.' },
            { title: '3. Mark the day the plan started', body: 'A vertical line on the chart. Compare before and after, not against a target plucked from the air.' },
            { title: '4. Ask where it is not happening', body: 'The lesson with no incidents is the most informative data point in the set. What is different there?' },
            { title: '5. Review on a fixed date', body: 'Four to six weeks. Decide in advance what counts as working, so the review is not an argument about effort.' },
          ],
        },
        {
          t: 'table',
          head: ['Pattern', 'Hypothesis to test'],
          rows: [
            ['Incidents cluster in periods 4 and 5', 'Hunger, fatigue, or a timetable of harder subjects late'],
            ['Only in one subject', 'Task difficulty, relationship, or seating in that room'],
            ['Only with cover teachers', 'Predictability and relationship, not the student'],
            ['Mondays and after holidays', 'Transition between home and school'],
            ['Only in unstructured time', 'Social skills, friendship group, supervision'],
            ['Rises after a successful fortnight', 'Reward schedule faded too fast, or success itself is uncomfortable'],
            ['Whole cohort rising', 'A systems problem, not thirty individual problems'],
          ],
        },
      ],
    },
    {
      id: 'traps',
      title: 'Traps in behaviour data',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Report rate (incidents per student per day) as well as totals, so changes in roll size do not mislead.',
            'Disaggregate by group and check for disproportionality in discretionary categories such as “defiance”.',
            'Record what happened after the incident, so you can see whether the system did what it says.',
            'Keep the recording burden tiny and the reporting back visible.',
          ],
          dont: [
            'Treat falling referrals as improvement without checking whether staff have given up referring.',
            'Compare this term with last term without accounting for term length and holidays.',
            'Use data to rank teachers; the referral count will drop and the behaviour will not.',
            'Let one dramatic incident outweigh four weeks of trend.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'The measurement effect', text: 'Counting a behaviour often reduces it, in both the student and the adult. That is useful in an individual plan — self-monitoring is a genuine intervention — but it means an early improvement may be the recording rather than the plan. Keep measuring past the novelty.' },
      ],
    },
  ],
  sources: [
    'O’Neill, R. E. et al. (2015). Functional Assessment and Program Development for Problem Behavior.',
    'Alberto, P. A. & Troutman, A. C. (2017). Applied Behavior Analysis for Teachers.',
    'Education Endowment Foundation (2021). Improving behaviour in schools: guidance report.',
    'Department for Education (England) (2022). Searching, screening and confiscation; behaviour data expectations in Behaviour in Schools guidance.',
  ],
  related: ['teaching/classroom-management/hard-classes-and-individuals', 'teaching/special-education/strategies/behaviour-support', 'teaching/classroom-management/whole-school-systems', 'teaching/taxonomies/intervention-intensity'],
}

export default guide
