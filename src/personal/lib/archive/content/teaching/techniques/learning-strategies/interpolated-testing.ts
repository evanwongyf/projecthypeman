import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Szpunar, Khan and Schacter cut a twenty-one minute statistics lecture into four segments and quizzed one group after each of them. Minds wandered less than half as often, pupils took three times as many notes, final cumulative performance went from 68% to 90% — and, against every expectation about testing, the quizzed group reported *lower* anxiety about the final test and found the lecture *less* mentally taxing. A third group saw the same questions **with the answers supplied** and behaved exactly like the group that got no questions at all. That control is what makes the study worth reading.',
  nutshell: [
    'Quiz after each segment of a lecture, not only at the end.',
    'Mind wandering **41% → 19%** of probes. Note-taking **7% → 24%** of slides. Final cumulative test **68% → 90%**.',
    'Effect sizes around **d = 1.0 to 1.4** — large, in a small and selective sample.',
    'The **restudy control settles the mechanism**: same questions, answers shown, no benefit on anything. Retrieval, not re-exposure.',
    'Testing *reduced how often* minds wandered; it did not change what a wandering episode cost.',
    'The quizzed group was **less** anxious and found the lecture **less** taxing. Testing during learning is not the same experience as testing at the end.',
    'n = 32 and n = 48, Harvard undergraduates, one 21-minute video. Do not over-read it.',
  ],
  sections: [
    {
      id: 'the-study',
      title: 'The design, and why the third group matters',
      lead: INTERPOLATED_DESIGN(),
      blocks: [
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Tested', body: 'After each of the four segments: one minute of arithmetic, then a **two-minute quiz on that segment**.', tag: 'Exp 1 & 2' },
            { title: 'Restudy', body: 'After each segment: the **same questions, with the answers supplied**. Identical content, identical time, no retrieval.', tag: 'Exp 2' },
            { title: 'Nontested', body: 'After each segment: four more minutes of arithmetic. Quizzed only after segment four.', tag: 'Exp 1 & 2' },
          ],
        },
        { t: 'class-lab', viz: 'interpolated-bars' },
        {
          t: 'table',
          caption: 'Results with the statistics as reported. Exp 1 n = 32, Exp 2 n = 48.',
          head: ['Measure', 'Tested', 'Restudy', 'Nontested', 'Statistic'],
          rows: INTERPOLATED_ROWS(),
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'The restudy group is the finding',
          text: 'The restudy group saw the same questions with the answers supplied and **did not differ from the nontested group in any respect (ts < 1)** — not on mind wandering, not on note-taking, not on learning. Re-exposing pupils to the content between segments does nothing. Making them retrieve it does everything. If you take one thing from this study, take that, because it rules out the explanation most teachers reach for first.',
        },
      ],
    },
    {
      id: 'the-phenomenology',
      title: 'What it felt like to the pupils',
      blocks: [
        {
          t: 'list',
          items: INTERPOLATED_PHENOM(),
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"More testing means more pressure"',
          text: 'Not here, and the direction is the opposite of what is usually assumed. Pupils quizzed after every segment were **less** anxious about the final test, reported less negative affect toward it, and rated the lecture as **less** mentally taxing than pupils who were not quizzed. The plausible reading: frequent low-stakes retrieval tells you what you know, and knowing what you know is less stressful than not knowing. It is an argument for interpolated quizzing *as anxiety management*, not against it.',
        },
        {
          t: 'quote',
          text: 'Interpolated memory tests reduce mind wandering and improve learning of online lectures.',
          by: 'Szpunar, Khan & Schacter (2013), PNAS 110(16) — the title says it, and the restudy control earns it',
        },
      ],
    },
    {
      id: 'practice',
      title: 'Using it in a lesson',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Cut the exposition into segments', body: 'The study used roughly 5.5 minutes. That number is from a 21-minute video and is not a recommendation for a 50-minute lesson — it is the shortest segment anyone has tested. Cut at the natural joints of the content and keep segments short enough that a pupil can hold the whole of one in mind.' },
            { title: '2. Quiz on the segment just finished', body: 'Two or three questions, on that segment only, answered individually. Not a discussion, not a show of hands — retrieval requires each pupil to produce an answer.' },
            { title: '3. Make it answered, not shown', body: 'The restudy condition is the trap: a recap slide, a "let\u2019s go over that", a worked answer on the board. Those are re-exposure. The pupil has to attempt it first.' },
            { title: '4. Keep the stakes at zero', body: 'The anxiety result depends on this. Marks attached to interpolated quizzes turn the mechanism into something the study did not test.' },
            { title: '5. Make the final assessment cumulative', body: 'The 90% versus 68% figure is on a cumulative test over the whole lecture, including segments quizzed long before. Segment quizzes that only ever predict segment questions teach pupils to forget each segment once it is past.' },
            { title: '6. Expect the notes to change', body: 'Note-taking tripled. If pupils know a retrieval attempt is coming, they encode differently during the exposition. That is part of the effect, not a side-effect.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Quiz after each segment, on that segment.',
            'Have every pupil write an answer before any answer is revealed.',
            'Keep it unmarked.',
            'Assess cumulatively at the end.',
          ],
          dont: [
            'Substitute a recap, a summary slide or a worked answer — that is the restudy condition, and it did nothing.',
            'Treat 5.5 minutes as the correct segment length for your subject. Nothing in the study establishes an optimum.',
            'Attach marks and then expect the reduced-anxiety result.',
            'Assume it will transfer to a live lesson with a teacher in the room: this was a video, watched alone.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'What it will not bear',
      blocks: [
        {
          t: 'list',
          items: INTERPOLATED_CAVEATS(),
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The mind-wandering result is narrower than it reads',
              body: 'Testing reduced how **often** minds wandered. It did not change how much a given episode of wandering cost comprehension — the slopes relating wandering to performance did not differ across groups. The intervention changes frequency, not the damage per episode.',
              tag: 'precision',
            },
            {
              title: 'Self-report versus probes',
              body: 'Mind wandering in Experiment 1 was reported after the fact; only Experiment 2 probed it during the lecture. The 19/39/41 figures are the Experiment 2 probes and are the ones worth quoting.',
              tag: 'measurement',
            },
            {
              title: 'A video, alone, for 21 minutes',
              body: 'No teacher, no peers, no questions from the room, one subject, one short lecture. The applied case for interpolated quizzing in live teaching is reasonable but it is an extrapolation from this study, not a result of it.',
              tag: 'generalisation',
            },
            {
              title: 'Where it is strongest',
              body: 'Recorded or flipped content watched independently — which is exactly the condition tested. If you set video for homework, this is the single best-evidenced change you can make to it.',
              tag: 'best fit',
            },
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'the mechanism' },
            { path: 'teaching/techniques/learning-strategies/successive-relearning', note: 'retrieval across days rather than within a lesson' },
            { path: 'teaching/techniques/questioning/opportunities-to-respond', note: 'the same logic at the rate of a minute, not a segment' },
            { path: 'teaching/assessment/formative-summative', note: 'keeping the stakes at zero' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Szpunar, K. K., Khan, N. Y., & Schacter, D. L. (2013). Interpolated memory tests reduce mind wandering and improve learning of online lectures. PNAS, 110(16), 6313–6317. Read in full (PMC3631699); every figure on this page is from it.',
    'Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17(3), 249–255.',
    'Smallwood, J., & Schooler, J. W. (2006). The restless mind. Psychological Bulletin, 132(6), 946–958.',
  ],
  related: [
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/techniques/learning-strategies/successive-relearning',
    'teaching/techniques/questioning/opportunities-to-respond',
    'teaching/assessment/formative-summative',
    'teaching/classroom-management/attention-signals-and-voice',
  ],
}

function INTERPOLATED_DESIGN(): string {
  return 'A 21-minute video lecture on introductory statistics, cut into four segments of about 5.5 minutes. After each segment: one minute of arithmetic, then either a two-minute quiz on that segment or two more minutes of arithmetic. Harvard undergraduates, told the testing schedule was random and that there would be a final cumulative test either way — so no group could gain by selectively attending.'
}

function INTERPOLATED_ROWS(): string[][] {
  return [
    ['Mind wandering (probes during the lecture, Exp 2)', '19%', '39%', '41%', 'F(2,45) = 3.43, P = 0.041, η² = 0.16; tested vs nontested d = 1.01'],
    ['Note-taking (slides annotated, Exp 2)', '24%', '9%', '7%', 'F(2,45) = 9.45, P < 0.001, η² = 0.30; d = 1.39'],
    ['Learning of segment four (Exp 2)', '89%', '65%', '70%', 'F(2,45) = 4.95, P = 0.011, η² = 0.18; d = 1.01'],
    ['Final cumulative test, whole lecture', '90%', '76%', '68%', 'smallest t = 3.31, P = 0.002, d = 1.38'],
    ['Note-taking (Exp 1)', '17%', '—', '6%', 't(30) = 2.63, P = 0.013, d = 0.93'],
    ['Learning of segment four (Exp 1)', '84%', '—', '59%', 't(30) = 2.87, P = 0.008, d = 1.03'],
  ]
}

function INTERPOLATED_PHENOM(): string[] {
  return [
    'Anxiety about the final test was **lower** in the tested group (Mdn 2) than in restudy (4) or nontested (3.5), χ²(2, n = 48) = 13.16, P = 0.001.',
    'Negative affect toward the final test was lower too: M = 12/50 tested, 22 restudy, 17 nontested, F(2,45) = 8.68, P = 0.001.',
    'Pupils in the tested group rated the lecture as *less* mentally taxing (Mdn 2) than restudy (4) or nontested (3.5), χ²(2, n = 48) = 9.19, P = 0.01.',
  ]
}

function INTERPOLATED_CAVEATS(): string[] {
  return [
    'n = 32 and n = 48, Harvard undergraduates, one 21-minute statistics lecture. Small, selective and narrow.',
    'Mind wandering in Experiment 1 was self-reported after the fact; only Experiment 2 probed it during the lecture.',
    'Testing reduced how *often* minds wandered but did not change how much a given episode of mind wandering cost comprehension — the slopes did not differ across groups.',
    'The segments were about 5.5 minutes long. Nothing here tells you the right interval for a 50-minute lesson.',
  ]
}

export default guide
