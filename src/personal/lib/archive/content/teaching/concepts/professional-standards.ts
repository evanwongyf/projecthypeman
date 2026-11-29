import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Almost every system has a written statement of what a teacher should know and do, and a process for judging individuals against it. The frameworks are more similar than their authors admit; the processes attached to them vary from developmental coaching to high-stakes dismissal, and that difference matters far more than the wording of the standards.',
  nutshell: [
    'The major frameworks — **Danielson, Marzano, England’s Teachers’ Standards, Singapore’s EPMS, Australia’s APST** — cover much the same ground in different structures.',
    'Observation-based ratings are **unreliable with a single observer and a single lesson**; several observations by trained raters are needed for a usable score.',
    '**Value-added measures of individual teachers** are noisy and unstable year to year; using them for consequential decisions is poorly supported.',
    'The same framework can be used **developmentally or punitively**, and that choice determines whether teachers tell the truth about their practice.',
    'The most useful use of a standards framework is as **shared language for coaching**, not as a scoring rubric.',
  ],
  sections: [
    {
      id: 'frameworks',
      title: 'The frameworks',
      blocks: [
        {
          t: 'table',
          head: ['Framework', 'Structure', 'Notable feature'],
          rows: [
            ['Danielson Framework for Teaching', 'Four domains: planning and preparation, classroom environment, instruction, professional responsibilities; 22 components', 'The most researched; designed for development and widely repurposed for evaluation'],
            ['Marzano Teacher Evaluation Model', 'Four domains built around instructional strategies and routines', 'Highly specific strategy list; criticised for encouraging checklist observation'],
            ['Teachers’ Standards (England)', 'Eight standards plus personal and professional conduct', 'Short and general; used for qualification, appraisal and capability'],
            ['Enhanced Performance Management System (Singapore)', 'Competency-based, with teaching, leadership and specialist tracks', 'Tied to a career-track system and to developmental conversation'],
            ['Australian Professional Standards for Teachers', 'Seven standards across four career stages', 'Explicit career-stage progression from graduate to lead teacher'],
            ['InTASC (US)', 'Ten standards across learner, content, practice and professional responsibility', 'Common reference for initial teacher preparation'],
          ],
        },
        { t: 'callout', tone: 'note', title: 'The common content', text: 'Strip the headings and almost all of them say: know your subject, plan coherently, teach clearly, assess and adapt, manage behaviour, build relationships, keep learning, behave professionally. The differences are in granularity and in what is attached to the judgement.' },
      ],
    },
    {
      id: 'measurement',
      title: 'How well can teaching be measured?',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Observation reliability', body: 'The MET project found that a single observation by one rater is an unreliable estimate of practice. Several lessons, multiple raters and trained scoring are needed before the score means much.' },
            { title: 'Value-added instability', body: 'Individual teacher value-added estimates correlate only moderately from year to year. Much of what looks like a change in a teacher is noise and class composition.' },
            { title: 'Student surveys', body: 'Surprisingly reliable at secondary level — the Tripod measures used in MET predicted outcomes reasonably — and rarely used because of fear about popularity effects.' },
            { title: 'Combining measures', body: 'The MET conclusion: a composite of observations, student surveys and achievement gains is more stable than any one, and still imperfect.' },
            { title: 'What this implies', body: 'Standards frameworks are better at describing practice than at ranking teachers. Treat any single number about a teacher with suspicion.' },
            { title: 'Gaming', body: 'High-stakes observation produces the showcase lesson, which measures preparation for observation and nothing else.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Performance-related pay', text: 'Trials of pay linked to measured performance in education have generally produced small or null effects on attainment, with some exceptions in specific designs. Given the measurement problems above, this is not surprising.' },
      ],
    },
    {
      id: 'developmental',
      title: 'Using standards developmentally',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Separate development from judgement', body: 'Two processes, two conversations, ideally different people. A teacher who thinks an observation may end their career will not show you a lesson with a problem in it.' },
            { title: '2. Use the framework as vocabulary', body: 'Shared language for what is being worked on — questioning, checking for understanding, pace — rather than as a scoring grid.' },
            { title: '3. Narrow the focus', body: 'One component at a time, chosen with the teacher, observed for ten minutes rather than judged across twenty-two components in an hour.' },
            { title: '4. Attach coaching', body: 'A standards conversation with no coaching behind it is an audit. See the professional learning evidence: rehearsal and follow-up are what change practice.' },
            { title: '5. Keep the capability route honest and separate', body: 'Where a teacher is genuinely not meeting the standard, that is a formal process with support, timescales and fairness — and it should not be conducted through the development system.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Observe often, briefly, and for one thing.',
            'Let teachers choose their own development focus within the school priority.',
            'Use the framework to induct new teachers into what the school means by good teaching.',
            'Include student voice carefully, with questions about teaching rather than popularity.',
          ],
          dont: [
            'Grade individual lessons. England’s inspectorate stopped doing it for good reasons; many schools continued.',
            'Build a performance judgement from a single year of results with one class.',
            'Use the standards as a compliance checklist to be evidenced in a folder.',
            'Pretend a developmental conversation is not also a judgement if it feeds appraisal.',
          ],
        },
      ],
    },
  ],
  sources: [
    'Danielson, C. (2013). The Framework for Teaching Evaluation Instrument.',
    'Measures of Effective Teaching project (2013). Ensuring Fair and Reliable Measures of Effective Teaching. Gates Foundation.',
    'Ministry of Education Singapore. Enhanced Performance Management System materials.',
    'Department for Education (England) (2011). Teachers’ Standards.',
  ],
  related: ['teaching/concepts/professional-learning', 'teaching/concepts/accountability', 'teaching/guides/growth/coaching', 'teaching/concepts/school-leadership'],
}

export default guide
