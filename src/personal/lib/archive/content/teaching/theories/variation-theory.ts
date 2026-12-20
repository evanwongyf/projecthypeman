import type { Guide } from '../../../guide'
import { VARIATION } from '../../../../teaching/social'

const guide: Guide = {
  intro:
    'Two teachers set the same twelve questions in a different order and one class learns more. Variation theory is an attempt to say why. Its premise is that learning is a change in what you can discern, and that you can only discern something by experiencing it varying against a background that does not. From that follows a way of choosing and sequencing examples — contrast before generalisation, difference before sameness — and a warning the theory makes about itself: a well-structured task is not sufficient, because what matters is what the learner is thereby led to notice.',
  nutshell: [
    'You cannot notice a feature unless you have experienced it **varying** while other things stay still.',
    'Four patterns: **contrast**, **generalisation**, **separation**, **fusion** — and the research suggests difference comes before sameness.',
    'Planning means naming the **critical aspect** first, then deciding what varies and what is held invariant.',
    'Three objects of learning: the intended, the enacted and the lived. The theory\u2019s work is in the gap between the last two.',
    'The theory itself says well-designed tasks are "usually insufficient" — the teacher must direct attention to the pattern.',
  ],
  sections: [
    {
      id: 'the-premise',
      title: 'The premise',
      blocks: [
        { t: 'quote', text: VARIATION.premise, by: 'Cambridge Mathematics, Espresso 20 (2019)' },
        { t: 'p', text: VARIATION.method },
        {
          t: 'callout',
          tone: 'note',
          title: 'Why invariance is the active ingredient',
          text:
            'If everything changes between two examples, nothing is isolated. If exactly one thing changes, attention has nowhere else to go. The design question is therefore never "what varies" alone but the pair: what varies, and against what background.',
        },
      ],
    },
    {
      id: 'the-patterns',
      title: 'The four patterns',
      blocks: [
        { t: 'social-lab', viz: 'variation-grid' },
        {
          t: 'table',
          caption: 'Adapted in the espresso from Marton & Tsui (2004) and Leung (2013). The glosses are the espresso\u2019s own wording.',
          head: ['Pattern', 'Gloss', 'Example'],
          rows: VARIATION.patterns.map((p) => [p.name, p.gloss, p.example]),
        },
        { t: 'p', text: VARIATION.order },
        {
          t: 'callout',
          tone: 'tip',
          title: 'Difference before sameness',
          text:
            'The counter-intuitive ordering. The instinct is to show four examples of a thing and then a non-example. The research summarised here suggests the reverse: contrast first, so the learner has a boundary before they have a category. You cannot generalise over a class you have not yet distinguished from its surroundings.',
        },
      ],
    },
    {
      id: 'three-objects',
      title: 'Three objects of learning',
      blocks: [
        { t: 'p', text: VARIATION.objects },
        {
          t: 'cards',
          cols: 3,
          items: [
            { title: 'Intended', tag: 'what you planned', body: 'The critical aspect you chose: that area depends on base and height but not on shape.' },
            { title: 'Enacted', tag: 'what the lesson made possible', body: 'What could be noticed given the examples you actually used. If every triangle you showed was right-angled, the intended object was not enacted.' },
            { title: 'Lived', tag: 'what was noticed', body: 'What the learner in fact discerned, which may be something quite different — such as that the answer is always the two numbers multiplied and halved.' },
          ],
        },
        {
          t: 'p',
          text:
            'The three-way distinction is the analytic tool, and it is more useful than the four patterns. A lesson that does not work is usually not a lesson with the wrong intended object; it is one where the enacted object permitted a shortcut, and the lived object is that shortcut.',
        },
      ],
    },
    {
      id: 'insufficiency',
      title: 'The warning the theory gives about itself',
      blocks: [
        { t: 'quote', text: VARIATION.insufficiency, by: 'quoted in Cambridge Mathematics, Espresso 20' },
        {
          t: 'p',
          text:
            'This is the sentence most often skipped. A minimally-different exercise set is not variation theory; it is a worksheet that happens to be ordered. The theory\u2019s claim is about what the learner notices, and noticing has to be provoked — by asking what changed, what stayed the same, and what that tells you.',
        },
        { t: 'p', text: VARIATION.watson },
        { t: 'p', text: VARIATION.chinese },
      ],
    },
    {
      id: 'application',
      title: 'Planning with it',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: 'Name the critical aspect in one sentence', body: 'The thing that must be noticed, stated as what the learner will be able to discern afterwards. If this takes a paragraph, the lesson has more than one object of learning.' },
            { title: 'Write the non-example first', body: 'Contrast before generalisation. What is the nearest thing to this that is not this? That object is the opening of the lesson, not the end of it.' },
            { title: 'Decide what is held still', body: 'For each example in the sequence, one column of the planning grid is "what is invariant". If that column is empty, the example is doing no discriminating work.' },
            { title: 'Separate before fusing', body: 'If two features both matter, vary each against an invariant background before varying them together. Fusion with no prior separation is a sequence the learner cannot decompose.' },
            { title: 'Plan the question that provokes the noticing', body: '"What changed? What stayed the same? Why does the answer change / not change?" Written into the plan, not improvised, because the espresso is explicit that the task alone does not do it.' },
            { title: 'Check what was actually available to notice', body: 'After the lesson, look at your own examples and ask what shortcut would also have produced every correct answer. That shortcut is what some of the class learned.' },
          ],
        },
        {
          t: 'example',
          title: 'Area of a triangle: a variation sequence',
          lines: [
            { label: 'Critical aspect', text: 'Area depends on base and perpendicular height, and on nothing else about the shape.' },
            { label: 'Contrast', text: 'A triangle and a parallelogram on the same base and height. Which is which, and what is the difference?' },
            { label: 'Generalisation', text: 'Six triangles, all with base 8 and height 6, drawn in six orientations including obtuse and very oblique. Same area every time.' },
            { label: 'Separation (height)', text: 'Base held at 8, height running 3, 6, 9, 12. The area moves with the height and with nothing else.' },
            { label: 'Separation (base)', text: 'Height held at 6, base running 4, 8, 12, 16.' },
            { label: 'Fusion', text: 'Base and height both changing, with the area sometimes constant. Now the learner needs both relations at once.' },
            { label: 'The shortcut to check for', text: 'If every triangle in the separation phase was right-angled, some pupils will have learned "multiply the two sides and halve", and will fail the first obtuse triangle.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...VARIATION.caveats] },
        {
          t: 'p',
          text:
            'The sharpest criticism is the one the espresso raises itself: teachers "often characterise elements of variation theory as things they already do, or common sense". A theory that formalises good practice is useful as a planning language and is not thereby a finding. The espresso\u2019s defence is that studies have found teachers are often unconscious of differences in the quality of their example choices, or make them randomly — which, if true, means the formalisation is doing real work even where the principles feel obvious.',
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
            'Change one thing at a time and hold the rest still, start with what it is not, and then ask them what changed — because the examples alone will not make anybody notice anything.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/instruction/explaining', note: 'Examples and non-examples in exposition' },
            { path: 'teaching/techniques/learning-strategies/interleaving', note: 'Variation across problem types rather than within' },
            { path: 'teaching/techniques/instruction/concreteness-fading', note: 'A different structured sequence of representations' },
            { path: 'teaching/theories/conceptual-change', note: 'What has to shift for a category to change' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Cambridge Mathematics (2019). Espresso 20: How might variation theory affect mathematics teaching and learning? Written by Lucy Rycroft-Smith. — read in full; the source of every quotation and of the four patterns as presented here.',
    'Marton, F., & Pang, M. F. (2006). On some necessary conditions of learning. Journal of the Learning Sciences, 15, 193-220. — NOT obtained; the standard empirical citation.',
    'Marton, F., & Tsui, A. B. M. (2004). Classroom Discourse and the Space of Learning. Erlbaum. — the source the patterns are adapted from.',
    'Watson, A., & Mason, J. (2008). Mathematics as a constructive activity: exploiting dimensions of possible variation. — quoted in the espresso.',
  ],
  related: [
    'teaching/techniques/instruction/explaining',
    'teaching/techniques/learning-strategies/interleaving',
    'teaching/techniques/instruction/concreteness-fading',
    'teaching/theories/conceptual-change',
  ],
}

export default guide
