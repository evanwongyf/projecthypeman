import type { Guide } from '../../../../guide'
import { TRANSIENT } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Speech is the medium teachers use most and the one that disappears fastest. Every sentence of an explanation is gone by the time the next one arrives, and the learner has to hold the first in working memory while relating it to the second. When the material is tangled enough that several ideas must be held at once, the explanation outruns the processing — and the longer and better the explanation, the worse the problem gets. That is the transient information effect, and it is the reason a brilliant twelve-minute exposition can teach less than a mediocre handout.',
  nutshell: [
    'Information that vanishes before it has been processed is learned less well than the same information left in place.',
    'The cost comes from having to **hold** earlier elements while integrating later ones — so it only bites when several elements must be related at once.',
    'Speech, animation, advancing slides and uncontrolled video are all transient by construction.',
    'The fix is permanence: something the learner can look back at. Writing it down is the learner-side version of the same fix.',
    'This is in tension with the redundancy effect, and the tension is resolved by element interactivity, not by a rule.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'quote', text: TRANSIENT.definition, by: 'Chen, Allen, Waterman & Sweller (2026), Educational Psychology Review' },
        { t: 'p', text: TRANSIENT.example },
        {
          t: 'terms',
          items: [
            { term: 'Transience', def: 'The property of disappearing before processing is complete. A property of the *presentation*, not of the content.' },
            { term: 'Element interactivity', def: 'The number of elements that must be held and related in working memory simultaneously. A property of the content *relative to a learner*.' },
            { term: 'Cognitive offloading', def: 'Using physical action — writing, pointing, photographing — to reduce the processing the head has to do.' },
            { term: 'Extraneous load', def: 'Working-memory demand created by how material is presented rather than by what has to be learned.' },
          ],
        },
        { t: 'p', text: TRANSIENT.interactivity },
      ],
    },
    {
      id: 'the-window',
      title: 'The processing window',
      lead: 'Two things determine whether transience hurts, and only one of them is time.',
      blocks: [
        { t: 'mind-lab', viz: 'transience-window' },
        {
          t: 'callout',
          tone: 'note',
          title: 'That model is an illustration',
          text:
            'The figure encodes two claims that are well supported — working memory holds roughly four novel elements, and relating elements costs time over and above holding them — but the coefficients are invented for the demonstration. No published paper gives a function for this. Use it to see the shape of the interaction, not to predict a number.',
        },
      ],
    },
    {
      id: 'where-it-shows-up',
      title: 'Where transience shows up',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: TRANSIENT.transientForms.map((f) => ({ title: f.form, body: f.why })),
        },
        {
          t: 'p',
          text:
            'The list has an uncomfortable implication. The two things most associated with modern teaching — talking and animating — are the two most transient media available, and the two things most associated with old-fashioned teaching — the board and the textbook — are permanent. The effect does not say the old way is better. It says that if you talk or animate, something permanent has to sit alongside it.',
        },
      ],
    },
    {
      id: 'the-remedy',
      title: 'What to do about it',
      blocks: [
        { t: 'p', text: TRANSIENT.remedy },
        {
          t: 'steps',
          items: [
            { title: 'Decide whether the segment is high-interactivity', body: 'Can a pupil understand any one sentence of it without holding the previous two? If yes, transience is not your problem and you can simply talk.' },
            { title: 'Leave the structure visible', body: 'Not the words — the structure. Three labelled boxes on the board that stay there for the whole explanation do most of the work of a handout.' },
            { title: 'Segment, and let the segment end', body: 'Break the exposition where the held elements can be discharged. The pause is not for emphasis; it is for integration.' },
            { title: 'Give control back', body: 'Pause, rewind and a visible timeline turn a transient video into a permanent one at essentially zero cost. This is the highest-yield change available.' },
            { title: 'Have them write it down', body: 'Note-taking is offloading. It converts a transient stream into a permanent record the learner built, which is why it helps even when the notes are never read again.' },
            { title: 'Keep the previous slide reachable', body: 'A two-slide spread, a printed sequence, or simply not advancing until the comparison is done.' },
          ],
        },
        {
          t: 'example',
          title: 'The same explanation, twice',
          lines: [
            { label: 'Transient', text: 'Eight minutes of spoken explanation of how a feedback loop in the carbon cycle works, with an animation running behind it. Four interacting elements, each introduced and then replaced.' },
            { label: 'What the learner does', text: 'Holds element one while hearing element two, loses element one while relating two to three, and arrives at element four with nothing to attach it to.' },
            { label: 'Non-transient', text: 'The same eight minutes, with the four elements drawn as four labelled nodes on the board as they are introduced, and the arrows added last.' },
            { label: 'What changed', text: 'Nothing about the content, the pace or the words. The holding has been moved out of working memory and onto the board.' },
          ],
        },
      ],
    },
    {
      id: 'offloading',
      title: 'Offloading: the same mechanism from the other side',
      blocks: [
        { t: 'p', text: TRANSIENT.offloading },
        {
          t: 'p',
          text:
            'The 2026 review\u2019s argument is that the cognitive-offloading literature in cognitive psychology and the transient-information literature in instructional design have been describing one phenomenon. Offloading research asks when people choose to externalise; transience research asks what happens when they cannot. Both turn on the same quantity — how much has to be held while something else is processed.',
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Offloading has a cost too',
          text:
            'The offloading literature finds that externalising reliably improves performance on the task at hand and can reduce later unaided memory for the offloaded content. Photographing the board helps you get through the lesson and does not help you remember it. The relevant question is always *which* of the two you are optimising for.',
        },
      ],
    },
    {
      id: 'tension',
      title: 'The tension with redundancy',
      blocks: [
        {
          t: 'table',
          caption: 'Two pieces of cognitive-load advice that point in opposite directions.',
          head: ['', 'Transient information', 'Redundancy'],
          rows: [
            ['Says', 'Add a permanent copy alongside the spoken version', 'Remove the duplicate copy'],
            ['Because', 'Holding costs working memory', 'Reconciling two copies costs working memory'],
            ['Applies when', 'Element interactivity is high and the material is long', 'Either source is sufficient alone'],
            ['Resolution', 'A permanent record is only redundant once the learner can process the transient version in the time available', ''],
          ],
        },
        {
          t: 'p',
          text:
            'Put concretely: reading your slides aloud to a class that can read them is redundancy and you should stop. Talking through a diagram that is too dense for them to read unaided is not redundancy, and the talking is the support. Which case you are in depends on the class, and it changes across the unit — which is the expertise reversal effect wearing a different hat.',
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...TRANSIENT.caveats] },
        {
          t: 'callout',
          tone: 'note',
          title: 'What this page could not check',
          text:
            'Leahy & Sweller (2011) and Singh, Marcus & Ayres (2012) — the primary experiments behind the effect — were not obtained. Everything above describes the effect as the 2026 conceptual review characterises it. No effect size is quoted on this page because none was verified at source.',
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
            'Anything the class has to hold in their heads while you carry on talking, put on the board instead — and the more pieces have to be held at once, the more this matters.',
        },
        {
          t: 'checklist',
          items: [
            'Is there something permanent on display for the whole of this explanation?',
            'Can a pupil see the previous step while looking at this one?',
            'Does the video have working pause and rewind, and do they know to use it?',
            'Have I paused where the held elements can be discharged, not where it sounds good?',
            'Am I duplicating something they can already read, or supporting something they cannot?',
          ],
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/theories/cognitive-load', note: 'The parent theory' },
            { path: 'teaching/techniques/instruction/redundancy-effect', note: 'The advice that pulls the other way' },
            { path: 'teaching/techniques/instruction/expertise-reversal', note: 'Why the answer changes across a unit' },
            { path: 'teaching/techniques/learning-strategies/sq3r', note: 'Writing it down, as a study method' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Chen, O., Allen, R., Waterman, A., & Sweller, J. (2026). The relationship between cognitive offloading and the transient information effect. Educational Psychology Review, 38:35. — read in full.',
    'Risko, E. F., & Gilbert, S. J. (2016). Cognitive offloading. Trends in Cognitive Sciences, 20(9), 676-688. — definition quoted via the 2026 review.',
    'Leahy, W., & Sweller, J. (2011). Cognitive load theory, modality of presentation and the transient information effect. Applied Cognitive Psychology, 25, 943-951. — NOT obtained.',
    'Singh, A.-M., Marcus, N., & Ayres, P. (2012). The transient information effect: investigating the impact of segmentation on spoken and written text. Applied Cognitive Psychology, 26, 848-853. — NOT obtained.',
    'Ng, H. K., Kalyuga, S., & Sweller, J. (2013). Reducing transience during animation. Instructional Science, 41, 903-920. — as reported in the 2026 review.',
  ],
  related: [
    'teaching/theories/cognitive-load',
    'teaching/techniques/instruction/redundancy-effect',
    'teaching/techniques/instruction/expertise-reversal',
    'teaching/techniques/instruction/explaining',
  ],
}

export default guide
