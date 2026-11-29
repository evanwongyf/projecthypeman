import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Executive function is the set of processes that let a person hold a goal in mind and act on it rather than on whatever is in front of them. It develops slowly through childhood and adolescence, it varies enormously between children of the same age, and a great deal of what schools call disorganisation, laziness or defiance is an executive function profile meeting an environment that assumes a different one.',
  nutshell: [
    'Three core components: **working memory**, **inhibitory control**, **cognitive flexibility**; higher functions — planning, organisation, self-monitoring — are built from them.',
    'Development runs into the **mid-twenties**, with the biggest classroom-relevant growth in primary and early adolescence.',
    'EF predicts attainment **independently of IQ**, and is strongly affected by stress, poverty, sleep and hunger.',
    'Direct “brain training” of EF has **weak transfer**; what works is **structuring the environment and teaching the strategy inside the task**.',
    'The practical move is to **externalise** the function: checklists, visible time, chunked tasks, and routines that remove the need for self-regulation.',
  ],
  sections: [
    {
      id: 'components',
      title: 'What is actually being measured',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Working memory', body: 'Holding and manipulating information. In class: following multi-step instructions, mental arithmetic, keeping the argument in mind while writing a sentence.' },
            { title: 'Inhibitory control', body: 'Suppressing a prepotent response. In class: not calling out, not writing the first answer that occurs, ignoring the conversation behind you.' },
            { title: 'Cognitive flexibility', body: 'Switching rules or perspectives. In class: changing method when the first fails, moving between tasks, taking a correction without derailing.' },
            { title: 'Planning and organisation', body: 'Sequencing steps, estimating time, having the right equipment. The most visible in school and the most often moralised about.' },
            { title: 'Task initiation', body: 'Starting. A distinct and common difficulty, routinely misread as refusal.' },
            { title: 'Self-monitoring', body: 'Noticing that it is going wrong. Weak monitoring looks like carelessness and is not the same thing.' },
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The reframe that changes practice', text: 'Ask “which executive function does this task demand, and does this student have it yet?” A five-part instruction given once demands working memory; a long unstructured essay demands planning; a timed test demands inhibition. The demand can be lowered without lowering the learning.' },
      ],
    },
    {
      id: 'development',
      title: 'Development and variation',
      blocks: [
        {
          t: 'levels',
          caption: 'Approximate, with very wide individual variation. The spread at any age is larger than the average change between adjacent ages.',
          items: [
            { name: 'Early years', body: 'Rapid growth in inhibition and working memory. Supports: routines, short instructions, visual cues, adult co-regulation.' },
            { name: 'Primary', body: 'Capacity for multi-step tasks grows; organisation still largely external. Supports: checklists, equipment routines, modelled planning.' },
            { name: 'Early adolescence', body: 'Demands jump sharply — several teachers, homework from all of them, lockers, deadlines — at precisely the point where reward sensitivity rises faster than control.' },
            { name: 'Late adolescence and beyond', body: 'Continued refinement into the twenties, especially in planning and in regulation under emotional load.' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Poverty and chronic stress', body: 'Well-documented associations with lower EF performance, mediated by stress, sleep, noise and unpredictability. A reason to build structure in rather than to assume it.' },
            { title: 'ADHD', body: 'Characterised partly by EF differences, but EF difficulties are far more common than diagnoses and occur across other profiles too.' },
            { title: 'Language and EF', body: 'Inner speech supports self-regulation, so children with language difficulties frequently have EF difficulties as well.' },
            { title: 'State matters', body: 'Tiredness, hunger, anxiety and illness all reduce available EF. The same child is a different student at 9am and at 3pm on a Friday.' },
          ],
        },
      ],
    },
    {
      id: 'support',
      title: 'Externalising the function',
      blocks: [
        {
          t: 'table',
          head: ['Difficulty', 'What it looks like', 'Environmental fix', 'Taught strategy'],
          rows: [
            ['Working memory', 'Forgets the instruction halfway', 'Write it on the board; one step at a time', 'Repeat it back; jot the steps first'],
            ['Task initiation', 'Sits for ten minutes', 'Give the first line; a two-minute start goal', '“Start anywhere” rule; a fixed opening ritual'],
            ['Planning', 'Essay with no structure', 'A planning frame; a worked plan', 'Plan on a template, then self-check against it'],
            ['Time estimation', 'Runs out of time every test', 'Visible timer; marks-per-minute written on the paper', 'Estimate then compare; practise with a watch'],
            ['Organisation', 'No equipment, lost sheets', 'Spare kit, one folder, a printed checklist on the inside cover', 'Weekly bag check with an adult, then alone'],
            ['Self-monitoring', 'Does not notice errors', 'A short check list on the desk', 'Specific checks for the usual error, not “check your work”'],
            ['Flexibility', 'Stuck on a method that fails', 'Two methods modelled side by side', '“If stuck for two minutes, switch to …”'],
          ],
        },
        { t: 'callout', tone: 'warn', title: 'What does not work', text: 'Commercial working-memory training produces gains on the trained task and little else; meta-analyses consistently find no far transfer to attainment. Telling a student to be more organised, and sanctioning them when they are not, trains nothing at all.' },
      ],
    },
    {
      id: 'fading',
      title: 'From external to internal',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Provide the structure fully', body: 'Checklist, timer, frame, prompt. Let the student succeed with the support in place, repeatedly.' },
            { title: '2. Make the structure explicit', body: 'Name what it is doing: “this list is holding the steps so your head does not have to”.' },
            { title: '3. Transfer ownership', body: 'The student writes the checklist, sets the timer, chooses the frame.' },
            { title: '4. Fade', body: 'Shorter prompts, then a reminder to use their own, then nothing. Keep the tool available: adults with strong EF use lists too.' },
            { title: '5. Expect regression under load', body: 'New school, exam season, upheaval at home. Reinstate the support without treating it as failure.' },
          ],
        },
        { t: 'quote', text: 'If a child cannot hold five steps in mind, the answer is not to ask them to try harder to hold five steps in mind.', by: 'The organising principle' },
      ],
    },
  ],
  sources: [
    'Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64.',
    'Miyake, A. et al. (2000). The unity and diversity of executive functions. Cognitive Psychology, 41(1).',
    'Melby-Lervåg, M., Redick, T. S. & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence. Perspectives on Psychological Science.',
    'Gathercole, S. E. & Alloway, T. P. (2008). Working Memory and Learning: A Practical Guide for Teachers.',
  ],
  related: ['teaching/special-education/strategies/executive-function', 'teaching/special-education/needs/adhd', 'teaching/theories/self-regulated-learning', 'teaching/theories/cognitive-load'],
}

export default guide
