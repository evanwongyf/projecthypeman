import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Ask someone how well they understand how a zip works. They will say: quite well, obviously. Ask them to write out how it works, step by step. Then ask again. The second rating is lower, and they are not being modest — they have just discovered something about themselves that they could have discovered at any point in the previous thirty years and never did. Rozenblit and Keil called this the illusion of explanatory depth, and it is the sharpest argument in cognitive science for making students explain things.',
  nutshell: [
    'People **overestimate how well they understand mechanisms**, and the overestimate collapses the moment they try to produce the explanation.',
    'Rozenblit and Keil (2002) demonstrated it across **12 studies** in Cognitive Science 26(5), 521–562.',
    'It is **specific to explanatory knowledge**. People are well calibrated about facts, procedures and narratives.',
    'The causes they name include **confusing the visible structure of a device with knowledge of it**, the **indeterminate end state** of an explanation, and the sheer **rarity of ever being asked**.',
    'Fernbach and colleagues (2013) showed that asking for a **mechanistic** explanation of a policy reduced the extremity of people\u2019s positions — asking for reasons did not.',
    'Teaching use: the illusion is not a bug to be mocked. It is the reason self-rated understanding is useless and **"explain it to me" is a measurement instrument**.',
  ],
  sections: [
    {
      id: 'history',
      title: 'Where it came from, and what it is not',
      blocks: [
        {
          t: 'steps',
          items: [
            {
              title: 'The puzzle: why is folk science so shallow and so confident?',
              body: 'Keil\u2019s laboratory had been working on how children and adults represent causal structure. The question behind the 2002 paper is why everyday causal understanding is so sketchy while feeling so complete — and why nobody notices.',
            },
            {
              title: '2002 — twelve studies',
              body: 'Leonid Rozenblit and Frank Keil, "The misunderstood limits of folk science: an illusion of explanatory depth", **Cognitive Science** 26(5), 521–562. Studies 1–4 establish the illusion for devices across several populations. Studies 5 and 6 test whether it is robust. Studies 7–10 compare the size of it across kinds of knowledge. The last two look at what makes it bigger or smaller.',
            },
            {
              title: 'The devices',
              body: 'Everyday mechanisms, many drawn from an illustrated reference on how things work: a zip, a flush toilet, a cylinder lock, a helicopter, a sewing machine, a speedometer, a piano key.',
            },
            {
              title: '2013 — the political application',
              body: 'Fernbach, Rogers, Fox and Sloman asked people to explain **how** a policy would work, mechanistically. Position extremity fell, and so did confidence. A control group asked to list **reasons** for their position showed no such drop. The mode of explanation mattered, not the act of thinking about it.',
            },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Not the same as Dunning–Kruger',
          text: 'They are routinely confused. Dunning–Kruger is a claim about who is miscalibrated — a relationship between ability and self-assessment, concentrated in poor performers. The illusion of explanatory depth is a claim about **what kind of knowledge** is miscalibrated, and it applies to everyone, including experts outside their field and graduate students in Study 1. One is about people; the other is about mechanisms.',
        },
      ],
    },
    {
      id: 'procedure',
      title: 'The procedure, run on yourself',
      blocks: [
        {
          t: 'p',
          text: 'Study 1 is five ratings of the same thing, separated by four tasks. The design is the finding: what moves between T1 and T2 is not knowledge but an estimate of knowledge.',
        },
        { t: 'law-lab', viz: 'ioed-phases' },
        {
          t: 'callout',
          tone: 'note',
          title: 'A note on numbers',
          text: 'The paper\u2019s own mean ratings on the 1–7 scale are not reproduced anywhere on this page, because they could not be read from the primary source. What the paper establishes, and what is reported here, is the design, the direction and the comparison across domains. If you need the exact means, they are in Cognitive Science 26(5), 521–562.',
        },
      ],
    },
    {
      id: 'mechanism',
      title: 'Why it happens',
      blocks: [
        {
          t: 'p',
          text: 'Rozenblit and Keil do not offer one cause. They offer several, and the set is more useful to a teacher than any single one would be, because each suggests a different countermeasure.',
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Confusing levels of analysis', body: 'You genuinely know what a zip does, at the level of "the slider joins the teeth". You take that as knowing how it does it. The levels get collapsed because the higher one is sufficient for every purpose you have ever had.', tag: 'cause' },
            { title: 'Mistaking visible structure for understanding', body: 'A mechanism you can see parts of feels understood. The parts are right there; the causal story between them is not, and the eye does not notice the difference. This is why the illusion is strongest for devices.', tag: 'cause' },
            { title: 'No natural end point', body: 'A fact is either known or not. An explanation can always go one level deeper, so there is no signal that says "you have finished". Without an end state you cannot tell how far through you are.', tag: 'cause' },
            { title: 'Almost never tested', body: 'You have been asked your view a thousand times. You have been asked for a full mechanism almost never. The feedback that would have calibrated you has simply never arrived.', tag: 'cause' },
            { title: 'Confusing the representation with the function', body: 'Being able to picture the thing is taken for being able to explain it. Vivid imagery is a particularly bad proxy, and it is the one most readily available.', tag: 'cause' },
            { title: 'Environmental support', body: 'In real life the device is in your hands. You can poke it. Knowledge distributed between a head and a world feels like knowledge in the head.', tag: 'cause' },
          ],
        },
        {
          t: 'callout',
          tone: 'tip',
          title: 'The simple version',
          text: 'You have seen a bicycle ten thousand times, so the feeling of knowing how one works is enormous. Now draw one from memory, with the frame and the chain in the right places. Most people cannot, and the gap between the feeling and the drawing is the illusion, in one picture.',
        },
        {
          t: 'table',
          head: ['Kind of knowledge', 'Example', 'Illusion?'],
          rows: [
            ['Explanatory — devices', 'How a cylinder lock works', 'Large'],
            ['Explanatory — natural phenomena', 'Why the tides happen', 'Large'],
            ['Procedural', 'How to make bread', 'Small'],
            ['Narrative', 'What happens in a film you have seen', 'Small'],
            ['Factual', 'The capital of a country', 'Small'],
          ],
          caption: 'Studies 7–10 compared these. The illusion is not general overconfidence; it is specific to explanatory knowledge, which is exactly the kind schools most want and least often check.',
        },
      ],
    },
    {
      id: 'applications',
      title: 'Where it has been applied',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Political attitudes', body: 'Fernbach et al. (2013), Psychological Science: asking people to explain mechanistically how a policy would produce its effects reduced both the extremity of their position and their confidence. Asking for reasons did not. The implication for classroom debate is direct.', tag: 'case' },
            { title: 'Medical consent', body: 'A 2023 piece in a clinical journal argues the illusion operates in patient consent: patients, and sometimes clinicians, believe a procedure is understood until asked to explain what will actually be done. Consent built on a self-rating is consent built on the illusion.', tag: 'case' },
            { title: 'Science explainer videos', body: 'A current research line asks whether a well-made video increases understanding or only the feeling of it, and whether inserting a generation task afterwards closes the gap. The hypothesis under test is that fluency of presentation inflates the illusion.', tag: 'case' },
            { title: 'Generative AI', body: 'A fluent, confident explanation on demand is an environmental support of exactly the kind the original paper identified. The open question is whether reading one leaves the reader better calibrated or worse.', tag: 'current' },
          ],
        },
        {
          t: 'quote',
          text: 'The illusion for explanatory knowledge is markedly stronger than illusions of knowledge for facts, procedures or narratives.',
          by: 'Rozenblit & Keil (2002), summarising Studies 7–10',
        },
      ],
    },
    {
      id: 'critique',
      title: 'The objections',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Is the first rating really a mistake?', body: 'People may be rating "how well do I understand this for the purposes I have", which for a zip is honestly high. The drop may be a shift of standard rather than a discovery of ignorance.', tag: 'interpretation' },
            { title: 'Demand characteristics', body: 'Being asked the same question five times, each time after a task designed to be difficult, invites a downward drift. The paper tested robustness in Studies 5 and 6, but the concern is not absurd.', tag: 'method' },
            { title: 'Mostly devices, mostly students', body: 'The strongest effects are for mechanical objects in Western, educated samples. How far the illusion generalises across domains and cultures is less established than the fame of the finding suggests.', tag: 'scope' },
            { title: 'Mixed replication of the downstream effects', body: 'The core drop replicates easily. The applied findings — the political-extremity result in particular — have a more mixed record, as applied extensions usually do.', tag: 'replication' },
            { title: 'Knowing a mechanism is not always the point', body: 'Distributed cognition is a feature. Nobody needs to know how a zip works. The illusion only matters where the understanding is load-bearing — which, in a classroom, it almost always is.', tag: 'scope' },
          ],
        },
      ],
    },
    {
      id: 'practice',
      title: 'The teaching move this licenses',
      blocks: [
        {
          t: 'p',
          text: 'One instrument comes out of this literature and it is extremely cheap: replace every question of the form "do you understand?" with a demand for the mechanism. The illusion guarantees the first question returns no information.',
        },
        {
          t: 'dodont',
          do: [
            'Ask "how does it work?" and require steps, in order, with causes between them.',
            'Use a self-rating only as a before-and-after pair. The single rating is worthless; the drop is the data.',
            'Make the demand specific: "explain how the current gets from the cell to the lamp", not "explain circuits".',
            'Use it on yourself before teaching something at the edge of your subject knowledge.',
            'Normalise the drop out loud. "Everyone\u2019s number goes down here, including mine. That is what the task is for."',
          ],
          dont: [
            'Ask a class "any questions?" and read silence as understanding. Silence is the illusion, working exactly as described.',
            'Accept a label, an example, or a restatement as an explanation — none of them contains a mechanism.',
            'Use the exercise to embarrass. The illusion is universal and the point is calibration, not humiliation.',
            'Assume a fluent, confident class explanation from you has transferred. Fluency of presentation is one of the things that inflates the illusion in the listener.',
          ],
        },
        {
          t: 'example',
          title: 'Two versions of the same check',
          lines: [
            { label: 'The useless version', text: '"Does everyone understand how a transformer works?" Thirty nods.' },
            { label: 'The useful version', text: '"Rate 1 to 7 how well you understand it. Now, in your book: the alternating current arrives at the primary coil. What happens next, and then what, and then what, until the lamp lights. Four steps minimum."' },
            { label: 'Three minutes later', text: '"Re-rate yourself." Hands go down before the ratings do.' },
            { label: 'What you have learnt', text: 'Not "they do not understand" — you knew that was possible. You have learnt *where* the chain breaks, because everyone\u2019s account stops at the same step.' },
            { label: 'What they have learnt', text: 'That their sense of understanding is not evidence. This is the transferable bit, and it is worth more than the transformer.' },
          ],
        },
        {
          t: 'checklist',
          items: [
            'Did I ask for a mechanism, or for a feeling?',
            'Is there an end state — do they know what a finished explanation looks like here?',
            'Have I removed the environmental support, or is the diagram still on the board?',
            'Am I checking understanding of a fact (where self-rating is fine) or of a mechanism (where it is not)?',
            'Did I run the same check on my own explanation first?',
          ],
        },
      ],
    },
  ],
  sources: [
    'Rozenblit, L., & Keil, F. (2002). The misunderstood limits of folk science: an illusion of explanatory depth. Cognitive Science, 26(5), 521–562.',
    'Fernbach, P. M., Rogers, T., Fox, C. R., & Sloman, S. A. (2013). Political extremism is supported by an illusion of understanding. Psychological Science, 24(6), 939–946.',
    'Lawson, R. (2006). The science of cycology: failures to understand how everyday objects work. Memory & Cognition, 34(8), 1667–1675.',
    'Rarichan, Bacchi & Gupta (2023). The illusion of explanatory depth in patient consent.',
  ],
  related: ['teaching/theories/dunning-kruger', 'teaching/techniques/questioning/checking-understanding', 'teaching/theories/expertise'],
}

export default guide
