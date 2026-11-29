import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Reward systems in classrooms usually run one way: individual points for individual behaviour. Group contingencies change who the reward depends on, and the behavioural literature is clear that they can be dramatically more powerful — and, used carelessly, dramatically more unfair. This page covers the three types, the Good Behavior Game, token economies and the design decisions that keep them from backfiring.',
  nutshell: [
    'Three types: **independent** (each student earns their own), **dependent** (the group’s reward depends on named students), **interdependent** (everyone earns together).',
    'The **Good Behavior Game** is the best-evidenced interdependent contingency, with randomised trials and long-run follow-up.',
    'Dependent contingencies are the **riskiest**: they can expose and scapegoat a child.',
    'Design rules: **achievable criteria, short cycles, no removal of earned rewards, and quiet exits** for students who cannot yet meet the bar.',
    'Any reward system should be **a temporary scaffold** with a plan for fading, not a permanent feature.',
  ],
  sections: [
    {
      id: 'types',
      title: 'The three types, and what each is for',
      blocks: [
        {
          t: 'table',
          head: ['Type', 'How it works', 'Good for', 'Risk'],
          rows: [
            ['Independent', 'Each student earns rewards for their own behaviour, against the same criterion.', 'Individual skills; fairness; mixed classes.', 'No peer effect; the students who most need it earn least.'],
            ['Dependent', 'The whole class earns a reward based on one student or a small group meeting a target.', 'Rapidly building peer support for a specific child.', 'Scapegoating, pressure, public exposure. Use only with consent and a guaranteed floor.'],
            ['Interdependent', 'The whole class earns together, on a group criterion.', 'Transitions, noise, whole-class routines; builds collective responsibility.', 'One determined student can sink it — fix with team splitting and a criterion based on most, not all.'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The hostage problem', text: 'If one child can stop thirty children from earning something, you have handed them enormous power and set up resentment. Design it out: multiple small teams, a criterion like “at most three reminders”, or an unnamed random target student drawn at the end.' },
      ],
    },
    {
      id: 'gbg',
      title: 'The Good Behavior Game',
      blocks: [
        { t: 'p', text: 'Invented in a Kansas classroom in 1969, the game divides the class into teams; each team keeps its reward if it accumulates no more than a set number of marks for specified behaviours during a defined period. Trials in Baltimore followed children into adulthood and reported lower rates of substance misuse, antisocial personality disorder and service use among boys who had played the game in first grade — an unusually long follow-up for any classroom intervention.' },
        {
          t: 'steps',
          items: [
            { title: '1. Define three or four behaviours', body: 'Observable and countable: out of seat, calling out, talking off task, unkind remarks. Teach and display them.' },
            { title: '2. Split the class into teams', body: 'Mixed teams, chosen by you, spread around the room. Three or four teams in a secondary class.' },
            { title: '3. Set the criterion low at first', body: 'For example four marks or fewer in ten minutes. Everyone who meets it wins. It is not a competition between teams.' },
            { title: '4. Play for a short, announced period', body: 'Start with ten minutes in a predictable part of the lesson. Mark silently on the board — no commentary, no argument.' },
            { title: '5. Deliver the reward immediately', body: 'Small and fast: two minutes of choice, a point to the class total, first out. The speed matters more than the size.' },
            { title: '6. Stretch gradually', body: 'Longer periods, tighter criterion, less predictable timing. The end point is a class that no longer needs the game.' },
          ],
        },
      ],
    },
    {
      id: 'tokens',
      title: 'Token economies without the damage',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Pair every token with praise', body: 'The token is the scaffold; the specific praise is what you want to remain when the tokens stop.' },
            { title: 'Never take earned tokens away', body: 'Response cost (removing points) produces resentment and teaches students that effort is unsafe. Withhold, do not confiscate.' },
            { title: 'Keep the exchange frequent at first', body: 'Young or dysregulated students cannot wait a fortnight. Daily or lesson-by-lesson, then stretch.' },
            { title: 'Reward the behaviour you can repeat', body: 'Effort, starting, checking, a specific routine — not “being good” and not attainment, which students cannot directly control.' },
            { title: 'Plan the fade from day one', body: 'Lengthen intervals, move to surprise rewards, then to recognition alone. A system with no exit becomes a wage.' },
            { title: 'Watch the overjustification risk', body: 'Rewarding something students already enjoy can reduce their interest in it. Reward the behaviours they avoid, not the ones they choose.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'What rewards are for', text: 'They buy you the behaviour long enough for the student to experience success at the work, which is the thing that actually sustains it. If success never arrives, the reward system is holding up an empty room.' },
      ],
    },
    {
      id: 'design',
      title: 'A design checklist',
      blocks: [
        {
          t: 'checklist',
          items: [
            'The target behaviour is observable and the student knows exactly what earns a point.',
            'The criterion is reachable today by the student who finds it hardest.',
            'Rewards are delivered quickly and reliably, including on bad days.',
            'Nothing earned is ever removed.',
            'There is a quiet route for a student who cannot take part, without public failure.',
            'The system runs for a defined period with a review date.',
            'Specific praise is attached to every award, so something transfers.',
            'There is a written plan for fading it out.',
          ],
        },
        {
          t: 'example',
          title: 'A two-week interdependent contingency for a noisy class',
          lines: [
            { label: 'Target', text: '“Voices off within five seconds of the signal.”' },
            { label: 'Measure', text: 'Three chances per lesson; a tick on the board each time the class makes it.' },
            { label: 'Criterion', text: 'Nine ticks across the week earns Friday’s last ten minutes as choice time.' },
            { label: 'Protection', text: 'A missed tick does not remove earned ticks; one tick is given free on Monday to start positively.' },
            { label: 'Fade', text: 'Week three: five chances a week. Week five: the signal alone, with occasional acknowledgement.' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Barrish, H. H., Saunders, M. & Wolf, M. M. (1969). Good behavior game. Journal of Applied Behavior Analysis, 2(2).',
    'Kellam, S. G. et al. (2008). Effects of a universal classroom behavior management program in first and second grades on young adult outcomes. Drug and Alcohol Dependence.',
    'Little, S. G., Akin-Little, A. & O’Neill, K. (2015). Group contingency interventions with children: a meta-analysis.',
    'Deci, E. L., Koestner, R. & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation.',
  ],
  related: ['teaching/classroom-management/relationships-and-rewards', 'teaching/motivation/rewards-and-overjustification', 'teaching/special-education/strategies/behaviour-support', 'teaching/theories/behaviourism'],
}

export default guide
