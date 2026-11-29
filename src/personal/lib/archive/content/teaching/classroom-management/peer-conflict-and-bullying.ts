import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Conflict between students is ordinary and often useful. Bullying is neither, and the distinction matters because the responses are opposite: mediation is right for conflict and can be actively harmful in bullying, where it puts a target in a room with the person who has power over them and asks them to negotiate.',
  nutshell: [
    'Bullying has three markers: **intent to harm, repetition, and a power imbalance**. Conflict has none of them reliably.',
    '**Never mediate a bullying case** as if it were a disagreement between equals.',
    'Most incidents happen in **unstructured time and online**, and spill into lessons afterwards.',
    'Bystanders are the lever: programmes that shift **bystander behaviour** outperform those aimed only at perpetrators.',
    'Whole-school anti-bullying programmes reduce bullying and victimisation **modestly but reliably**; the effect depends on duration and fidelity.',
  ],
  sections: [
    {
      id: 'distinguish',
      title: 'Conflict or bullying?',
      blocks: [
        {
          t: 'table',
          head: ['', 'Conflict', 'Bullying'],
          rows: [
            ['Power', 'Roughly equal', 'Imbalanced: size, status, numbers, information'],
            ['Pattern', 'One-off or occasional', 'Repeated, or a single act with ongoing threat'],
            ['Intent', 'Often not to harm', 'To harm, humiliate or control'],
            ['Emotion afterwards', 'Both parties upset, often both regretful', 'One party fearful; the other may be indifferent or enjoying it'],
            ['Right response', 'Mediation, restorative conversation, social skills', 'Protection of the target, sanction, supervision, separate work with the perpetrator'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The mediation error', text: 'Putting a bullied child in a circle with the person bullying them, and asking them to explain how they feel, hands the perpetrator information and the target a second experience of powerlessness. Work with the two separately, protect first, and only consider a restorative meeting much later, with consent and preparation.' },
      ],
    },
    {
      id: 'respond',
      title: 'Responding to a report',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Take it seriously, visibly', body: 'Thank them for telling you. The main reason students do not report is a belief that nothing will happen, or that it will get worse.' },
            { title: '2. Record it immediately', body: 'Date, who, what, where, witnesses, in their words. Patterns are what turn three small incidents into a recognised case.' },
            { title: '3. Make them safer today', body: 'Seating, corridor route, a named adult, break-time arrangement. Something concrete before they leave the room.' },
            { title: '4. Be honest about confidentiality', body: '“I cannot promise to tell no one. I will tell you who I am telling and why.” Breaking a promise here destroys reporting across a cohort.' },
            { title: '5. Pass it into the system', body: 'Pastoral lead or designated safeguarding lead by the school’s route, the same day.' },
            { title: '6. Follow up on a named date', body: 'A week later, ask directly whether it has stopped. Unchecked cases are read by students as cases dropped.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'What to say to the target', text: '“This is not your fault. You were right to tell me. Here is exactly what I am going to do, and here is when I will check with you again.” Those four things, in that order, cover almost everything a frightened student needs in the first conversation.' },
      ],
    },
    {
      id: 'bystanders',
      title: 'Working on the group, not just the pair',
      blocks: [
        { t: 'p', text: 'Bullying is a group phenomenon with roles: the one who leads, the assistants, the reinforcers who laugh, the outsiders who look away, and the defenders. Finland’s KiVa programme built its approach on this, teaching the bystanders rather than only sanctioning the perpetrator, and found reductions in both bullying and victimisation.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Name the roles', body: 'Teach the class that laughing is participation. Most reinforcers believe they are uninvolved.' },
            { title: 'Give a script', body: 'Bystanders do not act because they do not know what to say. Rehearse three lines: “Leave it.” “Come with me.” “I’m telling someone.”' },
            { title: 'Make reporting easy and private', body: 'A box, a form, an email address, a named adult. Public reporting carries a cost most students will not pay.' },
            { title: 'Supervise the hotspots', body: 'Your incident data will name them: a stairwell, the five minutes after lunch, one corridor. Staff presence is the cheapest intervention available.' },
            { title: 'Work with the perpetrator', body: 'Sanction plus something that changes the behaviour: social skills, a mentor, understanding of impact, and attention to what they are getting out of it.' },
            { title: 'Watch the status economy', body: 'In many groups bullying buys standing. Removing the audience removes most of the payoff.' },
          ],
        },
      ],
    },
    {
      id: 'online',
      title: 'Online and phone-based conflict',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Screenshot and record before anything is deleted — with the student present, and following the school’s policy on viewing images.',
            'Never ask to see or forward an indecent image of a child; report it to the designated safeguarding lead immediately.',
            'Explain that posting continues to harm after the original act; online incidents feel to the target like being hit repeatedly.',
            'Involve parents early; much of the material and most of the control sits at home.',
            'Teach blocking, reporting and the platforms’ own tools — students often do not know them.',
            'Expect online fallout to arrive in your lesson; start the lesson by separating the people involved, not by investigating.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Jurisdiction', text: 'Schools in many jurisdictions, including England and Singapore, can act on behaviour outside school where it affects the welfare of pupils or the school’s reputation. Know what your policy and local law actually allow before telling a parent that nothing can be done.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What works',
      blocks: [
        {
          t: 'bars',
          title: 'Anti-bullying programme effects, indicative',
          decimals: 0,
          unit: '%',
          items: [
            { label: 'Whole-school programmes: bullying perpetration', value: 20, lo: 15, hi: 25, note: 'Gaffney, Ttofi and Farrington meta-analyses' },
            { label: 'Whole-school programmes: victimisation', value: 16, lo: 12, hi: 20 },
            { label: 'KiVa (Finland), self-reported victimisation', value: 20, lo: 12, hi: 30, note: 'Randomised evaluation; effects vary by age' },
            { label: 'Zero-tolerance exclusion approaches', value: 0, lo: -5, hi: 5, note: 'No reliable reduction found' },
          ],
          caption: 'Indicative figures from meta-analyses; ranges reflect the spread across studies rather than a single confidence interval.',
        },
        { t: 'p', text: 'The components associated with success are consistent: whole-school policy, staff training, playground supervision, classroom work on bystanders, parent involvement, and sustained delivery over years rather than an assembly in November.' },
      ],
    },
  ],
  sources: [
    'Olweus, D. (1993). Bullying at School: What We Know and What We Can Do.',
    'Salmivalli, C. et al. (2011). Counteracting bullying in Finland: the KiVa programme and its effects.',
    'Gaffney, H., Ttofi, M. M. & Farrington, D. P. (2019). Evaluating the effectiveness of school-bullying prevention programs.',
    'Anti-Bullying Alliance. Definitions and guidance for schools.',
  ],
  related: ['teaching/classroom-management/restorative-practices', 'teaching/special-education/needs/semh', 'teaching/classroom-management/behaviour-data', 'teaching/concepts/school-climate-and-culture'],
}

export default guide
