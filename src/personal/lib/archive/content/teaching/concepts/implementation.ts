import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Most school improvement failures are not failures of choice but of implementation: the right idea, adopted badly, abandoned early, replaced by the next one. Implementation science is the study of that gap, and the EEF’s guidance is the best school-facing synthesis of it. The central finding is unglamorous — do fewer things, properly, for longer.',
  nutshell: [
    'Four stages: **explore, prepare, deliver, sustain** — with most schools skipping prepare and all of sustain.',
    '**Active ingredients** matter: know which parts of a programme do the work, and protect those when adapting.',
    '**Fidelity versus adaptation** is a real tension; the resolution is to adapt the surface and keep the core.',
    'Implementation takes **two to four years**, and the dip in year one is normal rather than evidence of failure.',
    'The strongest predictor of success is **doing fewer things**: an initiative needs attention, and attention is the scarcest resource in a school.',
  ],
  sections: [
    {
      id: 'stages',
      title: 'The four stages',
      blocks: [
        {
          t: 'cycle',
          caption: 'The EEF implementation cycle, with the step most often skipped at the top of each phase.',
          items: [
            { name: 'Explore', body: 'Define the problem precisely with data, then search for programmes that address that problem. Most schools start with a solution they heard about and then look for a problem it fits.' },
            { name: 'Prepare', body: 'Build a clear plan: what exactly changes in classrooms, who does what, what training and coaching, what is dropped to make room, and how it will be monitored. This stage is where implementations are won.' },
            { name: 'Deliver', body: 'Support, monitor and reinforce. Expect an initial dip in performance and confidence; build in follow-on coaching rather than a single training day.' },
            { name: 'Sustain', body: 'Plan for staff turnover, induct new staff properly, keep reinforcing, and decide actively whether to continue, scale or stop.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The initiative graveyard', text: 'Ask any staff of ten years to list school initiatives they remember. The length of that list, and the number still running, is the real implementation data for that school — and it predicts how the next one will be received.' },
      ],
    },
    {
      id: 'ingredients',
      title: 'Active ingredients and fidelity',
      blocks: [
        { t: 'p', text: 'Every programme is a bundle: some parts carry the effect, some are packaging, some are local accident. Implementing without identifying the active ingredients produces the common pattern in which a school adopts the visible artefacts — the organiser, the lanyard card, the acronym — and none of the mechanism.' },
        {
          t: 'table',
          head: ['Programme', 'Likely active ingredient', 'Commonly copied packaging'],
          rows: [
            ['Retrieval practice', 'Effortful recall, spaced, with feedback', 'A quiz slide at the start of every lesson, same material as yesterday'],
            ['Knowledge organisers', 'Self-quizzing against a specified core', 'Printed, stuck in books, never used'],
            ['Instructional coaching', 'Repeated, specific, low-inference feedback with practice', 'Termly learning walks with a form'],
            ['Restorative practice', 'Repair conversations plus maintained boundaries', 'The five questions, with no consequence attached'],
            ['Metacognition', 'Strategy teaching inside a subject with modelling', 'A display of generic learning-to-learn posters'],
            ['Tutoring', 'Small group, trained tutor, curriculum-aligned, three times a week', 'Any adult, any time, any content'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The adaptation rule', text: 'Change the delivery to fit your context — timetable, staffing, materials — and do not change the dosage, the training or the mechanism. If a change would be invisible to the person who designed the programme, it is probably safe.' },
      ],
    },
    {
      id: 'plan',
      title: 'A usable implementation plan',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. State the problem with numbers', body: '“Year 8 reading comprehension is two years behind”, not “we need to improve literacy”.' },
            { title: '2. Choose one thing', body: 'One priority per phase per year. Three is already too many for most schools.' },
            { title: '3. Write the behavioural specification', body: 'What will a visitor see in a classroom that they would not have seen before? If nobody can answer, there is no plan.' },
            { title: '4. Decide what stops', body: 'Implementation capacity is zero-sum. Naming what is being removed is the most credible signal that leadership is serious.' },
            { title: '5. Train, then coach', body: 'A training day changes knowledge; coaching changes practice. Budget for follow-up or expect nothing.' },
            { title: '6. Monitor the implementation, not only the outcome', body: 'Is it happening, in how many classrooms, how faithfully? Outcome data arrives too late to steer by.' },
            { title: '7. Set a decision point', body: 'A date, with criteria, to continue, adapt or stop. Initiatives without an exit never die; they just stop being mentioned.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Pilot with volunteers, then spread with support.',
            'Use the staff who will deliver it to design the details.',
            'Expect and announce the year-one dip.',
            'Induct new staff into existing initiatives as thoroughly as you launched them.',
          ],
          dont: [
            'Launch in September alongside three other things.',
            'Judge impact after a term.',
            'Mandate an approach you cannot explain the mechanism of.',
            'Change leadership of an initiative annually.',
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Why this is the highest-leverage knowledge in school leadership',
      blocks: [
        { t: 'p', text: 'The difference between a well and a badly implemented version of the same programme is typically larger than the difference between two programmes. Durlak and DuPre’s review of over five hundred studies found implementation quality routinely doubled or halved effect sizes. That means the choice of intervention matters less than most school development plans assume, and the conditions around it matter far more.' },
        { t: 'quote', text: 'Doing fewer things better beats doing more things.', by: 'The EEF’s own summary of its implementation guidance' },
      ],
    },
  ],
  sources: [
    'Education Endowment Foundation (2019). Putting Evidence to Work: A School’s Guide to Implementation.',
    'Durlak, J. A. & DuPre, E. P. (2008). Implementation matters. American Journal of Community Psychology.',
    'Fixsen, D. L. et al. (2005). Implementation Research: A Synthesis of the Literature.',
    'Sharples, J., Albers, B. & Fraser, S. (2019). Implementation guidance report commentary, EEF.',
  ],
  related: ['teaching/taxonomies/stages-of-concern', 'teaching/concepts/school-leadership', 'teaching/case-studies/success-for-all', 'teaching/concepts/professional-learning'],
}

export default guide
