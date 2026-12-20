import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'The story is famous. Bluma Zeigarnik, sitting in a Berlin café in the 1920s, notices that the waiters can recall unpaid orders perfectly and forget them the moment the bill is settled. She takes the observation into Kurt Lewin\u2019s laboratory, interrupts people halfway through puzzles, and finds that interrupted tasks are remembered better than finished ones. A century later it is quoted in every book on hooks, cliffhangers and open loops. It is also, on the best available evidence, not true as usually stated — while a second effect from the same laboratory, which almost nobody has heard of, has held up perfectly well.',
  nutshell: [
    'Zeigarnik (1927) reported that **interrupted tasks are recalled better than completed ones**, and Lewin explained it with an undischarged tension he called a quasi-need.',
    'A 2025 meta-analysis of the whole literature finds the ratio of interrupted to finished recall is **0.99** — no advantage at all.',
    'The result depends on **which ratio you compute**. Zeigarnik\u2019s own measure gives 1.13; the standard measure gives 0.99; the measure the meta-analysts recommend gives 49% of all recall, slightly *fewer* than half.',
    'Where the effect does appear, it appears in **relaxed** rooms (1.07) and reverses in **achievement-oriented** ones (0.88) — the opposite of the usual assumption.',
    'The sibling effect survives. **Ovsiankina (1928)**: interrupted tasks are spontaneously resumed **67%** of the time, against a 50% chance rate, across 21 publications.',
    'The authors\u2019 explanation for the replication failure is historical: the conditions the effect needs — enormous experimenter authority, total task involvement — were ordinary in 1927 and are rare now.',
    'Teaching implication: interruption does not make pupils **remember**. It makes them **come back**.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Berlin, 1927',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'Lewin\u2019s field theory, 1926',
              body: 'Kurt Lewin proposed that forming an intention builds up a **tension** by attaching valence (*Aufforderungscharakter*) to objects and situations. The tension is a **quasi-need**, and it persists until the intention is fulfilled. Everything that follows is a test of that one idea.',
            },
            {
              title: 'Zeigarnik, 1927 — the memory prediction',
              body: 'If the tension persists, an unfinished task should stay more accessible. Zeigarnik gave participants a run of small tasks, interrupted half of them, and afterwards asked what they could recall. She reported more interrupted than finished tasks recalled.',
            },
            {
              title: 'Ovsiankina, 1928 — the action prediction',
              body: 'Maria Ovsiankina ran the same paradigm but measured something else: given the chance, did people pick the interrupted task back up unprompted? They did. This is the **Ovsiankina effect**, and it is the one that replicated.',
            },
            {
              title: '1938 — Marrow finds the moderator',
              body: 'Alfred Marrow ran three versions with different instructions. Neutral framing produced a small advantage; telling American students they were beating a German sample sharply increased it; telling them they were losing to the Germans wiped it out. The effect turned out to be about the atmosphere of the room, not about memory.',
            },
            {
              title: '1953 — Atkinson adds the person',
              body: 'John Atkinson crossed the situation with achievement motivation. High-achievement-motivated participants showed a strong Zeigarnik effect in a competitive atmosphere; low-achievement-motivated participants showed the reverse. Fifty years of individual-difference research followed this one study.',
            },
            {
              title: '1968 — Van Bergen\u2019s replication',
              body: 'An Amsterdam doctoral thesis, book-length, attempting the original study in detail. It did not find a reliable recall advantage. It is the replication most often cited and least often read.',
            },
            {
              title: '2025 — the meta-analysis',
              body: 'Ghibellini and Meier pooled everything, for both effects, using three different outcome measures. Their conclusion: "the Ovsiankina effect represents a general tendency, whereas the Zeigarnik effect lacks universal validity".',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'About the waiters',
          text: 'The café anecdote is attached to Lewin in some tellings and to Zeigarnik in others, and it does not appear in the 1927 paper as the origin of the study. Treat it as a good story about a real finding rather than as evidence, and notice that it is a story about *resumption and release* — a waiter closing a bill — which is Ovsiankina\u2019s effect, not Zeigarnik\u2019s.',
        },
      ],
    },
    {
      id: 'measures',
      title: 'Three ways to count it, three different answers',
      lead: 'This is the methodological heart of the 2025 paper, and it is a lesson about measurement that goes well beyond this effect.',
      blocks: [
        { t: 'practice-lab', viz: 'zeigarnik-measures' },
        {
          t: 'math',
          tex: '\\text{mean}\\!\\left(\\frac{IR}{CR}\\right) \\;\\neq\\; \\frac{\\text{mean}(IR)}{\\text{mean}(CR)}',
          caption: 'Two quantities that look like the same thing and are not. Everything in this section follows from the gap between them.',
          plain: 'The average of each person\u2019s own ratio is not the same as the ratio of the two group averages.',
          where: [
            { sym: 'IR', def: 'the number of interrupted tasks a participant recalled' },
            { sym: 'CR', def: 'the number of completed tasks the same participant recalled' },
            { sym: 'TR', def: 'the total number of tasks that participant recalled, interrupted and completed together' },
          ],
          syntax: [
            { sym: '\\text{mean}(\\cdot)', say: 'the average of whatever is inside the brackets, taken across people' },
            { sym: '\\neq', say: 'is not equal to' },
          ],
          worked: {
            title: 'Why they come apart: two participants',
            steps: [
              'Participant A recalls 2 interrupted tasks and 1 completed task. Their own ratio is 2 ÷ 1 = 2.0.',
              'Participant B recalls 6 interrupted and 9 completed. Their own ratio is 6 ÷ 9 = 0.67.',
              'Mean of the ratios: (2.0 + 0.67) ÷ 2 = 1.33. [this is Zeigarnik\u2019s measure]',
              'Mean interrupted: (2 + 6) ÷ 2 = 4. Mean completed: (1 + 9) ÷ 2 = 5.',
              'Ratio of the means: 4 ÷ 5 = 0.80. [this is the standard measure]',
              'Proportion of all recall that is interrupted: (2 + 6) ÷ (2 + 6 + 1 + 9) = 8 ÷ 18 = 44%. [Marrow\u2019s measure]',
            ],
            why: [
              'A ratio computed per person gives equal weight to a participant who recalled three things and one who recalled fifteen.',
              'A small denominator can send one person\u2019s ratio to 2, 3 or infinity, and the mean of the ratios inherits that.',
              'The proportion measure cannot blow up, and it reports what happened to the finished tasks as well.',
            ],
            answer: 'The same two participants support "a 33% advantage", "a 20% disadvantage", or "44% of recall" — depending only on which ratio you choose.',
          },
        },
        {
          t: 'callout',
          tone: 'fact',
          title: 'What the pooled numbers actually are',
          text: 'Across the literature: mean of the ratios **1.13** including Zeigarnik\u2019s own study, 1.09 without it (N = 7 and 6 publications). Ratio of the means **0.99**, with or without it (N = 38 and 37). Proportion of all recall **49.4%**, 49.2% without it (N = 14 and 13). Pooled effect size where it could be computed at all: **d_z = 0.15** from 8 publications.',
        },
        {
          t: 'quote',
          text: 'Our analysis of the Zeigarnik effect is quite sobering. Without considering the result of Zeigarnik\u2019s (1927) original study, a ratio of interrupted to completed tasks of 0.99 is computed. Interrupted tasks account for an average of 49.16% of the recalled tasks.',
          by: 'Ghibellini & Meier (2025)',
        },
      ],
    },
    {
      id: 'conditions',
      title: 'When it does appear',
      lead: 'The moderators point in a direction nobody expects.',
      blocks: [
        { t: 'practice-lab', viz: 'zeigarnik-conditions' },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Relaxed rooms', body: 'Ratio 1.07. The condition in which the participant is told they are helping test the materials — no evaluation, no stakes.', tag: 'effect present' },
            { title: 'Neutral rooms', body: 'Ratio 0.96. A sober description of the procedure, no atmosphere created either way.', tag: 'nothing' },
            { title: 'Achievement rooms', body: 'Ratio 0.88. The tasks are framed as a measure of intellect. Finished tasks are now the better-remembered ones.', tag: 'effect reversed' },
          ],
        },
        {
          t: 'list',
          items: [
            'Volunteers show a stronger effect than people required to take part — Green (1963) read this as a difference in task involvement.',
            'Dominant individuals show it; submissive ones do not. Same reading.',
            'Achievement motivation, the variable the field chased for fifty years, moves the pooled ratio from 1.00 to 0.92 to 0.96 across high, moderate and low. It is, pooled, almost nothing.',
            'What follows the interruption matters: a demanding interpolated task shifts recall towards the *completed* items; an undemanding one towards the interrupted ones (Prentice, 1944; Hays, 1952).',
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The historical argument, which is the interesting part',
          text: 'Ghibellini and Meier do not argue that the 1920s results were fabricated. They argue the conditions have changed. Those experiments ran in front of participants who were privileged students at prestigious universities, facing an experimenter with authority that no longer exists — they quote a contemporary report of hearing that "professors are not human beings, they are gods" — with nothing else competing for their attention. Task involvement that total is now the thing you would have to manufacture before the effect could appear.',
        },
      ],
    },
    {
      id: 'ovsiankina',
      title: 'The effect that worked',
      lead: 'Same laboratory, same paradigm, same year — and a completely different fate.',
      blocks: [
        {
          t: 'table',
          caption: 'Resumption rate, weighted by sample size, from Ghibellini & Meier (2025).',
          head: ['Pool', 'Publications', 'Interrupted tasks resumed'],
          rows: [
            ['Everything, including Ovsiankina (1928)', '21', '67.0%'],
            ['Excluding the original study', '20', '66.8%'],
            ['Chance', '—', '50%'],
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Why it is the more useful finding', body: 'Resumption is a behaviour you can see and a behaviour you want. A pupil who comes back to an unfinished piece of work without being told to is doing the thing homework is supposed to produce. Recall of a task\u2019s *title* was never the point.', tag: 'practical' },
            { title: 'Why it survived', body: 'One plausible reason: resumption is a one-bit measure with no ratio to compute. There is no choice of denominator to get wrong, and no way for a participant with a small total to distort the pooled value.', tag: 'methodological' },
            { title: 'It survives amnesia', body: 'Malerstein (1969) interrupted puzzles for healthy controls, hospitalised alcoholics and Korsakoff patients. Even participants with global amnesia resumed — which separates the pull back to the task from explicit memory for it.', tag: 'striking' },
            { title: 'What it does not tell you', body: 'A 67% resumption rate under laboratory conditions is not a prediction that two-thirds of your class will finish the worksheet at home. It is evidence that an unfinished task exerts a pull, not a measure of how strong that pull is against a phone.', tag: 'caution' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'What a teacher should actually do with this',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Use interruption to drive **return**, which is what the surviving evidence supports: end mid-worked-example, leave the last step for tomorrow, stop the story before the resolution.',
            'Leave the unfinished thing physically visible — on the board, in the book, in the shared doc. Resumption needs an opportunity.',
            'Keep the atmosphere low-stakes if you want the pull. The pooled data say the effect lives in relaxed conditions and dies in evaluative ones.',
            'Give pupils the Ovsiankina finding directly. "You will want to finish it" is a usable piece of self-knowledge.',
          ],
          dont: [
            'Claim that a cliffhanger makes pupils remember the content better. The pooled ratio is 0.99.',
            'Interrupt work that is already producing anxiety. In achievement-framed conditions the effect reverses.',
            'Interrupt everything. If nothing is ever finished, there is no contrast and no satisfaction — and Lewin\u2019s own account requires the tension to be dischargeable.',
            'Cite "Zeigarnik, 1927" as settled science. Cite it as a famous finding that a 2025 meta-analysis of 38 publications did not reproduce.',
          ],
        },
        {
          t: 'example',
          title: 'Three uses that the evidence supports',
          lines: [
            { label: 'The unfinished worked example', text: 'Model a problem to the penultimate step and stop. The class leaves holding an open loop and tends to come back to it — and the final step is the one worth them doing anyway.' },
            { label: 'The parked question', text: 'A question nobody can answer goes on the board and stays there for a week. The pull to resume is the mechanism; the standing visibility is the opportunity.' },
            { label: 'The deliberate stop', text: 'Teach pupils to stop a revision session mid-topic rather than at a clean boundary, so that picking it up again is easier. This is Hemingway\u2019s advice about stopping mid-sentence, and it rests on resumption, not recall.' },
          ],
        },
        {
          t: 'callout',
          tone: 'myth',
          title: '"Open loops improve memory"',
          text: 'This is the claim the productivity and marketing literature has built on Zeigarnik, and it is the one the data do not support. The honest version is narrower and still useful: an unfinished task is more likely to be **returned to**. Whether that return then improves memory depends on what the pupil does on returning, which is a question about retrieval practice, not about interruption.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'what actually makes the return worth something' },
            { path: 'teaching/theories/emotion-and-learning', note: 'why the achievement-framed reversal is not surprising' },
            { path: 'teaching/theories/interest-development', note: 'curiosity gaps, and where they really come from' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Zeigarnik, B. (1927). Über das Behalten von erledigten und unerledigten Handlungen. Psychologische Forschung, 9, 1–85.',
    'Ovsiankina, M. (1928). Die Wiederaufnahme unterbrochener Handlungen. Psychologische Forschung, 11, 302–379.',
    'Lewin, K. (1926). Vorsatz, Wille und Bedürfnis. Psychologische Forschung, 7, 330–385.',
    'Ghibellini, R., & Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects. Humanities and Social Sciences Communications. Read in full for this page.',
    'Marrow, A. J. (1938). Goal tensions and recall. Journal of General Psychology.',
    'Atkinson, J. W. (1953). The achievement motive and recall of interrupted and completed tasks. Journal of Experimental Psychology, 46, 381–390.',
    'Van Bergen, A. (1968). Task Interruption. Doctoral dissertation, Universiteit van Amsterdam. North-Holland.',
    'MacLeod, C. M. (2020). Zeigarnik and von Restorff: the memory effects and the stories behind them. Memory & Cognition, 48(6), 1073–1088.',
  ],
  related: [
    'teaching/theories/memory',
    'teaching/theories/motivation',
    'teaching/theories/interest-development',
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/techniques/questioning/starters-plenaries',
  ],
}

export default guide
