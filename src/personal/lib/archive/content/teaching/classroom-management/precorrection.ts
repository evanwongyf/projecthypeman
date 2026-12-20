import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'When a pupil makes the same mathematical error every week, no competent teacher responds by marking it wrong every week. They reteach it before the next attempt. Colvin, Sugai and Patching\u2019s argument is that behaviour deserves the same treatment and almost never gets it: a predictable behaviour problem is met with a correction, after the fact, every time, for a year. Precorrection is that academic logic applied to behaviour — identify the context that reliably produces the problem, and intervene in the context before it runs.',
  nutshell: [
    'Three premises: problem behaviours are **learned**; appropriate behaviour **needs to be taught**; the emphasis belongs on **instructional** procedures.',
    'Correction is a consequence after the event. Precorrection is an **antecedent manipulation** before it.',
    'Seven steps: identify the context · specify the expected behaviour · modify the context · rehearse · reinforce strongly · prompt · monitor.',
    'The unit of analysis is the **context**, not the pupil. "The corridor after PE", not "Dominic".',
    'Rehearsal is the step that makes it instruction rather than a reminder, and it is the step most often skipped.',
    'Colvin et al. (1993) is a **conceptual and demonstration article**. It reports no effect size and no experiment.',
    'Lane and colleagues (2015) later revised it into an eight-step procedure.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'Classroom management as instruction',
      blocks: [
        {
          t: 'quote',
          text: 'Correction procedures … only address problem behavior after it has occurred and may exacerbate the problem. … precorrection procedures are antecedent manipulations designed to prevent the occurrence of predictable inappropriate behavior and facilitate the occurrence of more appropriate replacement behavior.',
          by: 'Colvin, Sugai & Patching (1993), Intervention in School and Clinic 28(3)',
        },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Problem behaviours are learned', body: 'Which means they can be taught differently, by the same principles that govern the teaching of anything else.', tag: 'premise 1' },
            { title: 'Appropriate behaviour needs teaching', body: 'Not assumed, not merely required. Taught — which means specified, modelled, rehearsed and reinforced.', tag: 'premise 2' },
            { title: 'Use instructional procedures', body: 'Teachers already possess the skills. The argument is not that they need new ones, but that they should apply the ones they have to behaviour.', tag: 'premise 3' },
          ],
        },
        {
          t: 'table',
          caption: 'The parallel the paper is built on.',
          head: ['', 'Academic error', 'Behaviour problem'],
          rows: [
            ['Reactive', 'Mark it wrong; "model, lead, test" after the error', 'Reprimand; consequence after the incident'],
            ['Proactive', 'Pre-teach the words with that sound before the passage is read', 'Rehearse the expected behaviour before the context arrives'],
            ['When to escalate', 'Chronic, fundamental errors need more intensive teaching', 'Chronic, predictable behaviour needs a full precorrection plan'],
            ['What the teacher manipulates', 'Antecedents and consequences, weighted to antecedents', 'Antecedents and consequences, weighted to antecedents'],
          ],
        },
      ],
    },
    {
      id: 'the-seven-steps',
      title: 'The seven steps',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Identify the context and the predictable problem behaviour', body: 'Name the situation that reliably sets the behaviour off. Not the pupil — the context: the corridor after PE, the first two minutes of the practical, the moment the worksheet lands. If you cannot predict it, this is not the technique you need; you need a function assessment first.' },
            { title: '2. Specify the expected behaviour', body: 'Exactly what you want instead, in observable terms. "Be sensible" is not a specification. "Walk in, bag under the desk, pen out, read the board" is.' },
            { title: '3. Systematically modify the context', body: 'Change something about the situation before it runs. The seating, the order of the activity, the entry route, who holds the equipment, how the worksheet is distributed. This step is where most of the leverage is and where teachers reach for a reminder instead.' },
            { title: '4. Conduct behaviour rehearsals', body: 'Practise the expected behaviour before the context arrives. Not describe it — do it. This is what makes the procedure instruction rather than a warning, and it is the step that gets dropped first.' },
            { title: '5. Provide strong reinforcement for the expected behaviour', body: 'Strong, and frequent at the beginning, because it is competing with the reinforcement history that maintains the behaviour you are replacing. Thin it over time; do not thin it on day two.' },
            { title: '6. Prompt the expected behaviour', body: 'Rehearsal happened outside the context; the conditioned behaviour lives inside it. A signal at the threshold — a word, a gesture, a card — carries the rehearsal across. Without it, the pupil enters the room and the old behaviour fires.' },
            { title: '7. Monitor the plan', body: 'At minimum a checklist of what the teacher does at each of the seven steps, plus a measure of the behaviour. The checklist is as important as the behaviour count, because the usual reason a plan fails is that steps 3 and 4 stopped happening.' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The two steps that carry the technique',
          text: '**Modify the context** and **rehearse**. A precorrection plan that consists of a reminder at the door and a sticker is steps 6 and 5 with the instruction removed — which is to say, it is a prompt, and prompts without rehearsal fade in a fortnight. If you only have energy for two steps, make them 3 and 4.',
        },
      ],
    },
    {
      id: 'worked',
      title: 'A worked plan',
      blocks: [
        {
          t: 'example',
          title: 'Entry after break, Year 8',
          lines: [
            { label: '1. Context', text: 'The first ninety seconds after break on Tuesdays and Thursdays, when the class arrives straight from the yard. Predictable: loud entry, three or four pupils not seated at two minutes, two usually in a dispute carried in from outside.' },
            { label: '2. Expected behaviour', text: 'Enter without talking, bag down, equipment out, start the five questions on the board. Written up, four clauses, all observable.' },
            { label: '3. Modify the context', text: 'Stand at the door rather than at the front. The five questions are on the board before the bell, not after it. Two of the pupils involved in the recurring dispute are seated on opposite sides of the room, decided in advance rather than on the day.' },
            { label: '4. Rehearse', text: 'On Monday, at the end of a calm lesson, the class practises the entry — out of the room, back in, bags down, first question started. Ninety seconds. Done twice.' },
            { label: '5. Reinforce', text: 'For the first fortnight, specific acknowledgement of the entry within the first minute, every lesson, named behaviour: "Everybody was into question one inside a minute. That\u2019s what I wanted."' },
            { label: '6. Prompt', text: 'At the door, to each pupil: "Bags down, question one." Four words, before they are over the threshold.' },
            { label: '7. Monitor', text: 'A tally of how many pupils are working at the two-minute mark, every Tuesday and Thursday for a month — plus a note to yourself each lesson of whether you actually did steps 3 and 6.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Can I name the context precisely enough that a colleague could predict the behaviour from my description?',
            'Is the expected behaviour observable by someone who does not know the class?',
            'What exactly have I changed about the situation? If nothing, I have not done step 3.',
            'When did the rehearsal happen, and how long ago?',
            'Is the reinforcement strong enough to compete with whatever is currently maintaining the behaviour?',
            'Is there a prompt at the threshold, inside the context?',
            'Am I monitoring my own fidelity as well as the pupils\u2019 behaviour?',
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'What the paper does and does not establish',
      blocks: [
        {
          t: 'callout',
          tone: 'warn',
          title: 'This is a demonstration article, not a trial',
          text: 'Colvin, Sugai and Patching (1993) sets out a model and illustrates it with worked classroom vignettes — Dominic entering noisily after recess, Hilda making the same borrowing error. It reports **no experiment and no effect size**. The case for precorrection rests on the general antecedent-manipulation literature in applied behaviour analysis and on a subsequent implementation literature, not on this paper\u2019s own data. That is a weaker evidential position than the Good Behavior Game\u2019s, and this page will not pretend otherwise.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            {
              title: 'The paper\u2019s own negative example',
              body: 'In the Dominic vignette the teacher persists with correction: "The continued use of correction procedures did not lead to the occurrence of appropriate behavior. The opposite occurred. Dominic\u2019s behaviors escalated, and an office referral resulted." It is an illustration, not evidence, but it names the failure mode precisely.',
              tag: 'what it shows well',
            },
            {
              title: 'It needs predictability',
              body: 'The whole technique rests on being able to say when the behaviour will happen. Behaviour that is genuinely unpredictable, or that is driven by something outside the classroom, is not a precorrection problem — it is a function-assessment problem, and precorrection comes after that, if at all.',
              tag: 'scope',
            },
            {
              title: 'Fidelity decays in a known order',
              body: 'The context modification and the rehearsal go first, because they cost the most and are least visible. What remains is a prompt and a reward, at which point the plan is no longer the plan. This is why step 7 asks you to monitor your own steps and not only the pupil\u2019s behaviour.',
              tag: 'implementation',
            },
            {
              title: 'The model has been revised',
              body: 'Lane and colleagues (2015) modified the steps to reflect current standards, producing an eight-step procedure; Ennis, Royer, Lane and Griffith (2017) report on its use. If you are implementing this formally, work from the revision rather than the 1993 original.',
              tag: 'currency',
            },
          ],
        },
        {
          t: 'dodont',
          do: [
            'Write the context down before you write the plan. The precision of step 1 determines everything after it.',
            'Rehearse at a calm moment, not in the middle of the trouble.',
            'Keep the prompt short and physically at the boundary of the context.',
            'Monitor your own fidelity, by checklist, for the first month.',
          ],
          dont: [
            'Call a reminder a precorrection plan.',
            'Precorrect a behaviour you cannot predict — find out what maintains it first.',
            'Name the pupil as the context. "Year 9 on a Friday" is a context; "Chloe" is not.',
            'Thin the reinforcement before the behaviour is established.',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/classroom-management/proactive-strategies', note: 'the family this belongs to' },
            { path: 'teaching/classroom-management/routines-and-procedures', note: 'what step 4 is rehearsing' },
            { path: 'teaching/classroom-management/behavioural-momentum', note: 'the other antecedent procedure, for the individual case' },
            { path: 'teaching/classroom-management/greetings-at-the-door', note: 'step 6, with a randomised trial behind it' },
            { path: 'teaching/special-education/foundations/tiered-support', note: 'where precorrection sits in a tiered system' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Colvin, G., Sugai, G., & Patching, B. (1993). Precorrection: an instructional approach for managing predictable problem behaviors. Intervention in School and Clinic, 28(3), 143–150. Read in full for this page.',
    'Colvin, G., & Sugai, G. (1989). Managing Escalating Behavior. Behavior Associates.',
    'Engelmann, S., & Carnine, D. (1982). Theory of Instruction: Principles and Applications. Irvington.',
    'Lane, K. L., Menzies, H. M., Ennis, R. P., & Oakes, W. P. (2015). Supporting Behavior for School Success. Guilford. The revised eight-step precorrection procedure.',
    'Ennis, R. P., Royer, D. J., Lane, K. L., & Griffith, C. E. (2017). The impact of precorrection and active supervision on student behavior.',
  ],
  related: [
    'teaching/classroom-management/proactive-strategies',
    'teaching/classroom-management/routines-and-procedures',
    'teaching/classroom-management/behavioural-momentum',
    'teaching/classroom-management/greetings-at-the-door',
    'teaching/classroom-management/escalation-and-consequences',
    'teaching/special-education/foundations/tiered-support',
  ],
}

export default guide
