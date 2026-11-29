import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The argument about inquiry learning is usually conducted as if there were two options: tell them everything, or let them find out. Herron’s levels of inquiry, developed for science teaching in the 1970s and refined since, dissolve the argument by naming four degrees of openness and showing that the question is which level, for which students, for which purpose.',
  nutshell: [
    'Four levels, by what the teacher supplies: **confirmation, structured, guided, open**.',
    'The three things that can be given or withheld: the **question**, the **method** and the **answer**.',
    'Novices need the lower levels; the evidence against “discovery learning” is evidence against level 4 for beginners, not against inquiry.',
    'Most school practical work is **level 1 pretending to be level 4**: students follow a recipe to confirm a known result and learn little about science.',
    'A well-built sequence **climbs the levels within a topic**, rather than choosing one as a philosophy.',
  ],
  sections: [
    {
      id: 'levels',
      title: 'The four levels',
      blocks: [
        {
          t: 'table',
          head: ['Level', 'Question given?', 'Method given?', 'Answer known in advance?', 'Typical use'],
          rows: [
            ['1. Confirmation', 'Yes', 'Yes', 'Yes', 'Demonstrating a known principle; practising a technique'],
            ['2. Structured', 'Yes', 'Yes', 'No', 'Students collect and interpret data to reach a conclusion they have not been given'],
            ['3. Guided', 'Yes', 'No', 'No', 'Students design the method for a question you set — the most productive level for most classes'],
            ['4. Open', 'No', 'No', 'No', 'Students pose their own question: project work, EPQ, science fair'],
          ],
          caption: 'Blanchard and colleagues’ widely used table, after Herron. Level 3 is where most of the thinking happens for the least cost.',
        },
        { t: 'callout', tone: 'tip', title: 'The cheapest upgrade in science teaching', text: 'Take an existing level 1 practical and remove the method sheet. Same equipment, same question, but students must plan the procedure, choose the variables and justify the measurements. The lesson becomes about science rather than about following instructions.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the evidence says about guidance',
      blocks: [
        { t: 'p', text: 'Kirschner, Sweller and Clark’s influential paper argued that minimally guided instruction fails because it ignores working-memory limits and the knowledge novices lack. Their critics replied that they were attacking a caricature and that inquiry in practice is guided. Both are partly right, and the levels framework is the resolution: guidance should be high when prior knowledge is low, and withdrawn as it grows.' },
        {
          t: 'bars',
          title: 'Rough pattern across meta-analyses of inquiry and discovery',
          unit: 'effect size (d)',
          zero: true,
          refs: [{ at: 0.4, label: 'typical education effect' }],
          items: [
            { label: 'Unassisted discovery vs explicit instruction', value: -0.2, lo: -0.4, hi: 0.0, note: 'Alfieri et al.: discovery without guidance underperforms' },
            { label: 'Enhanced (guided) discovery', value: 0.3, lo: 0.15, hi: 0.5, note: 'With scaffolds, feedback, worked examples' },
            { label: 'Inquiry with teacher guidance (science)', value: 0.4, lo: 0.25, hi: 0.6, note: 'Furtak et al.: guided forms outperform unguided' },
            { label: 'Inquiry with no guidance', value: 0.05, lo: -0.1, hi: 0.2 },
          ],
          caption: 'Indicative values from the main syntheses. The consistent finding is that guidance, not openness, carries the effect.',
        },
      ],
    },
    {
      id: 'climbing',
      title: 'Climbing the levels in one topic',
      blocks: [
        {
          t: 'example',
          title: 'Rates of reaction, across four lessons',
          lines: [
            { label: 'Level 1', text: 'Follow the method to show that a catalyst speeds up the decomposition of hydrogen peroxide. Purpose: technique, safety, what the apparatus does.' },
            { label: 'Level 2', text: '“How does concentration affect rate?” Method supplied; students collect, plot and conclude. Purpose: data handling and interpretation.' },
            { label: 'Level 3', text: '“Does surface area affect rate?” Students design the method, choose how to control variables and justify the measurement interval. Purpose: experimental design.' },
            { label: 'Level 4', text: '“Investigate something that affects the rate of a reaction in your kitchen.” Students pose and refine the question. Purpose: the whole process, assessed as a project.' },
            { label: 'Note', text: 'The knowledge built in levels 1 and 2 is what makes level 3 possible. Starting at 4 produces busy students and little chemistry.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'The level is chosen deliberately and stated in the plan.',
            'Prior knowledge needed for that level has been taught and checked.',
            'At levels 2 to 4, students write a prediction before collecting data.',
            'At level 3 and above, the design decisions are discussed as a class before and after.',
            'The science learned is consolidated explicitly at the end; the activity does not end at the result.',
            'Assessment matches the level: a level 3 lesson assessed only on the right answer teaches students that the design did not matter.',
          ],
        },
      ],
    },
    {
      id: 'beyond',
      title: 'Beyond science',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'History', body: 'Level 1: read the interpretation. Level 2: sources supplied, question set. Level 3: students choose which sources to use. Level 4: own enquiry question.' },
            { title: 'Geography fieldwork', body: 'The levels map directly, and fieldwork is where level 3 is most natural and most often reduced to a worksheet.' },
            { title: 'Mathematics', body: 'Investigations run the same ladder, from following a procedure to conjecturing and testing a rule.' },
            { title: 'Computing', body: 'Use–modify–create is the same progression under a different name.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The project-work trap', text: 'Level 4 produces the best lessons and the worst. With secure knowledge, scaffolded process and real deadlines it is excellent. Without them, students spend three weeks making a poster and learn presentation software.' },
      ],
    },
  ],
  sources: [
    'Herron, M. D. (1971). The nature of scientific enquiry. School Review, 79(2).',
    'Blanchard, M. R. et al. (2010). Is inquiry possible in light of accountability? Science Education.',
    'Kirschner, P. A., Sweller, J. & Clark, R. E. (2006). Why minimal guidance during instruction does not work. Educational Psychologist, 41(2).',
    'Furtak, E. M. et al. (2012). Experimental and quasi-experimental studies of inquiry-based science teaching: a meta-analysis. Review of Educational Research.',
  ],
  related: ['teaching/techniques/active-learning/inquiry', 'teaching/subjects/science', 'teaching/theories/productive-failure', 'teaching/theories/cognitive-load'],
}

export default guide
