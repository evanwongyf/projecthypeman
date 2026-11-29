import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Reading is not one skill acquired once. Two complementary ladders describe how it develops: Chall’s six stages of reading across schooling, and Ehri’s phases of how a word gets recognised on sight. Together they explain the fourth-grade slump, why fluency work matters in the middle years, and why “sight words” are not learned by looking at shapes.',
  nutshell: [
    'Chall: from **learning to read** (stages 0–2) to **reading to learn** (stages 3–5). The switch around age 9 is where many readers fall behind.',
    'Ehri: words become instant through **pre-alphabetic, partial alphabetic, full alphabetic and consolidated alphabetic** phases.',
    'Sight-word reading is built by **decoding a word several times**, which bonds spelling to pronunciation and meaning — not by memorising its outline.',
    'Fluency is the bridge: accurate but slow reading **consumes the working memory** comprehension needs.',
    'Diagnosis: find out whether a struggling reader’s problem is **decoding, fluency or language comprehension**. The three need different teaching.',
  ],
  sections: [
    {
      id: 'chall',
      title: 'Chall’s stages of reading development',
      blocks: [
        {
          t: 'levels',
          caption: 'Ages are typical, not prescriptive. The content of teaching should change with the stage.',
          items: [
            { name: 'Stage 0 — Pre-reading (to about 6)', body: 'Oral language, phonological awareness, print concepts, pretend reading. Knowing that print carries the message and that words are made of sounds.' },
            { name: 'Stage 1 — Initial reading (6–7)', body: 'Decoding: letters to sounds, blending, simple regular words. Accuracy matters more than speed. Reading aloud is laborious.' },
            { name: 'Stage 2 — Confirmation and fluency (7–8)', body: 'Consolidating. Reading familiar material to build speed, automaticity and expression. The least glamorous stage and the most often skipped.' },
            { name: 'Stage 3 — Reading to learn (9–13)', body: 'Text becomes a source of new knowledge. Vocabulary and background knowledge become the limiting factor — the “fourth-grade slump”.' },
            { name: 'Stage 4 — Multiple viewpoints (14–18)', body: 'Handling several texts and perspectives on one topic; evaluating and comparing.' },
            { name: 'Stage 5 — Construction and reconstruction (18+)', body: 'Reading critically and selectively for one’s own purposes; building a position from sources.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'The fourth-grade slump', text: 'Children who decode adequately can appear fine until the texts carry unfamiliar content. Then the gap opens — not because reading has got harder mechanically, but because vocabulary and knowledge now do the work. The remedy is knowledge and vocabulary teaching, not more comprehension worksheets.' },
      ],
    },
    {
      id: 'ehri',
      title: 'Ehri’s phases of word reading',
      blocks: [
        {
          t: 'table',
          head: ['Phase', 'How the child reads a word', 'Typical error', 'What to teach'],
          rows: [
            ['Pre-alphabetic', 'Visual cues: the golden arches, the shape of the word', 'Reads “dog” as “puppy” from the picture', 'Letter names and sounds; phonemic awareness'],
            ['Partial alphabetic', 'First and last letters, guessing the middle', '“brown” read as “bran”', 'Full blending through the word; vowel sounds'],
            ['Full alphabetic', 'Every grapheme mapped to a phoneme and blended', 'Slow but accurate; stumbles on irregulars', 'Practice to automaticity; common irregular words taught by mapping'],
            ['Consolidated alphabetic', 'Chunks: syllables, prefixes, suffixes, common letter patterns', 'Multisyllabic words misread at the ending', 'Morphology, syllable types, word families'],
            ['Automatic', 'Instant recognition with no apparent effort', 'Few, and self-corrected', 'Wide reading, vocabulary, complex text'],
          ],
        },
        { t: 'callout', tone: 'myth', title: '“Sight words are memorised by shape”', text: 'Ehri’s orthographic mapping research shows that even irregular words become sight words by connecting the letters to the sounds they do represent, with the odd part flagged. Teaching whole-word shapes produces the partial-alphabetic guessing it is meant to avoid.' },
      ],
    },
    {
      id: 'diagnose',
      title: 'Diagnosing where a reader is stuck',
      blocks: [
        {
          t: 'diagram',
          title: 'Which component is failing?',
          nodes: [
            { id: 'start', label: 'Reader struggling with a text', shape: 'pill', col: 0, row: 1, tone: 'ink' },
            { id: 'dec', label: 'Can they read the words aloud accurately?', shape: 'diamond', col: 1, row: 1, tone: 'mustard' },
            { id: 'phon', label: 'Decoding problem', sub: 'Phonics, phonemic awareness, blending', col: 2, row: 0, tone: 'orange' },
            { id: 'flu', label: 'Is it fast and expressive?', shape: 'diamond', col: 2, row: 2, tone: 'mustard' },
            { id: 'fluency', label: 'Fluency problem', sub: 'Repeated reading, echo and paired reading', col: 3, row: 1, tone: 'teal' },
            { id: 'lang', label: 'Do they understand it when read to them?', shape: 'diamond', col: 3, row: 3, tone: 'mustard' },
            { id: 'comp', label: 'Language comprehension problem', sub: 'Vocabulary, background knowledge, syntax', col: 4, row: 4, tone: 'pink' },
            { id: 'strat', label: 'Strategy or motivation', sub: 'Monitoring, purpose, stamina', col: 4, row: 2, tone: 'lavender' },
          ],
          edges: [
            { from: 'start', to: 'dec' },
            { from: 'dec', to: 'phon', label: 'no' },
            { from: 'dec', to: 'flu', label: 'yes' },
            { from: 'flu', to: 'fluency', label: 'no' },
            { from: 'flu', to: 'lang', label: 'yes' },
            { from: 'lang', to: 'comp', label: 'no' },
            { from: 'lang', to: 'strat', label: 'yes' },
          ],
          caption: 'The simple view of reading, used as a decision tree. Each branch needs a different intervention.',
        },
      ],
    },
    {
      id: 'implications',
      title: 'What this changes in practice',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Phonics is taught systematically and finished properly, including the harder vowel spellings.',
            'Stage 2 fluency work is planned, not assumed: repeated reading of texts at the right level, with a model to imitate.',
            'Reading aloud to the class continues well beyond the age at which children can read, to carry vocabulary and syntax beyond their decoding level.',
            'Comprehension teaching includes knowledge, not only strategies — strategies plateau quickly.',
            'Older struggling readers get decoding help without infantilising material.',
            'Assessment separates word reading, fluency rate and comprehension, so the right thing is taught.',
          ],
        },
        { t: 'callout', tone: 'note', title: 'Relation to the simple view', text: 'Gough and Tunmer’s simple view (reading = decoding × language comprehension) is the frame; Chall and Ehri supply the developmental detail inside each factor. Scarborough’s rope shows the strands that have to be woven together.' },
      ],
    },
  ],
  sources: [
    'Chall, J. S. (1983). Stages of Reading Development. McGraw-Hill.',
    'Ehri, L. C. (2005). Learning to read words: theory, findings and issues. Scientific Studies of Reading, 9(2).',
    'Gough, P. B. & Tunmer, W. E. (1986). Decoding, reading and reading disability. Remedial and Special Education, 7(1).',
    'Scarborough, H. S. (2001). Connecting early language and literacy to later reading (dis)abilities.',
  ],
  related: ['teaching/subjects/reading', 'teaching/special-education/needs/dyslexia', 'teaching/taxonomies/barrett', 'teaching/special-education/dyslexia-remediation'],
}

export default guide
