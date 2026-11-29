import type { Guide } from '../../../guide'

const guide: Guide = {
  intro:
    'Two words do most of the work in assessment theory, and both are routinely misused in schools. Reliability is about consistency; validity is about whether the inferences drawn from a score are justified. A test can be perfectly reliable and completely invalid, and almost every argument about assessment turns out to be an argument about one of these two.',
  nutshell: [
    '**Validity is a property of an inference, not of a test.** The question is always “valid for what purpose, for whom?”',
    '**Reliability** is consistency: across items, markers, occasions and versions. Necessary, not sufficient.',
    'Two classic threats: **construct underrepresentation** (the test misses part of what it claims to measure) and **construct-irrelevant variance** (the test measures something else as well).',
    'Messick’s unified view adds **consequences**: what the test does to teaching and to students is part of its validity.',
    'Practical consequences: **more items, moderated marking, varied formats, and matching the inference to the evidence**.',
  ],
  sections: [
    {
      id: 'definitions',
      title: 'Getting the definitions right',
      blocks: [
        {
          t: 'terms',
          items: [
            { term: 'Reliability', def: 'Would the same student get a similar score with different items, a different marker or on a different day? Expressed as a correlation; longer, broader tests are more reliable.' },
            { term: 'Validity', def: 'Is the inference drawn from the score justified? “This student is ready for the next unit” is an inference; the test is only evidence for it.' },
            { term: 'Construct underrepresentation', def: 'The assessment omits part of the domain: a writing grade based only on spelling, a science grade with no practical work.' },
            { term: 'Construct-irrelevant variance', def: 'The score is affected by something else: reading demand in a maths question, handwriting speed, cultural familiarity of a context.' },
            { term: 'Consequential validity', def: 'Messick’s addition: the effects of the test’s use, including on teaching, count in judging it.' },
            { term: 'Standard error of measurement', def: 'The spread of scores a student would get on repeated equivalent tests. Every grade on every certificate has one, and it is rarely mentioned.' },
          ],
        },
        { t: 'callout', tone: 'warn', title: 'Reliable and invalid', text: 'A twenty-item spelling test marked by computer is highly reliable. If the inference is “this student can write”, it is invalid. Most school assessment errors are of this shape: a defensible number used for an indefensible conclusion.' },
      ],
    },
    {
      id: 'threats',
      title: 'The threats, with classroom examples',
      blocks: [
        {
          t: 'table',
          head: ['Threat', 'Example', 'Fix'],
          rows: [
            ['Too few items', 'Three questions on fractions decide a set placement', 'More items, sampled across the domain'],
            ['Marker inconsistency', 'Two teachers grade the same essay three marks apart', 'Moderation, exemplars, comparative judgement'],
            ['Reading load', 'A word-heavy science question tests reading as much as science', 'Simplify language unless language is the construct'],
            ['Context familiarity', 'A problem about cricket scoring, in a class unfamiliar with cricket', 'Vary and check contexts; avoid culturally loaded scenarios'],
            ['Narrow sampling', 'An exam that always asks the same three topics', 'Sample the whole domain; vary across years'],
            ['Teaching to the item', 'Practising the exact questions rather than the content', 'Unseen items; a broad specification'],
            ['Single occasion', 'An unwell student on the day', 'Multiple assessment points before consequential decisions'],
          ],
        },
        { t: 'callout', tone: 'tip', title: 'A question worth asking in every data meeting', text: '“What inference are we drawing from this number, and is this assessment good evidence for that particular inference?” It stops more bad decisions than any technical refinement.' },
      ],
    },
    {
      id: 'purposes',
      title: 'Purpose decides design',
      blocks: [
        {
          t: 'table',
          head: ['Purpose', 'What it needs', 'What it does not need'],
          rows: [
            ['Formative: what to teach next', 'Diagnostic items with misconception distractors; immediate; low stakes', 'High reliability, comparability, a score at all'],
            ['Summative: what has been learned', 'Broad sampling, moderated marking, standard conditions', 'Diagnostic detail on every item'],
            ['Selection: who gets a place', 'High reliability, fairness, comparability; documented standard error', 'Teaching value'],
            ['Accountability: how is the school doing', 'Representative sampling, resistance to coaching', 'Individual-level precision'],
            ['Certification: what a grade means to an employer', 'Standards maintained across years; external moderation', 'Rapid feedback'],
          ],
          caption: 'The common error is using one instrument for all five. A formative quiz used for setting, or an accountability test used to diagnose a child, fails for reasons that are predictable from this table.',
        },
      ],
    },
    {
      id: 'practice',
      title: 'What a department can do',
      blocks: [
        {
          t: 'checklist',
          items: [
            'Write a specification before writing the test: which topics, which thinking, how many marks each.',
            'Use more, shorter items for reliability; use fewer, richer tasks when the construct demands it, and accept the reliability cost knowingly.',
            'Moderate: mark a common sample together at the start, and check a sample at the end.',
            'Write distractors from actual misconceptions, so wrong answers carry diagnostic information.',
            'Keep reading demand to the minimum the construct requires.',
            'Report with uncertainty: a grade boundary is a line through a distribution, not a fact about a child.',
            'Review consequences: what is this assessment doing to what we teach?',
          ],
        },
        { t: 'quote', text: 'Validity is not a property of the test. It is a property of the inferences we draw from the test results.', by: 'The sentence that resolves most assessment disputes' },
      ],
    },
  ],
  sources: [
    'Messick, S. (1989). Validity. In Educational Measurement, 3rd edition.',
    'Wiliam, D. (2001). Reliability, validity and all that jazz. Education 3-13.',
    'Koretz, D. (2008). Measuring Up: What Educational Testing Really Tells Us.',
    'Newton, P. & Shaw, S. (2014). Validity in Educational and Psychological Assessment.',
  ],
  related: ['teaching/assessment/test-design', 'teaching/assessment/grading', 'teaching/assessment/comparative-judgement', 'teaching/concepts/accountability'],
}

export default guide
