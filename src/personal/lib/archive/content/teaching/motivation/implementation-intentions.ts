import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'A goal says what you intend to achieve. An implementation intention says where, when and how — in one sentence with a fixed grammar: *if situation X arises, then I will perform response Y*. Gollwitzer and Sheeran\u2019s meta-analysis of 94 studies and more than 8,000 participants puts the effect of adding that sentence at **d = 0.65**. The most quoted single result is Orbell\u2019s: 64% of women who wrote when and where they would examine their breasts did so, against 14% who held the same goal without the plan — and 70% of those who failed blamed forgetting.',
  nutshell: [
    'The form is fixed: **"If situation X arises, then I will perform response Y."**',
    'Meta-analysis: **94 studies, 8,000+ participants, d = 0.65** — medium to large.',
    'It works by two independent routes: the **if** makes the cue more accessible; the **then** makes the response automatic.',
    'Field results: **64% vs 14%** (Orbell 1997), **70% vs 33%** (Dholakia & Bagozzi 2003).',
    'It presupposes a goal. A plan attached to a goal the pupil does not hold does nothing.',
    'It only helps with **difficult** steps. Where the action is already easy there is nothing for it to do.',
    'Cost: naming one situation **reduced** detection of other goal-relevant situations. A narrow plan narrows what you notice.',
  ],
  sections: [
    {
      id: 'the-form',
      title: 'The sentence, and what each half does',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Goal intention', def: '"I intend to revise for the biology test." Specifies an **outcome**. Predicts behaviour weakly, because wanting something does not schedule it.' },
            { term: 'Implementation intention', def: '"If it is 7pm and I have finished dinner, then I will do twenty minutes of biology cards at the kitchen table." Specifies a **situation and a response**, and delegates the initiation of the action to the situation.' },
            { term: 'Strategic automaticity', def: 'The response becomes linked to the cue so that encountering the cue triggers it without a fresh act of will. You consciously choose the plan once; after that the cue does the work.' },
          ],
        },
        {
          t: 'cards',
          cols: 3,
          items: INTENTION_MECHANISMS(),
        },
        { t: 'class-lab', viz: 'intentions-forest' },
        {
          t: 'table',
          caption: 'Meta-analytic figures as reported by Gollwitzer & Sheeran (2006).',
          head: ['What was measured', 'Tests', 'Participants', 'Effect'],
          rows: [
            ['Goal attainment overall', '94', 'over 8,000', '**d = 0.65** (medium to large)'],
            ['Seizing a briefly available opportunity', '20', 'over 2,000', 'd = 0.61'],
            ['Remembering to act', '11', '—', 'd = 0.54'],
          ],
        },
      ],
    },
    {
      id: 'the-field-results',
      title: 'The two results everybody quotes',
      blocks: [
        {
          t: 'table',
          caption: 'Field experiments. Both compare the same goal with and without a written if-then plan.',
          head: ['Study', 'With a plan', 'Without', 'Note'],
          rows: INTENTION_FIELD(),
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'The failure mode is forgetting, not unwillingness',
          text: 'Seventy per cent of Orbell\u2019s control participants who failed to act **blamed forgetting**. That is the whole case for the technique in a classroom: the pupil who does not start the homework usually intends to start the homework. Nothing in an if-then plan increases motivation. It removes the moment at which an existing intention has to be remembered and re-decided.',
        },
      ],
    },
    {
      id: 'in-the-classroom',
      title: 'Writing them with pupils',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Check there is a goal', body: 'The technique amplifies an intention the pupil already holds. If they do not want the outcome, start with [utility value](@teaching/motivation/utility-value) or expectancy, not with planning.' },
            { title: '2. Find the step that actually fails', body: 'Usually it is starting, not continuing. Ask where last week went wrong and plan *that* moment. A plan for a step that was never the problem is decoration.' },
            { title: '3. Make the if a concrete, detectable situation', body: 'A time, a place, an event: "when I sit down after dinner", "when the bell goes for form time", "when I open my bag on the bus". Not "when I have some free time", which is not a situation and cannot be detected.' },
            { title: '4. Make the then a single specific action', body: 'One action, small enough to be unambiguous. "Twenty minutes of cards" beats "work on biology".' },
            { title: '5. Have them write it out, in their own hand', body: 'The studies had participants write the sentence. Writing it is the intervention; being told the sentence is not.' },
            { title: '6. Plan the obstacle too, if there is a known one', body: 'A second if-then for the predictable derailment: "If my phone buzzes, then I will put it face down in the drawer." This is the coping-plan variant.' },
          ],
        },
        {
          t: 'example',
          title: 'Four plans written with a Year 11 group',
          lines: [
            { label: 'Vague goal', text: '"I\u2019m going to do more past papers." — no situation, no response, no plan.' },
            { label: 'Plan (starting)', text: '"If it is Sunday morning and I have had breakfast, then I will do one past paper question at the dining table before I touch my phone."' },
            { label: 'Plan (the obstacle)', text: '"If I get stuck for more than five minutes, then I will write the question number on a sticky note and move to the next one."' },
            { label: 'Plan (an opportunity)', text: '"If Mr K says there is five minutes left, then I will reread my answer to the long question."' },
            { label: 'Plan (a repair)', text: '"If I miss a revision session, then I will do it the next morning rather than add it to the next evening."' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Does the pupil actually hold the goal?',
            'Is the if a situation they will **notice**?',
            'Is the then one action, not a project?',
            'Did the pupil write it, or did I write it for them?',
            'Is the planned step the one that genuinely failed last time?',
            'Is the step hard enough that a plan is needed at all?',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'The costs and the limits',
      blocks: [
        {
          t: 'callout',
          tone: 'warn',
          title: 'A narrow plan narrows what you notice',
          text: 'Parks-Stamm, Gollwitzer and Oettingen (2007) found that naming one situation **reduced** participants\u2019 identification of *other* goal-relevant situations, relative to goal-only participants. The plan recruits attention to the specified cue and takes it away from unspecified ones. For a pupil whose problem is a single reliably missed moment, that trade is worth making. For one who needs to spot opportunities all over the week, it may not be.',
        },
        {
          t: 'list',
          items: INTENTION_COSTS(),
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'What it is not',
              body: 'It is not a motivational technique. It does not make a pupil want the outcome, value the subject or believe they can succeed. Pair it with something that does — expectancy work, utility value, or a goal the pupil chose — or it is a plan for a goal nobody holds.',
              tag: 'scope',
            },
            {
              title: 'The evidence base is tilted',
              body: 'The meta-analytic literature is dominated by **health behaviours**: screening, exercise, diet, medication. Academic applications are a smaller and younger slice of it. The d = 0.65 is not an estimate for homework completion in Year 9.',
              tag: 'population',
            },
            {
              title: 'Why it survives scrutiny better than most',
              body: 'Two independently measured mediators — cue accessibility and automatic initiation — each of which was demonstrated experimentally rather than inferred from the outcome. Most motivational techniques cannot point at their own mechanism this precisely.',
              tag: 'strength',
            },
            {
              title: 'Hand it to the pupil, not the system',
              body: 'The cost of the technique is one sentence. It can be taught once, in ten minutes, and used by a pupil for the rest of their education without any further institutional support — which is rare enough to be worth noting.',
              tag: 'practicality',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/motivation/utility-value', note: 'for when the goal itself is missing' },
            { path: 'teaching/motivation/motivation-frameworks', note: 'where goal intentions come from' },
            { path: 'teaching/techniques/learning-strategies/successive-relearning', note: 'a schedule that needs a plan to survive' },
            { path: 'teaching/classroom-management/precorrection', note: 'the same if-then logic, applied by the teacher to behaviour' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: a meta-analysis of effects and processes. Advances in Experimental Social Psychology, 38, 69–119. The 2006 article itself was not obtained for this page; its figures are taken from a later Gollwitzer chapter (University of Konstanz repository copy) that reports them directly.',
    'Gollwitzer, P. M. (1999). Implementation intentions: strong effects of simple plans. American Psychologist, 54(7), 493–503.',
    'Orbell, S., Hodgkins, S., & Sheeran, P. (1997). Implementation intentions and the theory of planned behavior. Personality and Social Psychology Bulletin, 23(9), 945–954.',
    'Dholakia, U. M., & Bagozzi, R. P. (2003). As time goes by: how goal and implementation intentions influence enactment of short-fuse behaviors.',
    'Parks-Stamm, E. J., Gollwitzer, P. M., & Oettingen, G. (2007). Action control by implementation intentions: effective cue detection and efficient response initiation.',
  ],
  related: [
    'teaching/motivation/utility-value',
    'teaching/motivation/motivation-frameworks',
    'teaching/motivation/designing-for-motivation',
    'teaching/techniques/learning-strategies/successive-relearning',
    'teaching/classroom-management/precorrection',
  ],
}

function INTENTION_MECHANISMS(): { title: string; body: string; tag?: string }[] {
  return [
    {
      title: 'The if-process: cue accessibility',
      body: 'The specified situation becomes more mentally accessible. In a dichotic-listening study, cue-related words in the *unattended* channel disrupted the primary task more for plan-formers than for goal-formers — the cue grabs attention even when you are trying to ignore it.',
      tag: 'demonstrated',
    },
    {
      title: 'The then-process: automatic initiation',
      body: 'The response becomes linked to the cue so that encountering the cue triggers it without a fresh decision. Both processes independently mediate the effect on goal attainment.',
      tag: 'demonstrated',
    },
    {
      title: 'Better recall of the opportunity',
      body: 'Cues specified in implementation intentions were recalled better than unspecified ones, both immediately and two days later.',
      tag: 'supporting',
    },
  ]
}

function INTENTION_FIELD(): string[][] {
  return [
    ['Orbell, Hodgkins & Sheeran (1997) — breast self-examination', '**64%**', '14%', '70% of the control participants who failed to act blamed forgetting.'],
    ['Dholakia & Bagozzi (2003) — short-fuse behaviours', '**70%**', '33%', 'The opportunity was available only briefly.'],
  ]
}

function INTENTION_COSTS(): string[] {
  return [
    'Parks-Stamm, Gollwitzer & Oettingen (2007): naming one situation **reduced** identification of *other* goal-relevant situations, relative to goal-only participants. A narrow plan narrows what you notice.',
    'Implementation intentions only help with difficult tasks. Where the step is already easy, there is nothing for the plan to do.',
    'The effect presupposes a goal. A plan attached to a goal the pupil does not hold does nothing.',
    'The meta-analytic literature is dominated by health behaviours. Academic applications are a smaller and younger slice of it.',
  ]
}

export default guide
