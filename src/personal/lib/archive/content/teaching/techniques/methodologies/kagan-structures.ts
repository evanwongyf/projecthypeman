import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Spencer Kagan’s insight was that cooperative learning fails not because group work is a bad idea but because “discuss this in your groups” is not an instruction. A structure is a content-free sequence of turns that guarantees participation, and can be dropped into any lesson in any subject. The structures are simple, the principles behind them are what make them work, and both are frequently reduced to a set of gimmicks with names.',
  nutshell: [
    'Four principles, the PIES test: **Positive interdependence, Individual accountability, Equal participation, Simultaneous interaction**.',
    'A structure is **content free**: the same sequence works for vocabulary, equations or historical causes.',
    'The gain over open discussion is **participation ratio**: in Round Robin every student speaks; in a class discussion two do.',
    'Structures do not teach content. They distribute **practice, retrieval and explanation**, which only helps if the content has been taught.',
    'Evidence for structured cooperative learning is solid; evidence for Kagan’s branded package specifically is thinner than the marketing implies.',
  ],
  sections: [
    {
      id: 'pies',
      title: 'The PIES test',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Positive interdependence', body: 'The task is arranged so students need each other: one set of materials, a group product, each member holding a different piece. Without it, the strongest student does the work.' },
            { title: 'Individual accountability', body: 'Every student has to produce something identifiable. Without it, half the group coasts and nobody can tell.' },
            { title: 'Equal participation', body: 'Turns are structured — timed, rotated, token-based — so participation does not depend on confidence.' },
            { title: 'Simultaneous interaction', body: 'What proportion of the class is active at once? One student answering is about 3 per cent; pairs talking is 50 per cent. This is the arithmetic that makes structures worth using.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Use PIES as an audit, not a slogan', text: 'Take any group task you already run and check it against the four. Most classroom group work fails on individual accountability and on equal participation, and both can be fixed in under a minute of planning.' },
      ],
    },
    {
      id: 'structures',
      title: 'The structures worth knowing',
      blocks: [
        {
          t: 'table',
          head: ['Structure', 'Sequence', 'Good for'],
          rows: [
            ['Timed Pair Share', 'A talks for 30 seconds, B listens; swap; each paraphrases the other', 'Every student rehearsing an explanation'],
            ['Round Robin', 'Each student in the team contributes one item in turn, no repeats', 'Retrieval, brainstorming, listing'],
            ['Rally Coach', 'A solves aloud while B coaches and checks; swap each question', 'Procedural practice in maths and science'],
            ['Numbered Heads Together', 'Team discusses, teacher calls a number, that student answers for the team', 'Accountability during discussion'],
            ['Quiz–Quiz–Trade', 'Each student holds a card, quizzes a partner, swaps cards, finds a new partner', 'Fluency with facts, vocabulary, definitions'],
            ['Fan-N-Pick', 'One fans cards, one picks, one answers, one praises or coaches; rotate roles', 'Structured question practice in fours'],
            ['Stand Up, Hand Up, Pair Up', 'Students stand, find a partner across the room, discuss, return', 'Mixing beyond the usual table group'],
            ['Jot Thoughts', 'Everyone writes ideas on slips simultaneously and places them in the centre, no duplicates', 'Fast idea generation with no dominant voice'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Structure is not content', text: 'Quiz–Quiz–Trade with poorly written cards drills poorly written cards. The planning effort should go into the questions and the prior teaching; the structure then distributes the practice efficiently.' },
      ],
    },
    {
      id: 'teaching',
      title: 'Introducing structures to a class',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Teach one structure at a time', body: 'Name it, model it, practise it with trivially easy content so the procedure is learned separately from the material.' },
            { title: '2. Establish the signals', body: 'How to start, how to stop, what silence means, where to stand. Structures live or die on transitions.' },
            { title: '3. Time it tightly', body: 'Thirty seconds, not “a few minutes”. Short timings keep energy and prevent drift.' },
            { title: '4. Use the same few repeatedly', body: 'Four well-practised structures beat twenty half-learned ones. Novelty is not the point; fluency is.' },
            { title: '5. Build teams deliberately', body: 'Mixed-attainment fours, changed every few weeks, seated so that pairs and fours both work without moving furniture.' },
            { title: '6. Hold individuals accountable afterwards', body: 'A written answer, a cold call, a short quiz. Otherwise the talk evaporates.' },
          ],
        },
        {
          t: 'example',
          title: 'Swapping a weak instruction for a structure',
          lines: [
            { label: 'Before', text: '“In your groups, discuss the causes of the First World War.” Two students talk, one writes, one disengages.' },
            { label: 'After, Round Robin', text: '“Round Robin: one cause each, no repeats, keep going round until I stop you. Thirty seconds thinking first.” Every student speaks at least twice.' },
            { label: 'Then, Numbered Heads', text: '“Agree your team’s most important cause and why. In ninety seconds I will call a number, and that person answers for the team.”' },
            { label: 'Then, individually', text: '“Write your own answer in full sentences. It does not have to match your team’s.”' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'The evidence, and the caveats',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Cooperative learning in general', body: 'Johnson and Johnson’s social interdependence research and Slavin’s reviews find consistent positive effects when the two key conditions — group goals and individual accountability — are present.' },
            { title: 'Without those two conditions', body: 'Effects fall close to zero. This is the most robust finding in the area and the one that PIES operationalises.' },
            { title: 'Kagan specifically', body: 'The branded programme has far less independent evaluation than the general cooperative learning literature it draws on. Use the principles; be sceptical of the training-package claims.' },
            { title: 'Equity effect', body: 'Structures disproportionately help quieter students, language learners and lower-attaining students, who are the ones open discussion leaves out.' },
            { title: 'Workload', body: 'Low once learned: the planning cost is in the questions, not the structure.' },
            { title: 'Where it fails', body: 'New, difficult content with no prior teaching; classes without established routines; and structures used for novelty rather than purpose.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kagan, S. & Kagan, M. (2009). Kagan Cooperative Learning.',
    'Johnson, D. W. & Johnson, R. T. (2009). An educational psychology success story: social interdependence theory and cooperative learning.',
    'Slavin, R. E. (2014). Cooperative learning and academic achievement: why does groupwork work?',
    'Education Endowment Foundation. Collaborative learning approaches, Teaching and Learning Toolkit.',
  ],
  related: ['teaching/techniques/active-learning/cooperative', 'teaching/techniques/active-learning/think-pair-share', 'teaching/taxonomies/talk-types', 'teaching/taxonomies/group-development'],
}

export default guide
