import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A large share of the students who appear in a school’s behaviour data have an identified or unidentified special educational need. Treating that behaviour as straightforward defiance produces escalating sanctions, no improvement and, often, exclusion. This page is about running a consistent classroom while making the adjustments that particular needs require — which is not an exception to consistency but a part of it.',
  nutshell: [
    'Ask first: **can’t or won’t?** Most apparent defiance in SEN students is a skills or access problem, not a motivation problem.',
    'Common hidden drivers: **working memory, language comprehension, sensory load, executive function, anxiety and processing speed**.',
    'Adjust the **antecedents** — instruction, task, environment, warning — rather than escalating the consequences.',
    'Consistency means **everyone follows the plan**, and the plan can differ by student when it is written down and shared.',
    'Repeated sanctions for behaviour a student cannot yet control is both ineffective and, in many jurisdictions, legally risky.',
  ],
  sections: [
    {
      id: 'cantwont',
      title: 'Can’t or won’t: the diagnostic',
      blocks: [
        {
          t: 'table',
          head: ['What you see', 'Often read as', 'Frequently is', 'Test'],
          rows: [
            ['Does not follow a three-part instruction', 'Not listening', 'Language comprehension or working memory', 'Give one step at a time and see if it is done'],
            ['Starts late every lesson', 'Lazy', 'Task initiation, an executive function difficulty', 'Give the first step on a card and watch'],
            ['Refuses to write', 'Defiant', 'Dysgraphia, slow processing, or fear of visible failure', 'Offer dictation or a scribe for five minutes'],
            ['Explodes at a change of plan', 'Attention seeking', 'Autistic need for predictability', 'Does advance warning prevent it?'],
            ['Leaves the room', 'Avoidance', 'Sensory overload or anxiety', 'Does a quieter space or an exit card stop the escalation?'],
            ['Answers back constantly', 'Rude', 'Impulsivity, or a mismatch between social understanding and expectation', 'Does a private pre-agreed signal reduce it?'],
            ['Forgets equipment daily', 'Disorganised and uninterested', 'Executive function; often a home organisation problem too', 'Does a checklist and a spare kit solve it?'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The two-week test', text: 'Put the adjustment in place for two weeks and record. If behaviour improves, it was a can’t. If nothing changes, you have ruled something out and lost very little. Either way, you now know more than you did from another detention.' },
      ],
    },
    {
      id: 'adjust',
      title: 'Adjustments that prevent incidents',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Instruction load', body: 'One instruction at a time, written as well as spoken, with a visual sequence for multi-step tasks. Reduces failure caused by not holding the instruction, not by not caring.' },
            { title: 'Predictability', body: 'A visible plan, warnings before transitions, and advance notice of changes — cover teachers, fire drills, trips. The single highest-value adjustment for many autistic students.' },
            { title: 'Sensory load', body: 'Seating away from the door and the fan; permission to use ear defenders; dimmer corner of the room; no surprise noise. Overload is often invisible until it is an incident.' },
            { title: 'Movement', body: 'Legitimate movement built in: handing out books, a message to the office, a standing desk. Cheaper than fighting about fidgeting.' },
            { title: 'Exit card', body: 'A pre-agreed, wordless way to leave for a short break, to a named place, with a named adult. It prevents the escalation that a refused request causes.' },
            { title: 'Task design', body: 'Chunk it, model it, reduce copying, provide the first line. Most refusal is about the first step, not the whole task.' },
            { title: 'Praise channel', body: 'Some students find public praise unbearable. Agree how they want it: a note, a quiet word, a message home.' },
            { title: 'Recovery time', body: 'After an incident, the body needs time before the conversation. Pushing for a restorative discussion too soon causes a second incident.' },
          ],
        },
      ],
    },
    {
      id: 'plan',
      title: 'Writing an individual behaviour plan that works',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Describe the behaviour precisely', body: 'Observable and countable. “Leaves seat without permission, about six times a lesson.” Not “disruptive”.' },
            { title: '2. Identify the function', body: 'Escape, attention, sensory, or access to something. Use ABC records over two weeks. The function decides the plan.' },
            { title: '3. Change the antecedents', body: 'What will be different before the behaviour: seating, instruction format, task, warning, adult.' },
            { title: '4. Teach the replacement behaviour', body: 'What should they do instead, explicitly taught and practised: how to ask for a break, how to signal they are stuck.' },
            { title: '5. Agree the response', body: 'What every adult does when it happens, including the words. Variation here is what makes plans fail.' },
            { title: '6. Set a review date and a measure', body: 'Four to six weeks, with the baseline recorded, so the review is about data rather than impressions.' },
            { title: '7. Share it with everyone', body: 'Including cover teachers, teaching assistants and the office. A plan held by one teacher is not a plan.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The fairness objection, answered', text: 'Students ask why one person gets different treatment. The answer that works: “Everyone gets what they need to do their best. For some people that is a different chair, for some it is more time, and for some it is something else. If you need something, tell me.” Said once, calmly, in year seven, it holds for years.' },
      ],
    },
    {
      id: 'legal',
      title: 'Where law and policy sit',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Reasonable adjustments', body: 'In England, the Equality Act 2010 requires schools to make reasonable adjustments for disabled pupils; failing to do so and then punishing the resulting behaviour is a recognised legal risk.' },
            { title: 'Exclusion and SEN', body: 'Students with identified needs are excluded at several times the rate of their peers in many systems — a pattern that has driven policy attention in England, the US and elsewhere.' },
            { title: 'Record keeping', body: 'Adjustments tried and their effects should be written down, both because it improves practice and because it is the evidence if a decision is challenged.' },
            { title: 'Singapore context', body: 'Allied Educators (Learning and Behavioural Support) work with schools on individual plans; the Compulsory Education framework and MOE guidance set the route for additional support.' },
            { title: 'Physical intervention', body: 'Restraint is governed by specific law and policy everywhere. Know your jurisdiction’s rules, use it only where there is risk of harm, and record it every time.' },
            { title: 'Who to involve', body: 'SENCO or learning support coordinator early rather than after three incidents; educational psychology and outreach where available.' },
          ],
        },
        { t: 'quote', text: 'Consistency is about the adults being predictable, not about every child receiving an identical response to an identical-looking act.', by: 'The principle that reconciles the two demands' },
      ],
    },
  ],
  sources: [
    'Education Endowment Foundation (2021). Special educational needs in mainstream schools: guidance report.',
    'Greene, R. W. (2014). Lost at School. Scribner.',
    'Department for Education (England) (2015). SEND Code of Practice 0–25 years.',
    'Carter, A. (2015). Carter review of initial teacher training; and DfE (2024) Behaviour in schools guidance.',
  ],
  related: ['teaching/special-education/strategies/behaviour-support', 'teaching/classroom-management/hard-classes-and-individuals', 'teaching/special-education/foundations/accommodations', 'teaching/classroom-management/trauma-informed'],
}

export default guide
