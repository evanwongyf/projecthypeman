import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Of all the things written about classroom management, this is the cheapest: stand at the door, say each pupil\u2019s name, and say one short thing about the lesson ahead. Cook and colleagues randomised ten classrooms to do it and recorded a twenty-one point rise in academic engaged time and a two-thirds fall in disruption. It is also, on the evidence, one of the shakiest: the What Works Clearinghouse reviewed the same study and concluded it does not meet group design standards. Both of those things are true, and a teacher deciding what to do on Monday deserves to be told both.',
  nutshell: [
    'Five parts: **be at the door · use the name · greet non-verbally · say something precorrective · repair yesterday**.',
    'Reported effects: academic engaged time **59% → 80%**, disruption **13.68% → 4.13%** of intervals — about **twelve extra on-task minutes an hour**.',
    'Ten classrooms, two middle schools, one region. Not a large trial.',
    'The WWC records that the study **does not meet group design standards**.',
    'It costs nothing and risks nothing, which is a real argument when the evidence is thin.',
    'It is a delivery vehicle for [precorrection](@teaching/classroom-management/precorrection) step 6, not a technique of its own.',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'What was done and what was found',
      lead: GREETINGS_LEAD(),
      blocks: [
        { t: 'class-lab', viz: 'greetings-bars' },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Academic engaged time', body: 'Rose from **59%** of observed intervals to **80%**. This is the headline number and the one most often quoted without its context.', tag: '+21 points' },
            { title: 'Disruptive behaviour', body: 'Fell from **13.68%** of intervals to **4.13%** — roughly a two-thirds reduction.', tag: '−70%' },
            { title: 'In minutes', body: 'The authors convert the engagement gain to about **twelve additional minutes of instruction per hour**. That is the figure that makes teachers listen.', tag: '+12 min/hr' },
          ],
        },
        {
          t: 'terms',
          items: [
            { term: 'Academic engaged time (AET)', def: 'An **observational** measure: the proportion of momentary-time-sampling intervals in which a pupil appears to be attending to the assigned work. It is a proxy for engagement, not a measure of learning, and nobody in this study measured achievement.' },
            { term: 'Attention control', def: 'The comparison teachers were not left alone; they received attention of a comparable kind so that the contrast was the *greeting*, not the fact of being involved in a study. This is a strength of the design.' },
            { term: 'Precorrective statement', def: 'The brief content of the greeting — "we\u2019re starting with the quiz, pen out" — which is [precorrection](@teaching/classroom-management/precorrection) step 6 delivered at the physical threshold of the context.' },
          ],
        },
      ],
    },
    {
      id: 'doing-it',
      title: 'The five parts',
      blocks: [
        {
          t: 'steps',
          items: GREETINGS_STEPS(),
        },
        {
          t: 'example',
          title: 'Thirty seconds of door, Year 9 on a Thursday',
          lines: [
            { label: 'Amira', text: '"Amira — morning. Straight into question one, you\u2019ll like this one."' },
            { label: 'Josh', text: '(nod, small smile) "Josh. How did the trial go?" — two seconds, no follow-up expected.' },
            { label: 'Kieran', text: 'Kieran was sent out last lesson. "Kieran. Clean slate, yeah? Sit at the front with me today." Three seconds, and the incident is closed rather than carried.' },
            { label: 'Tanya', text: '"Tanya — you\u2019re on the board for question three, so get your pen out first." Precorrective and specific.' },
            { label: 'The rest', text: 'Name, eye contact, nod. Nothing clever. The point is that every pupil is addressed by name before the lesson starts.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The repair is the part that is worth most',
          text: 'The first four parts are pleasant. The fifth — closing out a bad previous lesson in three seconds at the door, before the audience assembles — is the one that changes what happens next. A pupil who walks in not knowing whether they are still in trouble behaves as though they are.',
        },
        {
          t: 'dodont',
          do: [
            'Be at the door before they are. If you arrive after them, the lesson has already started without you.',
            'Use the name every time. The name is doing more work than the greeting.',
            'Keep the precorrective part to one clause about this lesson.',
            'Repair yesterday here, quietly, rather than in front of the room.',
          ],
          dont: [
            'Ask a real question you have no time to hear the answer to.',
            'Use it as a uniform or equipment checkpoint. A greeting that turns into an inspection is not a greeting.',
            'Make it a scripted phrase delivered identically to thirty people.',
            'Quote the twelve-minutes figure to a colleague as though it were settled.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'How much weight it will bear',
      blocks: [
        {
          t: 'callout',
          tone: 'warn',
          title: 'The evidence does not support the way this is cited',
          text: 'This study is routinely presented as proof that greetings at the door raise engagement by twenty points. It is **one study of ten classrooms in two middle schools in one region**, with teachers nominated by their principals rather than sampled, and the **What Works Clearinghouse records that it does not meet group design standards** because equivalence of the comparison clusters was not established. No achievement outcome was measured. Treat the practice as cheap, sensible and consistent with better-evidenced antecedent work — not as a demonstrated twenty-point effect.',
        },
        {
          t: 'list',
          items: GREETINGS_CAVEATS(),
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'Why it is still worth doing',
              body: 'The cost is zero, the risk is zero, and it is the natural delivery point for two things with better support behind them: an antecedent prompt before a predictable context, and the repair of a relationship after a conflict. If the specific trial evaporated tomorrow, the practice would still be defensible on those grounds.',
              tag: 'the case for',
            },
            {
              title: 'Why the number should not be quoted',
              body: 'Twelve minutes an hour is an arithmetic conversion of an observational proxy measured in ten classrooms. Repeating it in a staff meeting as a fact is how a reasonable practice acquires an unreasonable reputation — and how teachers learn to distrust research when the number turns out to be soft.',
              tag: 'the case against the claim',
            },
            {
              title: 'What would settle it',
              body: 'A larger multi-site randomised trial with established baseline equivalence and an achievement outcome. As of now there is no replication at scale.',
              tag: 'what is missing',
            },
            {
              title: 'Where it sits',
              body: 'Inside a tiered system this is a universal, Tier 1 practice: everybody, every lesson, low cost. It is not a response to a pupil whose behaviour needs a function assessment.',
              tag: 'placement',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/classroom-management/precorrection', note: 'the greeting is step 6 of this' },
            { path: 'teaching/classroom-management/relationships-and-rewards', note: 'what the name and the repair are building' },
            { path: 'teaching/classroom-management/routines-and-procedures', note: 'the start-of-lesson routine the greeting fronts' },
            { path: 'teaching/classroom-management/behavioural-momentum', note: 'the individual-case antecedent procedure' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Cook, C. R., Fiat, A., Larson, M., Daikos, C., Slemrod, T., Holland, E. A., Thayer, A. J., & Renshaw, T. (2018). Positive greetings at the door: evaluation of a low-cost, high-yield proactive classroom management strategy. Journal of Positive Behavior Interventions, 20(3), 149–159.',
    'What Works Clearinghouse. Review of Cook et al. (2018): does not meet group design standards.',
    'Colvin, G., Sugai, G., & Patching, B. (1993). Precorrection: an instructional approach for managing predictable problem behaviors. Intervention in School and Clinic, 28(3), 143–150.',
    'Allday, R. A., & Pakurar, K. (2007). Effects of teacher greetings on student on-task behavior. Journal of Applied Behavior Analysis, 40(2), 317–320. An earlier single-case demonstration.',
  ],
  related: [
    'teaching/classroom-management/precorrection',
    'teaching/classroom-management/relationships-and-rewards',
    'teaching/classroom-management/routines-and-procedures',
    'teaching/classroom-management/proactive-strategies',
    'teaching/classroom-management/behavioural-momentum',
  ],
}

function GREETINGS_CAVEATS(): string[] {
  return [
    'The What Works Clearinghouse review records that the study **does not meet group design standards**, because equivalence of the comparison clusters was not established.',
    'Ten classrooms, two schools, one age range, one region. The effect has not been replicated at scale.',
    'Teachers were nominated by principals, so they are not a random sample of teachers.',
    'Academic engaged time is an observational proxy. No achievement outcome was measured.',
    'The study cannot separate the five components. Nobody knows whether the name, the precorrective clause or simply the teacher standing at the door is responsible.',
  ]
}

function GREETINGS_LEAD(): string {
  return 'Ten classrooms across two middle schools in the Pacific Northwest — sixth to eighth grade language arts and mathematics. Principals nominated the teachers; the teachers were then randomly assigned to positive greetings at the door or to an attention control. Observers recorded academic engaged time and disruptive behaviour before and after.'
}

function GREETINGS_STEPS(): { title: string; body: string }[] {
  return [
    { title: '1. Be at the door', body: 'Physically at the threshold as pupils arrive, not at the front of the room. The door is where the context changes, which is where an antecedent has to sit.' },
    { title: '2. Use the name', body: 'Every pupil, by name, every lesson. This is the component that is hardest to fake and probably the one doing the most work.' },
    { title: '3. Greet non-verbally', body: 'Eye contact plus something friendly — a nod, a smile, whatever is natural to you and acceptable to them. It takes under a second.' },
    { title: '4. Say one precorrective thing', body: 'One clause about the lesson ahead: what you are starting with, what they will need, what they are doing first. This is the greeting earning its keep.' },
    { title: '5. Repair anything outstanding', body: 'A pupil who had a difficult lesson last time gets it closed at the door, in three seconds, before an audience exists. "Clean slate." Then it is clean.' },
  ]
}

export default guide
