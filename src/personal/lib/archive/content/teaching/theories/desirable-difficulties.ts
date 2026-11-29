import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Robert and Elizabeth Bjork drew a distinction that explains a great deal of wasted study: the difference between **performance** (how well you are doing right now) and **learning** (durable, flexible knowledge you will still have later). Conditions that raise performance during practice often lower learning, and conditions that depress performance during practice — desirable difficulties — often raise it.',
  nutshell: [
    '**Performance is not learning.** Fluent practice feels like mastery and often is not.',
    'Spacing, interleaving, retrieval, varying conditions and generating before being told all **slow practice down and improve retention and transfer**.',
    'The difficulties must be **desirable**: within reach. A difficulty the learner cannot overcome is just a difficulty.',
    'Both students and teachers **misjudge these methods**, because the signal they use — how easy it feels — points the wrong way.',
    'Fluency illusions make rereading, massed practice and worked examples alone feel more effective than they are.',
  ],
  sections: [
    {
      id: 'distinction',
      title: 'Performance versus learning',
      blocks: [
        { t: 'p', text: 'In the Bjorks’ experiments a group practising under easy conditions typically outperforms a group under harder conditions during the practice session itself, then does worse on a delayed test a week or a month later. If you measure at the end of the lesson, you draw exactly the wrong conclusion about which method taught better.' },
        {
          t: 'table',
          head: ['Condition', 'Performance in the session', 'Retention a week later', 'Transfer'],
          rows: [
            ['Massed (blocked) practice', 'High', 'Low', 'Low'],
            ['Spaced practice', 'Lower', 'High', 'Higher'],
            ['Blocked by problem type', 'High', 'Low', 'Low'],
            ['Interleaved types', 'Much lower', 'Higher', 'Much higher'],
            ['Rereading', 'Feels high', 'Low', 'Low'],
            ['Retrieval (self-testing)', 'Feels low, errors visible', 'High', 'Higher'],
          ],
          caption: 'The reversal that defines the idea: the column you can see in the lesson disagrees with the columns that matter.',
        },
        { t: 'callout', tone: 'warn', title: 'Why this is hard to act on', text: 'Teachers get immediate feedback on performance and almost none on long-term learning. A lesson that produces confident, correct work feels successful, so the methods that create it are reinforced — even when they teach less.' },
      ],
    },
    {
      id: 'list',
      title: 'The main desirable difficulties',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Spacing', body: 'Spread practice over time instead of massing it. Each return is slower and more effortful, and each one strengthens retention more.' },
            { title: 'Interleaving', body: 'Mix problem types rather than blocking them, so the learner has to choose the method, not just execute it.' },
            { title: 'Retrieval practice', body: 'Pull it out of memory rather than putting it back in. Trying and failing to retrieve, then being shown, still helps.' },
            { title: 'Generation', body: 'Attempt an answer, a definition or a prediction before being told. Even a wrong guess improves later memory of the right answer.' },
            { title: 'Varying the conditions', body: 'Change the room, the format, the examples. Variation makes knowledge less tied to the context it was learned in.' },
            { title: 'Reducing feedback', body: 'Immediate feedback on every attempt can become a crutch. Delayed or summary feedback forces self-monitoring.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The errorful generation finding', text: 'Being asked a question you cannot answer, guessing wrong and then seeing the answer usually beats simply studying the answer — as long as the correction follows. Errors are not just tolerable here; they are part of the mechanism.' },
      ],
    },
    {
      id: 'undesirable',
      title: 'When a difficulty is not desirable',
      blocks: [
        { t: 'p', text: 'A difficulty is desirable when the learner has the knowledge and strategies to overcome it with effort. The same manipulation can help an experienced learner and harm a novice — which is where this idea meets cognitive load theory, and where they are often wrongly set against each other.' },
        {
          t: 'levels',
          caption: 'The same task gets harder and more desirable as expertise grows.',
          items: [
            { name: 'No prior knowledge', body: 'Give worked examples and explicit instruction. Difficulty here is just confusion: there is nothing to retrieve and nothing to generate from.' },
            { name: 'Some knowledge, unreliable', body: 'Retrieval with support (cues, word banks, open book becoming closed book), heavy feedback, spacing within the week.' },
            { name: 'Secure but inflexible', body: 'Interleave types, vary surface features, extend the spacing, delay feedback, ask for generation before teaching.' },
            { name: 'Expert', body: 'Full interleaving, long spacing, transfer tasks in unfamiliar contexts, self-generated questions.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Expertise reversal', text: 'Sweller and Kalyuga’s expertise reversal effect is the same boundary seen from the other side: supports that help novices (full worked examples, detailed guidance) start to hinder experts, whose own knowledge now duplicates the support and wastes working memory on reconciling the two.' },
      ],
    },
    {
      id: 'classroom',
      title: 'Putting it into a scheme of work',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Open each lesson with retrieval of material from last lesson, last week and last term.',
            'Set homework on topics from earlier in the year, not only on today’s lesson.',
            'Build end-of-unit practice as a mixed set rather than a block of one type.',
            'Ask for a prediction or an attempt before the explanation, even for thirty seconds.',
            'Use low-stakes quizzing often enough that being wrong is unremarkable.',
            'Tell students explicitly why the harder method is being used, and show them the delayed-test evidence.',
            'Judge a method by a delayed check, not by how the lesson felt.',
          ],
        },
        {
          t: 'example',
          title: 'Explaining it to a class in sixty seconds',
          lines: [
            { label: 'Set up', text: '“Yesterday’s quiz was hard and many of you got things wrong. Some of you asked why I don’t just go over it again instead.”' },
            { label: 'The idea', text: '“Because rereading makes you feel like you know it. Trying to remember it, and failing, is what makes you actually know it next month.”' },
            { label: 'The evidence', text: '“In studies, the group that reread did better on a test that day. The group that tested themselves did better a week later — and the test that counts is a week later.”' },
            { label: 'The deal', text: '“So the quizzes stay, they stay low stakes, and you will feel worse and score better.”' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Bjork, R. A. & Bjork, E. L. (2011). Making things hard on yourself, but in a good way. In Psychology and the Real World.',
    'Soderstrom, N. C. & Bjork, R. A. (2015). Learning versus performance: an integrative review. Perspectives on Psychological Science, 10(2).',
    'Kalyuga, S., Ayres, P., Chandler, P. & Sweller, J. (2003). The expertise reversal effect. Educational Psychologist, 38(1).',
    'Rohrer, D. & Taylor, K. (2007). The shuffling of mathematics problems improves learning. Instructional Science, 35.',
  ],
  related: ['teaching/techniques/learning-strategies/spaced-practice', 'teaching/techniques/learning-strategies/interleaving', 'teaching/techniques/learning-strategies/retrieval-practice', 'teaching/theories/cognitive-load'],
}

export default guide
