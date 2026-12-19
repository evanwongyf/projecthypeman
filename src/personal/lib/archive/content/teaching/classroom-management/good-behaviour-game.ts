import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'In 1969 three researchers in a fourth-grade classroom split the class into teams, wrote the rules on the board, and put a mark against a team each time one of its members broke one. Teams under the limit won a privilege. It worked, as these things usually do. What makes the Good Behavior Game different from everything else in classroom management is what happened next: the children were followed up at ages 19 to 21, and the first-graders who had played it were less likely to have a drug use disorder, less likely to smoke, and less likely to meet criteria for antisocial personality disorder. No other classroom procedure has evidence of that shape — and the evidence is narrower than the headline.',
  nutshell: [
    'A team-based **interdependent group contingency**: teams lose points for rule violations, and every team under the limit wins.',
    'Barrish, Saunders & Wolf (1969), JABA 2, 119–124 — one fourth-grade classroom.',
    'Kellam et al. (2008) followed Baltimore first- and second-graders to ages **19–21**, with classrooms randomly assigned.',
    'Drug abuse/dependence in males: **19% GBG against 38% internal controls** (p = 0.01). Among highly aggressive males, **29% against 83%** (p = 0.02).',
    'Regular smoking among highly aggressive males: **0% against 40%** (p = 0.008).',
    'But: the clear effects are **in males**, and concentrated in those already aggressive and disruptive in first grade.',
    'Several whole-sample results did not reach significance — alcohol (p = 0.08), smoking (p = 0.15), ASPD (p = 0.07), graduation (p = 0.16).',
  ],
  sections: [
    {
      id: 'the-game',
      title: 'How the game runs',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Name the rules, in the positive and in the observable', body: 'Three or four, written up, each describing a behaviour an observer could count. The game needs countable violations, so "be respectful" will not do.' },
            { title: '2. Split the class into teams', body: 'In the Baltimore trials teachers built three heterogeneous teams with equal numbers of boys and girls, equal numbers of aggressive and disruptive children, and equal numbers of shy and isolated children, using baseline classroom behaviour ratings. The composition is not incidental — it is what stops one team being set up to lose.' },
            { title: '3. Play for a fixed period', body: 'Start short. Ten minutes during an activity where the behaviour is already a problem, announced in advance as a game.' },
            { title: '4. Mark violations against the team, visibly', body: 'A tally on the board. The mark is the consequence; the teacher does not stop to discuss it.' },
            { title: '5. Every team under the criterion wins', body: 'This is the design feature that makes it work and the one most often got wrong. It is not a competition between teams. All teams can win, and usually should.' },
            { title: '6. Extend gradually', body: 'Longer periods, then unannounced games, then games during less structured parts of the day. The eventual aim is that the behaviour holds without the game.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The one rule that makes or breaks it',
          text: '**Every team that stays under the limit wins.** Make it a race between teams and you have built peer pressure with a loser attached, which is how group contingencies acquire their bad reputation — and how a child with a genuine difficulty becomes the reason their team lost. Set the criterion so that winning is the normal outcome and losing is information.',
        },
      ],
    },
    {
      id: 'the-follow-up',
      title: 'The follow-up that makes it unusual',
      lead: 'Kellam et al. (2008), Drug and Alcohol Dependence 95(S1). Read in full for this page.',
      blocks: [
        { t: 'class-lab', viz: 'gbg-outcomes' },
        {
          t: 'table',
          caption: 'Design.',
          head: ['', ''],
          rows: [
            ['Where', 'Baltimore public schools, first and second grade'],
            ['Assignment', 'Classrooms and teachers randomly assigned to GBG or control'],
            ['Controls', 'An *internal* control (a different classroom in the same school) and an *all-control* comparison'],
            ['Outcome age', '19–21'],
            ['Outcome sources', 'Self-report, plus juvenile court and adult incarceration records'],
            ['Target', 'Aggressive and disruptive behaviour in first grade — a documented antecedent of later substance and antisocial outcomes'],
          ],
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Why the theory predicted this shape',
          text: 'The game was never aimed at drug use. It was aimed at aggressive, disruptive behaviour in the first year of school, on the life-course argument that failing the first social task demand of the student role sets a trajectory. The distal outcomes the game moved are precisely the ones that early aggression predicts — the externalising ones. That the effects appear where the theory said they would, and not elsewhere, is a point in the theory\u2019s favour.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Reading the evidence honestly',
      blocks: [
        {
          t: 'list',
          items: [
            'The benefits are concentrated in **males**, and within males in those rated highly aggressive and disruptive in first grade — roughly the top 12% of boys.',
            'For the whole sample, several headline differences point the right way without clearing significance: alcohol abuse/dependence 13% against 20% (p = 0.08), regular smoking 6% against 10% (p = 0.15), antisocial personality disorder 17% against 25% (p = 0.07), high school graduation 72% against 64% (p = 0.16).',
            'The **second cohort was weaker** than the first: drug abuse/dependence in GBG males 19% against 32% in internal controls, p = 0.10.',
            'Baseline data were missing slightly more often in control classrooms (p = 0.03 by Mantel-Haenszel, controlling for school).',
            'The most quotable figures rest on small cells. "0% of highly aggressive GBG males were regular smokers" is a handful of boys in one city in one decade.',
            'Implementation in the trials was supported and monitored. A game run once a fortnight without training is not the intervention that was tested.',
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The group-contingency objection',
              body: 'One child\u2019s behaviour costs the team. For a child whose behaviour is not fully under their control — and in any class there will be several — that is a recipe for resentment directed at them by their peers. The design answers include heterogeneous teams, an achievable criterion, all teams winning, and sometimes a separate individual contingency for a named child.',
              tag: 'the ethical one',
            },
            {
              title: 'It suppresses, it does not teach',
              body: 'The game makes the behaviour less frequent while it is running. It contains no instruction in what to do instead. Pairing it with explicit teaching of the expected behaviour — and precorrection before the predictable trouble — is what turns suppression into learning.',
              tag: 'the pedagogical one',
            },
            {
              title: 'Generalisation is the weak point',
              body: 'Behaviour change during the game is easy to produce. Behaviour change when the game is not running is the thing worth having, and it needs the deliberate extension to unannounced games and to other parts of the day.',
              tag: 'the practical one',
            },
            {
              title: 'The replication record is mixed',
              body: 'The game has been implemented widely and the short-term behavioural effects reproduce reliably. The long-term distal outcomes come from one programme of research in one city, and the second Baltimore cohort was already weaker than the first.',
              tag: 'the sceptical one',
            },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'Running it',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Are my rules countable by someone standing at the back of the room?',
            'Are the teams mixed on behaviour, not on friendship or on where pupils sit?',
            'Is the criterion set so that all teams usually win?',
            'Have I taught the expected behaviour, not just penalised its absence?',
            'Is there a pupil for whom the team contingency is unfair? What is their separate arrangement?',
            'What is the plan for fading — longer games, unannounced games, other lessons?',
            'Am I recording the behaviour, so that I know whether it is working outside the game?',
          ],
        },
        {
          t: 'dodont',
          do: [
            'Start with ten minutes in the lesson segment that is already difficult.',
            'Let every team under the limit win, every time.',
            'Mark the violation and move on — no discussion, no negotiation, no lecture.',
            'Pair it with teaching: the game tells pupils what not to do, and something else has to tell them what to do.',
          ],
          dont: [
            'Make it a competition with one winning team.',
            'Set a criterion so tight that losing is normal.',
            'Build teams around a child who will cost them, and then be surprised at the playground afterwards.',
            'Cite the ages 19–21 outcomes as what your Tuesday afternoon game will achieve. They come from first grade, in Baltimore, with training and monitoring, and mostly for boys who arrived already in trouble.',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/classroom-management/group-contingencies', note: 'the wider family of group contingencies and their design choices' },
            { path: 'teaching/classroom-management/precorrection', note: 'the antecedent half — what to do before the predictable trouble' },
            { path: 'teaching/classroom-management/proactive-strategies', note: 'where the game sits in a proactive system' },
            { path: 'teaching/classroom-management/behaviour-data', note: 'measuring whether it is working outside the game' },
            { path: 'teaching/equity/behavioural-frameworks', note: 'operant approaches and the equity questions they raise' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Barrish, H. H., Saunders, M., & Wolf, M. M. (1969). Good Behavior Game: effects of individual contingencies for group consequences on disruptive behavior in a classroom. Journal of Applied Behavior Analysis, 2, 119–124. Citation only; full text not obtained.',
    'Kellam, S. G., Brown, C. H., Poduska, J. M., Ialongo, N. S., Wang, W., Toyinbo, P., Petras, H., Ford, C., Windham, A., & Wilcox, H. C. (2008). Effects of a universal classroom behavior management program in first and second grades on young adult behavioral, psychiatric, and social outcomes. Drug and Alcohol Dependence, 95(Suppl 1), S5–S28. Read in full for this page.',
    'Embry, D. D. (2002). The Good Behavior Game: a best practice candidate as a universal behavioral vaccine. Clinical Child and Family Psychology Review, 5(4), 273–297.',
    'Tingstrom, D. H., Sterling-Turner, H. E., & Wilczynski, S. M. (2006). The Good Behavior Game: 1969–2002. Behavior Modification, 30(2), 225–253.',
  ],
  related: [
    'teaching/classroom-management/group-contingencies',
    'teaching/classroom-management/precorrection',
    'teaching/classroom-management/proactive-strategies',
    'teaching/classroom-management/behaviour-data',
    'teaching/equity/behavioural-frameworks',
    'teaching/theories/behaviourism',
  ],
}

export default guide
