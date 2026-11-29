import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'How children acquire a first language, and how anyone acquires a second, are different problems with a shared history of overclaiming. The theories matter in a classroom because they imply very different things about input, correction, grammar teaching and how long a new arrival will take to access the curriculum.',
  nutshell: [
    'First language: **nativist** (Chomsky), **usage-based** (Tomasello) and **interactionist** accounts; the usage-based position has gained ground.',
    'Second language: **Krashen’s input hypothesis** was enormously influential and is now treated as underspecified; **interaction and output** matter too.',
    '**BICS and CALP** (Cummins): conversational fluency arrives in one to two years, academic language in **five to seven**, which is the single most useful fact for mainstream teachers.',
    'A **silent period** is normal in new arrivals and is not a sign of difficulty.',
    'Explicit grammar teaching helps, in combination with rich input and real communication — the empirical middle that both camps resisted.',
  ],
  sections: [
    {
      id: 'first',
      title: 'First language acquisition',
      blocks: [
        {
          t: 'cards',
          cols: 2,
          items: [
            { title: 'Behaviourist (Skinner)', body: 'Imitation and reinforcement. Refuted as a complete account by Chomsky’s observation that children produce forms they have never heard — “goed”, “mouses” — and understand novel sentences.' },
            { title: 'Nativist (Chomsky)', body: 'An innate language faculty and a universal grammar; the poverty of the stimulus argument says input is too impoverished to explain acquisition. Enormously influential; the strong version is now contested.' },
            { title: 'Usage-based (Tomasello)', body: 'Language is learned from input using general cognitive abilities — pattern finding, intention reading — starting with item-based constructions and generalising. Better accounts for the gradual, piecemeal shape of real acquisition.' },
            { title: 'Interactionist (Bruner)', body: 'Acquisition depends on interaction with responsive adults: the language acquisition support system. Explains why conversational turn-taking predicts later vocabulary.' },
            { title: 'What is agreed', body: 'Input matters enormously; interaction matters more than passive exposure; and the quantity and quality of adult talk predicts vocabulary growth.' },
            { title: 'Critical period', body: 'Real for phonology and strong for syntax in first language; for second language the evidence points to a gradual decline rather than a cliff.' },
          ],
        },
      ],
    },
    {
      id: 'second',
      title: 'Second language acquisition',
      blocks: [
        {
          t: 'table',
          head: ['Position', 'Claim', 'Status'],
          rows: [
            ['Krashen: input hypothesis', 'Acquisition comes from comprehensible input slightly beyond current level (i+1); conscious learning is separate and cannot become acquisition', 'Hugely influential; criticised as untestable, and the strict separation of learning and acquisition is not supported'],
            ['Long: interaction hypothesis', 'Negotiated interaction — clarification, repetition, reformulation — makes input usable', 'Well supported'],
            ['Swain: output hypothesis', 'Producing language forces processing that comprehension alone does not', 'Well supported'],
            ['Focus on form', 'Brief attention to grammatical form within communicative activity', 'The current consensus position; better than either grammar drill alone or pure immersion'],
            ['Affective filter', 'Anxiety blocks acquisition', 'Plausible, consistent with working-memory accounts of anxiety; hard to test as stated'],
            ['Translanguaging', 'Using the full linguistic repertoire, including the home language, supports learning', 'Growing evidence, and a reversal of decades of English-only practice'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'The home language is an asset', text: 'Strong literacy in the first language supports literacy in the second — the interdependence hypothesis. Discouraging home language use removes a resource and costs the family relationship with the school for no measured benefit.' },
      ],
    },
    {
      id: 'bics',
      title: 'BICS, CALP and the timeline',
      blocks: [
        { t: 'p', text: 'Cummins distinguished basic interpersonal communicative skills — the context-embedded, cognitively undemanding language of the playground — from cognitive academic language proficiency: the decontextualised, abstract, subject-specific language of the classroom. The practical consequence is a trap: a student fluent in the corridor is assumed to be fluent in the lesson, and their difficulty is misread as low ability or poor behaviour.' },
        {
          t: 'levels',
          caption: 'Typical timescales from Cummins and later studies. Individual variation is large, and prior schooling is the strongest moderator.',
          items: [
            { name: 'Silent period (weeks to months)', body: 'Listening, absorbing, not yet producing. Normal. Do not force speech; do provide comprehensible input and non-verbal ways to participate.' },
            { name: 'Early production (to around a year)', body: 'Single words and short phrases; social survival language. Looks like progress and is the easy part.' },
            { name: 'Conversational fluency, BICS (one to two years)', body: 'Fluent playground talk. The point at which support is usually withdrawn and should not be.' },
            { name: 'Academic language, CALP (five to seven years)', body: 'Subject vocabulary, complex syntax, written registers, implicit cultural knowledge. The long tail, and where curriculum access actually lives.' },
          ],
        },
      ],
    },
    {
      id: 'classroom',
      title: 'What this means in a mainstream classroom',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Keep the cognitive demand high and reduce the language demand: visuals, models, graphic organisers, demonstrations.',
            'Pre-teach subject vocabulary and the sentence structures the task will need.',
            'Provide sentence stems and writing frames, and remove them as they stop being needed.',
            'Allow the home language for thinking, planning and peer explanation.',
            'Expect and allow a silent period; assess understanding in other ways meanwhile.',
            'Do not place a new arrival in the lowest set on the basis of English; it is a language need, not a learning difficulty.',
            'Give processing time after questions; formulating in a second language takes longer.',
            'Correct by recasting in conversation and more explicitly in writing, rather than interrupting speech.',
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The misidentification problem', text: 'Language learners are over-identified for special educational needs in several systems, and under-identified for giftedness. Both errors come from reading language proficiency as cognitive capacity, and both are avoidable with assessment that separates the two.' },
      ],
    },
  ],
  sources: [
    'Cummins, J. (2000). Language, Power and Pedagogy: Bilingual Children in the Crossfire.',
    'Tomasello, M. (2003). Constructing a Language: A Usage-Based Theory of Language Acquisition.',
    'Lightbown, P. M. & Spada, N. (2021). How Languages are Learned, 5th edition.',
    'Krashen, S. (1985). The Input Hypothesis — and the subsequent critical literature.',
  ],
  related: ['teaching/differentiation/language-learners', 'teaching/subjects/languages', 'teaching/inclusive-practice/multilingual-learners', 'teaching/taxonomies/vocabulary-tiers'],
}

export default guide
