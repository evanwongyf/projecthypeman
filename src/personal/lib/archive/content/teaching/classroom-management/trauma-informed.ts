import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Some behaviour that looks like defiance is a stress response. A child whose alarm system has been set by chronic adversity reads a raised voice, a sudden change or a hand on the shoulder as danger, and responds with fight, flight, freeze or appeasement. Trauma-informed practice is not therapy and does not lower expectations; it changes how the adult sets the conditions, so that the thinking part of the child is available to teach.',
  nutshell: [
    'The ACEs research established a **dose–response link** between childhood adversity and later outcomes, but it predicts groups, not individuals — never use it as a label.',
    'The practical model is the **stress response**: a child in survival mode cannot access reasoning, so reasoning with them in that moment fails.',
    'Four principles: **predictability, relationship, regulation before reasoning, and choice**.',
    'Avoid **shame-based** responses (public, personal, permanent). Shame is the trigger most likely to escalate a traumatised child.',
    'Teachers are not therapists. The job is a **safe, consistent, high-expectation classroom**, plus knowing who to refer to.',
  ],
  sections: [
    {
      id: 'stress',
      title: 'What is happening in the moment',
      blocks: [
        {
          t: 'flow',
          title: 'The stress response in a lesson',
          nodes: [
            { label: 'Trigger', sub: 'Tone, surprise, proximity, failure, shame, a smell, a shout', tone: 'data' },
            { label: 'Threat detection', sub: 'Faster than conscious thought', tone: 'process' },
            { label: 'Survival state', sub: 'Fight, flight, freeze or fawn', tone: 'model' },
            { label: 'Reasoning offline', sub: 'Language, planning and memory impaired', tone: 'model' },
            { label: 'Behaviour', sub: 'Refusal, running, swearing, shutting down, laughing', tone: 'output' },
          ],
          caption: 'The behaviour is at the end of the chain. Interventions aimed at the last box, during the episode, usually fail.',
        },
        {
          t: 'table',
          head: ['State', 'Looks like', 'What helps', 'What makes it worse'],
          rows: [
            ['Fight', 'Shouting, throwing, confrontation', 'Space, fewer words, calm body, remove audience', 'Standing close, demanding eye contact, an ultimatum'],
            ['Flight', 'Leaving the room, hiding, wandering', 'A known safe place, a pre-agreed card, a staff member who follows at a distance', 'Blocking the door, chasing, shouting after them'],
            ['Freeze', 'Silent, head down, no work, appears defiant', 'Low-demand presence, a written prompt, time, a task with one step', 'Repeated questions, public naming, escalating demands'],
            ['Fawn', 'Over-compliant, apologising, distressed to please', 'Predictable warmth, no conditional approval, low-stakes autonomy', 'Praise only for compliance; unpredictable adult mood'],
          ],
        },
      ],
    },
    {
      id: 'principles',
      title: 'Four principles that change daily practice',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Predictability', body: 'Same greeting, same start, visible agenda, warning before changes. Novelty is a cost for a child scanning for danger. “Today is different because …” said in advance prevents most of it.' },
            { title: 'Relationship', body: 'One adult who knows them, notices them, and whose regard does not depend on today’s behaviour. The two-by-ten routine — two minutes a day, ten days running, about anything but work — is the cheapest version.' },
            { title: 'Regulate before reasoning', body: 'Co-regulation first: lower voice, slower pace, more space, fewer words. The conversation about what happened comes later, when the child can think.' },
            { title: 'Choice and control', body: 'Adversity is an experience of powerlessness. Offer real choices within boundaries: which task first, where to sit, pen or pencil, two minutes or five.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The script that de-escalates', text: 'Name the feeling, not the behaviour; state the expectation once; offer two acceptable options; then leave the decision with them and step away. Watching for compliance keeps the confrontation alive.' },
      ],
    },
    {
      id: 'classroom',
      title: 'What to build into the room',
      blocks: [
        {
          t: 'checklist',
          items: [
            'A predictable entry routine and a visible plan for the lesson.',
            'A named safe place and an agreed, wordless way to ask for it.',
            'Warnings before transitions, and a consistent attention signal.',
            'Seating chosen with sightlines, exits and triggers in mind.',
            'Praise given privately when public praise is itself a trigger.',
            'A plan for the first five minutes after a child returns from an incident.',
            'Information shared with the staff who need it, and not with those who do not.',
            'A clear referral route, and the knowledge that disclosure goes straight to the safeguarding lead.',
          ],
        },
        {
          t: 'dodont',
          do: [
            'Keep boundaries: consistency is itself a therapeutic experience.',
            'Separate the incident from the relationship: “That stops. I’ll see you tomorrow, and we start fresh.”',
            'Repair afterwards, always, even when you were right.',
            'Look after yourself; secondary traumatic stress in staff is real and under-recognised.',
          ],
          dont: [
            'Ask a child to recount trauma. You are not trained for it, and it can re-traumatise.',
            'Use public shame, whole-class punishment or a behaviour chart on the wall for a child in survival mode.',
            'Touch a child who is escalating.',
            'Promise confidentiality before a disclosure. Say what you must pass on, and to whom.',
          ],
        },
      ],
    },
    {
      id: 'cautions',
      title: 'Honest cautions',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'ACE scores are not diagnoses', body: 'The original study was retrospective and population level. An ACE score predicts nothing reliable about one child, and screening children for ACEs is not recommended practice.' },
            { title: 'Evidence base is uneven', body: 'Whole-school trauma-informed programmes show improvements in climate and staff confidence; robust attainment effects are thin. Treat strong claims cautiously.' },
            { title: 'Not an explanation for everything', body: 'Attributing all difficult behaviour to trauma removes agency, lowers expectations and can mask unmet learning needs or undiagnosed SEN.' },
            { title: 'Boundaries are protective', body: 'Children who have experienced chaos are not helped by a classroom without rules. The research consistently supports warmth plus structure, not warmth instead of structure.' },
          ],
        },
        { t: 'quote', text: 'Connection before correction — and then correction.', by: 'The sequence, including the part that is often dropped' },
      ],
    },
  ],
  sources: [
    'Felitti, V. J. et al. (1998). Relationship of childhood abuse and household dysfunction to many of the leading causes of death in adults. American Journal of Preventive Medicine.',
    'Perry, B. D. & Winfrey, O. (2021). What Happened to You? Flatiron Books.',
    'Bomber, L. M. (2007). Inside I’m Hurting: Practical Strategies for Supporting Children with Attachment Difficulties in Schools.',
    'Early Intervention Foundation (2020). Adverse childhood experiences: what we know, what we don’t know.',
  ],
  related: ['teaching/special-education/needs/semh', 'teaching/theories/attachment', 'teaching/classroom-management/de-escalation', 'teaching/classroom-management/restorative-practices'],
}

export default guide
