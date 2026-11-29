import type { Guide } from '../../../../guide'

const guide: Guide = {
  intro:
    'Palincsar and Brown’s reciprocal teaching is one of the few comprehension interventions with large, replicated effects, and one of the most widely misused. It is a structured dialogue about a text in which four strategies are modelled by the teacher and then handed, one at a time, to students who lead the discussion themselves. The handover is the method; without it, it becomes a worksheet with four boxes.',
  nutshell: [
    'Four strategies: **predicting, questioning, clarifying, summarising**, used together on a shared text.',
    'The distinctive feature is **the gradual transfer of the dialogue leader role** from teacher to student.',
    'Early studies reported very large gains for weak comprehenders; later meta-analyses report **moderate but reliable** effects.',
    'It works because it makes **comprehension monitoring visible and social**: students hear what noticing confusion sounds like.',
    'The failure mode is the **four-box worksheet** with no dialogue, no modelling and no handover.',
  ],
  sections: [
    {
      id: 'strategies',
      title: 'The four strategies, and why those four',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Predicting', body: 'Activates prior knowledge and sets a purpose. “From the heading and the first line, what do you expect?” Also creates the expectation violation that makes reading attentive.' },
            { title: 'Questioning', body: 'Students generate the questions, which forces identification of what matters. Asking a good question about a paragraph is harder than answering one.' },
            { title: 'Clarifying', body: 'The monitoring strategy: noticing a word, reference or sentence that did not make sense, and doing something about it. The strategy weak readers most lack.' },
            { title: 'Summarising', body: 'Requires deciding what is important and what can be dropped — the hardest of the four, and the best test of comprehension.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why a bundle rather than one at a time', text: 'Each strategy supports a different part of comprehension, and together they approximate what a skilled reader does continuously. The research on strategy instruction generally finds that a small bundle used flexibly beats a long list taught separately.' },
      ],
    },
    {
      id: 'handover',
      title: 'The handover, which is the actual intervention',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Teacher models all four, thinking aloud', body: 'Several sessions. The students watch what it sounds like to be confused and to resolve it.' },
            { title: '2. Teacher leads, students contribute', body: 'The teacher runs the dialogue and invites students into each strategy in turn.' },
            { title: '3. Students lead one strategy each', body: 'Roles distributed: one predictor, one questioner, one clarifier, one summariser. The teacher prompts from outside the circle.' },
            { title: '4. A student leads the whole dialogue', body: 'The teacher is present and silent except where the group stalls.' },
            { title: '5. Groups run independently', body: 'The teacher circulates between groups. Typically reached after six to ten sessions, not after one lesson.' },
          ],
        },
        {
          t: 'example',
          title: 'What a dialogue sounds like at stage 3',
          lines: [
            { label: 'Predictor', text: '“It says ‘the colony collapsed’. I think the next part will say why — maybe disease.”' },
            { label: 'Group reads a paragraph', text: '' },
            { label: 'Clarifier', text: '“I don’t know what ‘forage’ means. From the sentence it sounds like going out to find food.”' },
            { label: 'Questioner', text: '“My question is: why did the bees not come back? The text says the hive was empty but the honey was still there.”' },
            { label: 'Summariser', text: '“So: whole colonies disappeared, the food was left behind, and nobody is sure why.”' },
            { label: 'Teacher', text: '“Good question from Priya — it is the one the scientists asked too. Predict the next section from it.”' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      title: 'Evidence and conditions',
      blocks: [
        {
          t: 'table',
          head: ['Finding', 'Detail'],
          rows: [
            ['Original studies', 'Palincsar and Brown reported large gains for students with adequate decoding and poor comprehension'],
            ['Later syntheses', 'Moderate average effects; larger for struggling comprehenders and for standardised measures over researcher-designed ones'],
            ['Required precondition', 'Decoding must be adequate: reciprocal teaching does not help a child who cannot read the words'],
            ['Dosage', 'Fifteen to twenty sessions is typical in the successful studies; a few lessons produce little'],
            ['Group size', 'Four to six; larger groups reduce turns per student sharply'],
            ['Text', 'Must be challenging enough to need the strategies, and within reach of decoding'],
            ['Teacher skill', 'The main variable: the quality of modelling and of the prompts during handover'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Strategies plateau', text: 'Comprehension strategy instruction produces gains quickly and then stops paying. Once students have the four strategies, the remaining limits on comprehension are vocabulary and background knowledge, which no dialogue structure can substitute for.' },
      ],
    },
    {
      id: 'adapting',
      title: 'Adapting it across subjects',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Science', body: 'Clarifying is the key strategy for dense technical text; add “visualise” as a fifth for process descriptions.' },
            { title: 'History', body: 'Add “who wrote this and why” to clarifying; prediction works well with sources.' },
            { title: 'Mathematics', body: 'Applied to word problems: predict what is being asked, clarify unfamiliar phrasing, question what is given, summarise the problem in one sentence.' },
            { title: 'Primary', body: 'Use pictures of each role, keep groups to four, and keep the teacher close for longer.' },
            { title: 'Language learners', body: 'Clarifying becomes the dominant strategy, and the dialogue itself provides the oral language practice.' },
            { title: 'What not to do', body: 'Do not turn it into individual written work with four headings. The talk is the mechanism.' },
          ],
        },
        { t: 'quote', text: 'The point is not that students use four strategies. It is that they hear, and then produce, the inner voice of a reader who notices when they have stopped understanding.', by: 'What the method is really teaching' },
      ],
    },
  ],
  sources: [
    'Palincsar, A. S. & Brown, A. L. (1984). Reciprocal teaching of comprehension-fostering and comprehension-monitoring activities. Cognition and Instruction.',
    'Rosenshine, B. & Meister, C. (1994). Reciprocal teaching: a review of the research. Review of Educational Research.',
    'Education Endowment Foundation. Reading comprehension strategies, Teaching and Learning Toolkit.',
    'Oakhill, J., Cain, K. & Elbro, C. (2014). Understanding and Teaching Reading Comprehension.',
  ],
  related: ['teaching/subjects/reading', 'teaching/theories/cognitive-apprenticeship', 'teaching/taxonomies/talk-types', 'teaching/techniques/learning-strategies/metacognition'],
}

export default guide
