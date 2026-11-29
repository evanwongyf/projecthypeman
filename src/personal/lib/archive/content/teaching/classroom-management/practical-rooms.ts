import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A science laboratory, a workshop, a kitchen, an art room, a gym and a swimming pool share a problem that an ordinary classroom does not: the consequences of a lapse in management can be an injury. Management in these rooms is partly behaviour and partly safety procedure, and the two have to be taught as one thing.',
  nutshell: [
    'Safety routines are **taught, rehearsed and enforced absolutely** — these are the rules that never have an off day.',
    'The sequence is **instruction before equipment**: brief with hands empty and materials out of reach.',
    'Plan the **traffic**: where people walk, where hot, sharp or heavy things live, and where the room gets congested.',
    'Use a **hard stop signal** that means freeze, put down, hands off — different from your normal attention signal.',
    'Count equipment out and in, every time, in front of the class.',
  ],
  sections: [
    {
      id: 'sequence',
      title: 'The lesson shape that prevents incidents',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Enter to a seated start', body: 'Students sit at desks or on stools, not at the equipment. The theory and the brief happen before anyone touches anything.' },
            { title: '2. Brief with nothing in their hands', body: 'Materials covered, trays closed, machines off. If they can touch it, they will be looking at it and not at you.' },
            { title: '3. Demonstrate, then check understanding', body: 'Model the technique, ask two students to restate the two most dangerous steps, and ask a diagnostic question.' },
            { title: '4. Release in stages', body: 'Goggles on, then aprons, then one person per bench collects. Staged release prevents the crush that causes most accidents.' },
            { title: '5. Circulate on a route', body: 'A planned circuit, starting with the group most likely to need you, varying direction so your position is not predictable.' },
            { title: '6. Stop early to clear up', body: 'Five to ten minutes. Packing away in a rush is when breakages and burns happen.' },
            { title: '7. Count in, then dismiss', body: 'Equipment counted and checked in front of the class before anyone leaves, especially sharps.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The non-negotiable list', text: 'Every practical subject has a handful of rules where there is no warning ladder: goggles in a chemical practical, guards on machines, no running at the poolside, knives carried point down. Say that these are different, say why, and apply them the first time without exception.' },
      ],
    },
    {
      id: 'room',
      title: 'Designing the room',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Sightlines', body: 'Can you see every face and every pair of hands from where you stand? Tall benches, kilns and machines create blind spots; know where they are.' },
            { title: 'Traffic', body: 'One-way flow to the trolley or sink. Congestion at a single collection point creates both queues and collisions.' },
            { title: 'Hot and sharp zones', body: 'Fixed locations, marked, and away from walkways. Never move a hot item through a crowd.' },
            { title: 'Seating plan twice', body: 'One plan for the desks, one for the benches or stations. They should not be the same if friendship groups are the risk.' },
            { title: 'Storage discipline', body: 'Everything has a place, labelled, and the register of what should be there is checked, not remembered.' },
            { title: 'Emergency equipment', body: 'You, the class and any cover teacher should know where the stop button, extinguisher, eyewash and first aid kit are — tested, not assumed.' },
          ],
        },
      ],
    },
    {
      id: 'specifics',
      title: 'By subject',
      blocks: [
        {
          t: 'table',
          head: ['Room', 'Main risks', 'Management moves'],
          rows: [
            ['Science lab', 'Chemicals, heat, glass, eyes', 'Goggles on before anything is issued; standing for practicals; bags away from feet; risk assessment on the bench'],
            ['DT workshop', 'Machinery, cuts, dust, noise', 'Machine permits per student; guards checked; one person per machine; ear and eye protection enforced; isolation switch known'],
            ['Food room', 'Knives, hot oil, hygiene, allergies', 'Knife count in and out; carrying rules; allergy register visible; no running; hair tied'],
            ['Art room', 'Craft knives, solvents, kilns, shared sinks', 'Ventilation; sharps counted; kiln area out of bounds; staged clean-up'],
            ['PE and sports hall', 'Collisions, equipment, unsupervised areas', 'Boundaries marked; a whistle that means freeze; equipment carried not dragged; changing-room supervision plan'],
            ['Swimming pool', 'Drowning, echo, visibility', 'Headcount in, during and out; no entry until told; lifeguard roles explicit; whistle protocol taught'],
            ['Computer room', 'Off-task screens, cables', 'Screens down or monitors off on the signal; walk behind the row; filter and monitoring known; cables taped'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Teach the stop signal on day one', text: 'A single word or whistle blast that means: stop, put it down, step back, hands off, look at me. Rehearse it in the first lesson, cold, twice, and praise the speed. When you need it for real, you will need it to work in one second.' },
      ],
    },
    {
      id: 'cover',
      title: 'Cover, trainees and support staff',
      blocks: [
        {
          t: 'checklist',
          items: [
            'A non-specialist should never run a practical: leave a theory lesson in the cover folder.',
            'The cover note states which equipment must stay locked away.',
            'Technicians know the plan in advance and are credited as part of the safety system.',
            'Trainees are supervised for practicals until signed off, with the named supervisor present in the room.',
            'Support staff know the stop signal and the evacuation route for that room.',
            'Any incident is recorded the same day, however minor, including near misses.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Where the professional risk sits', text: 'In an ordinary classroom, poor management costs learning. In these rooms it can also cost a finger or an eye, and it will be examined afterwards against the written risk assessment. Following the documented procedure is both the safe thing and the professionally protective thing.' },
      ],
    },
  ],
  sources: [
    'CLEAPSS. Laboratory and workshop safety guidance (England and Wales).',
    'Association for Science Education (2018). Safeguards in the School Laboratory, 12th edition.',
    'Association for Physical Education (2020). Safe Practice in Physical Education, School Sport and Physical Activity.',
    'Health and Safety Executive. Education sector guidance on practical work and risk assessment.',
  ],
  related: ['teaching/classroom-management/space-seating-and-technology', 'teaching/subjects/science', 'teaching/classroom-management/routines-and-procedures', 'teaching/classroom-management/cover-lessons'],
}

export default guide
