import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'For fifty years, the teaching of early reading has swung between two positions: that children learn to read by being immersed in meaningful text, and that they learn by being taught the code explicitly. The argument has been unusually bitter, unusually consequential, and — on the core question of beginning reading — is now largely settled by evidence that took decades to be acted on.',
  nutshell: [
    'The two poles: **whole language / balanced literacy** versus **systematic synthetic phonics**.',
    'The **three-cueing system** — guess from pictures, context and first letter — was taught for decades and is contradicted by eye-tracking and reading science.',
    'Major national reviews (US National Reading Panel 2000, England’s Rose Review 2006, Australia 2005) all concluded that **systematic phonics instruction is necessary** though not sufficient.',
    '**Mississippi** raised national reading rankings sharply after a 2013 literacy law combining phonics, coaching and retention — the clearest recent system case.',
    'Phonics is the **floor, not the ceiling**: vocabulary, knowledge and fluency determine comprehension once decoding works.',
  ],
  sections: [
    {
      id: 'positions',
      title: 'What each side actually claimed',
      blocks: [
        {
          t: 'table',
          head: ['', 'Whole language / balanced literacy', 'Structured literacy'],
          rows: [
            ['How reading is learned', 'Naturally, like speech, through exposure to meaningful text', 'Unnaturally: the alphabetic code must be taught'],
            ['Role of phonics', 'Incidental, taught at the point of need', 'Systematic, sequenced, taught to all before the need arises'],
            ['Unknown word strategy', 'Use picture, context and first letter', 'Decode it, then check it makes sense'],
            ['Texts', 'Authentic, predictable, levelled', 'Decodable at first, then authentic'],
            ['Assessment', 'Running records, cueing analysis', 'Phonics screening, nonsense words, fluency rate'],
            ['What it gets right', 'Motivation, meaning, knowledge, love of books', 'The mechanism by which print becomes language'],
          ],
        },
        { t: 'callout', tone: 'myth', title: 'The three-cueing trap', text: 'Teaching children to guess from context produces readers who look competent on predictable books and fail when the text stops being predictable, usually around age eight. Eye-tracking shows skilled readers fixate nearly every word and process letters — the opposite of what the cueing model assumed.' },
      ],
    },
    {
      id: 'evidence',
      title: 'What the reviews found',
      blocks: [
        {
          t: 'levels',
          caption: 'Four decades of official reviews, converging.',
          items: [
            { name: 'Chall (1967), Learning to Read: The Great Debate', body: 'Reviewed the existing research and concluded that code-emphasis approaches produced better early results. Largely not acted on.' },
            { name: 'National Reading Panel (US, 2000)', body: 'Five pillars: phonemic awareness, phonics, fluency, vocabulary, comprehension. Systematic phonics produced moderate effects, strongest in the early years and for at-risk readers.' },
            { name: 'Rose Review (England, 2006)', body: 'Recommended systematic synthetic phonics as the prime approach, within a broad language curriculum. Led to the phonics screening check in 2012 and a national programme.' },
            { name: 'Rowe / National Inquiry (Australia, 2005)', body: 'Reached essentially the same conclusion as Rose.' },
            { name: 'The science of reading, 2018 onwards', body: 'Journalism (notably Emily Hanford’s reporting), cognitive science and legislative action pushed US states to change curricula and teacher training.' },
          ],
        },
        { t: 'p', text: 'England’s phonics screening check showed a steady rise in the proportion of six-year-olds meeting the standard after 2012, and England’s performance in the PIRLS international reading study improved over the same period, though attributing the change to phonics alone is contested.' },
      ],
    },
    {
      id: 'mississippi',
      title: 'The Mississippi case',
      blocks: [
        { t: 'p', text: 'Mississippi had been at or near the bottom of US state reading rankings for decades. Its 2013 Literacy-Based Promotion Act combined several measures at once, and by 2019 its fourth-grade reading scores had risen to around the national average — the largest gain of any state — a result that survived into later assessment cycles.' },
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'What was in the package', body: 'Mandated phonics-based instruction; literacy coaches in the lowest-performing schools; retraining of teachers in the science of reading; a requirement that teacher preparation programmes change; and screening from kindergarten.' },
            { title: 'The retention clause', body: 'Third graders who failed the reading test could be held back. Analyses suggest retention plus intensive support contributed to the gains, which complicates the simple phonics story and raises its own equity questions.' },
            { title: 'What is disputed', body: 'How much of the measured gain comes from retention shifting the tested cohort, versus genuine improvement in instruction. Independent analyses have found real gains after accounting for retention, but smaller than the headline.' },
            { title: 'What travels', body: 'Coaching in classrooms, changing initial teacher education, and sustained multi-year commitment — not the single legislative clause.' },
          ],
        },
      ],
    },
    {
      id: 'lessons',
      title: 'What a teacher should take from it',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Teach the code systematically and finish it, including the harder vowel spellings.',
            'Use decodable texts while the code is being learned, then move to rich authentic texts.',
            'Teach vocabulary and background knowledge relentlessly: they decide comprehension once decoding is secure.',
            'Screen early and intervene fast; the gap compounds.',
            'Keep reading aloud to children well beyond the age they can decode.',
          ],
          dont: [
            'Teach children to guess from pictures or first letters.',
            'Treat phonics as sufficient: a fluent decoder with no vocabulary cannot comprehend.',
            'Assume a programme label means fidelity; what matters is what happens in the lesson.',
            'Import the retention policy without the support that made it survivable.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Why this case matters beyond reading', text: 'The reading wars are the standard example of a field where evidence existed for decades before practice changed, because the obstacle was not information but teacher preparation, publisher incentives, professional identity and an appealing but wrong theory of how reading works.' },
      ],
    },
  ],
  sources: [
    'National Reading Panel (2000). Teaching Children to Read. NICHD.',
    'Rose, J. (2006). Independent Review of the Teaching of Early Reading. DfES.',
    'Seidenberg, M. (2017). Language at the Speed of Sight. Basic Books.',
    'Hanford, E. (2018–2022). Hard Words and Sold a Story. APM Reports.',
  ],
  related: ['teaching/subjects/reading', 'teaching/taxonomies/reading-development', 'teaching/special-education/needs/dyslexia', 'teaching/case-studies/project-follow-through'],
}

export default guide
