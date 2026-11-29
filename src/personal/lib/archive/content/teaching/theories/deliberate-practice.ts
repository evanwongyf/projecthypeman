import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Ericsson’s research on expertise replaced the idea of talent with a description of a particular kind of work: practice designed by someone who knows what good looks like, aimed at a specific weakness, with immediate feedback and immediate correction, repeated past the point of comfort. It is also the most misquoted idea in education, usually as a rule about ten thousand hours.',
  nutshell: [
    'Deliberate practice is **not experience, not repetition and not play**: it is effortful work at the edge of current ability.',
    'Four requirements: a **specific sub-skill**, a **well-defined goal**, **immediate feedback**, and **repetition with correction**.',
    'It needs a **field with established methods and a teacher who knows them** — which is why it transfers well to music, chess and surgery and awkwardly to open domains.',
    '**Ten thousand hours was never a rule**: it was the average of a sample of violinists, with enormous variation.',
    'Meta-analyses find practice explains a **substantial but partial** share of performance differences: a lot in games and music, much less in professions and education.',
  ],
  sections: [
    {
      id: 'features',
      title: 'What makes practice deliberate',
      blocks: [
        {
          t: 'table',
          head: ['Ordinary practice', 'Deliberate practice'],
          rows: [
            ['Play the whole piece through', 'Play the four bars you keep rushing, slowly, twenty times, with a metronome'],
            ['Do twenty mixed questions', 'Do eight questions on the one step you lose marks on, checking after each'],
            ['Write another essay', 'Write six opening paragraphs against the same question, graded against a checklist'],
            ['Read the chapter again', 'Close the book and reconstruct the argument, then check what you missed'],
            ['Comfortable, enjoyable, automatic', 'Effortful, usually not enjoyable, highly focused, time limited'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The diagnostic question', text: 'Ask a student: what exactly are you trying to get better at in the next twenty minutes, and how will you know whether it worked? If there is no answer, the session is experience, not practice.' },
      ],
    },
    {
      id: 'mechanism',
      title: 'Mental representations: what actually improves',
      blocks: [
        { t: 'p', text: 'Ericsson argued the thing that grows is not generic memory or speed but domain-specific mental representations: the chess master’s stored patterns, the doctor’s illness scripts, the writer’s sense of a sentence that is not yet right. These representations let an expert perceive more in the same situation, which is why expertise looks like intuition from outside.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Chunking', body: 'Chase and Simon: masters recall real board positions far better than novices, and random positions no better. The advantage is in stored patterns, not memory capacity.' },
            { title: 'Perception', body: 'Experts see the relevant features first. Novices see surface detail. This is why worked examples with commentary help: they point at what to see.' },
            { title: 'Self-monitoring', body: 'Better representations give better feedback from within: the expert hears that the note is wrong without being told.' },
            { title: 'Why feedback is essential', body: 'Until internal monitoring develops, the feedback has to come from outside, immediately, or errors are practised in.' },
          ],
        },
      ],
    },
    {
      id: 'school',
      title: 'What a teacher can take from it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Decompose the skill', body: 'Essay writing is not one skill. Thesis statement, topic sentence, evidence selection, integrating a quotation, counter-argument: each can be practised separately.' },
            { title: '2. Diagnose the limiting sub-skill', body: 'Mark a set of work for one thing and find the common break point. Practising what is already secure is comfortable and useless.' },
            { title: '3. Design a tight loop', body: 'Short attempt, immediate model or criteria, immediate second attempt. The second attempt is the part usually missing.' },
            { title: '4. Keep sessions short and spaced', body: 'Twenty focused minutes beats ninety unfocused. Deliberate practice cannot be sustained for long.' },
            { title: '5. Return to the whole', body: 'Isolated sub-skills must be reassembled, or students become good at exercises and no better at the task.' },
          ],
        },
        {
          t: 'example',
          title: 'A deliberate-practice loop for quotation integration',
          lines: [
            { label: 'Goal', text: '“Embed a quotation inside your own sentence without breaking the grammar.”' },
            { label: 'Model', text: 'Two examples on the board, one clumsy and one fluent, with the difference named.' },
            { label: 'Attempt 1', text: 'Students write one sentence using a given quotation. Three minutes.' },
            { label: 'Feedback', text: 'Checklist of four criteria; swap with a partner; teacher shows two from the room under the visualiser.' },
            { label: 'Attempt 2', text: 'Rewrite the same sentence, then write a second with a different quotation.' },
            { label: 'Next lesson', text: 'Same skill, new text, no model given. Spaced return is what makes it stick.' },
          ],
        },
      ],
    },
    {
      id: 'limits',
      title: 'The limits and the arguments',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'The ten-thousand-hour number', body: 'Popularised by Gladwell from Ericsson’s violin study, where it was the group average at age twenty. Individuals varied widely, and Ericsson objected to the rule.' },
            { title: 'How much does practice explain?', body: 'Macnamara’s meta-analyses report practice accounting for a large share of variance in games, a moderate share in music and sport, and little in professions and education — contested by Ericsson on methodological grounds.' },
            { title: 'Kind and wicked domains', body: 'Deliberate practice fits domains with stable rules and immediate feedback. In domains where feedback is slow, noisy or absent, experience does not reliably create expertise.' },
            { title: 'Range', body: 'Epstein’s counter-case: early sampling across activities often beats early specialisation, especially in less rule-bound fields.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Do not tell students it is only hours', text: 'The honest message is that focused, well-designed, well-coached practice is the controllable part, and that it is far more powerful than unfocused time — not that anyone can reach any level with enough hours.' },
      ],
    },
  ],
  sources: [
    'Ericsson, K. A., Krampe, R. T. & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3).',
    'Ericsson, K. A. & Pool, R. (2016). Peak. Houghton Mifflin Harcourt.',
    'Macnamara, B. N., Hambrick, D. Z. & Oswald, F. L. (2014). Deliberate practice and performance. Psychological Science, 25(8).',
    'Chase, W. G. & Simon, H. A. (1973). Perception in chess. Cognitive Psychology, 4.',
  ],
  related: ['teaching/techniques/instruction/worked-examples', 'teaching/assessment/feedback', 'teaching/taxonomies/dreyfus', 'teaching/theories/desirable-difficulties'],
}

export default guide
