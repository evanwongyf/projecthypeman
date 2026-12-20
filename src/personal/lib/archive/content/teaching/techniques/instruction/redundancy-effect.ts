import type { Guide } from '../../../../guide'
import { REDUNDANCY } from '../../../../../teaching/mind'

const guide: Guide = {
  intro:
    'Chandler and Sweller found something that should not have been true: deleting information from a set of instructions made people learn more from them. Not confusing information, not wrong information — accurate text that restated what the diagram already showed. The redundancy effect is the finding that a second copy of the same information is a cost rather than a neutral addition, and it is the one cognitive-load result that most directly contradicts a teacher\u2019s instinct to make sure the point has definitely landed.',
  nutshell: [
    'Saying the same thing twice, in two places at once, teaches **less** than saying it once.',
    'Because the learner has to check that the two versions match, and that work teaches nothing.',
    'It is the exact opposite instruction to the split-attention effect, and the difference is whether either source makes sense on its own.',
    'It is defined relative to a learner: the same slide is redundant for one class and essential for another.',
    'The most common classroom instance is reading your own slides aloud.',
  ],
  sections: [
    {
      id: 'the-idea',
      title: 'The idea',
      blocks: [
        { t: 'p', text: REDUNDANCY.definition },
        {
          t: 'callout',
          tone: 'myth',
          title: '"It cannot hurt to say it both ways"',
          text:
            'It can, and the mechanism is specific. Working memory has to establish that the spoken stream and the written stream are the same stream before it can safely ignore one. That comparison is itself a working-memory operation, performed continuously, on material the learner is simultaneously trying to learn.',
        },
      ],
    },
    {
      id: 'versus-split-attention',
      title: 'The fork: integrate or delete',
      lead: 'Two effects, the same two sources of information, opposite instructions.',
      blocks: [
        { t: 'p', text: REDUNDANCY.versusSplitAttention },
        {
          t: 'flow',
          title: 'Which effect applies',
          caption: 'The single question that decides whether to integrate the words or delete them.',
          nodes: [
            { label: 'A diagram and some text', sub: 'the two sources you have', tone: 'data' },
            { label: 'Can a learner at this level read the diagram unaided?', sub: 'the only question that matters', tone: 'process' },
            { label: 'No \u2192 split attention', sub: 'integrate the text into the diagram', tone: 'model' },
            { label: 'Yes \u2192 redundancy', sub: 'delete the text', tone: 'output' },
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'Getting the fork wrong is worse than doing nothing',
          text:
            'Integrating redundant text does not merely waste effort — it makes the material worse, because now the duplicate is physically unavoidable. The single question that decides which branch you are on is whether a learner at *this* level can read the diagram unaided.',
        },
      ],
    },
    {
      id: 'the-evidence',
      title: 'The evidence',
      blocks: [
        { t: 'p', text: REDUNDANCY.evidence },
        { t: 'mind-lab', viz: 'reversal-slopes' },
        {
          t: 'p',
          text:
            'The chart above is the full Kalyuga (2007) table: the redundant-diagram rows are the ones that swing furthest. Note what is being compared in those rows — not good material against bad, but the *same* material against itself for the same learners at two levels of knowledge.',
        },
        { t: 'p', text: REDUNDANCY.kalyugaDistinction },
      ],
    },
    {
      id: 'forms',
      title: 'Four forms, in order of how often they happen',
      blocks: [
        { t: 'cards', cols: 2, items: REDUNDANCY.forms.map((f) => ({ title: f.form, body: f.why })) },
        {
          t: 'dodont',
          do: [
            'Put **fewer words** on the slide and say the rest, or put the words on the slide and say something else.',
            'Use the spoken channel for what writing cannot do: emphasis, sequencing, the reason this step and not that one.',
            'Caption diagrams with labels, not with sentences that restate the diagram.',
            'Check redundancy against the class in front of you at this point in the unit, not against the resource.',
          ],
          dont: [
            'Do not read bullet points aloud. It is the most reliably harmful pattern in the multimedia literature and the most common in practice.',
            'Do not add a narration track to a slide deck that is already fully written out.',
            'Do not assume that because something is accurate and relevant it is worth including.',
            'Do not delete text from a diagram the class cannot yet read. That is the split-attention case and deletion makes it worse.',
          ],
        },
        {
          t: 'example',
          title: 'A slide, rewritten',
          lines: [
            { label: 'Before', text: 'Slide reads: "Osmosis is the movement of water molecules from a region of high water potential to a region of low water potential through a partially permeable membrane." Teacher says the same sentence.' },
            { label: 'Problem', text: 'Twenty-six redundant words in two channels, during the only thirty seconds when the class is paying full attention.' },
            { label: 'After, option A', text: 'Slide shows the diagram with three labels: high water potential, membrane, low water potential. Teacher says the sentence.' },
            { label: 'After, option B', text: 'Slide shows the sentence. Teacher says nothing, waits, then asks which way the water goes and why.' },
            { label: 'Either works', text: 'What does not work is both. The choice between A and B is about what you want the spoken channel doing.' },
          ],
        },
      ],
    },
    {
      id: 'critique',
      title: 'Critiques and limits',
      blocks: [
        { t: 'list', items: [...REDUNDANCY.caveats] },
        {
          t: 'p',
          text:
            'The deeper criticism of this whole family of effects is that extraneous load is diagnosed from the performance it is supposed to explain. When removing text helps, the text was redundant; when it does not, it was not. The redundancy effect partly escapes that circle because it made a counter-intuitive prediction that held up — but the prediction still cannot be made in advance for a given class without testing it.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'What this page could not check',
          text:
            'Chandler & Sweller (1991), the founding paper, was not obtained. The effect is reported here as Kalyuga (2007) describes it, which was read in full, and the only numbers quoted are from that paper\u2019s Table 1.',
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
            'If the picture already says it, do not also write it; if the writing already says it, do not also say it. Keep whichever one the class can actually use on its own, and delete the other.',
        },
        {
          t: 'links',
          items: [
            { path: 'teaching/techniques/instruction/expertise-reversal', note: 'Redundancy relative to what the learner already knows' },
            { path: 'teaching/theories/cognitive-load', note: 'Where extraneous load comes from' },
            { path: 'teaching/techniques/learning-strategies/dual-coding', note: 'Two representations that are not duplicates' },
            { path: 'teaching/techniques/instruction/graphic-organisers', note: 'When a diagram should carry its own words' },
          ],
        },
      ],
    },
  ],
  sources: [
    'Kalyuga, S. (2007). Expertise reversal effect and its implications for learner-tailored instruction. Educational Psychology Review, 19, 509-539. — read in full; the source of every figure on this page.',
    'Chandler, P., & Sweller, J. (1991). Cognitive load theory and the format of instruction. Cognition and Instruction, 8, 293-332. — NOT obtained; the founding paper.',
    'Kalyuga, S., Chandler, P., & Sweller, J. (1998). Levels of expertise and instructional design. Human Factors, 40, 1-17. — as reported in Kalyuga (2007).',
    'Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Cambridge University Press. — the redundancy principle in multimedia design.',
  ],
  related: [
    'teaching/techniques/instruction/expertise-reversal',
    'teaching/theories/cognitive-load',
    'teaching/techniques/instruction/transient-information',
    'teaching/techniques/learning-strategies/dual-coding',
  ],
}

export default guide
