import type { Guide } from '../../../../guide'
import { FORWARD } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'The testing effect everyone knows runs backwards: you test what you learned, and the testing makes it stick. In 2008 Szpunar, McDermott and Roediger reported something stranger. Students tested on lists one to four learned list five about twice as well as students who had not been tested — even though nothing on list five had been tested, and the lists had nothing to do with each other. Retrieving old material made new material easier to take in. The effect runs forwards, and it changes what a quiz is for.',
  nutshell: [
    'Testing old material improves learning of **new** material that follows it, even when the two are unrelated.',
    'The founding study found roughly **double** the recall of the final list, and far fewer intrusions from earlier lists.',
    'Restudying does not produce it. The effect is specific to retrieval.',
    'The best explanations are that testing segregates the lists, resets the quality of encoding, or changes study strategy.',
    'It has a cost: testing before new material improves encoding of whatever comes next, **including misinformation**.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: FORWARD.definition },
        { t: 'p', text: FORWARD.founding },
        {
          t: 'callout',
          tone: 'fact',
          title: 'Why the design matters',
          text:
            'Participants were told the interleaved activities were random, so expectancy cannot easily explain the result. And the restudy group — who saw lists one to four again rather than recalling them — did not get the benefit. Whatever is going on, re-exposure is not enough; the retrieval attempt is.',
        },
        { t: 'p', text: FORWARD.replications },
      ],
    },
    {
      id: 'mechanisms',
      title: 'Three explanations',
      blocks: [
        { t: 'cards', cols: 2, items: FORWARD.accounts.map((a) => ({ title: a.name, body: a.body })) },
        {
          t: 'p',
          text:
            'These are not merely rival stories; they make different predictions about a classroom. If the mechanism is segregation, the quiz should come *between* topics and its content hardly matters. If it is a reset of encoding, the quiz should come when attention has been degraded by a long stretch of study, and short sessions would not need one. If it is strategy change, the quiz should be early enough that learners can still act on what it told them, and the benefit should be largest for learners with poor study habits.',
        },
        {
          t: 'table',
          caption: 'What each account implies for when to put the quiz.',
          head: ['Account', 'Quiz belongs', 'Benefit should be largest for'],
          rows: [
            ['List segregation', 'At every topic boundary', 'Material that is confusable with what preceded it'],
            ['Reset of encoding', 'After a long stretch of continuous input', 'Late material in long sessions'],
            ['Strategy change', 'Early, while there is still material to come', 'Learners who are studying ineffectively'],
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Two findings worth knowing',
      blocks: [
        {
          t: 'callout',
          tone: 'note',
          title: 'Severe brain injury',
          text: FORWARD.clinical,
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The misinformation reversal',
          text: FORWARD.misinformation,
        },
        {
          t: 'p',
          text:
            'The Chan result is the clearest evidence that this is a real, separate effect rather than a restatement of the backward one, because the two make opposite predictions and the forward one won. It is also the clearest statement of the cost. A quiz primes the learner to absorb what comes next. If what comes next is wrong, that is what gets absorbed.',
        },
      ],
    },
    {
      id: 'application',
      title: 'What to do with it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Quiz at the seam, not at the end', body: 'The conventional place for a low-stakes quiz is the end of a topic, where it serves the backward effect. The forward effect says put one at the *start* of the next topic too — on the previous one.' },
            { title: 'Break long inputs with retrieval', body: 'A 50-minute exposition or a long video: two or three short recall tasks inside it. Szpunar et al. (2013) did exactly this with a video lecture and found the benefit.' },
            { title: 'Keep it retrieval, not review', body: 'A recap slide is restudy and did not work in the founding experiment. Closed books, written answers, then the recap.' },
            { title: 'Make sure what follows is correct', body: 'This is the new instruction the effect generates. Because the quiz improves encoding of the next thing indiscriminately, the next thing should not be a half-explained first draft.' },
            { title: 'Expect fewer confusions, not only more recall', body: 'The founding study\u2019s second finding was a large drop in prior-list intrusions. In a classroom that shows up as pupils mixing up this week\u2019s topic with last week\u2019s less often.' },
          ],
        },
        {
          t: 'example',
          title: 'A double period restructured',
          lines: [
            { label: 'Before', text: 'Fifty minutes of new content on the circulatory system, ten-minute quiz at the end. One retrieval event, after everything.' },
            { label: 'After', text: 'Five-minute closed-book recall on last week\u2019s gas exchange. Twenty minutes new content. Five-minute recall on what has just been covered. Twenty-five minutes new content. Five-minute recall.' },
            { label: 'Backward effect', text: 'Gas exchange and both halves of the circulatory content are now retrieved rather than merely met.' },
            { label: 'Forward effect', text: 'The opening recall should improve the encoding of the first twenty minutes; the mid-lesson recall should improve the encoding of the last twenty-five.' },
            { label: 'Cost', text: 'Fifteen minutes of content time. Whether that trade is worth it is a judgement the research does not make for you.' },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Put a retrieval task **before** new material as a matter of routine, not only after it.',
            'Use the previous topic as the content, so the quiz serves both directions at once.',
            'Keep the interval short and the stakes zero.',
            'Segment long inputs — video especially, where the evidence is most directly applicable.',
          ],
          dont: [
            'Do not substitute a recap for a retrieval attempt. The restudy condition did not show the effect.',
            'Do not follow a quiz with material you have not checked. The misinformation result is about exactly this.',
            'Do not expect the effect to be large in a classroom. The applied evidence is one video-lecture study.',
            'Do not use it as a reason for high-stakes frequent testing. The lab studies are all low-stakes and unscored.',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...FORWARD.caveats] },
        {
          t: 'p',
          text:
            'There is also a measurement worry worth naming. In the list paradigm the benefit is measured on the final list only, and the non-tested groups have spent the interlist intervals on maths problems or restudy. Some of the difference may be about how tired, how engaged or how oriented to the task the groups are by list five rather than about encoding quality per se. The response to this in the literature is the latency and EEG evidence, which is harder to explain by motivation — but those are mechanism studies, not classroom ones.',
        },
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
            'A quiz at the start of a lesson is not just revision of the last lesson — it makes this lesson land better. Which also means: make sure this lesson is right before you prime them for it.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/learning-strategies/retrieval-practice', note: 'The backward effect' },
            { path: 'teaching/techniques/learning-strategies/pre-testing', note: 'Testing before learning the same material' },
            { path: 'teaching/techniques/learning-strategies/interpolated-testing', note: 'Breaking a long input with questions' },
            { path: 'teaching/assessment/formative-summative', note: 'Where low-stakes quizzing sits' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Past\u00f6tter, B., & B\u00e4uml, K.-H. T. (2014). Retrieval practice enhances new learning: the forward effect of testing. Frontiers in Psychology, 5:286. — read in full; the source of every claim above.',
    'Szpunar, K. K., McDermott, K. B., & Roediger, H. L. (2008). Testing during study insulates against the buildup of proactive interference. JEP:LMC, 34, 1392-1399. — as reported in the review.',
    'Chan, J. C. K., Thomas, A. K., & Bulevich, J. B. (2009). Recalling a witnessed event increases eyewitness suggestibility. Psychological Science, 20, 66-73. — as reported in the review.',
    'Szpunar, K. K., Khan, N. Y., & Schacter, D. L. (2013). Interpolated memory tests reduce mind wandering and improve learning of online lectures. PNAS, 110, 6313-6317. — as reported in the review.',
  ],
  related: [
    'teaching/techniques/learning-strategies/retrieval-practice',
    'teaching/techniques/learning-strategies/pre-testing',
    'teaching/techniques/learning-strategies/interpolated-testing',
    'teaching/theories/memory',
  ],
}

export default guide
