import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'When a student cannot yet do something, an adult helps. The question is how much, and how the help is removed. The prompt hierarchy, from applied behaviour analysis and widely used in special education, orders the kinds of help from most to least intrusive, so that support can be planned, recorded and faded instead of becoming permanent.',
  nutshell: [
    'The hierarchy: **full physical → partial physical → modelling → gestural → verbal → visual → independent**.',
    '**Least-to-most** prompting builds independence; **most-to-least** (errorless) prevents failure and is better for new or risky skills.',
    '**Prompt dependency** is the main risk: a student who waits for the cue has learned to be prompted, not to perform.',
    'Fade on a plan, with **time delay** as the main tool, and record the prompt level every session.',
    'Beyond special education, the same hierarchy describes what good scaffolding and good questioning do.',
  ],
  sections: [
    {
      id: 'hierarchy',
      title: 'The levels',
      blocks: [
        {
          t: 'levels',
          caption: 'Most intrusive at the top. The goal is always to be lower down than last week.',
          items: [
            { name: 'Full physical', body: 'Hand over hand throughout. Used only for a brand-new motor skill, with consent and dignity considerations, and faded fast.' },
            { name: 'Partial physical', body: 'A touch at the elbow or wrist to start the movement.' },
            { name: 'Modelling', body: 'The adult demonstrates and the student copies, immediately.' },
            { name: 'Gestural', body: 'Pointing, tapping the page, a look towards the equipment.' },
            { name: 'Verbal, direct', body: '“Pick up the pen and write the date.”' },
            { name: 'Verbal, indirect', body: '“What is the next step?” or “What do we do first?”' },
            { name: 'Visual', body: 'A checklist, a visual sequence, a worked example on the desk. Durable and the easiest to leave in place for independence.' },
            { name: 'Natural cue only', body: 'The situation itself prompts the behaviour. The destination.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Visual prompts are special', text: 'They are less intrusive than an adult, they do not require an adult to be present, and the student can control them. Where a permanent prompt is acceptable — a checklist, a times table, a sequence card — a visual one preserves independence in a way an adult standing nearby does not.' },
      ],
    },
    {
      id: 'directions',
      title: 'Least-to-most or most-to-least?',
      blocks: [
        {
          t: 'table',
          head: ['', 'Least-to-most', 'Most-to-least (errorless)'],
          rows: [
            ['Procedure', 'Give the chance to respond, then add prompts one level at a time until success', 'Start with the prompt that guarantees success, then reduce'],
            ['Best for', 'Skills partly acquired; building independence; older students', 'New skills, dangerous skills, students with a history of failure or high frustration'],
            ['Risk', 'Repeated failure and frustration before help arrives', 'Prompt dependency if fading is not planned'],
            ['Error rate', 'Higher', 'Near zero by design'],
            ['Pace', 'Slower per trial', 'Faster acquisition, slower independence if faded carelessly'],
          ],
        },
        {
          t: 'steps',
          items: [
            { title: 'Time delay: the main fading tool', body: 'Begin with a zero-second delay — prompt immediately. Then wait two seconds before prompting, then four, then six. The student starts to respond in the gap, and the prompt is no longer needed.' },
            { title: 'Record the level each time', body: 'A simple log: date, task, prompt level used. Progress is a drop in prompt level, which is invisible without a record.' },
            { title: 'Plan the end', body: 'State at the outset what independence will look like and roughly when. Supports without an exit date become permanent by default.' },
            { title: 'Watch for the waiting look', body: 'A student who completes a step then looks up at the adult before the next is prompt dependent. Increase the delay and reduce proximity.' },
          ],
        },
      ],
    },
    {
      id: 'adults',
      title: 'The teaching assistant problem',
      blocks: [
        { t: 'p', text: 'Research on teaching assistants, notably the DISS project in England, found that pupils receiving the most support from teaching assistants often made less progress than similar pupils who did not — not because the adults were unhelpful, but because support substituted for teaching, reduced interaction with the teacher and removed opportunities for independent work. The prompt hierarchy is the practical antidote: it names what the adult should be doing and in which direction it should be moving.' },
        {
          t: 'dodont',
          do: [
            'Give the student thinking time before the adult speaks — count to ten.',
            'Prompt from behind or beside, not from directly in front.',
            'Move the adult away after the prompt rather than hovering.',
            'Train support staff in the hierarchy and in time delay; it is specific, learnable and quick.',
            'Rotate adults so one student is not tied to one person.',
          ],
          dont: [
            'Complete the task, or the sentence, for the student.',
            'Sit beside the same child every lesson all year.',
            'Prompt before the student has attempted anything.',
            'Treat a prompted success as evidence of mastery in your assessment records.',
          ],
        },
      ],
    },
    {
      id: 'mainstream',
      title: 'The same idea in ordinary teaching',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Questioning', body: 'The classic probing sequence — ask, wait, rephrase, cue, prompt, give — is a prompt hierarchy under another name.' },
            { title: 'Scaffolded writing', body: 'Full model, then a partial frame, then a word bank, then a checklist, then nothing. Each stage a planned step down.' },
            { title: 'Worked examples', body: 'Complete example, then faded examples with steps removed, then independent problems. Most-to-least, in cognitive load language.' },
            { title: 'Reading support', body: 'Echo reading, then paired reading, then silent reading with check-ins.' },
            { title: 'Behaviour', body: 'Pre-correct, gestural reminder, quiet verbal, explicit instruction — the escalation ladder is a prompt hierarchy too.' },
            { title: 'The common error', body: 'In every case, teachers are good at providing the support and much weaker at removing it. Fading has to be timetabled.' },
          ],
        },
        { t: 'quote', text: 'Every prompt is a debt. Plan how it will be repaid.', by: 'The working rule' },
      ],
    },
  ],
  sources: [
    'MacDuff, G. S., Krantz, P. J. & McClannahan, L. E. (2001). Prompts and prompt-fading strategies for people with autism.',
    'Blatchford, P., Russell, A. & Webster, R. (2012). Reassessing the Impact of Teaching Assistants (the DISS project).',
    'Education Endowment Foundation (2021). Making best use of teaching assistants: guidance report.',
    'Cooper, J. O., Heron, T. E. & Heward, W. L. (2020). Applied Behavior Analysis, 3rd edition.',
  ],
  related: ['teaching/differentiation/scaffolding', 'teaching/special-education/foundations/co-teaching', 'teaching/special-education/needs/intellectual', 'teaching/taxonomies/instructional-hierarchy'],
}

export default guide
