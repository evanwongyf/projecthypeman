import type { Guide } from '../../../guide'
import { EINSTELLUNG } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'A chess master looks at a position, sees a familiar five-move mate, says out loud that they are now searching for something faster, and searches for three minutes without finding the mate in three that is sitting there. The eye tracker shows where they were really looking: at the squares belonging to the solution they had already found. Ask them to solve the same position with the familiar solution removed, and every one of them finds the short mate immediately. They were always able to see it. They just could not look.',
  nutshell: [
    'An idea that comes to mind in a familiar context **blocks** alternatives from being considered.',
    'In chess experts it cost the equivalent of about **three standard deviations** of playing strength.',
    'Candidate Masters found the better solution **0%** of the time with the familiar one present and **100%** with it removed.',
    'Eye tracking shows the mechanism is **attention**: they keep looking at the familiar solution while sincerely believing they are searching elsewhere.',
    'It needs the familiar move to be plausible. When it is an outright blunder, experts disengage from it.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'quote', text: EINSTELLUNG.definition, by: 'Bilali\u0107, McLeod & Gobet (2010), Current Directions in Psychological Science' },
        { t: 'p', text: EINSTELLUNG.luchins },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why the control group matters',
          text:
            'Luchins\u2019s participants declared the final problem insoluble. A control group given only that problem solved it quickly. The problem was never hard; the sequence that preceded it made it hard. Everything interesting about the effect is in that comparison.',
        },
      ],
    },
    {
      id: 'the-chess-studies',
      title: 'The effect in experts',
      blocks: [
        { t: 'p', text: EINSTELLUNG.chess },
        { t: 'social-lab', viz: 'einstellung-skill' },
        {
          t: 'table',
          caption: 'Table 1, Bilali\u0107, McLeod & Gobet (2010). Percentage finding the shorter mate. Skill in standard deviations above the average player.',
          head: ['Skill level', 'SD above average', '2-solution problem', '1-solution problem'],
          rows: [
            ...EINSTELLUNG.table.stronger.map((r) => [r.level, `+${r.sd}`, `${r.two}%`, `${r.one}%`]),
            ...EINSTELLUNG.table.weaker.map((r) => [r.level, `+${r.sd}`, '—', `${r.one}%`]),
          ],
        },
        { t: 'p', text: EINSTELLUNG.quantification },
        {
          t: 'callout',
          tone: 'fact',
          title: 'What a three-standard-deviation cost means',
          text:
            'A chess player loses to someone three standard deviations weaker almost never. The presence of one familiar, adequate solution reduced these experts to that level of performance on a problem they could all solve when the familiar solution was taken away.',
        },
      ],
    },
    {
      id: 'the-mechanism',
      title: 'The mechanism: attention, below report',
      blocks: [
        { t: 'p', text: EINSTELLUNG.eyeTracking },
        {
          t: 'p',
          text:
            'The dissociation between report and behaviour is the finding that makes this useful. These players were not being lazy and were not lying. They sincerely believed they were searching for an alternative, and their eyes were on the squares of the solution they already had. Introspection is not available for this; the person experiencing the effect cannot detect it.',
        },
        { t: 'p', text: EINSTELLUNG.boundary },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The boundary condition is practically important',
          text:
            'Sheridan and Reingold found the effect disappears when the familiar move is a blunder. So it does not explain every case of a pupil being stuck — only the cases where the pupil has a method that nearly works. A pupil with no method at all is a different problem.',
        },
      ],
    },
    {
      id: 'in-the-classroom',
      title: 'In the classroom',
      blocks: [
        { t: 'cards', cols: 2, items: EINSTELLUNG.classroom.map((c) => ({ title: c.move, body: c.body })) },
        {
          t: 'example',
          title: 'A problem set that manufactures the effect',
          lines: [
            { label: 'Questions 1-8', text: 'Quadratics, all factorisable, all solved by factorising. The method is taught, practised, and made automatic.' },
            { label: 'Question 9', text: 'x\u00b2 + 6x + 2 = 0. Does not factorise over the integers. Completing the square takes four lines.' },
            { label: 'What happens', text: 'Pupils try factor pairs of 2 for several minutes, then say it cannot be done. They have been shown completing the square. They are not looking for it.' },
            { label: 'The structure', text: 'This is Luchins\u2019s design exactly: a fixed method practised to fluency, then a problem the method cannot solve. The problem set did it, not the pupils.' },
            { label: 'The fix', text: 'Put question 9 at position 3, before the method is set — or require two methods on every question from the start, and a sentence on which was better.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Interleave problem **types**, so no single method becomes the default for a page.',
            'Ask for a second method and a comparison, rather than asking whether another method exists.',
            'Set the problem before teaching the standard approach where the topic allows it.',
            'Treat "I\u2019ve tried everything" as an accurate report of where they were looking.',
          ],
          dont: [
            'Do not tell a stuck pupil to "look again". The chess experts looked again for minutes, at the wrong squares.',
            'Do not assume the strongest pupils are immune. The effect is a cost of having good schemas and the studies were run on masters.',
            'Do not build a problem set whose items all share the surface of the worked example.',
            'Do not over-extend it: Sheridan and Reingold show the familiar approach has to be nearly right for fixation to occur.',
          ],
        },
      ],
    },
    {
      id: 'beyond',
      title: 'Beyond problem solving',
      blocks: [
        { t: 'p', text: EINSTELLUNG.generality },
        {
          t: 'p',
          text:
            'The analogy is worth stating carefully, because it is an argument rather than a result. Bilali\u0107 and colleagues propose that confirmation bias — in medical diagnosis, in experts weighing evidence against their own theories — may share this mechanism: the first activated hypothesis directs attention, and subsequent search happens inside the region it defines. For a teacher the self-referential version is the useful one. A pupil\u2019s error has a familiar explanation; it comes to mind at once; and the diagnostic search afterwards may be happening entirely inside it.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...EINSTELLUNG.caveats] },
      ],
    },
    {
      id: 'simply',
      title: 'Put simply',
      blocks: [
        {
          t: 'callout',
          tone: 'tip',
          title: 'One sentence',
          text:
            'Once a decent method comes to mind, people stop being able to look anywhere else — while sincerely believing they are still looking — so mix up the question types and ask for a second method rather than asking whether there is one.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/expertise', note: 'The schemas that make it possible' },
            { path: 'teaching/techniques/learning-strategies/interleaving', note: 'The structural defence' },
            { path: 'teaching/theories/dual-process', note: 'Fast retrieval and slow search' },
            { path: 'teaching/theories/transfer-of-learning', note: 'Why a method does not move to a new problem' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Bilali\u0107, M., McLeod, P., & Gobet, F. (2010). The mechanism of the Einstellung (set) effect: a pervasive source of cognitive bias. Current Directions in Psychological Science, 19(2), 111-115. — read in full (author manuscript); the source of Table 1 and the eye-tracking account.',
    'Sheridan, H., & Reingold, E. M. (2013). The mechanisms and boundary conditions of the Einstellung effect in chess: evidence from eye movements. PLoS ONE, 8(10), e75796. — read in full; the blunder boundary condition.',
    'Bilali\u0107, M., McLeod, P., & Gobet, F. (2008). Why good thoughts block better ones: the mechanism of the pernicious Einstellung (set) effect. Cognition, 108, 652-661. — the primary chess study, as reported in the 2010 review.',
    'Luchins, A. S. (1942). Mechanization in problem solving. Psychological Monographs, 54, 1-95. — NOT obtained.',
  ],
  related: [
    'teaching/theories/expertise',
    'teaching/techniques/learning-strategies/interleaving',
    'teaching/theories/dual-process',
  ],
}

export default guide
