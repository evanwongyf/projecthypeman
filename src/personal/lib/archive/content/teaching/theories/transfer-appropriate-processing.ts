import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Craik and Lockhart&rsquo;s levels-of-processing framework (1972) gave teaching one of its most durable slogans: process material deeply, for meaning, and it will stick. Five years later Morris, Bransford and Franks ran the experiment that should have ended the slogan and instead produced a better idea. They showed that shallow, sound-based study *beats* deep, meaning-based study — provided the test asks about sound. Depth is not a property of an encoding. It is a relationship between an encoding and a test.',
  nutshell: [
    'Memory is best when **the processing at study matches the processing the test demands**.',
    'The evidence is a **crossover interaction**, not a main effect: semantic study wins on a standard recognition test, rhyme study wins on a rhyme recognition test.',
    'This makes &ldquo;deep processing&rdquo; a claim about **typical tests**, not about memory. Roediger and Gallo call levels of processing a special case of transfer-appropriate processing, for meaning-based tests.',
    'The principle is a generalisation of Tulving and Thomson&rsquo;s **encoding specificity**.',
    'The standing objection, from Nairne (2002): the encoding&ndash;retrieval match is a **myth** — what predicts retrieval is a cue&rsquo;s **diagnosticity**, not its overlap.',
    'The practical weakness, stated by Baddeley and Hitch: the framework **never says how to determine transfer appropriateness in advance**.',
  ],
  sections: [
    {
      id: 'experiment',
      title: 'The experiment',
      blocks: [
        {
          t: 'p',
          text: 'Morris, Bransford and Franks (1977), working at Vanderbilt, crossed two acquisition tasks with two kinds of recognition test across three experiments. In the semantic task, participants judged whether a word fitted the meaning of a sentence frame. In the rhyme task, they judged whether it rhymed with a given word. Half were then given a standard recognition test — *was this word on the list?* — and half a rhyme recognition test, in which the probe words were **not** studied items but words that rhymed with them.',
        },
        {
          t: 'example',
          title: 'What a trial looked like',
          lines: [
            { label: 'Semantic study', text: '"The ___ had a silver engine." … TRAIN' },
            { label: 'Rhyme study', text: '"___ rhymes with LEGAL." … EAGLE' },
            { label: 'Standard test', text: 'Was TRAIN on the list?' },
            { label: 'Rhyme test', text: 'Did a word on the list rhyme with BRAIN?' },
          ],
        },
        {
          t: 'p',
          text: 'On the standard test, semantic study beat rhyme study: the levels-of-processing result, exactly as predicted. On the rhyme test the ordering reversed, and rhyme study won. The authors argued that the levels framework had mistaken the conditions of a typical memory test for the conditions of memory itself.',
        },
        {
          t: 'callout',
          tone: 'note',
          title: 'On the numbers',
          text: 'This guide does not quote the proportion-correct figures from the original paper, because they could not be verified against the published text while it was written. The pattern — a crossover interaction, both halves significant — is what the literature reports and what matters here. If you need the exact cell means, go to the paper: Journal of Verbal Learning and Verbal Behavior, 16(5), 519–533.',
        },
      ],
    },
    {
      id: 'crossover',
      title: 'The crossover',
      lead: 'Switch the encoding task and the test type and watch which line is on top. A crossover means there is no answer to "which study method is better" without naming the test.',
      blocks: [
        { t: 'mem-lab', viz: 'tap-crossover' },
        {
          t: 'p',
          text: 'The shape of the result is the whole argument. A main effect would have said deep study is better. An interaction that never crossed would have said deep study is better by varying amounts. A **crossover** says the question was malformed.',
        },
      ],
    },
    {
      id: 'lineage',
      title: 'Where it came from, and what it absorbed',
      blocks: [
        {
          t: 'levels',
          items: [
            { name: 'Multi-store models (1960s)', body: 'Memory as boxes: sensory, short-term, long-term. Craik and Lockhart objected that the evidence for separate stores was thin on capacity, coding and retention.' },
            { name: 'Levels of processing (Craik & Lockhart, 1972)', body: 'Replace boxes with depth of analysis. Craik and Tulving (1975) confirmed across four experiments that deeper questions about a word produce better recall.' },
            { name: 'Encoding specificity (Tulving & Thomson, 1973)', body: 'What is stored is the encoding, and a cue works to the extent that it was part of that encoding. The match between study and test becomes the organising idea.' },
            { name: 'Transfer-appropriate processing (Morris, Bransford & Franks, 1977)', body: 'Generalises the match from the content of a cue to the kind of processing performed. Depth becomes a special case rather than a principle.' },
            { name: 'Perceptual versus conceptual (Roediger & Blaxton, 1987)', body: 'An attempt to make TAP predictive by tying it to implicit versus explicit tests: implicit tasks are perceptually driven and favour shallow matching, explicit ones are conceptual and favour meaning.' },
          ],
        },
        {
          t: 'p',
          text: 'That last step is where the framework ran into trouble. Hunt and Toth (1990) found dissociations *within* the supposed perceptual and conceptual categories, and Roediger, Srinivas and Weldon (1989) accepted that any real task contains components of both, which may or may not trade off. Baddeley and Hitch summarise the consequence drily: this &ldquo;compounds the problem of measuring transfer appropriateness&rdquo;.',
        },
        {
          t: 'quote',
          text: 'We suggest that the field in general has not yet been able to develop an adequate characterization of procedures that account for memory phenomena despite efforts in this direction.',
          by: 'Roediger (2002), quoted in Baddeley & Hitch (2017)',
        },
      ],
    },
    {
      id: 'critique',
      title: 'The strongest objection',
      lead: 'Nairne argues the match is not what is doing the work. Hold the overlap at maximum and add competitors.',
      blocks: [
        { t: 'mem-lab', viz: 'tap-diagnosticity' },
        {
          t: 'p',
          text: 'Nairne&rsquo;s (2002) paper is titled &ldquo;The myth of the encoding–retrieval match&rdquo;. His alternative is a feature-based model in which what matters is **diagnosticity**: the extent to which the matching features distinguish the correct response from the incorrect ones. A cue can match a target perfectly and be useless, because it matches a dozen other things just as well — the cue-overload phenomenon (Earhard, 1967; Watkins &amp; Watkins, 1975).',
        },
        {
          t: 'table',
          head: ['Claim', 'TAP says', 'Nairne says'],
          rows: [
            ['What predicts recall', 'Overlap between encoding and retrieval processing', 'Diagnosticity of the matching features'],
            ['A perfect match with many competitors', 'Should recall well', 'Should fail'],
            ['Is the principle predictive?', 'In principle, once you characterise the processing', 'Not without an independent measure of the features'],
            ['Status of levels of processing', 'A special case, for meaning-based tests', 'Also explained, by the diagnosticity of semantic features'],
          ],
        },
        {
          t: 'callout',
          tone: 'warn',
          title: 'The circularity problem',
          text: 'The uncomfortable version of the critique: in practice, transfer appropriateness is often identified after the result is known. If study method A wins, the processing must have been appropriate; if it loses, it must not have been. Without an independent way to measure appropriateness before the test, the framework explains everything and forbids nothing — which is a serious charge against a theory, whatever its usefulness as a reminder.',
        },
        {
          t: 'p',
          text: 'Defenders point out that the critique sharpens rather than destroys it. Work testing &ldquo;the myth of the encoding–retrieval match&rdquo; has found support for Nairne&rsquo;s claim that diagnosticity predicts better than raw match, while arguing that this does not invalidate the encoding specificity principle or its generalisation in the TAP framework — processing that differs between study and test can still help, as long as it discriminates targets from distractors.',
        },
      ],
    },
    {
      id: 'teaching',
      title: 'What a teacher does with this',
      blocks: [
        {
          t: 'dodont',
          do: [
            'Name the test format before choosing the study method — the question "is this good revision?" has no answer without it',
            'Make practice resemble the retrieval conditions: closed book if the exam is closed book, spoken if the assessment is spoken, timed if it is timed',
            'Where the real target is transfer to an unknown situation, vary the practice conditions rather than matching one of them',
            'Ask what a cue will have to discriminate between, not only what it will have to evoke',
          ],
          dont: [
            'Teach "always process deeply" as a universal — it is a claim about the tests we happen to set',
            'Assume highlighting and rereading fail because they are shallow; they fail because they match almost no test',
            'Match the format so tightly that students learn the test rather than the subject',
            'Use the framework to explain a result after the fact and call that a prediction',
          ],
        },
        {
          t: 'checklist',
          items: [
            'I can state what processing the assessment actually demands',
            'At least one practice activity demands the same processing',
            'Where transfer is the aim, practice varies rather than matching',
            'The cues I give students will discriminate, not merely match',
            'I have not confused "felt difficult" with "appropriate"',
          ],
        },
        { t: 'p', text: 'The wider treatment of encoding and retrieval is in [Memory](@teaching/theories/memory); the related finding that older traces decay more slowly is in [Jost&rsquo;s law of forgetting](@teaching/theories/josts-law).' },
      ],
    },
  ],
  sources: [
    'Morris, C. D., Bransford, J. D. & Franks, J. J. (1977). Levels of processing versus transfer appropriate processing. Journal of Verbal Learning and Verbal Behavior, 16(5), 519–533.',
    'Craik, F. I. M. & Lockhart, R. S. (1972). Levels of processing: a framework for memory research. Journal of Verbal Learning and Verbal Behavior, 11, 671–684.',
    'Tulving, E. & Thomson, D. M. (1973). Encoding specificity and retrieval processes in episodic memory. Psychological Review, 80, 352–373.',
    'Nairne, J. S. (2002). The myth of the encoding-retrieval match. Memory, 10(5/6), 389–395.',
    'Baddeley, A. D. & Hitch, G. J. (2017). Is the levels of processing effect language-limited? Journal of Memory and Language.',
    'Roediger, H. L., Weldon, M. S. & Challis, B. H. (1989). Explaining dissociations between implicit and explicit measures of retention.',
  ],
  related: ['teaching/theories/memory', 'teaching/theories/josts-law', 'teaching/theories/cognitivism'],
}

export default guide
