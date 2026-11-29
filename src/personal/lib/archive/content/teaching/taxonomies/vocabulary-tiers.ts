import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Vocabulary is the strongest single predictor of reading comprehension after decoding, and the gap between children arrives early and widens. Beck, McKeown and Kucan’s three tiers are the most practical taxonomy available for deciding which words to teach, because they answer the question teachers actually face: there are two thousand unknown words in this unit and time for forty.',
  nutshell: [
    '**Tier 1**: everyday words learned through conversation. Teach only to language learners.',
    '**Tier 2**: high-utility academic words that appear across subjects — *analyse, consequently, significant, establish*. This is where teaching pays most.',
    '**Tier 3**: low-frequency, subject-specific terms — *photosynthesis, oxbow lake, metaphor*. Teach as part of the content.',
    'Teaching must be **explicit, repeated and generative**: a definition seen once does nothing.',
    'Aim for **depth over coverage**: knowing a word means knowing its pronunciation, morphology, collocations, register and shades of meaning.',
  ],
  sections: [
    {
      id: 'tiers',
      title: 'The three tiers',
      blocks: [
        {
          t: 'table',
          head: ['Tier', 'Examples', 'Who needs teaching', 'How to teach'],
          rows: [
            ['Tier 1', 'clock, happy, walk, table', 'Learners new to the language; some children with language disorders', 'Exposure, pictures, conversation, repetition'],
            ['Tier 2', 'establish, consequently, infer, emerge, maintain, vary', 'Everyone, especially children with less exposure at home', 'Explicit teaching: definition in plain words, examples, non-examples, use in writing and speech'],
            ['Tier 3', 'mitosis, isotope, caesura, tessellation', 'Everyone studying that subject', 'Taught with the concept; the word and the idea arrive together'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'Where schools get it wrong', text: 'Tier 3 words get taught because they are obviously subject vocabulary and appear in the mark scheme. Tier 2 words are assumed, and they are the ones that decide whether a student can read an examination question — “evaluate the extent to which”, “outline the principal consequence”.' },
      ],
    },
    {
      id: 'choosing',
      title: 'Choosing which words to teach',
      blocks: [
        {
          t: 'steps',
          items: [
            { title: '1. Scan the text for unknown words', body: 'Use the actual text students will read, not a general list.' },
            { title: '2. Sort by tier', body: 'Mark them 1, 2 or 3. Tier 1 goes to language-learner support; tier 3 goes into the content lesson.' },
            { title: '3. Keep the tier 2 words that are generative', body: 'Does the word appear in other subjects? Does it have a useful word family (*establish, established, establishment*)? Is it needed to understand the question, not just the text?' },
            { title: '4. Limit to about six to ten per week', body: 'Depth beats coverage. A list of thirty words learned shallowly produces nothing measurable.' },
            { title: '5. Plan at least six encounters', body: 'Across days, in reading, in speech, in writing and in retrieval practice.' },
            { title: '6. Return to them', body: 'Build them into retrieval starters for weeks afterwards, and insist on them in students’ own writing.' },
          ],
        },
      ],
    },
    {
      id: 'teaching',
      title: 'Teaching a word properly',
      blocks: [
        {
          t: 'example',
          title: 'Six minutes on “establish”',
          lines: [
            { label: 'Say it', text: 'Pronounce it, clap the syllables, write it with the stress marked. Many students avoid words they cannot say.' },
            { label: 'Student-friendly definition', text: '“To set something up so that it stays.” Not a dictionary definition full of harder words.' },
            { label: 'Examples', text: '“The school established a new rule.” “Scientists established that the Earth orbits the Sun.”' },
            { label: 'Non-example', text: '“She established the ball” — wrong, and asking why sharpens the meaning.' },
            { label: 'Word family and morphology', text: 'establish, established, establishment, re-establish. Point out the suffix that makes it a noun.' },
            { label: 'Use it', text: '“Tell your partner one thing this school has established.” Then: write a sentence using it about today’s topic.' },
          ],
        },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Frayer model', body: 'Definition, characteristics, examples, non-examples, in four quadrants. Slow but good for a key tier 3 concept word.' },
            { title: 'Morphology', body: 'Teaching roots and affixes multiplies vocabulary: a student who knows *struct* can attack construct, structure, instruct, destruction.' },
            { title: 'Etymology', body: 'Memorable and motivating, and it gives a hook for spelling. Useful in small doses.' },
            { title: 'Collocation', body: 'Which words go with it: you *establish a reputation*, not *build a reputation* in formal writing. Especially important for language learners.' },
            { title: 'Dual coding', body: 'An image for concrete words; a diagram of relationships for abstract ones.' },
            { title: 'Retrieval', body: 'Words in the weekly quiz, used in a sentence rather than matched to a definition.' },
          ],
        },
      ],
    },
    {
      id: 'gap',
      title: 'The vocabulary gap',
      blocks: [
        { t: 'p', text: 'Children arrive at school with very different vocabularies, and the difference is strongly associated with later reading comprehension. The often-quoted “thirty million word gap” from Hart and Risley’s small 1995 study has been challenged on sample size and method, and later replications find smaller differences — but the existence of substantial variation, and its predictive power, is not seriously disputed.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Matthew effects', body: 'Stanovich’s point: children with more vocabulary read more, understand more, and gain more vocabulary. The gap compounds unless school intervenes deliberately.' },
            { title: 'Reading aloud beyond the early years', body: 'Books read to children contain far richer vocabulary than everyday conversation, and the practice is usually dropped exactly when it would pay most.' },
            { title: 'Incidental learning is slow', body: 'Perhaps one word in ten to fifteen unknown words encountered in reading is acquired. Wide reading matters, and is not enough on its own.' },
            { title: 'Academic language is a dialect', body: 'Many students can discuss an idea fluently and cannot write it in the register the examination expects. Teaching the register is a vocabulary and syntax problem, not an intelligence one.' },
          ],
        },
        { t: 'callout', tone: 'note', title: 'The single cheapest change', text: 'Pick six tier 2 words per unit across every subject, teach them properly, and require them in students’ writing. Done across a school, it is one of the few interventions that costs nothing and compounds for years.' },
      ],
    },
  ],
  sources: [
    'Beck, I. L., McKeown, M. G. & Kucan, L. (2013). Bringing Words to Life, 2nd edition.',
    'Hart, B. & Risley, T. R. (1995). Meaningful Differences in the Everyday Experience of Young American Children — and the later critiques, e.g. Sperry et al. (2019).',
    'Stanovich, K. E. (1986). Matthew effects in reading. Reading Research Quarterly.',
    'Quigley, A. (2018). Closing the Vocabulary Gap. Routledge.',
  ],
  related: ['teaching/subjects/reading', 'teaching/taxonomies/reading-development', 'teaching/differentiation/language-learners', 'teaching/subjects/writing'],
}

export default guide
